require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// Test the exact same flow as the frontend
async function testFrontendFlow() {
  try {
    console.log('🧪 Testing frontend flow...');
    
    // Step 1: Get a product (like the frontend does)
    console.log('\n1️⃣ Getting product...');
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('*, categories(name)')
      .eq('id', '7994cfa6-2760-4f20-8f53-8214446165b7')
      .single();
    
    if (productError) {
      console.error('❌ Product error:', productError);
      return;
    }
    
    console.log('✅ Product found:', product.name);
    console.log('   Product ID:', product.id);
    
    // Step 2: Get variations (like the frontend does)
    console.log('\n2️⃣ Getting variations...');
    const { data: variations, error: variationsError } = await supabase
      .from('product_variations')
      .select('*')
      .eq('product_id', product.id)
      .eq('is_available', true)
      .order('variation_code');
    
    if (variationsError) {
      console.error('❌ Variations error:', variationsError);
      return;
    }
    
    console.log('✅ Variations found:', variations?.length || 0);
    
    if (variations && variations.length > 0) {
      console.log('\n📋 Sample variations:');
      variations.slice(0, 5).forEach((v, i) => {
        console.log(`   ${i + 1}. ${v.variation_code} - ${v.variation_name}`);
        console.log(`      Inspired by: ${v.inspired_by}`);
        console.log(`      Price: $${v.price}, Stock: ${v.stock}`);
        console.log('');
      });
    } else {
      console.log('⚠️ No variations found - frontend would use mock data');
    }
    
    // Step 3: Test if the issue is with the product ID format
    console.log('\n3️⃣ Testing product ID format...');
    console.log('   Product ID type:', typeof product.id);
    console.log('   Product ID value:', product.id);
    
    // Test with string conversion
    const { data: variationsString } = await supabase
      .from('product_variations')
      .select('*')
      .eq('product_id', String(product.id))
      .eq('is_available', true)
      .order('variation_code');
    
    console.log('   Variations with String(id):', variationsString?.length || 0);
    
  } catch (error) {
    console.error('💥 Script error:', error);
  }
}

testFrontendFlow();