import fs from "node:fs/promises";
import {fileURLToPath,pathToFileURL} from "node:url";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import * as cheerio from "cheerio";

const auditDirectory="/var/log/opamall";
export function normalizeTrackingNumber(value){
  if(typeof value!=="string")return null;
  const number=value.replace(/[\s-]/g,"").toUpperCase();
  return /^(?:[A-Z]{2}\d{9}[A-Z]{2}|\d{11,13})$/.test(number)?number:null;
}
function eventState(description){
  if(/返送|差出人に返還/.test(description))return "returned";
  if(/配達不能|配達失敗/.test(description))return "failed";
  if(/不在|持ち戻り|保管|留置|税関.*照会/.test(description))return "exception";
  if(/^(?:お届け先にお届け済み|お届け済み|配達完了|窓口でお渡し)(?:$|\s|[（(])/.test(description))return "delivered";
  if(/配達中|持ち出し/.test(description))return "out_for_delivery";
  return "in_transit";
}
export function parseVerifiedJapanPost(trackingNumber,html){
  const $=cheerio.load(html),events=[];
  if(!$("body").text().replace(/[\s-]/g,"").includes(trackingNumber))return {trackingNumber,status:"pending",events,lastUpdate:new Date()};
  $("table.tableType01 tr").each((sequence,row)=>{
    const cells=$(row).find("td");
    if(cells.length<2)return;
    const dateCell=$(cells[0]).clone();dateCell.find("br").replaceWith(" ");
    const date=dateCell.text().trim().match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})(?:\s+(\d{1,2}):(\d{2}))?/);
    const description=$(cells[1]).text().replace(/\s+/g," ").trim();
    if(!date||!description)return;
    const timestamp=new Date(Date.UTC(Number(date[1]),Number(date[2])-1,Number(date[3]),Number(date[4]||0)-9,Number(date[5]||0)));
    if(!Number.isFinite(timestamp.getTime()))return;
    events.push({timestamp,status:description,description,location:$(cells[3]).text().replace(/\s+/g," ").trim().slice(0,255),sequence});
  });
  events.sort((a,b)=>b.timestamp-a.timestamp||b.sequence-a.sequence);
  const latest=events[0];
  return {trackingNumber,status:latest?eventState(latest.description):"pending",events:events.map(({sequence,...event})=>event),lastUpdate:latest?.timestamp||new Date(),currentLocation:latest?.location||undefined};
}
export async function fetchVerifiedJapanPostTracking(raw){
  const trackingNumber=normalizeTrackingNumber(raw);
  if(!trackingNumber)throw new Error("Invalid postal tracking number");
  const url=new URL("https://trackings.post.japanpost.jp/services/srv/search/direct");
  for(const [key,value]of Object.entries({locale:"ja",reqCodeNo1:trackingNumber,searchKind:"S004"}))url.searchParams.set(key,value);
  const response=await fetch(url,{headers:{"User-Agent":"Mozilla/5.0"},signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error(`Japan Post HTTP ${response.status}`);
  const bytes=await response.arrayBuffer();
  const encoding=/shift.?jis/i.test(response.headers.get("content-type")||"")?"shift_jis":"utf-8";
  return parseVerifiedJapanPost(trackingNumber,new TextDecoder(encoding).decode(bytes));
}
function nativeDate(value){
  return typeof value==="string"&&/^[12]\d{3}-\d\d-\d\d/.test(value)?Date.parse(value.replace(" ","T")+"+09:00"):NaN;
}
export function deliveryMatchesOrder(order,tracking,now=Date.now()){
  if(tracking.status!=="delivered"||!tracking.events.length)return false;
  const delivered=new Date(tracking.events[0].timestamp).getTime();
  const first=Math.min(...tracking.events.map(event=>new Date(event.timestamp).getTime()));
  const created=nativeDate(order.od_time),dispatched=nativeDate(order.od_invoice_time),day=86400000;
  if(!Number.isFinite(created)||!Number.isFinite(delivered)||delivered<created-day||delivered>now+day)return false;
  return Number.isFinite(dispatched)?Math.abs(first-dispatched)<=30*day:first>=created-day&&first<=created+90*day;
}
async function appendAudit(record){
  await fs.mkdir(auditDirectory,{recursive:true,mode:0o700});
  await fs.appendFile(auditDirectory+"/delivery-sync.jsonl",JSON.stringify(record)+"\n",{mode:0o600});
}
export async function completeNativeOrder(connection,orderId,tracking,{dryRun=false,audit=appendAudit}={}){
  let locked=false;
  try{
    if(!dryRun){await connection.query("LOCK TABLES g5_shop_order WRITE,g5_shop_cart WRITE,g5_shop_item WRITE");locked=true;}
    const [orders]=await connection.query("SELECT od_id,od_status,od_invoice,od_time,od_invoice_time FROM g5_shop_order WHERE od_id=?",[String(orderId)]);
    const order=orders[0];
    if(!order||order.od_status!=="배송")return {changed:false,reason:"not_shipping"};
    if(normalizeTrackingNumber(order.od_invoice)!==tracking.trackingNumber)return {changed:false,reason:"tracking_changed"};
    if(!deliveryMatchesOrder(order,tracking))return {changed:false,reason:"tracking_date_mismatch"};
    const [carts]=await connection.query("SELECT ct_id,it_id,ct_status,ct_history FROM g5_shop_cart WHERE od_id=?",[String(orderId)]);
    if(!carts.length||carts.some(cart=>!["배송","완료","취소","반품","품절"].includes(cart.ct_status)))return {changed:false,reason:"partial_or_missing_shipment"};
    const shipped=carts.filter(cart=>cart.ct_status==="배송");
    if(!shipped.length&&!carts.some(cart=>cart.ct_status==="완료"))return {changed:false,reason:"no_deliverable_items"};
    if(dryRun)return {changed:false,wouldComplete:true,reason:"verified_delivered"};
    await audit({kind:"before_completion",at:new Date().toISOString(),orderId:String(orderId),trackingNumber:tracking.trackingNumber,deliveryEvent:tracking.events[0],order,carts});
    const stamp=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
    await connection.query("UPDATE g5_shop_cart SET ct_status='완료',ct_history=CONCAT(COALESCE(ct_history,''),?) WHERE od_id=? AND ct_status='배송'",["\n완료|delivery-sync|"+stamp+"|127.0.0.1",String(orderId)]);
    for(const itemId of new Set(carts.filter(cart=>["배송","완료"].includes(cart.ct_status)).map(cart=>cart.it_id))){
      const [totals]=await connection.query("SELECT COALESCE(SUM(ct_qty),0) qty FROM g5_shop_cart WHERE it_id=? AND ct_status='완료'",[itemId]);
      await connection.query("UPDATE g5_shop_item SET it_sum_qty=? WHERE it_id=?",[totals[0].qty,itemId]);
    }
    const [updated]=await connection.query("UPDATE g5_shop_order SET od_status='완료' WHERE od_id=? AND od_status='배송' AND od_invoice=?",[String(orderId),order.od_invoice]);
    if(updated.affectedRows!==1)throw new Error("Order changed before completion");
    await audit({kind:"completed",at:new Date().toISOString(),orderId:String(orderId),trackingNumber:tracking.trackingNumber});
    return {changed:true,reason:"verified_delivered"};
  }finally{if(locked)await connection.query("UNLOCK TABLES");}
}
function trackingAlert(tracking){
  const text=tracking.events[0]?.description||"";
  const type=/税関.*照会|税関検査|通関手続中|税関へ提示/.test(text)?"customs":/不在|持ち戻り/.test(text)?"absent":/返送/.test(text)?"returned":/配達不能|配達失敗/.test(text)?"failed":/保管|留置/.test(text)?"held":null;
  return {hasAlert:!!type,type,description:type?text:null};
}
async function saveTrackingCache(pool,tracking,error=null,clearEvents=false){
  if(error){
    const clear=clearEvents?",status=NULL,events_json=NULL,current_location=NULL,has_alert=0,alert_type=NULL,alert_description=NULL":"";
    await pool.query("INSERT INTO shipment_tracking_cache (tracking_number,carrier,last_synced_at,sync_error) VALUES (?,'Japan Post',NOW(),?) ON DUPLICATE KEY UPDATE last_synced_at=NOW(),sync_error=VALUES(sync_error)"+clear,[tracking.trackingNumber,error]);
    return;
  }
  const alert=trackingAlert(tracking);
  await pool.query("INSERT INTO shipment_tracking_cache (tracking_number,carrier,events_json,status,current_location,has_alert,alert_type,alert_description,last_synced_at,sync_error) VALUES (?,'Japan Post',?,?,?,?,?,?,NOW(),NULL) ON DUPLICATE KEY UPDATE events_json=VALUES(events_json),status=VALUES(status),current_location=VALUES(current_location),has_alert=VALUES(has_alert),alert_type=VALUES(alert_type),alert_description=VALUES(alert_description),last_synced_at=NOW(),sync_error=NULL",[tracking.trackingNumber,JSON.stringify(tracking.events),tracking.status,tracking.currentLocation||null,alert.hasAlert?1:0,alert.type,alert.description]);
}
export async function runDeliveryTrackingSync({dryRun=false}={}){
  const e=dotenv.parse(await fs.readFile(new URL("../.env",import.meta.url)));
  const legacy=mysql.createPool({host:e.OPAMALL_MYSQL_HOST||"localhost",user:e.OPAMALL_MYSQL_USER||"my_user",password:e.OPAMALL_MYSQL_PASSWORD||"",database:e.OPAMALL_MYSQL_DB||"opamall1020",supportBigNumbers:true,bigNumberStrings:true,dateStrings:true,connectionLimit:1});
  const modern=mysql.createPool(e.DATABASE_URL);
  let connection,acquired=false;
  const summary={dryRun,total:0,success:0,failed:0,alerts:0,completed:0,wouldComplete:0,inTransit:0,notFound:0,missingTracking:0,unsupported:0,needsReview:0};
  const results=[],lookups=new Map();
  try{
    connection=await legacy.getConnection();
    const [lock]=await connection.query("SELECT GET_LOCK('opamall_delivery_tracking_sync',0) acquired");
    if(Number(lock[0].acquired)!==1)return {summary:{...summary,skippedOverlap:true},results};
    acquired=true;
    await connection.query("SET SESSION lock_wait_timeout=10");
    const [orders]=await connection.query("SELECT od_id,od_invoice,od_delivery_company FROM g5_shop_order WHERE od_status='배송' ORDER BY od_time DESC");
    summary.total=orders.length;
    for(const order of orders){
      const trackingNumber=normalizeTrackingNumber(order.od_invoice);
      const record={orderId:String(order.od_id),trackingNumber,status:null,changed:false};
      if(!String(order.od_invoice||"").trim()){summary.missingTracking++;summary.failed++;record.reason="missing_tracking";results.push(record);continue;}
      if(!trackingNumber||(/^\d+$/.test(trackingNumber)&&!/(?:国際書留郵便|日本郵便|Japan\s*Post|JPPOST|EMS)/i.test(order.od_delivery_company||""))){summary.unsupported++;summary.failed++;record.reason="unsupported_tracking_or_carrier";results.push(record);continue;}
      try{
        let tracking=lookups.get(trackingNumber);
        if(!tracking){
          tracking=await fetchVerifiedJapanPostTracking(trackingNumber);
          lookups.set(trackingNumber,tracking);
          await new Promise(resolve=>setTimeout(resolve,500));
        }
        record.status=tracking.status;
        record.latestEvent=tracking.events[0]||null;
        if(!tracking.events.length){
          if(!dryRun)await saveTrackingCache(modern,tracking,"No current Japan Post tracking events",true);
          summary.notFound++;summary.failed++;record.reason="no_current_tracking_events";
        }else{
          if(!dryRun)await saveTrackingCache(modern,tracking);
          if(trackingAlert(tracking).hasAlert)summary.alerts++;
          if(tracking.status==="delivered"){
            Object.assign(record,await completeNativeOrder(connection,order.od_id,tracking,{dryRun}));
            if(record.changed)summary.completed++;
            else if(record.wouldComplete)summary.wouldComplete++;
            else summary.needsReview++;
          }else{summary.inTransit++;record.reason="not_delivered";}
          summary.success++;
        }
      }catch(error){
        summary.failed++;record.reason="sync_error";record.error=String(error.message).slice(0,250);
        if(!dryRun)try{await saveTrackingCache(modern,{trackingNumber},record.error);}catch{}
      }
      results.push(record);
    }
    if(!dryRun){
      const finishedAt=new Date().toISOString();
      await appendAudit({kind:"run_finished",at:finishedAt,summary,results});
      await modern.query("INSERT INTO siteSettings (`key`,`value`,description) VALUES ('LAST_TRACKING_SYNC_AT',?,?) ON DUPLICATE KEY UPDATE `value`=VALUES(`value`)",[finishedAt,"마지막 배송 정보 자동 업데이트 시간"]);
    }
    return {summary,results};
  }finally{
    try{if(connection&&acquired)await connection.query("SELECT RELEASE_LOCK('opamall_delivery_tracking_sync')");}
    finally{if(connection)connection.release();await Promise.allSettled([legacy.end(),modern.end()]);}
  }
}
