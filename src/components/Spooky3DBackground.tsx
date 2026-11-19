import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { globalSynth } from '../utils/audioSynth';

interface Spooky3DBackgroundProps {
  className?: string;
  intensity?: 'ambient' | 'high';
  onBatSwoop?: () => void;
}

interface BatData {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  flapSpeed: number;
  radiusX: number;
  radiusY: number;
  radiusZ: number;
  phase: number;
  isCinematic?: boolean;
}

interface SkeletonData {
  group: THREE.Group;
  head: THREE.Mesh;
  rightArm: THREE.Group;
  leftArm: THREE.Group;
  spine: THREE.Group;
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
}

interface WindowLight {
  mesh: THREE.Mesh;
  baseIntensity: number;
  flickerSpeed: number;
}

export function Spooky3DBackground({
  className = '',
  intensity = 'high',
  onBatSwoop
}: Spooky3DBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [is3DReady, setIs3DReady] = useState<boolean>(false);
  const [activeBatCount, setActiveBatCount] = useState<number>(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0512, 0.035);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // LIGHTING RIG
    const ambientLight = new THREE.AmbientLight(0x2d174d, 1.4);
    scene.add(ambientLight);

    const moonLight = new THREE.DirectionalLight(0xd8b4fe, 2.2);
    moonLight.position.set(-6, 8, -4);
    scene.add(moonLight);

    const pumpkinWarmLight = new THREE.PointLight(0xf97316, 2.5, 12);
    pumpkinWarmLight.position.set(0, -2, 4);
    scene.add(pumpkinWarmLight);

    // MATERIALS REPOSITORY (Disposed on unmount)
    const materialsToDispose: THREE.Material[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [];

    const batMat = new THREE.MeshStandardMaterial({
      color: 0x07040a,
      roughness: 0.9,
      metalness: 0.1
    });
    materialsToDispose.push(batMat);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    materialsToDispose.push(eyeMat);

    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.5,
      metalness: 0.1
    });
    materialsToDispose.push(boneMat);

    const houseMat = new THREE.MeshStandardMaterial({
      color: 0x09050f,
      roughness: 0.95,
      metalness: 0.05
    });
    materialsToDispose.push(houseMat);

    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x130a1e,
      roughness: 0.9,
      metalness: 0.1
    });
    materialsToDispose.push(roofMat);

    const windowLights: WindowLight[] = [];

    // ==========================================
    // 1. PROCEDURAL 3D HAUNTED HOUSES BACKGROUND
    // ==========================================
    const createHauntedHouse = (x: number, y: number, z: number, scale: number, rotationY: number) => {
      const houseGroup = new THREE.Group();
      houseGroup.position.set(x, y, z);
      houseGroup.scale.set(scale, scale, scale);
      houseGroup.rotation.y = rotationY;

      // Main Manor Body
      const bodyGeo = new THREE.BoxGeometry(2.4, 3.2, 2.2);
      geometriesToDispose.push(bodyGeo);
      const bodyMesh = new THREE.Mesh(bodyGeo, houseMat);
      bodyMesh.position.y = 1.6;
      houseGroup.add(bodyMesh);

      // Mansard Main Roof
      const roofGeo = new THREE.ConeGeometry(2.2, 1.8, 4);
      geometriesToDispose.push(roofGeo);
      const roofMesh = new THREE.Mesh(roofGeo, roofMat);
      roofMesh.position.y = 4.1;
      roofMesh.rotation.y = Math.PI / 4;
      houseGroup.add(roofMesh);

      // Tower Wing Left/Right
      const towerGeo = new THREE.CylinderGeometry(0.7, 0.8, 4.6, 8);
      geometriesToDispose.push(towerGeo);
      const towerMesh = new THREE.Mesh(towerGeo, houseMat);
      towerMesh.position.set(-1.4, 2.3, 0.4);
      houseGroup.add(towerMesh);

      // Tower Spire Steeple
      const spireGeo = new THREE.ConeGeometry(0.85, 2.4, 8);
      geometriesToDispose.push(spireGeo);
      const spireMesh = new THREE.Mesh(spireGeo, roofMat);
      spireMesh.position.set(-1.4, 5.8, 0.4);
      houseGroup.add(spireMesh);

      // Crooked Chimney
      const chimneyGeo = new THREE.BoxGeometry(0.35, 1.4, 0.35);
      geometriesToDispose.push(chimneyGeo);
      const chimneyMesh = new THREE.Mesh(chimneyGeo, houseMat);
      chimneyMesh.position.set(0.8, 4.4, -0.3);
      chimneyMesh.rotation.z = -0.15;
      houseGroup.add(chimneyMesh);

      // Lit Windows with Candlelight Flicker
      const winPositions = [
        [-0.6, 2.2, 1.12],
        [0.6, 2.2, 1.12],
        [-0.6, 1.0, 1.12],
        [0.6, 1.0, 1.12],
        [-1.4, 3.2, 1.12]
      ];

      winPositions.forEach(([wx, wy, wz], i) => {
        const winGeo = new THREE.PlaneGeometry(0.35, 0.55);
        geometriesToDispose.push(winGeo);
        const winMat = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xfbbf24 : 0xf97316,
          side: THREE.DoubleSide
        });
        materialsToDispose.push(winMat);
        const winMesh = new THREE.Mesh(winGeo, winMat);
        winMesh.position.set(wx, wy, wz);
        houseGroup.add(winMesh);

        windowLights.push({
          mesh: winMesh,
          baseIntensity: 0.85,
          flickerSpeed: 3 + i * 1.5
        });
      });

      // Dead Gnarled Tree next to house
      const trunkGeo = new THREE.CylinderGeometry(0.12, 0.28, 2.8, 6);
      geometriesToDispose.push(trunkGeo);
      const trunkMesh = new THREE.Mesh(trunkGeo, houseMat);
      trunkMesh.position.set(2.0, 1.4, 0.8);
      trunkMesh.rotation.z = 0.2;
      houseGroup.add(trunkMesh);

      const branchGeo = new THREE.CylinderGeometry(0.06, 0.12, 1.4, 5);
      geometriesToDispose.push(branchGeo);
      const b1 = new THREE.Mesh(branchGeo, houseMat);
      b1.position.set(2.4, 2.3, 0.8);
      b1.rotation.z = 0.7;
      houseGroup.add(b1);

      const b2 = new THREE.Mesh(branchGeo, houseMat);
      b2.position.set(1.6, 2.1, 0.8);
      b2.rotation.z = -0.6;
      houseGroup.add(b2);

      scene.add(houseGroup);
      return houseGroup;
    };

    // Background Haunted Manors (Left flank, Right flank, and Far Center)
    createHauntedHouse(-6.2, -1.8, -6.5, 0.95, 0.25);
    createHauntedHouse(6.4, -1.9, -6.8, 0.92, -0.3);
    createHauntedHouse(-9.5, -2.5, -12.0, 1.3, 0.35);
    createHauntedHouse(9.8, -2.5, -12.5, 1.25, -0.4);

    // ==========================================
    // 2. PROCEDURAL 3D FLAPPING BATS
    // ==========================================
    const bats: BatData[] = [];

    const create3DBat = (isHeroCinematic = false): BatData => {
      const batGroup = new THREE.Group();

      // Bat Body
      const bodyGeo = new THREE.ConeGeometry(0.12, 0.55, 6);
      geometriesToDispose.push(bodyGeo);
      const bodyMesh = new THREE.Mesh(bodyGeo, batMat);
      bodyMesh.rotation.x = Math.PI / 2;
      batGroup.add(bodyMesh);

      // Bat Head & Ears
      const headGeo = new THREE.SphereGeometry(0.11, 8, 8);
      geometriesToDispose.push(headGeo);
      const headMesh = new THREE.Mesh(headGeo, batMat);
      headMesh.position.set(0, 0.05, 0.3);
      batGroup.add(headMesh);

      // Glowing Eyes
      const eyeGeo = new THREE.SphereGeometry(0.025, 6, 6);
      geometriesToDispose.push(eyeGeo);
      const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
      eyeL.position.set(-0.045, 0.08, 0.38);
      batGroup.add(eyeL);

      const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
      eyeR.position.set(0.045, 0.08, 0.38);
      batGroup.add(eyeR);

      // Left Wing with Scalloped Shape
      const wingShapeL = new THREE.Shape();
      wingShapeL.moveTo(0, 0);
      wingShapeL.lineTo(-0.7, 0.25);
      wingShapeL.lineTo(-0.6, -0.15);
      wingShapeL.lineTo(-0.4, -0.05);
      wingShapeL.lineTo(-0.35, -0.22);
      wingShapeL.lineTo(-0.15, -0.1);
      wingShapeL.lineTo(0, -0.18);
      wingShapeL.closePath();

      const wingGeoL = new THREE.ShapeGeometry(wingShapeL);
      geometriesToDispose.push(wingGeoL);
      const leftWingMesh = new THREE.Mesh(wingGeoL, batMat);
      leftWingMesh.position.set(-0.06, 0.02, 0.08);
      batGroup.add(leftWingMesh);

      // Right Wing (Mirrored)
      const wingShapeR = new THREE.Shape();
      wingShapeR.moveTo(0, 0);
      wingShapeR.lineTo(0.7, 0.25);
      wingShapeR.lineTo(0.6, -0.15);
      wingShapeR.lineTo(0.4, -0.05);
      wingShapeR.lineTo(0.35, -0.22);
      wingShapeR.lineTo(0.15, -0.1);
      wingShapeR.lineTo(0, -0.18);
      wingShapeR.closePath();

      const wingGeoR = new THREE.ShapeGeometry(wingShapeR);
      geometriesToDispose.push(wingGeoR);
      const rightWingMesh = new THREE.Mesh(wingGeoR, batMat);
      rightWingMesh.position.set(0.06, 0.02, 0.08);
      batGroup.add(rightWingMesh);

      const scale = isHeroCinematic ? 1.6 : 0.65 + Math.random() * 0.55;
      batGroup.scale.set(scale, scale, scale);

      scene.add(batGroup);

      return {
        group: batGroup,
        leftWing: leftWingMesh,
        rightWing: rightWingMesh,
        baseX: (Math.random() - 0.5) * 12,
        baseY: 1 + Math.random() * 3.5,
        baseZ: isHeroCinematic ? 2.5 : -1 - Math.random() * 6,
        speed: isHeroCinematic ? 0.95 : 0.6 + Math.random() * 0.7,
        flapSpeed: 16 + Math.random() * 8,
        radiusX: isHeroCinematic ? 8.5 : 3.5 + Math.random() * 4,
        radiusY: 1.2 + Math.random() * 1.5,
        radiusZ: isHeroCinematic ? 5.5 : 2.5 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
        isCinematic: isHeroCinematic
      };
    };

    // Spawn Bat Flock (8 3D bats + 2 hero cinematic bats that swoop close to camera)
    const batFlockCount = intensity === 'high' ? 10 : 6;
    for (let i = 0; i < batFlockCount; i++) {
      bats.push(create3DBat(i === 0 || i === 1));
    }
    setActiveBatCount(bats.length);

    // ==========================================
    // 3. ARTICULATED 3D MOVING SKELETONS
    // ==========================================
    const skeletons: SkeletonData[] = [];

    const create3DSkeleton = (x: number, y: number, z: number, facingRight: boolean): SkeletonData => {
      const skelGroup = new THREE.Group();
      skelGroup.position.set(x, y, z);
      skelGroup.scale.set(0.65, 0.65, 0.65);
      skelGroup.rotation.y = facingRight ? 0.4 : -0.4;

      // Spine & Torso Group
      const spineGroup = new THREE.Group();
      skelGroup.add(spineGroup);

      // Spine Column
      const spineGeo = new THREE.CylinderGeometry(0.06, 0.08, 1.4, 6);
      geometriesToDispose.push(spineGeo);
      const spineMesh = new THREE.Mesh(spineGeo, boneMat);
      spineMesh.position.y = 0.7;
      spineGroup.add(spineMesh);

      // Rib Rings
      for (let r = 0; r < 4; r++) {
        const ribGeo = new THREE.TorusGeometry(0.35 - r * 0.03, 0.035, 6, 12, Math.PI);
        geometriesToDispose.push(ribGeo);
        const ribMesh = new THREE.Mesh(ribGeo, boneMat);
        ribMesh.rotation.x = Math.PI / 2;
        ribMesh.position.set(0, 1.15 - r * 0.18, 0);
        spineGroup.add(ribMesh);
      }

      // Pelvis
      const pelvisGeo = new THREE.BoxGeometry(0.6, 0.2, 0.35);
      geometriesToDispose.push(pelvisGeo);
      const pelvisMesh = new THREE.Mesh(pelvisGeo, boneMat);
      pelvisMesh.position.y = 0.1;
      spineGroup.add(pelvisMesh);

      // Skull Group
      const skullGeo = new THREE.SphereGeometry(0.32, 10, 10);
      geometriesToDispose.push(skullGeo);
      const skullMesh = new THREE.Mesh(skullGeo, boneMat);
      skullMesh.position.y = 1.7;
      spineGroup.add(skullMesh);

      // Jaw
      const jawGeo = new THREE.BoxGeometry(0.28, 0.18, 0.25);
      geometriesToDispose.push(jawGeo);
      const jawMesh = new THREE.Mesh(jawGeo, boneMat);
      jawMesh.position.set(0, 1.45, 0.08);
      spineGroup.add(jawMesh);

      // Dark Eyes with Glowing Core
      const eyeSocketGeo = new THREE.SphereGeometry(0.07, 6, 6);
      geometriesToDispose.push(eyeSocketGeo);
      const eyeDarkMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
      materialsToDispose.push(eyeDarkMat);

      const skelEyeL = new THREE.Mesh(eyeSocketGeo, eyeDarkMat);
      skelEyeL.position.set(-0.11, 1.72, 0.26);
      spineGroup.add(skelEyeL);

      const skelEyeR = new THREE.Mesh(eyeSocketGeo, eyeDarkMat);
      skelEyeR.position.set(0.11, 1.72, 0.26);
      spineGroup.add(skelEyeR);

      // Waving Right Arm
      const rightArm = new THREE.Group();
      rightArm.position.set(0.42, 1.35, 0);

      const armBoneGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.55, 6);
      geometriesToDispose.push(armBoneGeo);
      const upperArmR = new THREE.Mesh(armBoneGeo, boneMat);
      upperArmR.position.set(0.1, 0.22, 0);
      upperArmR.rotation.z = -0.6;
      rightArm.add(upperArmR);

      const forearmR = new THREE.Mesh(armBoneGeo, boneMat);
      forearmR.position.set(0.28, 0.6, 0);
      forearmR.rotation.z = 0.8;
      rightArm.add(forearmR);

      const handGeo = new THREE.SphereGeometry(0.08, 6, 6);
      geometriesToDispose.push(handGeo);
      const handR = new THREE.Mesh(handGeo, boneMat);
      handR.position.set(0.38, 0.88, 0);
      rightArm.add(handR);

      spineGroup.add(rightArm);

      // Left Arm Resting
      const leftArm = new THREE.Group();
      leftArm.position.set(-0.42, 1.35, 0);

      const upperArmL = new THREE.Mesh(armBoneGeo, boneMat);
      upperArmL.position.set(-0.12, -0.22, 0);
      upperArmL.rotation.z = 0.3;
      leftArm.add(upperArmL);

      const forearmL = new THREE.Mesh(armBoneGeo, boneMat);
      forearmL.position.set(-0.2, -0.62, 0);
      forearmL.rotation.z = -0.2;
      leftArm.add(forearmL);

      spineGroup.add(leftArm);

      // Legs
      const legGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6);
      geometriesToDispose.push(legGeo);

      const legL = new THREE.Mesh(legGeo, boneMat);
      legL.position.set(-0.2, -0.45, 0);
      skelGroup.add(legL);

      const legR = new THREE.Mesh(legGeo, boneMat);
      legR.position.set(0.2, -0.45, 0);
      skelGroup.add(legR);

      scene.add(skelGroup);

      return {
        group: skelGroup,
        head: skullMesh,
        rightArm,
        leftArm,
        spine: spineGroup,
        baseX: x,
        baseY: y,
        baseZ: z,
        phase: Math.random() * Math.PI
      };
    };

    // Skeletons dancing at bottom-left and bottom-right around the card
    skeletons.push(create3DSkeleton(-4.6, -2.6, 2.8, true));
    skeletons.push(create3DSkeleton(4.6, -2.6, 2.8, false));

    // ==========================================
    // 4. FLOATING ORANGE & PURPLE SPOOKY EMBERS
    // ==========================================
    const emberCount = 75;
    const emberPositions = new Float32Array(emberCount * 3);
    const emberColors = new Float32Array(emberCount * 3);

    const cAmber = new THREE.Color(0xf97316);
    const cPurple = new THREE.Color(0xa855f7);
    const cYellow = new THREE.Color(0xfbbf24);

    for (let i = 0; i < emberCount; i++) {
      emberPositions[i * 3] = (Math.random() - 0.5) * 18;
      emberPositions[i * 3 + 1] = -4 + Math.random() * 10;
      emberPositions[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const c = i % 3 === 0 ? cAmber : i % 3 === 1 ? cPurple : cYellow;
      emberColors[i * 3] = c.r;
      emberColors[i * 3 + 1] = c.g;
      emberColors[i * 3 + 2] = c.b;
    }

    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
    emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));
    geometriesToDispose.push(emberGeo);

    const emberMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    materialsToDispose.push(emberMat);

    const emberPoints = new THREE.Points(emberGeo, emberMat);
    scene.add(emberPoints);

    // ==========================================
    // 5. INTERACTION & PARALLAX TRACKING
    // ==========================================
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0.5;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      mouseX = (clientX / window.innerWidth) * 2 - 1;
      mouseY = -(clientY / window.innerHeight) * 2 + 1;
      targetCameraX = mouseX * 0.9;
      targetCameraY = 0.5 + mouseY * 0.5;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    setIs3DReady(true);

    // ==========================================
    // 6. MAIN ANIMATION RENDER LOOP
    // ==========================================
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      // Smooth Camera Parallax
      camera.position.x += (targetCameraX - camera.position.x) * 0.05;
      camera.position.y += (targetCameraY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Flicker Windows on Haunted Houses
      windowLights.forEach(wl => {
        const flicker = wl.baseIntensity + Math.sin(elapsed * wl.flickerSpeed) * 0.2 + (Math.random() - 0.5) * 0.1;
        (wl.mesh.material as THREE.MeshBasicMaterial).color.setScalar(Math.max(0.3, Math.min(1.2, flicker)));
      });

      // Animate Skeletons: Swaying Spine, Tilting Skull, and Waving Arm
      skeletons.forEach(skel => {
        const danceT = elapsed * 2.5 + skel.phase;
        skel.spine.rotation.z = Math.sin(danceT) * 0.12;
        skel.head.rotation.y = Math.sin(danceT * 0.8) * 0.2;
        skel.head.rotation.x = Math.sin(danceT * 1.2) * 0.1;
        skel.rightArm.rotation.z = Math.sin(danceT * 2.2) * 0.45;
        skel.leftArm.rotation.z = -Math.sin(danceT * 1.5) * 0.25;
      });

      // Animate 3D Bats Orbiting, Flapping, and Swooping Across Screen
      bats.forEach(b => {
        const t = elapsed * b.speed + b.phase;

        // Kinematic wing flap
        const flap = Math.sin(elapsed * b.flapSpeed) * 0.85;
        b.leftWing.rotation.y = flap;
        b.rightWing.rotation.y = -flap;

        if (b.isCinematic) {
          // Hero bat swoops diagonally right across front camera plane!
          const cycle = (t * 0.35) % (Math.PI * 2);
          const x = Math.sin(cycle) * b.radiusX;
          const y = b.baseY + Math.sin(cycle * 2) * 1.8;
          // Z comes close to camera (z = 3.5) then swings back (z = -3)
          const z = Math.cos(cycle) * b.radiusZ;

          const nextCycle = cycle + 0.05;
          const nx = Math.sin(nextCycle) * b.radiusX;
          const ny = b.baseY + Math.sin(nextCycle * 2) * 1.8;
          const nz = Math.cos(nextCycle) * b.radiusZ;

          b.group.position.set(x, y, z);
          b.group.lookAt(nx, ny, nz);
          // Banking tilt
          b.group.rotation.z += Math.sin(cycle) * 0.4;
        } else {
          // Ambient bats orbiting around haunted house towers and card
          const x = b.baseX + Math.sin(t) * b.radiusX;
          const y = b.baseY + Math.cos(t * 1.4) * b.radiusY;
          const z = b.baseZ + Math.sin(t * 0.8) * b.radiusZ;

          const nextT = t + 0.04;
          const nx = b.baseX + Math.sin(nextT) * b.radiusX;
          const ny = b.baseY + Math.cos(nextT * 1.4) * b.radiusY;
          const nz = b.baseZ + Math.sin(nextT * 0.8) * b.radiusZ;

          b.group.position.set(x, y, z);
          b.group.lookAt(nx, ny, nz);
        }
      });

      // Animate Floating Embers
      const positions = emberGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < emberCount; i++) {
        positions[i * 3 + 1] += 0.015; // float upward
        positions[i * 3] += Math.sin(elapsed + i) * 0.005; // turbulent drift
        if (positions[i * 3 + 1] > 6) {
          positions[i * 3 + 1] = -4;
          positions[i * 3] = (Math.random() - 0.5) * 18;
        }
      }
      emberGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // ==========================================
    // CLEANUP ON UNMOUNT
    // ==========================================
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('resize', handleResize);

      // Dispose Three.js WebGL Resources
      geometriesToDispose.forEach(g => g.dispose());
      materialsToDispose.forEach(m => m.dispose());
      renderer.dispose();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

  // Click handler to summon bat flutter audio and visual rush
  const handleTriggerBats = () => {
    try {
      globalSynth.playSpookySound('bats');
      if (onBatSwoop) onBatSwoop();
    } catch {}
  };

  return (
    <div
      ref={mountRef}
      onClick={handleTriggerBats}
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
