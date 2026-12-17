# Fatma Ebrahem portfolio

A single-page portfolio. Plain HTML, CSS and JavaScript. No build step, no framework,
no npm install. It runs anywhere that serves files, including GitHub Pages.

## Files

```
index.html          all the text and the project cards
assets/styles.css   colours, type, layout, animation
assets/app.js       scroll progress, reveal on scroll, copy email
assets/img/         project screenshots and the AfiaNexa logo
```

## Publish it on GitHub Pages

1. On GitHub, create a new **public** repository. Name it `portfolio`
   (or `fatma2024e-web.github.io` if you want the short address).
2. Open the new repo, click **Add file → Upload files**, and drag in `index.html`
   and the whole `assets` folder. Keep the folder name `assets` exactly.
3. Commit the files.
4. Go to **Settings → Pages**. Under **Source** choose **Deploy from a branch**,
   branch **main**, folder **/ (root)**. Save.
5. Wait about a minute, then reload the Pages settings page. It shows the live link:
   - `https://fatma2024e-web.github.io/portfolio/` for the `portfolio` repo
   - `https://fatma2024e-web.github.io/` for the `fatma2024e-web.github.io` repo

## Change the content

- **Text, projects, links:** `index.html`. Each project is one `<article class="project">`
  block, in the order they appear.
- **Colours and spacing:** the `:root` block at the top of `assets/styles.css`.
  `--accent` is the orange, `--paper` is the background, `--ink` is the text.
- **Email:** it appears in the contact section, in the `mailto:` link and in the
  `data-copy` attribute on the copy button. Change all three.
- **Fonts** come from Google Fonts. Everything else is local, so the page works offline
  apart from the typefaces.

## Notes

- The contact block has no form on purpose. It uses a `mailto:` link and a copy button,
  so nothing pretends to send a message it cannot deliver.
- Animation respects `prefers-reduced-motion`, and the page stays readable with
  JavaScript turned off.

---

## بالعربي

الموقع ده صفحة واحدة، ملفات HTML وCSS وJavaScript بس، من غير أي build.

عشان تنشريه على GitHub Pages:
1. اعملي ريبو جديد public اسمه `portfolio`.
2. ارفعي `index.html` وفولدر `assets` زي ما هما.
3. Settings → Pages → Source: Deploy from a branch → main → / (root) → Save.
4. استني دقيقة، واللينك هيظهر في نفس الصفحة.

لو عايزة تعدلي الكلام أو المشاريع، كله في `index.html`. الألوان في أول `assets/styles.css`.
