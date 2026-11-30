export async function recalculateNativeMembership(pool, tiers, memberNo) {
  const active=tiers.filter(t=>t.isActive).sort((a,b)=>Number(b.minAmount)-Number(a.minAmount));
  if(!active.length)return {success:true,updated:0,changed:0};
  const months=Number(active[0].periodMonths);
  if(active.some(t=>Number(t.periodMonths)!==months))throw Error("Membership calculation periods must agree");
  const params=[months];
  const memberFilter=memberNo===undefined?"":" AND m.mb_no=?";
  if(memberNo!==undefined)params.push(memberNo);
  const [members]=await pool.query(
    `SELECT m.mb_no,m.mb_id,COALESCE(SUM(GREATEST(COALESCE(o.od_receipt_price,0)-COALESCE(o.od_refund_price,0),0)),0) total
     FROM g5_member m LEFT JOIN g5_shop_order o ON o.mb_id=m.mb_id
       AND o.od_status='완료'
       AND o.od_time>=DATE_SUB(DATE_ADD(UTC_TIMESTAMP(),INTERVAL 9 HOUR),INTERVAL ? MONTH)
     WHERE COALESCE(m.mb_leave_date,'')=''${memberFilter} GROUP BY m.mb_no,m.mb_id`,params);
  const cached=new Map();
  if(members.length){
    const [rows]=await pool.query("SELECT * FROM g5_opamall_member_tiers WHERE mb_no IN (?)",[members.map(m=>m.mb_no)]);
    for(const row of rows)cached.set(Number(row.mb_no),row);
  }
  let selected,changed=0;
  for(const member of members){
    const amount=Math.floor(Number(member.total));
    const tier=active.find(t=>amount>=Number(t.minAmount));
    if(!tier)throw Error("No membership tier covers this purchase amount");
    selected={success:true,tierId:tier.id,tierName:tier.name,totalAmount:amount};
    const previous=cached.get(Number(member.mb_no));
    if(previous&&previous.mb_id===member.mb_id&&Number(previous.tier_id)===Number(tier.id)
      &&previous.tier_name===tier.name&&previous.tier_name_ja===tier.nameKo
      &&Number(previous.purchase_amount)===amount&&Number(previous.discount_rate)===Number(tier.discountRate)
      &&Number(previous.point_rate)===Number(tier.pointRate)&&Number(previous.period_months)===months)continue;
    await pool.query(
      `INSERT INTO g5_opamall_member_tiers
       (mb_no,mb_id,tier_id,tier_name,tier_name_ja,purchase_amount,discount_rate,point_rate,period_months,updated_at)
       VALUES(?,?,?,?,?,?,?,?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 9 HOUR))
       ON DUPLICATE KEY UPDATE mb_id=VALUES(mb_id),tier_id=VALUES(tier_id),tier_name=VALUES(tier_name),
       tier_name_ja=VALUES(tier_name_ja),purchase_amount=VALUES(purchase_amount),
       discount_rate=VALUES(discount_rate),point_rate=VALUES(point_rate),
       period_months=VALUES(period_months),updated_at=VALUES(updated_at)`,
      [member.mb_no,member.mb_id,tier.id,tier.name,tier.nameKo,amount,tier.discountRate,tier.pointRate,months]);
    changed++;
  }
  return memberNo===undefined?{success:true,updated:members.length,changed}:selected||{success:false};
}

export async function nativeMembershipDistribution(pool,tiers){
  const [rows]=await pool.query(
    `SELECT t.tier_id,COUNT(*) count FROM g5_member m
     LEFT JOIN g5_opamall_member_tiers t ON t.mb_no=m.mb_no AND t.mb_id=m.mb_id
     WHERE COALESCE(m.mb_leave_date,'')='' GROUP BY t.tier_id`);
  const counts=new Map(rows.map(r=>[Number(r.tier_id||0),Number(r.count)]));
  return [{tierId:0,tierName:"Unassigned",tierNameKo:"미설정",color:"#9CA3AF",count:counts.get(0)||0},
    ...tiers.filter(t=>t.isActive).sort((a,b)=>a.sortOrder-b.sortOrder).map(t=>({
      tierId:t.id,tierName:t.name,tierNameKo:t.nameKo,color:t.color,count:counts.get(Number(t.id))||0
    }))];
}

export async function nativeMemberTier(pool,memberNo){
  const [[row]]=await pool.query(
    `SELECT t.tier_name tierName,t.discount_rate discountRate,t.point_rate pointRate,
       t.purchase_amount totalPurchaseAmount,t.updated_at tierUpdatedAt,m.mb_point points
     FROM g5_member m LEFT JOIN g5_opamall_member_tiers t ON t.mb_no=m.mb_no AND t.mb_id=m.mb_id
     WHERE m.mb_no=? AND COALESCE(m.mb_leave_date,'')='' LIMIT 1`,[memberNo]);
  if(!row)return null;
  return {...row,discountRate:Number(row.discountRate||0),pointRate:Number(row.pointRate||0),
    totalPurchaseAmount:Number(row.totalPurchaseAmount||0),purchaseAmount6m:Number(row.totalPurchaseAmount||0),points:Number(row.points||0)};
}
