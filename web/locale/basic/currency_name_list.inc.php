<?php
if (!defined('_GNUBOARD_')) exit; // 개별 페이지 접근 불가

/// currency name list
$g5['currency_name_list'] = array( 
'KRW' => _t('대한민국 원'),
'USD' => _t('미국 달러'),
'JPY100' => _t('일본 엔'),
'CNY' => _t('중국 위안'),
'EUR' => _t('유로'),
'GBP' => _t('영국 파운드'),

'CHF' => _t('스위스 프랑'),
'CAD' => _t('캐나다 달러'),
'NZD' => _t('뉴질랜드 달러'),
'HKD' => _t('홍콩 달러'),
'BRL' => _t('브라질 레알'),

'MXN' => _t('멕시코 페소'),
'AED' => _t('아랍에미리트 디르함'),
'KWD' => _t('쿠웨이트 디나르'),
'BHD' => _t('바레인 디나르'),
'INR' => _t('인도 루피'),

'SAR' => _t('사우디 리얄'),
'NOK' => _t('노르웨이 크로네'),
'DKK' => _t('덴마크 크로나'),
'MYR' => _t('말레이지아 링키트'),
'BDT' => _t('방글라데시 타카'),

'PKR' => _t('파키스탄 루피'),
'IDR100' => _t('인도네시아 루피아'),
'TWD' => _t('대만 달러'),
'PHP' => _t('필리핀 페소'),
'SEK' => _t('스웨덴 크로나'),

'AUD' => _t('호주 달러'),
'SGD' => _t('싱가폴 달러'),
'THB' => _t('태국 바트'),
'EGP' => _t('이집트 파운드'),
'BND' => _t('브루나이 달러'),

'ILS' => _t('이스라엘 쉐캐림'),
'JOD' => _t('요르단 디나르'),
'VND100' => _t('베트남 동'),
'RUB' => _t('러시아 루블'),
'HUF' => _t('헝가리 포린트'),

'PLN' => _t('폴란드 줄러티'),
'ZAR' => _t('남아프리카공화국 자르'),
'MNT' => _t('몽골 투그릭'),
'CZK' => _t('체코 코루나'),
'KZT' => _t('카자흐스탄 텡게'),

'QAR' => _t('카타르 리얄'),
'TRY' => _t('터키 리라'),
'MNT' => _t('몽골 투그릭'),
);

/// currency name list in english
$g5['currency_name_list_en'] = array( 
'KRW' => 'Korea Won',
'USD' => 'US Dollars',
'JPY100' => 'Japanese Yen',
'CNY' => 'Chinese Yuan',
'EUR' => 'Euro',
'GBP' => 'British Pounds',

'CHF' => 'Swiss Franc',
'CAD' => 'Canadian Dollars',
'NZD' => 'New Zealand Dollar',
'HKD' => 'Hong Kong Dollars',
'BRL' => 'Brazilian Real',

'MXN' => 'Mexican Pesos',
'AED' => 'UAE Dirham',
'KWD' => 'Kuwait Dinars',
'BHD' => 'Bahrain Dinars',
'INR' => 'Indian Rupees',

'SAR' => 'Saudi Riyal',
'NOK' => 'Norwegian Kroner',
'DKK' => 'Danish Krona',
'MYR' => 'Malaysia Ring Kit',
'BDT' => 'Bangladesh Taka',

'PKR' => 'Pakistani Rupees',
'IDR100' => 'Indonesian Rupiah',
'TWD' => 'Taiwan Dollars',
'PHP' => 'Philippine Pesos',
'SEK' => 'Swedish Krona',

'AUD' => 'Australian Dollars',
'SGD' => 'Singapore Dollar',
'THB' => 'Thai Baht',
'EGP' => 'Egyptian Pounds',
'BND' => 'Brunei Dollar',

'ILS' => 'Shakespeare in Israel',
'JOD' => 'Jordanian Dinar',
'VND100' => 'Vietnamese Dong',
'RUB' => 'Russian Rubles',
'HUF' => 'Hungarian Forint',

'PLN' => 'Polish Juliet',
'ZAR' => 'South Africa Rand',
'MNT' => 'Mongolian Tugrik',
'CZK' => 'Czech Koruna',
'KZT' => 'Kazakhstan Tenge',

'QAR' => 'Qatar Riyal',
'TRY' => 'Turkish Lira',
'MNT' => 'Mongolian Tugrik',
);

