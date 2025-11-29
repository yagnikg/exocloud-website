# Complete Hostinger Deployment Guide for Beginners

## Step 1: Prepare Your Local Project

Your website is ready! Everything is in this folder:
```
/Users/yagnikgondaliya/Desktop/exocloud/website
```

Before uploading, let's make sure everything is clean:

1. Open your terminal/command prompt
2. Navigate to your project folder:
   ```bash
   cd /Users/yagnikgondaliya/Desktop/exocloud/website
   ```
3. Run this command to prepare for production:
   ```bash
   npm run build
   ```
   This creates a `.next` folder with all the optimized files.

---

## Step 2: Get Your Hostinger Login Details Ready

You'll need:
- Your Hostinger email
- Your Hostinger password
- Your domain name (if you have one)

---

## Step 3: Access Hostinger Control Panel

1. Go to https://www.hostinger.com/
2. Click **"Log In"** in the top right
3. Enter your email and password
4. Click **Sign In**

---

## Step 4: Navigate to Hosting Dashboard

Once logged in:
1. You'll see your **Dashboard**
2. Look for your hosting package (should show your domain name)
3. Click on it to open the hosting control panel
4. You should see a panel that looks like this with options like:
   - File Manager
   - Databases
   - Email
   - Domain
   - etc.

---

## Step 5: Choose Your Deployment Method

### Option A: Using Git (Recommended - Easiest)

**If Hostinger supports Git (Premium plans usually do):**

1. In your Hostinger control panel, look for "**Git**" or "**Repository**"
2. Click on it
3. You'll see options to connect to GitHub
4. We'll use this method below in detailed steps

### Option B: Using File Manager (Manual Upload)

If Git isn't available, we'll upload files manually using File Manager.

---

## DETAILED STEP-BY-STEP: GIT DEPLOYMENT (Recommended)

### A. Push Your Code to GitHub

First, you need to upload your code to GitHub:

#### 1. Create a GitHub Account (if you don't have one)
- Go to https://github.com/
- Click **Sign up**
- Fill in your details
- Verify your email

