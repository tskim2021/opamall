<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// Preferred, curated language list for the front-of-site switcher (keeps it short/clean
// instead of the full ~25-language admin list). Falls back gracefully if a code isn't
// in $g5['lang_list'] for some reason.
$lb_preferred = array('ko_KR', 'ja_JP', 'en_US', 'zh_CN');
$lb_codes = array_values(array_intersect($lb_preferred, $g5['lang_list']));
if (!$lb_codes) $lb_codes = $g5['lang_list'];

$lb_current_name = $g5['lang_name_list'][$g5['lang']] ?? $g5['lang'];
$lb_url = urlencode($_SERVER['REQUEST_URI']);
?>
<style>
#lang-switch { position: fixed; top: 10px; right: 16px; z-index: 999; font-family: "Noto Sans JP","Malgun Gothic",dotum,sans-serif; }
#lang-switch .lang-toggle {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 7px 13px; border-radius: 999px;
  background: #fff; border: 1.5px solid #4b636e; color: #4b636e;
  font-size: 0.78rem; font-weight: 700; cursor: pointer;
  box-shadow: 0 2px 8px rgba(43,60,66,0.12);
}
#lang-switch .lang-toggle:hover { background: #4b636e; color: #fff; }
#lang-switch .lang-menu {
  display: none; position: absolute; top: calc(100% + 6px); right: 0;
  background: #fff; border: 1px solid #e4e8ea; border-radius: 10px;
  box-shadow: 0 8px 24px rgba(43,60,66,0.16); min-width: 140px; overflow: hidden;
}
#lang-switch.open .lang-menu { display: block; }
#lang-switch .lang-menu a {
  display: block; padding: 10px 14px; font-size: 0.82rem; color: #2b2f31;
  text-decoration: none;
}
#lang-switch .lang-menu a:hover { background: #f6f8f9; }
#lang-switch .lang-menu a.active { color: #4b636e; font-weight: 700; }
</style>
<div id="lang-switch">
  <button type="button" class="lang-toggle" onclick="document.getElementById('lang-switch').classList.toggle('open')">
    🌐 <?php echo htmlspecialchars(get_text($lb_current_name)); ?>
  </button>
  <div class="lang-menu">
    <?php foreach ($lb_codes as $code): ?>
      <a href="#" class="<?php echo $code === $g5['lang'] ? 'active' : ''; ?>" onclick="change_lang('<?php echo $code; ?>','<?php echo $lb_url; ?>');return false;">
        <?php echo htmlspecialchars(get_text($g5['lang_name_list'][$code] ?? $code)); ?>
      </a>
    <?php endforeach; ?>
  </div>
</div>
<form name="change" id="change" method="post" style="display:none"></form>
<script>
function change_lang(lang, url) {
    var f = document.change;
    f.action = '<?php echo G5_BBS_URL; ?>/change_lang.php?l=' + lang + '&u=' + url;
    f.submit();
}
</script>
