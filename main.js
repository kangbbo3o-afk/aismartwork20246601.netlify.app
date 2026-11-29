document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll progress bar & active navigation dot
  const prog = document.getElementById('prog');
  const navLinks = Array.from(document.querySelectorAll('#dots a'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (prog) prog.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    let currentIdx = 0;
    sections.forEach((sec, idx) => {
      if (scrollTop >= sec.offsetTop - window.innerHeight * 0.42) {
        currentIdx = idx;
      }
    });
    navLinks.forEach((link, idx) => {
      link.classList.toggle('on', idx === currentIdx);
    });
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Build 100-dot grid (12 dots highlighted for ~11.5% churn)
  const dotgrid = document.getElementById('dotgrid');
  if (dotgrid) {
    for (let i = 0; i < 100; i++) {
      const dot = document.createElement('span');
      if (i < 12) dot.className = 'churn';
      dotgrid.appendChild(dot);
    }
  }

  // 3. IntersectionObserver for reveal & bar animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.rv, .pair, .cols').forEach(el => observer.observe(el));

  // 4. Subtle ambient Web Audio synthesizer (no external mp3 dependency failure)
  const sndBtn = document.getElementById('snd');
  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;

  function toggleAmbientSound() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.04;
      masterGain.connect(audioCtx.destination);

      const freqs = [110, 164.81, 220, 277.18];
      freqs.forEach(freq => {
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(masterGain);
        osc.start();
      });
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    isPlaying = !isPlaying;
    masterGain.gain.setTargetAtTime(isPlaying ? 0.04 : 0.0, audioCtx.currentTime, 0.2);
    sndBtn.setAttribute('aria-pressed', String(isPlaying));
    sndBtn.textContent = isPlaying ? '♪ 배경음 끄기' : '♪ 배경음 켜기';
  }
  if (sndBtn) sndBtn.addEventListener('click', toggleAmbientSound);

  // 5. Hero subtle particle canvas
  const cv = document.getElementById('cv');
  if (cv) {
    const ctx = cv.getContext('2d');
    let w, h, particles;
    function resize() {
      w = cv.width = cv.offsetWidth;
      h = cv.height = cv.offsetHeight;
      particles = Array.from({ length: 42 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        gold: Math.random() < 0.12
      }));
    }
    window.addEventListener('resize', resize);
    resize();

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(212, 168, 75, 0.65)' : 'rgba(148, 163, 184, 0.22)';
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // 6. Modal & Lightbox handling
  const ovMotion = document.getElementById('ovMotion');
  const ovBook = document.getElementById('ovBook');
  const lb = document.getElementById('lb');
  const lbImg = lb ? lb.querySelector('img') : null;

  function openOverlay(ov) {
    if (!ov) return;
    const iframe = ov.querySelector('iframe');
    if (iframe && !iframe.src && iframe.dataset.src) {
      iframe.src = iframe.dataset.src;
    }
    ov.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    [ovMotion, ovBook, lb].forEach(ov => {
      if (ov) ov.classList.remove('open');
    });
    if (ovMotion) {
      const f = ovMotion.querySelector('iframe');
      if (f) f.src = '';
    }
    document.body.style.overflow = '';
  }

  const openMotionBtn = document.getElementById('openMotion');
  if (openMotionBtn) {
    openMotionBtn.addEventListener('click', () => openOverlay(ovMotion));
    openMotionBtn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openOverlay(ovMotion); }
    });
  }

  ['openBook', 'openBook2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => openOverlay(ovBook));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openOverlay(ovBook); }
      });
    }
  });

  document.querySelectorAll('[data-close], .lb-close').forEach(btn => {
    btn.addEventListener('click', closeAllOverlays);
  });

  document.querySelectorAll('.gal img').forEach(img => {
    img.addEventListener('click', () => {
      if (!lb || !lbImg) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lb) {
    lb.addEventListener('click', e => {
      if (e.target === lb) closeAllOverlays();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllOverlays();
  });
});
