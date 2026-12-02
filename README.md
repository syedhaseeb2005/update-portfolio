# Syed Haseeb Ahmed — Developer Portfolio

Single-page animated developer portfolio built with **React (Vite)**, **TailwindCSS**, **Framer Motion**, **Lucide Icons**, and **Lenis** smooth scroll.

## Features
- **Midnight Navy + Electric Cyan** theme with glassmorphism cards, subtle grain overlay, and a **Dark/Light mode toggle**
- **Interactive Animations**: "SH" loading reveal, custom cursor with trailing ring (disabled on touch devices), scroll progress bar, letter-by-letter hero name reveal, 3D tilt + spotlight project cards, dual-direction skill marquee, and magnetic buttons
- **Centralized Content**: All portfolio data lives in `src/data/portfolio.js`
- **Accessible & Motion-Safe**: Respects `prefers-reduced-motion`, semantic HTML, keyboard navigation, and automatic fallback avatar if `public/profile.jpg` is missing

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Customization
1. **Resume PDF**: Place your resume at `public/Syed_Haseeb_Ahmed_Resume.pdf`.
2. **Profile Photo**: Place your photo at `public/profile.jpg` (until added, a styled "SH" avatar is shown automatically).
3. **Content & Links**: Edit `src/data/portfolio.js` (update the GitHub URL placeholder, projects, or contact details).
4. **Colors & Theme**: Edit CSS variables in `src/index.css`.

## Deploy Free (Vercel or Netlify)
- **Vercel**: Push this repo to GitHub, import it on [vercel.com](https://vercel.com), keep the default Vite settings (`npm run build`, output `dist`), and click **Deploy**.
- **Netlify**: Drag and drop the `dist/` folder (after running `npm run build`) onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repository with build command `npm run build` and publish directory `dist`.
