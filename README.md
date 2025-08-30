# 🚀 Kirana DH - Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features a minimal dark theme perfect for showcasing development skills and projects.

## ✨ Features

- **Responsive Design** - Works perfectly on all devices
- **Dark Theme** - Modern, developer-friendly aesthetic
- **Smooth Animations** - Engaging scroll animations and transitions
- **Interactive Elements** - Skill progress bars, form validation, notifications
- **Mobile-First** - Optimized for mobile devices
- **SEO Ready** - Proper meta tags and structure
- **Fast Loading** - Optimized for performance

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Inter)

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Quick Start

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Customize** the content to match your information
4. **Deploy** to your preferred hosting service

## 🎨 Customization Guide

### Personal Information

Edit the following sections in `index.html`:

#### Hero Section
```html
<span class="name">Kirana DH</span>
<p class="hero-subtitle">Full Stack Developer | CS Graduate | PESCE Mandya</p>
```

#### About Section
```html
<p>I'm a Computer Science graduate from PESCE Mandya...</p>
```

#### Contact Information
```html
<span>kirana.dh@email.com</span>
<span>linkedin.com/in/kirana-dh</span>
<span>github.com/kirana-dh</span>
```

### Skills & Technologies

Update the skills section in `index.html`:

```html
<div class="skill-item">
    <span class="skill-name">Your Skill</span>
    <div class="skill-bar">
        <div class="skill-progress" data-width="85"></div>
    </div>
</div>
```

### Projects

Replace the dummy projects with your actual projects:

```html
<div class="project-card">
    <div class="project-image">
        <!-- Add your project screenshot here -->
    </div>
    <div class="project-content">
        <h3 class="project-title">Your Project Name</h3>
        <p class="project-description">Project description...</p>
        <div class="project-tech">
            <span class="tech-tag">React</span>
            <span class="tech-tag">Node.js</span>
        </div>
        <div class="project-links">
            <a href="your-demo-link" class="project-link">
                <i class="fas fa-external-link-alt"></i>
                Live Demo
            </a>
            <a href="your-github-link" class="project-link">
                <i class="fab fa-github"></i>
                Code
            </a>
        </div>
    </div>
</div>
```

### Colors & Theme

Customize the color scheme in `styles.css`:

```css
/* Primary Colors */
--primary-color: #00d4ff;
--secondary-color: #8b5cf6;
--accent-color: #00ff88;

/* Background Colors */
--bg-primary: #0a0a0a;
--bg-secondary: #0f0f0f;
--bg-tertiary: #1a1a1a;
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment Options

### GitHub Pages
1. Create a new repository on GitHub
2. Upload your files
3. Go to Settings > Pages
4. Select source branch (usually `main`)
5. Your site will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop your project folder to [Netlify](https://netlify.com)
2. Your site will be deployed instantly
3. Get a custom domain (optional)

### Vercel
1. Connect your GitHub repository to [Vercel](https://vercel.com)
2. Automatic deployments on every push
3. Custom domain support

### Traditional Hosting
Upload files to any web hosting service via FTP or file manager.

## 🔧 Advanced Customization

### Adding New Sections

1. Add HTML structure in `index.html`
2. Add corresponding styles in `styles.css`
3. Add any JavaScript functionality in `script.js`

### Custom Animations

Add new animations in `styles.css`:

```css
@keyframes yourAnimation {
    from { /* initial state */ }
    to { /* final state */ }
}

.your-element {
    animation: yourAnimation 1s ease;
}
```

### Form Integration

Replace the form handling in `script.js` with your preferred backend:

```javascript
// Example with fetch API
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => showNotification('Message sent!', 'success'));
```

## 📊 Performance Optimization

- **Minify CSS/JS** for production
- **Optimize images** (WebP format recommended)
- **Enable GZIP compression** on server
- **Use CDN** for external resources

## 🔍 SEO Optimization

- Meta tags are already included
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images (add when you add images)

## 🐛 Troubleshooting

### Common Issues

1. **Fonts not loading**: Check internet connection for Google Fonts
2. **Icons not showing**: Verify Font Awesome CDN link
3. **Animations not working**: Check browser console for JavaScript errors
4. **Mobile menu not working**: Ensure JavaScript is enabled

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Support

If you need help customizing this portfolio, feel free to reach out!

---

**Built with ❤️ for developers by developers**

*Last updated: December 2024* 