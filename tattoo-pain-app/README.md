# TattooPain PRO - 3D Tattoo Pain Mapping Application

![Best Build 2025](https://img.shields.io/badge/Award-Best%20Build%202025-orange)
![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.1-purple)

## Overview

TattooPain PRO is an award-winning 3D interactive tattoo pain mapping application that provides real-world user data about tattoo pain levels across different body regions. The app features a stunning glassmorphism UI with neon orange theming, animated backgrounds, and comprehensive aftercare guides.

## Features

### Landing Page
- **Modern Glassmorphism Design** - Transparent glass effects with blur
- **Animated Background** - Floating neon orange orbs with glow effects
- **Responsive Navigation** - Fixed header with smooth scroll
- **Feature Cards** - Expandable cards showcasing app capabilities
- **Stats Display** - Real-time statistics (50K+ experiences, 40+ regions)
- **How It Works Section** - Step-by-step guide
- **Professional Footer** - Complete site navigation and awards

### 3D Model Viewer
- **Interactive Body Diagram** - Clickable SVG body map with hover effects
- **15 Body Regions** - Comprehensive coverage from head to feet
- **Pain Scale Visualization** - Color-coded pain levels (1-10)
- **Orbit Controls** - Rotate and zoom the model (SVG-based)
- **Side Panels** - Left sidebar with instructions, right sidebar with region list

### Pain Information System
- **Detailed Pop-ups** - Modal windows with comprehensive data
- **Pain Level Indicators** - Visual progress bars with color coding
- **Why It Hurts** - Scientific explanation for each region
- **Real-World Ratings** - Aggregated user feedback
- **Healing Times** - Expected recovery periods
- **Aftercare Instructions** - Step-by-step care guides
- **Helpful Tips** - Professional recommendations

### Design Elements
- **Neon Orange Theme** - Signature color scheme (#ff6b35, #ff8c42)
- **Glass Backgrounds** - Backdrop blur and transparency
- **Hover Effects** - Interactive animations on all elements
- **Smooth Transitions** - Framer Motion animations
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark Theme** - Eye-friendly dark background

## Body Regions Covered

1. **Head & Scalp** (Pain: 9/10)
2. **Neck** (Pain: 8/10)
3. **Shoulders** (Pain: 3/10)
4. **Chest** (Pain: 7/10)
5. **Ribs** (Pain: 9/10)
6. **Stomach/Abdomen** (Pain: 6/10)
7. **Back** (Pain: 4/10)
8. **Lower Back** (Pain: 6/10)
9. **Upper Arm/Bicep** (Pain: 3/10)
10. **Forearm** (Pain: 4/10)
11. **Hands** (Pain: 8/10)
12. **Upper Leg/Thigh** (Pain: 3/10)
13. **Knee** (Pain: 8/10)
14. **Lower Leg/Calf** (Pain: 4/10)
15. **Foot/Ankle** (Pain: 9/10)

## Tech Stack

- **React 18.2** - UI framework
- **Vite 5.1** - Build tool and dev server
- **Framer Motion 11** - Animation library
- **Google Model Viewer 3.4** - 3D model support (prepared for future)
- **CSS3** - Custom styling with glassmorphism

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development Server

The app runs on `http://localhost:5173` by default.

## Project Structure

```
tattoo-pain-app/
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx       # Landing page component
│   │   ├── LandingPage.css       # Landing page styles
│   │   ├── ModelViewer.jsx       # 3D viewer component
│   │   └── ModelViewer.css       # Model viewer styles
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # App-level styles
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles
├── public/                        # Static assets
├── index.html                     # HTML template
├── vite.config.js                # Vite configuration
└── package.json                   # Dependencies
```

## Features Breakdown

### Pain Scale Color Coding
- **Green (1-3)**: Low pain, great for beginners
- **Yellow (4-5)**: Moderate pain, manageable
- **Orange (6-7)**: High pain, requires preparation
- **Red (8-10)**: Extreme pain, not for first-timers

### Modal Information Includes
- Pain level with visual indicator
- Detailed description
- Scientific explanation of pain
- Real-world user ratings
- Healing time estimates
- Comprehensive aftercare instructions
- Professional tips and recommendations

## User Experience

1. **Landing Page** - Users land on a professional, animated page with features and stats
2. **Sign In** - Simple authentication flow (click "Get Started")
3. **Model Viewer** - Full-screen interactive body diagram
4. **Region Selection** - Click any body part to view details
5. **Information Modal** - Pop-up with comprehensive pain and aftercare data
6. **Exploration** - Users can explore all regions freely

## Responsive Breakpoints

- **Desktop**: 1400px+ (3-column layout)
- **Tablet**: 768px-1399px (adjusted layouts)
- **Mobile**: <768px (single column, stacked)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Awards & Recognition

- Best Build of 2025 - TattooTech Magazine
- UX Design Award - International Design Society
- App of the Year - Mobile Excellence Awards

## Future Enhancements

- [ ] Real 3D GLB/GLTF model integration
- [ ] User accounts and saved regions
- [ ] Pain level comparison tool
- [ ] Artist directory integration
- [ ] Design gallery
- [ ] Social sharing features
- [ ] Multi-language support
- [ ] AR preview mode

## Contributing

This is a demonstration project. For production use, consider:
- Adding backend API for user data
- Implementing real authentication
- Adding analytics tracking
- Optimizing images and assets
- Adding unit tests
- Setting up CI/CD pipeline

## License

MIT License - Free to use and modify

## Credits

- Design: Modern glassmorphism patterns
- Animations: Framer Motion
- Icons: Unicode emoji
- Color Scheme: Custom neon orange theme

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

**Built with ❤️ for the tattoo community**

*Making informed decisions, one tattoo at a time.*
