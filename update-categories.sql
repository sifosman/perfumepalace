-- Update Categories Script for EMA Perfumes
-- This script clears existing categories and inserts the new EMA categories with correct images

-- First, clear existing categories
DELETE FROM categories;

-- Note: No sequence reset needed since this table uses UUID primary keys

-- Insert new EMA Perfumes categories with correct image URLs
INSERT INTO categories (name, description, image_url, created_at, updated_at) VALUES
('Perfume', 'Premium fragrances for men and women', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/perfumes-new.png', NOW(), NOW()),
('Body Lotion', 'Moisturizing body lotions with beautiful scents', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/bodylotion-new.png', NOW(), NOW()),
('Roll On', 'Convenient roll-on deodorants and fragrances', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/rollon-new.png', NOW(), NOW()),
('Hand Cream', 'Nourishing hand creams with delightful fragrances', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/05/hand-lotion-new.png', NOW(), NOW()),
('Combos', 'Perfect gift sets and product combinations', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/04/combo-ranges-new.png', NOW(), NOW()),
('Rose Tissue Oil', 'Nourishing rose tissue oil for skin care', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/06/Rose-Tissue-Oil.png', NOW(), NOW()),
('Combo Gift Box', 'Elegant gift boxes with product combinations', 'https://www.emaperfumes.co.za/wp-content/uploads/2025/06/Combo-Gift-Box.png', NOW(), NOW())
ON CONFLICT (name) DO UPDATE SET
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  updated_at = NOW();

-- Verify the update
SELECT id, name, description, image_url FROM categories ORDER BY id;