# Deployment Guide - Vercel

## Quick Start (PowerShell Commands)

### Step 1: Navigate to Project Directory
```powershell
cd "C:\Users\justi\OneDrive\Desktop\offer tool"
```

### Step 2: Install Dependencies (Already Done)
```powershell
npm install
```

### Step 3: Test Build Locally (Optional)
```powershell
npm run build
npm run preview
```

### Step 4: Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

1. **Install Vercel CLI globally:**
```powershell
npm install -g vercel
```

2. **Login to Vercel:**
```powershell
vercel login
```

3. **Deploy:**
```powershell
vercel
```

4. **For production deployment:**
```powershell
vercel --prod
```

#### Option B: Using Vercel Dashboard (Easier)

1. **Go to [vercel.com](https://vercel.com)** and sign up/login

2. **Click "Add New Project"**

3. **Import your Git repository:**
   - If you haven't already, push your code to GitHub/GitLab/Bitbucket
   - Connect your repository to Vercel
   - Or use "Import Git Repository" and select your repo

4. **Configure Project:**
   - Framework Preset: **Vite**
   - Root Directory: `./` (leave as default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `dist` (auto-detected)
   - Install Command: `npm install` (auto-detected)

5. **Click "Deploy"**

6. **Your site will be live in ~2 minutes!**

## Git Setup (If Not Already Done)

If you haven't initialized git yet:

```powershell
# Navigate to project
cd "C:\Users\justi\OneDrive\Desktop\offer tool"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - SMMA Discovery Calculator"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/smma-calculator.git

# Push to GitHub
git push -u origin main
```

## Environment Variables (If Needed Later)

If you add any environment variables, add them in Vercel dashboard:
- Go to Project Settings → Environment Variables
- Add your variables there

## Custom Domain (Optional)

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure `vercel.json` is correct
- Check Vercel build logs for specific errors

### 404 Errors
- Make sure `outputDirectory` in `vercel.json` is set to `dist`
- Vite builds to `dist` by default, which is already configured

### Local Preview
```powershell
npm run build
npm run preview
```

## Project Structure for Vercel

Vercel will automatically detect:
- ✅ Framework: Vite (from `vite.config.js`)
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `dist`
- ✅ Install Command: `npm install`

The `vercel.json` file ensures these settings are explicit.

