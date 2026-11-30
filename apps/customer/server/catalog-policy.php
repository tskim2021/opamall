<?php
// Only a server-validated Gnuboard member can enter the normal catalog.
function native_catalog_mode($is_member, $member_id) {
    return $is_member && (string)$member_id !== '' && (string)$member_id !== 'test1'
        ? 'standard' : 'sample';
}
