# Your Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features a stunning hero section, project showcase, about section, and contact form.

## Features

✨ **Modern Design**
- Dark theme with gradient accents
- Smooth animations and transitions
- Responsive design (mobile-friendly)
- Beautiful gradient backgrounds

🎯 **Sections**
- **Hero Section** - Eye-catching landing with animated background
- **About** - Personal bio with skills and stats
- **Projects** - Showcase your best work with project cards
- **Contact** - Get in touch form with social links
- **Navigation** - Smooth scrolling with active link highlighting

⚡ **Interactive Features**
- Smooth scroll navigation
- Mobile hamburger menu
- Form validation and submission
- Hover effects and animations
- Parallax scrolling effects
- Scroll-triggered animations

## Quick Start

1. **Open the portfolio**: Simply open `index.html` in your web browser
2. **Customize**: Edit the files below to add your information

## Customization Guide

### 1. Update Personal Information

**In `index.html`:**
- Replace "Your Name" with your actual name (line 22)
- Update your title/subtitle (lines 23-24)
- Change email in contact section (line 195)
- Update social media links (lines 197-203)

### 2. Customize Projects

Edit the project cards in the Projects section (lines 164-216):

```html
<div class="project-card">
    <div class="project-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
    <div class="project-content">
        <h3>Your Project Title</h3>
        <p>Your project description here</p>
        <div class="project-tags">
            <span>Technology 1</span>
            <span>Technology 2</span>
        </div>
        <a href="your-project-url.com" class="project-link">View Project →</a>
    </div>
</div>
```

### 3. Update Skills

Edit the skills section in `index.html` (lines 130-140):

```html
<span class="skill-tag">Your Skill</span>
```

### 4. Update Statistics

Change the numbers and labels in the About section (lines 142-160):

```html
<div class="stat">
    <h3>Your Number</h3>
    <p>Your Label</p>
</div>
```

### 5. Change Color Scheme

Edit colors in `styles.css` at the top:

```css
:root {
    --primary-color: #667eea;      /* Main accent color */
    --secondary-color: #764ba2;    /* Secondary color */
    --accent-color: #f5576c;       /* Highlight color */
    --dark-bg: #0f0f1e;            /* Dark background */
}
```

Popular color combinations:
- **Blue/Purple**: `#667eea` / `#764ba2`
- **Pink/Red**: `#f093fb` / `#f5576c`
- **Cyan/Green**: `#4facfe` / `#00f2fe`
- **Orange/Pink**: `#fa709a` / `#fee140`

### 6. Customize Project Card Gradients

Each project card has a gradient background. Edit them in `index.html`:

```html
<!-- Change the gradient colors -->
<div class="project-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
```

## File Structure

```
portfolio/
├── index.html      # Main HTML file (structure & content)
├── styles.css      # Styling and layouts
├── script.js       # Interactivity and animations
└── README.md       # This file
```

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers

## Deployment Options

### Deploy for Free:

1. **GitHub Pages**
   - Push to GitHub
   - Enable GitHub Pages in repository settings
   - Your site will be live at `username.github.io/portfolio`

2. **Netlify**
   - Drag and drop your folder on netlify.com
   - Instant deployment with custom domain options

3. **Vercel**
   - Import your GitHub repo on vercel.com
   - Automatic deployments on push

4. **Traditional Hosting**
   - Upload `index.html`, `styles.css`, `script.js` to your web host via FTP

## Customization Tips

- **Add more projects**: Duplicate a project card and change the content
- **Change fonts**: Update the Google Fonts import in `index.html` (line 7)
- **Add images**: Create an `images/` folder and reference in project cards
- **Add more sections**: Copy a section structure and add styling
- **Smooth animations**: Adjust animation values in `styles.css` (e.g., change `0.3s` to `0.5s`)

## Advanced Customization

### Connect Contact Form
To make the contact form actually send emails, you can use:
- **Formspree** (formspree.io)
- **Netlify Forms** (netlify.com)
- **EmailJS** (emailjs.com)
- **Your Backend** (Node.js, Python, etc.)

### Add Analytics
Add Google Analytics to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## Performance Tips

- Compress images before using them
- Minify CSS and JS for production
- Use a CDN for faster loading
- Test on mobile devices regularly

## License

Free to use and modify for your portfolio!

## Support

For questions or issues:
- Review the code comments
- Check the CSS variables at the top of `styles.css`
- Modify sections following the existing structure

---

**Happy portfolio building! 🚀**
