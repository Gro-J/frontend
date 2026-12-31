CREATE DATABASE IF NOT EXISTS react_storage
  CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;

CREATE USER IF NOT EXISTS 'react_app'@'localhost' IDENTIFIED BY 'change_me';
GRANT SELECT, INSERT, UPDATE, DELETE ON react_storage.* TO 'react_app'@'localhost';

USE react_storage;

CREATE TABLE IF NOT EXISTS files (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  folder VARCHAR(200) NOT NULL DEFAULT '',
  name VARCHAR(255) NOT NULL,
  stored_name CHAR(32) NOT NULL UNIQUE,
  content_type VARCHAR(50) NOT NULL,
  size INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_folder_name (folder, name)
);
