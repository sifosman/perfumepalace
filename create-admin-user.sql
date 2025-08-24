-- Create Admin User Script
-- Run this in your Supabase SQL Editor after setting up the database schema

-- This script creates an admin user with the following credentials:
-- Email: admin@perfumepalace.com
-- Password: Admin123!@#
-- Role: admin

-- Note: You'll need to create this user through the Supabase Auth interface
-- This script only creates the user profile entry

-- First, you need to manually create the user in Supabase Dashboard:
-- 1. Go to Authentication > Users in your Supabase dashboard
-- 2. Click "Add user" or "Invite user"
-- 3. Email: admin@perfumepalace.com
-- 4. Password: Admin123!@#
-- 5. In User Metadata, add: {"role": "admin"}
-- 6. Then run this SQL to create the profile:

-- Insert admin user profile (replace 'USER_ID_HERE' with actual UUID from auth.users)
-- You can get the user ID from the Authentication > Users page after creating the user

/*
INSERT INTO user_profiles (id, first_name, last_name, role)
VALUES (
  'USER_ID_HERE', -- Replace with actual user ID from auth.users
  'Admin',
  'User',
  'admin'
);
*/

-- Alternative: If you know the user email, you can use this query:
-- (Run this AFTER creating the user in Supabase Auth)

INSERT INTO user_profiles (id, first_name, last_name, role)
SELECT 
  id,
  'Admin',
  'User', 
  'admin'
FROM auth.users 
WHERE email = 'admin@perfumepalace.com'
ON CONFLICT (id) DO UPDATE SET
  role = 'admin',
  first_name = 'Admin',
  last_name = 'User';

-- Verify the admin user was created
SELECT 
  u.email,
  p.first_name,
  p.last_name,
  p.role
FROM auth.users u
JOIN user_profiles p ON u.id = p.id
WHERE u.email = 'admin@perfumepalace.com';