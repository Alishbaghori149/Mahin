# Maheen Shaikh — Personal Portfolio Website

A fully responsive, dark/light mode portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript. No frameworks or dependencies required.

---

## 📁 File Structure

```
portfolio/
├── index.html       — Main HTML file (all sections)
├── style.css        — All styling (CSS variables, responsive, animations)
├── script.js        — All interactivity (theme, typing, filters, form, etc.)
└── README.md        — This file
```

---

## 🚀 How to Run Locally

### Option 1 — Double-click (quickest)
Open `index.html` directly in your browser. Everything works locally.

### Option 2 — Live Server (recommended for development)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension
3. Right-click `index.html` → "Open with Live Server"

### Option 3 — Python HTTP Server
```bash
cd portfolio
python3 -m http.server 8080
# Open http://localhost:8080 in your browser
```

### Option 4 — Node.js (npx serve)
```bash
cd portfolio
npx serve .
# Follow the URL shown in the terminal
```

---

## 🌐 Deploying Online (Free)

### Netlify (drag & drop — easiest)
1. Go to [netlify.com](https://netlify.com)
2. Create a free account
3. Drag the `portfolio/` folder onto the Netlify deploy area
4. Done — you'll get a live URL instantly!

### GitHub Pages
1. Upload files to a GitHub repository
2. Go to Settings → Pages → Source: main branch
3. Your site will be live at `https://yourusername.github.io/repo-name`

### Vercel
```bash
npm install -g vercel
cd portfolio
vercel
```

---

## ✅ Features

| Feature | Status |
|---|---|
| Dark / Light mode toggle | ✅ |
| Sticky responsive navigation | ✅ |
| Typing animation (hero) | ✅ |
| Smooth scroll reveal animations | ✅ |
| Skills section with progress bars | ✅ |
| Skill category filtering | ✅ |
| Project cards with filtering | ✅ |
| Timeline (education + experience) | ✅ |
| Contact form with validation | ✅ |
| Social links (GitHub, LinkedIn, Email) | ✅ |
| Back-to-top button | ✅ |
| Download resume button | ✅ |
| Mobile-first responsive design | ✅ |
| SEO meta tags | ✅ |
| ARIA accessibility labels | ✅ |
| Zero external dependencies | ✅ |

---

## 🎨 Customization Guide

### To change your name/info:
Edit the relevant text in `index.html` — all personal details are clearly labeled.

### To change accent colors:
In `style.css`, edit the CSS variables at the top:
```css
:root {
  --accent: #c8a96e;     /* change gold color here */
  --accent-2: #7b68c8;   /* change violet color here */
}
```

### To connect the contact form:
Replace the simulated send in `script.js` with a real service:
- **[Formspree](https://formspree.io)** — free, no backend needed
- **[EmailJS](https://emailjs.com)** — send emails directly from JS
- **[Netlify Forms](https://docs.netlify.com/forms/setup/)** — if hosting on Netlify

### To add your resume PDF:
Place your `Maheen_Shaikh_resume.pdf` in the same `portfolio/` folder — the download button already points to it.

---

## 📞 Contact

Maheen Shaikh — [maheenrazzag69@gmail.com](mailto:maheenrazzag69@gmail.com)
