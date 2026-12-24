import {
  AmbientLight, BoxGeometry, CanvasTexture, CapsuleGeometry, CircleGeometry, Color, CylinderGeometry,
  DirectionalLight, DoubleSide, Group, InstancedMesh, LatheGeometry, Material, Mesh, MeshStandardMaterial,
  Object3D, PerspectiveCamera, PMREMGenerator, PCFShadowMap, Raycaster, RepeatWrapping, RingGeometry, Scene,
  SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, NeutralToneMapping, Texture, Vector2, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** What each place on the thali holds. Order matches the dish list passed to ThaliStage. */
export const THALI_SLOTS = ["butterMasala", "dal", "saag", "kadai", "mushroom", "rasgulla", "naan", "rice"] as const;
type SlotKind = (typeof THALI_SLOTS)[number];

export type ThaliScene = {
  focus: (slot: number) => void;
  setScroll: (progress: number) => void;
  setRunning: (running: boolean) => void;
  dispose: () => void;
};

const TAU = Math.PI * 2;
const RICE = THALI_SLOTS.indexOf("rice");
const RING_RADIUS = 2.14;
// Food takes less of the studio reflections than brass does, which keeps its colours rich.
const FOOD_LIGHT = 0.4;
// Six bowls, then a wider place for the naan.
const slotAngle = (i: number) => (i < 6 ? (i * 48 * Math.PI) / 180 : (300 * Math.PI) / 180);

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function paint(size: number, draw: (c: CanvasRenderingContext2D, size: number) => void, color = true) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!, size);
  const texture = new CanvasTexture(canvas);
  if (color) texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function blobs(c: CanvasRenderingContext2D, size: number, rnd: () => number, colors: string[], count: number, max: number, alpha: number) {
  for (let i = 0; i < count; i++) {
    c.globalAlpha = alpha * (0.4 + rnd() * 0.6);
    c.fillStyle = colors[Math.floor(rnd() * colors.length)];
    c.beginPath();
    c.ellipse(rnd() * size, rnd() * size, max * (0.25 + rnd()), max * (0.2 + rnd() * 0.7), rnd() * TAU, 0, TAU);
    c.fill();
  }
  c.globalAlpha = 1;
}

const HERBS = ["#3f7d23", "#2c6419", "#5b9a35"];

type Gravy = { base: string; tones: string[]; cream?: boolean; herbs?: number };

const gravyTexture = ({ base, tones, cream, herbs = 0 }: Gravy, seed: number) =>
  paint(256, (c, s) => {
    const rnd = seeded(seed);
    c.fillStyle = base;
    c.fillRect(0, 0, s, s);
    blobs(c, s, rnd, tones, 260, 11, 0.5);
    if (cream) {
      c.strokeStyle = "#fff1d8";
      c.lineCap = "round";
      c.beginPath();
      for (let a = 0.6; a < TAU * 2; a += 0.12) {
        const r = 9 + a * 6.4;
        c.lineTo(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r);
      }
      c.lineWidth = 7;
      c.stroke();
    }
    blobs(c, s, rnd, HERBS, herbs, 4.5, 1);
  });

const breadTexture = (seed: number) =>
  paint(512, (c, s) => {
    const rnd = seeded(seed);
    c.fillStyle = "#e3b266";
    c.fillRect(0, 0, s, s);
    blobs(c, s, rnd, ["#f3d294", "#cf9040", "#ebc27a"], 160, 42, 0.45);
    blobs(c, s, rnd, ["#9c5218", "#7d3c10"], 60, 20, 0.6);
    blobs(c, s, rnd, ["#48200a"], 30, 10, 0.75);
    blobs(c, s, rnd, HERBS, 80, 5.5, 1);
    blobs(c, s, rnd, ["#fff3cf"], 50, 5, 0.95);
  });

