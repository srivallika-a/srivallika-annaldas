import { useEffect, useRef } from 'react';

const PALETTE = [
  { rgb: '56, 189, 248', weight: 0.44 },  // Cyan-blue
  { rgb: '99, 102, 241', weight: 0.32 },  // Indigo-blue
  { rgb: '168, 85, 247', weight: 0.24 },  // Soft purple
];

function pickColor() {
  const roll = Math.random();
  let cumulative = 0;
  for (let i = 0; i < PALETTE.length; i += 1) {
    cumulative += PALETTE[i].weight;
    if (roll <= cumulative) return PALETTE[i].rgb;
  }
  return PALETTE[0].rgb;
}

/**
 * Pre-renders small radial glow sprites per palette color so drawing hundreds
 * of glowing nodes stays fast without expensive per-frame canvas shadowBlur.
 */
function createGlowSprites() {
  const size = 32;
  const half = size / 2;

  return PALETTE.reduce((acc, { rgb }) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');

    if (octx) {
      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, `rgba(${rgb}, 0.95)`);
      grad.addColorStop(0.28, `rgba(${rgb}, 0.45)`);
      grad.addColorStop(0.65, `rgba(${rgb}, 0.1)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
    }

    acc[rgb] = offscreen;
    return acc;
  }, {});
}

function getConfig(width, height) {
  const isMobile = width < 768;
  const area = width * height;
  const count = isMobile
    ? Math.min(100, Math.max(65, Math.floor(area / 6800)))
    : Math.min(280, Math.max(200, Math.floor(area / 6200)));

  return {
    isMobile,
    count,
    connectionDist: isMobile ? 92 : 114,
    pointerRadius: isMobile ? 130 : 175,
    glowRadius: isMobile ? 190 : 280,
    maxLinksPerNode: isMobile ? 4 : 5,
  };
}

function createParticle(width, height) {
  // Depth creates layered parallax, size, and opacity variation
  const depth = 0.25 + Math.random() * 0.75;
  const angle = Math.random() * Math.PI * 2;
  const speed = (0.08 + Math.random() * 0.16) * (0.45 + depth * 0.55);

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    baseVx: Math.cos(angle) * speed,
    baseVy: Math.sin(angle) * speed,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    depth,
    radius: 0.75 + depth * 1.45,
    alpha: 0.18 + depth * 0.46,
    phase: Math.random() * Math.PI * 2,
    driftSpeed: 0.004 + Math.random() * 0.006,
    color: pickColor(),
  };
}

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    const glowSprites = createGlowSprites();
    let animationId = 0;
    let resizeTimer = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let config = getConfig(width, height);
    let particles = [];

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.4,
      x: width * 0.5,
      y: height * 0.4,
      targetAlpha: 0,
      alpha: 0,
    };

    const initParticles = () => {
      particles = Array.from({ length: config.count }, () => createParticle(width, height));
    };

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      config = getConfig(width, height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer tracking & glow fade
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      pointer.alpha += (pointer.targetAlpha - pointer.alpha) * 0.06;

      if (pointer.alpha > 0.005) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          config.glowRadius
        );
        glow.addColorStop(0, `rgba(56, 189, 248, ${0.085 * pointer.alpha})`);
        glow.addColorStop(0.45, `rgba(139, 92, 246, ${0.045 * pointer.alpha})`);
        glow.addColorStop(1, 'rgba(5, 9, 20, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      const maxDist = config.connectionDist;
      const maxDistSq = maxDist * maxDist;
      const pointerRadiusSq = config.pointerRadius * config.pointerRadius;
      const margin = 24;

      if (animate) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];

          // Gentle organic curve in drift velocity
          p.phase += p.driftSpeed;
          const organicVx = p.baseVx + Math.cos(p.phase) * 0.045 * p.depth;
          const organicVy = p.baseVy + Math.sin(p.phase * 0.9) * 0.045 * p.depth;

          // Relax velocity smoothly toward natural organic drift
          p.vx += (organicVx - p.vx) * 0.035;
          p.vy += (organicVy - p.vy) * 0.035;

          // Subtle mouse repulsion + orbital sway when pointer is active
          if (pointer.alpha > 0.05) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 1 && distSq < pointerRadiusSq) {
              const dist = Math.sqrt(distSq);
              const strength = (1 - dist / config.pointerRadius) * p.depth * pointer.alpha;
              const nx = dx / dist;
              const ny = dy / dist;
              // Soft push outward + gentle tangential drift
              p.vx += (nx * 0.06 - ny * 0.025) * strength;
              p.vy += (ny * 0.06 + nx * 0.025) * strength;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          // Seamless edge wrapping
          if (p.x < -margin) p.x = width + margin;
          else if (p.x > width + margin) p.x = -margin;

          if (p.y < -margin) p.y = height + margin;
          else if (p.y > height + margin) p.y = -margin;
        }
      }

      // Draw fine neural-network connections first so nodes sit cleanly on top
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        // Keep furthest micro-particles unlinked to preserve depth & avoid clutter
        if (a.depth < 0.34) continue;

        let links = 0;
        for (let j = i + 1; j < particles.length; j += 1) {
          if (links >= config.maxLinksPerNode) break;
          const b = particles[j];
          if (b.depth < 0.34) continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const closeness = 1 - dist / maxDist;
            const depthWeight = (a.depth + b.depth) * 0.5;
            let lineAlpha = closeness * 0.16 * depthWeight;

            // Subtle highlight on links near the active cursor
            if (pointer.alpha > 0.05) {
              const midX = (a.x + b.x) * 0.5 - pointer.x;
              const midY = (a.y + b.y) * 0.5 - pointer.y;
              const midDistSq = midX * midX + midY * midY;
              if (midDistSq < pointerRadiusSq) {
                const boost = (1 - Math.sqrt(midDistSq) / config.pointerRadius) * 0.1 * pointer.alpha;
                lineAlpha += boost;
              }
            }

            if (lineAlpha > 0.01) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(${a.color}, ${Math.min(0.28, lineAlpha)})`;
              ctx.stroke();
              links += 1;
            }
          }
        }
      }

      // Draw glowing particles with depth-scaled size and opacity
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const sprite = glowSprites[p.color];
        const glowSize = p.radius * 6.2;

        if (sprite) {
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprite, p.x - glowSize * 0.5, p.y - glowSize * 0.5, glowSize, glowSize);
        }

        ctx.globalAlpha = Math.min(0.85, p.alpha + 0.15);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${p.color})`;
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (animate && !prefersReducedMotion) {
        animationId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    const handlePointerMove = (event) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.targetAlpha = 1;
    };

    const handleTouchMove = (event) => {
      const touch = event.touches?.[0];
      if (!touch) return;
      pointer.targetX = touch.clientX;
      pointer.targetY = touch.clientY;
      pointer.targetAlpha = 0.85;
    };

    const handlePointerLeave = () => {
      pointer.targetAlpha = 0;
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const prevWidth = width;
        const prevHeight = height;
        setCanvasSize();

        // Scale existing particle positions smoothly; adjust pool size for new viewport
        const scaleX = prevWidth > 0 ? width / prevWidth : 1;
        const scaleY = prevHeight > 0 ? height / prevHeight : 1;
        particles.forEach((p) => {
          p.x *= scaleX;
          p.y *= scaleY;
        });

        if (particles.length < config.count) {
          const extra = config.count - particles.length;
          for (let i = 0; i < extra; i += 1) {
            particles.push(createParticle(width, height));
          }
        } else if (particles.length > config.count) {
          particles.length = config.count;
        }

        if (prefersReducedMotion) {
          renderFrame(false);
        }
      }, 120);
    };

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      window.cancelAnimationFrame(animationId);
      if (prefersReducedMotion) {
        renderFrame(false);
      } else {
        animationId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    setCanvasSize();
    initParticles();

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      animationId = window.requestAnimationFrame(() => renderFrame(true));
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handlePointerLeave, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handlePointerLeave);
      document.removeEventListener('mouseleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
