(() => {
  const box = document.getElementById('room3d');
  if (!box || !window.THREE) return;
  let r;
  try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  box.querySelector('img').remove();
  box.classList.add('is-live');
  box.prepend(r.domElement);

  const scene = new THREE.Scene(), room = new THREE.Group();
  const cam = new THREE.PerspectiveCamera(32, 1.4, .1, 100);
  cam.position.set(10, 8.2, 10); cam.lookAt(0, .9, 0);
  scene.add(room, new THREE.HemisphereLight(0xffffff, 0x8a7f72, .75));
  const sun = new THREE.DirectionalLight(0xfff1dc, .65);
  sun.position.set(4, 9, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  scene.add(sun);

  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: .85 });
  function add(geo, m, x, y, z) {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z); o.castShadow = o.receiveShadow = true;
    room.add(o); return o;
  }
  const cube = (w, h, d, c, x, y, z) => add(new THREE.BoxGeometry(w, h, d), mat(c), x, y, z);
  const cyl = (a, b, h, c, x, y, z) => add(new THREE.CylinderGeometry(a, b, h, 32), mat(c), x, y, z);

  const floor = cube(6, .2, 6, 0xc99b6d, 0, -.1, 0);
  cube(6.2, 3, .2, 0xe9e4da, -.1, 1.5, -3.1);          // back wall
  cube(.2, 3, 6, 0xdcd6cb, -3.1, 1.5, 0);              // side wall
  cube(1.8, 1.2, .06, 0xffffff, .9, 1.9, -2.98);       // window
  cube(1.6, 1, .08, 0x9cc7e8, .9, 1.9, -2.97);
  cube(.06, 1, .1, 0xffffff, .9, 1.9, -2.96);
  cube(3, .03, 2.4, 0xe8e1d3, .3, .02, .5);            // rug
  // bed
  cube(2, .35, 2.8, 0x8a5a3b, -1.9, .2, -1.5);
  cube(1.9, .3, 2.7, 0xf4f1ea, -1.9, .52, -1.5);
  cube(1.95, .1, 1.7, 0x3457d5, -1.9, .72, -1);
  cube(1.3, .2, .5, 0xffffff, -1.9, .75, -2.5);
  cube(2, 1.1, .15, 0x8a5a3b, -1.9, .55, -2.92);
  // sofa
  cube(1, .45, 2.2, 0x2f6f6a, 2.1, .3, .6);
  cube(.3, .9, 2.2, 0x285f5b, 2.6, .55, .6);
  [-.45, 1.65].forEach(z => cube(1.1, .65, .22, 0x285f5b, 2.1, .4, z));
  // table
  cyl(.6, .6, .1, 0x9b6a45, .3, .5, .6);
  cyl(.08, .25, .45, 0x2b2b2b, .3, .23, .6);
  // plant
  cyl(.3, .22, .5, 0xc7683f, -2.4, .25, 2.3);
  [[0, .95, 0, .42], [.2, .75, .1, .28], [-.15, 1.3, 0, .26]].forEach(([x, y, z, s]) =>
    add(new THREE.SphereGeometry(s, 20, 16), mat(0x3f7d4a), -2.4 + x, y, 2.3 + z));
  // lamp
  cyl(.25, .25, .05, 0x2b2b2b, 2.4, .03, -2.3);
  cyl(.03, .03, 1.8, 0x2b2b2b, 2.4, .9, -2.3);
  cyl(.22, .38, .4, 0xffd98a, 2.4, 1.9, -2.3);

  let angle = 0, down = null, touched = false, visible = true;
  const el = r.domElement;
  el.addEventListener('pointerdown', e => { down = e.clientX; touched = true; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (down === null) return;
    angle = Math.max(-.7, Math.min(.7, angle + (e.clientX - down) * .008));
    down = e.clientX;
  });
  ['pointerup', 'pointercancel'].forEach(n => el.addEventListener(n, () => down = null));

  document.querySelectorAll('[data-floor]').forEach(b => {
    b.style.background = b.dataset.floor;
    b.addEventListener('click', () => floor.material.color.set(b.dataset.floor));
  });

  new ResizeObserver(() => {
    const w = box.clientWidth, h = box.clientHeight;
    r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }).observe(box);
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(box);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  r.setAnimationLoop(t => {
    if (!visible) return;
    room.rotation.y = angle + (still || touched ? 0 : Math.sin(t / 2600) * .25);
    r.render(scene, cam);
  });
})();
