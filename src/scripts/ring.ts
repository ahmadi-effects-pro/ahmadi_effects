// The 3D ring of clips in the hero.
import {
  Group, Mesh, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, ShaderMaterial, DoubleSide, NoColorSpace,
  Texture, TextureLoader, Vector2, Vector3, VideoTexture, WebGLRenderer, LinearFilter, LinearMipmapLinearFilter, MathUtils,
} from 'three';
import { allowPreviews } from './env';

interface Clip { slug: string; preview: string; poster: string; posterSmall: string }
interface Card { clip: Clip; mesh: Mesh<PlaneGeometry, ShaderMaterial>; video?: HTMLVideoElement; still?: Texture; live: boolean; hover: number }

const H = 2.4;
const W = H * 9 / 16;
const GAP = 0.3;

const vertexShader = /* glsl */ `
  varying vec2 vUv; varying vec3 vView; varying vec3 vNormalV;
  void main() {
    vUv = uv;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vView = view.xyz;
    vNormalV = normalMatrix * normal;
    gl_Position = projectionMatrix * view;
  }`;

const fragmentShader = /* glsl */ `
  uniform sampler2D map; uniform float uReady; uniform float uInside; uniform float uHover; uniform float uNear; uniform float uFar;
  varying vec2 vUv; varying vec3 vView; varying vec3 vNormalV;
  float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main() {
    vec2 size = vec2(${W.toFixed(4)}, ${H.toFixed(4)});
    float d = box((vUv - 0.5) * size, size * 0.5, 0.085);
    float aa = fwidth(d);
    float alpha = 1.0 - smoothstep(-aa, aa, d);
    if (alpha < 0.02) discard;

    // From inside the ring we look at the back of each card, so mirror it to keep text readable.
    vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    uv = (uv - 0.5) * (1.0 - 0.04 * uHover) + 0.5;
    vec3 color = mix(vec3(0.075, 0.09, 0.095), texture2D(map, uv).rgb, uReady);

    // Light falls off with distance and with the angle of the card.
    float depth = smoothstep(uFar, uNear, -vView.z);
    vec3 n = normalize(vNormalV) * (gl_FrontFacing ? 1.0 : -1.0);
    float facing = clamp(dot(n, normalize(-vView)), 0.0, 1.0);
    float outside = mix(0.24, 1.0, depth) * mix(0.55, 1.0, facing) * (gl_FrontFacing ? 1.0 : 0.6);
    color *= mix(outside, 1.0, uInside);

    // A soft reflection on the edge that turns away from the camera.
    color += pow(1.0 - facing, 4.0) * 0.16 * depth * (1.0 - uInside);
    float edge = smoothstep(-0.028, -0.012, d);
    color = mix(color, vec3(0.843, 1.0, 0.0), edge * uHover);
    gl_FragColor = vec4(color, alpha);
  }`;

