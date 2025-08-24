# Database Setup Instructions

This document provides step-by-step instructions for setting up the Supabase database schema for the Perfume E-commerce application.

## Prerequisites
- Supabase project created
- Access to Supabase SQL Editor
- Environment variables configured in `.env.local`

## Step 1: Set up Supabase Database Schema

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. **Clean Up Existing Tables (if needed)**
   - If you need to start fresh or re-run the schema:
   - Copy the contents of `drop-tables.sql`
   - Paste it into the SQL Editor
   - Click "Run" to execute the cleanup script
   - This will remove all tables, functions, triggers, and sequences
4. Copy and paste the contents of `supabase-schema.sql` into the SQL Editor
5. Run the SQL script to create all tables, policies, and sample data

**Note:** The SQL script has been updated to remove the problematic `ALTER DATABASE` command that requires superuser privileges. Supabase automatically manages JWT secrets.

**IMPORTANT:** Admin-level RLS policies have been removed to prevent infinite recursion errors. Admin access control should be implemented at the application level using role checks in your React components and API calls.

## Step 2: Verify Database Setup

1. After running the schema, go to the Table Editor in Supabase
2. You should see the following tables:
   - categories
   - products
   - user_profiles
   - addresses
   - cart_items
   - orders
   - order_items
   - wishlist_items
   - product_reviews
   - coupons
   - newsletter_subscribers

## Step 3: Test the Connection

1. The application now includes a Supabase Test component on the homepage
2. Visit http://localhost:3000 to see the test component
3. Click the test buttons to verify:
   - Connection Status
   - Load Categories
   - Load Products
   - Create Test Category

## Step 4: Sample Data

The schema includes sample data for:
- 4 product categories (Men's Fragrances, Women's Fragrances, Unisex Fragrances, Niche Perfumes)
- 12 sample products with realistic perfume data
- Sample coupons for testing

## Next Steps

Once the database is set up and tested:
1. Remove the SupabaseTest component from the homepage
2. Test user authentication features
3. Test product catalog and shopping cart functionality
4. Configure Row Level Security policies as needed

## Troubleshooting

If you encounter connection issues:
1. Verify your Supabase URL and anon key in `.env.local`
2. Check that RLS policies are properly configured
3. Ensure your Supabase project is active and not paused
4. Check the browser console for detailed error messages