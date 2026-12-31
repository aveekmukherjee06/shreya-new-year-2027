/* =====================================================================
   SHREYA · NEW YEAR 2027 — INTERACTIVE ENGINE
   All 24 contents wired with playful Hinglish charm & zero dependencies.
===================================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Safe localStorage wrapper
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
    }
  };

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // Confetti / marigold shower
  function launchConfetti(count = 42, palette = ['#F2BE42', '#D6941E', '#C86353', '#FFF5DA', '#637957', '#F4A28E']) {
    const layer = $('#confettiLayer');
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const isEmoji = Math.random() < 0.25;
      if (isEmoji) {
        piece.textContent = ['✨', '🌼', '💛', '🎉', '⭐'][Math.floor(Math.random() * 5)];
        piece.style.fontSize = `${14 + Math.random() * 14}px`;
      } else {
        const w = 6 + Math.random() * 8;
        piece.style.width = `${w}px`;
        piece.style.height = `${w * 0.6}px`;
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.background = palette[Math.floor(Math.random() * palette.length)];
      }
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.animationDuration = `${2.2 + Math.random() * 2.4}s`;
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 5200);
    }
  }

  // ===================================================================
  // FIREWORKS CANVAS
  // ===================================================================
  const fwCanvas = $('#fireworksCanvas');
  const fwCtx = fwCanvas ? fwCanvas.getContext('2d') : null;
  let fwParticles = [];
  let fwRaf = null;

  function resizeFw() {
    if (!fwCanvas) return;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  resizeFw();
  window.addEventListener('resize', resizeFw);

  function spawnFirework(x, y) {
    const colors = ['#F2BE42', '#FFD970', '#F5A694', '#FFF5DA', '#E98D68', '#B8D4A4'];
    const count = 52;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 2.2 + Math.random() * 4.8;
      fwParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        radius: 1.8 + Math.random() * 2.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        decay: 0.012 + Math.random() * 0.012
      });
    }
  }

  function animateFw() {
    if (!fwCtx) return;
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    fwParticles = fwParticles.filter((p) => p.alpha > 0.02);
    for (const p of fwParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.065;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      fwCtx.globalAlpha = p.alpha;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    if (fwParticles.length > 0) {
      fwRaf = requestAnimationFrame(animateFw);
    } else {
      fwRaf = null;
      fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    }
  }

  function triggerFireworks(bursts = 4) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const x = window.innerWidth * (0.16 + Math.random() * 0.68);
        const y = window.innerHeight * (0.14 + Math.random() * 0.42);
        spawnFirework(x, y);
        if (!fwRaf) animateFw();
      }, i * 260);
    }
  }

  $('#navFireworkBtn')?.addEventListener('click', () => triggerFireworks(3));
  $('#heroCelebrateBtn')?.addEventListener('click', () => {
    triggerFireworks(5);
    launchConfetti(38);
    showToast('Happy New Year 2027, Shreya! 🎆');
  });
  $('#burstFireworksBtn')?.addEventListener('click', () => triggerFireworks(6));
  $('#petalShowerBtn')?.addEventListener('click', () => {
    launchConfetti(55, ['#F2BE42', '#D6941E', '#FFE28A', '#FFF4CE', '#E59A3A']);
    showToast('Golden marigold shower for Shreya! 🌼');
  });
  $('#finalFireworksBtn')?.addEventListener('click', () => {
    triggerFireworks(8);
    launchConfetti(60);
    showToast('Cheers to 2027 & endless madness! 🥂');
  });

  // ===================================================================
  // TABLE OF CONTENTS DRAWER & SCROLL PROGRESS (24 CONTENTS)
  // ===================================================================
  const sections = $$('.section-track');
  const tocList = $('#tocList');
  const tocDrawer = $('#tocDrawer');
  const tocBackdrop = $('#tocBackdrop');
  const visitedSet = new Set(['01']);

  sections.forEach((sec) => {
    const num = sec.dataset.num;
    const title = sec.dataset.title;
    const link = document.createElement('a');
    link.href = `#${sec.id}`;
    link.className = 'toc-item';
    link.dataset.secNum = num;
    link.innerHTML = `<span class="toc-item-left"><span class="toc-num">${num}</span><span>${title}</span></span><span class="toc-check">✓</span>`;
    link.addEventListener('click', () => closeToc());
    tocList?.appendChild(link);
  });

  function openToc() {
    tocDrawer.hidden = false;
    tocBackdrop.hidden = false;
    $('#openTocBtn').setAttribute('aria-expanded', 'true');
  }
  function closeToc() {
    tocDrawer.hidden = true;
    tocBackdrop.hidden = true;
    $('#openTocBtn').setAttribute('aria-expanded', 'false');
  }
  $('#openTocBtn')?.addEventListener('click', openToc);
  $('#heroTocBtn')?.addEventListener('click', openToc);
  $('#closeTocBtn')?.addEventListener('click', closeToc);
  tocBackdrop?.addEventListener('click', closeToc);

  function updateProgress(activeNum) {
    if (activeNum) visitedSet.add(activeNum);
    const explored = visitedSet.size;
    const pct = Math.min(100, Math.round((explored / sections.length) * 100));
    $('#progressBar').style.width = `${pct}%`;
    $('#progressText').textContent = `${String(activeNum || '01').padStart(2, '0')} / ${sections.length}`;
    $('#finalExploredCount').textContent = explored;
    $$('.toc-item').forEach((item) => {
      item.classList.toggle('visited', visitedSet.has(item.dataset.secNum));
    });
  }

  // Reveal & section tracking observer
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.04 });
  $$('.reveal').forEach((el) => revealObs.observe(el));
  $$('.hero .reveal').forEach((el) => el.classList.add('visible'));

  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) updateProgress(e.target.dataset.num);
    });
  }, { threshold: 0.25 });
  sections.forEach((s) => secObs.observe(s));

  // ===================================================================
  // 02. LIVE MIDNIGHT COUNTDOWN (2027-01-01 00:00:00 IST)
  // ===================================================================
  const targetMidnight = new Date('2027-01-01T00:00:00+05:30').getTime();
  let celebratedMidnight = false;

  function updateCountdown() {
    const now = Date.now();
    let diff = targetMidnight - now;

    if (diff <= 0) {
      if (!celebratedMidnight) {
        celebratedMidnight = true;
        triggerFireworks(6);
      }
      $('#countdownHeading').innerHTML = `Welcome to <span class="serif-italic gold-light">2027</span>, Shreya! 🎉`;
      $('#countdownSub').textContent = `Time officially vibing inside the brand new year:`;
      diff = Math.abs(diff);
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    $('#cdDays').textContent = String(d).padStart(2, '0');
    $('#cdHours').textContent = String(h).padStart(2, '0');
    $('#cdMins').textContent = String(m).padStart(2, '0');
    $('#cdSecs').textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ===================================================================
  // 03. MESSAGE ENVELOPE SEAL & HIGHLIGHTER
  // ===================================================================
  const letterPaper = $('#letterPaper');
  $('#toggleSealBtn')?.addEventListener('click', (e) => {
    const sealed = letterPaper.classList.toggle('sealed');
    e.currentTarget.setAttribute('aria-pressed', String(!sealed));
    $('#sealBtnText').textContent = sealed ? 'Unfold Envelope' : 'Seal / Unfold Envelope';
  });
  letterPaper?.addEventListener('click', () => {
    if (letterPaper.classList.contains('sealed')) {
      letterPaper.classList.remove('sealed');
      $('#toggleSealBtn').setAttribute('aria-pressed', 'true');
      $('#sealBtnText').textContent = 'Seal / Unfold Envelope';
    }
  });
  $('#toggleHighlightBtn')?.addEventListener('click', (e) => {
    const active = letterPaper.classList.toggle('highlight-on');
    e.currentTarget.setAttribute('aria-pressed', String(active));
    $('#highlightLegend').hidden = !active;
  });
  $('#waxSealStamp')?.addEventListener('click', (e) => {
    e.stopPropagation();
    launchConfetti(28);
    showToast('Sealed for Shreya · 2027 Approved! 💛');
  });

  // ===================================================================
  // 04. MODAL & POLAROID LIGHTBOX
  // ===================================================================
  const modalBackdrop = $('#modalBackdrop');
  const modalBody = $('#modalBody');
  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }
  function closeModal() {
    modalBackdrop.hidden = true;
    modalBody.innerHTML = '';
  }
  $('#modalCloseBtn')?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeToc(); }
  });

  $$('.polaroid[data-lightbox]').forEach((fig) => {
    fig.addEventListener('click', () => {
      openModal(`
        <img src="${fig.dataset.lightbox}" alt="Shreya portrait" />
        <p class="modal-caption handwritten">${fig.dataset.caption}</p>
      `);
    });
  });

  // ===================================================================
  // 07. INTERACTIVE CAMERA VIEWFINDER
  // ===================================================================
  const camImg = $('#camImg');
  const shutterFlash = $('#shutterFlash');
  const capturedGrid = $('#capturedGrid');
  let shotCount = 0;
  let currentFilter = 'none';
  const shotCaptions = [
    'Album cover material ✨',
    'Effortless golden click!',
    'iykyk best shot 💛',
    '10/10 smile caught!',
    'Frame this immediately',
    'Magazine ready Shreya!'
  ];

  $$('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      camImg.style.filter = currentFilter;
      $('#camFilterLabel').textContent = `FILTER: ${btn.dataset.label}`;
    });
  });

  $('#shutterBtn')?.addEventListener('click', () => {
    shutterFlash.classList.remove('flash');
    void shutterFlash.offsetWidth;
    shutterFlash.classList.add('flash');
    shotCount += 1;
    $('#camCount').textContent = `${String(shotCount).padStart(2, '0')} SHOTS`;
    if (shotCount === 1) capturedGrid.innerHTML = '';

    const cap = shotCaptions[(shotCount - 1) % shotCaptions.length];
    const card = document.createElement('div');
    card.className = 'mini-shot';
    card.innerHTML = `<img src="assets/batchmate-closeup.jpg" style="filter:${currentFilter}" alt="Clicked shot" /><span>${cap}</span>`;
    capturedGrid.prepend(card);
    if (capturedGrid.children.length > 6) capturedGrid.lastElementChild.remove();
    showToast(`📸 Click #${shotCount} saved — ${cap}`);
  });

  // ===================================================================
  // 08. BLUSH METER
  // ===================================================================
  const blushStates = [
    { max: 20, emoji: '😌', title: 'Totally Calm (Allegedly)', cap: 'Nice try Shreya, nobody believes 15%.' },
    { max: 45, emoji: '🙂', title: 'Tiny Smirk Detected', cap: 'Okay okay, birthday excitement kicking in gently.' },
    { max: 70, emoji: '😊', title: 'Caught Smiling at the Screen', cap: 'Itni blush bhi mat kr… okay fine, little bit allowed!' },
    { max: 90, emoji: '🙈', title: 'Full Tomato Mode Approaching', cap: 'Emergency warning: Shreya blushing at dangerously cute levels!' },
    { max: 100, emoji: '🍅', title: 'MAXIMUM BLUSH ACHIEVED', cap: 'Official 2027 birthday aura unlocked. Iconic behavior! 🎂' }
  ];
  $('#blushSlider')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    const st = blushStates.find((s) => val <= s.max) || blushStates[4];
    $('#blushEmoji').textContent = st.emoji;
    $('#blushTitle').textContent = st.title;
    $('#blushCaption').textContent = st.cap;
    $('#blushPct').textContent = `BLUSH LEVEL: ${val}%`;
    $('#blushEmoji').style.transform = `scale(${1 + val / 350})`;
  });
  $('#bdayConfettiBtn')?.addEventListener('click', () => {
    launchConfetti(50, ['#C86353', '#F2BE42', '#FAD1C7', '#FFF5DA']);
    showToast('Pre-birthday confetti deployed! 🎂');
  });
  $('#saveBdayDateBtn')?.addEventListener('click', () => {
    showToast('Reminder locked: Upcoming birthday = FULL celebration mode! 🎉');
  });

  // ===================================================================
  // 09. MANIFESTO CHECKBOXES
  // ===================================================================
  const manifestoCbs = $$('.manifesto-cb');
  function updateManifesto() {
    const checked = manifestoCbs.filter((cb) => cb.checked).length;
    $('#manifestoCount').textContent = checked;
    if (checked === manifestoCbs.length) {
      launchConfetti(35);
      showToast('Full 2027 Manifesto signed! Deal sealed 🤝');
    }
  }
  manifestoCbs.forEach((cb) => cb.addEventListener('change', updateManifesto));

  // ===================================================================
  // 12. OPEN-WHEN ENVELOPES
  // ===================================================================
  const envNotes = {
    overthink: {
      title: 'When You’re Overthinking 💭',
      body: 'Take one slow breath, Shreya. Half the things your brain is panicking about won’t even matter next month. Drink some water, step back, and remember you’ve already survived 100% of your hardest days. You’re doing way better than you think.'
    },
    baketi: {
      title: 'When You Miss Baketi 🤪',
      body: 'Text immediately with zero context. We’ll turn a 2-minute story into a 45-minute TED Talk with unnecessary sound effects. Guaranteed remedy.'
    },
    laugh: {
      title: 'When You Need a Laugh 😂',
      body: 'Just remember how serious we try to be for 10 seconds before completely failing. Also, pretend I just tripped dramatically trying to click your "best candid" angle.'
    },
    stress: {
      title: 'When Deadlines Hit Hard ☕',
      body: 'One task at a time, batchmate ji. You don’t have to solve the entire semester tonight. Put on a good playlist, sip chai/coffee, and ping me if you want to vent or procrastinate for 5 minutes.'
    },
    bday: {
      title: 'On Your Upcoming Birthday 🎂',
      body: 'HAPPY BIRTHDAY IN ADVANCE, SHREYA! Hope your day is packed with cake, genuinely warm people, zero stress, unlimited laughter, and at least 15 unforgettable photos. Go ahead, blush a little today — it’s allowed!'
    },
    forgot: {
      title: 'When I Remember What I Forgot 📝',
      body: '"Aur kuch bhi bolna tha… yaad aane se bata dunga." — Status: Memory still buffering at 74%. Check back shortly, probably a mix of something sweet and something ridiculously funny!'
    }
  };

  $$('.env-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const note = envNotes[btn.dataset.env];
      openModal(`
        <span class="chapter-pill mono">OPEN-WHEN NOTE</span>
        <h3 id="modalTitle" style="font-size:1.7rem;margin-bottom:0.9rem;">${note.title}</h3>
        <p style="color:#4B392C;font-size:1.05rem;line-height:1.75;margin:0 0 1.4rem;">${note.body}</p>
        <p class="handwritten" style="font-size:1.45rem;color:#D6941E;margin:0;">— Always here for you in 2027 ✨</p>
      `);
    });
  });

  // ===================================================================
  // 13. SVG SPIN-THE-WHEEL
  // ===================================================================
  const wheelSlices = [
    { label: 'Photoshoot Walk', color: '#F2BE42', text: '#261911', desc: 'Golden hour light + zero excuses — official best photos session (iykyk)!' },
    { label: 'Chai & Baketi', color: '#C86353', text: '#FFF8EB', desc: 'Two cups of chai and two hours of unfiltered batchmate nonsense.' },
    { label: 'Treat on Me', color: '#637957', text: '#FFF8EB', desc: 'Screenshot this right now — snack/food treat officially owed!' },
    { label: 'Birthday Surprise', color: '#2B1C13', text: '#F2BE42', desc: 'Level-up celebration plan for your upcoming birthday!' },
    { label: 'Street Food Hunt', color: '#F6D88C', text: '#261911', desc: 'Zero diet rules, maximum taste test across favorite spots.' },
    { label: 'Sunset Stroll', color: '#DF9B8B', text: '#261911', desc: 'Good music, fresh air, and unhurried talks about everything & nothing.' },
    { label: 'Movie / Show Night', color: '#8DA37D', text: '#261911', desc: 'Pick the comfort movie — loud commentary mandatory.' },
    { label: 'Random Chaos', color: '#E2A73B', text: '#261911', desc: 'No itinerary, just good vibes and whatever hilarious detour happens.' }
  ];

  const wheelSvg = $('#wheelSvg');
  if (wheelSvg) {
    const cx = 180, cy = 180, r = 172;
    const step = (2 * Math.PI) / wheelSlices.length;
    wheelSlices.forEach((sl, i) => {
      const a1 = i * step - Math.PI / 2;
      const a2 = a1 + step;
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2);
      const y2 = cy + r * Math.sin(a2);
      const mid = (a1 + a2) / 2;
      const tx = cx + (r * 0.62) * Math.cos(mid);
      const ty = cy + (r * 0.62) * Math.sin(mid);
      let deg = (mid * 180) / Math.PI;
      if (Math.cos(mid) < 0) deg += 180;
      wheelSvg.innerHTML += `
        <path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${sl.color}" stroke="#FFFDF8" stroke-width="2" />
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${sl.text}" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg.toFixed(1)}, ${tx.toFixed(1)}, ${ty.toFixed(1)})">${sl.label}</text>
      `;
    });
  }

  let wheelAngle = 0;
  let spinning = false;
  function spinWheel() {
    if (spinning) return;
    spinning = true;
    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const chosen = Math.floor(Math.random() * wheelSlices.length);
    const sliceDeg = 360 / wheelSlices.length;
    // Align chosen slice midpoint under top pointer (0 deg)
    const targetMod = 360 - (chosen * sliceDeg + sliceDeg / 2);
    const currentMod = wheelAngle % 360;
    wheelAngle += extraSpins * 360 + ((targetMod - currentMod + 360) % 360);
    wheelSvg.style.transform = `rotate(${wheelAngle}deg)`;

    setTimeout(() => {
      spinning = false;
      const pick = wheelSlices[chosen];
      $('#wheelResultTitle').textContent = pick.label;
      $('#wheelResultDesc').textContent = pick.desc;
      launchConfetti(22);
      showToast(`Destiny picked: ${pick.label}!`);
    }, 4250);
  }
  $('#spinBtn')?.addEventListener('click', spinWheel);
  $('#spinBtnAlt')?.addEventListener('click', spinWheel);

  // ===================================================================
  // 14. TURNTABLE (WEB AUDIO SYNTH AMBIENT CHORDS)
  // ===================================================================
  const tracks = [
    { name: 'Golden Hour Chai', sub: 'Soft warm major-7th chords for late Dec 31 vibes.', chords: [[261.6, 329.6, 392.0, 493.9], [220.0, 261.6, 329.6, 392.0], [174.6, 220.0, 261.6, 329.6], [196.0, 246.9, 293.7, 392.0]] },
    { name: 'Midnight Spark', sub: 'Dreamy shimmering arpeggios for New Year countdown.', chords: [[293.7, 370.0, 440.0, 554.4], [246.9, 293.7, 370.0, 440.0], [196.0, 246.9, 293.7, 370.0], [220.0, 277.2, 329.6, 440.0]] },
    { name: 'Soft Smile', sub: 'Cozy music-box progression that feels like sunlight.', chords: [[329.6, 392.0, 493.9, 587.3], [261.6, 329.6, 392.0, 493.9], [220.0, 261.6, 329.6, 440.0], [196.0, 246.9, 293.7, 392.0]] }
  ];
  let currentTrack = 0;
  let audioCtx = null;
  let chordTimer = null;
  let chordIdx = 0;
  let isPlaying = false;

  function playChord() {
    if (!audioCtx || !isPlaying) return;
    const freqs = tracks[currentTrack].chords[chordIdx % 4];
    chordIdx++;
    const now = audioCtx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.032, now + idx * 0.08 + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.85);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.9);
    });
  }

  function stopAudio() {
    isPlaying = false;
    clearInterval(chordTimer);
    $('#vinylDisc').classList.remove('spinning');
    $('#vinylPlayBtn').textContent = '▶ Play Ambient Vibe';
    $('#nowPlayingStatus').textContent = 'PAUSED · SELECT TRACK';
  }

  function startAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    isPlaying = true;
    $('#vinylDisc').classList.add('spinning');
    $('#vinylPlayBtn').textContent = '❚❚ Pause Vibe';
    $('#nowPlayingStatus').textContent = `NOW PLAYING · 0${currentTrack + 1}`;
    playChord();
    chordTimer = setInterval(playChord, 2000);
  }

  $('#vinylPlayBtn')?.addEventListener('click', () => (isPlaying ? stopAudio() : startAudio()));
  $$('.track-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.track-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentTrack = Number(btn.dataset.track);
      chordIdx = 0;
      $('#nowPlayingTitle').textContent = tracks[currentTrack].name;
      $('#nowPlayingSub').textContent = tracks[currentTrack].sub;
      if (isPlaying) { stopAudio(); startAudio(); }
    });
  });

  // ===================================================================
  // 15. 2027 BUCKET LIST (LOCALSTORAGE)
  // ===================================================================
  const bucketItems = [
    'Click at least 10 museum-worthy photos of Shreya',
    'Celebrate her upcoming birthday properly 🎂',
    'Try a new aesthetic café together',
    'One spontaneous sunset walk with zero phones',
    'Endless chai & unfiltered baketi marathon',
    'Make a ridiculously fun 2027 core memory',
    'Survive exams/deadlines like absolute pros',
    'Share one loud "laughing till stomach hurts" moment',
    'Check off a big personal dream or goal',
    'Look back on Dec 31, 2027 proud of everything'
  ];
  let bucketState = store.get('shreya_bucket_2027', []);

  function renderBucket() {
    const wrap = $('#bucketList');
    wrap.innerHTML = '';
    bucketItems.forEach((text, idx) => {
      const done = bucketState.includes(idx);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `bucket-item ${done ? 'done' : ''}`;
      item.innerHTML = `<span class="bucket-box">${done ? '✓' : ''}</span><span>${text}</span>`;
      item.addEventListener('click', () => {
        if (bucketState.includes(idx)) bucketState = bucketState.filter((i) => i !== idx);
        else { bucketState.push(idx); showToast('Memory ticked! ✨'); }
        store.set('shreya_bucket_2027', bucketState);
        renderBucket();
      });
      wrap.appendChild(item);
    });
    $('#bucketDone').textContent = bucketState.length;
  }
  renderBucket();
  $('#resetBucketBtn')?.addEventListener('click', () => {
    bucketState = [];
    store.set('shreya_bucket_2027', bucketState);
    renderBucket();
    showToast('Bucket list reset for a fresh start!');
  });

  // ===================================================================
  // 16. APOLOGY COUPON BOOK
  // ===================================================================
  const coupons = [
    { id: 'c1', code: 'VOUCHER #01', title: 'Free Chai / Coffee', desc: 'Anytime you need a break or want to gossip for an hour.' },
    { id: 'c2', code: 'VOUCHER #02', title: 'Unlimited Retakes', desc: 'Official photographer will re-click until the angle is 11/10.' },
    { id: 'c3', code: 'VOUCHER #03', title: 'Instant Peace Treaty', desc: 'Valid whenever I say something silly — genuine sorry included.' },
    { id: 'c4', code: 'VOUCHER #04', title: 'One Food Treat', desc: 'Momos, dessert, or whatever craving wins that day.' },
    { id: 'c5', code: 'VOUCHER #05', title: 'Zero Arguing Pass', desc: 'You win the debate automatically. No appeals allowed.' },
    { id: 'c6', code: 'VOUCHER #06', title: 'Always-On Support', desc: 'Good days, chaotic days, tough days — har time sath milega.' }
  ];
  let claimedCoupons = store.get('shreya_coupons_2027', []);

  function renderCoupons() {
    const grid = $('#couponGrid');
    grid.innerHTML = '';
    coupons.forEach((c) => {
      const done = claimedCoupons.includes(c.id);
      const card = document.createElement('div');
      card.className = `coupon-card ${done ? 'redeemed' : ''}`;
      card.innerHTML = `
        ${done ? '<span class="coupon-stamp">CLAIMED ✓</span>' : ''}
        <div>
          <span class="mono" style="font-size:0.68rem;color:#D6941E;letter-spacing:0.12em;">${c.code}</span>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
        <button class="btn ${done ? 'btn-ghost' : 'btn-primary'} btn-sm" ${done ? 'disabled' : ''}>${done ? 'Already Claimed' : 'Redeem Coupon'}</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        claimedCoupons.push(c.id);
        store.set('shreya_coupons_2027', claimedCoupons);
        renderCoupons();
        launchConfetti(22);
        showToast(`"${c.title}" redeemed! Screenshot for proof 😄`);
      });
      grid.appendChild(card);
    });
  }
  renderCoupons();

  // ===================================================================
  // 17. BATCHMATE TRIVIA QUIZ
  // ===================================================================
  const quizData = [
    {
      q: 'What is Shreya’s undeniable superpower in the doorway photo?',
      opts: ['Making mustard yellow look like Vogue', 'Standing near wooden doors professionally', 'Both, obviously', 'Being mysterious'],
      ans: 2,
      fb: 'Correct! Zero debate, straight editorial perfection.'
    },
    {
      q: 'What happens first in the official New Year message?',
      opts: ['Instant baketi', 'Pehle kuch accha sa, fir thora baketi', 'A lecture on attendance', 'Silence'],
      ans: 1,
      fb: 'Exactly — balance between heartfelt and chaotic!'
    },
    {
      q: 'Whose birthday is coming up that has everyone excited?',
      opts: ['My neighbor’s cat', 'Shreya ji (itni blush bhi mat kr)', 'Nobody’s', 'The calendar’s'],
      ans: 1,
      fb: 'Caught smiling again! Pre-birthday hype is real 🎂'
    },
    {
      q: 'What is the official 2027 photography policy?',
      opts: ['No photos allowed', 'Blurry selfies only', 'Lemme click some best photos (iykyk)', 'Passport size only'],
      ans: 2,
      fb: 'Iykyk — upgraded portfolio coming soon in 2027 📸'
    },
    {
      q: 'What’s the final guarantee for life ahead?',
      opts: ['Maybe sometimes', 'Only on weekends', 'Mujhe har time sath milega', 'Terms & conditions apply'],
      ans: 2,
      fb: '100% locked in — no expiry date!'
    }
  ];
  let qIdx = 0, qScore = 0;

  function renderQuiz() {
    const card = $('#quizCard');
    if (qIdx >= quizData.length) {
      card.innerHTML = `
        <div class="center">
          <div style="font-size:3.2rem;margin-bottom:0.5rem;">${qScore >= 4 ? '🏆' : '✨'}</div>
          <h3>Score: ${qScore} / ${quizData.length}</h3>
          <p class="muted" style="margin:0.7rem 0 1.4rem;">${qScore === 5 ? 'Certified Batchmate Royalty! Perfect score.' : qScore >= 3 ? 'Solid win — extra chai treat unlocked!' : 'Cute attempt, now go re-read the message 😄'}</p>
          <button class="btn btn-primary" id="retryQuizBtn">Play Again</button>
        </div>
      `;
      $('#retryQuizBtn').addEventListener('click', () => { qIdx = 0; qScore = 0; renderQuiz(); });
      if (qScore >= 4) launchConfetti(30);
      return;
    }
    const item = quizData[qIdx];
    card.innerHTML = `
      <span class="mono" style="font-size:0.72rem;color:#D6941E;">QUESTION ${qIdx + 1} / ${quizData.length} · SCORE ${qScore}</span>
      <div class="quiz-q">${item.q}</div>
      <div class="quiz-options">
        ${item.opts.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join('')}
      </div>
      <div class="quiz-feedback" id="qFb" hidden></div>
    `;
    $$('.quiz-opt', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = Number(btn.dataset.i);
        const all = $$('.quiz-opt', card);
        all.forEach((b) => (b.disabled = true));
        if (pick === item.ans) {
          btn.classList.add('correct');
          qScore++;
        } else {
          btn.classList.add('wrong');
          all[item.ans].classList.add('correct');
        }
        const fb = $('#qFb', card);
        fb.hidden = false;
        fb.innerHTML = `<strong>${pick === item.ans ? 'Nice!' : 'Close!'}</strong> ${item.fb} <div style="margin-top:0.8rem;"><button class="btn btn-primary btn-sm" id="nextQBtn">${qIdx === quizData.length - 1 ? 'See Final Score' : 'Next Question →'}</button></div>`;
        $('#nextQBtn').addEventListener('click', () => { qIdx++; renderQuiz(); });
      });
    });
  }
  renderQuiz();

  // ===================================================================
  // 18. VIRTUAL WISH JAR
  // ===================================================================
  const defaultWishes = [
    'All the happiness & peace you truly deserve in 2027 💛',
    'Unforgettable birthday celebration coming very soon 🎂',
    'More beautiful memories, laughs & great clicks ✨'
  ];
  let wishes = store.get('shreya_wishes_2027', defaultWishes);

  function renderJar() {
    const stars = $('#jarStars');
    const list = $('#wishList');
    stars.innerHTML = '';
    list.innerHTML = '';
    wishes.forEach((w, idx) => {
      const s = document.createElement('span');
      s.className = 'jar-star';
      s.textContent = ['⭐', '✨', '🌟'][idx % 3];
      s.style.left = `${16 + ((idx * 29) % 66)}%`;
      s.style.bottom = `${10 + ((idx * 21) % 68)}%`;
      s.style.animationDelay = `${(idx * 0.4) % 2.5}s`;
      stars.appendChild(s);

      const pill = document.createElement('div');
      pill.className = 'wish-pill';
      pill.textContent = w;
      list.prepend(pill);
    });
    $('#jarCountLabel').textContent = `${wishes.length} star${wishes.length === 1 ? '' : 's'} glowing inside`;
  }
  renderJar();

  $('#wishForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#wishInput');
    const val = input.value.trim();
    if (!val) return;
    wishes.push(val);
    store.set('shreya_wishes_2027', wishes);
    input.value = '';
    renderJar();
    launchConfetti(18);
    showToast('Wish sealed inside the 2027 jar! ⭐');
  });

  // ===================================================================
  // 19. COMPLIMENT DISPENSER (20 NOTES)
  // ===================================================================
  const compliments = [
    'Shreya, your smile literally turns stone steps into a movie poster.',
    'You carry that rare calm-yet-chaotic energy everyone loves being around.',
    'Mustard yellow was honestly invented hoping you’d wear that kurta.',
    'Even on random boring days, talking to you lifts the mood immediately.',
    'You have top-tier batchmate loyalty and 100/10 vibe consistency.',
    'You deserve every tiny quiet joy AND every massive win this year.',
    'Never lose your kindness — it shows up even when you don’t notice.',
    'Honestly, your laugh is way more contagious than you admit.',
    'Good lighting follows you around like it’s on your payroll.',
    'You’re way stronger and smarter than your overthinking brain claims.',
    'Thanks for making 2026 feel lighter and genuinely memorable.',
    'Certified main character energy without even trying too hard.',
    'You make simple moments feel like scenes worth keeping.',
    'Future birthday girl glow is already loading at 92% ✨',
    'There is genuinely nobody who pulls off effortless grace like you.',
    'Your sense of humor + dramatic reactions = undefeated combo.',
    'Hope 2027 treats you as kindly as you treat everyone around you.',
    'Yes, you look great in photos — stop arguing with the photographer!',
    'Stay exactly the way you are. No software update needed.',
    'Proud to have you as a batchmate and favorite homegirl, always!'
  ];
  let compIdx = 0;
  $('#nextCompBtn')?.addEventListener('click', () => {
    compIdx = (compIdx + 1) % compliments.length;
    $('#compIndex').textContent = `NOTE #${String(compIdx + 1).padStart(2, '0')} / ${compliments.length}`;
    $('#compText').textContent = `"${compliments[compIdx]}"`;
  });

  // ===================================================================
  // 20. 3D FLIP CARDS
  // ===================================================================
  const flipPairs = [
    { front: '“I looked awkward in that photo.”', back: 'Literally looked like a golden-hour magazine cover on wooden steps.' },
    { front: '“I’m not even blushing.”', back: 'Caught smiling from across the screen. Evidence submitted.' },
    { front: '“Just a normal year.”', back: 'Thanks to you, 2026 turned into a memory bank worth keeping.' },
    { front: '“Bas 5 minute mein aa rhi.”', back: 'Translation: we have time to finish half a chapter and two snacks.' },
    { front: '“Maybe nobody remembers my birthday.”', back: 'We’re literally hyped BEFORE December even ended 🎂' },
    { front: '“Are you really gonna stick around?”', back: 'Life mein mujhe har time sath milega — zero fine print.' }
  ];
  const flipGrid = $('#flipGrid');
  flipPairs.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <span class="flip-tag">SHREYA SAYS · 0${idx + 1}</span>
          <p class="serif-italic">${p.front}</p>
          <span class="mono small muted">Tap to flip ↻</span>
        </div>
        <div class="flip-face flip-back">
          <span class="flip-tag">ACTUAL TRUTH</span>
          <p>${p.back}</p>
        </div>
      </div>
    `;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    flipGrid?.appendChild(card);
  });

  // ===================================================================
  // 21. GOLD FOIL SCRATCH CARD
  // ===================================================================
  const scratchCanvas = $('#scratchCanvas');
  const sCtx = scratchCanvas ? scratchCanvas.getContext('2d') : null;
  let isScratching = false;
  let scratchDone = false;

  function initFoil() {
    if (!sCtx) return;
    scratchDone = false;
    sCtx.globalCompositeOperation = 'source-over';
    const grad = sCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
    grad.addColorStop(0, '#D49A28');
    grad.addColorStop(0.45, '#F5D26A');
    grad.addColorStop(1, '#B87C14');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

    // Subtle diagonal foil sheen
    sCtx.strokeStyle = 'rgba(255,255,255,0.22)';
    sCtx.lineWidth = 2;
    for (let x = -240; x < 760; x += 28) {
      sCtx.beginPath();
      sCtx.moveTo(x, 0);
      sCtx.lineTo(x + 240, 240);
      sCtx.stroke();
    }
    sCtx.fillStyle = '#3B2505';
    sCtx.font = '700 22px "Fraunces", serif';
    sCtx.textAlign = 'center';
    sCtx.fillText('✨ Scratch Here, Shreya ✨', scratchCanvas.width / 2, 114);
    sCtx.font = '500 13px "JetBrains Mono", monospace';
    sCtx.fillText('DRAG MOUSE OR FINGER TO REVEAL', scratchCanvas.width / 2, 146);
  }

  function scratchAt(clientX, clientY) {
    if (!sCtx) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * scratchCanvas.width;
    const y = ((clientY - rect.top) / rect.height) * scratchCanvas.height;
    sCtx.globalCompositeOperation = 'destination-out';
    sCtx.beginPath();
    sCtx.arc(x, y, 26, 0, Math.PI * 2);
    sCtx.fill();

    if (!scratchDone && Math.random() < 0.08) {
      const data = sCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      let clear = 0;
      for (let i = 3; i < data.length; i += 40) {
        if (data[i] === 0) clear++;
      }
      if (clear / (data.length / 40) > 0.45) {
        scratchDone = true;
        sCtx.clearRect(0, 0, scratchCanvas.width, scratchCanvas.height);
        launchConfetti(30);
        showToast('Secret 2027 blessing unlocked! 💛');
      }
    }
  }

  if (scratchCanvas) {
    initFoil();
    scratchCanvas.addEventListener('pointerdown', (e) => { isScratching = true; scratchAt(e.clientX, e.clientY); });
    window.addEventListener('pointermove', (e) => { if (isScratching) scratchAt(e.clientX, e.clientY); });
    window.addEventListener('pointerup', () => { isScratching = false; });
    $('#resetScratchBtn')?.addEventListener('click', initFoil);
  }

  // ===================================================================
  // 22. FORTUNE COOKIE
  // ===================================================================
  const fortunes = [
    'Your next big smile is closer than you think — and your birthday cake too.',
    '2027 will reward the brave ideas you almost kept to yourself.',
    'An unforgettable candid photo is waiting for good evening sunlight.',
    'Unexpected good news arrives right when you stop overthinking it.',
    'This year brings softer mornings, louder laughs, and zero fake energy.',
    'Someone owes you a chai treat. Collect with full confidence.',
    'The best memories of 2027 haven’t even been planned yet!'
  ];
  let lastFortune = -1;
  $('#cookieBtn')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    btn.classList.remove('crack');
    void btn.offsetWidth;
    btn.classList.add('crack');
    let pick;
    do { pick = Math.floor(Math.random() * fortunes.length); } while (pick === lastFortune);
    lastFortune = pick;
    $('#fortuneText').textContent = fortunes[pick];
    const n1 = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
    const n2 = String(13 + Math.floor(Math.random() * 18)).padStart(2, '0');
    $('#luckyNums').textContent = `LUCKY NUMBERS: ${n1} · ${n2} · 27 · ∞`;
  });

  // ===================================================================
  // 23. STICKY NOTE WALL ("YAAD AANE SE BATA DUNGA")
  // ===================================================================
  const defaultNotes = [
    { text: 'Aur kuch bolna tha… still loading inside my brain 🧠', meta: 'NOTE #01 · PENDING', cls: 'sn-yellow' },
    { text: 'Reminder: don’t dodge the camera in 2027 (iykyk) 📸', meta: 'NOTE #02 · IMPORTANT', cls: 'sn-blush' },
    { text: 'Birthday countdown hype officially active! 🎂', meta: 'NOTE #03 · EXCITED', cls: 'sn-cream' },
    { text: 'Sorry agar kabhi kuch glt bola/kiya ho — always genuine 💛', meta: 'NOTE #04 · HEART', cls: 'sn-sage' }
  ];
  let wallNotes = store.get('shreya_wall_2027', defaultNotes);

  function renderWall() {
    const wall = $('#stickyWall');
    wall.innerHTML = '';
    wallNotes.forEach((n) => {
      const card = document.createElement('div');
      card.className = `sticky-note ${n.cls}`;
      const p = document.createElement('p');
      p.textContent = n.text;
      const meta = document.createElement('span');
      meta.textContent = n.meta;
      card.append(p, meta);
      wall.appendChild(card);
    });
  }
  renderWall();

  $('#addNoteForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#noteInput');
    const text = input.value.trim();
    if (!text) return;
    const clsList = ['sn-yellow', 'sn-blush', 'sn-cream', 'sn-sage'];
    wallNotes.push({
      text,
      meta: `PINNED BY SHREYA · #${String(wallNotes.length + 1).padStart(2, '0')}`,
      cls: clsList[wallNotes.length % clsList.length]
    });
    store.set('shreya_wall_2027', wallNotes);
    input.value = '';
    renderWall();
    showToast('Pinned right onto the board! 📌');
  });

  // Gentle welcome burst on first load
  setTimeout(() => triggerFireworks(2), 650);
})();
