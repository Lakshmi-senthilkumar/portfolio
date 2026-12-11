# Lakshmi S – Portfolio

React + Vite + Framer Motion.

## Run
    npm install
    npm run dev       # development
    npm run build     # production build in /dist

## Structure
    src/
      assets/       profile photo
      components/   one file per section + shared pieces (Reveal, Counter, Background...)
      data/         portfolio.js  <- edit your details here
      hooks/        useTyping, useActiveSection
      styles/       global.css (design tokens + styles)

## Edit
- All text lives in `src/data/portfolio.js`.
- Set your real LinkedIn URL in `linkedinUrl` there.
- Deploy `dist/` to Netlify, Vercel or GitHub Pages.
