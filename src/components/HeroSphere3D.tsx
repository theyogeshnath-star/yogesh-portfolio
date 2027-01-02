import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroSphere3DProps {
  pointerX: number;
  pointerY: number;
}

const HeroSphere3D: React.FC<HeroSphere3DProps> = ({ pointerX, pointerY }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: pointerX, y: pointerY });

  useEffect(() => {
    pointerRef.current = { x: pointerX, y: pointerY };
  }, [pointerX, pointerY]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const group = new THREE.Group();
    scene.add(group);

    // Sculptural precision orbital wireframe rings framing the hero portrait's amber sphere
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.0085, 12, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: '#141518', transparent: true, opacity: 0.24 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(1.18, 0.32, 0.15);
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.28, 0.0055, 12, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: '#C58A28', transparent: true, opacity: 0.44 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(0.95, -0.45, 0.5);
    group.add(ring2);

    // Dual orbiting micro-nodes
    const dotGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const dotMatAmber = new THREE.MeshBasicMaterial({ color: '#C58A28' });
    const dotMatInk = new THREE.MeshBasicMaterial({ color: '#141518' });
    const dot1 = new THREE.Mesh(dotGeo, dotMatAmber);
    const dot2 = new THREE.Mesh(dotGeo, dotMatInk);
    ring1.add(dot1);
    ring2.add(dot2);

    // Subtle atmospheric amber/charcoal dust particles drifting in 3D space
    const particleCount = 46;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cAmber = new THREE.Color('#C58A28');
    const cInk = new THREE.Color('#5C616B');
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (i % 5) * 0.4;
      const radius = 1.9 + ((i * 73) % 100) / 100 * 1.15;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * 3.8;
      positions[i * 3 + 2] = (((i * 53) % 100) / 100 - 0.5) * 2.2;
      const col = i % 3 === 0 ? cAmber : cInk;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    group.add(particles);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    // Pause WebGL loop automatically when hero scrolls off-screen
    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!prefersReduced) rafId = requestAnimationFrame(renderFrame);
      if (!inView && !prefersReduced) return;

      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        ring1.rotation.z = 0.15 + t * 0.11;
        ring2.rotation.z = 0.5 - t * 0.075;
        group.rotation.y += (pointerRef.current.x * 0.18 - group.rotation.y) * 0.05;
        group.rotation.x += (pointerRef.current.y * 0.12 - group.rotation.x) * 0.05;
        particles.rotation.y = t * 0.045;
        dot1.position.set(Math.cos(t * 0.72) * 2.05, Math.sin(t * 0.72) * 2.05, 0);
        dot2.position.set(Math.cos(-t * 0.48) * 2.28, Math.sin(-t * 0.48) * 2.28, 0);
      }
      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      dotGeo.dispose();
      dotMatAmber.dispose();
      dotMatInk.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
};

export default HeroSphere3D;
