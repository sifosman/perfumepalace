require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// Test what happens when user navigates to /product/1, /product/2, etc.
async function testProductUrls() {
  try {
    console.log('🧪 Testing product URL patterns...');
    
    // Test numeric IDs (what users see in URLs)
    const testIds = ['1', '2', '3', '4'];
    
    for (const id of testIds) {
      console.log(`\n🔍 Testing product ID: ${id}`);
      
      // This is what the frontend does: dbHelpers.getProduct(id)
      const { data: product, error: productError } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('id', id)
        .single();
      
      if (productError) {
        console.log(`❌ Product ${id} not found:`, productError.message);
        console.log(`   This would trigger mock product with ID: ${id}`);
        
        // Test if variations exist for this numeric ID
        const { data: variations } = await supabase
          .from('product_variations')
          .select('*')
          .eq('product_id', id)
          .eq('is_available', true)
          .order('variation_code');
        
        console.log(`   Variations for numeric ID ${id}:`, variations?.length || 0);
      } else {
        console.log(`✅ Product ${id} found:`, product.name);
        
        // Test variations for this product
        const { data: variations } = await supabase
          .from('product_variations')
          .select('*')
          .eq('product_id', product.id)
          .eq('is_available', true)
          .order('variation_code');
        
        console.log(`   Variations:`, variations?.length || 0);
      }
    }
    
    // Also test the actual UUID IDs
    console.log('\n🔍 Testing actual UUID IDs from database...');
    const { data: allProducts } = await supabase
      .from('products')
      .select('id, name, sku')
      .limit(4);
    
    for (const product of allProducts || []) {
      const { data: variations } = await supabase
        .from('product_variations')
        .select('*')
        .eq('product_id', product.id)
        .eq('is_available', true)
        .order('variation_code');
      
      console.log(`✅ ${product.name}: ${variations?.length || 0} variations`);
    }
    
  } catch (error) {
    console.error('💥 Script error:', error);
  }
}

testProductUrls();