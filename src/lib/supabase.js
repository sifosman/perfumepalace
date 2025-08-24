import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase project URL and anon key
// Supabase configuration
// These values are loaded from environment variables
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database table names
export const TABLES = {
  PRODUCTS: 'products',
  CATEGORIES: 'categories',
  ORDERS: 'orders',
  ORDER_ITEMS: 'order_items',
  USERS: 'users',
  CART_ITEMS: 'cart_items',
  PRODUCT_VARIATIONS: 'product_variations'
};

// Helper functions for common database operations
export const dbHelpers = {
  // Products
  async getProducts(filters = {}) {
    let query = supabase
      .from(TABLES.PRODUCTS)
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
    
    return query;
  },

  async getProduct(id) {
    return supabase
      .from(TABLES.PRODUCTS)
      .select('*, categories(name)')
      .eq('id', id)
      .single();
  },

  async getProductVariations(productId) {
    return supabase
      .from(TABLES.PRODUCT_VARIATIONS)
      .select('*')
      .eq('product_id', productId)
      .eq('is_available', true)
      .order('variation_code');
  },

  async getCategories() {
    return supabase
      .from(TABLES.CATEGORIES)
      .select('*')
      .order('name');
  },

  // Cart
  async getCartItems(userId) {
    return supabase
      .from(TABLES.CART_ITEMS)
      .select('*, products(*)')
      .eq('user_id', userId);
  },

  async addToCart(userId, productId, quantity = 1) {
    // Check if item already exists in cart
    const { data: existingItem } = await supabase
      .from(TABLES.CART_ITEMS)
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single();

    if (existingItem) {
      // Update quantity
      return supabase
        .from(TABLES.CART_ITEMS)
        .update({ quantity: existingItem.quantity + quantity })
        .eq('id', existingItem.id);
    } else {
      // Add new item
      return supabase
        .from(TABLES.CART_ITEMS)
        .insert({ user_id: userId, product_id: productId, quantity });
    }
  },

  async updateCartItem(itemId, quantity) {
    if (quantity <= 0) {
      return supabase
        .from(TABLES.CART_ITEMS)
        .delete()
        .eq('id', itemId);
    }
    
    return supabase
      .from(TABLES.CART_ITEMS)
      .update({ quantity })
      .eq('id', itemId);
  },

  async removeFromCart(itemId) {
    return supabase
      .from(TABLES.CART_ITEMS)
      .delete()
      .eq('id', itemId);
  },

  // Orders
  async createOrder(orderData) {
    return supabase
      .from(TABLES.ORDERS)
      .insert(orderData)
      .select()
      .single();
  },

  async createOrderItems(orderItems) {
    return supabase
      .from(TABLES.ORDER_ITEMS)
      .insert(orderItems);
  },

  async getUserOrders(userId) {
    return supabase
      .from(TABLES.ORDERS)
      .select('*, order_items(*, products(*))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
  }
};