# 🎯 Getting Started - Complete Guide

Welcome to your new Portfolio Website! This guide will help you get started quickly and customize it to match your personal brand.

## 📖 Table of Contents
1. [First Time Setup](#first-time-setup)
2. [Understanding the Structure](#understanding-the-structure)
3. [Customizing Content](#customizing-content)
4. [Adding Images](#adding-images)
5. [Styling Changes](#styling-changes)
6. [Testing Your Site](#testing-your-site)
7. [Common Tasks](#common-tasks)
8. [Going Live](#going-live)

---

## 🚀 First Time Setup

### Step 1: Verify Installation
```bash
npm run verify
```

This will check:
- ✅ Node.js version
- ✅ Required files
- ✅ Environment variables
- ✅ Dependencies
- ✅ MongoDB connection

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: View Your Site
Open browser to: **http://localhost:5000**

---

## 📂 Understanding the Structure

### Where Everything Lives

```
portfolio-website/
│
├── views/              👈 Your HTML pages (EDIT THESE)
│   ├── index.html      ← Home page
│   ├── about.html      ← About page
│   ├── skills.html     ← Skills page
│   ├── projects.html   ← Projects page
│   └── contact.html    ← Contact page
│
├── public/             👈 Public assets
│   ├── css/
│   │   └── style.css   ← All your styles (EDIT THIS)
│   ├── js/
│   │   └── script.js   ← Frontend JavaScript
│   └── images/         ← Your images (ADD IMAGES HERE)
│
├── models/             👈 Database models (advanced)
├── routes/             👈 API routes (advanced)
├── server.js           👈 Backend server (advanced)
└── .env                👈 Configuration (EDIT THIS)
```

### What to Edit First
1. ✏️ **views/*.html** - Your content
2. ✏️ **public/css/style.css** - Colors and styling
3. ✏️ **public/images/** - Add your images
4. ✏️ **.env** - Configuration

---

## ✏️ Customizing Content

### Home Page (views/index.html)

#### 1. Update Your Name
Find and replace:
```html
<!-- Find this -->
<h1 id="hero-heading">Hi, I'm Your Name</h1>

<!-- Change to -->
<h1 id="hero-heading">Hi, I'm John Doe</h1>
```

#### 2. Update Your Title
```html
<!-- Find this -->
<p>Full Stack Developer | Problem Solver | Technology Enthusiast</p>

<!-- Change to your title -->
<p>Frontend Developer | UI/UX Designer | Coffee Lover</p>
```

#### 3. Update Social Links
```html
<!-- Find these -->
<a href="https://github.com/yourusername">
<a href="https://linkedin.com/in/yourusername">
<a href="mailto:your.email@example.com">

<!-- Change to your actual links -->
<a href="https://github.com/johndoe">
<a href="https://linkedin.com/in/johndoe">
<a href="mailto:john@example.com">
```

#### 4. Update Logo/Brand Name
```html
<!-- Find this in header -->
<a href="/" class="logo">YourName</a>

<!-- Change to -->
<a href="/" class="logo">JohnDoe</a>
```

### About Page (views/about.html)

#### 1. Update Biography
Find the biography section and rewrite it:
```html
<p>
  Hello! I'm <strong>John Doe</strong>, a passionate frontend developer...
  [Write your story here]
</p>
```

#### 2. Update Education
```html
<article class="timeline-item">
  <h4>Your Degree Name</h4>
  <p><strong>Your University</strong> | Year - Year</p>
  <p>Your description...</p>
</article>
```

#### 3. Update Experience
```html
<article class="timeline-item">
  <h4>Your Job Title</h4>
  <p><strong>Company Name</strong> | Year - Present</p>
  <p>What you do/did...</p>
</article>
```

### Skills Page (views/skills.html)

#### Update Your Skills
```html
<li class="skill-item">
  <div class="skill-name">
    <span>Your Skill</span>
    <span aria-label="Proficiency: 85 percent">85%</span>
  </div>
  <div class="skill-bar" role="progressbar" aria-valuenow="85">
    <div class="skill-progress" data-percentage="85"></div>
  </div>
</li>
```

**Change**:
- Skill name
- Percentage (how proficient you are)
- `data-percentage` attribute (must match percentage)

### Projects Page (views/projects.html)

#### Add Your Project
```html
<article class="card">
  <img 
    src="/images/your-project.jpg" 
    alt="Description of your project" 
    class="card-image"
  >
  <h2>Your Project Name</h2>
  <p>Your project description...</p>
  <p><strong>Technologies:</strong> List technologies used</p>
  <p><strong>Features:</strong></p>
  <ul>
    <li>Feature 1</li>
    <li>Feature 2</li>
  </ul>
  <div class="card-links">
    <a href="your-github-link" class="btn">View Code</a>
    <a href="your-demo-link" class="btn btn-secondary">Live Demo</a>
  </div>
</article>
```

### Contact Page (views/contact.html)

#### Update Contact Information
```html
<!-- Update email -->
<a href="mailto:your.email@example.com">
  your.email@example.com
</a>

<!-- Update LinkedIn -->
<a href="https://linkedin.com/in/yourusername">
  Connect on LinkedIn
</a>

<!-- Update GitHub -->
<a href="https://github.com/yourusername">
  View My GitHub
</a>
```

---

## 🖼️ Adding Images

### Required Images

#### 1. Profile Picture
- **Filename**: `profile.jpg`
- **Location**: `public/images/`
- **Size**: 200x200px (square)
- **Format**: JPG or PNG

```bash
# Add to public/images/profile.jpg
```

#### 2. Project Screenshots
- **Filenames**: `project1.jpg`, `project2.jpg`, etc.
- **Location**: `public/images/`
- **Size**: 800x400px (2:1 ratio)
- **Format**: JPG or PNG

```bash
# Add to public/images/
project1.jpg
project2.jpg
project3.jpg
...
```

#### 3. Favicon
- **Filename**: `favicon.ico`
- **Location**: `public/images/`
- **Size**: 32x32px
- **Format**: ICO

### Optimizing Images

Before adding images:
1. Resize to recommended dimensions
2. Compress using [TinyPNG](https://tinypng.com/)
3. Use JPG for photos, PNG for graphics
4. Keep file sizes under 500KB each

---

## 🎨 Styling Changes

### Changing Colors

Open `public/css/style.css` and find the `:root` section:

```css
:root {
  /* Main brand color - Change this! */
  --primary-color: #2563eb;     /* Blue */
  --primary-dark: #1e40af;      /* Darker blue */
  
  /* Accent color */
  --accent-color: #f59e0b;      /* Orange */
  
  /* Text colors */
  --text-primary: #1e293b;      /* Dark gray */
  --text-secondary: #475569;    /* Medium gray */
}
```

#### Popular Color Schemes

**Professional Blue** (Current):
```css
--primary-color: #2563eb;
--primary-dark: #1e40af;
--accent-color: #f59e0b;
```

**Modern Purple**:
```css
--primary-color: #7c3aed;
--primary-dark: #5b21b6;
--accent-color: #ec4899;
```

**Vibrant Green**:
```css
--primary-color: #10b981;
--primary-dark: #059669;
--accent-color: #f59e0b;
```

**Bold Red**:
```css
--primary-color: #ef4444;
--primary-dark: #dc2626;
--accent-color: #3b82f6;
```

### Changing Fonts

```css
:root {
  --font-primary: 'Your Font', sans-serif;
}
```

Add Google Fonts in HTML:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
```

Then update CSS:
```css
--font-primary: 'Inter', sans-serif;
```

---

## 🧪 Testing Your Site

### 1. Functionality Test
- [ ] All pages load
- [ ] Navigation works
- [ ] Contact form submits
- [ ] Links work
- [ ] Images display

### 2. Responsive Test
```bash
# Open Chrome DevTools (F12)
# Click device toolbar icon
# Test different screen sizes:
- Mobile: 375px
- Tablet: 768px
- Desktop: 1920px
```

### 3. Accessibility Test

**Keyboard Navigation:**
- Press Tab to navigate
- Press Enter to click
- All elements should be accessible

**Screen Reader Test:**
- Windows: [NVDA](https://www.nvaccess.org/) (Free)
- Mac: VoiceOver (Built-in, Cmd+F5)

### 4. Performance Test (Lighthouse)

```bash
# Open Chrome
# Press F12 (Developer Tools)
# Click "Lighthouse" tab
# Click "Generate report"
```

**Target Scores:**
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

### 5. Contact Form Test

1. Go to /contact
2. Fill out form with test data
3. Submit
4. Check MongoDB Compass
5. Verify data is saved

**View in MongoDB:**
```bash
mongosh
use portfolioDB
db.contacts.find().pretty()
```

---

## 🔧 Common Tasks

### Add a New Page

1. Create `views/newpage.html`
2. Copy structure from another page
3. Update content
4. Add route in `server.js`:
```javascript
app.get("/newpage", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "newpage.html"));
});
```
5. Add to navigation in all pages

### Change Port Number

Edit `.env`:
```env
PORT=3000
```

### Add More Project Cards

Copy an existing project card in `views/projects.html`:
```html
<article class="card">
  <!-- Project content -->
</article>
```

### Update Footer

Find footer in each HTML file:
```html
<footer role="contentinfo">
  <div class="footer-content">
    <p>&copy; 2024 Your Name. All rights reserved.</p>
  </div>
</footer>
```

---

## 🌐 Going Live

### Option 1: Heroku (Free Tier)

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create your-portfolio-name

# Set environment variables
heroku config:set MONGO_URI=your_mongodb_atlas_uri
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Option 2: Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 3: Netlify

1. Push code to GitHub
2. Connect GitHub to Netlify
3. Deploy automatically on push

### Database for Production

**Use MongoDB Atlas** (Free tier available):
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Update `.env` or hosting environment variables

---

## 📝 Quick Reference

### Start Development
```bash
npm run dev
```

### Verify Setup
```bash
npm run verify
```

### View MongoDB Data
```bash
mongosh
use portfolioDB
db.contacts.find().pretty()
```

### Hard Refresh Browser
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

### Stop Server
- Press `Ctrl + C` in terminal

---

## 🆘 Need Help?

### Documentation
- 📖 [README.md](README.md) - Full documentation
- 📦 [INSTALLATION.md](INSTALLATION.md) - Setup guide
- ⚡ [QUICKSTART.md](QUICKSTART.md) - 5-minute start
- 📋 [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Overview

### Common Issues
- MongoDB won't start: Check if service is running
- Port in use: Change PORT in .env
- Changes not showing: Hard refresh browser
- Form not working: Check MongoDB connection

### Contact
- Email: your.email@example.com
- GitHub Issues: [Link to issues]

---

## ✅ Customization Checklist

Use this checklist to track your progress:

### Content
- [ ] Updated name everywhere
- [ ] Updated job title
- [ ] Updated biography
- [ ] Updated education
- [ ] Updated experience
- [ ] Updated skills
- [ ] Added projects
- [ ] Updated social links
- [ ] Updated contact info

### Images
- [ ] Added profile picture
- [ ] Added project screenshots
- [ ] Added favicon
- [ ] Optimized all images

### Styling
- [ ] Changed primary color
- [ ] Changed accent color
- [ ] Updated fonts (optional)
- [ ] Adjusted spacing (optional)

### Testing
- [ ] Tested all pages
- [ ] Tested contact form
- [ ] Tested on mobile
- [ ] Tested with keyboard
- [ ] Ran Lighthouse audit

### Deployment
- [ ] Chose hosting provider
- [ ] Set up MongoDB Atlas
- [ ] Deployed site
- [ ] Verified production works

---

## 🎉 You're Ready!

Your portfolio website is now:
- ✅ Fully accessible
- ✅ SEO optimized
- ✅ Mobile responsive
- ✅ Production ready

**Now make it yours and show the world what you can do!** 🚀

---

**Questions?** Check the documentation or contact support.

**Happy coding!** 💻
