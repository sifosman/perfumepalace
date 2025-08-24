-- Insert EMA Perfumes Categories
-- Run this SQL in your Supabase SQL Editor after creating the schema

INSERT INTO categories (name, description, image_url) VALUES
('Perfume', 'Premium fragrances for men and women', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/perfume-category.jpg'),
('Body Lotion', 'Moisturizing body lotions with beautiful scents', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/body-lotion-category.jpg'),
('Roll On', 'Convenient roll-on deodorants and fragrances', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/roll-on-category.jpg'),
('Hand Cream', 'Nourishing hand creams with delightful fragrances', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/hand-cream-category.jpg'),
('Combos', 'Perfect gift sets and product combinations', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/combos-category.jpg'),
('Testers for Men', 'Sample fragrances for men to try before buying', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/testers-men-category.jpg'),
('Testers for Women', 'Sample fragrances for women to try before buying', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/testers-women-category.jpg'),
('Plastic Carrier Bags', 'Eco-friendly carrier bags for your purchases', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/carrier-bags-category.jpg'),
('Rose Tissue Oil', 'Luxurious rose-infused tissue oil for skin care', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/rose-tissue-oil-category.jpg'),
('Combo Gift Boxes', 'Beautiful gift boxes for special occasions', 'https://www.emaperfumes.co.za/wp-content/uploads/2024/10/gift-boxes-category.jpg')
ON CONFLICT (name) DO NOTHING;