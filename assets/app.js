/* Nuella UGC site behaviour. Content lives in assets/content.js. */
(function () {
  'use strict';
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var canHover = window.matchMedia('(hover: hover)').matches;
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var STATUS = { sample: 'Sample work', paid: 'Paid collaboration', gifted: 'Gifted product', 'in-production': 'In production' };
  var monthName = function (ym) {
    if (!ym) return '';
    var p = ym.split('-'); var d = new Date(+p[0], (+p[1] || 1) - 1, 1);
    return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
  };

  /* ---------- Socials and email ---------- */
  $$('[data-social]').forEach(function (a) {
    var s = S.socials && S.socials[a.dataset.social];
    if (s) { a.href = s.url; a.setAttribute('aria-label', a.textContent.trim() + ' ' + s.handle + ' (opens in a new tab)'); }
  });
  $$('[data-handle]').forEach(function (el) { var s = S.socials[el.dataset.handle]; if (s) el.textContent = s.handle; });
  var mailto = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Collaboration enquiry');
  $$('[data-email]').forEach(function (a) { a.href = mailto; });
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Nav ---------- */
  var nav = $('.nav'), toggle = $('.nav__toggle'), links = $('#navlinks');
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    links.classList.toggle('is-open', !open);
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); links.classList.remove('is-open'); }
  });
  var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Lazy video helpers ---------- */
  function loadSrc(v) { if (!v.src && v.dataset.src) { v.src = v.dataset.src; } }
  function playMuted(v) { loadSrc(v); v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  /* Hero phones: play muted loops only while on screen */
  var heroVideos = $$('.hero__reel video');
  if (!reduceMotion && !saveData && 'IntersectionObserver' in window) {
    var hio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) playMuted(en.target); else en.target.pause(); });
    }, { threshold: 0.35 });
    heroVideos.forEach(function (v) { hio.observe(v); });
  }
  $$('.hero__reel [data-open]').forEach(function (b) { b.addEventListener('click', function () { openViewer(b.dataset.open); }); });

  /* ---------- Filters ---------- */
  var work = S.work || [];
  var current = 'all';
  var filterBar = $('#filters');
  if (filterBar) (S.filters || []).forEach(function (f) {
    var count = f.id === 'all' ? work.length : work.filter(function (w) { return w.tags.indexOf(f.id) > -1; }).length;
    if (!count) return;
    var b = document.createElement('button');
    b.className = 'chip'; b.type = 'button'; b.dataset.filter = f.id;
    b.setAttribute('aria-pressed', f.id === 'all' ? 'true' : 'false');
    b.innerHTML = esc(f.label) + '<small>' + count + '</small>';
    b.addEventListener('click', function () { applyFilter(f.id); });
    filterBar.appendChild(b);
  });
  function applyFilter(id) {
    current = id;
    $$('.chip', filterBar).forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.filter === id)); });
    $$('.card').forEach(function (c) {
      var show = id === 'all' || c.dataset.tags.split(' ').indexOf(id) > -1;
      c.classList.toggle('is-hidden', !show);
    });
  }

  /* ---------- Cards ---------- */
  var grid = $('#grid') || $('#featured');
  var limit = grid && grid.dataset.limit ? +grid.dataset.limit : work.length;
  var playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12-7.5z"/></svg>';
  if (grid) work.slice(0, limit).forEach(function (w, i) {
    var li = document.createElement('li');
    li.className = 'card reveal';
    li.dataset.tags = w.tags.join(' ');
    var soon = w.status === 'in-production' || !w.video;
    var badgeCls = w.status === 'paid' ? ' badge--paid' : (soon ? ' badge--soon' : '');
    var media = soon
      ? '<div class="soon"><div class="soon__screen"><i></i><i></i><i></i><i></i></div><p>Coming soon</p></div>'
      : '<img src="' + esc(w.poster) + '" alt="" loading="lazy" decoding="async" width="540" height="960">' +
        (w.preview ? '<video muted loop playsinline preload="none" data-src="' + esc(w.preview) + '"></video>' : '') +
        '<span class="card__play">' + playIcon + '</span>' +
        (w.duration ? '<span class="card__dur">' + esc(w.duration) + '</span>' : '');
    li.innerHTML =
      '<button class="card__btn" type="button" data-id="' + esc(w.id) + '" aria-label="' + esc((soon ? 'Read about ' : 'Play ') + w.title + ', ' + w.format + ', ' + (STATUS[w.status] || '')) + '">' +
        '<div class="card__media">' + media + '<span class="badge' + badgeCls + '">' + esc(STATUS[w.status] || '') + '</span></div>' +
        '<p class="card__num">' + String(i + 1).padStart(2, '0') + '</p>' +
        '<h3 class="card__title">' + esc(w.title) + '</h3>' +
        '<p class="card__meta">' + esc(w.category) + ' &middot; ' + esc(w.format) + '</p>' +
        '<p class="card__summary">' + esc(w.summary) + '</p>' +
      '</button>';
    grid.appendChild(li);
    var btn = $('.card__btn', li), v = $('video', li);
    btn.addEventListener('click', function () { openViewer(w.id); });
    if (v && canHover && !reduceMotion) {
      btn.addEventListener('mouseenter', function () { li.classList.add('is-playing'); playMuted(v); });
      btn.addEventListener('mouseleave', function () { li.classList.remove('is-playing'); v.pause(); });
    }
  });
  /* Touch screens: play the preview of the card most in view */
  if (!canHover && !reduceMotion && !saveData && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = $('video', en.target); if (!v) return;
        if (en.intersectionRatio > 0.75) { en.target.classList.add('is-playing'); playMuted(v); }
        else { en.target.classList.remove('is-playing'); v.pause(); }
      });
    }, { threshold: [0, 0.75, 1] });
    $$('.card').forEach(function (c) { cio.observe(c); });
  }

  /* ---------- Photos ---------- */
  var strip = $('#photos');
  if (strip) (S.photos || []).forEach(function (p) {
    var f = document.createElement('figure');
    f.innerHTML = '<img src="' + esc(p.src) + '-sm.webp" srcset="' + esc(p.src) + '-sm.webp 482w, ' + esc(p.src) + '.webp 1054w" sizes="(max-width:860px) 60vw, 300px" alt="' + esc(p.alt) + '" loading="lazy" decoding="async" width="482" height="640">';
    strip.appendChild(f);
  });

  /* ---------- FAQ ---------- */
  var faq = $('#faqList');
  if (faq) (S.faq || []).forEach(function (f, i) {
    var d = document.createElement('details');
    d.className = 'reveal';
    if (i === 0) d.open = true;
    d.innerHTML = '<summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p>';
    faq.appendChild(d);
  });

  /* ---------- Viewer ---------- */
  var dlg = $('#viewer'), media = $('#viewerMedia'), lastFocus = null, curIdx = 0;
  var NOTE_LABELS = { hook: 'The hook', approach: 'The approach', integration: 'Product integration', audience: 'Made for', craft: 'Craft' };
  function visibleItems() { return work.filter(function (w) { return current === 'all' || w.tags.indexOf(current) > -1; }); }
  function openViewer(id) {
    if (!dlg) { location.href = 'work.html#' + id; return; }
    var list = visibleItems();
    curIdx = list.findIndex(function (w) { return w.id === id; });
    if (curIdx < 0) { list = work; curIdx = work.findIndex(function (w) { return w.id === id; }); applyFilter('all'); }
    if (!dlg.open) { lastFocus = document.activeElement; }
    fill(list[curIdx]);
    if (!dlg.open) {
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      document.documentElement.style.overflow = 'hidden';
    }
    $('#viewerClose').focus();
  }
  function fill(w) {
    media.innerHTML = '';
    if (w.video) {
      var v = document.createElement('video');
      v.controls = true; v.playsInline = true; v.preload = 'metadata';
      v.poster = w.poster || ''; v.src = w.video;
      v.setAttribute('aria-label', w.title);
      media.appendChild(v);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    } else {
      media.innerHTML = '<div class="soon"><div class="soon__screen"><i></i><i></i><i></i><i></i></div><p>In production. Check back soon.</p></div>';
    }
    $('#viewerMeta').textContent = [STATUS[w.status], w.category, w.format, monthName(w.date)].filter(Boolean).join('  /  ');
    $('#viewerTitle').textContent = w.title;
    $('#viewerProduct').textContent = w.product;
    $('#viewerSummary').textContent = w.summary;
    var notes = $('#viewerNotes'); notes.innerHTML = '';
    Object.keys(NOTE_LABELS).forEach(function (k) {
      if (!w.notes || !w.notes[k]) return;
      var d = document.createElement('div');
      d.innerHTML = '<dt>' + NOTE_LABELS[k] + '</dt><dd>' + esc(w.notes[k]) + '</dd>';
      notes.appendChild(d);
    });
    if (w.social) {
      var s = document.createElement('div');
      s.innerHTML = '<dt>Posted</dt><dd><a href="' + esc(w.social) + '" target="_blank" rel="noopener">Watch it on ' + (/instagram\.com/.test(w.social) ? 'Instagram' : 'TikTok') + '</a></dd>';
      notes.appendChild(s);
    }
  }
  function closeViewer() {
    var v = $('video', media); if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    media.innerHTML = '';
    if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function step(dir) {
    var list = visibleItems(); if (!list.length) return;
    curIdx = (curIdx + dir + list.length) % list.length;
    fill(list[curIdx]);
  }
  if (dlg) {
  $('#viewerClose').addEventListener('click', closeViewer);
  $('#prevItem').addEventListener('click', function () { step(-1); });
  $('#nextItem').addEventListener('click', function () { step(1); });
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeViewer(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('viewer__inner')) closeViewer(); });
  document.addEventListener('keydown', function (e) {
    if (!dlg.open) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  }

  /* ---------- Social embeds (official scripts, loaded on tap) ---------- */
  var loadBtn = $('#loadEmbeds');
  if (loadBtn) loadBtn.addEventListener('click', function () {
    var g = $('#embedsGrid');
    var posts = S.socialPosts || {};
    (posts.tiktok || []).forEach(function (url) {
      var id = (url.match(/video\/(\d+)/) || [])[1]; if (!id) return;
      var q = document.createElement('blockquote');
      q.className = 'tiktok-embed'; q.setAttribute('cite', url); q.dataset.videoId = id;
      q.innerHTML = '<section><a href="' + esc(url) + '" target="_blank" rel="noopener">Watch on TikTok</a></section>';
      g.appendChild(q);
    });
    (posts.instagram || []).forEach(function (url) {
      var q = document.createElement('blockquote');
      q.className = 'instagram-media'; q.dataset.instgrmPermalink = url; q.dataset.instgrmVersion = '14';
      q.innerHTML = '<a href="' + esc(url) + '" target="_blank" rel="noopener">View on Instagram</a>';
      g.appendChild(q);
    });
    if ((posts.tiktok || []).length) addScript('https://www.tiktok.com/embed.js');
    if ((posts.instagram || []).length) addScript('https://www.instagram.com/embed.js');
    loadBtn.remove();
  });
  function addScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.body.appendChild(s); }

  /* ---------- Enquiry form ---------- */
  var form = $('#enquiry'), status = $('#formStatus'), thanks = $('#thanks');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form__status'; status.textContent = '';
    var bad = null;
    $$('[required]', form).forEach(function (el) {
      var ok = el.value.trim() !== '' && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !bad) bad = el;
    });
    if (bad) { status.className = 'form__status is-error'; status.textContent = 'Please fill in the highlighted fields.'; bad.focus(); return; }
    if (form.botcheck.checked) return;

    var fd = new FormData(form);
    var types = fd.getAll('content_type').join(', ');
    var data = {
      'Brand': fd.get('brand'), 'Contact name': fd.get('name'), 'Email': fd.get('email'),
      'Website or handle': fd.get('website'), 'Product or service': fd.get('product'),
      'Campaign goal': fd.get('goal'), 'Content type': types, 'Deliverables': fd.get('deliverables'),
      'Timeline': fd.get('timeline'), 'Budget': fd.get('budget'), 'Message': fd.get('message')
    };
    var btn = $('button[type=submit]', form);

    if (!S.web3formsKey) {
      /* No form service connected yet: open the visitor's email app, pre-filled */
      var body = Object.keys(data).map(function (k) { return k + ': ' + (data[k] || '-'); }).join('\n');
      window.location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Collaboration enquiry: ' + data['Brand']) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Your email app should open with your brief filled in. Press send there to reach me.';
      return;
    }
    btn.disabled = true; btn.textContent = 'Sending...';
    var payload = Object.assign({
      access_key: S.web3formsKey,
      subject: 'New UGC enquiry: ' + data['Brand'],
      from_name: 'Nuella UGC site',
      replyto: data['Email'],
      botcheck: ''
    }, data);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (!res.success) throw new Error(res.message || 'Failed');
      form.reset(); form.hidden = true; thanks.hidden = false; thanks.focus();
    }).catch(function () {
      status.className = 'form__status is-error';
      status.innerHTML = 'Sorry, that didn\'t send. Please <a href="' + mailto + '">email me directly</a>.';
    }).then(function () { btn.disabled = false; btn.textContent = 'Send enquiry'; });
  });
  if (form) $('#again').addEventListener('click', function () { thanks.hidden = true; form.hidden = false; $('#f-brand').focus(); });

  /* Open a video straight from a link like work.html#ringlight */
  var hashId = decodeURIComponent(location.hash.slice(1));
  if (dlg && hashId && work.some(function (w) { return w.id === hashId; })) { setTimeout(function () { openViewer(hashId); }, 300); }

  /* ---------- Scroll reveal ---------- */
  var reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) { reveals.forEach(function (r) { r.classList.add('in'); }); }
  else {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (r) { rio.observe(r); });
  }
})();
