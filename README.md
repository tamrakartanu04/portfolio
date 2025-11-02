# Tanu Tamrakar - Portfolio Website

A modern, responsive personal portfolio website featuring a clean minimal design with a rain falling animation effect.

## Features

- 🌧️ **Rain Animation**: Beautiful rain falling animation in the background
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- 🎨 **Modern Design**: Clean, minimal layout with square tabs
- ⚡ **Fast & Lightweight**: Pure HTML, CSS, and JavaScript (no frameworks)
- 🔄 **Auto-Deployment**: CI/CD setup with GitHub Actions and Vercel

## Sections

1. **Home**: Introduction and call-to-action buttons
2. **About**: Professional background and education
3. **Skills**: Categorized skill cards in soft blue shade
4. **Projects**: Showcase of completed projects with technologies used
5. **Achievements**: Awards, certifications, and coding platform achievements
6. **Contact**: Clickable social media and contact links

## Technologies Used

- HTML5
- CSS3 (with animations)
- JavaScript (Vanilla JS)
- Font Awesome Icons

## Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

3. Navigate to `http://localhost:8000` in your browser

## Deployment

### Automatic Deployment with Vercel

This project is configured for automatic deployment using GitHub Actions and Vercel.

#### Initial Setup

1. **Push to GitHub**:
   - Create a new repository on GitHub
   - Push this code to your repository

2. **Connect to Vercel**:
   - Go to [Vercel](https://vercel.com) and sign in
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect it as a static site
   - Deploy (this will give you a URL like `yourname.vercel.app`)

3. **Get Vercel Token**:
   - Go to Vercel Dashboard → Settings → Tokens
   - Create a new token
   - Copy the token

4. **Add GitHub Secrets**:
   - Go to your GitHub repository → Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Add the secret:
     - Name: `VERCEL_TOKEN`
     - Value: (paste your Vercel token)

5. **Get Vercel Project ID and Org ID** (Optional but recommended):
   - After first deployment, you can find these in your Vercel project settings
   - Add them as GitHub secrets if needed:
     - `VERCEL_ORG_ID`
     - `VERCEL_PROJECT_ID`

#### Automated Deployment

Once set up, every push to the `main` or `master` branch will automatically:
1. Trigger GitHub Actions workflow
2. Build the project
3. Deploy to Vercel production

### Manual Deployment

You can also deploy manually:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styles and animations
├── script.js           # JavaScript for interactivity
├── vercel.json         # Vercel configuration
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Actions workflow
└── README.md           # This file
```

## Customization

### Update Content

- Edit `index.html` to change text content, sections, or structure
- Modify `styles.css` to change colors, fonts, or layout
- Update `script.js` to add new interactive features

### Change Colors

In `styles.css`, modify the CSS variables:

```css
:root {
    --primary-color: #4a90e2;
    --secondary-color: #7bb3f0;
    --skill-card-bg: #e8f4f8;
    /* ... */
}
```

### Adjust Rain Animation

Modify the rain animation in `styles.css` or the JavaScript in `script.js` that generates rain drops.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available for personal use.

## Contact

- **Email**: tamrakartanu602@gmail.com
- **LinkedIn**: [Tanu Tamrakar](https://www.linkedin.com/in/tanu-tamrakar-945a7a286/)
- **GitHub**: [@tamrakartanu04](https://github.com/tamrakartanu04)

---

Made with ❤️ by Tanu Tamrakar

