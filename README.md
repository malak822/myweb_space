# my.web_space — Your Idea, My Code.

Personal creative web development studio website built with **React + Vite**.

## Features
- Brand identity for **my.web_space** (*Code • Create • Innovate*)
- **FR / AR** bilingual switcher with native RTL & Arabic (`Cairo`) typography
- Curated 6-template visual Design Gallery with interactive Desktop/Tablet/Mobile Live Demos
- Interactive Custom Website Request Form with custom color pickers, inspiration image upload, and automatic **Visual Order Card (PNG)** generator
- Direct **Telegram (`@my_webspace`)** & **Email (`myweb.space.2623@gmail.com`)** order delivery

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Easy Configuration
- Contact details (Telegram, Email, optional Telegram Bot API): `src/config/contactConfig.js`
- Website templates & demos: `src/data/templates.js`
- French & Arabic texts: `src/i18n/translations.js`
- Brand colors & styling: `src/styles/tokens.css` & `src/styles/global.css`

## Deploying & Updating Automatically
1. Push this repository to GitHub.
2. Connect the repository to **Vercel** or **Netlify** (Build command: `npm run build`, Output directory: `dist`).
3. Every time you edit any file and run `git push`, your live website updates automatically at the same URL!