#### 2. Create a New Repository on GitHub
- Click the **+** icon (top right)
- Select **New repository**
- Name it: `exocloud-website`
- Choose **Public** (easier to deploy)
- Click **Create repository**
- Copy the commands shown (they'll look like below)

#### 3. Upload Your Code to GitHub
Open your terminal and run these commands ONE BY ONE:

```bash
# Navigate to your project
cd /Users/yagnikgondaliya/Desktop/exocloud/website

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial website commit"

# Add GitHub as remote (replace YOUR_USERNAME and YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/exocloud-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**You'll be asked for your GitHub password** - enter it (or use a Personal Access Token if prompted).

#### 4. Verify on GitHub
- Go to https://github.com/YOUR_USERNAME/exocloud-website
- You should see all your website files there

---

### B. Connect GitHub to Hostinger

1. In your **Hostinger Control Panel**:
   - Look for **Git** or **Deployment** section
   - Click on it

2. Click **Connect Repository** or **Connect GitHub**

3. You'll be asked to authorize Hostinger to access GitHub:
   - Click **Authorize Hostinger** (or similar)
   - Log into your GitHub account
   - Click **Authorize**

4. Back in Hostinger, select:
   - **Repository**: exocloud-website
   - **Branch**: main
   - **Deploy to**: /public_html (or root)

5. Click **Connect** or **Deploy**

6. Hostinger will:
   - Clone your code
   - Install dependencies (`npm install`)
   - Build your site (`npm run build`)
   - Start your server

This usually takes 2-5 minutes. You'll see status updates.

---

## DETAILED STEP-BY-STEP: FILE MANAGER METHOD (Alternative)

**Use this only if Git isn't available on your Hostinger plan.**

### A. Prepare Files for Upload

1. In your terminal, go to your project folder:
   ```bash
   cd /Users/yagnikgondaliya/Desktop/exocloud/website
   ```

2. Create a production-ready package:
   ```bash
   npm run build
   ```

3. Create a file called `.env.local` with:
   ```
   NODE_ENV=production
   ```

### B. Upload Using File Manager

1. In Hostinger Control Panel, click **File Manager**

2. You should see a folder structure. Navigate to the **root** or **public_html** folder

3. Upload these folders/files:
   - `.next/` folder (entire folder)
   - `app/` folder (entire folder)
   - `public/` folder (entire folder)
   - `package.json`
   - `package-lock.json`
   - `next.config.js`
   - `tailwind.config.ts`
   - `tsconfig.json`
   - `postcss.config.js`

4. Create a new file called `package.json` and ensure it has the correct scripts:
   ```json
   {
     "scripts": {
       "dev": "next dev",
       "build": "next build",
       "start": "next start",
       "lint": "next lint"
     }
   }
   ```

### C. Install Dependencies on Hostinger

1. In Hostinger, look for **Terminal** or **SSH Terminal**
2. Connect via SSH (you might need to set up SSH keys first)
3. Navigate to your project directory
4. Run:
   ```bash
   npm install
   npm run build
   ```

---

## Step 6: Configure Your Domain

1. In Hostinger Control Panel, find **Domains**
2. Click on your domain
3. Look for **DNS** or **Name Servers**
4. Make sure it points to Hostinger's servers
5. Wait 24-48 hours for changes to take effect

---

## Step 7: Test Your Website

1. Once deployment is complete, go to:
   - `https://yourdomain.com` (if you have a domain)
   - Or the temporary URL Hostinger provides

2. Check if:
   - Home page loads ✓
   - Navigation works ✓
   - All pages are accessible ✓
   - Images load ✓
   - Forms work ✓

---

## Step 8: Point Your Domain (If You Have One)

1. Go to your **Domain Registrar** (where you bought the domain)
2. Find **DNS Settings** or **Nameservers**
3. Update to Hostinger's nameservers:
   - `ns1.hostinger.com`
   - `ns2.hostinger.com`
   - `ns3.hostinger.com`
   - `ns4.hostinger.com`

4. Wait 24-48 hours for propagation

---

## Step 9: Set Up Email (Optional)

If you want `contact@exocloud.in` emails:

1. In Hostinger Control Panel, go to **Email**
2. Create new email account
3. Point MX records to Hostinger
4. Update contact form to use your email

---

## Troubleshooting

### Website shows 404 error
- Check that files are in the correct folder
- Verify `.next` folder is uploaded
- Restart Node.js application in Hostinger

### Dependencies error
- Make sure `node_modules` is NOT uploaded
- Run `npm install` on Hostinger server
- Check Node.js version is 18+

### Port issues
- Hostinger usually handles this automatically
- If needed, set `PORT=3000` in environment variables

### SSL Certificate
- Hostinger usually provides free SSL
- Look for **SSL/TLS** in control panel
- Click **Install Certificate** if needed

---

## Quick Checklist

- [ ] GitHub account created
- [ ] Code pushed to GitHub
- [ ] GitHub connected to Hostinger
- [ ] Deployment completed (check status)
- [ ] Website accessible via domain
- [ ] All pages working
- [ ] Contact form working
- [ ] Images loading
- [ ] Mobile responsive

---

## Need Help?

If you get stuck:

1. **Check Hostinger Support**: Live chat available 24/7
2. **Check deployment logs**: Usually available in Hostinger control panel
3. **Verify all files uploaded**: Use File Manager
4. **Test locally first**: Run `npm run dev` on your computer
5. **Check domain DNS**: Use https://whatsmydns.net/

---

## Important Files Summary

Your website consists of:

| File/Folder | Purpose |
|---|---|
| `app/page.tsx` | Home page |
| `app/about/page.tsx` | About page |
| `app/services/page.tsx` | Services page |
| `app/portfolio/page.tsx` | Portfolio page |
| `app/blog/page.tsx` | Blog page |
| `app/contact/page.tsx` | Contact page |
| `app/components/` | Reusable components |
| `tailwind.config.ts` | Design/colors configuration |
| `package.json` | Dependencies list |
| `.next/` | Compiled/optimized files (generated by build) |

---

## Success! 🎉

Once everything is deployed:
- Your website is live
- You can update code and redeploy automatically
- All pages are accessible
- Contact forms work
- Your business is online!

Good luck! 🚀
