<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

// add_stylesheet('css 구문', 출력순서); 숫자가 작을 수록 먼저 출력됨
add_stylesheet('<link rel="stylesheet" href="'.$qa_skin_url.'/style.css">', 0);
?>
<style>
.filebox .upload-name {
    display: inline-block;
    height: 40px;
    padding: 0 10px;
    vertical-align: middle;
    border: 1px solid #dddddd;
    width: 78%;
    color: #999999;
}
.filebox label {
    display: inline-block;
    padding: 10px 20px;
    color: #fff;
    vertical-align: middle;
    background-color: #999999;
    cursor: pointer;
    height: 40px;
    margin-left: 10px;
}
.filebox input[type="file"] {
    position: absolute;
    width: 0;
    height: 0;
    padding: 0;
    overflow: hidden;
    border: 0;
}
</style>
<section id="bo_w" class="qa_write_board">
    <h2><?php echo _t('1:1문의 작성'); ?></h2>
    <!-- 게시물 작성/수정 시작 { -->
    <form name="fwrite" id="fwrite" action="<?php echo $action_url ?>" onsubmit="return fwrite_submit(this);" method="post" enctype="multipart/form-data" autocomplete="off">
    <input type="hidden" name="w" value="<?php echo $w ?>">
    <input type="hidden" name="qa_id" value="<?php echo $qa_id ?>">
    <input type="hidden" name="sca" value="<?php echo $sca ?>">
    <input type="hidden" name="stx" value="<?php echo $stx ?>">
    <input type="hidden" name="page" value="<?php echo $page ?>">

    <div class="qa_write_intro">
        <span class="qa_write_kicker">CUSTOMER CARE</span>
        <h1><?php echo ($w=='u') ? _t('お問い合わせの編集') : (($w=='r') ? _t('追加のお問い合わせ') : _t('1:1 お問い合わせ')); ?></h1>
        <p><?php echo _t('お問い合わせ内容をご記入いただくと、確認の上ご回答いたします。'); ?></p>
        <?php if ($w=='' || $w=='r') { ?>
        <div class="qa_response_notice" role="note">
            <span class="qa_response_notice_icon" aria-hidden="true"><i class="fa fa-info" aria-hidden="true"></i></span>
            <div>
                <strong><?php echo _t('ご回答について'); ?></strong>
                <p><?php echo _t('お問い合わせは受付順に順次対応しております。'); ?><br><?php echo _t('担当者が確認後、'); ?><b><?php echo _t('できるだけ早くご回答'); ?></b><?php echo _t('いたします。'); ?></p>
                <small><?php echo _t('お問い合わせ状況によりご回答までお時間をいただく場合がございます。予めご了承ください。'); ?></small>
            </div>
        </div>
        <?php } ?>
    </div>
    <?php
    // 에디터 미사용시에도 줄바꿈이 <br>로 자동 변환되도록 항상 2(자동 줄바꿈)로 고정, 별도 체크박스는 노출하지 않음
    $option = '';
    $option_hidden = $is_dhtml_editor ? '<input type="hidden" name="qa_html" value="1">' : '<input type="hidden" name="qa_html" value="2">';
    echo $option_hidden;
    ?>

    <?php
    // 분류는 사용자가 고르지 않고 기본 분류로 자동 지정, 제목도 고정값 사용
    $default_category = $qaconfig['qa_category'] ? trim(explode('|', $qaconfig['qa_category'])[0]) : '';
    $qa_category_value = !empty($write['qa_category']) ? $write['qa_category'] : $default_category;
    $qa_subject_value  = !empty($write['qa_subject']) ? get_text($write['qa_subject']) : '1:1お問い合わせ';
    ?>
    <input type="hidden" name="qa_category" value="<?php echo $qa_category_value; ?>">
    <input type="hidden" name="qa_subject" value="<?php echo $qa_subject_value; ?>">

    <div class="form_01">
        <ul>
            <?php if ($is_email) { ?>
            <li class="bo_w_mail">
                <label for="qa_email" class="qa_field_label"><?php echo _t('이메일'); ?></label>
                <input type="text" name="qa_email" value="<?php echo get_text($write['qa_email']); ?>" id="qa_email" <?php echo $req_email; ?> class="<?php echo $req_email.' '; ?>frm_input full_input email" size="50" maxlength="100" placeholder="<?php echo _t('이메일'); ?>">
                <label for="qa_email_recv" class="qa_email_recv_check">
                    <input type="checkbox" name="qa_email_recv" id="qa_email_recv" value="1" <?php echo ($w=='' || $write['qa_email_recv']) ? 'checked="checked"' : ''; ?>>
                    <span><?php echo _t('답변받기'); ?></span>
                </label>
            </li>
            <?php } ?>

            <?php if ($is_hp) { ?>
            <li class="bo_w_hp">
                <label for="qa_hp" class="qa_field_label"><?php echo _t('휴대폰'); ?></label>
                <input type="text" name="qa_hp" value="<?php echo get_text($write['qa_hp']); ?>" id="qa_hp" <?php echo $req_hp; ?> class="<?php echo $req_hp.' '; ?>frm_input full_input" size="30" placeholder="<?php echo _t('휴대폰'); ?>">
                <?php if($qaconfig['qa_use_sms']) { ?>
                <span class="qa_check_inline"><input type="checkbox" name="qa_sms_recv" id="qa_sms_recv" value="1" <?php if($write['qa_sms_recv']) echo 'checked="checked"'; ?>> <label for="qa_sms_recv" class="frm_info"><?php echo _t('답변등록 SMS알림 수신'); ?></label></span>
                <?php } ?>
            </li>
            <?php } ?>

            <?php if (empty($write['qa_type'])) include __DIR__.'/qa-order-selector.inc.php'; ?>

            <li class="qa_content_wrap <?php echo $is_dhtml_editor ? $config['cf_editor'] : ''; ?>">
                <label for="qa_content" class="qa_field_label"><?php echo _t('내용'); ?><em><?php echo _t('필수'); ?></em></label>
                    <?php echo $editor_html; // 에디터 사용시는 에디터로, 아니면 textarea 로 노출 ?>

            </li>

            <?php if ($option) { ?>
            <li>
                <?php echo _t('옵션'); ?>
                <?php echo $option; ?>
            </li>
            <?php } ?>

            <li class="qa_file_section">
                <div class="qa_photo_section" id="qa_photo_section" data-max-bytes="<?php echo (int)$qaconfig['qa_upload_size']; ?>">
                    <div class="qa_photo_heading">
                        <span class="qa_photo_icon"><i class="fa fa-camera" aria-hidden="true"></i></span>
                        <div>
                            <strong><?php echo _t('写真添付'); ?></strong>
                            <p><?php echo _t('写真を選択するか、コピーした写真を貼り付けてください。'); ?></p>
                        </div>
                    </div>
                    <div class="qa_photo_dropzone" id="qa_photo_dropzone" tabindex="0" role="button" aria-label="<?php echo _t('写真の添付または貼り付け'); ?>">
                        <i class="fa fa-picture-o" aria-hidden="true"></i>
                        <b><?php echo _t('写真をここに貼り付けるか選択してください'); ?></b>
                        <span>GIF・JPG・JPEG・PNG・WebP・HEIC・HEIF / <?php echo _t('1.0MB超過時に自動圧縮'); ?> / <?php echo _t('最大2枚'); ?></span>
                        <button type="button" class="qa_photo_choose" id="qa_photo_choose"><i class="fa fa-plus" aria-hidden="true"></i> <?php echo _t('写真を選択'); ?></button>
                    </div>
                    <input type="file" id="qa_photo_picker" class="qa_photo_picker" accept=".gif,.jpg,.jpeg,.png,.webp,.heic,.heif,image/gif,image/jpeg,image/png,image/webp,image/heic,image/heif" multiple>

                    <input type="file" name="bf_file[1]" id="bf_file_1" class="qa_photo_input" accept=".gif,.jpg,.jpeg,.png,.webp,.heic,.heif,image/gif,image/jpeg,image/png,image/webp,image/heic,image/heif" title="<?php echo _t('파일첨부'); ?> 1">
                    <input type="file" name="bf_file[2]" id="bf_file_2" class="qa_photo_input" accept=".gif,.jpg,.jpeg,.png,.webp,.heic,.heif,image/gif,image/jpeg,image/png,image/webp,image/heic,image/heif" title="<?php echo _t('파일첨부'); ?> 2">

                    <ul class="qa_photo_list" id="qa_photo_list" aria-live="polite"></ul>
                    <p class="qa_photo_message" id="qa_photo_message" role="alert"></p>

                    <?php if($w == 'u' && ($write['qa_file1'] || $write['qa_file2'])) { ?>
                    <div class="qa_existing_files">
                        <?php if($write['qa_file1']) { ?><span class="qa_check_inline"><input type="checkbox" id="bf_file_del1" name="bf_file_del[1]" value="1"> <label for="bf_file_del1"><?php echo $write['qa_source1']; ?> <?php echo _t('파일 삭제'); ?></label></span><?php } ?>
                        <?php if($write['qa_file2']) { ?><span class="qa_check_inline"><input type="checkbox" id="bf_file_del2" name="bf_file_del[2]" value="1"> <label for="bf_file_del2"><?php echo $write['qa_source2']; ?> <?php echo _t('파일 삭제'); ?></label></span><?php } ?>
                    </div>
                    <?php } ?>
                </div>
            </li>
        </ul>
    </div>

    <div class="btn_confirm">
        <a href="<?php echo $list_href; ?>" class="btn_cancel btn"><i class="fa fa-list" aria-hidden="true"></i> <?php echo _t('목록'); ?></a>
        <button type="submit" value="<?php echo _t('작성완료'); ?>" id="btn_submit" accesskey="s" class="btn_submit btn"><i class="fa fa-check" aria-hidden="true"></i> <?php echo _t('작성완료'); ?> </button>

    </div>
    </form>

    <script>
    (function() {
        var qaPhotoI18n = {
            formatError: "<?php echo _t('GIF、JPG、JPEG、PNG、WebP、HEIC、HEIF 形式の写真のみ添付できます。'); ?>",
            mimeError: "<?php echo _t('写真のファイル形式を確認できません。元の写真かご確認ください。'); ?>",
            sizePrefix: "<?php echo _t('写真を'); ?>",
            sizeSuffix: "<?php echo _t('以下に圧縮できませんでした。他の写真を選択してください。'); ?>",
            heicError: "<?php echo _t('容量の大きいHEIC/HEIF写真はこのブラウザで自動圧縮できません。JPGまたはPNGに変換して添付してください。'); ?>",
            dimensionError: "<?php echo _t('写真のサイズを読み取れません。他の写真を選択してください。'); ?>",
            compressFailPrefix: "<?php echo _t('圧縮後も写真が'); ?>",
            compressFailSuffix: "<?php echo _t('より大きいです。より小さい写真を選択してください。'); ?>",
            readySuffix: "<?php echo _t('枚準備完了 ・ 写真は最大2枚まで添付できます。'); ?>",
            slotFullError: "<?php echo _t('写真は最大2枚まで添付できます。'); ?>",
            compressing: "<?php echo _t('大きい写真を自動圧縮しています…'); ?>",
            removeLabel: "<?php echo _t('削除'); ?>",
            pastedPrefix: "pasted-photo-"
        };

        var section = document.getElementById('qa_photo_section');
        if (!section) return;
        var picker = document.getElementById('qa_photo_picker');
        var chooseButton = document.getElementById('qa_photo_choose');
        var dropzone = document.getElementById('qa_photo_dropzone');
        var photoList = document.getElementById('qa_photo_list');
        var message = document.getElementById('qa_photo_message');
        var content = document.getElementById('qa_content');
        var slots = [document.getElementById('bf_file_1'), document.getElementById('bf_file_2')];
        var acceptedExtensions = ['gif', 'jpg', 'jpeg', 'png', 'webp', 'heic', 'heif'];
        var acceptedMimes = ['image/gif', 'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'image/heic-sequence', 'image/heif-sequence'];
        var maxBytes = Number(section.getAttribute('data-max-bytes')) || 1048576;
        var previewUrls = [];

        function bytesText(size) {
            return (size / 1024 / 1024).toFixed(size >= 1024 * 1024 ? 1 : 2) + 'MB';
        }
        function fileExtension(file) {
            var parts = (file.name || '').toLowerCase().split('.');
            return parts.length > 1 ? parts.pop() : '';
        }
        function showMessage(text, isError) {
            message.textContent = text || '';
            message.className = 'qa_photo_message' + (isError ? ' is_error' : '');
        }
        function validatePhoto(file, includeSize) {
            var extension = fileExtension(file);
            if (acceptedExtensions.indexOf(extension) === -1) return qaPhotoI18n.formatError;
            if (file.type && acceptedMimes.indexOf(file.type.toLowerCase()) === -1) return qaPhotoI18n.mimeError;
            if (includeSize && file.size > maxBytes) return qaPhotoI18n.sizePrefix + bytesText(maxBytes) + qaPhotoI18n.sizeSuffix;
            return '';
        }
        function loadImage(file) {
            return new Promise(function(resolve, reject) {
                var url = URL.createObjectURL(file), image = new Image();
                image.onload = function() { URL.revokeObjectURL(url); resolve(image); };
                image.onerror = function() { URL.revokeObjectURL(url); reject(new Error('decode')); };
                image.src = url;
            });
        }
        function imageBitmapOrImage(file) {
            if (window.createImageBitmap) return createImageBitmap(file).catch(function() { return loadImage(file); });
            return loadImage(file);
        }
        function canvasBlob(canvas, type, quality) { return new Promise(function(resolve) { canvas.toBlob(resolve, type, quality); }); }
        async function compressPhoto(file) {
            if (file.size <= maxBytes) return file;
            var image;
            try { image = await imageBitmapOrImage(file); }
            catch (error) { throw new Error(qaPhotoI18n.heicError); }
            var width = image.width || image.naturalWidth, height = image.height || image.naturalHeight;
            if (!width || !height) throw new Error(qaPhotoI18n.dimensionError);
            var scale = Math.min(1, Math.sqrt((maxBytes * 1.8) / file.size), 2400 / Math.max(width, height)), quality = 0.82, blob = null;
            for (var attempt = 0; attempt < 8; attempt++) {
                var canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.floor(width * scale)); canvas.height = Math.max(1, Math.floor(height * scale));
                var ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
                blob = await canvasBlob(canvas, 'image/jpeg', quality);
                if (blob && blob.size <= maxBytes * 0.96) break;
                if (quality > 0.5) quality -= 0.08; else scale *= 0.78;
            }
            if (image.close) image.close();
            if (!blob || blob.size > maxBytes) throw new Error(qaPhotoI18n.compressFailPrefix + bytesText(maxBytes) + qaPhotoI18n.compressFailSuffix);
            var base = (file.name || 'photo').replace(/\.[^.]+$/, '').replace(/[^\w぀-ヿ㐀-鿿-]+/g, '-').replace(/-+$/, '') || 'photo';
            return new File([blob], base + '.jpg', { type: 'image/jpeg', lastModified: Date.now() });
        }
        function emptySlot() {
            for (var i = 0; i < slots.length; i++) {
                if (!slots[i].files || !slots[i].files.length) return i;
            }
            return -1;
        }
        function putFile(slotIndex, file) {
            var transfer = new DataTransfer();
            transfer.items.add(file);
            slots[slotIndex].files = transfer.files;
        }
        function clearSlot(slotIndex) {
            slots[slotIndex].value = '';
            renderFiles();
        }
        function renderFiles() {
            previewUrls.forEach(function(url) { URL.revokeObjectURL(url); });
            previewUrls = [];
            photoList.innerHTML = '';
            var count = 0;
            slots.forEach(function(slot, index) {
                if (!slot.files || !slot.files.length) return;
                var file = slot.files[0];
                var item = document.createElement('li');
                var preview = document.createElement('span');
                preview.className = 'qa_photo_preview';
                if (file.type && file.type.indexOf('image/') === 0 && fileExtension(file) !== 'heic' && fileExtension(file) !== 'heif') {
                    var url = URL.createObjectURL(file);
                    previewUrls.push(url);
                    preview.style.backgroundImage = 'url("' + url + '")';
                } else {
                    preview.innerHTML = '<i class="fa fa-file-image-o" aria-hidden="true"></i>';
                }
                var details = document.createElement('span');
                details.className = 'qa_photo_details';
                var filename = document.createElement('b');
                filename.textContent = file.name;
                var metadata = document.createElement('small');
                metadata.textContent = (fileExtension(file) || 'image').toUpperCase() + ' · ' + bytesText(file.size);
                details.appendChild(filename);
                details.appendChild(metadata);
                var remove = document.createElement('button');
                remove.type = 'button';
                remove.className = 'qa_photo_remove';
                remove.innerHTML = '<i class="fa fa-times" aria-hidden="true"></i><span class="sound_only">' + qaPhotoI18n.removeLabel + '</span>';
                remove.addEventListener('click', function(slotNumber) {
                    return function() { clearSlot(slotNumber); };
                }(index));
                item.appendChild(preview);
                item.appendChild(details);
                item.appendChild(remove);
                photoList.appendChild(item);
                count++;
            });
            if (count) showMessage(count + qaPhotoI18n.readySuffix, false);
            else showMessage('', false);
        }
        function normalizePastedFile(file, number) {
            if (file.name) return file;
            var extensionByType = { 'image/gif': 'gif', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/heic': 'heic', 'image/heif': 'heif' };
            var extension = extensionByType[(file.type || '').toLowerCase()] || 'png';
            return new File([file], qaPhotoI18n.pastedPrefix + Date.now() + '-' + number + '.' + extension, { type: file.type || 'image/png' });
        }
        async function addFiles(files) {
            var errors = [];
            for (var number = 0; number < files.length; number++) {
                var file = normalizePastedFile(files[number], number + 1);
                var formatError = validatePhoto(file, false);
                if (formatError) { errors.push(file.name + ': ' + formatError); continue; }
                var index = emptySlot();
                if (index < 0) { errors.push(qaPhotoI18n.slotFullError); continue; }
                try {
                    if (file.size > maxBytes) { showMessage(qaPhotoI18n.compressing, false); file = await compressPhoto(file); }
                    var validation = validatePhoto(file, true);
                    if (validation) { errors.push(file.name + ': ' + validation); continue; }
                    putFile(index, file);
                } catch (error) { errors.push(file.name + ': ' + (error.message || qaPhotoI18n.compressFailSuffix)); }
            }
            renderFiles();
            if (errors.length) showMessage(errors[0], true);
        }
        function imagesFromClipboard(event) {
            var items = event.clipboardData && event.clipboardData.items ? event.clipboardData.items : [];
            var images = [];
            for (var i = 0; i < items.length; i++) {
                if (items[i].kind === 'file' && items[i].type.indexOf('image/') === 0) {
                    var image = items[i].getAsFile();
                    if (image) images.push(image);
                }
            }
            if (images.length) {
                event.preventDefault();
                addFiles(images);
            }
        }
        chooseButton.addEventListener('click', function(event) { event.stopPropagation(); picker.click(); });
        dropzone.addEventListener('click', function() { picker.click(); });
        dropzone.addEventListener('keydown', function(event) { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); picker.click(); } });
        picker.addEventListener('change', function() { if (picker.files.length) addFiles(picker.files); picker.value = ''; });
        dropzone.addEventListener('dragover', function(event) { event.preventDefault(); dropzone.classList.add('is_dragging'); });
        dropzone.addEventListener('dragleave', function() { dropzone.classList.remove('is_dragging'); });
        dropzone.addEventListener('drop', function(event) { event.preventDefault(); dropzone.classList.remove('is_dragging'); addFiles(event.dataTransfer.files); });
        dropzone.addEventListener('paste', imagesFromClipboard);
        if (content) content.addEventListener('paste', imagesFromClipboard);
        function bindSmartEditorImagePaste(attempt) {
            if (!window.oEditors || !oEditors.getById || !oEditors.getById['qa_content']) {
                if (attempt < 20) window.setTimeout(function() { bindSmartEditorImagePaste(attempt + 1); }, 300);
                return;
            }
            try {
                var smartEditor = oEditors.getById['qa_content'];
                var editorDocument = smartEditor.getWYSIWYGDocument();
                if (editorDocument && editorDocument.body) {
                    editorDocument.body.addEventListener('paste', imagesFromClipboard);
                    return;
                }
            } catch (error) {}
            if (attempt < 20) window.setTimeout(function() { bindSmartEditorImagePaste(attempt + 1); }, 300);
        }
        bindSmartEditorImagePaste(0);
        slots.forEach(function(slot) { slot.addEventListener('change', renderFiles); });
        renderFiles();
    })();

    function html_auto_br(obj)
    {
        if (obj.checked) {
            result = confirm("<?php echo _t('자동 줄바꿈을 하시겠습니까?')."<br>"._t('자동 줄바꿈은 게시물 내용중 줄바뀐 곳을').'<br>'._t('태그로 변환하는 기능입니다.'); ?>");
            if (result)
                obj.value = "2";
            else
                obj.value = "1";
        }
        else
            obj.value = "";
    }

    function fwrite_submit(f)
    {
        <?php echo $editor_js; // 에디터 사용시 자바스크립트에서 내용을 폼필드로 넣어주며 내용이 입력되었는지 검사함   ?>

        var subject = "";
        var content = "";
        $.ajax({
            url: g5_bbs_url+"/ajax.filter.php",
            type: "POST",
            data: {
                "subject": f.qa_subject.value,
                "content": f.qa_content.value
            },
            dataType: "json",
            async: false,
            cache: false,
            success: function(data, textStatus) {
                subject = data.subject;
                content = data.content;
            }
        });

        if (subject) {
            alert("<?php echo _t('제목에 금지단어'); ?>('"+subject+"')<?php echo _t('가 포함되어있습니다'); ?>");
            f.qa_subject.focus();
            return false;
        }

        if (content) {
            alert("<?php echo _t('내용에 금지단어'); ?>('"+content+"')<?php echo _t('가 포함되어있습니다'); ?>");
            if (typeof(ed_qa_content) != "undefined")
                ed_qa_content.returnFalse();
            else
                f.qa_content.focus();
            return false;
        }

        <?php if ($is_hp) { ?>
        var hp = f.qa_hp.value.replace(/[0-9\-]/g, "");
        if(hp.length > 0) {
            alert("<?php echo _t('휴대폰번호는 숫자, - 으로만 입력해 주십시오.'); ?>");
            return false;
        }
        <?php } ?>

        document.getElementById("btn_submit").disabled = "disabled";

        return true;
    }
    </script>
</section>
<!-- } 게시물 작성/수정 끝 -->
