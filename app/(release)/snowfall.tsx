"use client";

import { useEffect, useRef } from "react";

export default function Snowfall() {
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = surface.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    const { signal } = listeners;
    let width = 0, height = 0, frame = 0, last = 0, elapsed = 0;
    const pointer = { x: 0, y: 0, vx: 0, movedAt: 0, active: false };
    const random = (min: number, max: number) => min + Math.random() * (max - min);

    function makeFlake(scatter: boolean) {
      const depth = Math.random();
      const size = depth < .55 ? random(1.1, 1.9) : depth < .88 ? random(2, 2.9) : random(3, 4);
      return {
        depth: .45 + depth * .75,
        size,
        speed: 12 + size * 6.2 + random(-2, 3),
        alpha: depth < .55 ? random(.30, .48) : depth < .88 ? random(.42, .62) : random(.32, .48),
        x: random(-24, width + 24),
        y: scatter ? random(-24, height + 12) : random(-36, -6),
        drift: 0,
        sway: random(6, 18) * (.6 + depth * .6),
        frequency: random(.35, .75),
        phase: random(0, Math.PI * 2),
      };
    }

    const flakes: ReturnType<typeof makeFlake>[] = [];
    function resize() {
      if (!canvas || !context) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.max(28, Math.min(54, Math.round(width * height / 28_000)));
      if (flakes.length > count) flakes.length = count;
      while (flakes.length < count) flakes.push(makeFlake(true));
    }

    function draw(now: number) {
      if (!context) return;
      const dt = last ? Math.min(.05, Math.max(.001, (now - last) / 1_000)) : .001;
      last = now;
      elapsed += dt;
      context.clearRect(0, 0, width, height);
      const gust = Math.sin(elapsed * .18) * 9 + Math.sin(elapsed * .44) * 4;
      pointer.vx *= Math.pow(.08, dt);
      for (const [index, flake] of flakes.entries()) {
        const dx = flake.x - pointer.x, dy = flake.y - pointer.y;
        const proximity = pointer.active ? Math.max(0, 1 - (dx * dx + dy * dy) / 14_400) : 0;
        const push = (pointer.vx * .45 + (dx >= 0 ? 14 : -14)) * proximity * flake.depth;
        flake.drift += (push - flake.drift) * Math.min(1, dt * 3.8);
        const sway = Math.cos(elapsed * flake.frequency + flake.phase) * flake.sway;
        flake.x += (gust * flake.depth + sway + flake.drift) * dt;
        flake.y += flake.speed * dt;
        if (flake.y > height + flake.size * 2) {
          flakes[index] = makeFlake(false);
          continue;
        }
        if (flake.x < -30) flake.x = width + 24;
        else if (flake.x > width + 30) flake.x = -24;
        const gradient = context.createRadialGradient(flake.x, flake.y, 0, flake.x, flake.y, flake.size);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, flake.alpha * 1.45)})`);
        gradient.addColorStop(.48, `rgba(205, 206, 202, ${flake.alpha * .85})`);
        gradient.addColorStop(.82, `rgba(176, 178, 174, ${flake.alpha * .42})`);
        gradient.addColorStop(1, "rgba(176, 178, 174, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        context.fill();
      }
      frame = requestAnimationFrame(draw);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      pointer.active = false;
      context?.clearRect(0, 0, width, height);
    }

    function update() {
      if (document.hidden || reduced.matches) stop();
      else if (!frame) {
        resize();
        frame = requestAnimationFrame(draw);
      }
    }

    window.addEventListener("resize", () => { if (frame) resize(); }, { signal, passive: true });
    window.addEventListener("pointermove", event => {
      if (!frame || event.pointerType === "touch") return;
      const now = performance.now();
      const dt = Math.max(.016, (now - pointer.movedAt) / 1_000);
      pointer.vx = pointer.active && now - pointer.movedAt < 100
        ? Math.max(-240, Math.min(240, (event.clientX - pointer.x) * .35 / dt)) : 0;
      Object.assign(pointer, { x: event.clientX, y: event.clientY, movedAt: now, active: true });
    }, { signal, passive: true });
    window.addEventListener("pointerleave", () => { pointer.active = false; }, { signal, passive: true });
    document.addEventListener("visibilitychange", update, { signal });
    reduced.addEventListener("change", update, { signal });
    update();
    return () => { listeners.abort(); stop(); };
  }, []);

  return <canvas ref={surface} className="snowfall" aria-hidden="true" />;
}
