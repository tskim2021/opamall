CREATE TABLE IF NOT EXISTS g5_opamall_admin_sessions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  admin_id VARCHAR(255) NOT NULL,
  token_hash CHAR(64) NOT NULL,
  ip VARCHAR(45) NOT NULL DEFAULT '',
  user_agent VARCHAR(255) NOT NULL DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NOT NULL,
  revoked_at DATETIME NULL,
  PRIMARY KEY (id),
  UNIQUE KEY token_hash (token_hash),
  KEY admin_expiry (admin_id, expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS g5_opamall_admin_push_devices (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  device_id VARCHAR(100) NOT NULL,
  admin_id VARCHAR(255) NOT NULL,
  token TEXT NOT NULL,
  platform VARCHAR(16) NOT NULL,
  environment VARCHAR(16) NOT NULL,
  bundle_id VARCHAR(100) NOT NULL,
  enabled TINYINT NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY device_id (device_id),
  KEY admin_enabled (admin_id, enabled)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS g5_opamall_admin_push_events (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  event_key VARCHAR(180) NOT NULL,
  order_id VARCHAR(20) NOT NULL DEFAULT '',
  title VARCHAR(150) NOT NULL,
  body VARCHAR(500) NOT NULL,
  data_json TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY event_key (event_key),
  KEY created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS g5_opamall_admin_push_delivery (
  event_id BIGINT UNSIGNED NOT NULL,
  device_id BIGINT UNSIGNED NOT NULL,
  provider_id VARCHAR(255) NOT NULL DEFAULT '',
  sent_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (event_id, device_id),
  KEY device_sent (device_id, sent_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
