<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

function editor_html($id, $content, $is_dhtml_editor=true)
{
    global $g5, $config, $w, $board;
    static $js = true;

    if( $is_dhtml_editor && $content && !$w && (isset($board['bo_insert_content']) && !empty($board['bo_insert_content']) ) ){       //글쓰기 기본 내용 처리
        if( preg_match('/\r|\n/', $content) && $content === strip_tags($content, '<a><strong><b>') ) {  //textarea로 작성되고, html 내용이 없다면
            $content = nl2br($content);
        }
    }

    $editor_url = G5_EDITOR_URL.'/'.$config['cf_editor'];

    $html = "";
    $html .= "<span class=\"sound_only\">ウェブエディター開始</span>";

    if ($is_dhtml_editor && $js) {
        $html .= "\n".'<script src="https://cdn.jsdelivr.net/npm/tinymce@6/tinymce.min.js" referrerpolicy="origin"></script>';
        $html .= "\n".'<script src="https://cdn.jsdelivr.net/npm/tinymce-i18n@23/langs6/ja.min.js" referrerpolicy="origin"></script>';
        $html .= "\n<script>";
        $html .= '
        tinymce.init({
            selector: "textarea.tinymce-editor",
            language: "ja",
            height: 300,
            menubar: false,
            branding: false,
            statusbar: true,
            plugins: "advlist autolink lists link image charmap preview anchor searchreplace visualblocks code fullscreen insertdatetime media table wordcount",
            toolbar: "undo redo | blocks | bold italic underline forecolor | alignleft aligncenter alignright | bullist numlist outdent indent | link image media table | removeformat | fullscreen code",
            images_upload_url: "'.$editor_url.'/upload.php",
            images_upload_credentials: true,
            paste_data_images: true,
            relative_urls: false,
            remove_script_host: false,
            convert_urls: false,
            entity_encoding: "raw",
            content_style: "body{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:14px}"
        });
        ';
        $html .= "\n</script>";
        $js = false;
    }

    $tinymce_class = $is_dhtml_editor ? "tinymce-editor" : "";
    $html .= "\n<textarea id=\"$id\" name=\"$id\" class=\"$tinymce_class\" maxlength=\"65536\" style=\"width:100%;height:300px\">$content</textarea>";
    $html .= "\n<span class=\"sound_only\">ウェブエディター終了</span>";
    return $html;
}


// textarea 로 값을 넘긴다. javascript 반드시 필요
function get_editor_js($id, $is_dhtml_editor=true)
{
    if ($is_dhtml_editor) {
        return "if (typeof tinymce !== 'undefined' && tinymce.get('{$id}')) { tinymce.get('{$id}').save(); }\nvar {$id}_editor_data = document.getElementById('{$id}').value;\n";
    } else {
        return "var {$id}_editor = document.getElementById('{$id}');\n";
    }
}


//  textarea 의 값이 비어 있는지 검사
function chk_editor_js($id, $is_dhtml_editor=true)
{
    if ($is_dhtml_editor) {
        return "if (!{$id}_editor_data || {$id}_editor_data.replace(/<[^>]*>|&nbsp;|\\s/g, '') === '') { alert(\"内容を入力してください。\"); if (typeof tinymce !== 'undefined' && tinymce.get('{$id}')) tinymce.get('{$id}').focus(); return false; }\n";
    } else {
        return "if (!{$id}_editor.value) { alert(\"内容を入力してください。\"); {$id}_editor.focus(); return false; }\n";
    }
}
?>
