# Perfume Palace - E-commerce Application

A modern, responsive e-commerce application for selling premium fragrances and perfumes. Built with React, Supabase, and styled-components.

## 🚀 Live Demo

- **Production URL**: https://perfume-2m7mpcw1r-sifosmans-projects.vercel.app
- **Admin Dashboard**: https://perfume-2m7mpcw1r-sifosmans-projects.vercel.app/admin

## 👨‍💼 Admin Credentials

**Email**: admin@perfumepalace.com  
**Password**: Admin123!@#

*Note: You need to create this admin user in your Supabase dashboard first. See setup instructions below.*

## Features

### Customer Features
- 🛍️ Browse perfume catalog with advanced filtering
- 🔍 Search products by name, brand, or fragrance notes
- 🛒 Shopping cart with persistent storage
- 💳 Secure checkout process
- 👤 User authentication and profile management
- 📱 Fully responsive design
- ⭐ Product reviews and ratings
- 💝 Wishlist functionality

### Admin Features
- 🔐 Admin dashboard for product and inventory management
- 📊 Sales analytics and reporting
- 👥 Customer management
- 📦 Order management
- 🏷️ Category and product management

## Tech Stack

- **Frontend**: React 18, React Router, Styled Components, Framer Motion
- **Backend**: Supabase (Database, Authentication, Storage)
- **State Management**: Zustand
- **Styling**: Styled Components with CSS-in-JS
- **Notifications**: React Hot Toast

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd perfume-palace
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup
- Copy `.env.example` to `.env.local`
- Fill in your Supabase credentials:
  ```
  REACT_APP_SUPABASE_URL=your_supabase_url
  REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
  ```

### 4. Configure Supabase

1. Go to your Supabase project: https://supabase.com/dashboard/project/evltceqfdggshvrkfmwb/
2. Navigate to **Settings** → **API**
3. Copy your **Project URL** and **anon public** key
4. Update `src/lib/supabase.js` with your actual keys:

```javascript
const supabaseUrl = 'https://evltceqfdggshvrkfmwb.supabase.co'
const supabaseKey = 'YOUR_ACTUAL_ANON_KEY_HERE' // Replace with your real anon key
```

### 5. Database Setup
- Follow instructions in `setup-database.md`
- Run the SQL schema in your Supabase project

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL script to create all tables and policies

### 6. Create Admin User
**Important**: Create the admin user to access the backend dashboard:

1. Go to your Supabase project dashboard
2. Navigate to **Authentication > Users**
3. Click **"Add user"** or **"Invite user"**
4. Use these credentials:
   - **Email**: `admin@perfumepalace.com`
   - **Password**: `Admin123!@#`
5. In the **User Metadata** section, add:
   ```json
   {
     "role": "admin"
   }
   ```
6. Run the SQL script in `create-admin-user.sql` to create the user profile

### 7. Configure Authentication

1. In Supabase dashboard, go to **Authentication** → **Settings**
2. Add your site URL: `http://localhost:3000`
3. Configure redirect URLs for production later

### 8. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

### 9. Build for Production
```bash
npm run build
```

### 10. Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

**Remember to add your Supabase environment variables in the Vercel dashboard!**

## Database Schema

The application includes a comprehensive database schema with:

- **Products**: Name, brand, description, price, stock, categories, images
- **Categories**: Product categorization (Men, Women, Unisex, Niche, Designer)
- **Users**: Extended user profiles with roles (customer/admin)
- **Orders**: Complete order management with status tracking
- **Cart**: Shopping cart functionality
- **Reviews**: Product reviews and ratings
- **Wishlist**: Save favorite products
- **Coupons**: Discount codes and promotions
- **Addresses**: Shipping and billing addresses

## Key Features

### Customer Features
- Browse products by category
- Search and filter products
- Add products to cart and wishlist
- User registration and login
- Order history and tracking
- Product reviews and ratings
- Profile management

### Admin Features
- Product management (CRUD operations)
- Inventory tracking
- Order management
- Customer management
- Analytics dashboard
- Coupon management

## File Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js
│   └── Footer.js
├── pages/              # Page components
│   ├── Home.js
│   ├── Products.js
│   ├── ProductDetail.js
│   ├── Cart.js
│   ├── Checkout.js
│   ├── Login.js
│   ├── Register.js
│   ├── Profile.js
│   └── Admin.js
├── store/              # State management
│   ├── authStore.js
│   └── cartStore.js
├── lib/                # Utilities and configurations
│   └── supabase.js
├── styles/             # Global styles
│   └── GlobalStyles.js
├── App.js              # Main app component
└── index.js            # Entry point
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
REACT_APP_SUPABASE_URL=https://evltceqfdggshvrkfmwb.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_actual_anon_key_here
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify
3. Configure environment variables

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact [your-email@example.com]

---

**Note**: Remember to replace placeholder values with your actual Supabase credentials and configure your environment properly before deploying to production.