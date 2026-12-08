/* main.js -- renders the page from window.SITE (content.js) and window.MEDIA_INDEX
   (media_index.js, written by tools/make_media.py). Plain browser JavaScript, works from file:// too. */
(function () {
  'use strict';
  const S = window.SITE, MI = window.MEDIA_INDEX || {};
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => Array.from(r.querySelectorAll(q));
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
    return e;
  }
  const fmtTime = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const fmtX = x => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : String(+x.toFixed(2))) + '×';
  const V = (kind, id) => kind === 'teaser' ? 'assets/video/teaser.mp4' : `assets/video/${kind}/${id}.mp4`;
  const P = (kind, id) => kind === 'teaser' ? 'assets/img/poster/teaser.jpg' : `assets/img/poster/${kind}/${id}.jpg`;
  const info = (kind, id) => MI[`${kind}:${id}`] || {};
  /* speed copies made by tools/make_media.py ("fast" in the media index): <id>_<x>x.mp4 plays the clip x times faster */
  const fastFiles = (kind, id) => { const m = info(kind, id); return (m.fast || []).map(x => ({ src: V(kind, id).replace(/\.mp4$/, '_' + x + 'x.mp4'), base: x * (m.speed || 1) })); };
  const taskById = id => S.tasks.find(t => t.id === id);
  /* total real-time length of the uncut session recordings, in minutes */
  const uncutMinutes = () => Math.round(Object.entries(MI).filter(([k]) => k.startsWith('uncut:')).reduce((a, [, v]) => a + v.duration * (v.speed || 1), 0) / 60);

  const ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5v2H6v3zm10-5h5v5h-2V6h-3zM6 15v3h3v2H4v-5zm12 0h2v5h-5v-2h3z"/></svg>',
    memory: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    retry: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.4-2.1L8 15"/></svg>',
    people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.2A6.5 6.5 0 0 1 21.5 20"/></svg>',
    light: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg>',
    flash: '<svg viewBox="0 0 24 24"><path d="M8 3h8l-1.5 5h-5z"/><path d="M9.5 8h5v13h-5z"/><path d="M12 12v3"/></svg>',
    swatch: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l4.2-1L19 8.2 15.8 5 5 15.8z"/><path d="M13.8 7l3.2 3.2"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24"><path d="M3.5 9.5h3.8L12 5.6v12.8l-4.7-3.9H3.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24"><path d="M3.5 9.5h3.8L12 5.6v12.8l-4.7-3.9H3.5z"/><path d="M15.5 9.2a4.2 4.2 0 0 1 0 5.6M18.2 6.6a8 8 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  /* ------------------------------------------------------------------ player */
  const autoObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) { ensureSrc(v); if (!REDUCED && v.dataset.autoplay === 'visible') safePlay(v); }
      else if (!v.paused) v.pause();
    }
  }, { threshold: 0.3 }) : null;
  function ensureSrc(v) { if (v.dataset.src && v.getAttribute('src') !== v.dataset.src) { v.src = v.dataset.src; } }
  function safePlay(v) {
    if (v.dataset.sound !== 'on') v.muted = true;
    const p = v.play();
    if (p && p.catch) p.catch(() => {
      if (v.muted) return;
      v.muted = true; v.dataset.sound = '';
      const q = v.play(); if (q && q.catch) q.catch(() => {});
    });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) $$('video').forEach(v => v.pause()); });

  // every robot video carries the same tag: where it was filmed, that the robot acts on its own, and the playback speed
  const SPEED_PREFIX = 'Recorded gameplay · ';
  function speedLabel(x) { return SPEED_PREFIX + fmtX(x); }
  const speedHTML = x => '<span class="pre">' + SPEED_PREFIX + '</span><span class="spd">' + fmtX(x) + '</span>';

  /* Robot videos are stored in real time and play at 10x by default; viewers can switch to 4x or 1x. Each speed has
     its own pre-made copy where the media index lists one (see `files` below). Times on the bar are always real time. `base` is the speed-up baked into a file (1 = real time;
     null = a video with its own labels, such as the teaser and the code videos, which play as they are). */
  const RATES = [1, 4, 10], DEFAULT_RATE = 10;
  const TASK_RATES = [1, 5, 20], TASK_RATE = 20;       // the real-world task section: grid at 20x, window at 1x, 5x or 20x

  function createPlayer(host, opts) {
    const o = Object.assign({ loop: true, autoplay: 'visible', rates: RATES, rate: DEFAULT_RATE, controls: true, sound: false,
                              soundOnPlay: false, autohide: false }, opts);
    const root = el('div', { class: 'player paused' + (o.contain ? ' contain' : '') + (o.autohide ? ' autohide' : '') });
    const video = el('video', { muted: true, playsinline: true, preload: 'none' });
    video.muted = true; video.loop = o.loop;
    const tag = el('span', { class: 'tag' });
    const overlay = el('button', { class: 'play-overlay', type: 'button', 'aria-label': 'Play', html: '<span>' + ICON.play + '</span>' });
    const pp = el('button', { type: 'button', 'aria-label': 'Play', html: ICON.play });
    const fill = el('div', { class: 'fill' });
    const bar = el('div', { class: 'bar', role: 'slider', 'aria-label': 'Seek', tabindex: '0' }, fill);
    const time = el('span', { class: 'time' }, '0:00');
    const rates = el('div', { class: 'rates', role: 'group', 'aria-label': 'Playback speed' });
    const fs = el('button', { type: 'button', 'aria-label': 'Full screen', html: ICON.full });
    const controls = el('div', { class: 'controls' }, pp, bar, time, rates, fs);
    root.append(video, tag, overlay);
    if (o.controls) root.append(controls);
    if (o.sound) {
      // the video starts muted (browsers only autoplay silent video); this button turns its own sound on and off
      const sb = el('button', { class: 'sound-pill', type: 'button' });
      const paint = () => {
        const on = !video.muted;
        root.classList.toggle('unmuted', on);
        sb.innerHTML = (on ? ICON.soundOn : ICON.soundOff) + '<span>' + (on ? 'Sound on' : 'Turn sound on') + '</span>';
        sb.setAttribute('aria-label', on ? 'Mute' : 'Turn sound on'); sb.setAttribute('aria-pressed', on);
      };
      sb.addEventListener('click', e => {
        e.stopPropagation();
        const on = video.muted;
        video.dataset.sound = on ? 'on' : '';
        video.muted = !on;
        if (on) { video.volume = 1; if (video.paused) { ensureSrc(video); safePlay(video); } }
      });
      video.addEventListener('volumechange', paint);
      root.append(sb); paint();
    }
    host.innerHTML = ''; host.append(root);
    let base = 1, rate = 1, chosen = null, chapters = [], onTime = o.onTime || null;
    /* files: copies of the same recording with different speed-ups baked in ({src, base}, slowest first; the first is
       the clip itself). A speed button plays the fastest copy that is not faster than it, at playbackRate speed / base,
       which is 1 whenever a copy matches the button: Safari and phones drop frames when a 1x file is pushed to 4x-10x,
       and no browser plays a file faster than 16x. */
    let files = [{ src: null, base: 1 }], cur = 0;
    const K = () => (base == null ? 1 : files[cur].base) || 1;   // file seconds -> real seconds

    /* while the element swaps to another copy, its last frame stays on screen (no black or poster flash) and the box
       keeps its size; the still goes as soon as the new copy shows a frame at the same moment */
    const still = el('canvas', { class: 'still', 'aria-hidden': 'true' });
    root.insertBefore(still, video.nextSibling);
    let swap = null, swapTok = 0, stillTimer = 0;
    function hold() {
      if (video.videoWidth) video.style.aspectRatio = video.videoWidth + ' / ' + video.videoHeight;
      if (video.readyState < 2 || !video.videoWidth) return;
      try {
        still.width = video.videoWidth; still.height = video.videoHeight;
        still.getContext('2d').drawImage(video, 0, 0, still.width, still.height);
        still.classList.add('on');
        clearTimeout(stillTimer); stillTimer = setTimeout(release, 6000);   // never left up if the new copy stalls
      } catch (e) { release(); }
    }
    function release() { clearTimeout(stillTimer); still.classList.remove('on'); video.style.aspectRatio = ''; }
    function releaseAfterSeek() {
      video.addEventListener('seeked', () => {
        let done = false;
        const go = () => { if (!done) { done = true; release(); } };
        if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(go);
        setTimeout(go, 400);
      }, { once: true });
    }
    video.addEventListener('error', () => { swap = null; release(); });
    function useFile(k) {
      if (k === cur) return;
      const loaded = !!video.getAttribute('src');
      const real = swap ? swap.real : (video.currentTime || 0) * K(), playing = swap ? swap.playing : !video.paused;
      cur = k; video.dataset.src = files[k].src;
      if (!loaded) return;                                  // not fetched yet: the chosen copy loads when it first plays
      if (!swap) hold();
      swap = { real, playing };
      const tok = ++swapTok;
      // preload must allow fetching, or a paused element with preload="none" never reaches loadedmetadata
      video.preload = 'auto';
      video.addEventListener('loadedmetadata', () => {
        if (tok !== swapTok) return;                        // another speed was chosen meanwhile
        swap = null;
        releaseAfterSeek();
        video.currentTime = Math.min(real / K(), Math.max(0, (video.duration || 0) - 0.1));
        if (playing) safePlay(video);
      }, { once: true });
      video.src = files[k].src;
    }
    function applyRate() {
      let k = 0;
      if (base != null) files.forEach((f, i) => { if (f.base <= rate + 1e-6) k = i; });
      useFile(k);
      const r = base == null ? 1 : rate / K();
      video.defaultPlaybackRate = r; if (Math.abs(video.playbackRate - r) > 1e-6) video.playbackRate = r;
    }
    function setTag() {
      if (base == null) { tag.style.display = 'none'; return; }
      tag.style.display = ''; tag.innerHTML = '<span class="dot"></span>' + speedHTML(rate);
    }
    function buildRates() {
      rates.innerHTML = '';
      const xs = o.rates && base != null ? o.rates.filter(x => x >= base - 1e-6) : [];
      rates.style.display = xs.length > 1 ? '' : 'none';
      for (const x of xs) {
        rates.append(el('button', { type: 'button', class: Math.abs(x - rate) < 1e-6 ? 'on' : '', 'aria-pressed': String(Math.abs(x - rate) < 1e-6),
          onclick: ev => {
            ev.stopPropagation(); rate = chosen = x; applyRate(); setTag();
            $$('button', rates).forEach(b => { const on = b === ev.currentTarget; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
          } }, fmtX(x)));
      }
    }
    function marks() {
      $$('.mark', bar).forEach(m => m.remove());
      if (!chapters.length || !video.duration) return;
      for (const [t] of chapters) bar.append(el('i', { class: 'mark', style: `left:${(100 * t / (video.duration * K())).toFixed(2)}%` }));
    }
    function sync() {
      if (swap) return;                                     // keep showing the old position while a speed copy loads
      const d = video.duration || 0, t = video.currentTime || 0;
      fill.style.width = d ? (100 * t / d) + '%' : '0';
      time.textContent = fmtTime(t * K()) + ' / ' + fmtTime(d * K());
      if (onTime) onTime(t * K());
    }
    function setPaused(p) {
      root.classList.toggle('paused', p);
      pp.innerHTML = p ? ICON.play : ICON.pause; pp.setAttribute('aria-label', p ? 'Play' : 'Pause');
    }
    video.addEventListener('play', () => setPaused(false));
    video.addEventListener('pause', () => setPaused(true));
    video.addEventListener('timeupdate', sync);
    video.addEventListener('loadedmetadata', () => { applyRate(); sync(); marks(); });
    video.addEventListener('play', applyRate);
    const toggle = () => {
      ensureSrc(video);
      if (video.paused && o.soundOnPlay) { video.dataset.sound = 'on'; video.muted = false; video.volume = 1; }   // started by a click: play with sound
      video.paused ? safePlay(video) : video.pause();
    };
    overlay.addEventListener('click', toggle);
    pp.addEventListener('click', e => { e.stopPropagation(); toggle(); });
    video.addEventListener('click', toggle);
    function seekTo(clientX) {
      const r = bar.getBoundingClientRect(); const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      ensureSrc(video); if (video.duration) video.currentTime = f * video.duration;
    }
    let drag = false;
    bar.addEventListener('pointerdown', e => { drag = true; bar.setPointerCapture(e.pointerId); seekTo(e.clientX); });
    bar.addEventListener('pointermove', e => { if (drag) seekTo(e.clientX); });
    bar.addEventListener('pointerup', () => { drag = false; });
    bar.addEventListener('keydown', e => {
      if (!video.duration) return;
      const st = Math.max(2, video.duration / 50);
      if (e.key === 'ArrowRight') { video.currentTime = Math.min(video.duration, video.currentTime + st); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { video.currentTime = Math.max(0, video.currentTime - st); e.preventDefault(); }
    });
    fs.addEventListener('click', e => {
      e.stopPropagation();
      const t = root;
      if (document.fullscreenElement) document.exitFullscreen();
      else if (t.requestFullscreen) t.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    });
    if (autoObserver && o.autoplay === 'visible') { video.dataset.autoplay = 'visible'; autoObserver.observe(video); }

    const api = {
      root, video,
      set(src, poster, speed, chs, timeCb, defRate, fast) {
        video.pause();
        base = speed === undefined ? 1 : speed;
        // fast: faster copies of the same recording ({src, base}, one or a list)
        files = [{ src, base: base == null ? 1 : base }].concat(fast || []).sort((a, b) => a.base - b.base);
        cur = 0; swap = null; swapTok++; release();
        if (defRate) chosen = null;                    // a clip with its own starting speed
        rate = base == null ? 1 : Math.max(base, chosen != null ? chosen : (defRate || o.rate));
        chapters = chs || []; onTime = timeCb || o.onTime || null;
        if (video.getAttribute('src')) { video.removeAttribute('src'); video.load(); }
        video.dataset.src = src;
        applyRate();
        if (poster) video.poster = poster; else video.removeAttribute('poster');
        setTag(); buildRates(); fill.style.width = '0'; time.textContent = '0:00'; setPaused(true);
        $$('.mark', bar).forEach(m => m.remove());
      },
      play() { ensureSrc(video); safePlay(video); },
      pause() { video.pause(); },
      seek(t) { ensureSrc(video); const go = () => { video.currentTime = t / K(); safePlay(video); }; video.readyState >= 1 ? go() : video.addEventListener('loadedmetadata', go, { once: true }); },
      unload() { video.pause(); swap = null; swapTok++; release(); if (video.getAttribute('src')) { video.removeAttribute('src'); video.load(); } }
    };
    if (o.src) api.set(o.src, o.poster, o.speed, o.chapters, o.onTime);
    return api;
  }


  function nav() {
    // every entry is the section's own heading, word for word, with its number
    const R = $('#rail'), C = $('#contents-list');
    const secs = $$('main > section[data-nav]');
    secs.forEach(sec => {
      const h = $('h2', sec), n = $('.n', h), num = n ? n.textContent : '';
      const label = Array.from(h.childNodes).filter(c => !(c.nodeType === 1 && c.classList.contains('n'))).map(c => c.textContent).join('').trim();
      R.append(el('a', { href: '#' + sec.id, 'data-id': sec.id }, num ? el('span', { class: 'n' }, num) : null, el('span', { class: 't' }, label)));
      C.append(el('li', {}, el('a', { href: '#' + sec.id }, el('span', { class: 'n' }, num), label)));
    });
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) $$('a', R).forEach(a => a.classList.toggle('on', a.dataset.id === e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    secs.forEach(sec => io.observe(sec));
  }

  window.CounterPlayTemplate = { createPlayer, nav, ICON };
})();
