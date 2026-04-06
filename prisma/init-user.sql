-- Manual DDL for User Table (MySQL)
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE NOT NULL,
  passwordHash TEXT NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert initial admin user
INSERT IGNORE INTO users (id, name, email, passwordHash, role, createdAt, updatedAt) VALUES 
('admin-001', 'Admin MiiT', 'admin@miit.vn', '$2b$10$1jZQ0zsKUnaSREwDN1Q2JA.WuDumakueLXTyqzQqB7nWg2', 'admin', NOW(), NOW());
