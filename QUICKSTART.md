# ⚡ Quick Start Guide

Get your portfolio website running in 5 minutes!

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js installed (v14+)
- ✅ MongoDB installed and running
- ✅ Git (optional)

Don't have these? See [INSTALLATION.md](INSTALLATION.md) for detailed setup.

## 🚀 5-Minute Setup

### 1️⃣ Get the Project
```bash
# If you have the project
cd portfolio-website

# If cloning from GitHub
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Start MongoDB
**Windows:**
```cmd
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4️⃣ Verify Setup (Optional but Recommended)
```bash
node verify-setup.js
```

### 5️⃣ Run the Application
```bash
npm run dev
```

### 6️⃣ Open in Browser
Visit: **http://localhost:5000**

## ✅ Quick Test

1. **Home Page**: http://localhost:5000/
2. **Contact Form**: http://localhost:5000/contact
3. Submit a test message
4. Check MongoDB Compass to see the submission

## 🎨 Quick Customization

### Update Your Information
1. Open `views/index.html`
2. Replace "Your Name" with your name
3. Update email and social links
4. Save and refresh browser

### Add Your Photo
1. Add `profile.jpg` to `public/images/`
2. Refresh the home page

### Change Colors
1. Open `public/css/style.css`
2. Find `:root` section (around line 15)
3. Change `--primary-color` value
4. Save and refresh

## 📱 View on Mobile

### Option 1: Local Network
```bash
# Find your local IP
ipconfig  # Windows
ifconfig  # Mac/Linux

# Access from phone: http://YOUR_IP:5000
```

### Option 2: Chrome DevTools
1. Press F12 in Chrome
2. Click device toolbar icon
3. Select device to emulate

## 🧪 Test Contact Form

1. Go to http://localhost:5000/contact
2. Fill out the form:
   - Name: Test User
   - Email: test@example.com
   - Subject: Testing the form
   - Message: This is a test message
3. Click "Send Message"
4. You should see a success message

### Verify in MongoDB
```bash
# Open MongoDB Shell
mongosh

# Switch to database
use portfolioDB

# View submissions
db.contacts.find().pretty()

# Exit
exit
```

## 🔧 Common Issues & Quick Fixes

### "Cannot find module 'express'"
```bash
npm install
```

### "MongoDB connection failed"
```bash
# Make sure MongoDB is running
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### "Port 5000 already in use"
```bash
# Change port in .env file
PORT=3000
```

### Changes not showing up?
```bash
# Hard refresh browser
# Windows/Linux: Ctrl + Shift + R
# Mac: Cmd + Shift + R
```

## 📊 Check Lighthouse Scores

1. Open your site in Chrome
2. Press F12 (Developer Tools)
3. Click "Lighthouse" tab
4. Click "Generate report"
5. View your scores!

**Target Scores:**
- ✅ Performance: 95+
- ✅ Accessibility: 100
- ✅ Best Practices: 100
- ✅ SEO: 100

## 🎯 Next Steps

### 1. Customize Content
- [ ] Update biography in `views/about.html`
- [ ] Add your skills in `views/skills.html`
- [ ] Add your projects in `views/projects.html`
- [ ] Update contact info in `views/contact.html`

### 2. Add Images
- [ ] Profile photo: `public/images/profile.jpg`
- [ ] Project screenshots: `public/images/project1.jpg` - `project6.jpg`
- [ ] Favicon: `public/images/favicon.ico`

### 3. Personalize Design
- [ ] Change colors in `public/css/style.css`
- [ ] Modify layout if needed
- [ ] Update fonts (optional)

### 4. Test Everything
- [ ] Test all pages
- [ ] Test contact form
- [ ] Test on mobile devices
- [ ] Check accessibility with screen reader
- [ ] Run Lighthouse audit

### 5. Deploy
- [ ] Choose hosting (Heroku, Vercel, Netlify)
- [ ] Set up MongoDB Atlas (for production)
- [ ] Deploy your site
- [ ] Update environment variables

## 🆘 Need Help?

- 📖 Read [README.md](README.md) for full documentation
- 📦 See [INSTALLATION.md](INSTALLATION.md) for detailed setup
- 🐛 Check [GitHub Issues](https://github.com/yourusername/portfolio-website/issues)
- 💬 Contact: your.email@example.com

## 🎉 Success!

If your site is running, congratulations! You now have a fully accessible, SEO-optimized portfolio website with MongoDB integration.

---

**Time to make it yours!** 🚀

Replace "Your Name" with your actual name, add your projects, and show the world what you can do!
