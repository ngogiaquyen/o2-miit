-- Seed Data for O2 MiiT Fashion One (MySQL)

-- 1. Categories
INSERT IGNORE INTO categories (id, name, slug, updatedAt) VALUES 
('be-gai', 'Bé gái', 'be-gai', NOW()),
('be-trai', 'Bé trai', 'be-trai', NOW());

-- 2. Products
INSERT IGNORE INTO products (id, name, slug, description, basePrice, categoryId, status, isNew, updatedAt) VALUES 
('prod-001', 'Set Váy Bé Gái Dự Tiệc Beige', 'prod-001', 'Set váy mùa Thu - Đông thiết kế theo phong cách Hàn Quốc, màu be nhã nhặn, chất liệu cotton len mềm mại cho làn da bé. Thích hợp cho các buổi đi chơi, dự tiệc.', 249000, 'be-gai', 'active', 1, NOW()),
('prod-002', 'Bộ Nỉ Thu Đông Bé Trai Năng Động', 'prod-002', 'Bộ đồ nỉ dài tay ấm áp, co giãn thoải mái cho tính cách tinh nghịch của bé trai. Đường may kỹ lưỡng và họa tiết gấu dễ thương.', 189000, 'be-trai', 'active', 1, NOW()),
('prod-003', 'Váy Công Chúa Voan Xòe', 'prod-003', 'Váy voan lộng lẫy có đính nơ to bản, lót lụa mềm mại tránh ngứa ngáy cho bé. Phù hợp cho ngày Lễ, Tết.', 320000, 'be-gai', 'active', 1, NOW()),
('prod-004', 'Áo Sơ Mi Linen Nam Tính', 'prod-004', 'Áo sơ mi chất liệu linen thoáng mát. Kiểu dáng cổ điển thanh lịch như ''tiểu thiếu gia''. Màu yến mạch trang nhã.', 155000, 'be-trai', 'active', 1, NOW());

-- 3. Product Images
INSERT IGNORE INTO product_images (id, productId, url, isMain, orderIndex) VALUES 
(UUID(), 'prod-001', 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=600&auto=format&fit=crop', 1, 0),
(UUID(), 'prod-001', 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=600&auto=format&fit=crop', 0, 1),
(UUID(), 'prod-002', 'https://images.unsplash.com/photo-1611414164893-6e066a3ea6eb?q=80&w=600&auto=format&fit=crop', 1, 0),
(UUID(), 'prod-002', 'https://images.unsplash.com/photo-1519238263530-99abca9665bc?q=80&w=600&auto=format&fit=crop', 0, 1),
(UUID(), 'prod-003', 'https://images.unsplash.com/photo-1525866762311-66c3a2862dff?q=80&w=600&auto=format&fit=crop', 1, 0),
(UUID(), 'prod-004', 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=600&auto=format&fit=crop', 1, 0);

-- 4. Product External Links
INSERT IGNORE INTO product_external_links (id, productId, platform, url) VALUES 
(UUID(), 'prod-001', 'Shopee', 'https://shopee.vn/'),
(UUID(), 'prod-001', 'Lazada', 'https://www.lazada.vn/'),
(UUID(), 'prod-001', 'Tiktok', 'https://www.tiktok.com/'),
(UUID(), 'prod-002', 'Shopee', 'https://shopee.vn/'),
(UUID(), 'prod-002', 'Tiktok', 'https://www.tiktok.com/'),
(UUID(), 'prod-003', 'Shopee', 'https://shopee.vn/'),
(UUID(), 'prod-003', 'Lazada', 'https://www.lazada.vn/'),
(UUID(), 'prod-004', 'Shopee', 'https://shopee.vn/');