/** Small dents, like hand-beaten brass. */
const hammeredTexture = () => {
  const texture = paint(256, (c, s) => {
    const rnd = seeded(77);
    c.fillStyle = "#808080";
    c.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) {
      const x = rnd() * s, y = rnd() * s, r = 6 + rnd() * 9;
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(40,40,40,.55)");
      g.addColorStop(1, "rgba(128,128,128,0)");
      c.fillStyle = g;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }, false);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
};

const steamTexture = () =>
  paint(128, (c, s) => {
    const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(255,255,255,.75)");
    g.addColorStop(0.5, "rgba(255,255,255,.22)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, s, s);
  });

const lathe = (points: [number, number][], segments: number) =>
  new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), segments);

export function createThali(
  canvas: HTMLCanvasElement,
  { reduced, onSelect }: { reduced: boolean; onSelect: (slot: number) => void },
): ThaliScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 60);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTarget = pmrem.fromScene(room, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.62;
  room.dispose();
  pmrem.dispose();

  scene.add(new AmbientLight("#ffd9b0", 0.35));
  const sun = new DirectionalLight("#ffe2b8", 2.8);
  sun.position.set(-4.5, 7, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 18 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const tilt = new Group();
  const spin = new Group();
  tilt.add(spin);
  scene.add(tilt);

  const add = (parent: Object3D, mesh: Mesh, x = 0, y = 0, z = 0) => {
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const matte = (color: string, roughness = 0.6) => new MeshStandardMaterial({ color, roughness, envMapIntensity: FOOD_LIGHT });

  // ── Brass ──────────────────────────────────────────────────────────────
  const dents = hammeredTexture();
  dents.repeat.set(9, 3);
  const brass = new MeshStandardMaterial({
    color: "#c98f3c", metalness: 1, roughness: 0.34, bumpMap: dents, bumpScale: 1.6, side: DoubleSide,
  });
  const bowlBrass = new MeshStandardMaterial({ color: "#d9a24a", metalness: 1, roughness: 0.24, side: DoubleSide });

  add(spin, new Mesh(lathe([
    [0, 0], [1.4, 0], [2.72, 0], [2.86, 0.05], [2.97, 0.2], [3.06, 0.36], [3.16, 0.4], [3.22, 0.36],
    [3.18, 0.3], [3.08, 0.24], [2.98, 0.02], [2.86, -0.08], [0, -0.08],
  ], 96), brass));

  const bowlShape = lathe([
    [0, 0.03], [0.46, 0.03], [0.6, 0.12], [0.67, 0.34], [0.69, 0.5], [0.73, 0.53], [0.76, 0.5],
    [0.73, 0.32], [0.65, 0.08], [0.5, 0], [0, 0],
  ], 48);

  const surface = new CircleGeometry(0.675, 40);
  surface.rotateX(-Math.PI / 2);

  const gravies: Partial<Record<SlotKind, Gravy>> = {
    butterMasala: { base: "#c9480c", tones: ["#dc6614", "#a93406", "#e58524"], cream: true, herbs: 16 },
    dal: { base: "#54210f", tones: ["#6f3016", "#3a140a", "#8a4420"], cream: true, herbs: 12 },
    saag: { base: "#3c5a17", tones: ["#4f7422", "#2c440f", "#6a8c32"], herbs: 20 },
    kadai: { base: "#ae310c", tones: ["#c94a18", "#861f07", "#de7430"], herbs: 34 },
    mushroom: { base: "#bb540d", tones: ["#d0701a", "#98400a", "#dd8a30"], herbs: 30 },
    rasgulla: { base: "#efd9a0", tones: ["#f8ebc4", "#e6c983"] },
  };

  const paneer = new RoundedBoxGeometry(0.21, 0.15, 0.21, 2, 0.035);
  const butter = new RoundedBoxGeometry(0.24, 0.1, 0.2, 2, 0.03);
  const pepper = new BoxGeometry(0.2, 0.035, 0.12);
  const ball = new SphereGeometry(1, 24, 16);
  const paneerMat = matte("#ffe6bd", 0.55);
  const greenMat = matte("#4b9427", 0.35);
  const redMat = matte("#d5200f", 0.3);
  const peaMat = matte("#6da52c", 0.4);
  const mushroomMat = matte("#ecd0a2", 0.55);
  const milkMat = matte("#fffaf0", 0.42);
  const butterMat = matte("#ffd968", 0.3);

  const scatter = (count: number, radius: number, rnd: () => number, place: (x: number, z: number, i: number) => void) => {
    for (let i = 0; i < count; i++) {
      const a = i * 2.4 + rnd() * 0.5;
      const r = radius * Math.sqrt((i + 0.5) / count);
      place(Math.cos(a) * r, Math.sin(a) * r, i);
    }
  };

  function toppings(kind: SlotKind, bowl: Group) {
    const rnd = seeded(kind.length * 991 + 17);
    const y = 0.42;
    const piece = (geo: Mesh["geometry"], mat: Material, x: number, z: number, lift = 0) => {
      const m = add(bowl, new Mesh(geo, mat), x, y + lift, z);
      m.rotation.set((rnd() - 0.5) * 0.5, rnd() * TAU, (rnd() - 0.5) * 0.5);
      return m;
    };
    if (kind === "butterMasala") scatter(6, 0.5, rnd, (x, z) => piece(paneer, paneerMat, x, z, 0.02));
    if (kind === "dal") piece(butter, butterMat, 0.2, 0.16, 0.03);
    if (kind === "saag") {
      piece(butter, butterMat, 0, 0, 0.05);
      piece(butter, milkMat, 0.2, -0.17, 0.02);
    }
    if (kind === "kadai") {
      scatter(6, 0.48, rnd, (x, z) => piece(paneer, paneerMat, x, z, 0.02));
      scatter(9, 0.55, rnd, (x, z, i) => piece(pepper, i % 2 ? greenMat : redMat, z, x, 0.06));
    }
    if (kind === "mushroom") {
      scatter(6, 0.46, rnd, (x, z) => piece(ball, mushroomMat, x, z, 0.02).scale.set(0.13, 0.06, 0.1));
      scatter(15, 0.57, rnd, (x, z) => piece(ball, peaMat, z, x, 0.02).scale.setScalar(0.048));
    }
    if (kind === "rasgulla") {
      ([[-0.23, -0.17], [0.25, -0.14], [0.01, 0.25]] as const).forEach(([x, z]) =>
        piece(ball, milkMat, x, z, 0.04).scale.set(0.235, 0.21, 0.235));
    }
  }

  // ── Places on the plate ────────────────────────────────────────────────
  const hitArea = new CylinderGeometry(0.8, 0.8, 0.7, 12);
  const slots = THALI_SLOTS.map((kind, i) => {
    const slot = new Group();
    if (i !== RICE) slot.position.set(Math.cos(slotAngle(i)) * RING_RADIUS, 0.01, Math.sin(slotAngle(i)) * RING_RADIUS);
    slot.userData.baseY = slot.position.y;
    spin.add(slot);

    // Raycaster still hits invisible meshes, so taps don't need to land on a tiny pea.
    const hit = new Mesh(hitArea);
    hit.visible = false;
    hit.userData.slot = i;
    hit.position.y = 0.3;
    slot.add(hit);

    const gravy = gravies[kind];
    if (gravy) {
      add(slot, new Mesh(bowlShape, bowlBrass));
      const map = gravyTexture(gravy, i * 131 + 7);
      add(slot, new Mesh(surface, new MeshStandardMaterial({ map, roughness: 0.3, bumpMap: map, bumpScale: 1.2, envMapIntensity: FOOD_LIGHT })), 0, 0.41, 0);
      toppings(kind, slot);
    }
    if (kind === "naan") {
      slot.rotation.y = -slotAngle(i);
      [0, 1].forEach((layer) => {
        const geo = new RingGeometry(0.001, 1, 56, 14);
        const p = geo.attributes.position;
        for (let v = 0; v < p.count; v++) {
          const x = p.getX(v), z = p.getY(v), r = Math.hypot(x, z);
          const bumps = Math.sin(x * 9 + layer * 2) * Math.cos(z * 8) * 0.032 + Math.sin(x * 4 - z * 5) * 0.026;
          p.setXYZ(v, x * 0.86, 0.1 + bumps - Math.pow(r, 7) * 0.09, z * (1.08 + x * 0.22));
        }
        geo.computeVertexNormals();
        const map = breadTexture(41 + layer * 300);
        const bread = add(slot, new Mesh(geo, new MeshStandardMaterial({ map, roughness: 0.75, bumpMap: map, bumpScale: 2.5, side: DoubleSide, envMapIntensity: FOOD_LIGHT })),
          layer * -0.1, 0.22 + layer * 0.15, layer * 0.16 - 0.06);
        bread.rotation.set(0, layer * 0.45 - 0.2, layer ? 0.1 : 0.14);
      });
    }
    if (kind === "rice") {
      const rnd = seeded(2024);
      const mound = add(slot, new Mesh(ball, matte("#efe6d2", 0.9)));
      mound.scale.set(0.93, 0.44, 0.93);
      const count = 1100;
      const grains = new InstancedMesh(new CapsuleGeometry(0.02, 0.12, 2, 5), matte("#fffcf3", 0.55), count);
      grains.receiveShadow = true;
      const dummy = new Object3D();
      const tint = new Color();
      for (let g = 0; g < count; g++) {
        const a = rnd() * TAU, u = Math.sqrt(rnd());
        const r = u * 1.0;
        dummy.position.set(Math.cos(a) * r, 0.47 * Math.sqrt(Math.max(0, 1 - u * u * 0.96)) + rnd() * 0.02, Math.sin(a) * r);
        dummy.rotation.set(Math.PI / 2 + (rnd() - 0.5) * 0.9, 0, rnd() * TAU);
        dummy.updateMatrix();
        grains.setMatrixAt(g, dummy.matrix);
        grains.setColorAt(g, tint.set(rnd() > 0.93 ? "#f6b63f" : "#ffffff"));
      }
      slot.add(grains);
    }
    return slot;
  });

  // ── Steam ──────────────────────────────────────────────────────────────
  const steamMap = steamTexture();
  const steam = Array.from({ length: reduced ? 0 : 9 }, (_, i) => {
    const sprite = new Sprite(new SpriteMaterial({ map: steamMap, transparent: true, opacity: 0, depthWrite: false }));
    sprite.userData = { x: ((i * 1.7) % 4) - 2, phase: i / 9, sway: i * 1.3 };
    scene.add(sprite);
    return sprite;
  });

  // ── Motion ─────────────────────────────────────────────────────────────
  let selected = 0;
  let angle = reduced ? slotAngle(0) - Math.PI / 2 : slotAngle(0) - Math.PI / 2 - 4.2;
  let target = slotAngle(0) - Math.PI / 2;
  let rise = reduced ? 1 : 0;
  let scroll = 0;
  let smoothScroll = 0;
  let running = false;
  let frame = 0;
  let last = 0;
  let time = 0;

  const aimAt = (slot: number) => {
    if (slot === RICE) return;
    const goal = slotAngle(slot) - Math.PI / 2;
    target = goal + Math.round((target - goal) / TAU) * TAU;
  };

  function draw(dt: number) {
    time += dt;
    const ease = (speed: number) => (reduced ? 1 : 1 - Math.exp(-dt * speed));
    rise += (1 - rise) * ease(2.1);
    smoothScroll += (scroll - smoothScroll) * ease(9);
    if (!dragging) angle += (target - angle) * ease(3.6);

    const sway = reduced ? 0 : Math.sin(time * 0.7) * 0.035;
    spin.rotation.y = angle + sway + smoothScroll * 1.1;
    // Looks down into the bowls at rest, then tips up to face the guest as the page scrolls.
    tilt.rotation.x = 0.98 + smoothScroll * 0.45;
    tilt.rotation.z = -0.05 + sway * 0.6;
    tilt.position.y = -6 * (1 - rise);

    slots.forEach((slot, i) => {
      const on = i === selected ? 1 : 0;
      const k = ease(8);
      slot.position.y += (slot.userData.baseY + on * 0.24 - slot.position.y) * k;
      const s = slot.scale.x + (1 + on * 0.1 - slot.scale.x) * k;
      slot.scale.setScalar(s);
    });

    for (const sprite of steam) {
      const { x, phase, sway: w } = sprite.userData;
      const life = (time * 0.13 + phase) % 1;
      sprite.position.set(x + Math.sin(time * 0.5 + w) * 0.25 * life, 0.2 + life * 2.7, 1);
      sprite.scale.setScalar(0.8 + life * 1.7);
      sprite.material.opacity = Math.sin(life * Math.PI) * 0.16 * rise;
    }
    renderer.render(scene, camera);
  }

  function loop(now: number) {
    if (!running) return;
    draw(Math.min(0.05, (now - last) / 1000 || 0.016));
    last = now;
    // With reduced motion a frame is drawn only when something changed.
    if (!reduced) frame = requestAnimationFrame(loop);
  }
  const redraw = () => {
    if (reduced && running) draw(0);
  };

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const distance = Math.max(6.5 / (2 * half * camera.aspect), 5.7 / (2 * half)) + 0.9;
    camera.position.set(0, 0.1, distance);
    camera.lookAt(0, 0.1, 0);
    camera.updateProjectionMatrix();
    redraw();
  }
  const resizer = new ResizeObserver(resize);
  resizer.observe(canvas);

  // ── Touch: drag to spin like a dial, tap to pick a dish ────────────────
  let dragging = false;
  let startX = 0, startY = 0, lastX = 0, speed = 0, travelled = 0;
  const caster = new Raycaster();

  const select = (slot: number) => {
    selected = slot;
    aimAt(slot);
    onSelect(slot);
    redraw();
  };

  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    dragging = true;
    startX = lastX = e.clientX;
    startY = e.clientY;
    speed = travelled = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const step = (e.clientX - lastX) * (5 / canvas.clientWidth);
    lastX = e.clientX;
    travelled = Math.max(travelled, Math.hypot(e.clientX - startX, e.clientY - startY));
    speed = speed * 0.6 + step * 0.4;
    angle += step;
    redraw();
  };
  const settle = () => {
    const thrown = angle + Math.max(-0.9, Math.min(0.9, speed * 7)); // a flick carries about one place further
    let best = 0, gap = Infinity;
    for (let i = 0; i < THALI_SLOTS.length; i++) {
      if (i === RICE) continue;
      const goal = slotAngle(i) - Math.PI / 2;
      const nearest = goal + Math.round((thrown - goal) / TAU) * TAU;
      if (Math.abs(nearest - thrown) < gap) {
        gap = Math.abs(nearest - thrown);
        best = i;
        target = nearest;
      }
    }
    select(best);
  };
  const up = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    if (travelled > 8) return settle();
    target = angle;
    const box = canvas.getBoundingClientRect();
    caster.setFromCamera(new Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2), camera);
    const hit = caster.intersectObjects(slots, true).find((h) => h.object.userData.slot !== undefined);
    select(hit ? hit.object.userData.slot : selected);
  };
  // The browser took over the gesture (the guest is scrolling the page).
  const cancel = () => {
    if (!dragging) return;
    dragging = false;
    aimAt(selected);
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);

  return {
    focus(slot) {
      selected = slot;
      aimAt(slot);
      redraw();
    },
    setScroll(progress) {
      scroll = progress;
      redraw();
    },
    setRunning(next) {
      if (next === running) return;
      running = next;
      cancelAnimationFrame(frame);
      if (next) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      resizer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      scene.traverse((o) => {
        const { geometry, material } = o as Mesh;
        geometry?.dispose();
        for (const m of [material].flat()) {
          if (!m) continue;
          Object.values(m).forEach((v) => v instanceof Texture && v.dispose());
          m.dispose();
        }
      });
      envTarget.dispose();
      renderer.dispose();
    },
  };
}
