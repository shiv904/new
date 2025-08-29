# TechSolve - Modern React Frontend Application

A professional, modern React frontend application built with Vite, React, TailwindCSS, and Framer Motion. This project showcases a complete business website with responsive design, dark mode support, and smooth animations.

## 🚀 Features

- **Modern Tech Stack**: Built with Vite, React 18, and TailwindCSS
- **Responsive Design**: Mobile-first approach with tablet and desktop optimization
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **React Router**: Client-side routing for seamless navigation
- **Form Validation**: Contact form with real-time validation
- **Professional UI**: Modern, clean design suitable for business websites

## 📋 Pages

- **Home**: Hero section, features, and call-to-action
- **About**: Company information, team, and values
- **Portfolio**: Animated project cards with filtering
- **Services**: Three service cards (Web Design, SEO, Digital Marketing)
- **Contact**: Form with validation and contact information

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd techsolve
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Preview production build
- `npm run preview` - Preview production build (alias for start)

## 📁 Project Structure

```
techsolve/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── contexts/
│   │   └── DarkModeContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Key Features

### Dark Mode
- Persistent dark mode preference using localStorage
- Smooth transitions between themes
- Context-based state management

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Optimized for all device sizes

### Animations
- Page transitions with Framer Motion
- Hover effects and micro-interactions
- Scroll-triggered animations
- Loading states and feedback

### Form Validation
- Real-time validation
- Error handling and display
- Success feedback
- Console logging for form submissions

## 🌐 Deployment

This project is ready for deployment on platforms like:

- **Netlify**: Connect your repository and deploy automatically
- **Vercel**: Import your project for instant deployment
- **GitHub Pages**: Deploy directly from your repository

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 🎯 Customization

### Colors
Modify the color scheme in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    // ... more shades
  }
}
```

### Content
- Update company information in respective page components
- Modify project data in `Portfolio.jsx`
- Customize services in `Services.jsx`
- Update contact information in `Contact.jsx`

### Styling
- Use TailwindCSS classes for styling
- Custom CSS can be added to `src/index.css`
- Component-specific styles can be added inline or in separate CSS modules

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/techsolve/issues) page
2. Create a new issue with detailed information
3. Contact the development team

---

**TechSolve** - Modern solutions for digital success! 🚀


