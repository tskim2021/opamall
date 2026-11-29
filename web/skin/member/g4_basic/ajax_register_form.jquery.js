var reg_mb_id_check = function() {
    $.ajax({
        type: 'POST',
        url: member_skin_url+'/ajax_mb_id_check.php',
        data: {
            'reg_mb_id': encodeURIComponent($('#reg_mb_id').val())
        },
        cache: false,
        async: false,
        success: function(result) {
            var msg = $('#msg_mb_id');
            switch(result) {
                case '110' : msg.html(g5_msg_input_eng_num_under).css('color', 'red'); break;
                case '120' : msg.html(g5_msg_input_above_3_chars).css('color', 'red'); break;
                case '130' : msg.html(g5_msg_id_using).css('color', 'red'); break;
                case '140' : msg.html(g5_msg_no_avail_reserv_id).css('color', 'red'); break;
                case '000' : msg.html(g5_msg_avail_id).css('color', 'blue'); break;
                default : alert(g5_msg_wrong_access + '\n\n' + result ); break;
            }
            $('#mb_id_enabled').val(result);
        }
    });
}

var reg_mb_nick_check = function() {
    $.ajax({
        type: 'POST',
        url: member_skin_url+'/ajax_mb_nick_check.php',
        data: {
            'reg_mb_nick': ($('#reg_mb_nick').val())
        },
        cache: false,
        async: false,
        success: function(result) {
            var msg = $('#msg_mb_nick');
            switch(result) {
                case '110' : msg.html(g5_msg_no_nickname_form).css('color', 'red'); break;
                case '120' : msg.html(g5_msg_above_2han_4eng).css('color', 'red'); break;
                case '130' : msg.html(g5_msg_used_nickname).css('color', 'red'); break;
                case '000' : msg.html(g5_msg_avail_nickname).css('color', 'blue'); break;
                default : alert(g5_msg_wrong_access + '\n\n' + result ); break;
            }
            $('#mb_nick_enabled').val(result);
        }
    });
}

var reg_mb_email_check = function() {
    $.ajax({
        type: 'POST',
        url: member_skin_url+'/ajax_mb_email_check.php',
        data: {
            'reg_mb_id': encodeURIComponent($('#reg_mb_id').val()),
            'reg_mb_email': $('#reg_mb_email').val()
        },
        cache: false,
        async: false,
        success: function(result) {
            var msg = $('#msg_mb_email');
            switch(result) {
                case '110' : msg.html(g5_msg_input_email).css('color', 'red'); break;
                case '120' : msg.html(g5_msg_wrong_email_form).css('color', 'red'); break;
                case '130' : msg.html(g5_msg_used_email).css('color', 'red'); break;
                case '000' : msg.html(g5_msg_avail_email).css('color', 'blue'); break;
                default : alert(g5_msg_wrong_access + '\n\n' + result ); break;
            }
            $('#mb_email_enabled').val(result);
        }
    });
}
