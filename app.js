// app.js — interactions: lazy-loading, lightbox, FAQ, and Payhip checkout integration (modal by default)
// Checkout mode: "modal" (opens a focused checkout window). Change checkoutMode to "direct" to open in new tab.
const checkoutMode = "modal"; // options: "modal" or "direct"
const payhipPopupOptions = "toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes,width=420,height=720";

document.addEventListener('DOMContentLoaded', function() {
  // Lazy load images
  const lazyImgs = document.querySelectorAll('img.lazy');
  lazyImgs.forEach(img => {
    const src = img.dataset.src;
    if (!src) return;
    const image = new Image();
    image.src = src;
    image.onload = () => {
      img.src = src;
      img.classList.add('is-loaded');
    };
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.modal-close');
  let gallery = [];
  let idx = 0;

  function openLightbox(list, start=0) {
    gallery = list;
    idx = start;
    lbImg.src = gallery[idx];
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.quick-view').forEach(btn => {
    btn.addEventListener('click', () => {
      try {
        const list = JSON.parse(btn.getAttribute('data-gallery'));
        openLightbox(list,0);
      } catch(e){}
    });
  });
  closeBtn.addEventListener('click', closeLightbox);
  document.getElementById('prev').addEventListener('click', () => {
    idx = (idx - 1 + gallery.length) % gallery.length;
    lbImg.src = gallery[idx];
  });
  document.getElementById('next').addEventListener('click', () => {
    idx = (idx + 1) % gallery.length;
    lbImg.src = gallery[idx];
  });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const expanded = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!expanded));
      const a = q.nextElementSibling;
      if (a) a.hidden = expanded;
    });
  });

  // Subscription form
  const form = document.getElementById('email-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      fetch(form.action, { method: form.method, body: data, headers: { 'Accept': 'application/json' } })
        .then(res => {
          if (res.ok) {
            form.reset();
            alert('Thanks — check your inbox for the freebie!');
          } else {
            alert('Thanks — if you don’t see a confirmation, check your spam.');
          }
        }).catch(err => {
          alert('Network error — try again later.');
        });
    });
  }

  // Buy buttons — add UTM & analytics hooks, open Payhip checkout
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.dataset.productId || 'unknown';
      const href = btn.getAttribute('href');
      if (!href) return;
      const url = new URL(href, location.origin);
      url.searchParams.set('utm_source','instagram');
      url.searchParams.set('utm_medium','link-in-bio');
      url.searchParams.set('utm_campaign','aem_sales');
      url.searchParams.set('product_id', id);

      // Analytics placeholders:
      // gtag && gtag('event', 'begin_checkout', { 'items': [{id:id}] });
      // fbq && fbq('track', 'InitiateCheckout');

      if (checkoutMode === "modal") {
        // Open Payhip checkout in a focused popup (mobile browsers usually open a new tab/window)
        window.open(url.toString(), 'payhipCheckout', payhipPopupOptions);
      } else {
        // direct: open in new tab
        window.open(url.toString(), '_blank', 'noopener');
      }
      // prevent default anchor navigation so we can open window with features
      e.preventDefault();
    });
  });

  // PWA install prompt basic handling
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // optionally prompt user later with deferredPrompt.prompt()
  });

});