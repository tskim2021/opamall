<?php
return [
  'apns' => [
    'key_file' => '/etc/opamall-admin-push/AuthKey_XXXXXXXXXX.p8',
    'key_id' => 'APPLE_KEY_ID',
    'team_id' => 'APPLE_TEAM_ID',
    'topic' => 'net.opamall.admin',
  ],
  'fcm' => [
    'service_account_file' => '/etc/opamall-admin-push/firebase-service-account.json',
    'project_id' => 'FIREBASE_PROJECT_ID',
  ],
];
