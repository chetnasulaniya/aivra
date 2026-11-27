/* =====================================================================
   Shared behaviour: header/footer, product cards, WhatsApp enquiry,
   catalogue filters, contact form. Reads js/config.js + js/products.js
   ===================================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const S = window.SITE;
  const CATS = window.CATEGORIES;
  const PRODUCTS = window.PRODUCTS;

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waNumber = String(S.whatsappNumber).replace(/\D/g, '');
  const waLink = (text) => 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(text);
  const catName = (id) => (CATS.find((c) => c.id === id) || {}).name || '';
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const discount = (p) => Math.round((1 - p.price / p.mrp) * 100);

  /* ---------- icons ---------- */
  const ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5Z" fill="currentColor" stroke="none"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>'
  };

  /* ---------- colour + illustration ---------- */
  function shade(hex, pct) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = pct < 0 ? 0 : 255, p = Math.abs(pct);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  let uid = 0;
  /* Draws a styled kurti on a hanger. Used until real photos are added. */
  function kurtiSVG(color, pattern, label) {
    const id = 'k' + (++uid);
    const gold = '#C9A45E';
    const light = shade(color, 0.3);
    const dark = shade(color, -0.3);
    const body = 'M160 62 L108 84 L62 214 L100 228 L132 142 L124 252 L88 402 L312 402 L276 252 L268 142 L300 228 L338 214 L292 84 L240 62 Q200 118 160 62 Z';
    let deco = '';

    if (pattern === 'border') {
      deco += `<rect x="70" y="366" width="260" height="38" fill="${light}"/><rect x="70" y="366" width="260" height="3" fill="${gold}"/><rect x="70" y="399" width="260" height="3" fill="${gold}"/>`;
      for (let i = 0; i < 14; i++) deco += `<circle cx="${92 + i * 16.5}" cy="384" r="3.4" fill="${gold}"/>`;
      deco += `<rect x="55" y="196" width="100" height="9" fill="${light}" transform="rotate(20 100 214)"/>`;
    } else if (pattern === 'floral') {
      const pts = [[150,130],[200,150],[250,130],[130,200],[185,215],[240,205],[290,185],[150,275],[205,285],[262,272],[120,330],[175,345],[232,338],[290,335],[96,170],[304,170]];
      pts.forEach(([x, y], i) => {
        const s = i % 3 === 0 ? 1.15 : 0.9;
        for (let a = 0; a < 5; a++) {
          const ang = (a * 72 - 90) * Math.PI / 180;
          deco += `<circle cx="${(x + Math.cos(ang) * 7 * s).toFixed(1)}" cy="${(y + Math.sin(ang) * 7 * s).toFixed(1)}" r="${(4.6 * s).toFixed(1)}" fill="${light}"/>`;
        }
        deco += `<circle cx="${x}" cy="${y}" r="${(2.8 * s).toFixed(1)}" fill="${gold}"/>`;
      });
    } else if (pattern === 'yoke') {
      deco += `<path d="M132 142 Q200 218 268 142 L292 84 L240 62 Q200 118 160 62 L108 84 Z" fill="${light}"/>`;
      deco += `<path d="M132 142 Q200 218 268 142" fill="none" stroke="${gold}" stroke-width="2.5"/>`;
      for (let i = 0; i <= 12; i++) {
        const t = i / 12, x = (1 - t) * (1 - t) * 132 + 2 * (1 - t) * t * 200 + t * t * 268, y = (1 - t) * (1 - t) * 142 + 2 * (1 - t) * t * 218 + t * t * 142;
        deco += `<circle cx="${x.toFixed(1)}" cy="${(y + 11).toFixed(1)}" r="3" fill="${gold}"/>`;
      }
      deco += `<rect x="78" y="388" width="244" height="14" fill="${light}"/><rect x="78" y="388" width="244" height="2.5" fill="${gold}"/>`;
    } else if (pattern === 'stripe') {
      for (let x = 70; x < 340; x += 20) deco += `<rect x="${x}" y="60" width="7" height="350" fill="${light}" opacity=".55"/>`;
    } else if (pattern === 'block') {
      for (let r = 0, y = 130; y < 395; y += 34, r++) {
        for (let x = 96 + (r % 2) * 17; x < 320; x += 34) {
          deco += `<path d="M${x} ${y - 9} L${x + 8} ${y} L${x} ${y + 9} L${x - 8} ${y}Z" fill="${light}" opacity=".7"/><circle cx="${x}" cy="${y}" r="1.9" fill="${gold}"/>`;
        }
      }
    }

    return `<svg class="kurti-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(label || 'Kurti')}" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="bg${id}" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#FBF4E8"/><stop offset="1" stop-color="#E7D7BD"/></radialGradient>
<linearGradient id="fd${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity=".09"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>
<clipPath id="cp${id}"><path d="${body}"/></clipPath>
</defs>
<rect width="400" height="500" fill="url(#bg${id})"/>
<ellipse cx="200" cy="492" rx="120" ry="6" fill="#4A1220" opacity=".12"/>
<path d="M118 398 L196 398 L192 488 L108 488 Z" fill="#E6D9C2" stroke="#D4C2A2"/><path d="M204 398 L282 398 L292 488 L208 488 Z" fill="#E6D9C2" stroke="#D4C2A2"/>
<path d="M200 56 L200 44 Q200 33 210 33 Q220 33 220 42" fill="none" stroke="${gold}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M200 56 L96 96 L304 96 Z" fill="none" stroke="${gold}" stroke-width="3" stroke-linejoin="round"/>
<path d="${body}" fill="${color}"/>
<g clip-path="url(#cp${id})">${deco}<rect x="50" y="50" width="300" height="360" fill="url(#fd${id})"/><rect x="50" y="330" width="300" height="80" fill="${dark}" opacity=".1"/></g>
<path d="M160 62 Q200 78 240 62 Q200 118 160 62 Z" fill="${dark}"/>
<path d="M160 62 Q200 118 240 62" fill="none" stroke="${gold}" stroke-width="2.4"/>
<path d="M200 90 L200 196" stroke="${dark}" stroke-width="1.6" opacity=".7"/>
<circle cx="200" cy="108" r="2.6" fill="${gold}"/><circle cx="200" cy="132" r="2.6" fill="${gold}"/><circle cx="200" cy="156" r="2.6" fill="${gold}"/>
<path d="M62 214 L100 228 M338 214 L300 228" stroke="${gold}" stroke-width="3" stroke-linecap="round"/>
</svg>`;
  }

  function mountArt(root = document) {
    $$('[data-art]', root).forEach((el) => {
      if (el.dataset.done) return;
      const [c, p] = el.dataset.art.split('|');
      el.innerHTML = kurtiSVG(c, p, el.dataset.label);
      el.dataset.done = '1';
    });
  }

  /* ---------- header / footer ---------- */
  function renderChrome() {
    const page = document.body.dataset.page;
    const nav = [
      ['Home', 'index.html', 'home'],
      ['Shop', 'products.html', 'products'],
      ['Collections', 'index.html#collections', ''],
      ['About Us', 'index.html#about', ''],
      ['Contact', 'contact.html', 'contact']
    ];
    const links = nav.map(([t, h, k]) => `<a href="${h}"${k && k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('');
    const logo = `<a class="logo" href="index.html" aria-label="${esc(S.brand.name)} home">
      <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><path d="M20 3 L37 20 L20 37 L3 20Z" fill="none" stroke="#B8924F" stroke-width="1.5"/><path d="M13 27 V19 a7 7 0 0 1 14 0 V27Z" fill="#6B1E2E"/><circle cx="20" cy="15" r="1.6" fill="#D9BC82"/></svg>
      <span class="logo__text"><b>${esc(S.brand.name)}</b><small>${esc(S.brand.descriptor)}</small></span></a>`;

    const header = $('#site-header');
    if (header) {
      header.innerHTML = `<div class="announce">Free shipping above ${inr(S.freeShippingAbove)} &nbsp;·&nbsp; Order easily on WhatsApp</div>
      <div class="site-header"><div class="container site-header__in">
        ${logo}
        <nav class="nav" id="nav" aria-label="Main">${links}</nav>
        <a class="header-wa" href="${waLink(S.generalWhatsAppMessage)}" target="_blank" rel="noopener noreferrer">${ICON.wa}<span>WhatsApp</span></a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
      </div><div class="scrim" id="scrim"></div></div>`;

      const close = () => { document.body.classList.remove('nav-open'); $('#nav-toggle').setAttribute('aria-expanded', 'false'); };
      $('#nav-toggle').addEventListener('click', () => {
        const open = document.body.classList.toggle('nav-open');
        $('#nav-toggle').setAttribute('aria-expanded', String(open));
      });
      $('#scrim').addEventListener('click', close);
      $$('#nav a').forEach((a) => a.addEventListener('click', close));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    }

    const footer = $('#site-footer');
    if (footer) {
      const social = ['instagram', 'facebook', 'youtube'].filter((k) => S.social[k]).map((k) =>
        `<a href="${esc(S.social[k])}" target="_blank" rel="noopener noreferrer" aria-label="${k}">${ICON[k]}</a>`).join('');
      footer.innerHTML = `<footer class="footer"><div class="container">
        <div class="footer__grid">
          <div class="footer__brand">${logo.replace('class="logo"', 'class="logo logo--light"')}
            <p>Premium kurtis, cotton sets and ethnic wear for women, crafted in Jaipur for every occasion.</p>
            <div class="social">${social}</div></div>
          <div><h4>Explore</h4><ul>${nav.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
          <div><h4>Collections</h4><ul>${CATS.map((c) => `<li><a href="products.html?cat=${c.id}">${esc(c.name)}</a></li>`).join('')}</ul></div>
          <div><h4>Visit &amp; Contact</h4><ul class="footer__contact">
            <li>${ICON.pin}<span>${S.addressLines.map(esc).join('<br>')}</span></li>
            <li>${ICON.phone}<a href="tel:${esc(S.phoneTel)}">${esc(S.phoneDisplay)}</a></li>
            <li>${ICON.mail}<a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>
            <li>${ICON.clock}<span>${esc(S.hours)}</span></li></ul></div>
        </div>
        <div class="footer__bar"><span>© ${new Date().getFullYear()} ${esc(S.brand.name)} ${esc(S.brand.descriptor)}. All rights reserved.</span><span>Order &amp; enquire on WhatsApp</span></div>
      </div></footer>`;
    }

    const fab = document.createElement('a');
    fab.className = 'wa-float';
    fab.href = waLink(S.generalWhatsAppMessage);
    fab.target = '_blank'; fab.rel = 'noopener noreferrer';
    fab.setAttribute('aria-label', 'Chat with us on WhatsApp');
    fab.innerHTML = ICON.wa + '<span>Chat with us</span>';
    document.body.appendChild(fab);

    $$('[data-bind="brand"]').forEach((el) => (el.textContent = S.brand.name));
  }

  /* ---------- product cards + WhatsApp enquiry ---------- */
  function enquiryText(p, colour, size) {
    return [
      'Hello, I am interested in purchasing this Kurti.',
      'Product Name: ' + p.name,
      'Price: ' + inr(p.price),
      'Colour: ' + colour,
      'Size: ' + (size || 'Not selected yet'),
      'Please share more details about availability and ordering.'
    ].join('\n');
  }

  function mediaHTML(p, colour) {
    const src = colour.image || p.image;
    if (src) return `<img src="${esc(src)}" alt="${esc(p.name)} in ${esc(colour.name)}" width="800" height="1000" loading="lazy" decoding="async">`;
    return kurtiSVG(colour.hex, p.pattern, p.name + ' in ' + colour.name);
  }

  function productCard(p, i) {
    const c0 = p.colours[0];
    const badges = (p.badges || []).map((b) => `<span class="badge badge--${b}">${b === 'new' ? 'New Arrival' : 'Bestseller'}</span>`).join('');
    const swatches = p.colours.map((c, k) => `<button type="button" class="swatch${k === 0 ? ' is-active' : ''}" style="--sw:${c.hex}" data-colour="${esc(c.name)}" aria-pressed="${k === 0}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`).join('');
    const sizes = p.sizes.map((s) => `<button type="button" class="size" data-size="${s}" aria-pressed="false">${s}</button>`).join('');
    return `<article class="card reveal" style="--d:${(i % 4) * 0.08}s" data-id="${p.id}" data-colour="${esc(c0.name)}" data-size="">
      <div class="card__media">${badges ? `<div class="badges">${badges}</div>` : ''}<div class="card__img">${mediaHTML(p, c0)}</div></div>
      <div class="card__body">
        <p class="card__cat">${esc(catName(p.category))}</p>
        <h3 class="card__title">${esc(p.name)}</h3>
        <p class="card__desc">${esc(p.description)}</p>
        <p class="price"><span class="price__now">${inr(p.price)}</span><s class="price__was">${inr(p.mrp)}</s><span class="price__off">${discount(p)}% off</span></p>
        <div class="opt"><span class="opt__label">Colour: <b data-colour-label>${esc(c0.name)}</b></span><div class="swatches">${swatches}</div></div>
        <div class="opt"><span class="opt__label">Size: <b data-size-label>Select a size</b></span><div class="sizes">${sizes}</div></div>
        <a class="btn btn--wa" data-wa href="${waLink(enquiryText(p, c0.name, ''))}" target="_blank" rel="noopener noreferrer">${ICON.wa}<span>Enquire on WhatsApp</span></a>
      </div></article>`;
  }

  function updateWA(card) {
    const p = byId(card.dataset.id);
    $('[data-wa]', card).href = waLink(enquiryText(p, card.dataset.colour, card.dataset.size));
  }

  document.addEventListener('click', (e) => {
    const sw = e.target.closest('.swatch');
    const sz = e.target.closest('.size');
    if (!sw && !sz) return;
    const card = e.target.closest('.card');
    if (!card) return;
    const p = byId(card.dataset.id);
    if (sw) {
      const colour = p.colours.find((c) => c.name === sw.dataset.colour);
      card.dataset.colour = colour.name;
      $$('.swatch', card).forEach((b) => { const on = b === sw; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
      $('[data-colour-label]', card).textContent = colour.name;
      $('.card__img', card).innerHTML = mediaHTML(p, colour);
    } else {
      const same = sz.getAttribute('aria-pressed') === 'true';
      card.dataset.size = same ? '' : sz.dataset.size;
      $$('.size', card).forEach((b) => b.setAttribute('aria-pressed', String(!same && b === sz)));
      $('[data-size-label]', card).textContent = same ? 'Select a size' : sz.dataset.size;
    }
    updateWA(card);
  });

  /* ---------- scroll reveal ---------- */
  let io;
  function observeReveal() {
    const els = $$('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }
    io = io || new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- home page ---------- */
  function initHome() {
    const coll = $('#collection-grid');
    if (coll) coll.innerHTML = CATS.map((c, i) => `<a class="coll reveal" style="--d:${i * 0.07}s" href="products.html?cat=${c.id}">
      <div class="coll__art" data-art="${c.color}|${c.pattern}" data-label="${esc(c.name)}"></div>
      <h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><span class="link-arrow">Explore ${ICON.arrow}</span></a>`).join('');

    const lists = {
      bestsellers: PRODUCTS.filter((p) => (p.badges || []).includes('bestseller')).slice(0, 4),
      newarrivals: PRODUCTS.filter((p) => (p.badges || []).includes('new')).slice(0, 4)
    };
    Object.keys(lists).forEach((k) => {
      const el = $('[data-products="' + k + '"]');
      if (el) el.innerHTML = lists[k].map(productCard).join('');
    });

    const insta = $('#insta-grid');
    if (insta) {
      const tiles = [['#6B1E2E', 'yoke'], ['#C98B95', 'block'], ['#1F5B4A', 'border'], ['#C9962B', 'floral'], ['#2C3E7B', 'stripe'], ['#B8707C', 'yoke']];
      insta.innerHTML = tiles.map(([c, p], i) => `<a class="insta__tile reveal" style="--d:${i * 0.06}s" href="${esc(S.social.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="View on Instagram">
        <div data-art="${c}|${p}" data-label="Instagram look ${i + 1}"></div><span class="insta__ov">${ICON.instagram}</span></a>`).join('');
    }
  }

  /* ---------- products page ---------- */
  function initCatalogue() {
    const grid = $('#product-grid');
    if (!grid) return;
    const params = new URLSearchParams(location.search);
    let cat = CATS.some((c) => c.id === params.get('cat')) ? params.get('cat') : 'all';
    let sort = 'featured';
    const chips = $('#chips'), sel = $('#sort'), count = $('#count');
    const sorters = {
      featured: () => 0,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      newest: (a, b) => (b.badges || []).includes('new') - (a.badges || []).includes('new'),
      discount: (a, b) => discount(b) - discount(a)
    };

    function drawChips() {
      const all = [{ id: 'all', name: 'All' }].concat(CATS);
      chips.innerHTML = all.map((c) => {
        const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length;
        return `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === cat}">${esc(c.name)} <em>${n}</em></button>`;
      }).join('');
    }
    function draw() {
      const list = PRODUCTS.filter((p) => cat === 'all' || p.category === cat).sort(sorters[sort]);
      grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No kurtis found in this collection yet. Please check back soon.</p>';
      count.textContent = 'Showing ' + list.length + (list.length === 1 ? ' kurti' : ' kurtis') + (cat === 'all' ? '' : ' in ' + catName(cat));
      const h = $('#catalogue-title');
      if (h) h.textContent = cat === 'all' ? 'All Kurtis' : catName(cat);
      observeReveal();
    }
    chips.addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      cat = b.dataset.cat;
      const u = new URL(location.href);
      cat === 'all' ? u.searchParams.delete('cat') : u.searchParams.set('cat', cat);
      history.replaceState(null, '', u);
      drawChips(); draw();
    });
    sel.addEventListener('change', () => { sort = sel.value; draw(); });
    drawChips(); draw();
  }

  /* ---------- contact page ---------- */
  function initContact() {
    const form = $('#contact-form');
    if (!form) return;
    $$('[data-tel]').forEach((a) => { a.href = 'tel:' + S.phoneTel; a.textContent = S.phoneDisplay; });
    $$('[data-mail]').forEach((a) => { a.href = 'mailto:' + S.email; a.textContent = S.email; });
    $$('[data-address]').forEach((el) => (el.innerHTML = S.addressLines.map(esc).join('<br>')));
    $$('[data-hours]').forEach((el) => (el.textContent = S.hours));
    $$('[data-wa-general]').forEach((a) => (a.href = waLink(S.generalWhatsAppMessage)));
    const q = encodeURIComponent(S.mapQuery);
    const map = $('#map'); if (map) map.src = 'https://www.google.com/maps?q=' + q + '&output=embed';
    $$('[data-directions]').forEach((a) => (a.href = 'https://www.google.com/maps/search/?api=1&query=' + q));
    $$('[data-social]').forEach((el) => {
      el.innerHTML = ['instagram', 'facebook', 'youtube'].filter((k) => S.social[k]).map((k) =>
        `<a href="${esc(S.social[k])}" target="_blank" rel="noopener noreferrer" aria-label="${k}">${ICON[k]}</a>`).join('');
    });

    const status = $('#form-status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = Object.fromEntries(new FormData(form));
      if (d._gotcha) return; /* honeypot */
      const text = ['Hello, I would like to get in touch.', 'Name: ' + d.name, 'Phone: ' + d.phone, 'Email: ' + d.email, 'Message: ' + d.message].join('\n');
      if (S.contactFormEndpoint) {
        status.textContent = 'Sending…'; status.className = 'form-status';
        try {
          const r = await fetch(S.contactFormEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
          if (!r.ok) throw new Error('bad status');
          form.reset(); status.textContent = 'Thank you! Your message has been sent. We will get back to you shortly.'; status.className = 'form-status is-ok';
        } catch (err) {
          status.innerHTML = 'Sorry, that did not go through. <a href="' + waLink(text) + '" target="_blank" rel="noopener noreferrer">Send it on WhatsApp instead</a>.'; status.className = 'form-status is-err';
        }
      } else {
        window.open(waLink(text), '_blank', 'noopener');
        status.textContent = 'Opening WhatsApp with your message…'; status.className = 'form-status is-ok';
      }
    });
  }

  /* ---------- boot ---------- */
  renderChrome();
  initHome();
  initCatalogue();
  initContact();
  mountArt();
  observeReveal();
})();
