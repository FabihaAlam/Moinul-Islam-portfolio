# Portfolio Website - GitHub Repository Setup Guide

## Overview
This guide will help you set up your portfolio website on GitHub for easy management, updates, and online hosting.

## Why GitHub?
- **Free hosting** through GitHub Pages
- **Version control** to track changes
- **Easy updates** from any device
- **Professional presence** for job applications
- **Backup** of your work

## Step-by-Step Setup

### 1. Create GitHub Account
If you don't have one:
1. Go to [github.com](https://github.com)
2. Sign up with your email
3. Verify your account

### 2. Create New Repository
1. Click "New Repository" (green button)
2. Name it: `moinul-portfolio` or `portfolio-website`
3. Set it to **Public** (required for GitHub Pages)
4. Don't initialize with README
5. Click "Create repository"

### 3. Upload Your Files
You can upload files in several ways:

#### Method A: Direct Upload (Easiest)
1. Click "uploading an existing file"
2. Drag and drop all your website files:
   - `index.html`
   - `portfolio.html`
   - `shop.html`
   - `contact.html`
   - `main.js`
   - `resources/` folder (with all images)
3. Add commit message: "Initial portfolio upload"
4. Click "Commit changes"

#### Method B: Git (Advanced)
```bash
# Install Git first
# Then run these commands:
git init
git add .
git commit -m "Initial portfolio upload"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

### 4. Enable GitHub Pages
1. Go to your repository
2. Click "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Under "Branch", select "main" and "/ (root)"
6. Click "Save"

Your website will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME`

## How to Update Your Portfolio

### Method 1: Direct Edit on GitHub
1. Go to your repository
2. Click on the file you want to edit
3. Click the pencil icon (Edit this file)
4. Make your changes
5. Add a commit message describing what you changed
6. Click "Commit changes"

### Method 2: Upload New Files
1. Go to your repository
2. Click "Upload files"
3. Drag new files or click "choose your files"
4. Commit the changes

### Method 3: Replace Files
1. Click on the file you want to replace
2. Click "Delete file" (if replacing completely)
3. Upload the new file

## What You Can Update

### Content Updates
- **Contact Information**: Update phone/email in all HTML files
- **Experience**: Add new projects to `portfolio.html`
- **Skills**: Modify skill levels in `main.js`
- **Services**: Update service descriptions in `shop.html`

### Visual Updates
- **Profile Picture**: Replace `resources/profile-picture.jpg`
- **Project Images**: Add new images to `resources/` folder
- **Colors**: Modify CSS variables in each HTML file

### Job Application Targeting
- Update the job positions section in `contact.html`
- Modify the inquiry types in forms
- Add specific skills relevant to target positions

## Best Practices

### Regular Updates
- **Monthly**: Check for outdated information
- **After Projects**: Add new work to portfolio
- **Before Applications**: Update targeted job positions

### Version Control
- Use descriptive commit messages
- Make small, focused changes
- Test changes before committing

### Professional Appearance
- Keep contact information current
- Use professional language
- Ensure all links work properly

## Troubleshooting

### Website Not Updating?
- GitHub Pages can take 5-10 minutes to update
- Clear your browser cache
- Check if the commit was successful

### Images Not Showing?
- Ensure image files are uploaded
- Check file paths in HTML
- Verify image file extensions

### Links Not Working?
- Test all navigation links
- Check file names match exactly
- Ensure proper relative paths

## Advanced Features

### Custom Domain (Optional)
You can use your own domain name:
1. Buy a domain (e.g., from Namecheap, GoDaddy)
2. Add a file named `CNAME` to your repository
3. Put your domain name in the file
4. Configure DNS settings with your domain provider

### Analytics
Add Google Analytics to track visitors:
1. Get a Google Analytics account
2. Add the tracking code to your HTML files

## Need Help?
- GitHub Help: [docs.github.com](https://docs.github.com)
- GitHub Community: [github.community](https://github.community)
- YouTube tutorials: Search "GitHub Pages tutorial"

## Summary
With this setup, you can:
- ✅ Easily update your portfolio from any device
- ✅ Track all changes with version control
- ✅ Have a professional online presence
- ✅ Quickly apply for jobs with current information
- ✅ Backup your work automatically

Your portfolio will be more professional and easier to maintain, helping you stand out in job applications!