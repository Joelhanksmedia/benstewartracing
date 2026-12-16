/* Shared header, footer and page rendering. Content lives in data.js. */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const $ = id => document.getElementById(id);
  const page = document.body.dataset.page;
  const IG = 'https://www.instagram.com/benstewartracing/';
  const FB = 'https://www.facebook.com/benstewartracing';
  const EMAIL = (typeof CONTACT_EMAIL !== 'undefined' && CONTACT_EMAIL) || 'ben.stewart.bsr@gmail.com';
  const igIcon = '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.2-9.6a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z"/></svg>';
  const fbIcon = '<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1.1 1-1.1h2.6V1h-3.6C10 1 9.2 3.9 9.2 5.8V8H7v4h2.2v11H14V12h3.3l.4-4H14z"/></svg>';

  const PAGES = [
    ['news', 'News', '/news/'],
    ['results', 'Results', '/results'],
    ['schedule', 'Schedule', '/schedule'],
    ['about', 'About', '/about'],
    ['gallery', 'Gallery', '/gallery'],
    ['contact', 'Contact', '/contact']
  ];
  const activeKey = page === 'article' ? 'news' : page;

  /* ---------- Header ---------- */
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="nav" id="nav">
      <div class="wrap nav-inner">
        <a href="/" class="logo"><img src="images/logo-wide.png" alt="Ben Stewart Racing"><span>Ben Stewart</span></a>
        <ul class="menu">${PAGES.map(([k, label, href]) => `<li><a href="${href}"${k === activeKey ? ' class="active" aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
        <button class="burger" id="burger" aria-label="Menu"><span></span></button>
      </div>
    </header>`);

  /* ---------- Footer ---------- */
  if (page !== 'contact') document.body.insertAdjacentHTML('beforeend', `
    <section class="cta-band">
      <div class="wrap">
        <div>
          <h2>Get in touch</h2>
          <p>For sponsorship, media and partnership enquiries, email me directly.</p>
        </div>
        <div class="cta-actions">
          <a class="cta-email" href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>
          <a class="btn white" href="/contact">Contact me</a>
        </div>
      </div>
    </section>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <div class="wrap">
        <div class="f-top">
          <a href="/" class="logo"><img src="images/logo-wide.png" alt="Ben Stewart Racing"></a>
          <div class="f-links">
            <div><h4>Explore</h4>${PAGES.map(([, label, href]) => `<a href="${href}">${label}</a>`).join('')}</div>
            <div><h4>Contact</h4><a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a></div>
            <div><h4>Follow</h4><div class="social">
              <a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${igIcon}</a>
              <a href="${FB}" target="_blank" rel="noopener" aria-label="Facebook">${fbIcon}</a>
            </div></div>
          </div>
        </div>
        <div class="f-bottom"><span>&copy; ${new Date().getFullYear()} Ben Stewart Racing</span><span>Kiwi racing driver</span></div>
      </div>
    </footer>`);

  /* ---------- Shared renderers ---------- */
  const card = n => {
    const ext = !!n.url;
    const href = ext ? esc(n.url) : `/news/${encodeURIComponent(n.id)}`;
    return `
    <a class="card fade" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>
      <div class="img"><img src="${esc(n.image)}" alt="" loading="lazy"></div>
      <div class="kind">${ext ? `${esc(n.source)} &#8599;` : 'Press release'}</div>
      <h3>${esc(n.title)}</h3>${n.date ? `<time>${esc(n.date)}</time>` : ''}
    </a>`;
  };

  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
  const cell = p => `<span class="p ${p === 1 ? 'win' : p <= 3 ? 'pod' : (typeof p !== 'number' || p > 10) ? 'out' : ''}">${typeof p === 'number' ? 'P' + p : esc(p)}</span>`;
  /* Championship position after each round: P1 at the top */
  const posChart = R => {
    const S = R.standings, n = S.length, worst = Math.max(10, ...S);
    const x = i => n === 1 ? 50 : 6 + i * (88 / (n - 1));
    const y = p => 8 + (p - 1) * (84 / (worst - 1));
    const pts = S.map((p, i) => `${x(i)},${y(p)}`).join(' ');
    const grid = [1, 5, 10].filter(p => p <= worst).map(p => `<div class="pc-grid" style="top:${y(p)}%"><span>P${p}</span></div>`).join('');
    return `<div class="pos-chart fade">
      <div class="pc-head"><h3>Championship position</h3><small>After each round</small></div>
      <div class="pc-plot">
        ${grid}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" /></svg>
        ${S.map((p, i) => `<div class="pc-dot${p === 1 ? ' lead' : ''}" style="left:${x(i)}%;top:${y(p)}%"><b>P${p}</b></div>`).join('')}
      </div>
      <div class="pc-x">${R.rounds.map((r, i) => `<span style="left:${x(i)}%">${esc(r.name)}</span>`).join('')}</div>
    </div>`;
  };

  const season = R => {
    const n = Math.max(...R.rounds.map(r => r.races.length));
    return `<div class="season">
      <div class="res-head fade">
        <div><h2>${esc(R.season)}</h2><div class="team">Final standings · ${esc(R.team)}</div></div>
        <div class="standing"><div><b>${ord(R.position).toUpperCase()}</b><small>Championship</small></div><div><b>${R.points.toLocaleString()}</b><small>Points</small></div></div>
      </div>
      <div class="stat-row fade">${R.stats.map(s => `<div><b>${esc(s.n)}</b><small>${esc(s.l)}</small></div>`).join('')}</div>
      ${R.standings && R.standings.length === R.rounds.length ? posChart(R) : ''}
      <table class="rtable fade">
        <thead><tr><th>Round</th>${Array.from({ length: n }, (_, i) => `<th><span class="hide-sm">Race </span>${i + 1}</th>`).join('')}<th>Pts</th></tr></thead>
        <tbody>${R.rounds.map((r, i) => `<tr><td><small>Round ${i + 1}</small>${esc(r.name)}</td>${r.races.map(p => `<td>${cell(p)}</td>`).join('')}<td>${r.points}</td></tr>`).join('')}</tbody>
      </table>
      <div class="legend"><span><i style="background:var(--blue)"></i>Win</span><span><i style="box-shadow:inset 0 0 0 2px var(--blue)"></i>Podium</span></div>
    </div>`;
  };

  const galleryGrid = (items, cls = '') => `<div class="gallery ${cls} fade">${items.map((g, i) =>
    `<button data-g="${i}" aria-label="Open photo"><img src="${esc(g.src)}" alt="${esc(g.caption || 'Ben Stewart Racing photo')}" loading="lazy"></button>`).join('')}</div>`;

  function lightbox(items) {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="lightbox" id="lb" role="dialog" aria-modal="true">
        <button class="x" id="lbx" aria-label="Close">&times;</button>
        <button class="prev" id="lbp" aria-label="Previous">&#8592;</button>
        <figure><img id="lbi" alt=""><figcaption id="lbc"></figcaption></figure>
        <button class="nxt" id="lbn" aria-label="Next">&#8594;</button>
      </div>`);
    let i = 0;
    const lb = $('lb');
    const show = k => { i = (k + items.length) % items.length; $('lbi').src = items[i].src; $('lbc').textContent = items[i].caption || ''; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-g]');
      if (b) { show(+b.dataset.g); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    });
    $('lbx').onclick = close; $('lbp').onclick = () => show(i - 1); $('lbn').onclick = () => show(i + 1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
    });
  }

  /* ---------- Page content ---------- */
  if (page === 'home') {
    /* Header slideshow */
    const photos = (typeof HERO_PHOTOS !== 'undefined' && HERO_PHOTOS.length) ? HERO_PHOTOS : [];
    if (photos.length > 1) {
      const box = $('heroSlides');
      box.innerHTML = photos.map((p, i) => `<img src="${esc(p.src)}" alt="${esc(p.alt || '')}"${i ? ' loading="lazy"' : ' class="on"'}>`).join('');
      const slides = [...box.children];
      box.closest('.hero').insertAdjacentHTML('beforeend', `<div class="hero-dots">${photos.map((_, i) => `<button aria-label="Show photo ${i + 1}"${i ? '' : ' class="on"'}></button>`).join('')}</div>`);
      const dots = [...document.querySelectorAll('.hero-dots button')];
      let cur = 0, timer;
      const go = k => {
        slides[cur].classList.remove('on'); dots[cur].classList.remove('on');
        cur = (k + slides.length) % slides.length;
        slides[cur].loading = 'eager';
        slides[cur].classList.add('on'); dots[cur].classList.add('on');
        slides[(cur + 1) % slides.length].loading = 'eager';
      };
      const start = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
      dots.forEach((d, i) => d.addEventListener('click', () => { go(i); start(); }));
      document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : start());
      slides[1].loading = 'eager';
      start();
    }

    const t = TICKER.map(x => `<span>${esc(x)}</span>`).join('');
    $('ticker').innerHTML = t + t + t + t;
    $('homeNews').innerHTML = NEWS.slice(0, 3).map(card).join('');
    const R = RESULTS[0];
    if (R) {
      $('homeResults').innerHTML = `
        <div class="fade"><div class="k">Season review</div><h2 style="margin-top:14px">${esc(R.season)}</h2>
          <a class="btn white cta" href="/results">Full results</a></div>
        <div class="fade"><div class="k">Championship</div><b>${ord(R.position).toUpperCase()}</b></div>
        <div class="fade band-stats">${R.stats.map(s => `<div><b>${esc(s.n)}</b><div class="k">${esc(s.l)}</div></div>`).join('')}</div>`;
    }
    $('homeGallery').innerHTML = galleryGrid(GALLERY.slice(0, 4), 'strip');
    lightbox(GALLERY.slice(0, 4));
  }

  if (page === 'news') {
    $('newsAll').innerHTML = NEWS.map(card).join('');
  }

  if (page === 'article') {
    /* Story content is pre-built into the page by build.js; just fill "More news" */
    const id = document.body.dataset.id;
    $('more').innerHTML = NEWS.filter(x => x.id !== id).slice(0, 3).map(card).join('');
  }

  if (page === 'results') {
    $('seasons').innerHTML = RESULTS.map(season).join('');
  }

  if (page === 'schedule') {
    $('schedTitle').textContent = SCHEDULE_TITLE;
    $('schedBody').innerHTML = !SCHEDULE.length
      ? `<div class="soon fade"><h2>Coming soon</h2><p>The calendar will be published here as soon as it's confirmed. Follow on Instagram to be the first to know.</p><a class="btn dark" href="${IG}" target="_blank" rel="noopener">Follow @benstewartracing</a></div>`
      : (() => {
          const today = new Date(); today.setHours(0, 0, 0, 0);
          const done = s => s.end && new Date(s.end + 'T23:59:59') < today;
          const next = SCHEDULE.findIndex(s => !done(s));
          return `<ul class="sched fade">${SCHEDULE.map((s, i) => `<li class="${done(s) ? 'past' : ''}${i === next ? ' next' : ''}"><div class="d">${esc(s.dates)}</div><div class="e"><small>${esc(s.series)}${i === next ? ' · Next race' : ''}</small>${esc(s.event)}</div><div class="t">${esc(s.track)}</div></li>`).join('')}</ul>`
            + (typeof SCHEDULE_NOTE !== 'undefined' && SCHEDULE_NOTE ? `<p class="sched-note">${esc(SCHEDULE_NOTE)}</p>` : '');
        })();
  }

  if (page === 'about') {
    $('highlights').innerHTML = HIGHLIGHTS.map((h, i) => `<li${i === HIGHLIGHTS.length - 1 ? ' class="now"' : ''}><span class="yr">${esc(h.year)}</span><h3>${esc(h.title || h.text)}</h3>${h.title ? `<p>${esc(h.text)}</p>` : ''}</li>`).join('');
  }

  if (page === 'contact') {
    $('contactBody').innerHTML = `
      <div class="contact fade">
        <div class="c-main">
          <div class="k">Email</div>
          <a class="c-email" href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>
          <div class="c-actions">
            <a class="btn dark" href="mailto:${esc(EMAIL)}">Send an email</a>
            <button class="btn outline" id="copyEmail" type="button">Copy address</button>
          </div>
          <p class="c-note">Sponsorship, partnership, media and interview enquiries are all welcome.</p>
        </div>
        <div class="c-side">
          <div class="k">Follow</div>
          <a class="c-social" href="${IG}" target="_blank" rel="noopener">${igIcon}<span>Instagram<small>@benstewartracing</small></span></a>
          <a class="c-social" href="${FB}" target="_blank" rel="noopener">${fbIcon}<span>Facebook<small>Ben Stewart Racing</small></span></a>
        </div>
      </div>`;
    const cb = $('copyEmail');
    cb.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(EMAIL); cb.textContent = 'Copied'; }
      catch { cb.textContent = EMAIL; }
      setTimeout(() => { cb.textContent = 'Copy address'; }, 2500);
    });
  }

  if (page === 'gallery') {
    $('galleryAll').innerHTML = galleryGrid(GALLERY);
    lightbox(GALLERY);
  }

  /* ---------- Behaviour ---------- */
  const nav = $('nav');
  if (page === 'home') {
    const onScroll = () => nav.classList.toggle('solid', scrollY > innerHeight * .6);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  $('burger').addEventListener('click', () => nav.classList.toggle('open'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  document.querySelectorAll('.fade').forEach(el => io.observe(el));
})();
