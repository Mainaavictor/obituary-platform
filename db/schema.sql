-- Task 2: Database Creation
-- Run this file directly in your MySQL client, or use `npm run init-db`
-- which runs db/init.js and executes this same schema programmatically.

CREATE DATABASE IF NOT EXISTS obituary_platform
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE obituary_platform;

CREATE TABLE IF NOT EXISTS obituaries (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  name             VARCHAR(100)  NOT NULL,
  date_of_birth    DATE          NOT NULL,
  date_of_death    DATE          NOT NULL,
  content          TEXT          NOT NULL,
  author           VARCHAR(100)  NOT NULL,
  submission_date  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  slug             VARCHAR(255)  NOT NULL UNIQUE,

  -- Helpful index for the paginated / sorted listing in Task 5
  INDEX idx_submission_date (submission_date)
);
