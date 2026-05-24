/* ==========================================================
   Gunjan Malviya — Portfolio
   Animations & interactivity
   ========================================================== */

// ---------- Particle background ----------
(() => {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  const COUNT = window.innerWidth < 700 ? 40 : 80;

  const resize = () => {
    w = canvas.width = window.innerWidth * window.devicePixelRatio;
    h = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
  };
  resize();
  window.addEventListener('resize', resize);

  const colors = ['rgba(124, 92, 255,', 'rgba(0, 212, 255,', 'rgba(255, 92, 174,'];

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.6,
      c: colors[Math.floor(Math.random() * colors.length)],
      a: Math.random() * 0.5 + 0.2,
    });
  }

  const mouse = { x: -9999, y: -9999 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX * window.devicePixelRatio;
    mouse.y = e.clientY * window.devicePixelRatio;
  });

  const animate = () => {
    ctx.clearRect(0, 0, w, h);

    for (let p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120 * window.devicePixelRatio) {
        const force = (120 * window.devicePixelRatio - dist) / (120 * window.devicePixelRatio);
        p.x += (dx / dist) * force * 0.8;
        p.y += (dy / dist) * force * 0.8;
      }

      ctx.beginPath();
      ctx.fillStyle = p.c + p.a + ')';
      ctx.arc(p.x, p.y, p.r * window.devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    }

    // Connect lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 140 * window.devicePixelRatio) {
          const op = (1 - d / (140 * window.devicePixelRatio)) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(124, 92, 255, ${op})`;
          ctx.lineWidth = 0.5 * window.devicePixelRatio;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  };
  animate();
})();

// ---------- Custom cursor ----------
(() => {
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursor-dot');
  if (!cursor || !dot) return;
  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.style.display = 'none';
    dot.style.display = 'none';
    return;
  }

  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  const tick = () => {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    requestAnimationFrame(tick);
  };
  tick();

  document.querySelectorAll('a, button, .project-card, .channel, .chip, .ach').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
})();

// ---------- Typed effect ----------
(() => {
  const target = document.getElementById('typed');
  if (!target) return;
  const phrases = [
    'Software Engineer',
    'Angular Developer',
    'React.js Developer',
    'Frontend Engineer',
    'Full-Stack Developer',
    'Problem Solver',
  ];
  let pi = 0, ci = 0, deleting = false;

  const tick = () => {
    const phrase = phrases[pi];
    if (!deleting) {
      target.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        return setTimeout(tick, 1600);
      }
      setTimeout(tick, 70 + Math.random() * 50);
    } else {
      target.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        return setTimeout(tick, 280);
      }
      setTimeout(tick, 35);
    }
  };
  setTimeout(tick, 700);
})();

// ---------- Reveal on scroll ----------
(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 70);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

// ---------- Counters ----------
(() => {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    const step = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = target < 10 ? (target * eased).toFixed(0) : Math.floor(target * eased);
      el.textContent = value + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animate(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => observer.observe(c));
})();

// ---------- Skill bars ----------
(() => {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const lvl = e.target.dataset.level;
        const fill = e.target.querySelector('.bar-fill');
        if (fill) fill.style.width = lvl + '%';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach((b) => observer.observe(b));
})();

// ---------- Nav: scroll state, active section, mobile toggle ----------
(() => {
  const nav = document.getElementById('nav');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const toggle = document.getElementById('nav-toggle');
  const linksWrap = document.querySelector('.nav-links');
  const progress = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 40);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = ((y / max) * 100) + '%';
    }

    let current = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (y >= top) current = sec.id;
    });
    links.forEach((l) => l.classList.toggle('active', l.dataset.section === current));
  });

  if (toggle && linksWrap) {
    toggle.addEventListener('click', () => linksWrap.classList.toggle('open'));
    links.forEach((l) => l.addEventListener('click', () => linksWrap.classList.remove('open')));
  }
})();

// ---------- Project tilt + glow tracking ----------
(() => {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });
})();

// ---------- Smooth anchor scroll with offset ----------
(() => {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
})();
