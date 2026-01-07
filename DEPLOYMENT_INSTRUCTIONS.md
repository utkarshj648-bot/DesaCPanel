# Deployment Instructions

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Method A: Using Vercel CLI (Fastest)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from your project directory**:
   ```bash
   cd C:\Projects\OsherVest_webappTwo
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No** (for first deployment)
   - Project name? (Press Enter for default or enter a custom name)
   - Directory? (Press Enter for current directory)
   - Override settings? **No**

5. **Your site will be live!** Vercel will provide you with a URL like:
   `https://oshervest-whatsapp-platform.vercel.app`

### Method B: Using Vercel Dashboard (GitHub Integration)

1. **Push your code to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign up/login

3. **Click "Add New Project"**

4. **Import your GitHub repository**

5. **Configure the project**:
   - Framework Preset: **Angular**
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (or `ng build --configuration production`)
   - Output Directory: `dist/oshervest-whatsapp-platform/browser`

6. **Click "Deploy"**

7. **Your site will be live in 2-3 minutes!**

---

## Option 2: Deploy to Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Build your project**:
   ```bash
   npm run build
   ```

4. **Deploy**:
   ```bash
   netlify deploy --prod --dir=dist/oshervest-whatsapp-platform/browser
   ```

5. **Follow the prompts** to complete deployment

---

## Option 3: Deploy to GitHub Pages

1. **Install angular-cli-ghpages**:
   ```bash
   npm install -g angular-cli-ghpages
   ```

2. **Build for production**:
   ```bash
   ng build --configuration production --base-href="/your-repo-name/"
   ```

3. **Deploy**:
   ```bash
   npx angular-cli-ghpages --dir=dist/oshervest-whatsapp-platform/browser
   ```

---

## Quick Deploy (Vercel CLI - Recommended)

Run these commands:

```bash
npm install -g vercel
cd C:\Projects\OsherVest_webappTwo
vercel login
vercel --prod
```

That's it! Your site will be live in under 2 minutes.

---

## Sharing the URL

Once deployed, you'll get a URL like:
- `https://oshervest-whatsapp-platform.vercel.app` (Vercel)
- `https://your-project.netlify.app` (Netlify)

Share this URL with your colleagues!

---

## Notes

- **Vercel** provides automatic HTTPS, custom domains, and continuous deployment
- **Free tier** includes:
  - 100GB bandwidth/month
  - Unlimited deployments
  - Automatic SSL certificates
- Every time you push to GitHub (if connected), Vercel will automatically redeploy