/// currency unit name list
$g5['currency_unit_name_list'] = array( 
'KRW' => _t('원'),
'USD' => _t('달러'),
'JPY100' => _t('엔'),
'CNY' => _t('위안'),
'EUR' => _t('유로'),
'GBP' => _t('파운드'),

'CHF' => _t('프랑'),
'CAD' => _t('달러'),
'NZD' => _t('달러'),
'HKD' => _t('달러'),
'BRL' => _t('레알'),

'MXN' => _t('페소'),
'AED' => _t('디르함'),
'KWD' => _t('디나르'),
'BHD' => _t('디나르'),
'INR' => _t('루피'),

'SAR' => _t('리얄'),
'NOK' => _t('크로네'),
'DKK' => _t('크로나'),
'MYR' => _t('링키트'),
'BDT' => _t('타카'),

'PKR' => _t('루피'),
'IDR100' => _t('루피아'),
'TWD' => _t('달러'),
'PHP' => _t('페소'),
'SEK' => _t('크로나'),

'AUD' => _t('달러'),
'SGD' => _t('달러'),
'THB' => _t('바트'),
'EGP' => _t('파운드'),
'BND' => _t('달러'),

'ILS' => _t('쉐캐림'),
'JOD' => _t('디나르'),
'VND100' => _t('동'),
'RUB' => _t('루블'),
'HUF' => _t('포린트'),

'PLN' => _t('줄러티'),
'ZAR' => _t('자르'),
'MNT' => _t('투그릭'),
'CZK' => _t('코루나'),
'KZT' => _t('텡게'),

'QAR' => _t('리얄'),
'TRY' => _t('리라'),
'MNT' => _t('투그릭'),
);

/// currency unit name list in english
$g5['currency_unit_name_list_en'] = array( 
'KRW' => 'Won',
'USD' => 'Dollar',
'JPY100' => 'Yen',
'CNY' => 'Yuan',
'EUR' => 'Euro',
'GBP' => 'Pound',

'CHF' => 'Franc',
'CAD' => 'Dollar',
'NZD' => 'Dollar',
'HKD' => 'Dollar',
'BRL' => 'Real',

'MXN' => 'Peso',
'AED' => 'Dirham',
'KWD' => 'Dinar',
'BHD' => 'Dinar',
'INR' => 'Rupee',

'SAR' => 'Riyal',
'NOK' => 'Kroner',
'DKK' => 'Krona',
'MYR' => 'Ring Kit',
'BDT' => 'Taka',

'PKR' => 'Rupee',
'IDR100' => 'Rupiah',
'TWD' => 'Dollar',
'PHP' => 'Peso',
'SEK' => 'Krona',

'AUD' => 'Dollar',
'SGD' => 'Dollar',
'THB' => 'Baht',
'EGP' => 'Pound',
'BND' => 'Dollar',

'ILS' => 'Shakespeare',
'JOD' => 'Dinar',
'VND100' => 'Dong',
'RUB' => 'Ruble',
'HUF' => 'Forint',

'PLN' => 'Juliet',
'ZAR' => 'Rand',
'MNT' => 'Tugrik',
'CZK' => 'Koruna',
'KZT' => 'Tenge',

'QAR' => 'Riyal',
'TRY' => 'Lira',
'MNT' => 'Tugrik',
);

/// currency unit symbol list
$g5['currency_unit_symbol_list'] = array( 
'KRW' => '₩',
'USD' => '$',
'JPY100' => '円',
'CNY' => '¥',
'EUR' => '€',
'GBP' => '£',

'CHF' => '₣',
'CAD' => '$',
'NZD' => '$',
'HKD' => '$',
'BRL' => 'R$',

'MXN' => '$',
'AED' => 'د.إ',
'KWD' => 'د.ك',
'BHD' => '.د.ب',
'INR' => '₹',

'SAR' => '﷼',
'NOK' => 'kr',
'DKK' => 'kr',
'MYR' => 'RM',
'BDT' => '৳',

'PKR' => '₨',
'IDR100' => 'Rp',
'TWD' => 'NT$',
'PHP' => '₱',
'SEK' => 'kr',

'AUD' => '$',
'SGD' => '$',
'THB' => '฿',
'EGP' => '£',
'BND' => '$',

'ILS' => '₪',
'JOD' => 'د.ا',
'VND100' => '₫',
'RUB' => 'р.',
'HUF' => 'Ft',

'PLN' => 'zł',
'ZAR' => 'R',
'MNT' => '₮',
'CZK' => 'Kč',
'KZT' => '〒',

'QAR' => 'ر.ق',
'TRY' => '₤',
'MNT' => '₮',
);
?>
