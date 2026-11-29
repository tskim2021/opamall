<?php
if (!defined("_GNUBOARD_")) exit; // 개별 페이지 접근 불가

if (G5_IS_MOBILE) {
    include_once(G5_THEME_MSHOP_PATH.'/shop.tail.php');
    return;
}

$admin = get_admin("super");
?>
            </div>
        <?php if (!defined("_INDEX_")) { ?>
        </div>
        <?php } ?>
    </main>

    <footer class="footer">
        <div class="footer-inner">

            <!-- ① 4カラム ナビゲーション -->
            <div class="footer-nav-section">
                <div class="container">
                    <div class="footer-nav-grid">

                        <!-- Column 1: ご利用ガイド -->
                        <div class="footer-nav-col">
                            <h5 class="footer-nav-title">ご利用ガイド</h5>
                            <ul class="footer-nav-list">
                                <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=Shopping">お買い物ガイド</a></li>
                                <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=Shopping">初めてのお客様</a></li>
                                <li><a href="<?php echo G5_URL ?>/bbs/faq.php">よくある質問</a></li>
                                <li><a href="<?php echo G5_URL ?>/bbs/qalist.php">1:1 お問い合わせ</a></li>
                                <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=delivery">送料・配送について</a></li>
                            </ul>
                        </div>

                        <!-- Column 2: カテゴリ（前半） -->
                        <div class="footer-nav-col">
                            <h5 class="footer-nav-title">カテゴリ</h5>
                            <ul class="footer-nav-list">
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=10">美容・スキンケア</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=20">AGA・薄毛の治療</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=30">男性ケア・ED治療</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=50">ダイエット</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=60">スマートドラッグ</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=40">健康ケア</a></li>
                            </ul>
                        </div>

                        <!-- Column 3: カテゴリ（後半） -->
                        <div class="footer-nav-col">
                            <h5 class="footer-nav-title">カテゴリ（続き）</h5>
                            <ul class="footer-nav-list">
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=90">低用量ピル・アフターピル</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=a0">睡眠・メンタルケア</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=b0">女性ケア</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=70">性病・感染症・抗生剤</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=c0">ジェネリック医薬品</a></li>
                                <li><a href="<?php echo G5_URL ?>/shop/list.php?ca_id=d0">アナボリック ステロイド</a></li>
                            </ul>
                        </div>

                        <!-- Column 4: サービス -->
                        <div class="footer-nav-col">
                            <h5 class="footer-nav-title">サービス</h5>
                            <ul class="footer-nav-list">
                                <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=provision">特商法に基づく表示</a></li>
                                <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=Privacy1">プライバシーポリシー</a></li>
                                <li><a href="https://lin.ee/fmW3Fgs" target="_blank">LINE友だち追加</a></li>
                                <li><a href="mailto:<?php echo $config['cf_admin_email']; ?>">メールお問い合わせ</a></li>
                                <li><a href="<?php echo G5_URL ?>/bbs/faq.php">ポイントシステム</a></li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

            <!-- ② ポリシー横並びリンク -->
            <div class="footer-policy-bar">
                <div class="container">
                    <ul class="footer-policy-list">
                        <li><a href="<?php echo G5_URL ?>/bbs/qalist.php">お問い合わせ</a></li>
                        <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=provision">特定商取引法に基づく表記</a></li>
                        <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=Privacy1">プライバシーポリシー</a></li>
                        <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=delivery">送料・配送について</a></li>
                        <li><a href="<?php echo G5_URL ?>/bbs/content.php?co_id=Shopping">お買い物ガイド</a></li>
                        <?php if ($is_login) { ?>
                        <li><a href="<?php echo G5_URL ?>/bbs/logout.php">ログアウト</a></li>
                        <?php } else { ?>
                        <li><a href="<?php echo G5_URL ?>/bbs/login.php">ログイン</a></li>
                        <?php } ?>
                    </ul>
                </div>
            </div>

            <!-- ③ ロゴ・説明文・SNS -->
            <div class="footer-bottom-section">
                <div class="container">
                    <div class="footer-bottom-inner">
                        <div class="footer-bottom-left">
                            <div class="footer-bottom-logo">
                                <a href="<?php echo G5_URL ?>">
                                    <img src="<?php echo G5_THEME_IMG_URL; ?>/shop_logo.png" alt="<?php echo $config['cf_title']; ?>">
                                </a>
                            </div>
                            <div class="footer-bottom-desc">
                                <p>医薬品・サプリメントの個人輸入代行サービスOPAmallが、お客様の個人情報を最優先に管理し、100%正規品の医薬品をご自宅または郵便局留めにてお届けします！</p>
                                <p class="footer-notice">※医薬品の個人輸入は、輸入者自身の個人的な使用を目的とする範囲でのみ認められています。</p>
                            </div>
                        </div>
                        <div class="footer-bottom-right">
                            <p class="footer-sns-label">OPAmallをフォローしよう！</p>
                            <div class="footer-sns-icons">
                                <a href="https://lin.ee/fmW3Fgs" target="_blank" class="footer-sns-btn footer-sns-line" aria-label="LINE">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
                                </a>
                                <a href="#" class="footer-sns-btn footer-sns-x" aria-label="X(Twitter)">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                                </a>
                                <a href="#" class="footer-sns-btn footer-sns-insta" aria-label="Instagram">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="footer-copyright">
                        <span class="en-font">Copyright &copy; OPAmall. All Rights Reserved.</span>
                    </div>
                </div>
            </div>

        </div>
    </footer>
</div>

<form name="fitem_for_list" method="post" action="">
    <input type="hidden" name="url">
    <input type="hidden" name="it_id">
</form>

<?php
if ($config['cf_analytics']) {
    echo $config['cf_analytics'];
}
?>

<script src="<?php echo G5_JS_URL; ?>/sns.js"></script>

<?php
include_once(G5_THEME_PATH.'/tail.sub.php');
?>
