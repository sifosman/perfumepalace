require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

// Test the exact same query that Products.js uses
async function testProductsPageQuery() {
  try {
    console.log('🧪 Testing Products page database query...');
    
    // This is the exact query from dbHelpers.getProducts()
    const filters = {}; // Empty filters like on page load
    
    let query = supabase
      .from('products')
      .select('*, categories(name)');
    
    if (filters.category) {
      query = query.eq('category_id', filters.category);
    }
    
    if (filters.search) {
      query = query.ilike('name', `%${filters.search}%`);
    }
    
    if (filters.minPrice) {
      query = query.gte('price', filters.minPrice);
    }
    
    if (filters.maxPrice) {
      query = query.lte('price', filters.maxPrice);
    }
    
    console.log('Executing query...');
    const result = await query;
    
    console.log('\n📊 Query Result:');
    console.log('- Error:', result.error);
    console.log('- Data length:', result.data?.length || 0);
    
    if (result.error) {
      console.log('❌ Query failed:', result.error.message);
      console.log('   This would cause Products.js to fall back to mock products');
      return;
    }
    
    if (result.data && result.data.length > 0) {
      console.log('\n✅ Products found:');
      result.data.forEach(product => {
        console.log(`- ${product.name} (ID: ${product.id})`);
        console.log(`  Brand: ${product.brand}, Price: $${product.price}`);
        console.log(`  Category: ${product.categories?.name || 'No category'}`);
      });
      
      console.log('\n🔗 These should generate links like:');
      result.data.forEach(product => {
        console.log(`- /products/${product.id}`);
      });
    } else {
      console.log('❌ No products found in database');
      console.log('   This would cause Products.js to fall back to mock products');
    }
    
  } catch (error) {
    console.error('💥 Script error:', error);
  }
}

testProductsPageQuery();