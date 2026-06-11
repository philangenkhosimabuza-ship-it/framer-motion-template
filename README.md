# Framer Motion Website Template

A modern, ready-to-use template for building beautiful animated websites with **Framer Motion**, **React**, and **Vite**.

## ✨ Features

- 🎬 Pre-configured **Framer Motion** for smooth animations
- ⚡ **Vite** for ultra-fast development and building
- ⚛️ **React 18** with modern hooks
- 🎨 Beautiful gradient UI with responsive design
- 📦 Ready-to-use project structure
- 🚀 Zero-config setup

## 🚀 Getting Started

### 1. Use as Template
Click "Use this template" button on GitHub to create a new repository from this template.

### 2. Clone Your New Repository
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📁 Project Structure

```
framer-motion-template/
├── src/
│   ├── App.jsx           # Main App component
│   ├── App.css           # App styles
│   └── main.jsx          # React entry point
├── index.html            # HTML entry point
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies and scripts
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 🎬 Framer Motion Examples

The template includes several animation examples:

- **Container animations** - Staggered child animations
- **Hover effects** - Interactive button scaling
- **Tap effects** - Click-based animations
- **Continuous animations** - Rotating box animation

## 🎨 Customization

Edit `src/App.jsx` to create your own animations. Check the [Framer Motion documentation](https://www.framer.com/motion/) for more examples.

## 💡 Common Animations

### Fade In
```jsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  Content
</motion.div>
```

### Slide In
```jsx
<motion.div
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

### Hover Animation
```jsx
<motion.div
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
>
  Click me
</motion.div>
```

### Stagger Animation
```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

<motion.div variants={containerVariants}>
  <motion.div variants={itemVariants}>Item 1</motion.div>
  <motion.div variants={itemVariants}>Item 2</motion.div>
</motion.div>
```

## 📦 Dependencies

- **framer-motion** ^11.0.0 - Animation library
- **react** ^18.2.0 - UI library
- **react-dom** ^18.2.0 - DOM renderer
- **vite** ^4.0.0 - Build tool
- **@vitejs/plugin-react** ^4.0.0 - React plugin for Vite

## 📄 License

ISC

## 💡 Tips

1. Always run `npm install` after cloning to set up dependencies
2. Use `npm run build` before deploying to production
3. Check [Framer Motion docs](https://www.framer.com/motion/) for advanced animation patterns
4. Keep animations smooth by using appropriate `transition` durations
5. Test responsive design using browser dev tools
6. Use Chrome DevTools Performance tab to optimize animations

## 🤝 Contributing

Feel free to fork this template and customize it for your needs!

---

Happy animating! 🚀
