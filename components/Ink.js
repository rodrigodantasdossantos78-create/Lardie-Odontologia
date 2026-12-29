"use client";

import { useEffect, useRef } from "react";

/* Tinta derretida interativa no rodapé (inspirado no Molten Ink):
   bolhas viscosas seguem o mouse e o LARDIE gigante acende
   em menta/rosa onde o cursor passa. */
export default function Ink() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const footer = canvas.closest("footer.site");
    if (!footer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    const blobs = [];
    const colors = [
      [14, 150, 138], // teal vivo
      [191, 224, 210], // menta
      [232, 106, 146], // rosa forte
    ];
    let colorIndex = 0;
    let lastSpawn = 0;
    let lastX = null;
    let lastY = null;

    function resize() {
      const rect = footer.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(x, y, strength = 1) {
      const color = colors[colorIndex % colors.length];
      colorIndex += 1;
      blobs.push({
        x,
        y,
        r: 13 + Math.random() * 17,
        maxR: (42 + Math.random() * 38) * strength,
        life: 1,
        decay: 0.005 + Math.random() * 0.006,
        color,
        driftX: (Math.random() - 0.5) * 0.35,
        driftY: -0.15 - Math.random() * 0.3,
      });
      if (blobs.length > 90) blobs.splice(0, blobs.length - 90);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      for (let i = blobs.length - 1; i >= 0; i -= 1) {
        const b = blobs[i];
        b.life -= b.decay;
        if (b.life <= 0) {
          blobs.splice(i, 1);
          continue;
        }
        b.x += b.driftX;
        b.y += b.driftY;
        const grow = 1 - Math.pow(b.life, 2);
        const radius = b.r + (b.maxR - b.r) * grow;
        const alpha = 0.62 * Math.sin(Math.PI * Math.min(1, b.life * 1.15));
        const [r, g, bl] = b.color;
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, radius);
        grad.addColorStop(0, `rgba(${r},${g},${bl},${alpha})`);
        grad.addColorStop(0.68, `rgba(${r},${g},${bl},${alpha * 0.85})`);
        grad.addColorStop(1, `rgba(${r},${g},${bl},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      if (blobs.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
        ctx.clearRect(0, 0, width, height);
      }
    }

    function ensureRunning() {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    }

    function onMove(event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const rect = footer.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < -60 || y < -60 || x > rect.width + 60 || y > rect.height + 60) {
        lastX = null;
        lastY = null;
        return;
      }
      footer.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      footer.style.setProperty("--my", `${(y / rect.height) * 100}%`);
      const now = performance.now();
      const dist =
        lastX === null ? 999 : Math.hypot(x - lastX, y - lastY);
      if (now - lastSpawn > 28 && dist > 8) {
        spawn(x, y, Math.min(1.5, 0.7 + dist / 160));
        lastSpawn = now;
        lastX = x;
        lastY = y;
        ensureRunning();
      }
    }

    function onLeave() {
      footer.style.removeProperty("--mx");
      footer.style.removeProperty("--my");
      lastX = null;
      lastY = null;
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(footer);
    window.addEventListener("pointermove", onMove, { passive: true });
    footer.addEventListener("pointerleave", onLeave);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="ink-canvas" aria-hidden="true" />;
}
