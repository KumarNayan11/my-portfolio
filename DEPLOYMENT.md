# Deployment Guide

This guide covers deploying your Next.js portfolio to Vercel and connecting your custom domain from Hostinger.

## 🚀 Deploy to Vercel

Vercel is the recommended hosting platform for Next.js applications (created by the same team).

### Method 1: GitHub Integration (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portfolio website"
   git branch -M main
   git remote add origin https://github.com/KumarNayan11/my-portfolio.git
   git push -u origin main
   ```

2. **Sign up/Login to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Sign Up" and use your GitHub account

3. **Import Project:**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

4. **Wait for deployment:**
   - First deployment takes 1-2 minutes
   - You'll get a `.vercel.app` URL

### Method 2: Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Deploy to production:**
   ```bash
   vercel --prod
   ```

## 🌐 Connect Custom Domain (Hostinger)

### Step 1: Add Domain in Vercel

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your domain: `nayanjain.in`
4. Also add: `www.nayanjain.in`
5. Vercel will show you DNS records to configure

### Step 2: Configure DNS in Hostinger

1. **Login to Hostinger:**
   - Go to [hostinger.com](https://hostinger.com)
   - Navigate to "Domains" → Select `nayanjain.in`

2. **Go to DNS Settings:**
   - Click "DNS / Nameservers"
   - Choose "DNS Zone"

3. **Add A Record (for root domain):**
   ```
   Type: A
   Name: @ (or leave blank)
   Points to: 76.76.21.21
   TTL: 3600 (or default)
   ```

4. **Add CNAME Record (for www subdomain):**
   ```
   Type: CNAME
   Name: www
   Points to: cname.vercel-dns.com
   TTL: 3600 (or default)
   ```

5. **Remove conflicting records:**
   - Delete any existing A or CNAME records for `@` and `www` that point elsewhere
   - Keep MX records (for email) if you have them

### Step 3: Verify Configuration

1. **Wait for DNS propagation:**
   - Can take 5 minutes to 48 hours
   - Usually completes within 1-2 hours

2. **Check DNS:**
   ```bash
   nslookup nayanjain.in
   nslookup www.nayanjain.in
   ```

3. **Verify in Vercel:**
   - Go back to Vercel dashboard
   - Check if domains show "Valid Configuration"

### Step 4: SSL Certificate

Vercel automatically provisions SSL certificates:
- Free SSL via Let's Encrypt
- Auto-renewal
- No configuration needed
- Your site will be accessible via HTTPS

## 🔧 Environment Variables (Optional)

If you need environment variables:

1. **In Vercel Dashboard:**
   - Go to "Settings" → "Environment Variables"
   - Add variables (e.g., `GOOGLE_VERIFICATION_CODE`)

2. **Local Development:**
   - Create `.env.local` file
   - Add variables:
     ```
     NEXT_PUBLIC_SITE_URL=https://nayanjain.in
     ```

## 📊 Post-Deployment Checks

### 1. Test Functionality
- [ ] All sections load correctly
- [ ] Buttons navigate to right sections
- [ ] External links open in new tabs
- [ ] Responsive on mobile/tablet/desktop

### 2. SEO Verification

**Google Search Console:**
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: `nayanjain.in`
3. Verify ownership (DNS TXT record or HTML file)
4. Submit sitemap: `https://nayanjain.in/sitemap.xml`

**Update verification code:**
- In `app/layout.tsx`, add your Google verification code:
  ```typescript
  verification: {
    google: 'your-actual-verification-code',
  },
  ```

### 3. Performance Audit

Run Lighthouse audit:
1. Open site in Chrome
2. Right-click → "Inspect"
3. Go to "Lighthouse" tab
4. Click "Generate report"
5. Verify scores are 90+

### 4. Analytics (Optional)

**Google Analytics:**
1. Create GA4 property
2. Install `next-google-analytics`:
   ```bash
   npm install nextjs-google-analytics
   ```
3. Add to `app/layout.tsx`

## 🔄 Continuous Deployment

With GitHub integration, every push to `main` triggers automatic deployment:

```bash
# Make changes
git add .
git commit -m "Update project information"
git push

# Vercel automatically deploys
```

## 🐛 Troubleshooting

### Domain not working?

1. **Check DNS propagation:**
   - Use [dnschecker.org](https://dnschecker.org)
   - Enter `nayanjain.in`

2. **Clear DNS cache:**
   ```bash
   # Windows
   ipconfig /flushdns
   
   # Mac
   sudo dscacheutil -flushcache
   
   # Linux
   sudo systemd-resolve --flush-caches
   ```

3. **Check Vercel status:**
   - Ensure domain shows "Valid" in Vercel
   - Check for SSL certificate status

### Build failing?

1. **Check build logs in Vercel**
2. **Test locally:**
   ```bash
   npm run build
   ```
3. **Common issues:**
   - Missing dependencies
   - TypeScript errors
   - ESLint errors

### Performance issues?

1. **Enable caching in Vercel**
2. **Optimize images** (use Next.js Image component)
3. **Check Core Web Vitals** in Vercel Analytics

## 📞 Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Hostinger Support:** [hostinger.com/support](https://hostinger.com/support)

---

**Your portfolio is now live! 🎉**

Visit: [https://nayanjain.in](https://nayanjain.in)
