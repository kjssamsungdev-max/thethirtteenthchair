# Deploy The Thirteenth Chair Website

## From Laptop (Claude Code or Terminal):

```bash
cd thethirteenthchair
npm install
npm run build
```

## Push to GitHub:

```bash
git init
git add .
git commit -m "The Thirteenth Chair — website launch"
git remote add origin https://github.com/kjssamsungdev-max/thethirteenthchair.git
git branch -M main
git push -u origin main
```

## Cloudflare Pages:

1. Go to Cloudflare Dashboard → Pages
2. Create a project → Connect to Git → Select `thethirteenthchair` repo
3. Build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Custom domain: thethirteenthchair.com
5. Deploy

## Before deploying:

1. Replace `YOUR_ASIN_HERE` in src/App.jsx with your actual Amazon ASIN
2. Add cover.jpg to public/ folder
3. Add breathe-again-cover.jpg to public/ folder (if you have album art)

## After deploying:

Update your Amazon KDP description to link to www.thethirteenthchair.com
