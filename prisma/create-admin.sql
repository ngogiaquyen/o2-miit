-- Create initial admin user
INSERT IGNORE INTO users (id, name, email, passwordHash, role, updatedAt) VALUES 
(UUID(), 'Admin MiiT', 'admin@miit.vn', '$2b$10$1jZQ0zsKUnaSREwDN1Q2JA.WuDumakueLXTyqzQqB7nWg2', 'admin', NOW());
