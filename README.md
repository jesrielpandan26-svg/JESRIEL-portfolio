# Jesriel Pandan · Portfolio

My personal portfolio. I'm a second-year BSIT student at Caraga State University – Cabadbaran Campus, learning to build complete web applications.

**Live site:** https://jesrielpandan26-svg.github.io/JESRIEL-portfolio/

![Portfolio preview](public/og-image.png)

## What's inside

- **Intro:** a short Student ID card animation when you open the site
- **Home:** an ID-style photo card, a typing role line, a CV download and quick stats
- **About:** education, what I'm currently learning, and my journey so far
- **Tech stack:** the languages, frameworks and tools I use
- **Projects:** web and console projects with live demos and source code, including [Climbex](https://climbex.gamer.gd) and [StaySync](https://staysync-demo.onrender.com)
- **Certificates**, and a **Contact** section with an email card and social links

### Design details
- Light and dark mode, both in black and white; your choice is remembered in your browser
- Works on phones, tablets and desktops
- Interactive grid background and click sparks (adapted from [React Bits](https://reactbits.dev))
- Respects the "reduce motion" setting
- Fast loading: WebP images, inline SVG icons and fonts that don't block the page
- Link previews for Facebook, Messenger and X, plus a favicon, `robots.txt` and `sitemap.xml`

## Built with

| Part | Tools |
|---|---|
| Framework | React 19 |
| Build tool | Vite |
| Styling | Plain CSS with design tokens (CSS variables) |
| Icons | Font Awesome icons as inline SVG |
| Hosting | GitHub Pages, deployed by GitHub Actions |

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (LTS).
2. In this folder, run:
   ```
   npm install
   npm run dev
   ```
3. Open the link it prints (usually http://localhost:5173). The page updates every time you save.

`npm run build` creates the production version in `dist/`.

## Where things are

```
src/
├── data.js              projects, skills, tools, certificates, social links
├── components/          one file per section (Home, About, Projects, ...)
│   └── reactbits/       background grid and click sparks
└── style.css            all the styling (light and dark theme tokens at the top)
public/                  photo, CV (JES.pdf), project images, favicon, link preview
cv/cv.html               source of the CV PDF
og/og-image.html         source of the link preview image
```

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages automatically (see `.github/workflows/deploy.yml`).

## Contact

My email and social links (LinkedIn, GitHub, Facebook, Telegram, Instagram) are in the Contact section of the live site.
