# 📦 Complete Installation Guide

This guide will walk you through setting up the Portfolio Website from scratch, including all prerequisites.

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Installing Node.js](#installing-nodejs)
3. [Installing MongoDB](#installing-mongodb)
4. [Installing MongoDB Compass](#installing-mongodb-compass)
5. [Project Setup](#project-setup)
6. [Running the Application](#running-the-application)
7. [Troubleshooting](#troubleshooting)

---

## System Requirements

- **Operating System**: Windows 10/11, macOS 10.14+, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 2GB free space
- **Internet Connection**: Required for initial setup

---

## Installing Node.js

### Windows

1. **Download Node.js**
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the LTS (Long Term Support) version
   - Choose Windows Installer (.msi) - 64-bit

2. **Run the Installer**
   - Double-click the downloaded .msi file
   - Click "Next" through the setup wizard
   - Accept the license agreement
   - Choose installation location (default is recommended)
   - Make sure "Add to PATH" is checked
   - Click "Install"

3. **Verify Installation**
   ```cmd
   node --version
   npm --version
   ```
   You should see version numbers like:
   ```
   v18.17.0
   9.6.7
   ```

### macOS

1. **Using Official Installer**
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the macOS Installer (.pkg)
   - Double-click and follow instructions

2. **Using Homebrew (Recommended)**
   ```bash
   # Install Homebrew if not installed
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   
   # Install Node.js
   brew install node
   ```

3. **Verify Installation**
   ```bash
   node --version
   npm --version
   ```

### Linux (Ubuntu/Debian)

```bash
# Update package manager
sudo apt update

# Install Node.js from NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

---

## Installing MongoDB

### Windows

1. **Download MongoDB**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Select:
     - Version: Latest
     - Platform: Windows
     - Package: MSI
   - Click "Download"

2. **Install MongoDB**
   - Run the downloaded .msi file
   - Choose "Complete" installation
   - Select "Install MongoDB as a Service"
   - Keep default settings:
     - Service Name: MongoDB
     - Data Directory: `C:\Program Files\MongoDB\Server\6.0\data\`
     - Log Directory: `C:\Program Files\MongoDB\Server\6.0\log\`

3. **Start MongoDB Service**
   ```cmd
   # Open Command Prompt as Administrator
   net start MongoDB
   ```

4. **Verify Installation**
   ```cmd
   mongosh --version
   ```

### macOS

1. **Using Homebrew**
   ```bash
   # Tap MongoDB formula
   brew tap mongodb/brew
   
   # Install MongoDB
   brew install mongodb-community@6.0
   
   # Start MongoDB as a service
   brew services start mongodb-community@6.0
   ```

2. **Manual Installation**
   - Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Select macOS platform
   - Extract to a directory
   - Add to PATH in `~/.zshrc` or `~/.bash_profile`:
     ```bash
     export PATH="<mongodb-install-directory>/bin:$PATH"
     ```

3. **Verify Installation**
   ```bash
   mongosh --version
   ```

### Linux (Ubuntu)

```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify installation
mongosh --version
```

---

## Installing MongoDB Compass

MongoDB Compass is a GUI for MongoDB (optional but recommended).

### All Platforms

1. **Download**
   - Visit [MongoDB Compass Download](https://www.mongodb.com/try/download/compass)
   - Select your operating system
   - Download the installer

2. **Install**
   - **Windows**: Run the .exe installer
   - **macOS**: Open the .dmg file and drag to Applications
   - **Linux**: Install the .deb or .rpm package

3. **Connect to MongoDB**
   - Open MongoDB Compass
   - Connection string: `mongodb://127.0.0.1:27017`
   - Click "Connect"

---

## Project Setup

### Step 1: Get the Project

```bash
# Clone from GitHub (if repository exists)
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website

# OR create from scratch
mkdir portfolio-website
cd portfolio-website
# Copy all project files here
```

### Step 2: Install Dependencies

```bash
# Install all npm packages
npm install
```

This will install:
- express
- mongoose
- dotenv
- cors
- helmet
- express-rate-limit
- express-validator
- nodemon (development)

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Windows
type nul > .env

# macOS/Linux
touch .env
```

Add the following to `.env`:
```env
MONGO_URI=mongodb://127.0.0.1:27017/portfolioDB
PORT=5000
NODE_ENV=development
```

### Step 4: Create MongoDB Database

**Option 1: Using MongoDB Compass**
1. Open MongoDB Compass
2. Connect to `mongodb://127.0.0.1:27017`
3. Click "Create Database"
4. Database Name: `portfolioDB`
5. Collection Name: `contacts`
6. Click "Create Database"

**Option 2: Using MongoDB Shell**
```bash
# Open MongoDB Shell
mongosh

# Create database
use portfolioDB

# Create collection
db.createCollection("contacts")

# Verify
show collections

# Exit
exit
```

### Step 5: Add Images

1. Navigate to `public/images/`
2. Add your images:
   - `profile.jpg` (your profile picture)
   - `project1.jpg` through `project6.jpg` (project screenshots)
   - `favicon.ico` (website favicon)

### Step 6: Customize Content

Update personal information in HTML files:
1. `views/index.html` - Update name, title, social links
2. `views/about.html` - Update biography, education, experience
3. `views/skills.html` - Update skills and proficiency levels
4. `views/projects.html` - Add your actual projects
5. `views/contact.html` - Update contact information

---

## Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected Successfully
📊 Database: portfolioDB
```

### Production Mode

```bash
npm start
```

### Access the Website

Open your browser and visit:
- Home: http://localhost:5000/
- About: http://localhost:5000/about
- Skills: http://localhost:5000/skills
- Projects: http://localhost:5000/projects
- Contact: http://localhost:5000/contact

---

## Troubleshooting

### MongoDB Connection Errors

**Error**: `MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution**:
```bash
# Windows - Start MongoDB service
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Verify MongoDB is Running**:
```bash
# Windows
sc query MongoDB

# macOS/Linux
brew services list  # macOS
sudo systemctl status mongod  # Linux
```

### Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution 1** - Stop the process using the port:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

**Solution 2** - Change the port in `.env`:
```env
PORT=3000
```

### Module Not Found Errors

**Error**: `Cannot find module 'express'`

**Solution**:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### Permission Errors (Linux/macOS)

**Error**: `EACCES: permission denied`

**Solution**:
```bash
# Fix npm permissions
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config
```

### MongoDB Compass Cannot Connect

**Solutions**:
1. Check MongoDB service is running
2. Verify connection string: `mongodb://127.0.0.1:27017`
3. Check firewall settings
4. Try connecting without authentication first

### Node.js Version Issues

**Solution**: Use Node Version Manager (nvm)

**Windows** - Install nvm-windows:
- Download from [nvm-windows releases](https://github.com/coreybutler/nvm-windows/releases)
- Install and run: `nvm install 18.17.0` then `nvm use 18.17.0`

**macOS/Linux**:
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install Node.js
nvm install 18.17.0
nvm use 18.17.0
```

---

## Next Steps

1. ✅ Verify all pages load correctly
2. ✅ Test the contact form submission
3. ✅ Check MongoDB Compass for submitted data
4. ✅ Customize content and images
5. ✅ Test on different devices/browsers
6. ✅ Run Lighthouse audit in Chrome DevTools
7. ✅ Deploy to production

---

## Additional Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Mongoose Documentation](https://mongoosejs.com/docs/guide.html)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## Getting Help

If you encounter issues not covered here:

1. Check the main [README.md](README.md)
2. Search [Stack Overflow](https://stackoverflow.com/)
3. Visit [MongoDB Community Forums](https://www.mongodb.com/community/forums/)
4. Open an issue on GitHub

---

**Happy Coding! 🚀**
