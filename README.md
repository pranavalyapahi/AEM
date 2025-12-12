````markdown
```markdown
# AEM — Instagram Link-in-Bio (Sales-ready, Payhip)

This branch contains a mobile-first single-page site tailored to sell via Payhip.

What's included
- index.html — main single-page site wired to Payhip (modal checkout by default)
- styles.css — mobile-first styles and watermark background
- app.js — interactions: lazy-loading, lightbox, FAQ, Payhip checkout handling
- manifest.json — PWA basics
- assets/aem-logo.svg — watermark (already in repo)

Payhip wiring
- Buy buttons point to: https://payhip.com/b/your-product-slug
- app.js opens checkout with UTM tagging and opens checkout in a focused popup window (checkoutMode = "modal").
- To change to direct checkout, set checkoutMode = "direct" in app.js.

How to review locally
1. Clone repo and checkout branch "AEM".
2. Place your real product images and logo (logo.png) in the repo root or update paths in index.html.
3. Replace Formspree action with your real form endpoint, or connect ConvertKit/Mailchimp.
4. Optional: paste your GA4 Measurement ID and/or Facebook Pixel base snippet into the head of index.html.
5. Run a simple static server (e.g., `npx http-server .` or `python -m http.server`) to preview.

Notes & next steps
- Modal caveat: some mobile browsers treat popups as new tabs; Payhip may refuse to be embedded in an iframe. We open a focused popup window which provides a good UX across devices.
- If you want the Payhip overlay script (if Payhip supplies an official embed) I can integrate it when you confirm.
- I can push these files to branch "AEM" for you — reply “Push to AEM” to proceed. If you'd prefer "direct" checkout, reply “direct” first and I’ll update app.js, then push.
```
````