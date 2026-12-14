"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  spriteIndex: number;
}

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Pre-renders reusable frost and crystal snowflake sprites onto small offscreen
 * canvases so each frame only performs fast drawImage blits.
 * Dual-tone icy-blue halo + bright white core ensures visibility across both
 * pure white sections and darker photo/hero areas.
 */
function createSnowSprites(dpr: number): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = [];

  // 0, 1, 2: Soft powdery frost dots in 3 sizes
  const dotSpecs = [
    { px: 14, coreAlpha: 0.95, haloAlpha: 0.42 },
    { px: 20, coreAlpha: 0.95, haloAlpha: 0.48 },
    { px: 28, coreAlpha: 0.92, haloAlpha: 0.52 },
  ];

  for (const spec of dotSpecs) {
    const canvas = document.createElement("canvas");
    const dim = Math.ceil(spec.px * dpr);
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(dpr, dpr);
      const half = spec.px / 2;
      const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, `rgba(255, 255, 255, ${spec.coreAlpha})`);
      grad.addColorStop(0.35, `rgba(219, 238, 255, ${spec.coreAlpha * 0.9})`);
      grad.addColorStop(0.7, `rgba(147, 197, 243, ${spec.haloAlpha})`);
      grad.addColorStop(1, "rgba(147, 197, 243, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(half, half, half, 0, Math.PI * 2);
      ctx.fill();
    }
    sprites.push(canvas);
  }

  // 3, 4: Delicate 6-pointed Christmas crystal snowflakes
  const crystalSizes = [32, 42];
  for (const px of crystalSizes) {
    const canvas = document.createElement("canvas");
    const dim = Math.ceil(px * dpr);
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(dpr, dpr);
      const half = px / 2;
      const radius = px * 0.38;

      // Soft ambient glow behind the crystal so it reads gently on white & dark
      const glow = ctx.createRadialGradient(half, half, 0, half, half, half);
      glow.addColorStop(0, "rgba(186, 224, 255, 0.48)");
      glow.addColorStop(0.65, "rgba(147, 197, 243, 0.2)");
      glow.addColorStop(1, "rgba(147, 197, 243, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(half, half, half, 0, Math.PI * 2);
      ctx.fill();

      const drawCrystal = (strokeColor: string, lineWidth: number) => {
        ctx.save();
        ctx.translate(half, half);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";

        for (let arm = 0; arm < 6; arm++) {
          ctx.save();
          ctx.rotate((arm * Math.PI) / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -radius);
          // Outer V-branch
          ctx.moveTo(0, -radius * 0.62);
          ctx.lineTo(-radius * 0.24, -radius * 0.82);
          ctx.moveTo(0, -radius * 0.62);
          ctx.lineTo(radius * 0.24, -radius * 0.82);
          // Inner V-branch
          ctx.moveTo(0, -radius * 0.34);
          ctx.lineTo(-radius * 0.16, -radius * 0.48);
          ctx.moveTo(0, -radius * 0.34);
          ctx.lineTo(radius * 0.16, -radius * 0.48);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      };

      // Subtle cool sky-blue edge for white backgrounds, topped with pure white frost
      drawCrystal("rgba(125, 182, 232, 0.65)", 2.1);
      drawCrystal("rgba(255, 255, 255, 0.96)", 1.15);
    }
    sprites.push(canvas);
  }

  return sprites;
}

function createFlake(width: number, height: number, scatterY: boolean): Flake {
  const depth = 0.25 + Math.random() * 0.75; // 0.25 (far) -> 1.0 (near)
  const isCrystal = depth > 0.72 && Math.random() < 0.38;

  let spriteIndex: number;
  let size: number;

  if (isCrystal) {
    spriteIndex = Math.random() < 0.55 ? 3 : 4;
    size = 14 + depth * 12;
  } else if (depth < 0.5) {
    spriteIndex = 0;
    size = 5 + depth * 6;
  } else if (depth < 0.8) {
    spriteIndex = 1;
    size = 8 + depth * 7;
  } else {
    spriteIndex = 2;
    size = 11 + depth * 8;
  }

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -size - Math.random() * 40,
    size,
    speedY: 26 + depth * 56, // px/sec
    speedX: (Math.random() - 0.42) * 14, // slight seasonal breeze
    swayAmp: 10 + depth * 20,
    swayFreq: 0.6 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    opacity: isCrystal ? 0.62 + depth * 0.3 : 0.48 + depth * 0.44,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * (isCrystal ? 0.9 : 0.3),
    spriteIndex,
  };
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (reducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let sprites = createSnowSprites(dpr);

    const getTargetCount = (w: number, h: number) =>
      Math.min(95, Math.max(38, Math.round((w * h) / 18500)));

    let flakes: Flake[] = [];

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextDpr !== dpr) {
        dpr = nextDpr;
        sprites = createSnowSprites(dpr);
      }

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetCount(width, height);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true)
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    setupCanvas();

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        f.x +=
          (f.speedX + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp) *
          dt;
        f.rotation += f.rotationSpeed * dt;

        // Wrap around viewport edges seamlessly
        if (f.y > height + f.size) {
          f.y = -f.size;
          f.x = Math.random() * width;
        }
        if (f.x > width + f.size) {
          f.x = -f.size;
        } else if (f.x < -f.size) {
          f.x = width + f.size;
        }

        const sprite = sprites[f.spriteIndex];
        ctx.globalAlpha = f.opacity;

        if (f.spriteIndex >= 3) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
          ctx.restore();
        } else {
          ctx.drawImage(
            sprite,
            f.x - f.size / 2,
            f.y - f.size / 2,
            f.size,
            f.size
          );
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setupCanvas, 150);
    };

    startLoop();
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [mounted, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      className="fixed inset-0 w-full h-full pointer-events-none z-[60]"
    />
  );
}
