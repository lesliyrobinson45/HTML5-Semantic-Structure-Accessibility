# 🚀 Deployment Guide

This guide covers deploying your portfolio website to production with MongoDB Atlas.

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All content is customized
- ✅ All images are added and optimized
- ✅ Contact form works locally
- ✅ Lighthouse scores are satisfactory
- ✅ Site tested on multiple devices
- ✅ MongoDB Atlas account created

---

## 🗄️ Step 1: Set Up MongoDB Atlas

### Create Free Account

1. **Go to MongoDB Atlas**
   - Visit: [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Click "Try Free"
   - Sign up with email or Google

2. **Create Cluster**
   - Choose "Shared" (Free tier)
   - Select cloud provider (AWS recommended)
   - Choose region (closest to your users)
   - Cluster name: `portfolio-cluster`
   - Click "Create Cluster"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `portfolioAdmin`
   - Password: Generate secure password (save it!)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Addresses**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (0.0.0.0/0)
   - Or add your server's IP address
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy connection string:
   ```
   mongodb+srv://portfolioAdmin:<password>@portfolio-cluster.xxxxx.mongodb.net/portfolioDB?retryWrites=true&w=majority
   ```
   - Replace `<password>` with your actual password
   - Replace `portfolioDB` with your database name

---

## 🌐 Step 2: Choose Hosting Provider

### Option A: Heroku (Recommended for Beginners)

#### Prerequisites
- Git installed
- Heroku account
- Heroku CLI installed

#### Installation
```bash
# Download Heroku CLI
# Visit: https://devcenter.heroku.com/articles/heroku-cli

# Verify installation
heroku --version
```

#### Deployment Steps

1. **Login to Heroku**
```bash
heroku login
```

2. **Initialize Git (if not already)**
```bash
git init
git add .
git commit -m "Initial commit"
```

3. **Create Heroku App**
```bash
# Create app
heroku create your-portfolio-name

# Or let Heroku generate name
heroku create
```

4. **Set Environment Variables**
```bash
# Set MongoDB connection string
heroku config:set MONGO_URI="mongodb+srv://portfolioAdmin:password@cluster.mongodb.net/portfolioDB"

# Set environment
heroku config:set NODE_ENV=production

# Set port (Heroku assigns this automatically)
# No need to set PORT manually
```

5. **Create Procfile**
```bash
# Create Procfile in root directory
echo "web: node server.js" > Procfile
```

6. **Deploy**
```bash
# Push to Heroku
git push heroku main

# Or if your branch is 'master'
git push heroku master
```

7. **Open Your Site**
```bash
heroku open
```

8. **View Logs**
```bash
heroku logs --tail
```

#### Update .gitignore for Heroku
Ensure `.gitignore` includes:
```
node_modules/
.env
.DS_Store
*.log
```

---

### Option B: Vercel (Fast & Easy)

#### Prerequisites
- Vercel account
- Git repository (GitHub, GitLab, or Bitbucket)

#### Deployment Steps

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

Follow prompts:
- Set up and deploy: Yes
- Which scope: Your account
- Link to existing project: No
- Project name: your-portfolio
- Directory: ./
- Override settings: No

4. **Set Environment Variables**
```bash
# Via CLI
vercel env add MONGO_URI
# Paste your MongoDB Atlas connection string

# Or via dashboard
# Go to project settings → Environment Variables
```

5. **Production Deployment**
```bash
vercel --prod
```

#### Auto Deploy on Git Push
1. Connect GitHub repository to Vercel
2. Every push to main branch auto-deploys

---

### Option C: Netlify

#### Prerequisites
- Netlify account
- Git repository

#### Deployment Steps

1. **Option 1: Drag & Drop**
   - Build your project: `npm run build` (if applicable)
   - Drag `public` and `views` folders to Netlify
   - Note: Backend needs serverless functions

2. **Option 2: Git Integration**
   - Push code to GitHub
   - Go to Netlify dashboard
   - Click "New site from Git"
   - Connect GitHub repository
   - Configure build settings:
     - Build command: `npm install`
     - Publish directory: `public`
   - Add environment variables in site settings

3. **Set Environment Variables**
   - Go to Site settings → Build & deploy → Environment
   - Add:
     - `MONGO_URI`: Your Atlas connection string
     - `NODE_ENV`: production

---

### Option D: DigitalOcean (VPS)

#### Prerequisites
- DigitalOcean account
- SSH access knowledge
- Domain name (optional)

#### Deployment Steps

1. **Create Droplet**
   - Choose Ubuntu 20.04 LTS
   - Select plan ($5/month minimum)
   - Choose datacenter region
   - Add SSH key
   - Create droplet

2. **Connect via SSH**
```bash
ssh root@your_server_ip
```

3. **Install Node.js**
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Verify
node --version
npm --version
```

4. **Install Git**
```bash
apt install git -y
```

5. **Clone Your Repository**
```bash
cd /var/www
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

6. **Install Dependencies**
```bash
npm install
```

7. **Set Environment Variables**
```bash
nano .env
```
Add:
```env
MONGO_URI=your_atlas_connection_string
PORT=5000
NODE_ENV=production
```
Save: `Ctrl + X`, `Y`, `Enter`

8. **Install PM2 (Process Manager)**
```bash
npm install -g pm2
```

9. **Start Application**
```bash
pm2 start server.js --name portfolio
pm2 startup
pm2 save
```

10. **Install Nginx (Reverse Proxy)**
```bash
apt install nginx -y
```

11. **Configure Nginx**
```bash
nano /etc/nginx/sites-available/portfolio
```
Add:
```nginx
server {
    listen 80;
    server_name your_domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Save and exit.

12. **Enable Site**
```bash
ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

13. **Install SSL Certificate**
```bash
apt install certbot python3-certbot-nginx -y
certbot --nginx -d your_domain.com
```

---

## 🔒 Step 3: Security Checklist

Before going live:

### Environment Variables
- ✅ Never commit `.env` to Git
- ✅ Use environment variables on hosting platform
- ✅ Generate strong passwords

### MongoDB Atlas
- ✅ Use strong password
- ✅ Restrict IP addresses (if possible)
- ✅ Enable authentication
- ✅ Regularly backup data

### Application Security
- ✅ Helmet.js is configured
- ✅ Rate limiting is active
- ✅ Input validation is working
- ✅ CORS is properly configured
- ✅ HTTPS is enabled

### Update server.js for Production
```javascript
// Update CORS for production
app.use(
  cors({
    origin: process.env.NODE_ENV === "production" 
      ? "https://your-domain.com" 
      : "*"
  })
);
```

---

## 📊 Step 4: Post-Deployment Testing

### Verify Deployment

1. **Visit Your Site**
   - Check all pages load
   - Test navigation
   - Verify images display

2. **Test Contact Form**
   - Submit a test message
   - Check MongoDB Atlas to verify data

3. **Check MongoDB Atlas**
   - Go to "Database" → "Collections"
   - Verify `portfolioDB` database exists
   - Check `contacts` collection for test submission

4. **Run Lighthouse Audit**
   - Open Chrome DevTools (F12)
   - Go to Lighthouse tab
   - Run audit on live site
   - Verify scores meet targets

5. **Test on Different Devices**
   - Desktop
   - Tablet
   - Mobile
   - Different browsers

### Monitor Application

**Heroku:**
```bash
heroku logs --tail
```

**Vercel:**
- View logs in dashboard

**DigitalOcean:**
```bash
pm2 logs portfolio
pm2 monit
```

---

## 🌍 Step 5: Domain Configuration

### Purchase Domain
- Namecheap
- GoDaddy
- Google Domains
- Cloudflare

### Configure DNS

#### For Heroku
1. Go to Heroku dashboard → Settings
2. Add custom domain
3. Copy DNS Target
4. In domain registrar, add CNAME record:
   - Type: CNAME
   - Name: www
   - Value: [Heroku DNS target]

#### For Vercel
1. Go to project settings → Domains
2. Add your domain
3. Follow DNS configuration instructions
4. Add CNAME or A record as specified

#### For DigitalOcean
1. Add domain to DigitalOcean
2. In domain registrar, update nameservers to:
   - ns1.digitalocean.com
   - ns2.digitalocean.com
   - ns3.digitalocean.com
3. In DigitalOcean, add A record:
   - Type: A
   - Hostname: @
   - Value: [Your droplet IP]

---

## 🔄 Step 6: Continuous Deployment

### GitHub Actions (for any host)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to production
      run: |
        # Add deployment commands here
```

### Automatic Deploys

**Heroku:**
- Connect GitHub repository
- Enable automatic deploys from main branch

**Vercel:**
- Automatically deploys on Git push

**Netlify:**
- Automatically deploys on Git push

---

## 📈 Step 7: Analytics & Monitoring

### Google Analytics
1. Get tracking ID from [analytics.google.com](https://analytics.google.com)
2. Add to all HTML pages before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Uptime Monitoring
- [UptimeRobot](https://uptimerobot.com/) (Free)
- [Pingdom](https://www.pingdom.com/)
- [StatusCake](https://www.statuscake.com/)

---

## 🐛 Troubleshooting

### MongoDB Connection Fails
- Check connection string
- Verify password is correct
- Check IP whitelist in Atlas
- Ensure user has proper permissions

### Application Won't Start
- Check environment variables
- Review application logs
- Verify Node.js version
- Check for missing dependencies

### 502 Bad Gateway (Nginx)
- Check application is running: `pm2 status`
- Verify port configuration
- Check Nginx configuration: `nginx -t`

### SSL Certificate Issues
- Renew certificate: `certbot renew`
- Check Nginx configuration
- Verify domain DNS settings

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP addresses whitelisted
- [ ] Connection string obtained
- [ ] Hosting provider chosen
- [ ] Environment variables set
- [ ] Application deployed
- [ ] Custom domain configured (optional)
- [ ] SSL certificate installed
- [ ] Contact form tested
- [ ] Lighthouse audit passed
- [ ] Analytics installed (optional)
- [ ] Monitoring set up (optional)

---

## 🎉 Congratulations!

Your portfolio website is now live and accessible to the world!

### Next Steps
1. Share your portfolio URL
2. Add to resume and LinkedIn
3. Monitor analytics
4. Regular updates with new projects
5. Keep content fresh

---

## 📞 Support Resources

- **Heroku Docs**: [devcenter.heroku.com](https://devcenter.heroku.com/)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **MongoDB Atlas Docs**: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com/)
- **DigitalOcean Docs**: [docs.digitalocean.com](https://docs.digitalocean.com/)

---

**Your portfolio is live! Share it with the world!** 🚀
