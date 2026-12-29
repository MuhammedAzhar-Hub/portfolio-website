/* =====================================================================
   BLUE & BLACK REAL META QUEST 3 + TOUCH PLUS 3D SHOWCASE
   Classic UMD (100% file:// & GitHub Pages safe — zero ES modules)
   - Real downloaded Meta Quest 3 GLB (sosweetham/openloop, MIT/Apache)
   - Real downloaded Meta Quest Touch Plus GLBs (W3C/Meta WebXR, MIT)
   - Procedural Studio HDRI Environment Map (PMREMGenerator)
   - Cobalt Rim Aura + Floor Reflection Disc + Calibration Ring + Scan Pulse
   - PlayStation-style GPU GLSL Blue Silk Wave Horizon
   - 4-Act Passive Scroll Choreography (100% smooth native scroll!)
   ===================================================================== */

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const THREE = window.THREE;
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || !THREE) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (_) {
    canvas.style.display = 'none';
    return;
  }

  const isMobileQuery = () => window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches;
  let isMobile = isMobileQuery();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.32;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.3, 8.4);

  function b64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  function createGlowTexture(innerHex, midHex) {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, innerHex);
    g.addColorStop(0.36, midHex);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }

  // ---- PROCEDURAL BLUE-BLACK STUDIO HDRI ENVIRONMENT ----
  try {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x040814);
    const addSoftbox = (w, h, color, pos, look = [0, 0, 0]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      m.position.set(pos[0], pos[1], pos[2]);
      m.lookAt(look[0], look[1], look[2]);
      envScene.add(m);
    };
    addSoftbox(18, 4.2, 0xffffff, [0, 9, 4]);     // Crisp white overhead softbox
    addSoftbox(13, 5.2, 0x3b82f6, [10, 2, 5]);    // Royal cobalt right key
    addSoftbox(11, 4.8, 0x93c5fd, [-10, 4, 3]);   // Ice-blue left rim
    addSoftbox(15, 3.8, 0x1d4ed8, [0, -7, 6]);    // Deep blue floor bounce
    addSoftbox(13, 6.2, 0xffffff, [-3, 5, -9]);   // Crisp back edge highlight

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
  } catch (_) {}

  // ---- STUDIO LIGHTING (r147 legacy units) ----
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.64));
  scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0d1b3d, 0.82));

  const keyDir = new THREE.DirectionalLight(0xffffff, 1.55);
  keyDir.position.set(6, 7, 7);
  scene.add(keyDir);

  const rimBlue = new THREE.DirectionalLight(0x3b82f6, 1.85);
  rimBlue.position.set(-6, 2.2, -4.5);
  scene.add(rimBlue);

  const iceRim = new THREE.DirectionalLight(0x93c5fd, 1.0);
  iceRim.position.set(3, 4.5, -7.5);
  scene.add(iceRim);

  const ptrLight = new THREE.PointLight(0x60a5fa, 2.2, 20);
  ptrLight.position.set(2.5, 1.5, 5.0);
  scene.add(ptrLight);

  // ---- HARDWARE STAGE GROUP ----
  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const headsetPivot = new THREE.Group();
  stageGroup.add(headsetPivot);

  // Volumetric Cobalt Rim Aura behind the headset
  const auraSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture('rgba(59, 130, 246, 0.48)', 'rgba(29, 78, 216, 0.18)'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  auraSprite.scale.set(7.2, 7.2, 1);
  auraSprite.position.set(0, 0, -1.65);
  stageGroup.add(auraSprite);

  // Soft Cobalt Floor-Reflection Halo Disc beneath the headset
  const floorHalo = new THREE.Mesh(
    new THREE.CircleGeometry(2.65, 64),
    new THREE.MeshBasicMaterial({
      map: createGlowTexture('rgba(59, 130, 246, 0.72)', 'rgba(37, 99, 235, 0.24)'),
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  floorHalo.rotation.x = -Math.PI / 2;
  floorHalo.position.set(0, -1.32, 0.1);
  stageGroup.add(floorHalo);

  // Razor-thin precision calibration ring framing the Quest 3
  const calibRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.56, 0.012, 10, isMobile ? 64 : 120),
    new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.38 })
  );
  calibRing.rotation.x = Math.PI * 0.44;
  calibRing.rotation.y = -0.14;
  stageGroup.add(calibRing);

  const calibNode = new THREE.Mesh(
    new THREE.SphereGeometry(0.058, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xbfdbfe })
  );
  calibNode.position.set(2.56, 0, 0);
  calibRing.add(calibNode);

  // Secondary subtle outer meridian ring for studio depth
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, 0.006, 8, isMobile ? 48 : 96),
    new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.14 })
  );
  outerRing.rotation.x = Math.PI * 0.56;
  outerRing.rotation.y = 0.22;
  stageGroup.add(outerRing);

  // Interactive Optical Scan Wave Ring
  const scanMat = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const scanRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.08, 64), scanMat);
  scanRing.rotation.x = Math.PI / 2;
  scanRing.position.y = -1.2;
  stageGroup.add(scanRing);

  let scanTimer = -1;
  window.__triggerScanWave = () => { scanTimer = 0; };

  // Controllers container (desktop)
  const leftCtrlPivot = new THREE.Group();
  const rightCtrlPivot = new THREE.Group();
  leftCtrlPivot.position.set(-2.05, -0.82, 0.6);
  rightCtrlPivot.position.set(2.05, -0.76, 0.6);
  stageGroup.add(leftCtrlPivot, rightCtrlPivot);

  function normalizeModel(obj, targetSize) {
    const box = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const scale = targetSize / maxDim;
    obj.scale.multiplyScalar(scale);
    obj.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    obj.traverse((child) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if ('envMapIntensity' in m) m.envMapIntensity = 1.75;
          m.needsUpdate = true;
        });
      }
    });
  }

  // ---- LOAD REAL META QUEST 3 + TOUCH PLUS CONTROLLERS ----
  function loadVRHardware() {
    if (typeof THREE.GLTFLoader !== 'function' || !window.__VR_GLB) return;

    const loader = new THREE.GLTFLoader();
    if (window.MeshoptDecoder) {
      loader.setMeshoptDecoder(window.MeshoptDecoder);
    }

    const startParsing = () => {
      if (window.__VR_GLB.quest3) {
        try {
          loader.parse(b64ToArrayBuffer(window.__VR_GLB.quest3), '', (gltf) => {
            const q = gltf.scene;
            normalizeModel(q, 3.65);
            headsetPivot.add(q);
            window.__quest3Loaded = true;
            window.__triggerScanWave?.();
          }, (err) => {
            console.warn('Quest 3 GLB parse warning:', err);
          });
        } catch (err) {
          console.warn('Quest 3 decode error:', err);
        }
      }

      if (window.__VR_GLB.ctrlLeft) {
        try {
          loader.parse(b64ToArrayBuffer(window.__VR_GLB.ctrlLeft), '', (gltf) => {
            const c = gltf.scene;
            normalizeModel(c, 1.24);
            c.rotation.set(0.35, 0.65, -0.25);
            leftCtrlPivot.add(c);
          }, () => {});
        } catch (_) {}
      }

      if (window.__VR_GLB.ctrlRight) {
        try {
          loader.parse(b64ToArrayBuffer(window.__VR_GLB.ctrlRight), '', (gltf) => {
            const c = gltf.scene;
            normalizeModel(c, 1.24);
            c.rotation.set(0.35, -0.65, 0.25);
            rightCtrlPivot.add(c);
          }, () => {});
        } catch (_) {}
      }
    };

    if (window.MeshoptDecoder && window.MeshoptDecoder.ready) {
      window.MeshoptDecoder.ready.then(startParsing).catch(startParsing);
    } else {
      startParsing();
    }
  }
  loadVRHardware();

  // ---- PLAYSTATION-STYLE GPU GLSL BLUE SILK WAVE HORIZON ----
  function makeWaveMat(deep, bright, phase, alpha) {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime:   { value: 0 },
        uPhase:  { value: phase },
        uDeep:   { value: new THREE.Color(deep) },
        uBright: { value: new THREE.Color(bright) },
        uAlpha:  { value: alpha }
      },
      vertexShader: `
        uniform float uTime;
        uniform float uPhase;
        varying vec2 vUv;
        varying float vH;
        void main() {
          vUv = uv;
          vec3 p = position;
          float w =
            sin(p.x * 0.28 + uTime * 0.36 + uPhase) * 0.85 +
            cos(p.x * 0.16 - p.y * 0.32 + uTime * 0.26) * 0.55 +
            sin(p.y * 0.48 + uTime * 0.22 + uPhase) * 0.28;
          p.z += w;
          vH = w;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uDeep;
        uniform vec3 uBright;
        uniform float uAlpha;
        varying vec2 vUv;
        varying float vH;
        void main() {
          float ridge = smoothstep(-0.9, 1.2, vH);
          float ex = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
          float ey = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
          float line = 1.0 - smoothstep(0.0, 0.085, abs(fract(vUv.y * 10.0) - 0.5));
          vec3 col = mix(uDeep, uBright, ridge);
          float a = (0.24 + 0.54 * ridge + line * 0.18) * ex * ey * uAlpha;
          gl_FragColor = vec4(col, a);
        }
      `
    });
  }

  const wSegs = isMobile ? 40 : 72;
  const waveGeo = new THREE.PlaneGeometry(28, 11.5, wSegs, Math.round(wSegs * 0.5));
  const wave1 = new THREE.Mesh(waveGeo, makeWaveMat(0x0a1f52, 0x2563eb, 0.0, 0.42));
  wave1.rotation.x = -Math.PI * 0.42;
  wave1.position.set(0, -1.7, -2.5);
  scene.add(wave1);

  const wave2 = new THREE.Mesh(waveGeo, makeWaveMat(0x0e2a66, 0x60a5fa, 2.3, 0.26));
  wave2.rotation.x = -Math.PI * 0.38;
  wave2.position.set(0.8, -0.95, -4.5);
  scene.add(wave2);

  // Subtle ambient blue dust particles
  const pCount = isMobile ? 44 : 96;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 18;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.058, transparent: true, opacity: 0.38, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  scene.add(particles);

  // ---- STUDIO CAMERA ANGLE PRESETS (verified Quest 3 orientation) ----
  const HW_VIEWS = {
    studio:  { rotY: -0.52, rotX: 0.14 },
    front:   { rotY: 0.0,   rotX: 0.05 },
    profile: { rotY: -1.48, rotX: 0.08 },
    optics:  { rotY: 2.65,  rotX: 0.22 }
  };
  let targetView = { ...HW_VIEWS.studio };
  let curRotY = HW_VIEWS.studio.rotY;
  let curRotX = HW_VIEWS.studio.rotX;

  const orbit = { yaw: 0, pitch: 0, velYaw: 0, dragging: false, lastX: 0, lastY: 0 };

  window.__setHardwareView = (name) => {
    if (!HW_VIEWS[name]) return;
    targetView = { ...HW_VIEWS[name] };
    orbit.yaw = 0;
    orbit.pitch = 0;
    orbit.velYaw = 0;
    window.__triggerScanWave?.();
  };

  // Drag-to-orbit on Desktop Hero stage
  function bindOrbitZone(zone, horizontalOnly) {
    if (!zone) return;
    zone.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      orbit.dragging = true;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      if (!horizontalOnly) {
        try { zone.setPointerCapture(e.pointerId); } catch (_) {}
      }
      zone.classList.add('is-dragging');
    }, { passive: true });
    zone.addEventListener('pointermove', (e) => {
      if (!orbit.dragging) return;
      const dx = e.clientX - orbit.lastX;
      const dy = e.clientY - orbit.lastY;
      orbit.velYaw = dx * 0.0085;
      orbit.yaw += orbit.velYaw;
      if (!horizontalOnly) {
        orbit.pitch = Math.max(-0.6, Math.min(0.6, orbit.pitch + dy * 0.0055));
      }
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
    }, { passive: true });
    const endDrag = () => { orbit.dragging = false; zone.classList.remove('is-dragging'); };
    zone.addEventListener('pointerup', endDrag, { passive: true });
    zone.addEventListener('pointercancel', endDrag, { passive: true });
    zone.addEventListener('pointerleave', endDrag, { passive: true });
  }
  bindOrbitZone(document.getElementById('hero3dStage'), false);
  bindOrbitZone(document.getElementById('mobile3dZone'), true);

  // Pointer & passive scroll state
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    if (isMobile) return;
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  let scrollProg = 0;
  function readScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProg = Math.min(1, Math.max(0, window.scrollY / max));
  }
  window.addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  function onResize() {
    isMobile = isMobileQuery();
    camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
    camera.position.z = camera.aspect < 0.85 ? 10.0 : 8.4;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  onResize();
  window.addEventListener('resize', onResize, { passive: true });

  const clock = new THREE.Clock();
  let rafId = null;
  let paused = document.hidden;
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused && !rafId) { clock.getDelta(); rafId = requestAnimationFrame(animate); }
  });

  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(edge0, edge1, x) {
    const k = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return k * k * (3 - 2 * k);
  }

  const curPos = new THREE.Vector3(isMobile ? 0 : 2.15, isMobile ? 2.25 : 0.08, isMobile ? 0 : 0.15);
  let curScale = isMobile ? 0.84 : 1.14;

  function animate() {
    if (paused) { rafId = null; return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = reduceMotion ? 0 : clock.elapsedTime;

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    if (!orbit.dragging) {
      orbit.velYaw *= 0.94;
      orbit.yaw += orbit.velYaw;
    }

    const portrait = window.innerWidth / Math.max(window.innerHeight, 1) < 0.85;

    // 4-Act Scroll-Driven 3D Camera Choreography
    const a1to2 = smoothstep(0.0, 0.18, scrollProg);   // Hero -> Experience & Projects
    const a2to3 = smoothstep(0.56, 0.68, scrollProg);  // Projects -> Systems & Skills
    const a3to4 = smoothstep(0.84, 1.0, scrollProg);   // Skills -> Contact Finale

    let tx, ty, tz, ts, scrollYaw, scrollPitch;
    if (portrait) {
      tx = 0;
      ty = lerp(2.25, 0.35, a1to2);
      ty = lerp(ty, 0.25, a3to4);
      tz = lerp(0, -2.9, a1to2);
      tz = lerp(tz, -1.2, a3to4);
      ts = lerp(0.84, 0.72, a1to2);
      ts = lerp(ts, 0.88, a3to4);
      scrollYaw = a1to2 * 0.9 + a2to3 * 0.8 - a3to4 * 1.1;
      scrollPitch = a2to3 * 0.08 - a3to4 * 0.08;
    } else {
      // Act 1 -> Act 2
      tx = lerp(2.15, -0.35, a1to2);
      ty = lerp(0.08, 0.18, a1to2);
      tz = lerp(0.15, -2.8, a1to2);
      ts = lerp(1.14, 0.92, a1to2);
      // Act 2 -> Act 3
      tx = lerp(tx, 1.1, a2to3);
      ty = lerp(ty, 0.24, a2to3);
      tz = lerp(tz, -3.1, a2to3);
      ts = lerp(ts, 0.88, a2to3);
      // Act 3 -> Act 4 (Contact Finale center frame)
      tx = lerp(tx, 0.0, a3to4);
      ty = lerp(ty, 0.15, a3to4);
      tz = lerp(tz, -1.1, a3to4);
      ts = lerp(ts, 1.02, a3to4);

      scrollYaw = a1to2 * 0.95 + a2to3 * 0.95 - a3to4 * 1.35;
      scrollPitch = a2to3 * 0.12 - a3to4 * 0.12;
    }

    curPos.x += (tx - curPos.x) * 0.06;
    curPos.y += (ty - curPos.y) * 0.06;
    curPos.z += (tz - curPos.z) * 0.06;
    curScale += (ts - curScale) * 0.06;

    stageGroup.position.set(
      curPos.x + pointer.x * 0.22,
      curPos.y - pointer.y * 0.15 + Math.sin(t * 0.72) * 0.1,
      curPos.z
    );
    stageGroup.scale.setScalar(curScale);

    // Hide flanking Touch Plus controllers on narrow mobile or deep scroll
    const ctrlVisible = !portrait && a1to2 < 0.72;
    leftCtrlPivot.visible = ctrlVisible || (!portrait && a3to4 > 0.45);
    rightCtrlPivot.visible = ctrlVisible || (!portrait && a3to4 > 0.45);

    // Smooth angle transitions
    curRotY += (targetView.rotY + orbit.yaw + pointer.x * 0.22 + scrollYaw - curRotY) * 0.07;
    curRotX += (targetView.rotX + orbit.pitch + pointer.y * 0.15 + scrollPitch - curRotX) * 0.07;
    headsetPivot.rotation.y = curRotY + (reduceMotion ? 0 : Math.sin(t * 0.36) * 0.08);
    headsetPivot.rotation.x = curRotX + (reduceMotion ? 0 : Math.cos(t * 0.28) * 0.03);

    // Opposite-phase floating Touch Plus controllers
    leftCtrlPivot.position.y = -0.82 + Math.sin(t * 1.05) * 0.11;
    leftCtrlPivot.rotation.y = Math.sin(t * 0.6) * 0.14 + pointer.x * 0.12;
    rightCtrlPivot.position.y = -0.76 + Math.cos(t * 1.05 + 0.6) * 0.11;
    rightCtrlPivot.rotation.y = -Math.sin(t * 0.6) * 0.14 + pointer.x * 0.12;

    // Precision optical rings
    calibRing.rotation.z += dt * 0.28;
    outerRing.rotation.z -= dt * 0.14;

    // Optical scan wave pulse
    if (scanTimer >= 0) {
      scanTimer += dt;
      const p = scanTimer / 1.45;
      if (p >= 1) {
        scanTimer = -1;
        scanMat.opacity = 0;
      } else {
        const s = 1.0 + p * 4.0;
        scanRing.scale.set(s, s, 1);
        scanRing.position.y = -1.2 + p * 2.4;
        scanMat.opacity = Math.sin(p * Math.PI) * 0.58;
      }
    }

    // Specular rim light glides with pointer
    ptrLight.position.x = curPos.x + pointer.x * 4.0 + Math.sin(t * 0.55) * 0.6;
    ptrLight.position.y = curPos.y - pointer.y * 2.4 + 1.0;

    // Luminous blue silk waves rise gently in depth across scroll
    wave1.position.y = -1.7 + a2to3 * 0.35 - a3to4 * 0.2;
    wave2.position.y = -0.95 + a2to3 * 0.4 - a3to4 * 0.18;
    wave1.material.uniforms.uTime.value = t;
    wave2.material.uniforms.uTime.value = t * 0.85;
    particles.rotation.y = t * 0.012 + pointer.x * 0.04;

    camera.lookAt(0, -0.04, 0);
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  rafId = requestAnimationFrame(animate);
})();
