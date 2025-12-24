# Deployment Guide: A Wish for 2026

## Quick Start (Easiest Option)

### GitHub Pages - 5 Minutes Setup

1. **Create a GitHub account** at [github.com](https://github.com) if you don't have one

2. **Create a new repository:**
   - Click the "+" icon → "New repository"
   - Name it: `wish-2026` (or anything you like)
   - Make it public
   - Don't initialize with README (we already have files)

3. **Upload your files:**
   - Click "uploading an existing file"
   - Drag and drop ALL your files:
     - `index.html`
     - `styles.css`
     - `script.js`
     - `README.md`
   - Click "Commit changes"

4. **Enable GitHub Pages:**
   - Go to Settings (gear icon)
   - Scroll down to "Pages" in the left sidebar
   - Under "Source", select:
     - Branch: `main`
     - Folder: `/ (root)`
   - Click "Save"

5. **Your site is live!**
   - Wait 1-2 minutes
   - Visit: `https://YOUR-USERNAME.github.io/wish-2026`

---

## Alternative: Using Git (Command Line)

If you're comfortable with the command line:

```bash
# Navigate to your project folder
cd /Users/sandy/Documents/astrology

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: A Wish for 2026"

# Connect to GitHub (replace with your repository URL)
git remote add origin https://github.com/YOUR-USERNAME/wish-2026.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then follow step 4-5 from above to enable GitHub Pages.

---

## Option 2: Netlify (Drag & Drop)

**Best for:** Custom domains, instant deployment

1. Go to [netlify.com](https://netlify.com)
2. Sign up (free account)
3. Click "Add new site" → "Deploy manually"
4. **Drag your entire project folder** onto the upload area
5. Your site is live immediately!
6. You get a URL like: `your-project-name.netlify.app`
7. Optional: Add custom domain in Site Settings

**Pros:**
- Instant deployment
- Free SSL certificate
- Custom domains included (free)
- Automatic rebuilds
- Better performance than GitHub Pages

---

## Option 3: Vercel (Fast & Professional)

**Best for:** Professional projects, speed

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Click "Deploy"

**Pros:**
- Extremely fast edge network
- Automatic deployments on git push
- Free SSL
- Analytics included

---

## Option 4: Cloudflare Pages

**Best for:** Global performance

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up (free)
3. Connect GitHub repository
4. Click "Deploy"

**Pros:**
- Cloudflare's global CDN (super fast)
- Free unlimited bandwidth
- DDoS protection
- Web analytics

---

## Custom Domain Setup

### If you own a domain (e.g., wish2026.com):

**For GitHub Pages:**
1. Go to repository Settings → Pages
2. Add your custom domain
3. Update DNS records:
   ```
   Type: CNAME
   Name: www
   Value: YOUR-USERNAME.github.io
   ```

**For Netlify/Vercel/Cloudflare:**
1. Go to Domain Settings
2. Add your domain
3. Follow their DNS instructions (they provide nameservers)

---

## Testing Before Deploy

Open `index.html` in your browser to test locally:
```bash
# Option 1: Just double-click index.html

# Option 2: Use Python's built-in server
python3 -m http.server 8000
# Then visit: http://localhost:8000

# Option 3: Use VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## Recommendations

| Option | Best For | Ease | Speed | Cost |
|--------|----------|------|-------|------|
| **GitHub Pages** | Beginners | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Free |
| **Netlify** | Most users | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Free |
| **Vercel** | Developers | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Free |
| **Cloudflare** | Global reach | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Free |

**My recommendation:** Start with **GitHub Pages** (easiest), then migrate to **Netlify** if you want custom domains and better performance.

---

## Troubleshooting

### Site not showing up?
- Wait 2-5 minutes after deployment
- Check that all files are uploaded
- Clear browser cache (Cmd+Shift+R)

### Fonts not loading?
- Check internet connection
- Google Fonts may be blocked in some regions

### Share button not working?
- Image capture works on HTTPS only
- GitHub Pages provides HTTPS automatically
- Test in different browsers

### Mobile not working?
- Test in Chrome, Safari, Firefox
- Some features require modern browsers

---

## Updates & Maintenance

To update your site after deployment:

**GitHub Pages:**
```bash
git add .
git commit -m "Update: description of changes"
git push
```

**Netlify (drag & drop):**
- Just drag the updated folder again
- Or connect to GitHub for automatic deployments

**Vercel/Cloudflare:**
- Push to GitHub (auto-deploys)

---

## Next Steps

After deployment:
1. Test on mobile devices
2. Share with friends
3. Monitor analytics (if available)
4. Consider adding more features (see README.md)
5. Share your site URL on social media!

---

Need help? Open an issue on GitHub or consult the hosting platform's documentation.
