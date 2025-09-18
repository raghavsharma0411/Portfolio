# Developer Portfolio

A modern, responsive single-page portfolio website built with HTML5, CSS3, and JavaScript.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive and mobile-friendly
- 🍔 Hamburger navigation menu for mobile devices
- ⚡ Smooth scrolling between sections
- 🎯 Interactive animations and hover effects
- 📄 Downloadable resume functionality
- 📧 Contact form with validation
- ♿ Accessibility features included

## Sections

1. **Home** - Hero section with introduction and call-to-action buttons
2. **About** - Personal information and statistics
3. **Skills** - Technical skills organized by categories
4. **Projects** - Showcase of featured projects
5. **Contact** - Contact form and contact information

## Getting Started

1. Open `index.html` in your web browser
2. The portfolio will load with all sections accessible via the navigation menu
3. On mobile devices, use the hamburger menu (☰) to navigate

## Customization

### Personal Information
- Edit the text content in `index.html` to reflect your personal information
- Update the project descriptions, skills, and contact details
- Replace social media links with your actual profiles

### Styling
- Modify colors, fonts, and layout in `style.css`
- The color scheme uses CSS custom properties for easy theming
- All responsive breakpoints are defined in the CSS file

### Resume
- Replace `resume.pdf` with your actual resume
- Alternatively, open `resume.html` in a browser and print to PDF (Ctrl+P → Save as PDF)

### Projects
- Update the project cards with your actual projects
- Add project images by replacing the placeholder icons
- Include links to live demos and GitHub repositories

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure

```
portfolio/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
├── resume.html         # HTML version of resume
├── resume.pdf          # PDF resume file
└── README.md           # This file
```

## Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality and animations
- **Font Awesome** - Icons for social links and UI elements
- **Google Fonts** - Inter font family for typography

## Performance Features

- Optimized CSS with efficient selectors
- Lazy loading support for images
- Smooth scrolling with CSS scroll-behavior
- Efficient JavaScript with event delegation
- Mobile-first responsive design

## Accessibility Features

- Semantic HTML structure
- ARIA labels and attributes
- Keyboard navigation support
- Focus indicators for interactive elements
- High contrast mode support
- Skip to main content link

## Mobile Features

- Touch-friendly navigation
- Responsive images and typography
- Optimized for various screen sizes
- Fast loading on mobile networks
- Native mobile scrolling behavior

## Contact Form

The contact form includes:
- **EmailJS Integration**: Sends actual emails directly to `raghavsharma0411@gmail.com`
- Client-side validation
- Loading states during submission
- Success/error notifications
- Fallback mailto links if EmailJS fails
- Responsive design

**Email Setup**: 
1. The form is configured to use EmailJS for sending emails
2. Follow the instructions in `EMAILJS_SETUP.md` to configure your EmailJS account
3. If EmailJS is not configured, the form will provide a mailto link as fallback
4. All form submissions will be sent to `raghavsharma0411@gmail.com`

**Features**:
- ✅ Direct email delivery to your inbox
- ✅ Form data includes sender's name, email, subject, and message
- ✅ Automatic fallback to email client if service fails
- ✅ No backend required - works with static hosting

## Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings → Pages
3. Select source branch (usually `main`)
4. Your portfolio will be available at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop your project folder to Netlify
2. Your site will be deployed automatically
3. Custom domain can be configured in settings

### Vercel
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Supports custom domains and SSL

## SEO Optimization

- Include proper meta tags in the HTML head
- Add Open Graph tags for social media sharing
- Optimize images with alt text
- Use structured data markup
- Create a sitemap.xml file

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## Support

If you have any questions or need help customizing the portfolio, feel free to:
- Open an issue on GitHub
- Contact me through the portfolio contact form
- Check the documentation for common customization patterns

---

**Happy coding!** 🚀
