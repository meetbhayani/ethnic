'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type GarmentId = 'kurta' | 'sherwani' | 'indo-western' | 'indo-western-classic';

const RESTING_GARMENT_ROTATION_Y = -0.55;

export interface HeroGarmentConfig {
  id: GarmentId;
  num: string;
  label: string;
  src: string;
  href: string;
  fabricNote: string;
  /** Resting X position in 3D world space */
  restX: number;
  /** Resting Z position (creates natural overlapping depth on the rack) */
  restZ: number;
  /** Resting scale */
  restScale: number;
  /** Height in 3D world units */
  worldHeight: number;
}

interface Hero3DRackProps {
  garments: HeroGarmentConfig[];
  activeId: GarmentId | null;
  onHoverChange: (id: GarmentId | null) => void;
  onSelectToggle: (id: GarmentId) => void;
}

/**
 * Generates a subtle luminance-based bump texture from a garment image
 * so embroidery, zari, and beadwork catch directional 3D light.
 */
function createEmbroideryBumpTexture(image: HTMLImageElement): THREE.CanvasTexture {
  const w = Math.min(512, image.naturalWidth || 512);
  const h = Math.min(768, image.naturalHeight || 768);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(image, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      // High-contrast luminance emphasizes raised beads & zari threads
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      const boosted = Math.min(255, Math.max(0, (lum - 90) * 1.65 + 110));
      data[i] = boosted;
      data[i + 1] = boosted;
      data[i + 2] = boosted;
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Sculpts a subdivided plane into a 3D hanging garment volume
 * with natural chest/shoulder curvature and subtle vertical fabric drape.
 */
function createSculptedGarmentGeometry(width: number, height: number): THREE.PlaneGeometry {
  const segW = 36;
  const segH = 48;
  const geom = new THREE.PlaneGeometry(width, height, segW, segH);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Normalized -1..1 across width & height
    const nx = x / (width * 0.5);
    const ny = y / (height * 0.5);

    // 1. Torso/shoulder barrel curvature (stronger near chest/upper body, softer at hem)
    const chestWeight = Math.max(0, 1 - Math.abs(ny - 0.15) * 0.75);
    const barrelZ = Math.cos(nx * Math.PI * 0.5) * 0.16 * (0.45 + 0.55 * chestWeight);

    // 2. Subtle vertical gravity pleat waves near the lower half
    const lowerWeight = Math.max(0, (-ny + 0.3) * 0.7);
    const pleatZ = Math.sin(nx * Math.PI * 3.0) * 0.022 * lowerWeight;

    // 3. Slight natural backward taper at top hanger hook area
    const topTaper = ny > 0.78 ? (ny - 0.78) * -0.18 : 0;

    pos.setZ(i, barrelZ + pleatZ + topTaper);
  }

  geom.computeVertexNormals();
  return geom;
}

export default function Hero3DRack({
  garments,
  activeId,
  onHoverChange,
  onSelectToggle,
}: Hero3DRackProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeIdRef = useRef<GarmentId | null>(activeId);
  const hoveredMeshIdRef = useRef<GarmentId | null>(null);
  const onHoverChangeRef = useRef(onHoverChange);
  const onSelectToggleRef = useRef(onSelectToggle);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    onHoverChangeRef.current = onHoverChange;
  }, [onHoverChange]);

  useEffect(() => {
    onSelectToggleRef.current = onSelectToggle;
  }, [onSelectToggle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 600;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 30);
    camera.position.set(0, 0.05, 7.4);
    camera.lookAt(0, -0.1, 0);

    // Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xfff7ea, 0x8b7355, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3df, 2.15);
    keyLight.position.set(-2.8, 3.6, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -32;
    keyLight.shadow.camera.right = 32;
    keyLight.shadow.camera.top = 32;
    keyLight.shadow.camera.bottom = -32;
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe8c2, 0.95);
    rimLight.position.set(3.2, 2.2, -2.5);
    scene.add(rimLight);

    // Soft Shadow-Receiving Floor Plane
    const floorGeom = new THREE.PlaneGeometry(64, 48);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.22 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -1.82, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    // Real 3D Brushed-Brass Garment Rack
    const rackGroup = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc69f59,
      metalness: 0.9,
      roughness: 0.24,
    });

    const rackWidth = 4.05;
    const rackTopY = 1.48;
    const rackBottomY = -1.78;
    const rackHeight = rackTopY - rackBottomY;
    const rackZ = -0.14;
    const railZ = 0.08;

    const railMaterial = brassMat.clone();

    const railShadowMaterial = new THREE.MeshBasicMaterial({
      color: 0x4c3824,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });

    // Top horizontal rail with a subtle underside shadow and rounded solid ends.
    const railShadow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, rackWidth, 24),
      railShadowMaterial
    );
    railShadow.rotation.z = Math.PI / 2;
    railShadow.position.set(0, rackTopY - 0.018, railZ - 0.012);
    rackGroup.add(railShadow);

    const topRail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.034, rackWidth, 24),
      railMaterial
    );
    topRail.rotation.z = Math.PI / 2;
    topRail.position.set(0, rackTopY, railZ);
    topRail.castShadow = true;
    rackGroup.add(topRail);

    const railEndGeometry = new THREE.SphereGeometry(0.034, 20, 12);
    [-rackWidth / 2, rackWidth / 2].forEach((xPos) => {
      const endCap = new THREE.Mesh(railEndGeometry, railMaterial);
      endCap.position.set(xPos, rackTopY, railZ);
      endCap.castShadow = true;
      rackGroup.add(endCap);
    });

    // Left & right vertical uprights + brass elbows + floor bases
    [-rackWidth / 2, rackWidth / 2].forEach((xPos) => {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, rackHeight, 20),
        brassMat
      );
      pole.position.set(xPos, (rackTopY + rackBottomY) / 2, rackZ);
      pole.castShadow = true;
      rackGroup.add(pole);

      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 16), brassMat);
      elbow.position.set(xPos, rackTopY, rackZ);
      rackGroup.add(elbow);

      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.19, 0.035, 24),
        brassMat
      );
      foot.position.set(xPos, rackBottomY + 0.017, rackZ);
      foot.castShadow = true;
      foot.receiveShadow = true;
      rackGroup.add(foot);
    });

    scene.add(rackGroup);

    // 3D Garment Meshes
    interface GarmentNode {
      config: HeroGarmentConfig;
      pivot: THREE.Group;
      mesh: THREE.Mesh;
      material: THREE.MeshStandardMaterial;
      textures: THREE.Texture[];
      currentX: number;
      currentY: number;
      currentZ: number;
      currentScale: number;
      currentRotY: number;
      currentRotX: number;
      currentTint: number;
    }

    const garmentNodes: GarmentNode[] = [];
    const loader = new THREE.TextureLoader();
    const brandLogoImage = new Image();
    const brandLogoReady = new Promise<HTMLImageElement | null>((resolve) => {
      brandLogoImage.onload = () => resolve(brandLogoImage);
      brandLogoImage.onerror = () => {
        console.error('Could not load the REEWAJ FABRICS hanger logo.');
        resolve(null);
      };
      brandLogoImage.src = '/images/reewaj-elephant-emblem.png';
    });
    const disposables: Array<{ dispose: () => void }> = [
      floorGeom,
      floorMat,
      brassMat,
      railMaterial,
      railShadowMaterial,
      railEndGeometry,
    ];

    garments.forEach((g) => {
      const pivot = new THREE.Group();
      // Place pivot near hanger hook top so garment hangs & swings from the rail
      const topY = rackTopY - 0.02;
      pivot.position.set(g.restX, topY, g.restZ);

      const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        alphaTest: 0.06,
        side: THREE.DoubleSide,
        roughness: 0.68,
        metalness: 0.12,
      });

      // Placeholder geometry updated once image aspect ratio loads
      const initialGeom = createSculptedGarmentGeometry(g.worldHeight * 0.62, g.worldHeight);
      const mesh = new THREE.Mesh(initialGeom, material);
      // Let the rail pass through the hanger hook loop rather than touching its tip.
      mesh.position.set(0, -g.worldHeight * 0.46, 0);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.garmentId = g.id;

      pivot.rotation.y = RESTING_GARMENT_ROTATION_Y;
      pivot.scale.setScalar(g.restScale);
      pivot.add(mesh);
      scene.add(pivot);

      const node: GarmentNode = {
        config: g,
        pivot,
        mesh,
        material,
        textures: [],
        currentX: g.restX,
        currentY: topY,
        currentZ: g.restZ,
        currentScale: g.restScale,
        currentRotY: RESTING_GARMENT_ROTATION_Y,
        currentRotX: 0,
        currentTint: 1,
      };
      garmentNodes.push(node);

      loader.load(g.src, (tex) => {
        const img = tex.image as HTMLImageElement;
        const aspect = (img.naturalWidth || 640) / (img.naturalHeight || 1024);
        const exactWidth = g.worldHeight * aspect;

        const sculpted = createSculptedGarmentGeometry(exactWidth, g.worldHeight);
        mesh.geometry.dispose();
        mesh.geometry = sculpted;

        const bumpTex = createEmbroideryBumpTexture(img);
        const hangerCanvas = document.createElement('canvas');
        hangerCanvas.width = img.naturalWidth;
        hangerCanvas.height = img.naturalHeight;
        const hangerContext = hangerCanvas.getContext('2d');
        if (!hangerContext) {
          tex.dispose();
          throw new Error(`Could not prepare the hero garment image: ${g.src}`);
        }

        hangerContext.drawImage(img, 0, 0);

        // Remove the curled hook baked into product photos and replace it with
        // a straight hanger stem that meets the rack rail.
        const hookPath = new Path2D();
        hookPath.moveTo(img.naturalWidth * 0.45, img.naturalHeight * 0.035);
        hookPath.bezierCurveTo(
          img.naturalWidth * 0.47,
          img.naturalHeight * 0.005,
          img.naturalWidth * 0.52,
          img.naturalHeight * 0.005,
          img.naturalWidth * 0.54,
          img.naturalHeight * 0.03
        );
        hookPath.bezierCurveTo(
          img.naturalWidth * 0.56,
          img.naturalHeight * 0.055,
          img.naturalWidth * 0.51,
          img.naturalHeight * 0.075,
          img.naturalWidth * 0.5,
          img.naturalHeight * 0.09
        );
        hookPath.lineTo(img.naturalWidth * 0.5, img.naturalHeight * 0.105);
        hangerContext.globalCompositeOperation = 'destination-out';
        hangerContext.lineWidth = img.naturalWidth * 0.014;
        hangerContext.lineCap = 'round';
        hangerContext.stroke(hookPath);
        hangerContext.globalCompositeOperation = 'source-over';

        const stemX = img.naturalWidth * 0.5;
        const stem = hangerContext.createLinearGradient(stemX - 2, 0, stemX + 2, 0);
        stem.addColorStop(0, '#72552f');
        stem.addColorStop(0.45, '#e1c18a');
        stem.addColorStop(1, '#8e6d3e');
        hangerContext.strokeStyle = stem;
        hangerContext.lineWidth = Math.max(1.5, img.naturalWidth * 0.003);
        hangerContext.beginPath();
        hangerContext.moveTo(stemX, img.naturalHeight * 0.005);
        hangerContext.lineTo(stemX, img.naturalHeight * 0.102);
        hangerContext.stroke();

        const garmentTexture = new THREE.CanvasTexture(hangerCanvas);
        garmentTexture.colorSpace = THREE.SRGBColorSpace;
        garmentTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        void brandLogoReady.then((logoImage) => {
          if (!logoImage || !container.isConnected) return;

          const logoWidth = img.naturalWidth * 0.045;
          const logoHeight = logoWidth * (logoImage.naturalHeight / logoImage.naturalWidth);
          const logoCenterY =
            g.id === 'kurta'
              ? 0.115
              : g.id === 'sherwani'
                ? 0.110
                : g.id === 'indo-western'
                  ? 0.115
                  : 0.108;
          hangerContext.drawImage(
            logoImage,
            (img.naturalWidth - logoWidth) / 2,
            img.naturalHeight * logoCenterY - logoHeight / 2,
            logoWidth,
            logoHeight
          );
          garmentTexture.needsUpdate = true;
        });
        material.map = garmentTexture;
        material.bumpMap = bumpTex;
        material.bumpScale = 0.035;
        material.needsUpdate = true;
        tex.dispose();

        node.textures.push(garmentTexture, bumpTex);
      });
    });

    // Pointer & Raycaster state
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    let targetCursorX = 0;
    let targetCursorY = 0;
    let smoothCursorX = 0;
    let smoothCursorY = 0;
    let pointerInside = false;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointerNdc.set(nx, ny);
      targetCursorX = nx;
      targetCursorY = ny;
      pointerInside = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      updatePointer(e.clientX, e.clientY);

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        garmentNodes.map((n) => n.mesh),
        false
      );
      const hitId = (hits[0]?.object?.userData?.garmentId as GarmentId | undefined) ?? null;
      if (hitId !== hoveredMeshIdRef.current) {
        hoveredMeshIdRef.current = hitId;
        onHoverChangeRef.current(hitId);
      }
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'default';
    };

    const onPointerLeave = () => {
      pointerInside = false;
      targetCursorX = 0;
      targetCursorY = 0;
      pointerNdc.set(99, 99);
      if (hoveredMeshIdRef.current !== null) {
        hoveredMeshIdRef.current = null;
        onHoverChangeRef.current(null);
      }
      renderer.domElement.style.cursor = 'default';
    };

    const onClick = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        garmentNodes.map((n) => n.mesh),
        false
      );
      const hitId = (hits[0]?.object?.userData?.garmentId as GarmentId | undefined) ?? null;
      if (hitId) {
        onSelectToggleRef.current(hitId);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      smoothCursorX += (targetCursorX - smoothCursorX) * 0.08;
      smoothCursorY += (targetCursorY - smoothCursorY) * 0.08;

      // 2. Animate each 3D Garment
      const currentActive = activeIdRef.current;

      garmentNodes.forEach((node, idx) => {
        const isFocused = currentActive === node.config.id;
        const isDimmed = currentActive !== null && !isFocused;

        const baseTopY = rackTopY - 0.02;
        const swayZ = !isFocused && !reduceMotion ? Math.sin(elapsed * 1.15 + idx * 1.4) * 0.012 : 0;

        // Keep every garment fixed on its rack position and turn it toward the viewer.
        const targetX = node.config.restX;
        const targetY = baseTopY;
        const targetZ = node.config.restZ;
        const targetScale = node.config.restScale;

        // A slight negative angle keeps the garment's left side visible during the in-place turn.
        const targetRotY = isFocused ? -0.18 : RESTING_GARMENT_ROTATION_Y + smoothCursorX * 0.06;
        const targetRotX = isFocused ? 0 : smoothCursorY * -0.04;
        const targetTint = isDimmed ? 0.72 : 1.0;

        const lerpSpeed = 0.11;
        node.currentX += (targetX - node.currentX) * lerpSpeed;
        node.currentY += (targetY - node.currentY) * lerpSpeed;
        node.currentZ += (targetZ - node.currentZ) * lerpSpeed;
        node.currentScale += (targetScale - node.currentScale) * lerpSpeed;
        node.currentRotY += (targetRotY - node.currentRotY) * lerpSpeed;
        node.currentRotX += (targetRotX - node.currentRotX) * lerpSpeed;
        node.currentTint += (targetTint - node.currentTint) * lerpSpeed;

        node.pivot.position.set(node.currentX, node.currentY, node.currentZ);
        node.pivot.scale.setScalar(node.currentScale);
        node.pivot.rotation.set(node.currentRotX, node.currentRotY, swayZ);
        node.material.color.setRGB(node.currentTint, node.currentTint, node.currentTint);
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      garmentNodes.forEach((n) => {
        n.mesh.geometry.dispose();
        n.material.dispose();
        n.textures.forEach((t) => t.dispose());
      });
      rackGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [garments]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative select-none"
      aria-label="Interactive 3D hanging garment rack"
    />
  );
}
