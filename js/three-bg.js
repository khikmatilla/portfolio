/* =========================================================
   Realistik koinot foni (Three.js r128)
   - Yumshoq yumaloq yulduzlar (sprite tekstura)
   - Uzoqdagi quyosh nuri
   - Kometalar (uchuvchi yulduzlar)
   - Scroll: kosmosga uchish + aylanish
   ========================================================= */
(function () {
  "use strict";

  if (typeof THREE === "undefined") {
    console.warn("three-bg: THREE yuklanmadi");
    return;
  }
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;

  /* ================= Setup ================= */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    60, window.innerWidth / window.innerHeight, 0.1, 2000
  );
  camera.position.set(0, 0, 40);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas, alpha: true, antialias: !isMobile
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  /* ================= Yorug'lik ================= */
  scene.add(new THREE.AmbientLight(0x0a0e1a, 1.0));
  const SUN_POS = new THREE.Vector3(60, 30, 40);
  const sunLight = new THREE.PointLight(0xfff4e0, 2.2, 0, 1.2);
  sunLight.position.copy(SUN_POS);
  scene.add(sunLight);

  /* ================= Canvas tekstura yordamchilari ================= */
  function newCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    return c;
  }

  // Yumshoq yumaloq yulduz sprite
  function starSprite() {
    const c = newCanvas(64, 64);
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0.0, "rgba(255,255,255,1)");
    g.addColorStop(0.2, "rgba(255,255,255,0.9)");
    g.addColorStop(0.5, "rgba(255,255,255,0.25)");
    g.addColorStop(1.0, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }
  const STAR_TEX = starSprite();

  /* ================= Yulduzlar ================= */
  function makeStarLayer(count, spread, size, opacity) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const tints = [
      [1, 1, 1], [0.74, 0.82, 1], [1, 0.92, 0.78], [0.7, 1, 0.92]
    ];
    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random() - 0.5) * spread;
      pos[i*3+1] = (Math.random() - 0.5) * spread;
      pos[i*3+2] = (Math.random() - 0.5) * spread;
      const tnt = tints[Math.random() < 0.75 ? 0 : (Math.random()*tints.length|0)];
      const b = 0.6 + Math.random() * 0.4;
      col[i*3] = tnt[0]*b; col[i*3+1] = tnt[1]*b; col[i*3+2] = tnt[2]*b;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: size, map: STAR_TEX, vertexColors: true,
      transparent: true, opacity: opacity, depthWrite: false,
      sizeAttenuation: true, blending: THREE.AdditiveBlending, alphaTest: 0.01
    });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    return pts;
  }
  const starsFar  = makeStarLayer(isMobile ? 2500 : 6000, 900, 1.6, 0.9);
  const starsNear = makeStarLayer(isMobile ? 700 : 1600, 400, 3.2, 1.0);

  /* ================= Quyosh (uzoq yorug' yulduz) ================= */
  (function addSun() {
    const c = newCanvas(128, 128), ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,244,214,0.95)");
    g.addColorStop(0.6, "rgba(255,200,120,0.35)");
    g.addColorStop(1, "rgba(255,180,80,0)");
    ctx.fillStyle = g; ctx.fillRect(0,0,128,128);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c), transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    spr.scale.setScalar(34);
    spr.position.copy(SUN_POS).multiplyScalar(1.6);
    scene.add(spr);
  })();

  /* ================= Kometalar ================= */
  const METEOR_COUNT = isMobile ? 2 : 3;
  const meteors = [];
  function makeMeteor() {
    const group = new THREE.Group();
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    group.add(head);
    const tailC = newCanvas(64, 8), tctx = tailC.getContext("2d");
    const tg = tctx.createLinearGradient(0, 0, 64, 0);
    tg.addColorStop(0, "rgba(255,255,255,0)");
    tg.addColorStop(1, "rgba(180,220,255,0.9)");
    tctx.fillStyle = tg; tctx.fillRect(0, 0, 64, 8);
    const tail = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 0.35),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(tailC), transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      })
    );
    tail.position.x = -3;
    group.add(tail);
    group.visible = false;
    scene.add(group);
    return { obj: group, vel: new THREE.Vector3(), life: 0, maxLife: 0, wait: Math.random() * 5 };
  }
  function spawnMeteor(m) {
    m.obj.position.set((Math.random()-0.5)*100, 35 + Math.random()*25, -10 - Math.random()*50);
    m.vel.set(-16 - Math.random()*10, -20 - Math.random()*10, Math.random()*6);
    const ang = Math.atan2(m.vel.y, m.vel.x);
    m.obj.rotation.z = ang;
    m.life = 0; m.maxLife = 1.6 + Math.random()*1.2; m.obj.visible = true;
  }
  for (let i = 0; i < METEOR_COUNT; i++) meteors.push(makeMeteor());

  /* ================= Scroll ================= */
  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let scrollVel = 0, scrollProgress = 0;
  window.addEventListener("scroll", () => {
    const y = window.scrollY || window.pageYOffset || 0;
    scrollVel += (y - lastScrollY);
    lastScrollY = y;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = docH > 0 ? y / docH : 0;
  }, { passive: true });

  let mouseX = 0, mouseY = 0;
  if (!isMobile) {
    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5);
      mouseY = (e.clientY / window.innerHeight - 0.5);
    }, { passive: true });
  }

  /* ================= Animatsiya ================= */
  const clock = new THREE.Clock();
  const baseZ = 40;
  function render() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsedTime();
    scrollVel *= 0.90;
    const spin = scrollVel * 0.0004;

    starsFar.rotation.y  += 0.004 * dt + spin * 0.3;
    starsNear.rotation.y += 0.008 * dt + spin * 0.6;
    starsNear.material.opacity = 0.85 + Math.sin(t * 1.8) * 0.15;

    const targetZ = baseZ - scrollProgress * 34;
    camera.position.z += (targetZ - camera.position.z) * 0.05;

    const boost = 1 + Math.min(Math.abs(scrollVel) * 0.03, 5);
    meteors.forEach((m) => {
      if (!m.obj.visible) { m.wait -= dt; if (m.wait <= 0) spawnMeteor(m); return; }
      m.life += dt;
      m.obj.position.addScaledVector(m.vel, dt * boost);
      if (m.life >= m.maxLife || m.obj.position.y < -50) {
        m.obj.visible = false; m.wait = 3 + Math.random() * 6;
      }
    });

    camera.position.x += (mouseX * 5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 5 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, camera.position.z - 40);
    renderer.render(scene, camera);
  }
  function animate() { requestAnimationFrame(animate); render(); }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  if (reduceMotion) renderer.render(scene, camera);
  else { animate(); document.addEventListener("visibilitychange", () => clock.getDelta()); }
})();
