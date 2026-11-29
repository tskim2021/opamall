
<script src="/js/jquery-1.12.4.min.js"></script>
<style>
    * {box-sizing:border-box;}
    body{margin:0;padding:16px;background:#f7f9fb;font-family:inherit;}

    .address-search-form{padding:18px;background:#fff;border:1px solid #eef0f2;border-radius:16px;margin-bottom:16px;box-shadow:0 4px 16px rgba(17,135,207,.06);}
    .address-search-form > div{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}
    .address-search-form > div:first-child{margin-bottom:12px;}
    .address-search-form > div select{padding:0 12px;border:1px solid #e3e6ea;border-radius:10px;height:40px;min-width:120px;font-size:14px;background:#fafbfc;color:#333;}
    .address-search-form > div select:focus{border-color:#1187cf;background:#fff;outline:none;}
    .address-search-form > div label{width:auto;font-size:13px;font-weight:700;color:#333;}
    .address-search-form > div input[type="text"]{padding:0 12px;border:1px solid #e3e6ea;border-radius:10px;height:40px;font-size:14px;background:#fafbfc;flex:1;min-width:120px;}
    .address-search-form > div input[type="text"]:focus{border-color:#1187cf;background:#fff;outline:none;}
    .address-search-form > div button{background:#1187cf;color:#fff;border:0;height:40px;padding:0 20px;font-size:14px;font-weight:700;border-radius:999px;cursor:pointer;transition:background .2s ease;}
    .address-search-form > div button:hover{background:#0b6da8;}

    .address-list-container{background:#fff;border:1px solid #eef0f2;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(17,135,207,.06);}
    .address-list-container table{border-collapse:collapse;width:100%;}
    .address-list-container table tr{border-bottom:1px solid #f3f4f6;height:44px;font-size:13px;}
    .address-list-container table tbody tr:hover{background:#f7fbfe;}
    .address-list-container table th{border:0;background:#f7f9fb;text-align:center;padding:10px 8px;font-size:12px;color:#8a8f96;font-weight:700;}
    .address-list-container table td{border:0;text-align:center;padding:0 8px;color:#333;}
    .address-list-container table td:nth-child(1){width:120px;color:#1187cf;font-weight:700;}
    .address-list-container table td:nth-child(5){width:80px;}
    .address-list-container table button{background:#fff;color:#1187cf;border:1px solid #1187cf;height:28px;padding:0 14px;font-size:12px;font-weight:700;border-radius:999px;cursor:pointer;transition:background .2s ease, color .2s ease;}
    .address-list-container table button:hover{background:#1187cf;color:#fff;}
</style>
<div class="address-search-form">
    <div>
        <select name="address1">
            <option value="">都道府県名</option>
        </select>
        <select name="address2">
            <option value="">市区町村名</option>
        </select>
        <select name="address3">
            <option value="">町域名</option>
        </select>
    </div>
    
    <div>
        <label>郵便番号</label>
        <input type="text" name="zipcode" />
        <button id="search">search</button>
    </div>


</div>

<div class="address-list-container">
    <table border="1" class="address-list">
        <thead>
            <th>郵便番号</th>
            <th>都道府県名</th>
            <th>市区町村名</th>
            <th>町域名</th>
            <th></th>
        </thead>
        <tbody></tbody>
    </table>
</div>

<script>
    $.ajax({
        type: 'get',
        url: '/jpaddr.php',
        data: {
            'type': 'address1',
        },
        async: false,
        dataType: 'json',
    }).done((response) => {
        response.forEach(element => {
            $('select[name=address1]').append($('<option>').html(element).val(element));
        });
    });

    $("select[name=address1]").change(() => {
        $('select[name=address2] option').remove();
        $('select[name=address2]').append($('<option>').html('市区町村名').val(''));
        $('select[name=address3] option').remove();
        $('select[name=address3]').append($('<option>').html('町域名').val(''));

        $.ajax({
            type: 'get',
            url: '/jpaddr.php',
            data: {
                'type': 'address2',
                'address1': $("select[name=address1]").val(),
            },
            async: false,
            dataType: 'json',
        }).done((response) => {
            response.forEach(element => {
                $('select[name=address2]').append($('<option>').html(element).val(element));
            });
        });
    });

    $("select[name=address2]").change(() => {
        $('select[name=address3] option').remove();
        $('select[name=address3]').append($('<option>').html('町域名').val(''));

        $.ajax({
            type: 'get',
            url: '/jpaddr.php',
            data: {
                'type': 'address3',
                'address1': $("select[name=address1]").val(),
                'address2': $("select[name=address2]").val(),
            },
            async: false,
            dataType: 'json',
        }).done((response) => {
            response.forEach(element => {
                $('select[name=address3]').append($('<option>').html(element).val(element));
            });
        });
    });

    $('#search').click(() => {
        $.ajax({
            type: 'get',
            url: '/jpaddr.php',
            data: {
                'type': 'search',
                'address1': $("select[name=address1]").val(),
                'address2': $("select[name=address2]").val(),
                'address3': $("select[name=address3]").val(),
                'zipcode': $("input[name=zipcode]").val(),
            },
            async: false,
            dataType: 'json',
        }).done((response) => {
            $('.address-list tbody tr').remove();

            response.forEach(element => {
                const tr = $('<tr>');
                tr.append($('<td>').html(element.zipcode));
                tr.append($('<td>').html(element.address1));
                tr.append($('<td>').html(element.address2));
                tr.append($('<td>').html(element.address3));
                tr.append($('<button>').html('選択').attr('onclick', `selectAddress(${JSON.stringify(element)})`));

                $('.address-list tbody').append(tr);
            });
        });
    });

    const selectAddress = (address) => {
        window.parent.postMessage({
            'type': 'address',
            'address': address,
        }, '*');
    }
</script>