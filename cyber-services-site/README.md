# Cyber & Computer Services Website

A modern, responsive website for a cyber and computer services business. Built with pure HTML, CSS, and JavaScript for easy deployment on GitHub Pages.

![Website Preview](images/preview.png)

## Features

- **5 Complete Pages:**
  - Home Page with hero section and services overview
  - Services Page with detailed service cards
  - Online Order Page with form and file upload
  - Pricing Page with complete price list
  - Contact Page with contact info and form

- **Modern Design:**
  - Tech-themed color scheme (blue, black, white)
  - Clean cyber café style
  - Bold typography
  - Smooth hover animations
  - Responsive mobile layout

- **Interactive Features:**
  - Floating WhatsApp button
  - File upload support
  - Form validation
  - Scroll animations
  - Mobile-friendly navigation

- **SEO Optimized:**
  - Meta tags for all pages
  - Semantic HTML structure
  - Fast loading times

## Project Structure

```
cyber-services-site/
├── index.html          # Home page
├── services.html       # Services page
├── order.html          # Online order page
├── pricing.html        # Pricing page
├── contact.html        # Contact page
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   └── script.js       # Main JavaScript file
├── images/             # Image assets folder
└── README.md           # This file
```

## Tech Stack

- HTML5
- CSS3 (with CSS variables for theming)
- JavaScript (vanilla, no frameworks)
- FontAwesome icons
- Formspree/EmailJS for form handling

## Quick Start

1. **Download or clone this repository**

2. **Open the website locally:**
   Simply open `index.html` in your web browser to view the site locally.

3. **Customize the content:**
   - Edit the HTML files to update text, phone numbers, and email addresses
   - Update the CSS variables in `css/style.css` to change colors
   - Modify prices in `pricing.html` and service dropdown in `order.html`

## Deployment to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in to your account
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository (e.g., `cyber-services-website`)
4. Make it Public
5. Click "Create repository"

### Step 2: Upload Your Files

#### Option A: Using Git Command Line

```bash
# Navigate to your project folder
cd cyber-services-site

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit"

# Add remote repository (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/cyber-services-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Option B: Using GitHub Web Interface

1. On your repository page, click "uploading an existing file"
2. Drag and drop all your website files
3. Click "Commit changes"

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" (tab at the top)
3. Scroll down to the "Pages" section in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Under "Branch", select "main" and "/ (root)"
6. Click "Save"
7. Wait a few minutes for the site to deploy
8. Your website will be available at: `https://YOUR_USERNAME.github.io/cyber-services-website/`

## Setting Up Form Handling

### Option 1: Formspree (Recommended - Easiest)

1. Go to [Formspree](https://formspree.io) and create a free account
2. Create a new form
3. Copy your form endpoint URL (looks like: `https://formspree.io/f/YOUR_FORM_ID`)
4. Update the form action in:
   - `order.html` (line ~35): Replace `YOUR_FORMSPREE_ID` with your actual form ID
   - `contact.html` (line ~147): Replace `YOUR_FORMSPREE_CONTACT_ID` with your form ID

**Example:**
```html
<form action="https://formspree.io/f/xnqkvpzy" method="POST">
```

### Option 2: EmailJS

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Public Key, Service ID, and Template ID
5. Uncomment the EmailJS code in `js/script.js` and fill in your credentials
6. Add the EmailJS SDK to your HTML:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```

### Option 3: Netlify Forms

If deploying to Netlify instead of GitHub Pages:

1. Add `netlify` attribute to your forms:
   ```html
   <form name="order" netlify>
   ```
2. Deploy to Netlify
3. Form submissions will appear in your Netlify dashboard

## Customization Guide

### Update Contact Information

Search and replace these placeholders across all files:

| Placeholder | Description | Files to Update |
|-------------|-------------|-----------------|
| `0798397024` | Phone number | All HTML files |
| `ngaristephenn@gmail.com` | Email address | All HTML files |
| `Nairobi, Kenya` | Location | contact.html, footer sections |
| `YOUR_USERNAME` | GitHub username | README.md |

### Update Pricing

Edit `pricing.html` to update service prices:

```html
<li class="price-item">
    <span class="price-service">
        <i class="fas fa-print"></i>
        Black & White Printing
    </span>
    <span class="price-value">KSh YOUR_PRICE/page</span>
</li>
```

### Update Services

1. Edit `services.html` to modify service descriptions
2. Update the dropdown in `order.html` (around line 70) to match your services

### Change Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #0066ff;    /* Main brand color */
    --secondary-color: #00d4ff;  /* Accent color */
    --accent-color: #00ff88;     /* Success/price color */
    /* ... more variables */
}
```

### Add Google Maps

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Uncomment the Google Maps script in `contact.html`
3. Replace `YOUR_API_KEY` with your actual API key
4. Update the coordinates in `js/script.js` in the `initMap()` function

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Opera 67+

## Performance

- No external dependencies (except FontAwesome and Google Fonts)
- Optimized CSS with variables
- Lazy loading ready for images
- Minified assets ready for production

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues:
- Email: ngaristephenn@gmail.com
- WhatsApp: 0798397024

---

**Built with ❤️ for Cyber & Computer Services**
