# Vercel Deployment Guide

This project is configured for easy deployment to Vercel.

## Prerequisites

1. A GitHub account
2. A Vercel account (sign up at [vercel.com](https://vercel.com))

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import Project to Vercel**
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project

3. **Configure Build Settings**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
   - Vercel should auto-detect these, but verify them

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your site will be live!

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts
   - For production: `vercel --prod`

## Important Configuration Files

### `vercel.json`
This file ensures:
- ✅ All routes redirect to `index.html` for React Router (no 404 on refresh)
- ✅ Proper caching for static assets (videos, images, catalogs)

### Environment Variables
No environment variables required for basic deployment.

## Post-Deployment Checklist

- [ ] Test all routes: `/`, `/vehicles`, `/about`, `/contact`
- [ ] Refresh pages to ensure no 404 errors
- [ ] Verify video loads correctly
- [ ] Check all images display properly
- [ ] Test PDF catalog downloads

## Common Issues

### 404 on Refresh
✅ Fixed by `vercel.json` rewrites configuration

### Assets Not Loading
- Check that all files in `public/` are committed to git
- Verify file paths use relative paths starting with `/`

### Video Not Playing
- Ensure video file is in `public/videos/` directory
- Check video file size (Vercel has limits on large files)

## Build Output

The build will create:
- `dist/` - Production build output
- `dist/index.html` - Main HTML file
- `dist/assets/` - JavaScript and CSS bundles

## Custom Domain

1. Go to your project settings on Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Performance Tips

- Videos and images are cached with long-term headers
- Build outputs are optimized for production
- Consider using Vercel's Image Optimization for better performance

---

**Your site is now ready for production! 🚀**

