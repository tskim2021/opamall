<?php

include_once('./_common.php');

$type = $_GET['type'];

switch ($type) {
    case 'address1':
        return print_r(json_encode(getAddress1()));
    case 'address2':
        return print_r(json_encode(getAddress2()));
    case 'address3':
        return print_r(json_encode(getAddress3()));
    case 'search':
        return print_r(json_encode(search()));

}

function getAddress1() {
    $address1 = [];

    $sql = "
        SELECT
            address1
        FROM
            jp_address
        GROUP BY 
            address1
    ";

    $result = sql_query($sql);

    while ($row = sql_fetch_array($result)) {
        $address1[] = $row['address1'];
    }

    return $address1;
}

function getAddress2() {
    $address1 = $_GET['address1'];
    $address2 = [];

    $sql = "
        SELECT
            address2
        FROM
            jp_address
        WHERE
            address1 = '{$address1}'
        GROUP BY 
            address2
    ";

    $result = sql_query($sql);

    while ($row = sql_fetch_array($result)) {
        $address2[] = $row['address2'];
    }

    return $address2;
}

function getAddress3() {
    $address1 = $_GET['address1'];
    $address2 = $_GET['address2'];
    $address3 = [];

    $sql = "
        SELECT
            address3
        FROM
            jp_address
        WHERE
            address1 = '{$address1}'
            AND address2 = '{$address2}'
        GROUP BY 
            address3
    ";

    $result = sql_query($sql);

    while ($row = sql_fetch_array($result)) {
        $address3[] = $row['address3'];
    }

    return $address3;
}

function search() {
    $address1 = $_GET['address1'];
    $address2 = $_GET['address2'];
    $address3 = $_GET['address3'];
    $zipcode = $_GET['zipcode'];
    $address = [];

    $sql = "
        SELECT
            *
        FROM
            jp_address
        WHERE
            1 = 1
    ";

    if ($address1 != '') {
        $sql .= " AND address1 = '{$address1}' ";
    }

    if ($address2 != '') {
        $sql .= " AND address2 = '{$address2}' ";
    }

    if ($address3 != '') {
        $sql .= " AND address3 = '{$address3}' ";
    }

    if ($zipcode != '') {
        $sql .= " AND zipcode = '{$zipcode}' ";
    }

    $sql .= ' LIMIT 100 ';

    $result = sql_query($sql);

    while ($row = sql_fetch_array($result)) {
        $address[] = $row;
    }

    return $address;
}

?>