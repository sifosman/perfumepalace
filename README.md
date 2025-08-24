# Perfume Palace - E-commerce Website

A modern, professional e-commerce website for selling perfumes, inspired by EMA Perfumes design.

## Features

- 🛍️ Modern product catalog with filtering and search
- 🛒 Shopping cart and checkout functionality
- 👤 User authentication and profile management
- 📱 Responsive design for all devices
- 🔐 Admin dashboard for product and inventory management
- 💳 Payment integration ready
- 🎨 Beautiful UI inspired by EMA Perfumes

## Tech Stack

- **Frontend**: React 18, React Router, Styled Components, Framer Motion
- **Backend**: Supabase (Database, Authentication, Storage)
- **State Management**: Zustand
- **Styling**: Styled Components with CSS-in-JS
- **Notifications**: React Hot Toast

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Go to your Supabase project: https://supabase.com/dashboard/project/evltceqfdggshvrkfmwb/
2. Navigate to **Settings** → **API**
3. Copy your **Project URL** and **anon public** key
4. Update `src/lib/supabase.js` with your actual keys:

```javascript
const supabaseUrl = 'https://evltceqfdggshvrkfmwb.supabase.co'
const supabaseKey = 'YOUR_ACTUAL_ANON_KEY_HERE' // Replace with your real anon key
```

### 3. Set Up Database Schema

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL script to create all tables and policies

### 4. Configure Authentication

1. In Supabase dashboard, go to **Authentication** → **Settings**
2. Add your site URL: `http://localhost:3000`
3. Configure redirect URLs for production later

### 5. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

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