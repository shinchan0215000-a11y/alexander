import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

interface HeroCanvasProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const _vec3 = new THREE.Vector3();
const _matrix = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _euler = new THREE.Euler();

export default function HeroCanvas({ mouseRef }: HeroCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL strictly from renderer string
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080808);
    scene.fog = new THREE.FogExp2(0x080808, 0.065);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Mandatory studio environment map for metallic/glass PBR fidelity
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-point + Studio Softbox Lighting Rig
    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.4);
    keyLight.position.set(5, 6, 6);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0x60a5fa, 0x09090b, 0.85);
    scene.add(hemiLight);

    const cobaltRim = new THREE.PointLight(0x2563eb, 14, 16, 1.5);
    cobaltRim.position.set(-4.5, -2.5, 3.2);
    scene.add(cobaltRim);

    const silverRim = new THREE.PointLight(0xe2e8f0, 8, 15, 1.5);
    silverRim.position.set(4.0, 3.5, -3.5);
    scene.add(silverRim);

    let rectLight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      rectLight = new THREE.RectAreaLight(0x3b82f6, 4.5, 4, 1.6);
      rectLight.position.set(-3.5, 3.2, 3.5);
      rectLight.lookAt(0, 0, 0);
      scene.add(rectLight);
    }

    // Composite Procedural 3D Sculpture Group
    const sculptureGroup = new THREE.Group();
    const isDesktop = width >= 1024;
    sculptureGroup.position.set(isDesktop ? 1.85 : 0, isDesktop ? 0.05 : -0.45, 0);
    scene.add(sculptureGroup);

    // 1. Sculpted Liquid-Titanium Core with custom onBeforeCompile wave displacement
    const timeUniform = { value: 0 };
    const coreGeo = new THREE.IcosahedronGeometry(1.12, isSoftwareGl ? 18 : 36);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x1e222b),
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      anisotropy: 0.8,
      envMapIntensity: 1.4,
    });
    coreMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = timeUniform;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uTime;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           float wave1 = sin(position.x * 2.8 + uTime * 1.15) * cos(position.y * 2.4 - uTime * 0.85);
           float wave2 = sin(position.z * 3.4 + uTime * 0.95) * 0.5;
           float disp = (wave1 + wave2) * 0.14;
           transformed += normal * disp;`
        );
    };
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    sculptureGroup.add(coreMesh);

    // 2. Inner Faceted Cobalt Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const cageMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    sculptureGroup.add(cageMesh);

    // 3. Outer Obsidian Gimbal Ring
    const outerRingGeo = new THREE.TorusGeometry(2.05, 0.032, 24, 128);
    const outerRingMat = new THREE.MeshPhysicalMaterial({
      color: 0x121318,
      metalness: 0.9,
      roughness: 0.32,
      clearcoat: 0.6,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(Math.PI / 3.2, Math.PI / 5, 0);
    sculptureGroup.add(outerRing);

    // 4. Electric Cobalt Orbital Ring
    const cobaltRingGeo = new THREE.TorusGeometry(2.38, 0.015, 20, 128);
    const cobaltRingMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 0.95,
      metalness: 0.75,
      roughness: 0.2,
    });
    const cobaltRing = new THREE.Mesh(cobaltRingGeo, cobaltRingMat);
    cobaltRing.rotation.set(-Math.PI / 4, Math.PI / 6, 0.4);
    sculptureGroup.add(cobaltRing);

    // 5. Brushed Silver Precision Ring
    const silverRingGeo = new THREE.TorusGeometry(1.74, 0.014, 18, 112);
    const silverRingMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.96,
      roughness: 0.12,
    });
    const silverRing = new THREE.Mesh(silverRingGeo, silverRingMat);
    silverRing.rotation.set(Math.PI / 2.2, -Math.PI / 4, 0);
    sculptureGroup.add(silverRing);

    // 6. Optical Glass Octahedral Accent Shell
    const glassGeo = new THREE.OctahedronGeometry(1.56, 0);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.05,
      roughness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.12 : 1,
      ior: 1.65,
      thickness: 0.9,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.renderOrder = 2;
    sculptureGroup.add(glassMesh);

    // 7. Instanced Orbital Architectural Fins (24 precision metallic ticks)
    const finCount = 24;
    const finGeo = new THREE.BoxGeometry(0.03, 0.14, 0.045);
    const finMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.18,
    });
    const finInstanced = new THREE.InstancedMesh(finGeo, finMat, finCount);
    const orbitRadius = 2.05;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      _vec3.set(Math.cos(angle) * orbitRadius, Math.sin(angle) * orbitRadius, 0);
      _euler.set(0, 0, angle + Math.PI / 2);
      _quat.setFromEuler(_euler);
      _matrix.compose(_vec3, _quat, _scale);
      finInstanced.setMatrixAt(i, _matrix);
    }
    finInstanced.instanceMatrix.needsUpdate = true;
    finInstanced.computeBoundingSphere();
    outerRing.add(finInstanced);

    // 8. Spatial Particle Field
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.0 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.028,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sculptureGroup.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let isDisposed = false;
    let targetGroupX = isDesktop ? 1.85 : 0;
    let targetGroupY = isDesktop ? 0.05 : -0.45;

    const handleResize = () => {
      if (!container || isDisposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      const desktop = w >= 1024;
      targetGroupX = desktop ? 1.85 : 0;
      targetGroupY = desktop ? 0.05 : -0.45;
    };

    window.addEventListener('resize', handleResize);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

      if (!prefersReducedMotion) {
        timeUniform.value = elapsed;
        coreMesh.rotation.y += delta * 0.22;
        coreMesh.rotation.x += delta * 0.1;

        cageMesh.rotation.y -= delta * 0.14;
        cageMesh.rotation.z += delta * 0.08;

        outerRing.rotation.z += delta * 0.2;
        cobaltRing.rotation.x += delta * 0.18;
        cobaltRing.rotation.y -= delta * 0.12;
        silverRing.rotation.y += delta * 0.26;
        glassMesh.rotation.y -= delta * 0.16;
        glassMesh.rotation.x += delta * 0.09;
        particles.rotation.y += delta * 0.035;
      }

      // Smooth mouse-following & scroll parallax using exponential damping
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        mx * 0.45 + scrollRatio * 0.65,
        4.5,
        delta
      );
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        -my * 0.35 + scrollRatio * 0.25,
        4.5,
        delta
      );
      sculptureGroup.position.x = THREE.MathUtils.damp(
        sculptureGroup.position.x,
        targetGroupX + mx * 0.22,
        4.0,
        delta
      );
      sculptureGroup.position.y = THREE.MathUtils.damp(
        sculptureGroup.position.y,
        targetGroupY - my * 0.18 - scrollRatio * 0.9,
        4.0,
        delta
      );

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      cobaltRingGeo.dispose();
      cobaltRingMat.dispose();
      silverRingGeo.dispose();
      silverRingMat.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      finGeo.dispose();
      finMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
