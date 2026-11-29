<?php
if (!defined('_GNUBOARD_')) exit;

// 품목별 재화등에 관한 상품요약 정보
$item_info = array(
    "wear"=>array(
        "title"=>_t("의류"),
        "article"=>array(
            "material"=>array(_t("제품소재"), _t("섬유의 조성 또는 혼용률을 백분율로 표시, 기능성인 경우 성적서 또는 허가서")),
            "color"=>array(_t("색상"), ""),
            "size"=>array(_t("치수"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "caution"=>array(_t("세탁방법 및 취급시 주의사항"), ""),
            "manufacturing_ym"=>array(_t("제조연월"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "shoes"=>array(
        "title"=>_t("구두/신발"),
        "article"=>array(
            "material"=>array(_t("제품소재"), _t("운동화인 경우에는 겉감, 안감을 구분하여 표시")),
            "color"=>array(_t("색상"), ""),
            "size"=>array(_t("치수-발길이"), _t("해외사이즈 표기 시 국내사이즈 병행 표기 (mm)")),
            "height"=>array(_t("치수-굽높이"), _t("굽 재료를 사용하는 여성화에 한함 (cm)")),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "caution"=>array(_t("취급시 주의사항"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "bag"=>array(
        "title"=>_t("가방"),
        "article"=>array(
            "kind"=>array(_t("종류"), ""),
            "material"=>array(_t("소재"), ""),
            "color"=>array(_t("색상"), ""),
            "size"=>array(_t("크기"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "caution"=>array(_t("취급시 주의사항"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "fashion"=>array(
        "title"=>_t("패션잡화(모자/벨트/액세서리)"),
        "article"=>array(
            "kind"=>array(_t("종류"), ""),
            "material"=>array(_t("소재"), ""),
            "size"=>array(_t("치수"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "caution"=>array(_t("취급시 주의사항"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "bedding"=>array(
        "title"=>_t("침구류/커튼"),
        "article"=>array(
            "material"=>array(_t("제품소재"), _t("(섬유의 조성 또는 혼용률을 백분율로 표시) 충전재를 사용한 제품은 충전재를 함께 표기")),
            "color"=>array(_t("색상"), ""),
            "size"=>array(_t("치수"), ""),
            "component" =>array(_t("제품구성"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "caution"=>array(_t("세탁방법 및 취급시 주의사항"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "furniture"=>array(
        "title"=>_t("가구(침대/소파/싱크대/DIY제품)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "certification"=>array(_t("KC 인증 필 유무"), _t("(품질경영 및 공산품안전관리법 상 안전&middot;품질표시대상공산품에 한함)")),
            "color"=>array(_t("색상"), ""),
            "component" =>array(_t("구성품"), ""),
            "material"=>array(_t("주요소재"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)<br />구성품 별 제조자가 다른 경우 각 구성품의 제조자, 수입자")),
            "madein"=>array(_t("제조국"), _t("구성품 별 제조국이 다른 경우 각 구성품의 제조국")),
            "size"=>array(_t("크기"), ""),
            "delivery"=>array(_t("배송&middot;설치비용"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "image_appliances"=>array(
        "title"=>_t("영상가전 (TV류)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("전기용품 안전인증 필 유무"), _t("전기용품안전관리법 상 안전인증대상전기용품, 자율안전확인대상전기용품, 공급자적합성확인대상전기용품에 한함")),
            "rated_voltage"=>array(_t("정격전압"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "power_consumption"=>array(_t("소비전력"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "energy_efficiency"=>array(_t("에너지효율등급"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), _t("구성품 별 제조국이 다른 경우 각 구성품의 제조국")),
            "size"=>array(_t("크기"), _t("형태포함")),
            "display_specification"=>array(_t("화면사양"), _t("크기, 해상도, 화면비율 등")),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "home_appliances"=>array(
        "title"=>_t("가정용전기제품(냉장고/세탁기/식기세척기/전자레인지)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("전기용품 안전인증 필 유무"), _t("전기용품안전관리법 상 안전인증대상전기용품, 자율안전확인대상전기용품, 공급자적합성확인대상전기용품에 한함")),
            "rated_voltage"=>array(_t("정격전압"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "power_consumption"=>array(_t("소비전력"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "energy_efficiency"=>array(_t("에너지효율등급"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "size"=>array(_t("크기"), _t("형태포함")),
            "display_specification"=>array(_t("화면사양"), _t("크기, 해상도, 화면비율 등")),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "season_appliances"=>array(
        "title"=>_t("계절가전(에어컨/온풍기)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("전기용품 안전인증 필 유무"), _t("전기용품안전관리법 상 안전인증대상전기용품, 자율안전확인대상전기용품, 공급자적합성확인대상전기용품에 한함")),
            "rated_voltage"=>array(_t("정격전압"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "power_consumption"=>array(_t("소비전력"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "energy_efficiency"=>array(_t("에너지효율등급"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "size"=>array(_t("크기"), _t("형태 및 실외기 포함")),
            "area"=>array(_t("냉난방면적"), ""),
            "installation_costs"=>array(_t("추가설치비용"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "office_appliances"=>array(
        "title"=>_t("사무용기기(컴퓨터/노트북/프린터)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("KCC 인증 필 유무"), _t("전파법 상 인증대상상품에 한함, MIC 인증 필 혼용 가능")),
            "rated_voltage"=>array(_t("정격전압"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "power_consumption"=>array(_t("소비전력"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "energy_efficiency"=>array(_t("에너지효율등급"), _t("에너지이용합리화법 상 의무대상상품에 한함")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), _t("구성품 별 제조국이 다른 경우 각 구성품의 제조국")),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("무게"), _t("무게는 노트북에 한함")),
            "specification"=>array(_t("주요사양"), _t("컴퓨터와 노트북의 경우 성능, 용량, 운영체제 포함여부 등 / 프린터의 경우 인쇄 속도 등")),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "optics_appliances"=>array(
        "title"=>_t("광학기기(디지털카메라/캠코더)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("KCC 인증 필 유무"), _t("전파법 상 인증대상상품에 한함, MIC 인증 필 혼용 가능")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("무게"), ""),
            "specification"=>array(_t("주요사양"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "microelectronics"=>array(
        "title"=>_t("소형전자(MP3/전자사전등)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("KCC 인증 필 유무"), _t("전파법 상 인증대상상품에 한함, MIC 인증 필 혼용 가능")),
            "rated_voltage"=>array(_t("정격전압"), ""),
            "power_consumption"=>array(_t("소비전력"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("무게"), ""),
            "specification"=>array(_t("주요사양"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "mobile"=>array(
        "title"=>_t("휴대폰"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("KCC 인증 필 유무"), _t("전파법 상 인증대상상품에 한함, MIC 인증 필 혼용 가능")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("무게"), ""),
            "telecom"=>array(_t("이동통신사"), ""),
            "join_process"=>array(_t("가입절차"), ""),
            "extra_burden"=>array(_t("소비자의 추가적인 부담사항 "), _t("가입비, 유심카드 구입비 등 추가로 부담하여야 할 금액, 부가서비스, 의무사용기간, 위약금 등")),
            "specification"=>array(_t("주요사양"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "navigation"=>array(
        "title"=>_t("네비게이션"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("KCC 인증 필 유무"), _t("전파법 상 인증대상상품에 한함, MIC 인증 필 혼용 가능")),
            "rated_voltage"=>array(_t("정격전압"), ""),
            "power_consumption"=>array(_t("소비전력"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("무게"), ""),
            "specification"=>array(_t("주요사양"), ""),
            "update_cost"=>array(_t("맵 업데이트 비용"), ""),
            "freecost_period"=>array(_t("무상기간"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "car"=>array(
        "title"=>_t("자동차용품(자동차부품/기타자동차용품)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "certification"=>array(_t("자동차부품 자기인증 유무 "), _t("자동차 관리법 상 인증 대상 자동차 부품에 한함")),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), _t("구성품 별 제조국이 다른 경우 각 구성품의 제조국")),
            "size"=>array(_t("크기"), ""),
            "apply_model"=>array(_t("적용차종"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "medical"=>array(
        "title"=>_t("의료기기"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "license_number"=>array(_t("의료기기법상 허가&middot;신고 번호"), _t("허가&middot;신고 대상 의료기기에 한함")),
            "advertising"=>array(_t("광고사전심의필 유무"), ""),
            "certification"=>array(_t("전기용품안전관리법상 KC 인증 필 유무 "), _t("안전인증 또는 자율안전확인 대상 전기용품에 한함")),
            "rated_voltage"=>array(_t("정격전압"), _t("전기용품에 한함")),
            "power_consumption"=>array(_t("소비전력"), _t("전기용품에 한함")),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "appliances_purpose"=>array(_t("제품의 사용목적"), ""),
            "appliances_usage"=>array(_t("제품의 사용목적"), ""),
            "display_specification"=>array(_t("화면사양"), _t("(크기, 해상도, 화면비율 등)")),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "kitchenware"=>array(
        "title"=>_t("주방용품"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "material"=>array(_t("재질"), ""),
            "component"=>array(_t("구성품"), ""),
            "size"=>array(_t("크기"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "import_declaration"=>array(_t("식품위생법에 따른 수입 신고"), _t("식품위생법에 따른 수입 기구&middot;용기의 경우 \"식품위생법에 따른 수입신고를 필함\"의 문구")),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "cosmetics"=>array(
        "title"=>_t("화장품"),
        "article"=>array(
            "capacity"=>array(_t("용량 또는 중량"), ""),
            "specification"=>array(_t("제품 주요사양"), _t("피부타입, 색상(호, 번) 등")),
            "expiration_date"=>array(_t("사용기한 또는 개봉 후 사용기간"), _t("개봉 후 사용기간을 기재할 경우에는 제조연월일을 병행표기")),
            "usage"=>array(_t("사용방법"), ""),
            "maker"=>array(_t("제조자"), ""),
            "distributor"=>array(_t("제조판매업자"), ""),
            "madein"=>array(_t("제조국"), ""),
            "mainingredient"=>array(_t("주요성분"), _t("유기농 화장품의 경우 유기농 원료 함량 포함")),
            "certification"=>array(_t("식품의약품안전청 심사 필 유무"), _t("기능성 화장품의 경우 화장품법에 따른 식품의약품안전청 심사 필 유무 (미백, 주름개선, 자외선차단 등)")),
            "caution"=>array(_t("사용할 때 주의사항"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "jewelry"=>array(
        "title"=>_t("귀금속/보석/시계류"),
        "article"=>array(
            "material"=>array(_t("소재"), ""),
            "purity"=>array(_t("순도"), ""),
            "band"=>array(_t("밴드재질"), _t("시계의 경우")),
            "weight"=>array(_t("중량"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), _t("원산지와 가공지 등이 다를 경우 함께 표기")),
            "size"=>array(_t("치수"), ""),
            "caution"=>array(_t("착용 시 주의사항"), ""),
            "specification"=>array(_t("주요사양"), _t("귀금속, 보석류는 등급, 시계는 기능, 방수 등")),
            "provide_warranty"=>array(_t("보증서 제공여부"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("A/S 책임자와 전화번호"), ""),
        )
    ),
    "food"=>array(
        "title"=>_t("식품(농수산물)"),
        "article"=>array(
            "weight"=>array(_t("포장단위별 용량(중량)"), ""),
            "quantity"=>array(_t("포장단위별 수량"), ""),
            "size"=>array(_t("포장단위별 크기"), ""),
            "producer"=>array(_t("생산자"), _t("수입품의 경우 수입자를 함께 표기")),
            "origin"=>array(_t("원산지"), _t("농수산물의 원산지 표시에 관한 법률에 따른 원산지")),
            "manufacturing_ymd"=>array(_t("제조연월일"), _t("포장일 또는 생산연도")),
            "expiration_date"=>array(_t("유통기한 또는 품질유지기한"), ""),
            "law_content"=>array(_t("관련법상 표시사항"), _t("농산물 - 농산물품질관리법상 유전자변형농산물 표시, 지리적표시<br />축산물 - 축산법에 따른 등급 표시, 쇠고기의 경우 이력관리에 따른 표시 유무<br />수산물 - 수산물품질관리법상 유전자변형수산물 표시, 지리적표시<br />수입식품에 해당하는 경우  \"식품위생법에 따른 수입신고를 필함\"의 문구")),
            "product_composition"=>array(_t("상품구성"), ""),
            "keep"=>array(_t("보관방법 또는 취급방법"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "general_food"=>array(
        "title"=>_t("가공식품"),
        "article"=>array(
            "food_type"=>array(_t("식품의 유형"), ""),
            "producer"=>array(_t("생산자"), ""),
            "location"=>array(_t("소재지"), _t("수입품의 경우 수입자를 함께 표기")),
            "manufacturing_ymd"=>array(_t("제조연월일"), ""),
            "expiration_date"=>array(_t("유통기한 또는 품질유지기한"), ""),
            "weight"=>array(_t("포장단위별 용량(중량)"), ""),
            "quantity"=>array(_t("포장단위별 수량"), ""),
            "ingredients"=>array(_t("원재료명 및 함량"), _t("농수산물의 원산지 표시에 관한 법률에 따른 원산지 표시 포함")),
            "nutrition_component"=>array(_t("영양성분"), _t("식품위생법에 따른 영양성분 표시대상 식품에 한함")),
            "genetically_modified"=>array(_t("유전자재조합식품에 해당하는 경우의 표시"), ""),
            "baby_food"=>array(_t("영유아식 또는 체중조절식품 등에 해당하는 경우 표시광고 사전심의필"), ""),
            "imported_food"=>array(_t("수입식품에 해당하는 경우 “식품위생법에 따른 수입신고를 필함”의 문구"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "diet_food"=>array(
        "title"=>_t("건강기능식품"),
        "article"=>array(
            "food_type"=>array(_t("식품의 유형"), ""),
            "producer"=>array(_t("생산자"), ""),
            "location"=>array(_t("소재지"), _t("수입품의 경우 수입자를 함께 표기")),
            "manufacturing_ymd"=>array(_t("제조연월일"), ""),
            "expiration_date"=>array(_t("유통기한 또는 품질유지기한"), ""),
            "waight"=>array(_t("포장단위별 용량(중량)"), ""),
            "quantity"=>array(_t("포장단위별 수량"), ""),
            "ingredients"=>array(_t("원재료명 및 함량"), _t("농수산물의 원산지 표시에 관한 법률에 따른 원산지 표시 포함")),
            "nutrition"=>array(_t("영양정보"), ""),
            "specification"=>array(_t("기능정보"), ""),
            "intake"=>array(_t("섭취량, 섭취방법 및 섭취 시 주의사항"), ""),
            "disease"=>array(_t("질병의 예방 및 치료를 위한 의약품이 아니라는 내용의 표현"), ""),
            "genetically_modified"=>array(_t("유전자재조합식품에 해당하는 경우의 표시"), ""),
            "display_ad"=>array(_t("표시광고 사전심의필"), ""),
            "imported_food"=>array(_t("수입식품에 해당하는 경우 \"건강기능식품에 관한 법률에 따른 수입신고를 필함\"의 문구"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "kids"=>array(
        "title"=>_t("영유아용품"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certification"=>array(_t("KC 인증 필"), _t("품질경영 및 공산품안전관리법 상 안전인증대상 또는 자율안전확인대상 공산품에 한함")),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("중량"), ""),
            "color"=>array(_t("색상"), ""),
            "material"=>array(_t("재질"), _t("섬유의 경우 혼용률")),
            "age"=>array(_t("사용연령"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "caution"=>array(_t("취급방법 및 취급시 주의사항, 안전표시 (주의, 경고 등)"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "instrument"=>array(
        "title"=>_t("악기"),
        "article"=>array(
            "size"=>array(_t("크기"), ""),
            "color"=>array(_t("색상"), ""),
            "material"=>array(_t("재질"), ""),
            "components"=>array(_t("제품구성"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "detailed_specifications"=>array(_t("상품별 세부 사양"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "sports"=>array(
        "title"=>_t("스포츠용품"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "size"=>array(_t("크기"), ""),
            "weight"=>array(_t("중량"), ""),
            "color"=>array(_t("색상"), ""),
            "material"=>array(_t("재질"), ""),
            "components"=>array(_t("제품구성"), ""),
            "released_date"=>array(_t("동일모델의 출시년월"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "madein"=>array(_t("제조국"), ""),
            "detailed_specifications"=>array(_t("상품별 세부 사양"), ""),
            "warranty"=>array(_t("품질보증기준"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "books"=>array(
        "title"=>_t("서적"),
        "article"=>array(
            "product_name"=>array(_t("도서명"), ""),
            "author"=>array(_t("저자"), ""),
            "publisher"=>array(_t("출판사"), ""),
            "size"=>array(_t("크기"), _t("전자책의 경우 파일의 용량")),
            "pages"=>array(_t("쪽수"), _t("전자책의 경우 제외")),
            "components"=>array(_t("제품구성"), _t("전집 또는 세트일 경우 낱권 구성, CD 등")),
            "publish_date"=>array(_t("출간일"), ""),
            "description"=>array(_t("목차 또는 책소개"), ""),
        )
    ),
    "reserve"=>array(
        "title"=>_t("호텔/펜션예약"),
        "article"=>array(
            "location"=>array(_t("국가 또는 지역명"), ""),
            "lodgment_type"=>array(_t("숙소형태"), ""),
            "grade"=>array(_t("등급"), ""),
            "room_type"=>array(_t("객실타입"), ""),
            "room_capacity"=>array(_t("사용가능인원"), ""),
            "extra_person_charge"=>array(_t("인원 추가시 비용"), ""),
            "facilities"=>array(_t("부대시설"), ""),
            "provided_service"=>array(_t("제공서비스"), _t("조식 등")),
            "cancellation_policy"=>array(_t("취소규정"), _t("환불 위약금 등")),
            "booking_contacts"=>array(_t("예약담당 연락처"), ""),
        )
    ),
    "travel"=>array(
        "title"=>_t("여행패키지"),
        "article"=>array(
            "travel_agency"=>array(_t("여행사"), ""),
            "flight"=>array(_t("이용항공편"), ""),
            "travel_period"=>array(_t("여행기간"), ""),
            "schedule"=>array(_t("일정"), ""),
            "maximum_people"=>array(_t("총예정인원"), ""),
            "minimum_people"=>array(_t("출발가능인원"), ""),
            "accomodation_info"=>array(_t("숙박정보"), ""),
            "details"=>array(_t("포함내역"), _t("식사, 인솔자, 공연관람 등")),
            "additional_charge"=>array(_t("추가 경비 항목과 금액"), _t("유류할증료, 공항이용료, 관광지 입장료, 안내원수수료, 식사비용, 선택사항 등")),
            "cancellation_policy"=>array(_t("취소규정"), _t("환불, 위약금 등")),
            "travel_warnings"=>array(_t("해외여행의 경우 외교통상부가 지정하는 여행경보단계"), ""),
            "booking_contacts"=>array(_t("예약담당 연락처"), ""),
        )
    ),
    "airline_ticket"=>array(
        "title"=>_t("항공권"),
        "article"=>array(
            "charge_condition"=>array(_t("요금조건"), ""),
            "round_trip"=>array(_t("왕복&middot;편도 여부"), ""),
            "expiration_date"=>array(_t("유효기간"), ""),
            "restriction"=>array(_t("제한사항"), _t("출발일, 귀국일 변경가능 여부 등")),
            "ticket_delivery_mean"=>array(_t("티켓수령방법"), ""),
            "seat_type"=>array(_t("좌석종류"), ""),
            "additional_charge"=>array(_t("추가 경비 항목과 금액"), _t("유류할증료, 공항이용료 등")),
            "cancellation_policy"=>array(_t("취소 규정"), _t("환불, 위약금 등")),
            "booking_contacts"=>array(_t("예약담당 연락처"), ""),
        )
    ),
    "rent_car"=>array(
        "title"=>_t("자동차대여서비스(렌터카)"),
        "article"=>array(
            "model"=>array(_t("차종"), ""),
            "ownership_transfer"=>array(_t("소유권 이전 조건"), _t("소유권이 이전되는 경우에 한함")),
            "additional_charge"=>array(_t("추가 선택 시 비용"), _t("자차면책제도, 내비게이션 등")),
            "fuel_cost"=>array(_t("차량 반환 시 연료대금 정산 방법"), ""),
            "vehicle_breakdown"=>array(_t("차량의 고장&middot훼손 시 소비자 책임"), ""),
            "cancellation_policy"=>array(_t("예약취소 또는 중도 해약 시 환불 기준"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "rental_water"=>array(
        "title"=>_t("물품대여서비스(정수기,비데,공기청정기 등)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "transfer_of_ownership"=>array(_t("소유권 이전 조건"), _t("소유권이 이전되는 경우에 한함")),
            "maintenance"=>array(_t("유지보수 조건"), _t("점검&middot;필터교환 주기, 추가 비용 등")),
            "consumer_responsibility"=>array(_t("상품의 고장&middot;분실&middot;훼손 시 소비자 책임"), ""),
            "refund"=>array(_t("중도 해약 시 환불 기준"), ""),
            "specification"=>array(_t("제품 사양"), _t("용량, 소비전력 등")),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "rental_etc"=>array(
        "title"=>_t("물품대여서비스(서적,유아용품,행사용품 등)"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "transfer_of_ownership"=>array(_t("소유권 이전 조건"), _t("소유권이 이전되는 경우에 한함")),
            "consumer_responsibility"=>array(_t("상품의 고장&middot;분실&middot;훼손 시 소비자 책임"), ""),
            "refund"=>array(_t("중도 해약 시 환불 기준"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "digital_contents"=>array(
        "title"=>_t("디지털콘텐츠(음원,게임,인터넷강의 등)"),
        "article"=>array(
            "producer"=>array(_t("제작자 또는 공급자"), ""),
            "terms_of_use"=>array(_t("이용조건"), ""),
            "use_period"=>array(_t("이용기간"), ""),
            "product_offers"=>array(_t("상품 제공 방식"), _t("CD, 다운로드, 실시간 스트리밍 등")),
            "minimum_system"=>array(_t("최소 시스템 사양, 필수 소프트웨어"), ""),
            "transfer_of_ownership"=>array(_t("소유권 이전 조건"), _t("소유권이 이전되는 경우에 한함")),
            "maintenance"=>array(_t("청약철회 또는 계약의 해제&middot;해지에 따른 효과"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "gift_card"=>array(
        "title"=>_t("상품권/쿠폰"),
        "article"=>array(
            "isseur"=>array(_t("발행자"), ""),
            "expiration_date"=>array(_t("유효기간"), ""),
            "terms_of_use"=>array(_t("이용조건"), _t("유효기간 경과 시 보상 기준, 사용제한품목 및 기간 등")),
            "use_store"=>array(_t("이용 가능 매장"), ""),
            "refund_policy"=>array(_t("잔액 환급 조건"), ""),
            "as"=>array(_t("소비자상담 관련 전화번호"), ""),
        )
    ),
    "etc"=>array(
        "title"=>_t("기타"),
        "article"=>array(
            "product_name"=>array(_t("품명"), ""),
            "model_name"=>array(_t("모델명"), ""),
            "certified_by_law"=>array(_t("법에 의한 인증&middot허가 등을 받았음을 확인할 수 있는 경우 그에 대한 사항"), ""),
            "origin"=>array(_t("제조국 또는 원산지"), ""),
            "maker"=>array(_t("제조자"), _t("수입품의 경우 수입자를 함께 표기 (병행수입의 경우 병행수입 여부로 대체 가능)")),
            "as"=>array(_t("A/S 책임자와 전화번호 또는 소비자상담 관련 전화번호"), ""),
        )
    ),
);
print_r($iteminfo);
?>
