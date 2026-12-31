/* =====================================================================
   MAA & BABA · NEW YEAR 2027 — DIVINE INTERACTIVE ENGINE
   Lotus Bloom · Flute Melody · Shlokas · Blessings · Gita Wisdom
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
    tTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  // ===== AMBIENT CANVAS - Floating Divine Particles =====
  const canvas = $('#ambientCanvas');
  const ctx = canvas.getContext('2d');
  let ambParts = [];
  let ambRaf = null;

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  function spawnAmbient() {
    const types = ['lotus', 'spark', 'om'];
    for (let i = 0; i < 30; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      ambParts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.15 - Math.random() * 0.4,
        life: 1,
        size: 8 + Math.random() * 16,
        type,
        hue: Math.random() > 0.5 ? 42 : (Math.random() > 0.5 ? 195 : 330)
      });
    }
  }

  function drawAmbient() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ambParts = ambParts.filter(p => p.life > 0.02);
    for (const p of ambParts) {
      p.x += p.vx; p.y += p.vy; p.vy -= 0.002; p.life -= 0.0015;
      ctx.globalAlpha = p.life * 0.6;
      ctx.fillStyle = `hsl(${p.hue}, 70%, 65%)`;
      if (p.type === 'lotus') {
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * 0.6, p.size, -Math.PI/6, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'spark') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.font = `${p.size}px "Noto Sans Devanagari", serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ॐ', p.x, p.y + p.size/3);
      }
    }
    ctx.globalAlpha = 1;
    if (ambParts.length) ambRaf = requestAnimationFrame(drawAmbient); else ambRaf = null;
  }

  function startAmbient() {
    spawnAmbient();
    if (!ambRaf) drawAmbient();
    setInterval(() => { if (ambParts.length < 25) spawnAmbient(); }, 3000);
  }

  // ===== LOTUS PETAL SHOWER =====
  const lotusSvg = (hue = 330) => `
    <svg viewBox="0 0 80 100" width="100%" height="100%">
      <ellipse cx="40" cy="65" rx="28" ry="45" fill="hsl(${hue}, 65%, 75%)" opacity="0.95"/>
      <ellipse cx="40" cy="60" rx="18" ry="30" fill="hsl(${hue}, 70%, 85%)" opacity="0.9"/>
      <ellipse cx="40" cy="57" rx="10" ry="16" fill="hsl(${hue}, 80%, 90%)"/>
      <ellipse cx="40" cy="55" rx="4" ry="7" fill="hsl(42, 90%, 60%)"/>
    </svg>`;

  function lotusShower(count = 28) {
    const layer = $('#petalLayer');
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'petal-drop';
      const sz = 30 + Math.random() * 25;
      el.style.width = `${sz}px`; el.style.height = `${sz * 1.3}px`;
      el.style.left = `${Math.random() * 100}vw`;
      el.style.setProperty('--sway', `${(Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 50)}px`);
      el.style.animationDuration = `${5 + Math.random() * 4}s`;
      el.style.animationDelay = `${Math.random() * 1.2}s`;
      const hue = Math.random() > 0.6 ? 42 : (Math.random() > 0.3 ? 195 : 330);
      el.innerHTML = lotusSvg(hue);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 12000);
    }
  }

  // ===== FLUTE MELODY (Web Audio API) =====
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const fluteNotes = [
    { freq: 523.25, dur: 0.6 }, // C5
    { freq: 587.33, dur: 0.6 }, // D5
    { freq: 659.25, dur: 0.8 }, // E5
    { freq: 698.46, dur: 0.6 }, // F5
    { freq: 783.99, dur: 0.6 }, // G5
    { freq: 880.00, dur: 1.0 }, // A5
    { freq: 783.99, dur: 0.6 }, // G5
    { freq: 659.25, dur: 1.2 }, // E5
  ];

  function playFlute() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    let time = audioCtx.currentTime;
    fluteNotes.forEach(note => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = note.freq;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.15, time + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, time + note.dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + note.dur);
      time += note.dur * 0.85;
    });
  }

  // ===== ENTRY LOTUS BLOOM =====
  const entry = $('#divineEntry');
  $('#enterBtn')?.addEventListener('click', () => {
    entry.classList.add('open');
    document.body.classList.remove('entry-locked');
    setTimeout(() => { lotusShower(32); playFlute(); toast('शुभ नव वर्ष २०२७ — Shri Krishna\'s Blessings 🪷'); startAmbient(); }, 500);
  });
  $('#replayIntroBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { entry.classList.remove('open'); document.body.classList.add('entry-locked'); }, 300);
  });

  $('#navPetalBtn')?.addEventListener('click', () => { lotusShower(28); toast('कमल पुष्प अर्पण 🪷'); });
  $('#heroPetalBtn')?.addEventListener('click', () => { lotusShower(36); toast('दिव्य कमल वर्षा 🪷'); });
  $('#finPetalBtn')?.addEventListener('click', () => { lotusShower(40); playFlute(); toast('अंतिम आरती समर्पण 🪷🎵'); });
  $('#navFluteBtn')?.addEventListener('click', () => { playFlute(); toast('बांसुरी की मधुर ध्वनि 🎵'); });
  $('#heroFluteBtn')?.addEventListener('click', () => { playFlute(); lotusShower(20); toast('कृष्ण बांसुरी आशीर्वाद 🎵'); });
  $('#cdPetalBtn')?.addEventListener('click', () => { lotusShower(24); });
  $('#cdFluteBtn')?.addEventListener('click', () => { playFlute(); });
  $('#finFluteBtn')?.addEventListener('click', () => { playFlute(); lotusShower(20); });

  // ===== DRAWER & PROGRESS =====
  const secs = $$('.sec-track');
  const ml = $('#menuLinks');
  secs.forEach((s) => {
    const a = document.createElement('a');
    a.href = `#${s.id}`; a.className = 'm-link';
    a.innerHTML = `<span>🪷</span><span>${s.dataset.title}</span>`;
    a.addEventListener('click', closeM);
    ml.appendChild(a);
  });
  function openM() { $('#sideMenu').hidden = false; $('#menuShade').hidden = false; $('#openMenuBtn').setAttribute('aria-expanded', 'true'); }
  function closeM() { $('#sideMenu').hidden = true; $('#menuShade').hidden = true; $('#openMenuBtn').setAttribute('aria-expanded', 'false'); }
  $('#openMenuBtn')?.addEventListener('click', openM);
  $('#closeMenuBtn')?.addEventListener('click', closeM);
  $('#menuShade')?.addEventListener('click', closeM);

  const vis = new Set();
  const revObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.04 });
  $$('.reveal').forEach((el) => revObs.observe(el));
  const trkObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { vis.add(e.target.id); $('#navFill').style.width = `${Math.round((vis.size / secs.length) * 100)}%`; }
  }), { threshold: 0.22 });
  secs.forEach((s) => trkObs.observe(s));

  // ===== AUSPICIOUS COUNTDOWN =====
  const target = new Date('2027-01-01T00:00:00+05:30').getTime();
  function tick() {
    let diff = target - Date.now();
    if (diff <= 0) {
      $('#cdTitle').innerHTML = `Welcome <span class="serif-it grad-text">2027</span> with Divine Grace 🪷`;
      $('#cdSub').textContent = 'A new year of Shri Krishna\'s eternal blessings begins.';
      diff = Math.abs(diff);
    }
    $('#dVal').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    $('#hVal').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    $('#mVal').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    $('#sVal').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);

  // ===== DIVINE LETTER CONTROLS =====
  const dLetter = $('#divineLetter');
  $('#foldNoteBtn')?.addEventListener('click', () => dLetter.classList.toggle('sealed'));
  dLetter?.addEventListener('click', () => { if (dLetter.classList.contains('sealed')) dLetter.classList.remove('sealed'); });
  $('#chantBtn')?.addEventListener('click', () => {
    const chants = ['हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे', 'हरे राम हरे राम राम राम हरे हरे', 'ॐ नमो भगवते वासुदेवाय', 'जय जय श्री राधे कृष्ण'];
    toast(chants[Math.floor(Math.random() * chants.length)]);
    lotusShower(12);
  });
  $('#sealLotusBtn')?.addEventListener('click', (e) => { e.stopPropagation(); lotusShower(24); playFlute(); toast('चरणों में समर्पित 🪷ॐ'); });

  // ===== SHLOKAS =====
  const shlokas = [
    { num: 'श्लोक १', sanskrit: 'ॐ नमो भगवते वासुदेवाय', meaning: 'I bow to Lord Vasudeva, the Supreme Being who dwells in all hearts.' },
    { num: 'श्लोक २', sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन\nमा कर्मफलहेतुर्भूर्मा ते संगोऽस्त्वकर्मणि', meaning: 'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results, and never be attached to not doing your duty.' },
    { num: 'श्लोक ३', sanskrit: 'योगस्थः कुरु कर्माणि संगं त्यक्त्वा धनंजय\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते', meaning: 'Perform your duty equipoised, O Arjuna, abandoning all attachment to success or failure. Such equanimity is called yoga.' },
    { num: 'श्लोक ४', sanskrit: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज\nअहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः', meaning: 'Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.' },
    { num: 'श्लोक ५', sanskrit: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्', meaning: 'Whenever there is a decline in righteousness and an increase in unrighteousness, O Bharata, at that time I manifest Myself.' },
    { num: 'श्लोक ६', sanskrit: 'श्रीकृष्ण शरणं मम', meaning: 'Shri Krishna is my refuge.' }
  ];
  const shlokaGrid = $('#shlokaGrid');
  shlokas.forEach((sl, i) => {
    const card = document.createElement('div');
    card.className = 'shloka-card';
    card.innerHTML = `<span class="shloka-num">${sl.num}</span><p class="shloka-sanskrit">${sl.sanskrit}</p><p class="shloka-meaning">${sl.meaning.split('\n')[0]}</p><p class="shloka-expand">${sl.meaning}</p>`;
    card.addEventListener('click', () => {
      card.classList.toggle('expanded');
      toast('दिव्य वचन 🕉️');
    });
    shlokaGrid.appendChild(card);
  });

  // ===== LOTUS WISHES =====
  const lotusForm = $('#lotusForm');
  const lotusPond = $('#lotusPond');
  let lotusWishes = store.get('parents_lotus_2027', []);
  function renderLotus() {
    lotusPond.innerHTML = '';
    lotusWishes.forEach((w, i) => {
      const el = document.createElement('div');
      el.className = 'lotus-float';
      el.style.left = `${10 + (i % 5) * 18}%`;
      el.style.top = `${15 + Math.floor(i / 5) * 25}%`;
      el.style.animationDelay = `${i * 0.3}s`;
      el.innerHTML = lotusSvg(330);
      el.title = w;
      lotusPond.appendChild(el);
    });
  }
  renderLotus();
  lotusForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#lotusInput');
    const v = inp.value.trim();
    if (!v) return;
    lotusWishes.unshift(v);
    if (lotusWishes.length > 20) lotusWishes.pop();
    store.set('parents_lotus_2027', lotusWishes);
    inp.value = '';
    renderLotus();
    lotusShower(14);
    playFlute();
    toast('कमल अर्पित 🪷');
  });

  // ===== OPEN-WHEN DIVINE ENVELOPES =====
  const divineNotes = {
    health: ['For Health & Healing 🪷', 'प्रभु कृष्ण, आपकी कृपा से स्वास्थ्य सदा उत्तम रहे। महादेव के आशीर्वाद से हर रोग दूर हो। ॐ नमः शिवाय • ॐ नमो भगवते वासुदेवाय।'],
    worry: ['When Worries Cloud the Mind 🕉️', 'चिंता मत करो, कृष्ण तुम्हारे साथ हैं। "मामेकं शरणं व्रज" — केवल मेरी शरण में आओ। सब मंगल होगा। शान्ति।'],
    gratitude: ['To Express Gratitude 🎵', 'हे कृष्ण, माता-पिता के चरणों में कोटि-कोटि प्रणाम। उनके प्रेम, त्याग, और आशीर्वाद के लिए अनंत कृतज्ञता। जय श्री कृष्ण।'],
    strength: ['Need Inner Strength 📿', 'गीता कहती है: "न हि कल्याणकृत्कश्चिद् दुर्गतिं तात गच्छति" — जो शुभ कर्म करता है, वह कभी दुर्गति को नहीं प्राप्त होता। धैर्य रखो।'],
    sleep: ['Restless Nights 🌙', 'शयन से पूर्व: "कृष्ण कृष्ण महायोगिन् भक्तानाम् अभयङ्कर। गोविन्द परमानन्द सर्वम् मे वशमानय॥" — प्रभु का स्मरण कर सो जाओ।'],
    always: ['Just Want to Feel Loved ❤️', 'तुम प्रभु के प्रिय बच्चे हो। राधा-कृष्ण का प्रेम तुम्हारी रक्षा करता है। माँ-पापा का आशीर्वाद सदा तुम्हारे साथ है। तुम अकेले कभी नहीं।']
  };
  const mBg = $('#modalBg');
  function closeModal() { mBg.hidden = true; $('#modalContent').innerHTML = ''; }
  $('#modalX')?.addEventListener('click', closeModal);
  mBg?.addEventListener('click', (e) => { if (e.target === mBg) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeM(); } });
  $$('.env-tile').forEach((b) => b.addEventListener('click', () => {
    const [t, body] = divineNotes[b.dataset.key];
    $('#modalContent').innerHTML = `<span class="mono kicker" style="color:var(--peacock);">दिव्य सन्देश</span><h3 style="font-size:1.7rem;margin:0.5rem 0 1rem;color:var(--ink);font-family:var(--serif);">${t}</h3><p style="color:var(--ink-muted);font-size:1.05rem;line-height:1.8;">${body}</p><p class="sanscript" style="font-size:1.4rem;color:var(--saffron);margin:1.2rem 0 0;">ॐ शान्तिः शान्तिः शान्तिः</p>`;
    mBg.hidden = false;
    lotusShower(8);
  }));

  // ===== FLUTE MEDITATION WHEEL =====
  const fluteSlices = [
    { label: 'शान्ति (Peace)', c: '#00B4D8', t: '#FFF', d: 'Meditate on the still lake of consciousness — undisturbed by waves of desire.' },
    { label: 'प्रेम (Love)', c: '#EC407A', t: '#FFF', d: 'Pure love like Radha\'s — asking nothing, giving everything. The highest bhakti.' },
    { label: 'धैर्य (Patience)', c: '#FFD700', t: '#2D1B0E', d: 'Like the earth bearing all — steady, enduring, unshakeable. Trust the divine timing.' },
    { label: 'करुणा (Compassion)', c: '#F4A460', t: '#2D1B0E', d: 'See the Lord in every being. Serve all as service to Krishna.' },
    { label: 'श्रद्धा (Faith)', c: '#0077B6', t: '#FFF', d: 'Unwavering trust that whatever happens is His will — and His will is always for good.' },
    { label: 'ज्ञान (Wisdom)', c: '#6A0572', t: '#FFF', d: 'Discriminate between eternal and temporary. Invest in the eternal — the soul.' },
    { label: 'त्याग (Renunciation)', c: '#3C096C', t: '#FFD700', d: 'Let go of fruits, not action. Work as offering, not for reward.' },
    { label: 'भक्ति (Devotion)', c: '#D62828', t: '#FFF', d: 'The supreme path — loving remembrance of Krishna in every breath, every moment.' }
  ];
  const fwSvg = $('#fluteWheelSvg');
  const cx = 180, cy = 180, r = 172, step = (2 * Math.PI) / fluteSlices.length;
  fluteSlices.forEach((sl, i) => {
    const a1 = i * step - Math.PI / 2, a2 = a1 + step, mid = (a1 + a2) / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const tx = cx + r * 0.62 * Math.cos(mid), ty = cy + r * 0.62 * Math.sin(mid);
    let deg = (mid * 180) / Math.PI;
    if (Math.cos(mid) < 0) deg += 180;
    fwSvg.innerHTML += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${sl.c}" stroke="#03045E" stroke-width="2"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${sl.t}" font-family="Noto Sans Devanagari, Outfit, sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg.toFixed(1)}, ${tx.toFixed(1)}, ${ty.toFixed(1)})">${sl.label}</text>`;
  });
  let fAng = 0, fSpin = false;
  function doFluteSpin() {
    if (fSpin) return;
    fSpin = true;
    const pick = Math.floor(Math.random() * fluteSlices.length);
    const sd = 360 / fluteSlices.length;
    fAng += 5 * 360 + ((360 - (pick * sd + sd / 2) - (fAng % 360) + 360) % 360);
    fwSvg.style.transform = `rotate(${fAng}deg)`;
    setTimeout(() => {
      fSpin = false;
      $('#fluteOutTitle').textContent = fluteSlices[pick].label;
      $('#fluteOutDesc').textContent = fluteSlices[pick].d;
      playFlute();
      lotusShower(10);
    }, 4500);
  }
  $('#spinFluteBtn')?.addEventListener('click', doFluteSpin);
  $('#spinFluteBtn2')?.addEventListener('click', doFluteSpin);

  // ===== SPIRITUAL GOALS =====
  const sgItems = [
    'Daily Gita reading (even 1 shloka)',
    'Morning & evening prayer/sandhya vandana',
    'Weekly temple visit or home puja',
    'Chant 1 mala (108) Hare Krishna daily',
    'Seva — serve parents/elders lovingly',
    'Practice gratitude journal each night',
    'Observe Ekadashi fasting sincerely',
    'Share spiritual wisdom with family'
  ];
  let sgState = store.get('parents_sg_2027', []);
  function renderSG() {
    const g = $('#sgGrid'); g.innerHTML = '';
    sgItems.forEach((t, i) => {
      const done = sgState.includes(i);
      const b = document.createElement('button');
      b.className = `b-item ${done ? 'done' : ''}`;
      b.innerHTML = `<span class="b-box">${done ? '✓' : ''}</span><span>${t}</span>`;
      b.addEventListener('click', () => {
        if (sgState.includes(i)) sgState = sgState.filter((x) => x !== i); else sgState.push(i);
        store.set('parents_sg_2027', sgState); renderSG();
      });
      g.appendChild(b);
    });
    $('#sgDone').textContent = sgState.length;
  }
  renderSG();
  $('#resetSG')?.addEventListener('click', () => { sgState = []; store.set('parents_sg_2027', sgState); renderSG(); toast('साधना प्रगति रीसेट'); });

  // ===== BLESSING COUPONS =====
  const bList = [
    { id: 'p1', code: 'आशीर्वाद ०१', t: 'Foot Massage & Chai', d: 'A loving foot massage with ginger chai — served with gratitude.' },
    { id: 'p2', code: 'आशीर्वाद ०२', t: 'Temple Visit Together', d: 'A peaceful day at the temple, offering prayers side by side.' },
    { id: 'p3', code: 'आशीर्वाद ०३', t: 'Gita Reading Session', d: 'Read & discuss a chapter of Bhagavad Gita together.' },
    { id: 'p4', code: 'आशीर्वाद ०४', t: 'Health Checkup Escort', d: 'Accompany for any medical visit — patience & care guaranteed.' },
    { id: 'p5', code: 'आशीर्वाद ०५', t: 'Home-Cooked Prasad', d: 'Your favorite sattvic meal prepared with love & offered to Krishna first.' },
    { id: 'p6', code: 'आशीर्वाद ०६', t: 'Digital Detox Evening', d: 'An evening of bhajans, stories, and zero screens — pure connection.' }
  ];
  let bState = store.get('parents_blessings_2027', []);
  function renderB() {
    const g = $('#blessingGrid'); g.innerHTML = '';
    bList.forEach((c) => {
      const done = bState.includes(c.id);
      const card = document.createElement('div');
      card.className = `b-card ${done ? 'done' : ''}`;
      card.innerHTML = `${done ? '<span class="b-stamp">सेवा पूर्ण ✓</span>' : ''}<div><span class="mono" style="color:var(--peacock);font-size:0.6rem;">${c.code}</span><h3>${c.t}</h3><p>${c.d}</p></div><button class="btn-${done ? 'outline' : 'main'} btn-sm">${done ? '↺ Offer Again' : 'Offer Seva'}</button>`;
      card.querySelector('button').addEventListener('click', () => {
        if (done) { bState = bState.filter((x) => x !== c.id); toast(`"${c.t}" पुनः उपलब्ध`); }
        else { bState.push(c.id); lotusShower(14); playFlute(); toast(`"${c.t}" अर्पित! 🪷`); }
        store.set('parents_blessings_2027', bState); renderB();
      });
      g.appendChild(card);
    });
  }
  renderB();
  $('#resetAllBlessings')?.addEventListener('click', () => { bState = []; store.set('parents_blessings_2027', bState); renderB(); toast('सभी सेवा कूपन रीसेट'); });

  // ===== GITA QUIZ =====
  const gqData = [
    { q: 'कर्मयोग का मुख्य सिद्धांत क्या है?', o: ['फल की इच्छा से कर्म करना', 'फल की आसक्ति त्यागकर कर्म करना', 'कर्म न करना', 'केवल ध्यान करना'], a: 1, f: 'गीता २.४७: कर्मण्येवाधिकारस्ते मा फलेषु कदाचन' },
    { q: 'भगवान कृष्ण ने गीता का उपदेश किसे दिया?', o: ['युधिष्ठिर', 'अर्जुन', 'भीम', 'दुर्योधन'], a: 1, f: 'कुरुक्षेत्र के मैदान में अर्जुन को' },
    { q: 'गीता में कितने अध्याय हैं?', o: ['१६', '१८', '२०', '१२'], a: 1, f: '१८ अध्याय — प्रत्येक एक योग का वर्णन करता है' },
    { q: 'भगवद्गीता किस महाकाव्य का भाग है?', o: ['रामायण', 'महाभारत', 'पुराण', 'उपनिषद'], a: 1, f: 'भीष्म पर्व के अध्याय २३-४० में स्थित' },
    { q: 'श्री कृष्ण ने अपना विराट रूप किसे दिखाया?', o: ['अर्जुन को', 'संजय को', 'दोनों को', 'सभी पाण्डवों को'], a: 2, f: 'अर्जुन और संजय दोनों को दिव्य दृष्टि देकर' }
  ];
  let gqi = 0, gqs = 0;
  function renderGQ() {
    const box = $('#gitaQuizBox');
    if (gqi >= gqData.length) {
      box.innerHTML = `<div class="center"><div style="font-size:3rem;">${gqs >= 4 ? '🪷' : '🕉️'}</div><h3>Score: ${gqs} / ${gqData.length}</h3><p class="muted" style="margin:0.6rem 0 1.2rem;">${gqs === 5 ? 'गीता ज्ञान में निपुण! प्रभु कृपा बनी रहे।' : 'अच्छा प्रयास — अभ्यास जारी रखें।'}</p><button class="btn-main" id="reGQ">फिर से खेलें</button></div>`;
      $('#reGQ').addEventListener('click', () => { gqi = 0; gqs = 0; renderGQ(); });
      if (gqs >= 4) { lotusShower(20); playFlute(); }
      return;
    }
    const it = gqData[gqi];
    box.innerHTML = `<span class="mono kicker" style="color:var(--peacock);">प्रश्न ${gqi + 1} / ${gqData.length} · अंक ${gqs}</span><div class="q-t">${it.q}</div><div class="q-opts">${it.o.map((x, i) => `<button class="q-opt" data-i="${i}">${x}</button>`).join('')}</div><div class="q-fb" id="gqFb" hidden></div>`;
    $$('.q-opt', box).forEach((b) => b.addEventListener('click', () => {
      const p = Number(b.dataset.i);
      const all = $$('.q-opt', box);
      all.forEach((x) => (x.disabled = true));
      if (p === it.a) { b.classList.add('ok'); gqs++; } else { b.classList.add('no'); all[it.a].classList.add('ok'); }
      const fb = $('#gqFb', box); fb.hidden = false;
      fb.innerHTML = `<strong>${p === it.a ? 'जय श्री कृष्ण!' : 'प्रयास करें।'}</strong> ${it.f}<div style="margin-top:0.75rem;"><button class="btn-main btn-sm" id="nxGQ">${gqi === gqData.length - 1 ? 'परिणाम देखें' : 'अगला →'}</button></div>`;
      $('#nxGQ').addEventListener('click', () => { gqi++; renderGQ(); });
    }));
  }
  renderGQ();

  // ===== DAILY AFFIRMATION =====
  const affirmations = [
    '"कर्मण्येवाधिकारस्ते मा फलेषु कदाचन" — Thy right is to action alone, never to its fruits.',
    '"योगस्थः कुरु कर्माणि" — Established in yoga, perform thy duties.',
    '"समत्वं योग उच्यते" — Equanimity is called yoga.',
    '"मामेकं शरणं व्रज" — Surrender unto Me alone.',
    '"न मे भक्तः प्रणश्यति" — My devotee never perishes.',
    '"सर्वभूतस्थमात्मानं" — Seeing the Self in all beings and all beings in the Self.',
    '"श्रद्धावान् लभते ज्ञानम्" — The faithful attains wisdom.',
    '"त्यागात् शान्तिरनन्तरम्" — From renunciation comes immediate peace.',
    '"भक्त्या मामभिजानाति" — Through devotion, one truly knows Me.',
    '"शान्तिं च परमां गच्छति" — And attains the supreme peace.'
  ];
  let afi = 0;
  $('#affirmationBtn')?.addEventListener('click', () => {
    afi = (afi + 1) % affirmations.length;
    $('#affCount').textContent = `BLESSING #${String(afi + 1).padStart(2, '0')}`;
    $('#affText').textContent = affirmations[afi];
    lotusShower(8);
    playFlute();
  });

  // ===== SCRATCH FOIL =====
  const fc = $('#foilCanvas');
  const fctx = fc.getContext('2d');
  let fScratching = false, fRevealed = false;
  function fpaint() {
    fRevealed = false;
    fctx.globalCompositeOperation = 'source-over';
    const g = fctx.createLinearGradient(0, 0, fc.width, fc.height);
    g.addColorStop(0, '#E87A2A'); g.addColorStop(0.5, '#FFD700'); g.addColorStop(1, '#D46B1A');
    fctx.fillStyle = g; fctx.fillRect(0, 0, fc.width, fc.height);
    fctx.fillStyle = '#03045E'; fctx.font = '700 22px "Cormorant Garamond", serif'; fctx.textAlign = 'center';
    fctx.fillText('🪷 Scratch for Blessing 🪷', fc.width / 2, 110);
    fctx.font = '400 12px "Space Mono", monospace';
    fctx.fillText('DRAG TO REVEAL', fc.width / 2, 142);
  }
  function fscr(cx, cy) {
    const r = fc.getBoundingClientRect();
    fctx.globalCompositeOperation = 'destination-out';
    fctx.beginPath();
    fctx.arc(((cx - r.left) / r.width) * fc.width, ((cy - r.top) / r.height) * fc.height, 26, 0, Math.PI * 2);
    fctx.fill();
    if (!fRevealed && Math.random() < 0.08) {
      const d = fctx.getImageData(0, 0, fc.width, fc.height).data;
      let c = 0; for (let i = 3; i < d.length; i += 40) if (d[i] === 0) c++;
      if (c / (d.length / 40) > 0.45) { fRevealed = true; fctx.clearRect(0, 0, fc.width, fc.height); lotusShower(24); playFlute(); toast('आशीर्वाद प्रकट! 🪷ॐ'); }
    }
  }
  fpaint();
  fc.addEventListener('pointerdown', (e) => { fScratching = true; fscr(e.clientX, e.clientY); });
  window.addEventListener('pointermove', (e) => { if (fScratching) fscr(e.clientX, e.clientY); });
  window.addEventListener('pointerup', () => { fScratching = false; });
  $('#refoilBtn')?.addEventListener('click', fpaint);

  // ===== GITA FORTUNE CARD =====
  const gitaVerses = [
    { ch: 'अध्याय २, श्लोक ४७', verse: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन', meaning: 'You have a right to perform your duty, but not to the fruits thereof.' },
    { ch: 'अध्याय १८, श्लोक ६६', verse: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज', meaning: 'Abandon all duties and surrender unto Me alone — I shall liberate you.' },
    { ch: 'अध्याय ९, श्लोक २२', verse: 'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते', meaning: 'Those who worship Me with exclusive devotion, I carry what they lack and preserve what they have.' },
    { ch: 'अध्याय ६, श्लोक ५', verse: 'उद्धरेदात्मनाऽऽत्मानं नात्मानमवसादयेत्', meaning: 'One must elevate oneself by one\'s own mind, not degrade oneself.' },
    { ch: 'अध्याय ४, श्लोक ३८', verse: 'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते', meaning: 'In this world, there is nothing as purifying as knowledge.' },
    { ch: 'अध्याय १२, श्लोक १३-१४', verse: 'अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च', meaning: 'One who is non-envious, friendly, compassionate to all beings — is dear to Me.' }
  ];
  let gti = 0;
  $('#gitaCard')?.addEventListener('click', () => {
    $('#gitaCard').classList.toggle('flipped');
    if (!$('#gitaCard').classList.contains('flipped')) {
      setTimeout(() => {
        gti = (gti + 1) % gitaVerses.length;
        $('#gitaChapter').textContent = gitaVerses[gti].ch;
        $('#gitaVerse').textContent = gitaVerses[gti].verse;
        $('#gitaMeaning').textContent = gitaVerses[gti].meaning;
      }, 400);
    }
    playFlute();
    lotusShower(6);
  });
  $('#drawGitaBtn')?.addEventListener('click', () => {
    gti = (gti + 1) % gitaVerses.length;
    $('#gitaChapter').textContent = gitaVerses[gti].ch;
    $('#gitaVerse').textContent = gitaVerses[gti].verse;
    $('#gitaMeaning').textContent = gitaVerses[gti].meaning;
    $('#gitaCard').classList.remove('flipped');
    playFlute();
    lotusShower(8);
  });

  // ===== GRATITUDE WALL =====
  const initGratitude = [
    { t: 'माता-पिता के चरणों में कोटि प्रणाम 🙏', m: 'OFFERING #01' },
    { t: 'श्री कृष्ण की कृपा से हमारा परिवार धन्य', m: 'OFFERING #02' },
    { t: 'गीता का ज्ञान सदा मार्गदर्शन करे 🕉️', m: 'OFFERING #03' },
    { t: 'स्वास्थ्य, शान्ति, भक्ति — सब प्रभु प्रसाद', m: 'OFFERING #04' }
  ];
  let gratitude = store.get('parents_gratitude_2027', initGratitude);
  function renderGrat() {
    const g = $('#gratitudeGrid'); g.innerHTML = '';
    gratitude.forEach((n) => {
      const d = document.createElement('div'); d.className = 'wall-card';
      const p = document.createElement('p'); p.textContent = n.t;
      const sp = document.createElement('span'); sp.textContent = n.m;
      d.append(p, sp); g.appendChild(d);
    });
  }
  renderGrat();
  $('#gratitudeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#gratitudeInput'); const v = inp.value.trim();
    if (!v) return;
    gratitude.unshift({ t: v, m: `OFFERING #${gratitude.length + 1}` });
    if (gratitude.length > 20) gratitude.pop();
    store.set('parents_gratitude_2027', gratitude); inp.value = ''; renderGrat();
    lotusShower(10);
    toast('कृतज्ञता अर्पित 🪷');
  });

})();