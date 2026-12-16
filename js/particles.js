/**
 * THE GOLDEN CHAPTER — Atmospheric Canvas Engine
 * Renders golden dust, twinkling stars, articulated butterflies,
 * countdown radial vortex, floral petal splash, and settled petals.
 */

window.GoldenAtmosphere = (() => {
  const canvas = document.getElementById('atmosphere-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;

  let mode = 'ambient'; // 'ambient' | 'vortex' | 'bloom' | 'settled'
  let theme = 'champagne'; // 'champagne' | 'girl' | 'boy' | 'neutral'

  const dust = [];
  const stars = [];
  const butterflies = [];
  const petals = [];
  const hearts = [];
  const bursts = [];

  const THEME_PETALS = {
    champagne: ['#F6E6BE', '#E5C47A', '#FFF9EC', '#EAD3A0'],
    girl: ['#F6DDE1', '#E3ACB4', '#FFF7F8', '#E9C398'],
    boy: ['#DCE9F4', '#9EBBD2', '#F8FBFE', '#E9D39D'],
    neutral: ['#F9EBC8', '#E8CA82', '#F4D8DC', '#D8E6F1']
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbient() {
    dust.length = 0;
    stars.length = 0;
    butterflies.length = 0;

    const dustCount = width < 520 ? 34 : 52;
    for (let i = 0; i < dustCount; i++) {
      dust.push(createDust(true));
    }

    const starCount = width < 520 ? 16 : 24;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: rand(0, width),
        y: rand(0, height),
        size: rand(3, 6.5),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.015, 0.038)
      });
    }

    const bCount = width < 520 ? 2 : 3;
    for (let i = 0; i < bCount; i++) {
      butterflies.push(createButterfly(true));
    }
  }

  function createDust(randomY = false) {
    return {
      x: rand(0, width),
      y: randomY ? rand(0, height) : height + rand(10, 40),
      r: rand(1.1, 3.2),
      vy: rand(-0.45, -0.15),
      vx: rand(-0.18, 0.18),
      alpha: rand(0.25, 0.78),
      wobble: rand(0, Math.PI * 2),
      wobbleSpeed: rand(0.01, 0.025),
      angle: rand(0, Math.PI * 2),
      radius: rand(Math.max(width, height) * 0.28, Math.max(width, height) * 0.65)
    };
  }

  function createButterfly(randomPos = false) {
    return {
      x: randomPos ? rand(width * 0.12, width * 0.88) : (Math.random() < 0.5 ? -24 : width + 24),
      y: rand(height * 0.16, height * 0.82),
      vx: rand(0.28, 0.62) * (Math.random() < 0.5 ? 1 : -1),
      vy: rand(-0.22, 0.22),
      size: rand(7, 11),
      flapPhase: rand(0, Math.PI * 2),
      flapSpeed: rand(0.11, 0.17),
      alpha: rand(0.45, 0.78)
    };
  }

  function createPetal(splashFromCenter = false) {
    const palette = THEME_PETALS[theme] || THEME_PETALS.champagne;
    const color = palette[Math.floor(Math.random() * palette.length)];

    if (splashFromCenter) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(2.2, 7.5);
      return {
        x: width / 2 + rand(-24, 24),
        y: height / 2 + rand(-24, 24),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(0.5, 2.2),
        size: rand(6, 13),
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.04, 0.04),
        flutterPhase: rand(0, Math.PI * 2),
        flutterSpeed: rand(0.03, 0.07),
        color,
        alpha: rand(0.75, 0.96),
        settled: false,
        settleY: height - rand(6, 26)
      };
    }

    return {
      x: rand(0, width),
      y: rand(-40, -10),
      vx: rand(-0.45, 0.45),
      vy: rand(0.65, 1.45),
      size: rand(6, 12),
      rot: rand(0, Math.PI * 2),
      rotSpeed: rand(-0.025, 0.025),
      flutterPhase: rand(0, Math.PI * 2),
      flutterSpeed: rand(0.025, 0.055),
      color,
      alpha: rand(0.65, 0.9),
      settled: false,
      settleY: height - rand(6, 28)
    };
  }

  function createHeart() {
    return {
      x: rand(width * 0.1, width * 0.9),
      y: height + rand(10, 60),
      vy: rand(-0.9, -0.45),
      size: rand(5, 9),
      sway: rand(0, Math.PI * 2),
      alpha: rand(0.28, 0.56)
    };
  }

  function drawStar(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#FFF7D6';
    ctx.shadowColor = 'rgba(244, 208, 120, 0.85)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * (size * 0.28), Math.sin(a + Math.PI / 4) * (size * 0.28));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawButterfly(b) {
    const wingScale = 0.35 + 0.65 * Math.abs(Math.sin(b.flapPhase));
    const heading = Math.atan2(b.vy, b.vx) + Math.PI / 2;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(heading);
    ctx.globalAlpha = b.alpha;

    const wingFill =
      theme === 'girl' ? 'rgba(246, 212, 218, 0.85)' :
      theme === 'boy' ? 'rgba(216, 232, 245, 0.85)' :
      'rgba(255, 244, 212, 0.85)';

    ctx.fillStyle = wingFill;
    ctx.strokeStyle = 'rgba(194, 148, 60, 0.7)';
    ctx.lineWidth = 0.7;

    // Left & Right articulated wings
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.scale(dir * wingScale, 1);
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.bezierCurveTo(b.size * 1.1, -b.size * 1.1, b.size * 1.3, b.size * 0.15, 0, b.size * 0.25);
      ctx.bezierCurveTo(b.size * 0.9, b.size * 0.45, b.size * 0.8, b.size * 1.1, 0, b.size * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Body filament
    ctx.strokeStyle = 'rgba(128, 92, 32, 0.75)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, -b.size * 0.45);
    ctx.lineTo(0, b.size * 0.55);
    ctx.stroke();

    ctx.restore();
  }

  function drawPetal(p) {
    const tilt = 0.42 + 0.58 * Math.cos(p.flutterPhase);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(tilt, 1);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.strokeStyle = 'rgba(196, 154, 78, 0.25)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.4, p.size * 0.85, p.size * 0.75, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.75, -p.size * 0.9, -p.size * 0.4, 0, -p.size);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawHeart(h) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.globalAlpha = h.alpha;
    ctx.fillStyle =
      theme === 'girl' ? '#E8B5BD' :
      theme === 'boy' ? '#AEC8DC' :
      '#F3DFAF';
    const s = h.size;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.45, -s * 0.45, -s * 1.15, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.45, -s * 1.15, s, -s * 0.45, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    // 1. Dust Particles (Ambient float vs Countdown Radial Vortex)
    if (mode === 'vortex') {
      const cx = width / 2;
      const cy = height / 2;
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.radius -= 2.4;
        d.angle += 0.028;
        if (d.radius < 14) {
          d.radius = rand(Math.max(width, height) * 0.38, Math.max(width, height) * 0.7);
          d.angle = rand(0, Math.PI * 2);
        }
        const px = cx + Math.cos(d.angle) * d.radius;
        const py = cy + Math.sin(d.angle) * d.radius;

        ctx.save();
        ctx.globalAlpha = Math.min(0.92, d.alpha + 0.2);
        ctx.fillStyle = '#FFF5D0';
        ctx.shadowColor = 'rgba(255, 224, 130, 0.9)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, d.r * 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else {
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.wobble += d.wobbleSpeed;
        d.x += d.vx + Math.sin(d.wobble) * 0.22;
        d.y += d.vy;
        if (d.y < -12) {
          Object.assign(d, createDust(false));
        }

        ctx.save();
        ctx.globalAlpha = d.alpha;
        ctx.fillStyle = '#FFF6D8';
        ctx.shadowColor = 'rgba(235, 195, 108, 0.75)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 2. Twinkling Stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += s.speed;
      const alpha = 0.16 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
      drawStar(s.x, s.y, s.size, alpha);
    }

    // 3. Butterflies
    if (mode !== 'vortex') {
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        b.flapPhase += b.flapSpeed;
        b.x += b.vx;
        b.y += b.vy + Math.sin(b.flapPhase * 0.35) * 0.28;
        if (b.x < -50 || b.x > width + 50 || b.y < -40 || b.y > height + 40) {
          Object.assign(b, createButterfly(false));
        }
        drawButterfly(b);
      }
    }

    // 4. Petals (Bloom splash + gentle drift + Settled resting state)
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      if (!p.settled) {
        p.flutterPhase += p.flutterSpeed;
        p.rot += p.rotSpeed;

        if (mode === 'bloom') {
          p.vx *= 0.985;
          p.vy = p.vy * 0.98 + 0.025;
          p.x += p.vx + Math.sin(p.flutterPhase) * 0.45;
          p.y += p.vy;
          if (p.y > height + 30) {
            Object.assign(p, createPetal(false));
          }
        } else if (mode === 'settled') {
          p.x += p.vx + Math.sin(p.flutterPhase) * 0.3;
          p.y += Math.max(0.45, p.vy * 0.65);
          if (p.y >= p.settleY) {
            p.y = p.settleY;
            p.settled = true;
          }
        }
      }
      drawPetal(p);
    }

    // 5. Floating Subtle Hearts (Bloom only)
    if (mode === 'bloom') {
      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        h.sway += 0.03;
        h.x += Math.sin(h.sway) * 0.35;
        h.y += h.vy;
        if (h.y < -20) {
          Object.assign(h, createHeart());
        }
        drawHeart(h);
      }
    }

    // 6. One-shot Sparkle Bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const pt = bursts[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vx *= 0.95;
      pt.vy *= 0.95;
      pt.life -= 0.025;
      if (pt.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      drawStar(pt.x, pt.y, pt.size * pt.life, pt.life);
    }

    rafId = requestAnimationFrame(tick);
  }

  function start() {
    resize();
    initAmbient();
    window.addEventListener('resize', () => {
      resize();
      if (mode === 'ambient') initAmbient();
    });
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  return {
    start,
    setTheme(nextTheme) {
      theme = nextTheme;
    },
    setMode(nextMode) {
      mode = nextMode;
      if (nextMode === 'ambient') {
        petals.length = 0;
        hearts.length = 0;
        butterflies.length = 0;
        const bCount = width < 520 ? 2 : 3;
        for (let i = 0; i < bCount; i++) butterflies.push(createButterfly(true));
      } else if (nextMode === 'vortex') {
        petals.length = 0;
        hearts.length = 0;
      } else if (nextMode === 'bloom') {
        petals.length = 0;
        hearts.length = 0;
        const splashCount = width < 520 ? 48 : 72;
        for (let i = 0; i < splashCount; i++) petals.push(createPetal(true));
        const heartCount = width < 520 ? 10 : 14;
        for (let i = 0; i < heartCount; i++) hearts.push(createHeart());
        // Add a couple extra butterflies for the reveal
        while (butterflies.length < (width < 520 ? 4 : 6)) {
          butterflies.push(createButterfly(true));
        }
      } else if (nextMode === 'settled') {
        hearts.length = 0;
        // Keep up to 24 petals and let them settle along the bottom
        petals.splice(24);
        petals.forEach((p, idx) => {
          p.settled = idx < 12;
          p.settleY = height - rand(8, 28);
          if (p.settled) {
            p.y = p.settleY;
            p.x = rand(18, width - 18);
          } else {
            p.vx = rand(-0.3, 0.3);
            p.vy = rand(0.5, 1.0);
          }
        });
        while (petals.length < 20) {
          const p = createPetal(false);
          p.settled = true;
          p.x = rand(18, width - 18);
          p.y = p.settleY;
          petals.push(p);
        }
      }
    },
    burstAt(x, y, count = 22) {
      for (let i = 0; i < count; i++) {
        const angle = rand(0, Math.PI * 2);
        const speed = rand(1.4, 5.2);
        bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: rand(4, 8),
          life: 1
        });
      }
    }
  };
})();
