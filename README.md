# 3D Animated Portfolio - Peddireddy Ganesh Reddy

A cutting-edge, fully interactive 3D animated portfolio website showcasing IoT engineering projects, technical skills, and professional experience. Built with React, Three.js, Tailwind CSS, and Framer Motion, featuring multiple advanced morphism design systems.

## 🎨 Design Features

### Multiple Morphism Design Systems
- **Glassmorphism**: Navigation bar, hero section, and contact cards with frosted glass effects
- **Claymorphism**: Project showcase cards with soft, organic shapes and warm earth tones
- **Skeuomorphism**: Skills section with realistic pinned board aesthetic
- **Neo Brutalism**: About section and buttons with bold typography and stark contrasts
- **Liquid Glass**: Floating animated orbs with morphing, flowing glass-like effects

### 3D Interactive Elements
- Three.js background scene with rotating IoT-themed geometry
- Particle system representing IoT connectivity
- Interactive 3D elements on project cards
- Mouse movement parallax effects
- Scroll-triggered camera animations

## 🚀 Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom morphism theme
- **3D Graphics**: Three.js + React Three Fiber
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Scroll Animations**: react-intersection-observer

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Ganesh179650/portfolio-3d.git
cd portfolio-3d
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🌐 Deployment

### Render.com Deployment

1. Push your code to GitHub
2. Connect your GitHub repository to Render.com
3. Configure the following settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist/`
   - **Environment**: Node
4. Deploy and enable auto-deploy on main branch push

### Manual Deployment

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
portfolio-3d/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectShowcase.jsx
│   │   ├── SkillsBoard.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── ThreeBackground.jsx
│   │   └── LiquidGlassOrbs.jsx
│   ├── styles/
│   │   ├── globals.css
│   │   ├── morphisms.css
│   │   └── animations.css
│   ├── App.jsx
│   └── main.jsx
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

## 🎯 Sections

1. **Navigation**: Glassmorphism fixed navbar with smooth scroll
2. **Hero**: Full-screen 3D animated background with call-to-action
3. **About**: Neo brutalism + skeuomorphism hybrid design
4. **Projects**: 5 claymorphism cards showcasing IoT and web projects
5. **Skills**: Skeuomorphism pinned board with categorized tech stack
6. **Contact**: Glassmorphism cards with contact form
7. **Footer**: Social links and attribution

## 🎨 Projects Showcased

1. **Truck Driver Alert System** - Computer vision safety solution
2. **Healthcare Platform** - Centralized healthcare management
3. **Hand Gesture Drawing (Air Draw)** - Contactless digital drawing
4. **QR Security Scanner** - PWA for QR code security analysis
5. **MANG Portfolio** - Modern responsive portfolio website

## ⚡ Performance Optimization

- Code splitting for project showcase
- Lazy load Three.js scene
- React.memo for non-changing components
- LOD (Level of Detail) for 3D geometry on mobile
- Optimized particle count for mobile devices
- Image optimization with WebP format

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios >= 4.5:1
- Reduced motion support for users who prefer it
- Alt text for all images

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Touch-friendly buttons (min 44px)
- Optimized 3D performance on mobile

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- Primary dark mode colors
- Glassmorphism colors
- Claymorphism earth tones
- Neo brutalism colors
- Liquid glass gradient colors

### Projects
Edit `src/components/ProjectShowcase.jsx` to add or modify projects.

### Skills
Edit `src/components/SkillsBoard.jsx` to update your tech stack.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Peddireddy Ganesh Reddy**
- Email: gr179650@gmail.com
- GitHub: https://github.com/Ganesh179650/
- Phone: +91 9949411053

## 🙏 Acknowledgments

- Three.js for 3D graphics
- Framer Motion for smooth animations
- Tailwind CSS for utility-first styling
- Lucide React for beautiful icons
