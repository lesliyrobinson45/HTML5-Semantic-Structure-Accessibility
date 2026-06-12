# 📂 How to Add Your Projects

This guide shows you exactly how to add your own projects to the portfolio website.

---

## 📍 Where to Add Projects

### 1. **Home Page** - Featured Projects Section
**File:** `views/index.html`  
**Location:** Around line 127  
**Purpose:** Show 2-3 of your best projects

### 2. **Projects Page** - Full Portfolio
**File:** `views/projects.html`  
**Location:** Around line 67  
**Purpose:** Showcase all your projects with detailed information

---

## 🎯 Quick Steps

### Step 1: Add Your Project Image
1. Save your project screenshot to `public/images/`
2. Recommended filename: `project-yourprojectname.jpg`
3. Recommended size: 800x400px (2:1 ratio)
4. Compress image using [TinyPNG](https://tinypng.com/)

### Step 2: Copy the Template

**For Projects Page (Detailed):**

```html
<article class="card">
  <img 
    src="/images/your-project.jpg" 
    alt="Screenshot showing [describe what's visible in the image]" 
    class="card-image"
    loading="lazy"
    width="400"
    height="200"
  >
  <h2>Your Project Name</h2>
  <p>
    Brief description (2-3 sentences). What does it do? What problem does it solve?
  </p>
  <p><strong>Technologies:</strong> HTML, CSS, JavaScript, React, Node.js, etc.</p>
  <p><strong>Features:</strong></p>
  <ul>
    <li>Feature 1 - What it does</li>
    <li>Feature 2 - What it does</li>
    <li>Feature 3 - What it does</li>
    <li>Feature 4 - What it does</li>
  </ul>
  <div class="card-links">
    <a href="https://github.com/yourusername/your-repo" class="btn" target="_blank" rel="noopener noreferrer" aria-label="View project code on GitHub">
      View Code
    </a>
    <a href="https://your-live-demo.com" class="btn btn-secondary" target="_blank" rel="noopener noreferrer" aria-label="View project live demo">
      Live Demo
    </a>
  </div>
</article>
```

**For Home Page (Simple):**

```html
<article class="card">
  <img 
    src="/images/your-project.jpg" 
    alt="Screenshot of Your Project" 
    class="card-image"
    loading="lazy"
    width="400"
    height="200"
  >
  <h3>Your Project Name</h3>
  <p>One sentence description of what this project does.</p>
  <div class="card-links">
    <a href="https://github.com/yourusername/your-repo" class="btn" target="_blank" rel="noopener noreferrer">
      View Code
    </a>
    <a href="https://your-demo.com" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">
      Live Demo
    </a>
  </div>
</article>
```

### Step 3: Fill in Your Information

Replace:
- `your-project.jpg` → Your actual image filename
- `Your Project Name` → The name of your project
- `Brief description` → Your project description
- `HTML, CSS, JavaScript...` → Technologies you used
- `Feature 1, Feature 2...` → Key features of your project
- `https://github.com/yourusername/your-repo` → Your GitHub link
- `https://your-demo.com` → Your live demo link

### Step 4: Paste into HTML Files

**In `views/projects.html`:**
1. Find the comment: `<!-- ADD YOUR PROJECTS HERE -->`
2. Paste your project HTML below it
3. Repeat for each project

**In `views/index.html`:**
1. Find the comment: `<!-- ADD YOUR FEATURED PROJECTS HERE -->`
2. Paste 2-3 of your best projects
3. Save the file

---

## 📝 Real Example

Here's a complete example of a real project:

```html
<article class="card">
  <img 
    src="/images/project-portfolio.jpg" 
    alt="Screenshot of personal portfolio website showing responsive design" 
    class="card-image"
    loading="lazy"
    width="400"
    height="200"
  >
  <h2>Personal Portfolio Website</h2>
  <p>
    A fully accessible, SEO-optimized portfolio website built with semantic HTML5, 
    CSS3, and vanilla JavaScript. Integrated with MongoDB for contact form submissions 
    and deployed on Heroku with 100/100 Lighthouse scores.
  </p>
  <p><strong>Technologies:</strong> HTML5, CSS3, JavaScript, Node.js, Express, MongoDB, Mongoose</p>
  <p><strong>Features:</strong></p>
  <ul>
    <li>WCAG 2.2 Level AA accessibility compliance</li>
    <li>Responsive design for mobile, tablet, and desktop</li>
    <li>Contact form with backend validation</li>
    <li>MongoDB integration for data storage</li>
    <li>SEO optimized with structured data</li>
  </ul>
  <div class="card-links">
    <a href="https://github.com/johndoe/portfolio-website" class="btn" target="_blank" rel="noopener noreferrer" aria-label="View portfolio website code on GitHub">
      View Code
    </a>
    <a href="https://johndoe-portfolio.herokuapp.com" class="btn btn-secondary" target="_blank" rel="noopener noreferrer" aria-label="View portfolio website live demo">
      Live Demo
    </a>
  </div>
</article>
```

---

## 🎨 Customization Tips

### Project Images
- **Size:** 800x400px (width x height)
- **Format:** JPG or PNG
- **Quality:** High quality but compressed
- **Content:** Show your project's main interface or features
- **Alt Text:** Describe what's visible in the image

### Descriptions
- **Length:** 2-3 sentences for detailed, 1 sentence for featured
- **Content:** What, Why, How
  - What does it do?
  - Why did you build it?
  - How does it solve a problem?

### Technologies
- List the main technologies (don't list everything)
- Order: Frontend → Backend → Database → Tools
- Example: "React, Node.js, MongoDB, AWS"

### Features
- List 3-5 key features
- Be specific about what each feature does
- Start with action verbs (e.g., "Allows users to...", "Provides...", "Enables...")

### Links
- **GitHub:** Link to your repository
- **Live Demo:** Link to deployed version (Heroku, Vercel, Netlify, etc.)
- **No Live Demo?** Remove the "Live Demo" button or link to a video demo

---

## ❌ Don't Have a Live Demo?

**Option 1: Remove the button**
```html
<div class="card-links">
  <a href="https://github.com/yourusername/project" class="btn">
    View Code
  </a>
  <!-- Live Demo button removed -->
</div>
```

**Option 2: Link to a video/screenshots**
```html
<div class="card-links">
  <a href="https://github.com/yourusername/project" class="btn">
    View Code
  </a>
  <a href="https://youtu.be/your-demo-video" class="btn btn-secondary">
    Watch Demo
  </a>
</div>
```

**Option 3: Link to README with screenshots**
```html
<div class="card-links">
  <a href="https://github.com/yourusername/project" class="btn">
    View Code
  </a>
  <a href="https://github.com/yourusername/project#readme" class="btn btn-secondary">
    View Details
  </a>
</div>
```

---

## ✅ Checklist

Before adding your project, make sure you have:

- [ ] Project screenshot saved in `public/images/`
- [ ] Image optimized (compressed, correct size)
- [ ] Project name decided
- [ ] Description written (clear and concise)
- [ ] Technologies list prepared
- [ ] Features list prepared (3-5 items)
- [ ] GitHub repository link
- [ ] Live demo link (or alternative)
- [ ] Alt text for image (describes what's visible)

---

## 🔄 After Adding Projects

1. **Save all files**
2. **Refresh your browser** (Ctrl+Shift+R / Cmd+Shift+R)
3. **Check that:**
   - Images load correctly
   - Links work
   - Text is readable
   - Layout looks good on mobile
4. **Test accessibility:**
   - Can you navigate with Tab key?
   - Do images have alt text?
   - Do links have descriptive text?

---

## 💡 Pro Tips

### How Many Projects?
- **Home Page:** 2-3 best projects
- **Projects Page:** All projects (3-10 recommended)

### Project Order
Put your best/most recent projects first:
1. Most impressive project
2. Most recent project
3. Most relevant to job you want
4. Other projects

### What If I Don't Have Many Projects?
- Include school projects
- Include personal projects
- Include contributions to open source
- Include coding challenges/exercises
- Quality > Quantity (2-3 great projects is better than 10 mediocre ones)

### Update Regularly
- Add new projects as you complete them
- Update project descriptions
- Update technologies as you learn new ones
- Remove old/outdated projects

---

## 🆘 Need Help?

**Common Issues:**

**Image not showing?**
- Check file path: `/images/your-file.jpg` (starts with /)
- Check filename matches exactly (case-sensitive)
- Check file is in `public/images/` folder

**Layout broken?**
- Make sure you closed all HTML tags
- Check you're inside `<div class="card-grid">`
- Validate HTML: [validator.w3.org](https://validator.w3.org/)

**Link not working?**
- Check URL starts with `https://`
- Test link in browser first
- Check for typos

---

## 📚 Additional Resources

- [How to Write Good Alt Text](https://moz.com/learn/seo/alt-text)
- [How to Compress Images](https://tinypng.com/)
- [Free Image Hosting for Projects](https://imgur.com/)
- [How to Write Project Descriptions](https://www.freecodecamp.org/news/how-to-write-a-good-readme-file/)

---

**Ready to add your projects? You got this!** 🚀

Need more help? Check the main [README.md](README.md) or [GETTING_STARTED.md](GETTING_STARTED.md)
