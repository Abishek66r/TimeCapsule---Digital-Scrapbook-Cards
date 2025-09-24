<<<<<<< HEAD
# time-capsule-project
A personal, interactive digital scrapbook. Users upload photos and journal entries, which are then organized chronologically. This project showcases skills in user authentication, secure file uploads, database management, and dynamic data display, perfect for building a content-rich application.
=======
# TimeCapsule - Digital Scrapbook Card Generator

A beautiful, privacy-focused web application that allows users to create personalized digital scrapbook cards with their photos and memories.

## 🌟 Features

### Public Gallery
- Browse a curated collection of beautiful example scrapbook cards
- Get inspired by pre-made designs and layouts
- Responsive grid layout with smooth animations
- View detailed card information in an elegant modal

### Private Card Generator
- **No login required** - completely private and anonymous
- Upload your photos with drag-and-drop interface
- Add personal details: title, date, description, and tags
- **Live preview** - see your card update in real-time as you type
- Download your creation as high-quality PNG or PDF

### Design & Experience
- **Clean, warm aesthetic** with soft pastel colors
- **Smooth animations** and transitions using Framer Motion
- **Fully responsive** - works perfectly on mobile and desktop
- **Dark mode support** with easy toggle
- **Accessible design** with proper contrast and navigation

### Privacy First
- **Zero data storage** - all processing happens in your browser
- **No servers** - your photos and memories never leave your device
- **No tracking** - we don't collect any personal information
- **Temporary session** - cards exist only during your browser session

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
npm run preview
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern, efficient UI development
- **Vite** - Fast build tool and development server
- **React Bootstrap** - Responsive UI components
- **Framer Motion** - Smooth animations and transitions
- **React Dropzone** - Elegant file upload interface

### Export Functionality
- **html2canvas** - Convert DOM elements to images
- **jsPDF** - Generate PDF files from your cards

### Styling
- **Bootstrap 5** - Responsive grid and components
- **Custom CSS** - Pastel color scheme and unique styling
- **CSS Variables** - Easy theming and dark mode support

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with large preview
- **Tablet**: Optimized layout for touch interaction
- **Mobile**: Streamlined interface with vertical stacking

## 🎨 Design System

### Color Palette
- Primary Pastel: `#f8c4d4` (Soft Pink)
- Secondary Pastel: `#c4e8f8` (Soft Blue)
- Accent Pastel: `#f8e8c4` (Soft Yellow)
- Text Colors: Optimized for readability in both light and dark modes

### Typography
- Clean, modern sans-serif fonts
- Proper hierarchy and spacing
- Mobile-optimized sizing

### Components
- Rounded corners (20px radius)
- Soft shadows and hover effects
- Smooth transitions (0.3s ease)
- Gradient accents

## 🔧 Customization

### Adding Sample Cards
Edit `src/components/Gallery.jsx` and modify the `sampleCards` array:

```javascript
{
  id: 7,
  title: "Your New Card",
  date: "December 25, 2023",
  description: "Your description here",
  tags: ["holiday", "family"],
  image: "https://your-image-url.jpg",
  likes: 42
}
```

### Styling Customization
- Main styles are in `src/styles/index.css`
- CSS variables are defined at the top for easy theming
- Bootstrap classes can be customized or overridden

### Color Scheme
Modify the CSS variables in `src/styles/index.css`:

```css
:root {
  --primary-pastel: #your-color;
  --secondary-pastel: #your-color;
  /* ... other variables */
}
```

## 🚀 Deployment

### Netlify (Recommended)
1. Push your code to a Git repository
2. Connect to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

### GitHub Pages
1. Build the project: `npm run build`
2. Push the `dist` folder to your `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Other Static Hosting
Any static hosting service will work since this is a client-side only application:
- Vercel
- Firebase Hosting
- AWS S3 + CloudFront
- Any CDN service

## 🔒 Privacy Features

### Client-Side Only
- All image processing happens in the browser
- No server-side code or databases
- No API calls to external services (except for sample images)

### Data Handling
- Images are processed using FileReader API
- Card generation uses html2canvas (client-side library)
- Downloads are triggered directly in the browser

### Session Management
- Cards exist only in memory during the session
- No localStorage or sessionStorage used
- No cookies or tracking

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

Made with ❤️ for preserving memories beautifully and privately.

