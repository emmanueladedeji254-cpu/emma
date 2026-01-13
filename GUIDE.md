# 🎨 Simple Portfolio Customization Guide

Your portfolio code is now beginner-friendly! Here's what you need to do to make it your own.

---

## 📝 QUICK EDITS

### 1. **Change Your Name** (Most Important!)
- **File**: `index.html`
- **Line**: Around line 27
- Find: `<h1 class="hero-title">Hi, I'm <span class="gradient-text">Your Name</span></h1>`
- Change: Replace "Your Name" with your actual name

### 2. **Update Your Title/Job**
- **File**: `index.html`
- **Line**: Around line 28
- Find: `<p class="hero-subtitle">Full Stack Developer | Designer | Creator</p>`
- Change: Replace with your job title (e.g., "Web Developer | Artist | Musician")

### 3. **Update Contact Info**
- **File**: `index.html`
- **Lines**: Around 195-205
- Change your email, LinkedIn, GitHub, and Twitter links

### 4. **Add Your Skills**
- **File**: `index.html`
- **Lines**: Around 130-140
- Look for: `<span class="skill-tag">JavaScript</span>`
- Replace each skill with yours

### 5. **Edit Your Projects**
- **File**: `index.html`
- **Lines**: Around 164-220 (6 projects)
- Each project has:
  - **Title**: The project name
  - **Description**: What it does
  - **Tags**: Technologies used
  - **Link**: URL to the project

---

## 🎨 CHANGE COLORS

The colors are at the very top of `styles.css`:

```css
:root {
    --primary-color: #667eea;      /* Main color (currently purple) */
    --secondary-color: #764ba2;    /* Secondary color */
    --accent-color: #f5576c;       /* Accent color */
}
```

### Popular Color Combinations:
- **Blue/Purple**: `#667eea` / `#764ba2` (current)
- **Pink/Red**: `#f093fb` / `#f5576c`
- **Cyan/Green**: `#4facfe` / `#00f2fe`
- **Orange/Yellow**: `#fa709a` / `#fee140`

Just replace the hex codes!

---

## 🚀 HOW TO VIEW YOUR PORTFOLIO

1. Open the folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server" (if you have Live Server extension)
4. Or just double-click `index.html` to open in your browser

---

## 📱 WHAT EACH FILE DOES

### `index.html` - The Structure
- All the content (text, links, forms)
- Looks like regular text with special tags
- **Easy to edit!** Just change text inside the tags

### `styles.css` - The Styling
- Colors, fonts, sizes, animations
- Makes everything look pretty
- Don't worry about understanding all of it

### `script.js` - The Interactivity
- Makes the menu work on mobile
- Makes the form work
- Makes smooth scrolling happen
- **I simplified this for you!** Easy to understand now

---

## ✏️ SIMPLE THINGS YOU CAN CHANGE

### Add or Remove Skills
Just add/remove these lines in the skills section:
```html
<span class="skill-tag">Your Skill Here</span>
```

### Add More Projects
Copy this whole block and change the details:
```html
<div class="project-card">
    <div class="project-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
    <div class="project-content">
        <h3>Project Title</h3>
        <p>Description here</p>
        <div class="project-tags">
            <span>Technology</span>
        </div>
        <a href="your-url.com" class="project-link">View Project →</a>
    </div>
</div>
```

### Change Project Colors
The gradient colors are in the style attribute:
```html
style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"
```

Change those hex codes to new colors!

---

## 🤔 COMMON QUESTIONS

**Q: How do I make the contact form actually send emails?**
A: You need a service like Formspree (formspree.io) or EmailJS. For now, the form shows a message.

**Q: Can I add more sections?**
A: Yes! Copy an existing section and modify it. Just make sure to add a link in the navigation.

**Q: How do I add images/photos?**
A: Create a folder called `images`, put your image there, then:
```html
<img src="images/my-photo.jpg" alt="My photo">
```

**Q: How do I deploy/share my portfolio?**
A: Upload all files to GitHub, Netlify, or Vercel for free hosting!

---

## 💡 TIPS

- The code has lots of comments (lines starting with `//` or `<!--`)
- These comments explain what everything does
- Don't be afraid to experiment and change things!
- Use keyboard shortcut `Ctrl+F` to find things quickly

---

## 🎓 LEARNING

All the code is simple HTML, CSS, and JavaScript. You can:
- Learn from the comments
- Change values and see what happens
- Copy patterns to add similar things

Good luck! 🚀