export function createRing(root: HTMLElement, progress: { value: number }, env: { reducedMotion: boolean; finePointer: boolean }) {
  const clips: Clip[] = JSON.parse(root.dataset.clips!);
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const small = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
  root.append(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 40);
  const tilt = new Group();
  const ring = new Group();
  tilt.add(ring);
  scene.add(tilt);

  const radius = Math.max(2.6, (clips.length * (W + GAP)) / (Math.PI * 2));
  const step = (Math.PI * 2) / clips.length;

  // One curved plane shared by all cards, bent to the radius of the ring.
  const geometry = new PlaneGeometry(W, H, 24, 1);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i) / radius;
    pos.setXYZ(i, Math.sin(a) * radius, pos.getY(i), (Math.cos(a) - 1) * radius);
  }
  geometry.computeVertexNormals();

  const loader = new TextureLoader();
  const blank = new Texture();
  const cards: Card[] = clips.map((clip, i) => {
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, side: DoubleSide,
      uniforms: { map: { value: blank }, uReady: { value: 0 }, uInside: { value: 0 }, uHover: { value: 0 }, uNear: { value: 5 }, uFar: { value: 11 } },
    });
    const mesh = new Mesh(geometry, material);
    const angle = i * step;
    mesh.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
    mesh.rotation.y = angle;
    ring.add(mesh);
    const card: Card = { clip, mesh, live: false, hover: 0 };
    mesh.userData.card = card;
    loader.load(small ? clip.posterSmall : clip.poster, (t) => {
      t.colorSpace = NoColorSpace;
      t.minFilter = LinearMipmapLinearFilter;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      card.still = t;
      if (!card.live) material.uniforms.map.value = t;
      dirty = true;
    });
    return card;
  });

  // ── Video: only the cards in front of the camera play ─────────────────────
  const maxLive = !allowPreviews ? 0 : small ? 1 : 3;
  const setLive = (card: Card, on: boolean) => {
    if (on === card.live) return;
    card.live = on;
    if (!on) { card.video?.pause(); return; }
    if (!card.video) {
      const video = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, src: card.clip.preview });
      card.video = video;
      const texture = new VideoTexture(video);
      texture.colorSpace = NoColorSpace;
      texture.minFilter = LinearFilter;
      video.addEventListener('playing', () => { card.mesh.material.uniforms.map.value = texture; }, { once: true });
    }
    card.video.play().catch(() => {});
  };
  const world = new Vector3();
  const chooseLive = () => {
    if (!maxLive) return;
    const ranked = cards.map((card) => {
      card.mesh.getWorldPosition(world);
      const distance = world.distanceTo(camera.position);
      world.project(camera);
      const visible = world.z < 1 && Math.abs(world.x) < 1.25;
      return { card, score: visible ? distance + Math.abs(world.x) * 2 : Infinity };
    }).sort((a, b) => a.score - b.score);
    ranked.forEach(({ card, score }, i) => setLive(card, i < maxLive && score < Infinity));
  };

  // ── Layout ────────────────────────────────────────────────────────────────
  let startZ = 9, startLift = 0.5, insideFov = 58, shift = 0, lift = 5.2;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = root;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const portrait = camera.aspect < 0.8;
    startZ = portrait ? 10.6 : MathUtils.clamp(13 / camera.aspect, 7.9, 11.5);
    shift = portrait ? 0 : (document.documentElement.dir === 'rtl' ? -1 : 1) * 0.75;
    lift = portrait ? 3.7 : 5.2;
    startLift = portrait ? 1.3 : 0.62;
    insideFov = portrait ? 66 : 56;
    dirty = true;
  };
  new ResizeObserver(resize).observe(root);

  // ── Input: drag to spin, click to play ────────────────────────────────────
  const pointer = new Vector2(9, 9);
  const parallax = new Vector2();
  const raycaster = new Raycaster();
  // The entrance turns the ring by 1.9 / 2.1, so start that much earlier (and a touch more,
  // for the slow drift) to settle with the opening clip in front.
  const front = -Number(root.dataset.opening ?? 0) * step;
  let spin = env.reducedMotion ? front : front - 1.9 / 2.1 - 0.35;
  let velocity = 0;
  let dragging = false, moved = 0, lastX = 0;
  let hovered: Card | null = null;

  const pick = () => {
    raycaster.setFromCamera(pointer, camera);
    return (raycaster.intersectObjects(ring.children, false)[0]?.object.userData.card as Card | undefined) ?? null;
  };
  const toPointer = (e: PointerEvent) => {
    const r = root.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  root.addEventListener('pointerdown', (e) => { dragging = true; moved = 0; lastX = e.clientX; velocity = 0; toPointer(e); });
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') toPointer(e);
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    // Seen from inside, the ring has to turn the other way to follow the hand.
    const direction = progress.value > 0.6 ? -1 : 1;
    velocity = (dx / innerWidth) * 3.4 * direction;
    spin += velocity;
    if (moved > 6 && e.pointerType === 'mouse' && !root.hasPointerCapture(e.pointerId)) root.setPointerCapture(e.pointerId);
    dirty = true;
  }, { passive: true });
  addEventListener('pointerup', () => { dragging = false; });
  addEventListener('pointercancel', () => { dragging = false; });
  root.addEventListener('click', () => {
    if (moved > 6) return;
    const card = pick();
    if (card) dispatchEvent(new CustomEvent('open-project', { detail: card.clip.slug }));
  });
  root.addEventListener('pointerleave', () => { hovered = null; root.classList.remove('is-over'); });

  // ── Loop ──────────────────────────────────────────────────────────────────
  let onScreen = true, playerOpen = false, dirty = true, frame = 0, previous = performance.now(), time = 0, t = 0;
  const from = new Vector3(), over = new Vector3(), look = new Vector3();
  const smooth = MathUtils.smoothstep;

  const draw = (now: number) => {
    const dt = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    time += dt;
    t = env.reducedMotion ? 0 : MathUtils.damp(t, progress.value, 9, dt);

    if (!dragging && !env.reducedMotion) {
      velocity = MathUtils.damp(velocity, 0, 2.6, dt);
      const drift = MathUtils.lerp(0.085, 0.045, t);
      const entrance = 1.9 * Math.exp(-time * 2.1);
      spin += velocity + (hovered ? drift * 0.25 : drift) * dt + entrance * dt;
    }
    ring.rotation.y = spin;

    // Camera path: in front, up and over the edge, then down to the centre.
    const e = smooth(t, 0, 0.86);
    from.set(0, startLift * 0.4, startZ);
    over.set(0, lift, startZ * 0.42);
    const a = (1 - e) * (1 - e), b = 2 * (1 - e) * e;
    camera.position.set(0, from.y * a + over.y * b, from.z * a + over.z * b + 0.001);
    parallax.x = MathUtils.damp(parallax.x, env.finePointer && Math.abs(pointer.x) <= 1 ? pointer.x : 0, 3, dt);
    parallax.y = MathUtils.damp(parallax.y, env.finePointer && Math.abs(pointer.y) <= 1 ? pointer.y : 0, 3, dt);
    camera.position.x += parallax.x * 0.55 * (1 - e);
    camera.position.y += parallax.y * 0.3 * (1 - e);
    const drop = smooth(t, 0.35, 0.86);
    look.set(parallax.x * 0.5 * e, -startLift * (1 - e), -radius * drop);
    camera.fov = MathUtils.lerp(35, insideFov, smooth(t, 0.4, 0.88));
    camera.lookAt(look);
    camera.updateProjectionMatrix();
    tilt.rotation.z = -0.1 * (1 - e);
    tilt.rotation.x = 0.07 * (1 - e);
    tilt.position.x = shift * (1 - e);

    const inside = smooth(t, 0.62, 0.88);
    cards.forEach((card, i) => {
      const u = card.mesh.material.uniforms;
      const arrive = env.reducedMotion ? 1 : 1 - Math.pow(1 - MathUtils.clamp((time - i * 0.045) / 1.1, 0, 1), 4);
      card.mesh.scale.setScalar(0.6 + 0.4 * arrive);
      card.mesh.position.y = (1 - arrive) * (i % 2 ? 2.2 : -2.2);
      if (card.still) u.uReady.value = MathUtils.damp(u.uReady.value, 1, 5, dt);
      card.hover = MathUtils.damp(card.hover, card === hovered ? 1 : 0, 9, dt);
      u.uHover.value = card.hover;
      u.uInside.value = inside;
      u.uNear.value = startZ - radius - 0.3;
      u.uFar.value = startZ + radius * 0.6;
    });

    if (frame % 12 === 0) chooseLive();
    if (env.finePointer && frame % 3 === 0 && !dragging && root.matches(':hover')) {
      hovered = pick();
      root.classList.toggle('is-over', !!hovered);
    }
    frame++;
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    // With reduced motion the ring only redraws when something changes.
    if (!env.reducedMotion || dirty || dragging || cards.some((c) => c.still && c.mesh.material.uniforms.uReady.value < 0.99)) {
      dirty = false;
      draw(now);
    } else if (env.finePointer && root.matches(':hover')) draw(now);
    previous = now;
  };
  const update = () => {
    const run = onScreen && !playerOpen && !document.hidden;
    previous = performance.now();
    renderer.setAnimationLoop(run ? loop : null);
    if (run) frame = 0; else cards.forEach((c) => setLive(c, false));
  };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update(); }).observe(root);
  addEventListener('player', (e) => { playerOpen = (e as CustomEvent<boolean>).detail; update(); });
  document.addEventListener('visibilitychange', update);
  renderer.domElement.addEventListener('webglcontextlost', () => {
    renderer.setAnimationLoop(null);
    root.classList.remove('is-ready');
    root.classList.add('is-static');
  });

  resize();
  update();
  root.classList.add('is-ready');
}
