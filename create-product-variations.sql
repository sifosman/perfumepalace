-- Create Product Variations Schema
-- This script creates tables to handle product variations and scents

-- Create product_variations table to store different scents/variations of products
CREATE TABLE IF NOT EXISTS product_variations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  variation_name VARCHAR(255) NOT NULL, -- e.g., "A - Inspired by Aramis"
  variation_code VARCHAR(10) NOT NULL, -- e.g., "A", "AB", "AC"
  inspired_by VARCHAR(255), -- e.g., "Aramis", "Amen Thierry Mugler"
  description TEXT,
  price DECIMAL(10,2), -- Can override base product price
  stock INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(product_id, variation_code)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_product_variations_product_id ON product_variations(product_id);
CREATE INDEX IF NOT EXISTS idx_product_variations_code ON product_variations(variation_code);
CREATE INDEX IF NOT EXISTS idx_product_variations_available ON product_variations(is_available);

-- Add comments to tables
COMMENT ON TABLE product_variations IS 'Stores different variations/scents for products';
COMMENT ON COLUMN product_variations.variation_code IS 'Short code for the variation (e.g., A, AB, AC)';
COMMENT ON COLUMN product_variations.inspired_by IS 'The original fragrance this variation is inspired by';

-- Verify table creation
SELECT 
  table_name, 
  column_name, 
  data_type, 
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'product_variations' 
ORDER BY ordinal_position;