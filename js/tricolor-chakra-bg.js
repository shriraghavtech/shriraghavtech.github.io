/* ============================================================
   SHRI RAGHAV TECH — TRICOLOR & ASHOKA CHAKRA ANIMATED CANVAS
   Renders smooth fluid Indian Flag tricolor gradients (Saffron,
   White, Green) and floating rotating 24-spoke Ashoka Chakra particles.
   ============================================================ */

(function () {
  'use strict';

  function initTricolorCanvas() {
    let canvas = document.getElementById('indian-flag-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'indian-flag-canvas';
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', function () {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // ── Particle System for Ashoka Chakras ──
    const chakras = [];
    const numChakras = 18;

    for (let i = 0; i < numChakras; i++) {
      chakras.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 20 + 15, // 15px to 35px
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.4,
        opacity: Math.random() * 0.25 + 0.1,
        spokes: 24
      });
    }

    // ── Glowing Light Sparkles ──
    const sparkles = [];
    const numSparkles = 25;
    const colors = ['rgba(255, 153, 51, ', 'rgba(255, 255, 255, ', 'rgba(19, 136, 8, ', 'rgba(0, 0, 128, '];

    for (let i = 0; i < numSparkles; i++) {
      sparkles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        colorBase: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.2,
        vy: -0.1 - Math.random() * 0.3,
        pulse: Math.random() * Math.PI
      });
    }

    let time = 0;

    // ── Draw Single Ashoka Chakra ──
    function drawChakra(x, y, radius, rotation, opacity) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = '#000080';
      ctx.fillStyle = '#000080';
      ctx.lineWidth = Math.max(1, radius * 0.06);

      // Outer Ring
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Inner Ring
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fill();

      // 24 Spokes
      const step = (Math.PI * 2) / 24;
      for (let i = 0; i < 24; i++) {
        const angle = i * step;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        ctx.stroke();

        // Small triangular or bead tip at outer edge
        const beadX = Math.cos(angle + step / 2) * (radius * 0.92);
        const beadY = Math.sin(angle + step / 2) * (radius * 0.92);
        ctx.beginPath();
        ctx.arc(beadX, beadY, Math.max(0.8, radius * 0.025), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // ── Animation Loop ──
    function animate() {
      time += 0.005;
      ctx.clearRect(0, 0, width, height);

      // 1. Fluid Tricolor Ambient Background Gradients
      const saffronGradient = ctx.createRadialGradient(
        width * 0.2 + Math.sin(time) * 100,
        height * 0.15 + Math.cos(time * 0.8) * 80,
        50,
        width * 0.2,
        height * 0.15,
        width * 0.6
      );
      saffronGradient.addColorStop(0, 'rgba(255, 153, 51, 0.18)');
      saffronGradient.addColorStop(0.5, 'rgba(255, 153, 51, 0.06)');
      saffronGradient.addColorStop(1, 'rgba(255, 153, 51, 0)');

      ctx.fillStyle = saffronGradient;
      ctx.fillRect(0, 0, width, height);

      const greenGradient = ctx.createRadialGradient(
        width * 0.8 + Math.cos(time * 1.1) * 90,
        height * 0.85 + Math.sin(time * 0.9) * 80,
        50,
        width * 0.8,
        height * 0.85,
        width * 0.65
      );
      greenGradient.addColorStop(0, 'rgba(19, 136, 8, 0.16)');
      greenGradient.addColorStop(0.5, 'rgba(19, 136, 8, 0.05)');
      greenGradient.addColorStop(1, 'rgba(19, 136, 8, 0)');

      ctx.fillStyle = greenGradient;
      ctx.fillRect(0, 0, width, height);

      const centerWhiteGlow = ctx.createRadialGradient(
        width * 0.5 + Math.sin(time * 0.7) * 50,
        height * 0.5 + Math.cos(time * 0.6) * 50,
        20,
        width * 0.5,
        height * 0.5,
        width * 0.5
      );
      centerWhiteGlow.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
      centerWhiteGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = centerWhiteGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Render & Update Floating Ashoka Chakras
      for (let i = 0; i < chakras.length; i++) {
        const c = chakras[i];
        c.rotation += c.rotSpeed;
        c.y += c.vy;
        c.x += c.vx + Math.sin(time + i) * 0.2;

        // Wrap around screen
        if (c.y < -c.radius * 2) {
          c.y = height + c.radius * 2;
          c.x = Math.random() * width;
        }
        if (c.x < -c.radius * 2) c.x = width + c.radius * 2;
        if (c.x > width + c.radius * 2) c.x = -c.radius * 2;

        drawChakra(c.x, c.y, c.radius, c.rotation, c.opacity);
      }

      // 3. Render Light Sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const s = sparkles[i];
        s.y += s.vy;
        s.pulse += 0.03;
        const currentOpacity = (Math.sin(s.pulse) * 0.3 + 0.5) * s.opacity;

        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }

        ctx.save();
        ctx.fillStyle = s.colorBase + currentOpacity + ')';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTricolorCanvas);
  } else {
    initTricolorCanvas();
  }
})();
