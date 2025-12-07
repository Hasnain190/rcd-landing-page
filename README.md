# RCD-RYK Landing Page

A modern, clean landing page for the RCD-RYK rider connection app.

## Features

- **Modern Design**: Clean gray and white color scheme
- **Smooth Animations**: Phone slides up from below, cards fade in on scroll
- **Fully Responsive**: Works on all devices (desktop, tablet, mobile)
- **Easy to Customize**: All colors and settings in CSS variables
- **Vanilla JavaScript**: No frameworks or dependencies

## Files Structure

```
rcd-landing-page/
├── index.html          # Main HTML file
├── styles.css          # All styles and animations
├── script.js           # JavaScript for animations
└── README.md           # This file
```

## Customization Guide

### 1. Changing Colors

Edit CSS variables in `styles.css` (lines 5-15):

```css
:root {
    --color-primary: #2d2d2d;      /* Main dark color */
    --color-secondary: #4a4a4a;    /* Secondary dark */
    --color-text: #333333;         /* Text color */
    --color-bg: #ffffff;           /* Background white */
    /* ... more colors */
}
```

### 2. Adding App Screenshots

**Step 1**: Place your screenshot images in the same folder as your HTML file.

**Step 2**: In `index.html`, find the screenshots section (around line 134) and replace the placeholder divs:

```html
<!-- Replace this: -->
<div class="screenshot-item">
    <div class="screenshot-placeholder">
        <!-- ... -->
    </div>
</div>

<!-- With this: -->
<div class="screenshot-item">
    <img src="screenshot1.png" alt="RCD-RYK App Screenshot 1">
</div>
```

**Step 3**: Repeat for all screenshots you want to add.

### 3. Updating Play Store Link

Find all instances of `https://play.google.com/store` in `index.html` and replace with your actual Play Store URL.

### 4. Changing Stats

In `index.html`, find the stats section (around line 30-45) and update the numbers:

```html
<div class="stat-number">1000+</div>
<div class="stat-label">Installs</div>
```

### 5. Adding/Removing Features

To add a new feature card, copy this block in the features section:

```html
<div class="feature-card">
    <div class="feature-icon">
        <!-- Add your SVG icon here -->
    </div>
    <h3>Feature Title</h3>
    <p>Feature description goes here.</p>
</div>
```

### 6. Modifying Animations

All animation settings are in `script.js`:

- **Change animation threshold**: Edit the `threshold` parameter in `observeElements()` calls
- **Change animation speed**: Edit animation duration in `styles.css` keyframes
- **Disable animations**: Comment out the `observeElements()` calls in `script.js`

## Sections Overview

1. **Navigation Bar**: Fixed navbar with logo and download button
2. **Hero Section**: Main headline, stats, CTA button, and phone mockup
3. **How It Works**: 3-step process explanation
4. **Features**: 4 key features of the app
5. **Screenshots**: App screenshot gallery (placeholder for your images)
6. **CTA Section**: Final call-to-action
7. **Footer**: App info and stats

## Adding More Sections

To add a new section between existing ones:

```html
<section class="your-section-name">
    <div class="container">
        <h2 class="section-title">Your Section Title</h2>
        <!-- Your content here -->
    </div>
</section>
```

Then add styles in `styles.css`:

```css
.your-section-name {
    padding: var(--spacing-xl) 0;
    background-color: var(--color-bg);
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Tips for Best Results

1. **Images**: Use PNG or WebP format for screenshots (optimize for web)
2. **Logo**: Add a favicon by placing `favicon.ico` in the root folder
3. **SEO**: Update the meta description in `index.html` head section
4. **Performance**: Compress images before uploading

## Need Help?

The code is well-commented. Look for:
- `<!-- HTML Comments -->` in index.html
- `/* CSS Comments */` in styles.css
- `// JavaScript Comments` in script.js

Each section is clearly marked with descriptive comments for easy navigation and modification.
