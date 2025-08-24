# Vercel Deployment Guide

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Git Repository**: Push your code to GitHub, GitLab, or Bitbucket
3. **Supabase Project**: Ensure your Supabase database is set up and running

## Deployment Steps

### 1. Prepare Your Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Push to your preferred git platform
git remote add origin <your-repository-url>
git push -u origin main
```

### 2. Deploy to Vercel

#### Option A: Vercel Dashboard
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Configure the project:
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

#### Option B: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts:
# - Link to existing project? No
# - Project name: perfume-ecommerce
# - Directory: ./
# - Want to override settings? No
```

### 3. Configure Environment Variables

In your Vercel dashboard:

1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add the following variables:

```
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

**Important**: Get these values from your Supabase dashboard:
- Go to Settings → API
- Copy the Project URL and anon/public key

### 4. Redeploy

After adding environment variables:
1. Go to the "Deployments" tab
2. Click the three dots on the latest deployment
3. Select "Redeploy"

## Verification

Once deployed, verify that:
- ✅ Homepage loads correctly
- ✅ Product catalog displays products
- ✅ User authentication works
- ✅ Admin dashboard is accessible
- ✅ Cart functionality works
- ✅ Mobile responsiveness is maintained

## Custom Domain (Optional)

1. In Vercel dashboard, go to project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Troubleshooting

### Common Issues:

1. **Build Fails**: Check the build logs in Vercel dashboard
2. **Environment Variables**: Ensure all required env vars are set
3. **Supabase Connection**: Verify your Supabase URL and keys
4. **Routing Issues**: The `vercel.json` handles SPA routing

### Support

- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Create React App Deployment](https://create-react-app.dev/docs/deployment/)

## Production Checklist

- [ ] Environment variables configured
- [ ] Supabase RLS policies enabled
- [ ] Database populated with products
- [ ] Admin user created
- [ ] SSL certificate active
- [ ] Custom domain configured (if applicable)
- [ ] Performance testing completed