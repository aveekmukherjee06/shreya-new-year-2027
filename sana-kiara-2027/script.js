/* =====================================================================
   SANA · NEW YEAR 2027 — INTERACTIVE ENGINE
   Premiere Curtain · Gold Butterflies · Chubby Ragebait Meter · Kiara Era
===================================================================== */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  let tTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(tTimer);
    tTimer = setTimeout(() => el.classList.remove('show'), 2900);
  }

  // Champagne Sparks / Fireworks Canvas
  const canvas = $('#sparkCanvas');
  const ctx = canvas.getContext('2d');
  let parts = [];
  let raf = null;

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  function boom(x, y) {
    const cols = ['#F7DDA0', '#E8B45A', '#E87A5E', '#FFF8E8', '#F5A894'];
    for (let i = 0; i < 48; i++) {
      const a = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.2;
      const sp = 2 + Math.random() * 4.8;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, r: 1.8 + Math.random() * 2.2, c: cols[Math.floor(Math.random() * cols.length)] });
    }
  }
  function anim() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts = parts.filter((p) => p.life > 0.02);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.vx *= 0.985; p.life -= 0.013;
      ctx.globalAlpha = p.life; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (parts.length) raf = requestAnimationFrame(anim); else { raf = null; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  function sparks(n = 4) {
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        boom(canvas.width * (0.14 + Math.random() * 0.72), canvas.height * (0.14 + Math.random() * 0.42));
        if (!raf) anim();
      }, i * 240);
    }
  }

  // Gold & Coral Butterfly Shower
  const bfSvg = () => `
    <svg viewBox="0 0 64 52" width="100%" height="100%">
      <path d="M32 26 C18 2, 2 8, 8 26 C12 36, 24 38, 32 28 Z" fill="#F7DDA0" opacity="0.92"/>
      <path d="M32 26 C46 2, 62 8, 56 26 C52 36, 40 38, 32 28 Z" fill="#E87A5E" opacity="0.92"/>
      <path d="M32 28 C18 32, 12 48, 22 48 C28 48, 31 38, 32 30 Z" fill="#E8B45A"/>
      <path d="M32 28 C46 32, 52 48, 42 48 C36 48, 33 38, 32 30 Z" fill="#F5C3AC"/>
      <ellipse cx="32" cy="27" rx="2.2" ry="12" fill="#2D0A0A"/>
    </svg>`;

  function butterflyShower(count = 36) {
    const layer = $('#butterflyLayer');
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'bf-drop';
      const sz = 24 + Math.random() * 20;
      el.style.width = `${sz}px`; el.style.height = `${sz * 0.8}px`;
      el.style.left = `${Math.random() * 100}vw`;
      el.style.setProperty('--sway', `${(Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 48)}px`);
      el.style.animationDuration = `${3.8 + Math.random() * 3.1}s`;
      el.style.animationDelay = `${Math.random() * 0.9}s`;
      el.innerHTML = bfSvg();
      layer.appendChild(el);
      setTimeout(() => el.remove(), 8200);
    }
  }

  // Entry Curtain
  const entry = $('#premiereEntry');
  $('#openPremiereBtn')?.addEventListener('click', () => {
    entry.classList.add('open');
    document.body.classList.remove('locked');
    setTimeout(() => { sparks(5); butterflyShower(38); toast('Happy New Year 2027, Sana! 🦋✨'); }, 300);
  });
  $('#replayBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { entry.classList.remove('open'); document.body.classList.add('locked'); }, 300);
  });

  $('#navFlyBtn')?.addEventListener('click', () => { butterflyShower(34); toast('Golden butterflies for Sana! 🦋'); });
  $('#heroFlyBtn')?.addEventListener('click', () => { butterflyShower(42); toast('Kiara Era butterfly shower! 🦋'); });
  $('#finFlyBtn')?.addEventListener('click', () => { butterflyShower(44); toast('Happiest hok ei year ta tor jnno! 🦋'); });
  $('#navSparkBtn')?.addEventListener('click', () => sparks(3));
  $('#heroCheerBtn')?.addEventListener('click', () => { sparks(5); toast('Cheers to 2027, Sana! 🥂'); });
  $('#finCheerBtn')?.addEventListener('click', () => { sparks(7); butterflyShower(30); toast('Happy 2027, Sana! 🥂✨'); });

  // Drawer & Progress
  const secs = $$('.sec-track');
  const dl = $('#drawerLinks');
  secs.forEach((s) => {
    const a = document.createElement('a');
    a.href = `#${s.id}`; a.className = 'd-link';
    a.innerHTML = `<span>✦</span><span>${s.dataset.title}</span>`;
    a.addEventListener('click', closeD);
    dl.appendChild(a);
  });
  function openD() { $('#drawer').hidden = false; $('#drawerBg').hidden = false; $('#menuBtn').setAttribute('aria-expanded', 'true'); }
  function closeD() { $('#drawer').hidden = true; $('#drawerBg').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); }
  $('#menuBtn')?.addEventListener('click', openD);
  $('#drawerX')?.addEventListener('click', closeD);
  $('#drawerBg')?.addEventListener('click', closeD);

  const vis = new Set();
  const revObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.04 });
  $$('.reveal').forEach((el) => revObs.observe(el));
  const trkObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { vis.add(e.target.id); $('#navFill').style.width = `${Math.round((vis.size / secs.length) * 100)}%`; }
  }), { threshold: 0.22 });
  secs.forEach((s) => trkObs.observe(s));

  // Countdown + Days since 2024
  const target = new Date('2027-01-01T00:00:00+05:30').getTime();
  const metDate = new Date('2024-01-01T00:00:00+05:30').getTime();
  $('#daysSince2024').textContent = `${Math.floor((Date.now() - metDate) / 86400000)}+`;
  function tick() {
    let diff = target - Date.now();
    if (diff <= 0) {
      $('#cdHead').innerHTML = `Welcome to <span class="it-serif gold-grad">2027</span>, Sana! 🦋`;
      $('#cdSub').textContent = 'Time officially thriving inside the new year:';
      diff = Math.abs(diff);
    }
    $('#cdD').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    $('#cdH').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    $('#cdM').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    $('#cdS').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);

  // Message Controls
  const sheet = $('#letterSheet');
  $('#sealBtn')?.addEventListener('click', () => sheet.classList.toggle('sealed'));
  sheet?.addEventListener('click', () => { if (sheet.classList.contains('sealed')) sheet.classList.remove('sealed'); });
  $('#hlBtn')?.addEventListener('click', (e) => {
    const on = sheet.classList.toggle('hl-on');
    e.currentTarget.classList.toggle('active', on);
  });
  $('#stampBtn')?.addEventListener('click', (e) => { e.stopPropagation(); butterflyShower(20); toast('Sealed for Sana · Happiest 2027! 💛'); });

  // Chubby Ragebait Meter
  const rageStages = [
    { e: '😇', t: 'Completely Innocent Mode', m: 'Zero ragebait detected... for now.' },
    { e: '😏', t: 'Wait... Did I Just?', m: 'Okay okay maybe a tiny "chubby" slipped out.' },
    { e: '🤨', t: 'Sana Side-Eye Activated', m: 'Warning: incoming dramatic glare in 3... 2... 1...' },
    { e: '😤', t: 'Full Chubby Ragebait Achieved!', m: '"CHUBBY" — RUN immediately before slippers fly! 😄' },
    { e: '😂', t: 'Mission Successful (Still Friends)', m: 'Jk jk you know you\'re iconic — peace treaty available below!' }
  ];
  let taps = 0;
  function updateRage() {
    const pct = Math.min(100, taps * 25);
    const st = rageStages[Math.min(taps, rageStages.length - 1)];
    $('#rageEmoji').textContent = st.e;
    $('#rageTitle').textContent = st.t;
    $('#rageMsg').textContent = st.m;
    $('#rageFill').style.width = `${pct}%`;
    $('#ragePct').textContent = `${pct}%`;
    $('#rageTaps').textContent = taps;
    $('#rageEmoji').style.transform = `scale(${1 + pct / 380})`;
  }
  $('#rageBtn')?.addEventListener('click', () => {
    taps++;
    updateRage();
    if (taps === 4) sparks(2);
  });
  $('#peaceBtn')?.addEventListener('click', () => {
    taps = 0;
    updateRage();
    butterflyShower(18);
    toast('Peace treaty accepted! Momos & chai owed 😄');
  });

  // Open-When Modal
  const notes = {
    past: ['When You Remember 2026 Stuff 🕊️', 'Ja kichu hoyeche ager bochor ota ar mone koris na. You survived it, you grew stronger, and 2027 owes you softer days. Leave the weight behind — walk forward light.'],
    kiara: ['When You Need Kiara Energy 🎬', 'Chin up, main character! Your Kiara journey is still on and honestly the best scenes haven\'t even been shot yet. Keep shining at your own pace.'],
    mad: ['When I Called You Chubby Again 😤', 'Okay first of all — you know it\'s 100% friendly ragebait since 2024! Second of all — claim a free coffee/momo coupon below and call it even.'],
    stress: ['When Life Feels Overwhelming ☕', 'Pause, breathe, drink some water. You don\'t have to solve everything tonight. One tiny step at a time — and you can always ping me to vent.'],
    win: ['When Something Awesome Happens 🥂', 'YESSS SANA!! Dance around the room, screenshot it, treat yourself, and tell me immediately so I can hype you properly!'],
    always: ['When You Wonder If I\'m Around 🤝', 'Friends since 2024, still right here in 2027. No fake energy, no disappearing act — always rooting for your happiness.']
  };
  const mBg = $('#modalBg');
  function closeM() { mBg.hidden = true; $('#modalBody').innerHTML = ''; }
  $('#modalX')?.addEventListener('click', closeM);
  mBg?.addEventListener('click', (e) => { if (e.target === mBg) closeM(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeM(); closeD(); } });
  $$('.env-btn').forEach((b) => b.addEventListener('click', () => {
    const [t, body] = notes[b.dataset.k];
    $('#modalBody').innerHTML = `<span class="mono sm-gold" style="color:#A84A3A;">OPEN-WHEN NOTE</span><h3 style="font-size:1.75rem;margin:0.45rem 0 0.85rem;color:#2D0A0A;">${t}</h3><p style="color:#5D3A3A;font-size:1.03rem;line-height:1.75;">${body}</p><p class="hand" style="font-size:1.5rem;color:#A84A3A;margin:1rem 0 0;">— Here since 2024 🦋</p>`;
    mBg.hidden = false;
  }));

  // Spin Wheel
  const slices = [
    { label: 'Momos Treat', c: '#E8B45A', t: '#2D0A0A', d: 'Official ragebait compensation — plate of hot momos on me!' },
    { label: 'Chai & Gossip', c: '#E87A5E', t: '#1C0E0A', d: 'Full catch-up session with zero distractions.' },
    { label: 'Dessert Hunt', c: '#FDF8F3', t: '#2D0A0A', d: 'Ice cream, cake, or pastry — dealer\'s choice!' },
    { label: 'Movie Hangout', c: '#6B2020', t: '#F7DDA0', d: 'Popcorn + dramatic Bollywood commentary mandatory.' },
    { label: 'Evening Walk', c: '#F7DDA0', t: '#2D0A0A', d: 'Fresh air, good music, and leaving 2026 stress behind.' },
    { label: 'Café Hopping', c: '#DC856D', t: '#FFF9F6', d: 'Pick a cute aesthetic spot and vibe for hours.' },
    { label: 'No Ragebait Day', c: '#9CCBB3', t: '#2D0A0A', d: 'Rare legendary coupon — 24 full hours of zero teasing!' },
    { label: 'Surprise Plan', c: '#4A1515', t: '#F7DDA0', d: 'Spontaneous memory unlocked in 2027.' }
  ];
  const wSvg = $('#sanaWheel');
  const cx = 180, cy = 180, r = 172, step = (2 * Math.PI) / slices.length;
  slices.forEach((sl, i) => {
    const a1 = i * step - Math.PI / 2, a2 = a1 + step, mid = (a1 + a2) / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const tx = cx + r * 0.62 * Math.cos(mid), ty = cy + r * 0.62 * Math.sin(mid);
    let deg = (mid * 180) / Math.PI;
    if (Math.cos(mid) < 0) deg += 180;
    wSvg.innerHTML += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${sl.c}" stroke="#2D0A0A" stroke-width="2"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${sl.t}" font-family="Plus Jakarta Sans, sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg.toFixed(1)}, ${tx.toFixed(1)}, ${ty.toFixed(1)})">${sl.label}</text>`;
  });
  let ang = 0, spin = false;
  function doSpin() {
    if (spin) return;
    spin = true;
    const pick = Math.floor(Math.random() * slices.length);
    const sd = 360 / slices.length;
    ang += 5 * 360 + ((360 - (pick * sd + sd / 2) - (ang % 360) + 360) % 360);
    wSvg.style.transform = `rotate(${ang}deg)`;
    setTimeout(() => {
      spin = false;
      $('#wTitle').textContent = slices[pick].label;
      $('#wDesc').textContent = slices[pick].d;
      sparks(2);
    }, 4250);
  }
  $('#spinBtn')?.addEventListener('click', doSpin);
  $('#spinBtn2')?.addEventListener('click', doSpin);

  // Bucket List
  const bItems = [
    'Completely forget every rough moment of 2026',
    'Keep the Kiara journey rolling at full glow',
    'Collect at least one owed momos/chai treat',
    'Hit a personal milestone and celebrate loud',
    'Protect peace & cut out unnecessary stress',
    'Laugh till stomach hurts at least 50 times',
    'Take a spontaneous mini outing in 2027',
    'Hit 3+ years of friendship still going strong!'
  ];
  let bState = store.get('sana_bucket_2027_kiara', []);
  function renderB() {
    const g = $('#bGrid'); g.innerHTML = '';
    bItems.forEach((t, i) => {
      const done = bState.includes(i);
      const b = document.createElement('button');
      b.className = `b-item ${done ? 'done' : ''}`;
      b.innerHTML = `<span class="b-box">${done ? '✓' : ''}</span><span>${t}</span>`;
      b.addEventListener('click', () => {
        if (bState.includes(i)) bState = bState.filter((x) => x !== i); else bState.push(i);
        store.set('sana_bucket_2027_kiara', bState); renderB();
      });
      g.appendChild(b);
    });
    $('#bDone').textContent = bState.length;
  }
  renderB();
  $('#resetBucket')?.addEventListener('click', () => { bState = []; store.set('sana_bucket_2027_kiara', bState); renderB(); toast('Checklist reset!'); });

  // Coupons (with Undo & Reset built in!)
  const cList = [
    { id: 'sa1', code: 'TOKEN 01', t: '24h Zero Ragebait Pass', d: 'No calling you chubby for one whole day. Rare myth-tier card.' },
    { id: 'sa2', code: 'TOKEN 02', t: 'Free Momos / Snack', d: 'Direct compensation for 2024–2026 teasing.' },
    { id: 'sa3', code: 'TOKEN 03', t: 'Genuine Apology', d: 'Instant sincere sorry whenever jokes go a tiny bit too far.' },
    { id: 'sa4', code: 'TOKEN 04', t: 'Kiara Hype Session', d: 'Full pep talk reminding you why you\'re unstoppable.' },
    { id: 'sa5', code: 'TOKEN 05', t: 'Emergency Chai Break', d: 'Anytime you just need a good laugh and fresh air.' },
    { id: 'sa6', code: 'TOKEN 06', t: 'Always-On Friend', d: 'Valid all of 2027 and beyond — since 2024 strong.' }
  ];
  let cState = store.get('sana_coupons_2027_kiara', []);
  function renderC() {
    const g = $('#cGrid'); g.innerHTML = '';
    cList.forEach((c) => {
      const done = cState.includes(c.id);
      const card = document.createElement('div');
      card.className = `c-card ${done ? 'done' : ''}`;
      card.innerHTML = `${done ? '<span class="c-stamp">CLAIMED ✓</span>' : ''}<div><span class="mono tag-g">${c.code}</span><h3>${c.t}</h3><p>${c.d}</p></div><button class="btn-${done ? 'outline' : 'gold'} btn-sm">${done ? '↺ Make Available Again' : 'Redeem Coupon'}</button>`;
      card.querySelector('button').addEventListener('click', () => {
        if (done) { cState = cState.filter((x) => x !== c.id); toast(`"${c.t}" is available again!`); }
        else { cState.push(c.id); butterflyShower(16); toast(`"${c.t}" claimed! Screenshot for proof 😄`); }
        store.set('sana_coupons_2027_kiara', cState); renderC();
      });
      g.appendChild(card);
    });
  }
  renderC();
  $('#resetCoupons')?.addEventListener('click', () => { cState = []; store.set('sana_coupons_2027_kiara', cState); renderC(); toast('All coupons reset!'); });

  // Quiz
  const qData = [
    { q: 'Which year did this legendary friendship start?', o: ['2026', '2024', '1999', 'Tomorrow'], a: 1, f: '2024 gang forever! Still going strong.' },
    { q: 'What is the official status of Sana\'s Kiara journey?', o: ['Cancelled', 'Paused', 'Still ON & thriving', 'Maybe later'], a: 2, f: 'Still ON — best chapters arriving in 2027!' },
    { q: 'What word triggers instant friendly ragebait?', o: ['Homework', 'Chubby 😄', 'Broccoli', 'WiFi'], a: 1, f: 'Instant reaction unlocked every single time!' },
    { q: 'What should Sana do with rough stuff from ager bochor (2026)?', o: ['Replay it daily', 'Ota ar mone koris na!', 'Frame it', 'Email it'], a: 1, f: 'Leave it behind — 2027 is for pure happiness!' },
    { q: 'What if a coupon is accidentally redeemed?', o: ['Tough luck', 'Click Make Available Again', 'Restart laptop', 'Cry'], a: 1, f: 'Instant Undo built right in!' }
  ];
  let qi = 0, qs = 0;
  function renderQ() {
    const box = $('#quizBox');
    if (qi >= qData.length) {
      box.innerHTML = `<div class="center"><div style="font-size:3rem;">${qs >= 4 ? '🦋' : '✨'}</div><h3>Score: ${qs} / ${qData.length}</h3><p class="ink-muted" style="margin:0.6rem 0 1.2rem;">${qs === 5 ? 'Absolute perfection — Kiara crown yours!' : 'Solid score — extra momo treat unlocked!'}</p><button class="btn-gold" id="reQ">Play Again</button></div>`;
      $('#reQ').addEventListener('click', () => { qi = 0; qs = 0; renderQ(); });
      if (qs >= 4) butterflyShower(22);
      return;
    }
    const it = qData[qi];
    box.innerHTML = `<span class="mono sm-gold" style="color:#A84A3A;">Q ${qi + 1} / ${qData.length} · SCORE ${qs}</span><div class="q-t">${it.q}</div><div class="q-opts">${it.o.map((x, i) => `<button class="q-opt" data-i="${i}">${x}</button>`).join('')}</div><div class="q-fb" id="qFb" hidden></div>`;
    $$('.q-opt', box).forEach((b) => b.addEventListener('click', () => {
      const p = Number(b.dataset.i);
      const all = $$('.q-opt', box);
      all.forEach((x) => (x.disabled = true));
      if (p === it.a) { b.classList.add('ok'); qs++; } else { b.classList.add('no'); all[it.a].classList.add('ok'); }
      const fb = $('#qFb', box); fb.hidden = false;
      fb.innerHTML = `<strong>${p === it.a ? 'Boom!' : 'Close!'}</strong> ${it.f}<div style="margin-top:0.75rem;"><button class="btn-gold btn-sm" id="nxQ">${qi === qData.length - 1 ? 'See Score' : 'Next →'}</button></div>`;
      $('#nxQ').addEventListener('click', () => { qi++; renderQ(); });
    }));
  }
  renderQ();

  // Hype Mirror
  const hypes = [
    'Sana, your comeback era in 2027 is going to make jaws drop.',
    'Ja kichu hoyeche, you handled it like an absolute queen.',
    'Friends since 2024 and you still haven\'t lost that spark.',
    'Your smile genuinely makes chaotic days way lighter.',
    'The Kiara journey isn\'t a joke — you\'re built for big wins.',
    'Even when I ragebait you, you know you\'re genuinely appreciated!',
    'Soft days, loud laughs, and proud moments are heading your way.',
    'Keep shining without apologizing to anybody.',
    'Happiest hok ei year ta tor jnno, every single day.',
    'You\'re way stronger than your hardest day ever suggested.'
  ];
  let hi = 0;
  $('#mBtn')?.addEventListener('click', () => {
    hi = (hi + 1) % hypes.length;
    $('#mIdx').textContent = `NOTE #${String(hi + 1).padStart(2, '0')}`;
    $('#mText').textContent = `"${hypes[hi]}"`;
  });

  // Scratch Foil
  const fc = $('#foilCanvas');
  const fctx = fc.getContext('2d');
  let scratching = false, revealed = false;
  function paint() {
    revealed = false;
    fctx.globalCompositeOperation = 'source-over';
    const g = fctx.createLinearGradient(0, 0, fc.width, fc.height);
    g.addColorStop(0, '#C89835'); g.addColorStop(0.5, '#F7DDA0'); g.addColorStop(1, '#B88422');
    fctx.fillStyle = g; fctx.fillRect(0, 0, fc.width, fc.height);
    fctx.fillStyle = '#2D0A0A'; fctx.font = '700 22px "Playfair Display", serif'; fctx.textAlign = 'center';
    fctx.fillText('🦋 Scratch Here, Sana 🦋', fc.width / 2, 110);
    fctx.font = '400 12px "JetBrains Mono", monospace';
    fctx.fillText('DRAG FINGER OR MOUSE', fc.width / 2, 142);
  }
  function scr(cx, cy) {
    const r = fc.getBoundingClientRect();
    fctx.globalCompositeOperation = 'destination-out';
    fctx.beginPath();
    fctx.arc(((cx - r.left) / r.width) * fc.width, ((cy - r.top) / r.height) * fc.height, 26, 0, Math.PI * 2);
    fctx.fill();
    if (!revealed && Math.random() < 0.08) {
      const d = fctx.getImageData(0, 0, fc.width, fc.height).data;
      let c = 0; for (let i = 3; i < d.length; i += 40) if (d[i] === 0) c++;
      if (c / (d.length / 40) > 0.45) { revealed = true; fctx.clearRect(0, 0, fc.width, fc.height); butterflyShower(26); toast('Blessing unlocked! 💛'); }
    }
  }
  paint();
  fc.addEventListener('pointerdown', (e) => { scratching = true; scr(e.clientX, e.clientY); });
  window.addEventListener('pointermove', (e) => { if (scratching) scr(e.clientX, e.clientY); });
  window.addEventListener('pointerup', () => { scratching = false; });
  $('#refoilBtn')?.addEventListener('click', paint);

  // Fortune Ticket
  const tickets = [
    'Your 2027 plot twist? Pure happiness and zero regret.',
    'Kiara Era Alert: a huge smile-worthy win lands early this year!',
    'Good food, loud laughs, and forgetting every 2026 headache.',
    'Someone owes you momos after the next ragebait joke.',
    'Peaceful mornings and people who genuinely match your heart.',
    'Happiest hok ei year ta tor jnno — confirmed by the universe!'
  ];
  let ti = 0;
  $('#ticketBtn')?.addEventListener('click', () => {
    $('#tkText').textContent = tickets[ti % tickets.length];
    $('#tkNum').textContent = `TICKET #2024-${String(27 + ti).padStart(2, '0')}`;
    ti++;
    sparks(1);
  });

  // Wall
  const initWall = [
    { t: 'Friends since 2024 & still undefeated 🤝', m: 'NOTE #01' },
    { t: 'Your Kiara journey is officially STILL ON 🎬', m: 'NOTE #02' },
    { t: 'Ja kichu hoyeche ota ar mone koris na 🕊️', m: 'NOTE #03' },
    { t: 'Drop a clapback below if I raged you again 😄', m: 'NOTE #04' }
  ];
  let wall = store.get('sana_wall_2027_kiara', initWall);
  function renderW() {
    const g = $('#wallGrid'); g.innerHTML = '';
    wall.forEach((n) => {
      const d = document.createElement('div'); d.className = 'wall-card';
      const p = document.createElement('p'); p.textContent = n.t;
      const sp = document.createElement('span'); sp.textContent = n.m;
      d.append(p, sp); g.appendChild(d);
    });
  }
  renderW();
  $('#wallForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#wallInput'); const v = inp.value.trim();
    if (!v) return;
    wall.push({ t: v, m: `PINNED BY SANA · #0${wall.length + 1}` });
    store.set('sana_wall_2027_kiara', wall); inp.value = ''; renderW();
    toast('Pinned to Sana\'s wall! 🦋');
  });
})();