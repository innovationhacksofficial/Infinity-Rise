"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Generates a soft radial glow texture procedurally for crisp digital particles
 * without any external network request.
 */
function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(147, 197, 253, 0.92)");
    grad.addColorStop(0.65, "rgba(37, 99, 235, 0.35)");
    grad.addColorStop(1, "rgba(37, 99, 235, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Builds a sleek sculpted 3D twisted ribbon along a 3D infinity (lemniscate) curve.
 */
function buildInfinityRibbonGeometry(segments = 240): THREE.BufferGeometry {
  const widthHalf = 0.23;
  const thicknessHalf = 0.085;

  // 4-corner rounded rectangle profile in local frame
  const profile: Array<[number, number]> = [
    [-widthHalf, -thicknessHalf],
    [widthHalf, -thicknessHalf],
    [widthHalf, thicknessHalf],
    [-widthHalf, thicknessHalf],
  ];

  const getPoint = (t: number) => {
    const a = 2.05;
    const denom = 1 + Math.sin(t) * Math.sin(t);
    const x = (a * Math.cos(t)) / denom;
    const y = (a * 0.78 * Math.sin(t) * Math.cos(t)) / denom;
    // Subtle front/back crossing depth at x = 0 so the ribbon weaves naturally
    const z = 0.24 * Math.sin(t);
    return new THREE.Vector3(x, y, z);
  };

  const positions: number[] = [];
  const indices: number[] = [];
  const ringPoints: THREE.Vector3[][] = [];

  for (let i = 0; i <= segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    const p = getPoint(u);
    const pNext = getPoint(u + 0.002);
    const tangent = pNext.clone().sub(p).normalize();

    const baseUp = new THREE.Vector3(0, 0, 1);
    const side = new THREE.Vector3().crossVectors(tangent, baseUp).normalize();
    const normal = new THREE.Vector3().crossVectors(side, tangent).normalize();

    // Smooth Möbius-inspired subtle roll for rich metallic light-catching facets
    const twist = Math.sin(u) * 0.55;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    const ring: THREE.Vector3[] = profile.map(([px, py]) => {
      const rx = px * cosT - py * sinT;
      const ry = px * sinT + py * cosT;
      return p
        .clone()
        .addScaledVector(side, rx)
        .addScaledVector(normal, ry);
    });
    ringPoints.push(ring);
  }

  for (let i = 0; i < segments; i++) {
    const r0 = ringPoints[i];
    const r1 = ringPoints[i + 1];
    for (let j = 0; j < 4; j++) {
      const jNext = (j + 1) % 4;
      const base = positions.length / 3;
      const a = r0[j];
      const b = r0[jNext];
      const c = r1[jNext];
      const d = r1[j];

      positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export function HeroInfinityCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 7.2);

    // Procedural metallic studio environment (zero external HDR assets)
    const pmremGenerator = new PMREMGeneratorPolyfill(renderer);
    const envScene = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envTarget.texture;
    envScene.dispose();

    // Lighting matching metallic navy & royal blue specular highlights
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4.5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.1);
    rimLight.position.set(-5, -2.5, 4);
    scene.add(rimLight);

    const royalPoint = new THREE.PointLight(0x2563eb, 4.5, 14);
    royalPoint.position.set(1.6, 1.4, 2.5);
    scene.add(royalPoint);

    // Master emblem group
    const emblemGroup = new THREE.Group();
    emblemGroup.position.set(0, -0.08, 0);
    scene.add(emblemGroup);

    const metallicNavyMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b2c73"),
      metalness: 0.88,
      roughness: 0.16,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      reflectivity: 1.0,
      envMapIntensity: 1.5,
    });

    const royalAccentMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2563eb"),
      emissive: new THREE.Color("#0c2461"),
      emissiveIntensity: 0.35,
      metalness: 0.84,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.7,
    });

    // 1. Sculpted 3D Infinity Ribbon
    const ribbonGeom = buildInfinityRibbonGeometry(240);
    const ribbonMesh = new THREE.Mesh(ribbonGeom, metallicNavyMaterial);
    emblemGroup.add(ribbonMesh);

    // 2. Upward Growth Arrow Trajectory emerging cleanly from the center-right loop
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(-0.08, -0.45);
    arrowShape.lineTo(0.08, -0.45);
    arrowShape.lineTo(0.09, 1.42);
    arrowShape.lineTo(0.28, 1.32);
    arrowShape.lineTo(0.0, 1.98);
    arrowShape.lineTo(-0.28, 1.32);
    arrowShape.lineTo(-0.09, 1.42);
    arrowShape.closePath();

    const arrowGeom = new THREE.ExtrudeGeometry(arrowShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    arrowGeom.center();

    const arrowMesh = new THREE.Mesh(arrowGeom, royalAccentMaterial);
    arrowMesh.position.set(0.84, 0.56, 0.24);
    arrowMesh.rotation.z = -0.68;
    emblemGroup.add(arrowMesh);

    // 3. Three Ascending Growth Bars inside the right loop
    const barHeights = [0.34, 0.54, 0.78];
    const barGroup = new THREE.Group();
    barGroup.position.set(1.06, -0.22, 0.08);

    const barGeometries: THREE.BoxGeometry[] = [];
    const barMeshes: THREE.Mesh[] = [];
    barHeights.forEach((bh, idx) => {
      const box = new THREE.BoxGeometry(0.14, bh, 0.14);
      barGeometries.push(box);
      const bar = new THREE.Mesh(box, royalAccentMaterial);
      bar.position.set((idx - 1) * 0.22, bh / 2 - 0.18, 0);
      barGroup.add(bar);
      barMeshes.push(bar);
    });
    emblemGroup.add(barGroup);

    // 4. Subtle orbital wire ring framing the emblem
    const orbitRingGeom = new THREE.TorusGeometry(2.55, 0.008, 8, 120);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.35,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeom, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.rotation.y = -0.22;
    scene.add(orbitRing);

    // 5. Flowing Digital Particles (lemniscate orbit + upward rising aura)
    const particleCount = 210;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleParams = new Float32Array(particleCount * 3); // [phase, speed, radiusJitter]

    for (let i = 0; i < particleCount; i++) {
      const phase = Math.random() * Math.PI * 2;
      const speed = 0.22 + Math.random() * 0.32;
      const jitter = (Math.random() - 0.5) * 0.42;
      particleParams[i * 3] = phase;
      particleParams[i * 3 + 1] = speed;
      particleParams[i * 3 + 2] = jitter;

      const denom = 1 + Math.sin(phase) * Math.sin(phase);
      particlePositions[i * 3] = (2.15 * Math.cos(phase)) / denom + jitter * 0.4;
      particlePositions[i * 3 + 1] =
        (1.65 * Math.sin(phase) * Math.cos(phase)) / denom + jitter * 0.35;
      particlePositions[i * 3 + 2] = 0.3 * Math.sin(phase) + jitter;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleTexture = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color("#2563EB"),
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    emblemGroup.add(particles);

    // Pointer interaction state
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    // Resize observer
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // Intersection observer so animation pauses offscreen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      if (!isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      // Gentle float & pointer parallax
      const targetRotY = pointerX * 0.22 + Math.sin(elapsed * 0.55) * 0.08;
      const targetRotX = -pointerY * 0.14 + Math.cos(elapsed * 0.45) * 0.05;
      emblemGroup.rotation.y += (targetRotY - emblemGroup.rotation.y) * 0.06;
      emblemGroup.rotation.x += (targetRotX - emblemGroup.rotation.x) * 0.06;
      emblemGroup.position.y = -0.08 + Math.sin(elapsed * 1.1) * 0.065;

      // Subtle upward breath on the growth arrow and bars
      arrowMesh.position.y = 0.56 + Math.sin(elapsed * 1.6) * 0.025;
      barMeshes.forEach((bar, idx) => {
        const pulse = 1 + Math.sin(elapsed * 1.8 - idx * 0.45) * 0.055;
        bar.scale.y = prefersReducedMotion ? 1 : pulse;
      });

      orbitRing.rotation.z = elapsed * 0.12;

      // Flow digital particles along the infinity loop with subtle upward drift
      if (!prefersReducedMotion) {
        const posAttr = particleGeom.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const basePhase = particleParams[i * 3];
          const speed = particleParams[i * 3 + 1];
          const jitter = particleParams[i * 3 + 2];
          const t = basePhase + elapsed * speed;
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const x = (2.15 * Math.cos(t)) / denom + jitter * 0.45;
          const riseBias = i % 5 === 0 ? ((elapsed * 0.45 + i) % 1.4) * 0.45 : 0;
          const y =
            (1.65 * Math.sin(t) * Math.cos(t)) / denom +
            jitter * 0.35 +
            riseBias;
          const z = 0.32 * Math.sin(t) + jitter;

          arr[i * 3] = x;
          arr[i * 3 + 1] = y;
          arr[i * 3 + 2] = z;
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);

      ribbonGeom.dispose();
      arrowGeom.dispose();
      barGeometries.forEach((g) => g.dispose());
      orbitRingGeom.dispose();
      orbitRingMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      particleTexture.dispose();
      metallicNavyMaterial.dispose();
      royalAccentMaterial.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center p-8">
        <Image
          src="/brand/infinity-rise-emblem.png"
          alt="Infinity Rise metallic infinity growth emblem"
          width={520}
          height={318}
          priority
          className="h-auto w-full max-w-[440px] object-contain drop-shadow-[0_24px_48px_rgba(37,99,235,0.22)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Infinity Rise metallic growth emblem"
      role="img"
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}

class PMREMGeneratorPolyfill extends THREE.PMREMGenerator {}
