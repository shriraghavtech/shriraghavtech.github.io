/**
 * Shri Raghav Tech - 3D Mouse Customization & Diagnostics Engine
 * Photorealistic PBR Detailing, Ergonomic Sculpting, Procedural Textures,
 * Real-Time Button Actuation, Optical Sensor Physics & Interactive Scene Background Controller
 */

(function(window) {
  'use strict';

  // --- Mouse Shell Models ---
  const MOUSE_MODELS = {
    'ergonomic': {
      name: 'SRT Apex Pro Ergo',
      type: 'Ergonomic Right-Handed',
      desc: 'Anatomically sculpted right-hand palm curve with deep thumb rest flare and forward finger rake.',
      dimensions: '124 × 68 × 42 mm',
      baseWeight: 68,
      sensor: 'PixArt PMW3395 Optical (26,000 DPI)',
      switches: 'Kailh GM 8.0 Black Mamba (80M clicks)'
    },
    'symmetrical': {
      name: 'SRT Phantom Ambi',
      type: 'Symmetrical Low-Profile',
      desc: 'True ambidextrous streamlined silhouette optimized for claw and fingertip grip rapid micro-adjustments.',
      dimensions: '120 × 63 × 38 mm',
      baseWeight: 58,
      sensor: 'PixArt PAW3950 Ultra (30,000 DPI)',
      switches: 'TTC Gold Optical Dustproof (90M clicks)'
    },
    'honeycomb': {
      name: 'SRT Ultralight Hive',
      type: 'Ultralight Honeycomb',
      desc: 'Structural hex-perforated exoskeleton delivering ultra-rigid structural strength at featherweight mass.',
      dimensions: '122 × 65 × 40 mm',
      baseWeight: 52,
      sensor: 'Focus Pro Gen-2 Optical (30,000 DPI)',
      switches: 'Omron Optical Microswitches (100M clicks)'
    },
    'vertical': {
      name: 'SRT ErgoLift Vertical',
      type: '57° Natural Vertical',
      desc: 'Ergonomist-approved 57-degree handshake posture that eliminates forearm twisting and wrist strain.',
      dimensions: '118 × 76 × 78 mm',
      baseWeight: 95,
      sensor: 'PixArt Darkfield Laser Engine (8,000 DPI)',
      switches: 'Silent Damped Tactile Switches (30M clicks)'
    }
  };

  // --- Shell Materials & Finishes ---
  const SHELL_MATERIALS = {
    'matte-pbt': {
      name: 'Sandblasted Matte PBT',
      roughness: 0.45,
      metalness: 0.05,
      clearcoat: 0.0,
      color: '#1a1d24',
      accentColor: '#ef4444',
      hasPbtNoise: true
    },
    'frosted-rgb': {
      name: 'Frosted Translucent Poly',
      roughness: 0.22,
      metalness: 0.04,
      transmission: 0.76,
      opacity: 0.90,
      transparent: true,
      color: '#2a3342',
      accentColor: '#00f6ff'
    },
    'carbon-fiber': {
      name: 'Forged Carbon Fiber Twill',
      roughness: 0.28,
      metalness: 0.25,
      clearcoat: 0.40,
      color: '#141416',
      accentColor: '#f59e0b',
      hasCarbonPattern: true
    },
    'gloss-ceramic': {
      name: 'Mirror Gloss Ceramic',
      roughness: 0.08,
      metalness: 0.12,
      clearcoat: 0.85,
      clearcoatRoughness: 0.05,
      color: '#f8fafc',
      accentColor: '#dc2626'
    }
  };

  // --- Web Audio Microswitch Sound Engine ---
  class MouseSwitchSoundEngine {
    constructor() {
      this.ctx = null;
      this.currentSwitch = 'kailh'; // 'kailh', 'omron', 'ttc', 'silent'
      this.volume = 0.55;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playClick(buttonType = 'left', isRelease = false) {
      if (!this.ctx) this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const now = this.ctx.currentTime;
      const pitchVar = 0.97 + Math.random() * 0.06;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';

      let baseFreq = 850;
      let duration = 0.025;
      let filterCutoff = 4500;
      let vol = this.volume;

      // Tuning switch acoustics
      switch (this.currentSwitch) {
        case 'kailh': // Crisp, metallic, snappy
          baseFreq = isRelease ? 420 : (buttonType === 'right' ? 880 : 960);
          duration = 0.022;
          filterCutoff = 5800;
          break;
        case 'omron': // Balanced, bright classic mechanical
          baseFreq = isRelease ? 360 : (buttonType === 'right' ? 760 : 820);
          duration = 0.028;
          filterCutoff = 4200;
          break;
        case 'ttc': // Deep gold optical snap
          baseFreq = isRelease ? 320 : (buttonType === 'right' ? 680 : 720);
          duration = 0.030;
          filterCutoff = 3600;
          break;
        case 'silent': // Damped soft thud
          baseFreq = 240;
          duration = 0.018;
          filterCutoff = 1200;
          vol *= 0.35;
          break;
      }

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq * pitchVar, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + duration);

      filter.frequency.setValueAtTime(filterCutoff, now);

      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);

      // Add high-frequency snappy click transient for mechanical switches
      if (this.currentSwitch !== 'silent' && !isRelease) {
        const snapOsc = this.ctx.createOscillator();
        const snapGain = this.ctx.createGain();
        snapOsc.type = 'sawtooth';
        snapOsc.frequency.setValueAtTime(3200 * pitchVar, now);
        snapGain.gain.setValueAtTime(vol * 0.4, now);
        snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.008);
        snapOsc.connect(snapGain);
        snapGain.connect(this.ctx.destination);
        snapOsc.start(now);
        snapOsc.stop(now + 0.008);
      }
    }

    playWheelTick(direction = 1) {
      if (!this.ctx) this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(direction > 0 ? 540 : 480, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.015);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1800, now);

      gain.gain.setValueAtTime(this.volume * 0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.015);
    }
  }

  // --- Main 3D Mouse Customizer Engine ---
  class Mouse3DCustomizer {
    constructor(containerElement, options = {}) {
      this.container = containerElement;
      this.currentModelKey = options.initialModel || 'ergonomic';
      this.currentMatKey = options.initialMaterial || 'matte-pbt';
      this.currentDpi = options.initialDpi || 1600;
      this.currentPollingRate = options.initialPollingRate || 1000;
      this.rgbMode = options.rgbMode || 'wave'; // 'wave', 'breathing', 'reactive', 'solid', 'off'
      this.rgbSpeed = 1.0;
      this.rgbBrightness = 1.0;
      this.rgbSolidColor = '#ef4444';
      this.currentBgColor = options.initialBgColor || '#0b0f19'; // Default Studio Dark
      this.activeSurface = 'cloth'; // 'cloth', 'glass', 'cordura', 'wood'

      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.controls = null;
      this.mouseGroup = null;
      this.leftPaddle = null;
      this.rightPaddle = null;
      this.scrollWheelMesh = null;
      this.sideThumbButton1 = null;
      this.sideThumbButton2 = null;
      this.palmMesh = null;
      this.baseChassis = null;
      this.shadowPlane = null;
      this.ambientLight = null;
      this.keyLight = null;
      this.rgbPointLights = [];
      this.rgbMaterials = [];
      this.clock = new THREE.Clock();

      this.soundEngine = new MouseSwitchSoundEngine();
      this.textureCache = new Map();

      // Procedural PBR Textures
      this.pbtTexture = this.generatePbtNoiseTexture();
      this.carbonTexture = this.generateCarbonFiberTexture();
      this.rubberTexture = this.generateRubberGripTexture();
      this.brushedTexture = this.generateBrushedMetalTexture();

      // Telemetry stats
      this.stats = {
        totalClicks: 0,
        cps: 0,
        clickTimestamps: [],
        leftClicks: 0,
        rightClicks: 0,
        wheelClicks: 0,
        thumb1Clicks: 0,
        thumb2Clicks: 0,
        wheelScrollSteps: 0,
        lastButton: 'None',
        debounceLatency: 1.2
      };

      // Button actuation states
      this.buttonStates = {
        left: false,
        right: false,
        middle: false,
        thumb1: false,
        thumb2: false
      };

      this.onTelemetryUpdate = null;
      this.onModelChanged = null;

      this.initScene();
      this.setupEventListeners();
      this.loadModel(this.currentModelKey);
      this.animate = this.animate.bind(this);
      requestAnimationFrame(this.animate);
    }

    // Procedural Matte PBT Texture
    generatePbtNoiseTexture() {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const imgData = ctx.createImageData(size, size);
      const data = imgData.data;

      for (let i = 0; i < size * size * 4; i += 4) {
        const val = 125 + Math.floor(Math.random() * 40);
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(5, 5);
      return texture;
    }

    // Procedural Carbon Fiber Twill Weave Texture
    generateCarbonFiberTexture() {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#141416';
      ctx.fillRect(0, 0, size, size);

      const step = 16;
      for (let x = 0; x < size; x += step) {
        for (let y = 0; y < size; y += step) {
          const isAlt = ((x / step) + (y / step)) % 2 === 0;
          ctx.fillStyle = isAlt ? '#22252a' : '#0e0f12';
          ctx.fillRect(x, y, step, step);

          // Diagonal weave fibers
          ctx.strokeStyle = isAlt ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.35)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + step, y + step);
          ctx.stroke();
        }
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(4, 4);
      return texture;
    }

    // Procedural Diamond Tread Rubber Grip Texture
    generateRubberGripTexture() {
      const size = 128;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#18191c';
      ctx.fillRect(0, 0, size, size);

      // Diamond micro-pyramid grid
      const gridSize = 16;
      for (let x = 0; x < size; x += gridSize) {
        for (let y = 0; y < size; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x + gridSize / 2, y);
          ctx.lineTo(x + gridSize, y + gridSize / 2);
          ctx.lineTo(x + gridSize / 2, y + gridSize);
          ctx.lineTo(x, y + gridSize / 2);
          ctx.closePath();
          ctx.fillStyle = '#282b30';
          ctx.fill();
          ctx.strokeStyle = '#0e0f11';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(6, 6);
      return texture;
    }

    // Procedural Brushed Aluminum Texture
    generateBrushedMetalTexture() {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, size, size);

      for (let i = 0; i < 400; i++) {
        const y = Math.random() * size;
        const h = Math.random() * 2 + 0.5;
        const alpha = Math.random() * 0.15 + 0.05;
        ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(30,30,30,${alpha})`;
        ctx.fillRect(0, y, size, h);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(2, 2);
      return texture;
    }

    initScene() {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(this.currentBgColor);

      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || 560;

      this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
      this.camera.position.set(0, 18, 22);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.25;
      this.container.appendChild(this.renderer.domElement);

      if (typeof THREE.OrbitControls !== 'undefined') {
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.06;
        this.controls.maxPolarAngle = Math.PI / 2.05;
        this.controls.minDistance = 10;
        this.controls.maxDistance = 55;
        this.controls.target.set(0, 2.5, 0);
      }

      // Studio Lighting setup
      this.ambientLight = new THREE.AmbientLight(0xffffff, 0.90);
      this.scene.add(this.ambientLight);

      this.keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
      this.keyLight.position.set(14, 25, 18);
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.width = 2048;
      this.keyLight.shadow.mapSize.height = 2048;
      this.keyLight.shadow.bias = -0.0004;
      this.scene.add(this.keyLight);

      const rimLight1 = new THREE.DirectionalLight(0xef4444, 0.65);
      rimLight1.position.set(-20, 10, -15);
      this.scene.add(rimLight1);

      const rimLight2 = new THREE.DirectionalLight(0x38bdf8, 0.65);
      rimLight2.position.set(20, 10, -15);
      this.scene.add(rimLight2);

      // Contact Shadow Floor
      const shadowPlaneGeo = new THREE.PlaneGeometry(100, 100);
      const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.42 });
      this.shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
      this.shadowPlane.rotation.x = -Math.PI / 2;
      this.shadowPlane.position.y = -0.05;
      this.shadowPlane.receiveShadow = true;
      this.scene.add(this.shadowPlane);

      // Mouse Master Group
      this.mouseGroup = new THREE.Group();
      this.mouseGroup.position.set(0, 0, 0);
      this.scene.add(this.mouseGroup);

      window.addEventListener('resize', () => this.handleResize());
    }

    // Dynamic 3D Scene Background Controller
    setSceneBackground(colorHex) {
      this.currentBgColor = colorHex;
      if (!this.scene) return;

      if (!colorHex || colorHex === 'transparent') {
        this.scene.background = null;
        if (this.shadowPlane) this.shadowPlane.material.opacity = 0.35;
        if (this.ambientLight) this.ambientLight.intensity = 0.90;
      } else {
        const col = new THREE.Color(colorHex);
        this.scene.background = col;

        // Auto-adapt shadow & ambient light according to background luminance
        const lum = 0.299 * col.r + 0.587 * col.g + 0.114 * col.b;
        if (lum > 0.6) {
          if (this.shadowPlane) this.shadowPlane.material.opacity = 0.22;
          if (this.ambientLight) this.ambientLight.intensity = 1.05;
        } else {
          if (this.shadowPlane) this.shadowPlane.material.opacity = 0.45;
          if (this.ambientLight) this.ambientLight.intensity = 0.88;
        }
      }
    }

    handleResize() {
      if (!this.container || !this.camera || !this.renderer) return;
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    }

    // Build Photorealistic 3D Mouse Model
    loadModel(modelKey) {
      this.currentModelKey = modelKey;

      // Clear existing mouse meshes
      while (this.mouseGroup.children.length > 0) {
        const obj = this.mouseGroup.children[0];
        this.mouseGroup.remove(obj);
      }
      this.rgbPointLights = [];
      this.rgbMaterials = [];

      const matConfig = SHELL_MATERIALS[this.currentMatKey] || SHELL_MATERIALS['matte-pbt'];

      // --- 1. Base Materials ---
      const shellMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color(matConfig.color),
        roughness: matConfig.roughness,
        metalness: matConfig.metalness,
        bumpMap: matConfig.hasPbtNoise ? this.pbtTexture : (matConfig.hasCarbonPattern ? this.carbonTexture : null),
        bumpScale: matConfig.hasPbtNoise ? 0.015 : 0.035
      });

      const rubberGripMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#14161a'),
        roughness: 0.65,
        metalness: 0.08,
        bumpMap: this.rubberTexture,
        bumpScale: 0.04
      });

      const chassisBaseMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0c0d10'),
        roughness: 0.60,
        metalness: 0.20
      });

      const ptfeSkateMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#f1f5f9'), // Pure white 100% Virgin PTFE
        roughness: 0.12,
        metalness: 0.05
      });

      const aluminumMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#cbd5e1'),
        roughness: 0.28,
        metalness: 0.85,
        bumpMap: this.brushedTexture,
        bumpScale: 0.018
      });

      const rgbDiffuserMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#ffffff'),
        emissive: new THREE.Color(this.rgbSolidColor),
        emissiveIntensity: 1.2,
        roughness: 0.2,
        metalness: 0.1
      });
      this.rgbMaterials.push(rgbDiffuserMaterial);

      // --- 2. Geometry: Ergonomic Palm Shell & Body ---
      const isVertical = modelKey === 'vertical';

      // Sculpted Palm Rest
      const palmGeo = new THREE.SphereGeometry(4.2, 32, 24);
      palmGeo.scale(1.0, 0.72, 1.45);
      if (isVertical) {
        palmGeo.rotateZ(Math.PI / 5.5); // 57-degree tilt
      }
      this.palmMesh = new THREE.Mesh(palmGeo, shellMaterial);
      this.palmMesh.position.set(0, 2.7, 0.5);
      this.palmMesh.castShadow = true;
      this.palmMesh.receiveShadow = true;
      this.mouseGroup.add(this.palmMesh);

      // Main Chassis Underbody
      const chassisGeo = new THREE.CylinderGeometry(3.6, 3.8, 1.2, 32);
      chassisGeo.scale(0.95, 1.0, 1.6);
      this.baseChassis = new THREE.Mesh(chassisGeo, chassisBaseMaterial);
      this.baseChassis.position.set(0, 0.6, 0.3);
      this.baseChassis.castShadow = true;
      this.baseChassis.receiveShadow = true;
      this.mouseGroup.add(this.baseChassis);

      // --- 3. Split Left & Right Click Paddles (With real depression pivot) ---
      const paddleWidth = 1.65;
      const paddleLength = 3.6;
      const paddleThick = 0.32;

      // Left Click Paddle
      const leftPaddleGroup = new THREE.Group();
      leftPaddleGroup.position.set(-1.0, 3.4, 0.2); // Pivot point at back of button
      const leftPaddleMesh = new THREE.Mesh(
        new THREE.BoxGeometry(paddleWidth, paddleThick, paddleLength),
        shellMaterial
      );
      leftPaddleMesh.position.set(0, -0.05, -paddleLength / 2);
      leftPaddleMesh.rotation.x = 0.12;
      leftPaddleMesh.castShadow = true;
      leftPaddleGroup.add(leftPaddleMesh);
      this.leftPaddle = leftPaddleGroup;
      this.mouseGroup.add(leftPaddleGroup);

      // Right Click Paddle
      const rightPaddleGroup = new THREE.Group();
      rightPaddleGroup.position.set(1.0, 3.4, 0.2); // Pivot point at back of button
      const rightPaddleMesh = new THREE.Mesh(
        new THREE.BoxGeometry(paddleWidth, paddleThick, paddleLength),
        shellMaterial
      );
      rightPaddleMesh.position.set(0, -0.05, -paddleLength / 2);
      rightPaddleMesh.rotation.x = 0.12;
      rightPaddleMesh.castShadow = true;
      rightPaddleGroup.add(rightPaddleMesh);
      this.rightPaddle = rightPaddleGroup;
      this.mouseGroup.add(rightPaddleGroup);

      // Center separator groove
      const grooveMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.5, 3.8),
        new THREE.MeshBasicMaterial({ color: 0x050507 })
      );
      grooveMesh.position.set(0, 3.1, -1.6);
      this.mouseGroup.add(grooveMesh);

      // --- 4. Tactile Rubber Scroll Wheel with Illuminated RGB Core ---
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(0, 3.3, -1.8);

      // Rubber knurled outer tire
      const tireGeo = new THREE.TorusGeometry(0.85, 0.28, 18, 36);
      const tireMesh = new THREE.Mesh(tireGeo, rubberGripMaterial);
      tireMesh.rotation.y = Math.PI / 2;
      tireMesh.castShadow = true;
      wheelGroup.add(tireMesh);

      // Translucent RGB central ring
      const wheelCoreGeo = new THREE.CylinderGeometry(0.82, 0.82, 0.38, 24);
      wheelCoreGeo.rotateZ(Math.PI / 2);
      const wheelCoreMesh = new THREE.Mesh(wheelCoreGeo, rgbDiffuserMaterial);
      wheelGroup.add(wheelCoreMesh);

      this.scrollWheelMesh = wheelGroup;
      this.mouseGroup.add(wheelGroup);

      // Scroll wheel axle point light
      const wheelLight = new THREE.PointLight(0xef4444, 1.2, 5);
      wheelLight.position.set(0, 3.4, -1.8);
      this.scene.add(wheelLight);
      this.rgbPointLights.push(wheelLight);

      // DPI Button right behind scroll wheel
      const dpiBtnGeo = new THREE.BoxGeometry(0.5, 0.2, 0.7);
      const dpiBtnMesh = new THREE.Mesh(dpiBtnGeo, aluminumMaterial);
      dpiBtnMesh.position.set(0, 3.3, -0.6);
      this.mouseGroup.add(dpiBtnMesh);

      // --- 5. Side Thumb Grip Panels & Navigation Buttons (Mouse 4 & Mouse 5) ---
      // Left Textured Thumb Grip
      const leftGripGeo = new THREE.BoxGeometry(0.25, 1.8, 3.8);
      const leftGrip = new THREE.Mesh(leftGripGeo, rubberGripMaterial);
      leftGrip.position.set(-3.2, 1.6, 0.2);
      leftGrip.rotation.y = -0.06;
      this.mouseGroup.add(leftGrip);

      // Right Finger Support Grip
      const rightGrip = new THREE.Mesh(leftGripGeo, rubberGripMaterial);
      rightGrip.position.set(3.2, 1.6, 0.2);
      rightGrip.rotation.y = 0.06;
      this.mouseGroup.add(rightGrip);

      // Thumb Button 1 (Mouse 4 - Forward)
      const thumbBtn1Geo = new THREE.BoxGeometry(0.28, 0.45, 0.85);
      this.sideThumbButton1 = new THREE.Mesh(thumbBtn1Geo, aluminumMaterial);
      this.sideThumbButton1.position.set(-3.25, 2.3, -0.4);
      this.mouseGroup.add(this.sideThumbButton1);

      // Thumb Button 2 (Mouse 5 - Back)
      const thumbBtn2Geo = new THREE.BoxGeometry(0.28, 0.45, 0.85);
      this.sideThumbButton2 = new THREE.Mesh(thumbBtn2Geo, aluminumMaterial);
      this.sideThumbButton2.position.set(-3.25, 2.3, 0.6);
      this.mouseGroup.add(this.sideThumbButton2);

      // --- 6. Bottom Optical Skate Chassis & Sensor Eye ---
      // Virgin-grade PTFE Front Skate (Curved glide pad)
      const frontSkateGeo = new THREE.BoxGeometry(4.2, 0.08, 0.9);
      const frontSkate = new THREE.Mesh(frontSkateGeo, ptfeSkateMaterial);
      frontSkate.position.set(0, 0.04, -3.8);
      this.mouseGroup.add(frontSkate);

      // PTFE Rear Crescent Skate
      const rearSkateGeo = new THREE.BoxGeometry(4.6, 0.08, 1.2);
      const rearSkate = new THREE.Mesh(rearSkateGeo, ptfeSkateMaterial);
      rearSkate.position.set(0, 0.04, 3.6);
      this.mouseGroup.add(rearSkate);

      // PTFE Sensor Ring Skate
      const sensorRingGeo = new THREE.RingGeometry(0.55, 0.95, 24);
      sensorRingGeo.rotateX(-Math.PI / 2);
      const sensorRing = new THREE.Mesh(sensorRingGeo, ptfeSkateMaterial);
      sensorRing.position.set(0, 0.04, 0.1);
      this.mouseGroup.add(sensorRing);

      // Glowing Optical Sensor Lens Aperture
      const sensorEyeGeo = new THREE.CircleGeometry(0.42, 24);
      sensorEyeGeo.rotateX(-Math.PI / 2);
      const sensorEyeMat = new THREE.MeshBasicMaterial({ color: 0xff0044 });
      const sensorEye = new THREE.Mesh(sensorEyeGeo, sensorEyeMat);
      sensorEye.position.set(0, 0.03, 0.1);
      this.mouseGroup.add(sensorEye);

      // Sensor light casting onto shadow floor
      const sensorLight = new THREE.PointLight(0xff0033, 0.9, 3);
      sensorLight.position.set(0, 0.2, 0.1);
      this.scene.add(sensorLight);

      // --- 7. Underglow Halo Diffuser Strip & SRT Crest Logo ---
      const haloGeo = new THREE.RingGeometry(3.6, 3.9, 36);
      haloGeo.scale(0.92, 1.55, 1.0);
      haloGeo.rotateX(-Math.PI / 2);
      const haloMesh = new THREE.Mesh(haloGeo, rgbDiffuserMaterial);
      haloMesh.position.set(0, 0.12, 0.2);
      this.mouseGroup.add(haloMesh);

      // Palm SRT Crest Emblem
      const logoGeo = new THREE.PlaneGeometry(1.2, 1.2);
      logoGeo.rotateX(-Math.PI / 3.2);
      const logoCanvas = document.createElement('canvas');
      logoCanvas.width = 128;
      logoCanvas.height = 128;
      const lCtx = logoCanvas.getContext('2d');
      lCtx.fillStyle = '#000000';
      lCtx.fillRect(0, 0, 128, 128);
      lCtx.fillStyle = '#ffffff';
      lCtx.font = 'bold 48px "JetBrains Mono", sans-serif';
      lCtx.textAlign = 'center';
      lCtx.textBaseline = 'middle';
      lCtx.fillText('SRT', 64, 64);
      lCtx.strokeStyle = '#ffffff';
      lCtx.lineWidth = 6;
      lCtx.strokeRect(12, 12, 104, 104);

      const logoTex = new THREE.CanvasTexture(logoCanvas);
      const logoMat = new THREE.MeshStandardMaterial({
        map: logoTex,
        emissiveMap: logoTex,
        emissive: new THREE.Color(this.rgbSolidColor),
        emissiveIntensity: 1.5,
        transparent: true,
        roughness: 0.3
      });
      this.rgbMaterials.push(logoMat);
      const logoMesh = new THREE.Mesh(logoGeo, logoMat);
      logoMesh.position.set(0, 4.3, 1.8);
      this.mouseGroup.add(logoMesh);

      if (this.onModelChanged) {
        this.onModelChanged(MOUSE_MODELS[modelKey]);
      }
    }

    // Set Chassis Material Finish
    setMaterial(matKey) {
      this.currentMatKey = matKey;
      this.loadModel(this.currentModelKey);
    }

    // Switch Sound Selection
    setSwitchType(switchKey) {
      this.soundEngine.currentSwitch = switchKey;
      this.soundEngine.playClick('left', false);
    }

    // RGB Lighting Mode
    setRgbMode(mode) {
      this.rgbMode = mode;
    }

    // Set Sensor DPI Preset
    setDpi(dpiValue) {
      this.currentDpi = dpiValue;
      if (this.onTelemetryUpdate) {
        this.onTelemetryUpdate(this.stats, this.currentDpi, this.currentPollingRate);
      }
    }

    // Set Sensor Polling Rate (Hz)
    setPollingRate(hzValue) {
      this.currentPollingRate = hzValue;
      if (this.onTelemetryUpdate) {
        this.onTelemetryUpdate(this.stats, this.currentDpi, this.currentPollingRate);
      }
    }

    // Set Surface Tracking Mode
    setTrackingSurface(surfaceKey) {
      this.activeSurface = surfaceKey;
    }

    // Camera Angle Presets
    setCameraView(viewKey) {
      if (!this.controls || !this.camera) return;

      const duration = 800;
      const startPos = this.camera.position.clone();
      let targetPos = new THREE.Vector3(0, 18, 22);
      let targetLook = new THREE.Vector3(0, 2.5, 0);

      switch (viewKey) {
        case 'perspective':
          targetPos = new THREE.Vector3(14, 16, 20);
          break;
        case 'top':
          targetPos = new THREE.Vector3(0, 32, 0.01);
          break;
        case 'side':
          targetPos = new THREE.Vector3(-24, 6, 0);
          break;
        case 'front':
          targetPos = new THREE.Vector3(0, 9, -24);
          break;
        case 'bottom':
          targetPos = new THREE.Vector3(0, -22, 12);
          targetLook = new THREE.Vector3(0, 0, 0);
          break;
      }

      const startTime = performance.now();
      const animateCamera = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 0.5 - Math.cos(progress * Math.PI) / 2;

        this.camera.position.lerpVectors(startPos, targetPos, ease);
        this.controls.target.lerp(targetLook, ease);
        this.controls.update();

        if (progress < 1) {
          requestAnimationFrame(animateCamera);
        }
      };
      requestAnimationFrame(animateCamera);
    }

    // Trigger Visual & Acoustic Button Press (from DOM or internal click)
    triggerButtonPress(buttonName, isDown = true) {
      const now = performance.now();

      if (isDown) {
        this.buttonStates[buttonName] = true;
        this.stats.totalClicks++;
        this.stats.clickTimestamps.push(now);
        this.stats.lastButton = buttonName.toUpperCase();

        // Calculate CPS (clicks in last 1000ms)
        this.stats.clickTimestamps = this.stats.clickTimestamps.filter(t => now - t <= 1000);
        this.stats.cps = this.stats.clickTimestamps.length;

        // Play authentic microswitch acoustic
        this.soundEngine.playClick(buttonName, false);

        // Animate 3D button depression
        if (buttonName === 'left' && this.leftPaddle) {
          this.leftPaddle.rotation.x = -0.06;
          this.stats.leftClicks++;
        } else if (buttonName === 'right' && this.rightPaddle) {
          this.rightPaddle.rotation.x = -0.06;
          this.stats.rightClicks++;
        } else if (buttonName === 'middle' && this.scrollWheelMesh) {
          this.scrollWheelMesh.position.y = 3.05;
          this.stats.wheelClicks++;
        } else if (buttonName === 'thumb1' && this.sideThumbButton1) {
          this.sideThumbButton1.position.x = -3.12;
          this.stats.thumb1Clicks++;
        } else if (buttonName === 'thumb2' && this.sideThumbButton2) {
          this.sideThumbButton2.position.x = -3.12;
          this.stats.thumb2Clicks++;
        }
      } else {
        this.buttonStates[buttonName] = false;
        this.soundEngine.playClick(buttonName, true);

        // Reset 3D button position
        if (buttonName === 'left' && this.leftPaddle) {
          this.leftPaddle.rotation.x = 0;
        } else if (buttonName === 'right' && this.rightPaddle) {
          this.rightPaddle.rotation.x = 0;
        } else if (buttonName === 'middle' && this.scrollWheelMesh) {
          this.scrollWheelMesh.position.y = 3.3;
        } else if (buttonName === 'thumb1' && this.sideThumbButton1) {
          this.sideThumbButton1.position.x = -3.25;
        } else if (buttonName === 'thumb2' && this.sideThumbButton2) {
          this.sideThumbButton2.position.x = -3.25;
        }
      }

      if (this.onTelemetryUpdate) {
        this.onTelemetryUpdate(this.stats, this.currentDpi, this.currentPollingRate);
      }
    }

    // Scroll Wheel Rotation Simulation
    triggerScrollWheel(deltaY) {
      if (this.scrollWheelMesh) {
        const dir = deltaY > 0 ? 1 : -1;
        this.scrollWheelMesh.rotation.x += dir * 0.45;
        this.stats.wheelScrollSteps++;
        this.soundEngine.playWheelTick(dir);

        if (this.onTelemetryUpdate) {
          this.onTelemetryUpdate(this.stats, this.currentDpi, this.currentPollingRate);
        }
      }
    }

    setupEventListeners() {
      // Global right-click prevention on 3D canvas so users can test Right-Click freely
      if (this.container) {
        this.container.addEventListener('contextmenu', (e) => {
          e.preventDefault();
        });

        this.container.addEventListener('mousedown', (e) => {
          this.soundEngine.init();
          if (e.button === 0) this.triggerButtonPress('left', true);
          else if (e.button === 2) this.triggerButtonPress('right', true);
          else if (e.button === 1) this.triggerButtonPress('middle', true);
        });

        this.container.addEventListener('mouseup', (e) => {
          if (e.button === 0) this.triggerButtonPress('left', false);
          else if (e.button === 2) this.triggerButtonPress('right', false);
          else if (e.button === 1) this.triggerButtonPress('middle', false);
        });

        this.container.addEventListener('wheel', (e) => {
          this.triggerScrollWheel(e.deltaY);
        }, { passive: true });
      }
    }

    animate() {
      requestAnimationFrame(this.animate);

      const delta = this.clock.getDelta();
      const elapsed = this.clock.getElapsedTime();

      if (this.controls) this.controls.update();

      // RGB Lighting Animation Loop
      let currentColor = new THREE.Color(this.rgbSolidColor);

      if (this.rgbMode === 'wave') {
        const hue = (elapsed * 0.28 * this.rgbSpeed) % 1;
        currentColor.setHSL(hue, 1.0, 0.5);
      } else if (this.rgbMode === 'breathing') {
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.8 * this.rgbSpeed);
        currentColor.set(this.rgbSolidColor).multiplyScalar(pulse);
      } else if (this.rgbMode === 'reactive') {
        const isAnyPressed = Object.values(this.buttonStates).some(s => s);
        const targetIntensity = isAnyPressed ? 1.5 : 0.2;
        currentColor.set(this.rgbSolidColor).multiplyScalar(targetIntensity);
      } else if (this.rgbMode === 'off') {
        currentColor.set('#050505');
      }

      // Update RGB materials & light sources
      this.rgbMaterials.forEach(mat => {
        if (this.rgbMode === 'off') {
          mat.emissiveIntensity = 0.05;
        } else {
          mat.emissive.copy(currentColor);
          mat.emissiveIntensity = 1.35 * this.rgbBrightness;
        }
      });

      this.rgbPointLights.forEach(light => {
        if (this.rgbMode === 'off') {
          light.intensity = 0;
        } else {
          light.color.copy(currentColor);
          light.intensity = 1.2 * this.rgbBrightness;
        }
      });

      // Subtle breathing float when idle
      if (this.mouseGroup) {
        this.mouseGroup.position.y = Math.sin(elapsed * 1.5) * 0.08;
      }

      this.renderer.render(this.scene, this.camera);
    }
  }

  // Export globally
  window.Mouse3DCustomizer = Mouse3DCustomizer;
  window.MOUSE_MODELS = MOUSE_MODELS;
  window.SHELL_MATERIALS = SHELL_MATERIALS;

})(window);
