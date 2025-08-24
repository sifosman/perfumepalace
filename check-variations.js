require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

async function checkSpecificProduct() {
  try {
    // Test the exact same query that ProductDetail.js uses
    const productId = '7994cfa6-2760-4f20-8f53-8214446165b7'; // Black Range product
    
    console.log('Testing getProductVariations for Black Range product...');
    console.log('Product ID:', productId);
    
    const { data, error } = await supabase
      .from('product_variations')
      .select('*')
      .eq('product_id', productId)
      .eq('is_available', true)
      .order('variation_code');
    
    if (error) {
      console.error('Error:', error);
      return;
    }
    
    console.log('\nVariations found:', data?.length || 0);
    if (data && data.length > 0) {
      console.log('\nFirst few variations:');
      data.slice(0, 3).forEach(v => {
        console.log(`- ${v.variation_code}: ${v.variation_name} (${v.inspired_by})`);
      });
    } else {
      console.log('No variations found - this would trigger mock data in frontend');
    }
    
    // Also test for other products
    const products = [
      { id: 'ff8739a8-b02d-4c62-bc7e-3a08376d77d1', name: 'TEAL RANGE' },
      { id: '75058eb9-40d2-4393-ba8d-3a60b533e469', name: 'PINK RANGE' },
      { id: 'cadca09f-056f-4abe-b4b5-6b238d1f4d3c', name: 'NAVY RANGE' }
    ];
    
    for (const product of products) {
      const { data: variations } = await supabase
        .from('product_variations')
        .select('*')
        .eq('product_id', product.id)
        .eq('is_available', true)
        .order('variation_code');
      
      console.log(`\n${product.name}: ${variations?.length || 0} variations`);
    }
    
  } catch (error) {
    console.error('Script error:', error);
  }
}

checkSpecificProduct();