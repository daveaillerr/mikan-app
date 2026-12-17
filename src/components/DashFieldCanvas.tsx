"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Dash {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  len: number;
  color: string;
  phase: number;
}

// Generate normalized (0..1) target points for 9 shapes
function getShapeTargets(shapeIndex: number, count: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const a = t * Math.PI * 2;
    switch (shapeIndex) {
      case 0: // Loose cloud
        pts.push({
          x: 0.5 + Math.cos(i * 2.399) * 0.36 * Math.sqrt(t),
          y: 0.5 + Math.sin(i * 2.399) * 0.32 * Math.sqrt(t),
        });
        break;
      case 1: // Chat-bubble clutter (3 overlapping clusters)
        {
          const c = i % 3;
          const cx = c === 0 ? 0.38 : c === 1 ? 0.62 : 0.5;
          const cy = c === 0 ? 0.42 : c === 1 ? 0.56 : 0.66;
          pts.push({
            x: cx + Math.cos(a * 3) * 0.12,
            y: cy + Math.sin(a * 3) * 0.08,
          });
        }
        break;
      case 2: // Tidy feed (3 horizontal lines)
        {
          const row = i % 3;
          const col = (i / count);
          pts.push({
            x: 0.3 + col * 0.4,
            y: 0.38 + row * 0.12,
          });
        }
        break;
      case 3: // Code MIK409 (6 vertical blocks)
        {
          const slot = i % 6;
          const inner = ((i / 6) % 10) / 10;
          pts.push({
            x: 0.25 + slot * 0.1,
            y: 0.42 + (inner - 0.5) * 0.18,
          });
        }
        break;
      case 4: // Urgent bell
        pts.push({
          x: 0.5 + Math.sin(a) * (t < 0.7 ? 0.14 : 0.2),
          y: 0.38 + (t < 0.7 ? -Math.cos(a) * 0.14 : 0.14),
        });
        break;
      case 5: // File rectangle
        {
          const side = i % 4;
          const u = ((i / 4) % (count / 4)) / (count / 4);
          if (side === 0) pts.push({ x: 0.38 + u * 0.24, y: 0.32 });
          else if (side === 1) pts.push({ x: 0.62, y: 0.32 + u * 0.36 });
          else if (side === 2) pts.push({ x: 0.62 - u * 0.24, y: 0.68 });
          else pts.push({ x: 0.38, y: 0.68 - u * 0.36 });
        }
        break;
      case 6: // Camera lens circle
        pts.push({
          x: 0.5 + Math.cos(a) * 0.16,
          y: 0.5 + Math.sin(a) * 0.16,
        });
        break;
      case 7: // Check mark
        if (t < 0.35) {
          const u = t / 0.35;
          pts.push({ x: 0.34 + u * 0.12, y: 0.52 + u * 0.12 });
        } else {
          const u = (t - 0.35) / 0.65;
          pts.push({ x: 0.46 + u * 0.22, y: 0.64 - u * 0.28 });
        }
        break;
      default: // Finale ring gathering around the GitHub CTA
        pts.push({
          x: 0.5 + Math.cos(a) * 0.19,
          y: 0.64 + Math.sin(a) * 0.11,
        });
        break;
    }
  }
  return pts;
}

export function DashFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;
    const count = isMobile ? 55 : 210;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ["#FF6B2C", "#D9820B", "#FF8F5E"];
    const dashes: Dash[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      angle: Math.random() * Math.PI * 2,
      len: 7 + Math.random() * 6,
      color: colors[i % colors.length],
      phase: Math.random() * Math.PI * 2,
    }));

    const pointer = { x: width * 0.65, y: height * 0.45, active: false };
    const ringCenter = { x: pointer.x, y: pointer.y };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize);

    const scrollState = { progress: 0 };
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
      },
    });

    const shapes = Array.from({ length: 9 }, (_, s) =>
      getShapeTargets(s, count)
    );

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const pts = shapes[0];
      const fadeAlpha = Math.min(
        1,
        Math.max(0, (window.scrollY - height * 1.35) / (height * 0.45))
      );

      for (let i = 0; i < count; i++) {
        const d = dashes[i];
        const tx = pts[i].x * width;
        const ty = pts[i].y * height;
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(d.angle);
        ctx.strokeStyle = d.color;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-d.len / 2, 0);
        ctx.lineTo(d.len / 2, 0);
        ctx.stroke();
        ctx.restore();
      }
    };

    if (reducedMotion) {
      drawStatic();
      return () => {
        st.kill();
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", resize);
      };
    }

    let rafId = 0;
    let time = 0;

    const tick = () => {
      if (document.hidden || window.scrollY < height * 0.35) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Idle drift on touch devices when no pointer active
      if (!pointer.active) {
        pointer.x = width * (0.5 + Math.cos(time * 0.4) * 0.15);
        pointer.y = height * (0.48 + Math.sin(time * 0.35) * 0.12);
      }

      // Slow spring for cursor ring
      ringCenter.x += (pointer.x - ringCenter.x) * 0.06;
      ringCenter.y += (pointer.y - ringCenter.y) * 0.06;
      const ringRadius = (isMobile ? 72 : 108) + Math.sin(time * 2) * 8;

      // Interpolate between scroll shapes
      const scaled = scrollState.progress * (shapes.length - 1);
      const idxA = Math.min(Math.floor(scaled), shapes.length - 1);
      const idxB = Math.min(idxA + 1, shapes.length - 1);
      const mix = scaled - idxA;

      const fadeAlpha = Math.min(
        1,
        Math.max(0, (window.scrollY - height * 1.35) / (height * 0.45))
      );

      for (let i = 0; i < count; i++) {
        const d = dashes[i];
        const pA = shapes[idxA][i];
        const pB = shapes[idxB][i];
        let tx = (pA.x + (pB.x - pA.x) * mix) * width;
        let ty = (pA.y + (pB.y - pA.y) * mix) * height;

        // Weightless dust drift
        tx += Math.cos(time * 0.7 + d.phase) * 6;
        ty += Math.sin(time * 0.6 + d.phase) * 6;

        // Soft ring attraction near cursor/touch
        const dx = d.x - ringCenter.x;
        const dy = d.y - ringCenter.y;
        const dist = Math.hypot(dx, dy);
        if (dist < ringRadius * 1.45 && dist > 1) {
          const angleOut = Math.atan2(dy, dx);
          const rx = ringCenter.x + Math.cos(angleOut) * ringRadius;
          const ry = ringCenter.y + Math.sin(angleOut) * ringRadius;
          tx = tx * 0.35 + rx * 0.65;
          ty = ty * 0.35 + ry * 0.65;
          d.angle += (angleOut - d.angle) * 0.12;
        } else {
          d.angle += 0.005;
        }

        d.x += (tx - d.x) * 0.08;
        d.y += (ty - d.y) * 0.08;

        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.angle);
        ctx.strokeStyle = d.color;
        ctx.globalAlpha = 0.55 * fadeAlpha;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-d.len / 2, 0);
        ctx.lineTo(d.len / 2, 0);
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
}
