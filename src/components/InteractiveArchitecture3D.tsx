import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ARCH_3D_NODES, ARCH_3D_EDGES } from '../data/architecture3d';

interface InteractiveArchitecture3DProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const InteractiveArchitecture3D: React.FC<InteractiveArchitecture3DProps> = ({ selectedId, onSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selectedId);
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 460;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 10.6);
    const camTarget = new THREE.Vector3(0, 0.1, 0);
    const desiredCamPos = new THREE.Vector3(0, 0.8, 10.6);

    const ambient = new THREE.AmbientLight('#F7F6F2', 0.65);
    scene.add(ambient);
    const keyLight = new THREE.PointLight('#F0C878', 26, 32);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight('#C58A28', 16, 26);
    rimLight.position.set(-6, -3, 4);
    scene.add(rimLight);
    const backLight = new THREE.DirectionalLight('#F7F6F2', 0.65);
    backLight.position.set(0, 4, -8);
    scene.add(backLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle floor reference grid
    const gridHelper = new THREE.GridHelper(18, 22, '#2C3039', '#1D2027');
    gridHelper.position.y = -3.15;
    rootGroup.add(gridHelper);

    const disposables: Array<{ dispose: () => void }> = [];

    // Subtle drifting ambient neural dust particles
    const pCount = 85;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (((i * 71) % 100) / 100 - 0.5) * 14;
      pPos[i * 3 + 1] = (((i * 43) % 100) / 100 - 0.5) * 6.5;
      pPos[i * 3 + 2] = (((i * 89) % 100) / 100 - 0.5) * 5.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: '#E3B058', size: 0.045, transparent: true, opacity: 0.35, depthWrite: false });
    const dust = new THREE.Points(dustGeo, dustMat);
    rootGroup.add(dust);
    disposables.push(dustGeo, dustMat);

    const nodeMap = new Map<string, { mesh: THREE.Mesh; ring: THREE.Mesh; pos: THREE.Vector3; labelSprite: THREE.Sprite }>();
    const pickables: THREE.Object3D[] = [];

    const makeTextSprite = (text: string, color = '#F7F6F2') => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.font = '600 22px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = color;
        ctx.fillText(text, 128, 32);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(2.0, 0.5, 1);
      disposables.push(tex, mat);
      return sprite;
    };

    ARCH_3D_NODES.forEach((n) => {
      const pos = new THREE.Vector3(n.pos[0], n.pos[1], n.pos[2]);
      const geo = new THREE.OctahedronGeometry(0.46, 3);
      const mat = new THREE.MeshPhysicalMaterial({
        color: n.accent,
        emissive: n.accent,
        emissiveIntensity: 0.22,
        metalness: 0.45,
        roughness: 0.2,
        clearcoat: 0.85,
        clearcoatRoughness: 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.userData = { nodeId: n.id };
      rootGroup.add(mesh);
      pickables.push(mesh);

      const ringGeo = new THREE.TorusGeometry(0.68, 0.022, 12, 64);
      const ringMat = new THREE.MeshBasicMaterial({ color: '#C58A28', transparent: true, opacity: 0.35 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.rotation.x = Math.PI * 0.35;
      rootGroup.add(ring);

      const labelSprite = makeTextSprite(n.short, '#F7F6F2');
      labelSprite.position.set(pos.x, pos.y + 0.88, pos.z);
      rootGroup.add(labelSprite);

      nodeMap.set(n.id, { mesh, ring, pos, labelSprite });
      disposables.push(geo, mat, ringGeo, ringMat);
    });

    // Curved 3D pathways + animated data packets
    const packets: Array<{ mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; speed: number; offset: number; from: string; to: string }> = [];
    const packetGeo = new THREE.SphereGeometry(0.088, 12, 12);
    disposables.push(packetGeo);

    ARCH_3D_EDGES.forEach(([from, to], idx) => {
      const a = nodeMap.get(from);
      const b = nodeMap.get(to);
      if (!a || !b) return;
      const mid = a.pos.clone().add(b.pos).multiplyScalar(0.5);
      mid.z += (idx % 2 === 0 ? 0.55 : -0.45);
      mid.y += (idx % 3 === 0 ? 0.25 : -0.15);
      const curve = new THREE.CatmullRomCurve3([a.pos, mid, b.pos]);
      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.02, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({ color: '#5C616B', transparent: true, opacity: 0.48 });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      rootGroup.add(tube);
      disposables.push(tubeGeo, tubeMat);

      const packetMat = new THREE.MeshBasicMaterial({ color: '#F0C878' });
      const packetMesh = new THREE.Mesh(packetGeo, packetMat);
      rootGroup.add(packetMesh);
      disposables.push(packetMat);
      packets.push({ mesh: packetMesh, curve, speed: 0.22 + (idx % 4) * 0.05, offset: idx * 0.17, from, to });
    });

    // Drag to rotate + raycast click
    let isDragging = false;
    let moved = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0;
    let targetRotX = 0.06;
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      moved = false;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY = Math.max(-0.85, Math.min(0.85, targetRotY + dx * 0.006));
      targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.005));
    };

    const onUp = (e: PointerEvent) => {
      if (!moved) {
        const rect = renderer.domElement.getBoundingClientRect();
        ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(pickables, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.nodeId as string | undefined;
          if (hitId) onSelectRef.current(hitId);
        }
      }
      isDragging = false;
    };

    const el = renderer.domElement;
    el.style.cursor = 'grab';
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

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

    // Pause WebGL loop automatically when scrolled off-screen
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

    const animate = () => {
      if (!prefersReduced) rafId = requestAnimationFrame(animate);
      if (!inView && !prefersReduced) return;

      const t = clock.getElapsedTime();
      const activeId = selectedRef.current;
      const activeEntry = nodeMap.get(activeId);

      // Subtle cinematic camera glide toward selected node
      if (activeEntry && !prefersReduced) {
        desiredCamPos.set(activeEntry.pos.x * 0.22, 0.72 + activeEntry.pos.y * 0.14, 9.95);
        camera.position.lerp(desiredCamPos, 0.04);
        camTarget.lerp(new THREE.Vector3(activeEntry.pos.x * 0.12, activeEntry.pos.y * 0.08, 0), 0.04);
        camera.lookAt(camTarget);
      }

      if (!prefersReduced) {
        const autoYaw = isDragging ? 0 : Math.sin(t * 0.2) * 0.12;
        rootGroup.rotation.y += (targetRotY + autoYaw - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.06;
        dust.rotation.y = t * 0.025;
      }

      nodeMap.forEach((entry, id) => {
        const isSel = id === activeId;
        const scale = isSel ? 1.28 + Math.sin(t * 3.5) * 0.05 : 1.0;
        entry.mesh.scale.setScalar(prefersReduced && isSel ? 1.25 : scale);
        const mat = entry.mesh.material as THREE.MeshPhysicalMaterial;
        mat.emissiveIntensity = isSel ? 0.78 : 0.18;
        entry.ring.scale.setScalar(isSel ? 1.32 : 1.0);
        const rMat = entry.ring.material as THREE.MeshBasicMaterial;
        rMat.opacity = isSel ? 0.95 : 0.25;
        if (!prefersReduced) {
          entry.ring.rotation.z = t * (isSel ? 1.1 : 0.35);
        }
      });

      packets.forEach((p) => {
        const u = prefersReduced ? 0.5 : (t * p.speed + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPointAt(u));
        const activeEdge = p.from === activeId || p.to === activeId;
        p.mesh.scale.setScalar(activeEdge ? 1.55 : 0.85);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (el.parentNode === container) container.removeChild(el);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default InteractiveArchitecture3D;
