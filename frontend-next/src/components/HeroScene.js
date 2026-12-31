"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// three.js ka 3D background: wireframe globe + rings + floating particles.
// - mouse ke saath halka parallax, scroll ke saath ghoomta hai
// - dark / light theme ke hisaab se rang badalta hai
// - hero screen se bahar jaye to animation ruk jati hai (battery bachti hai)
// - prefers-reduced-motion mein sirf ek still frame banta hai
export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !small,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return; // WebGL nahi hai to chupchap gradient background hi rahega
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.cssText = "display:block;width:100%;height:100%";
    el.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const group = new THREE.Group();
    scene.add(group);

    const brand = new THREE.Color("#d60000");
    const hot = new THREE.Color("#ff5a1f");

    // Bahar ka globe
    const globeGeo = new THREE.IcosahedronGeometry(2.5, small ? 1 : 2);
    const globeMat = new THREE.MeshBasicMaterial({
      color: brand,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    group.add(globe);

    // Andar ka core
    const coreGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: hot,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Do rings (broadcast / orbit jaisa)
    const ringGeo = new THREE.TorusGeometry(3.5, 0.012, 8, 180);
    const ringMat = new THREE.MeshBasicMaterial({
      color: brand,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.x = Math.PI / 2.4;
    ring2.rotation.y = Math.PI / 2.6;
    ring2.scale.setScalar(1.18);
    group.add(ring1, ring2);

    // Particles (gol shell mein bikhre hue)
    const count = small ? 200 : 520;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: brand,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // ---- Theme (dark / light) ----
    const applyTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      const base = dark ? new THREE.Color("#ff2a2a") : brand;
      globeMat.color.copy(base);
      ringMat.color.copy(base);
      pMat.color.copy(base);
      coreMat.color.copy(dark ? new THREE.Color("#ff7a3d") : hot);
      globeMat.opacity = dark ? 0.4 : 0.3;
      pMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      pMat.needsUpdate = true;
    };
    applyTheme();

    // ---- Size ----
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 0.9 ? 13 : camera.aspect < 1.4 ? 10.5 : 9;
      camera.updateProjectionMatrix();
    };
    resize();

    // ---- Pointer + scroll ----
    const target = { x: 0, y: 0 };
    const onPointer = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    // ---- Render loop ----
    let raf = 0;
    let running = false;
    let last = performance.now();
    let spin = 0;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      spin += dt;

      globe.rotation.y += dt * 0.12;
      globe.rotation.x += dt * 0.04;
      core.rotation.y -= dt * 0.2;
      core.rotation.z += dt * 0.08;
      ring1.rotation.z += dt * 0.15;
      ring2.rotation.z -= dt * 0.1;
      points.rotation.y += dt * 0.02;

      // Mouse parallax (smooth)
      group.rotation.y += (target.x * 0.45 - group.rotation.y) * 0.04;
      group.rotation.x += (target.y * 0.3 - group.rotation.x) * 0.04;

      // Scroll ke saath upar uthna + halka zoom
      const sy = window.scrollY;
      group.position.y = sy * 0.004;
      group.scale.setScalar(1 + Math.sin(spin * 0.8) * 0.015);

      renderer.render(scene, camera);
      if (running) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const renderOnce = () => renderer.render(scene, camera);

    // Hero visible ho tabhi chalao
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 }
    );
    io.observe(el);

    if (reduce) renderOnce();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) renderOnce();
    });
    ro.observe(el);

    const mo = new MutationObserver(() => {
      applyTheme();
      if (reduce) renderOnce();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointer);
      [globeGeo, coreGeo, ringGeo, pGeo].forEach((g) => g.dispose());
      [globeMat, coreMat, ringMat, pMat].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 animate-[fadeIn_1.4s_ease_both]"
    />
  );
}
