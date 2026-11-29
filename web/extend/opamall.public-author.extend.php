<?php
if (!defined('_GNUBOARD_')) exit;

function opamall_public_author($id)
{
    $id = (string)$id;
    return htmlspecialchars(mb_substr($id, 0, 3, 'UTF-8'), ENT_QUOTES, 'UTF-8')
        . str_repeat('*', max(0, mb_strlen($id, 'UTF-8') - 3));
}

function opamall_review_body($content)
{
    if (strpos($content, '<!--ameyoko-review-source:') !== 0) return $content;
    $content = preg_replace('~^<!--ameyoko-review-source:\d+--><p><strong>【翻訳転載レビュー.*?</strong></p>~us', '', $content);
    return preg_replace('~<hr><p><small>姉妹サイト ameyokovip\.com.*?</small></p>$~us', '', $content);
}

function opamall_review_title($row)
{
    return strpos($row['is_content'], '<!--ameyoko-review-source:') === 0
        ? preg_replace('/^【翻訳転載】/u', '', $row['is_subject'])
        : $row['is_subject'];
}

function opamall_review_badge($content)
{
    if (strpos($content, '<!--ameyoko-review-source:') !== 0
        || !preg_match('~href="(https://ameyokovip\.com/shop/itemuselist\.php\?[^"]+)"~', $content, $match)) return '';
    $url = htmlspecialchars(html_entity_decode($match[1], ENT_QUOTES, 'UTF-8'), ENT_QUOTES, 'UTF-8');
    return '<div class="opamall-review-origin" style="margin-top:8px;line-height:1.5">'
        . '<a href="'.$url.'" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()"'
        . ' title="ameyokovip.comに掲載された韓国語レビューの翻訳転載です。OPAmallでの購入レビューではありません。原文を表示します。"'
        . ' style="display:inline-block;max-width:100%;box-sizing:border-box;padding:3px 7px;border:1px solid #dce6ef;border-radius:5px;background:#f2f6fa;color:#52677b;font-size:11px;font-weight:400;line-height:1.6;text-decoration:none;white-space:normal;overflow-wrap:anywhere">'
        . '韓国本社公式ショップのレビュー（翻訳転載）</a></div>';
}
