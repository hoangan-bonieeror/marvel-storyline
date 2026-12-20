import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CSS2DObject, CSS2DRenderer } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import type { Link, Medium, Universe } from "@/data/universes";

export const mediumColor: Record<Medium, string> = {
  mcu: "#e62429",
  comics: "#f5b82e",
  animated: "#7b5cff",
};

const SPOILER_COLOR = "#6b6680";

type Node = {
  u: Universe;
  group: THREE.Group;
  sphere: THREE.Mesh<THREE.SphereGeometry | THREE.IcosahedronGeometry, THREE.ShaderMaterial>;
  halo: THREE.Sprite;
  label: HTMLButtonElement;
  base: THREE.Vector3;
  phase: number;
};

export type SceneApi = {
  select(id: string | null): void;
  setFilter(m: Medium | "all"): void;
  setSpoilers(show: boolean): void;
  dispose(): void;
};

export type SceneOptions = {
  universes: Universe[];
  links: Link[];
  reducedMotion: boolean;
  onSelect(id: string): void;
  labelFor(u: Universe, spoilersShown: boolean): string;
};

// Lays the universes out as a three-armed spiral galaxy: one arm per medium,
// with the "main" universe of each arm closest to the core.
function layout(universes: Universe[]) {
  const arms: Medium[] = ["mcu", "comics", "animated"];
  const pos = new Map<string, THREE.Vector3>();
  arms.forEach((m, k) => {
    const list = universes.filter((u) => u.medium === m && u.id !== "battleworld");
    list.forEach((u, j) => {
      const r = 4.2 + j * 1.9;
      const a = (k * Math.PI * 2) / 3 + j * 0.42;
      const y = Math.sin(j * 1.7 + k) * 1.1;
      pos.set(u.id, new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    });
  });
  pos.set("battleworld", new THREE.Vector3(0, 0, 0));
  return pos;
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const sphereVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  void main() {
    vPos = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }
`;

// A swirling "pocket universe": bands of nebula that drift over time plus a
// bright rim, all procedural so no image assets are needed.
const sphereFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uSeed;
  uniform float uActive;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  void main() {
    float t = uTime * 0.35 + uSeed;
    vec3 p = vPos * 3.2;
    float swirl = sin(p.y * 2.2 + t + sin(p.x * 2.7 - t * 0.8) * 1.6 + cos(p.z * 2.1 + t * 0.6));
    float bands = smoothstep(-0.2, 1.0, swirl);
    float sparkle = pow(max(0.0, sin(p.x * 9.0 + t * 2.0) * sin(p.y * 11.0 - t) * sin(p.z * 7.0)), 6.0);
    float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
    vec3 deep = uColor * 0.12;
    vec3 col = mix(deep, uColor, bands * 0.85) + sparkle * 0.9;
    col += rim * mix(uColor, vec3(1.0), 0.35) * (1.2 + uActive);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const lineVertex = /* glsl */ `
  attribute float aU;
  varying float vU;
  void main() {
    vU = aU;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Energy flowing along the thread between two worlds.
const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;
  varying float vU;
  void main() {
    float pulse = smoothstep(0.0, 0.35, fract(vU * 6.0 - uTime * 0.6));
    float fade = sin(vU * 3.14159);
    gl_FragColor = vec4(uColor, (0.18 + 0.6 * pulse) * fade * uOpacity);
  }
`;

export function createScene(container: HTMLElement, opts: SceneOptions): SceneApi {
  const { universes, links, reducedMotion } = opts;
  const width = () => container.clientWidth;
  const height = () => container.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width(), height());
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "none";
  container.appendChild(renderer.domElement);

  const labels = new CSS2DRenderer();
  labels.setSize(width(), height());
  Object.assign(labels.domElement.style, { position: "absolute", inset: "0", pointerEvents: "none" });
  container.appendChild(labels.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x07060b, 0.028);
  const camera = new THREE.PerspectiveCamera(50, width() / height(), 0.1, 400);
  camera.position.set(0, 13, 24);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 3;
  controls.maxDistance = 55;
  controls.enablePan = false;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.35;

  // Starfield
  const starGeo = new THREE.BufferGeometry();
  const starCount = 1800;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 40 + Math.random() * 110;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    starPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)], i * 3);
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xf3eee6, size: 0.35, sizeAttenuation: true, transparent: true, opacity: 0.7, fog: false }),
  );
  scene.add(stars);

  // Galactic dust in the disk the universes sit on.
  const dustGeo = new THREE.BufferGeometry();
  const dustCount = 2400;
  const dustPos = new Float32Array(dustCount * 3);
  const dustCol = new Float32Array(dustCount * 3);
  const palette = [new THREE.Color("#e62429"), new THREE.Color("#f5b82e"), new THREE.Color("#7b5cff")];
  for (let i = 0; i < dustCount; i++) {
    const arm = i % 3;
    const r = 1.5 + Math.pow(Math.random(), 0.7) * 30;
    const a = (arm * Math.PI * 2) / 3 + (r - 4.2) * 0.22 + (Math.random() - 0.5) * 0.7;
    dustPos.set([Math.cos(a) * r, (Math.random() - 0.5) * 1.6, Math.sin(a) * r], i * 3);
    const c = palette[arm].clone().lerp(new THREE.Color("#f3eee6"), Math.random() * 0.4);
    dustCol.set([c.r, c.g, c.b], i * 3);
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCol, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  scene.add(dust);

  // Core glow
  const glow = glowTexture();
  const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xfff4d6, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  core.scale.setScalar(9);
  scene.add(core);

  const positions = layout(universes);
  const nodes = new Map<string, Node>();
  const pickables: THREE.Object3D[] = [];
  let spoilers = false;
  let filter: Medium | "all" = "all";
  let selected: string | null = null;
  let hovered: string | null = null;

  const sphereGeo = new THREE.SphereGeometry(1, 48, 32);
  const shardGeo = new THREE.IcosahedronGeometry(1.15, 1);

  universes.forEach((u, i) => {
    const group = new THREE.Group();
    const base = positions.get(u.id)!.clone();
    group.position.copy(base);
    const main = u.code === "Earth-616" || u.id === "earth-1610-film";
    const size = u.id === "battleworld" ? 1.05 : main ? 0.75 : 0.5;
    const mat = new THREE.ShaderMaterial({
      vertexShader: sphereVertex,
      fragmentShader: sphereFragment,
      uniforms: {
        uColor: { value: new THREE.Color(mediumColor[u.medium]) },
        uTime: { value: 0 },
        uSeed: { value: i * 1.37 },
        uActive: { value: 0 },
      },
    });
    const sphere = new THREE.Mesh(u.id === "battleworld" ? shardGeo : sphereGeo, mat);
    sphere.scale.setScalar(size);
    sphere.userData.id = u.id;
    group.add(sphere);
    pickables.push(sphere);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glow, color: mediumColor[u.medium], transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    halo.scale.setScalar(size * 4.2);
    group.add(halo);

    const label = document.createElement("button");
    label.type = "button";
    label.className = "mv-label";
    label.style.pointerEvents = "auto";
    label.addEventListener("click", (e) => {
      e.stopPropagation();
      opts.onSelect(u.id);
    });
    const obj = new CSS2DObject(label);
    obj.position.set(0, -size - 0.45, 0);
    group.add(obj);

    scene.add(group);
    nodes.set(u.id, { u, group, sphere, halo, label, base, phase: i * 0.9 });
  });

  // Selection ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.025, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xf3eee6, transparent: true, opacity: 0.9 }),
  );
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.25, 0.012, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xf5b82e, transparent: true, opacity: 0.7 }),
  );
  const ringGroup = new THREE.Group();
  ringGroup.add(ring, ring2);
  ringGroup.visible = false;
  scene.add(ringGroup);

  // Threads between worlds
  type Thread = { link: Link; line: THREE.Line<THREE.BufferGeometry, THREE.ShaderMaterial> };
  const threads: Thread[] = links.map((link) => {
    const a = positions.get(link.a)!;
    const b = positions.get(link.b)!;
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.y += 1.2 + a.distanceTo(b) * 0.15;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const pts = curve.getPoints(64);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    geo.setAttribute("aU", new THREE.BufferAttribute(new Float32Array(pts.map((_, i) => i / (pts.length - 1))), 1));
    const ua = universes.find((u) => u.id === link.a)!;
    const mat = new THREE.ShaderMaterial({
      vertexShader: lineVertex,
      fragmentShader: lineFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(mediumColor[ua.medium]).lerp(new THREE.Color("#ffffff"), 0.3) },
        uTime: { value: 0 },
        uOpacity: { value: 1 },
      },
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    return { link, line };
  });

  function refresh() {
    nodes.forEach((n) => {
      const hidden = n.u.spoiler && !spoilers;
      const visible = filter === "all" || n.u.medium === filter;
      n.group.visible = visible;
      n.label.style.display = visible ? "" : "none";
      n.label.textContent = opts.labelFor(n.u, spoilers);
      n.label.dataset.active = String(selected === n.u.id);
      n.label.dataset.medium = n.u.medium;
      const color = new THREE.Color(hidden ? SPOILER_COLOR : mediumColor[n.u.medium]);
      n.sphere.material.uniforms.uColor.value = color;
      n.halo.material.color = color;
    });
    threads.forEach(({ link, line }) => {
      const a = nodes.get(link.a)!;
      const b = nodes.get(link.b)!;
      line.visible = a.group.visible && b.group.visible && (!link.spoiler || spoilers);
      const lit = selected && (link.a === selected || link.b === selected);
      line.material.uniforms.uOpacity.value = selected ? (lit ? 1.6 : 0.35) : 1;
    });
    const sel = selected ? nodes.get(selected) : null;
    ringGroup.visible = !!sel && sel.group.visible;
  }

  // Camera flight toward the selected universe.
  const flyTarget = new THREE.Vector3();
  const flyCam = new THREE.Vector3();
  let flying = false;
  function flyTo(id: string | null) {
    if (!id) {
      flyTarget.set(0, 0, 0);
      flyCam.set(0, 13, 24);
    } else {
      const n = nodes.get(id)!;
      flyTarget.copy(n.base);
      const dir = camera.position.clone().sub(controls.target).normalize();
      dir.y = Math.max(dir.y, 0.25);
      dir.normalize();
      flyCam.copy(n.base).add(dir.multiplyScalar(id === "battleworld" ? 9 : 7));
    }
    if (reducedMotion) {
      controls.target.copy(flyTarget);
      camera.position.copy(flyCam);
    } else {
      flying = true;
    }
  }

  // Picking: a click (not a drag) on a sphere selects it.
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downAt: { x: number; y: number } | null = null;
  function pick(e: PointerEvent) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(pickables.filter((p) => p.parent?.visible), false)[0];
    return hit ? (hit.object.userData.id as string) : null;
  }
  const onDown = (e: PointerEvent) => {
    downAt = { x: e.clientX, y: e.clientY };
    flying = false;
  };
  const onUp = (e: PointerEvent) => {
    if (!downAt) return;
    const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
    downAt = null;
    if (moved > 6) return;
    const id = pick(e);
    if (id) opts.onSelect(id);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovered = pick(e);
    renderer.domElement.style.cursor = hovered ? "pointer" : "grab";
  };
  renderer.domElement.addEventListener("pointerdown", onDown);
  renderer.domElement.addEventListener("pointerup", onUp);
  renderer.domElement.addEventListener("pointermove", onMove);
  controls.addEventListener("start", () => {
    controls.autoRotate = false;
  });

  // On wide screens the universe file covers the right side, so shift the
  // view's centre left to keep the galaxy in the open area.
  const fitView = () => {
    const w = width();
    const h = height();
    const shift = w >= 768 ? 400 : 0;
    // The aspect describes the full (wider) frustum that the view is cut from.
    camera.aspect = (w + shift) / h;
    if (shift) camera.setViewOffset(w + shift, h, shift, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  };
  fitView();
  const onResize = () => {
    fitView();
    renderer.setSize(width(), height());
    labels.setSize(width(), height());
  };
  const ro = new ResizeObserver(onResize);
  ro.observe(container);

  // Only render while on screen and the tab is visible.
  let onScreen = true;
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
  });
  io.observe(container);

  const clock = new THREE.Clock();
  let raf = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    if (!onScreen || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const motion = reducedMotion ? 0 : 1;

    nodes.forEach((n) => {
      n.group.position.y = n.base.y + Math.sin(t * 0.6 + n.phase) * 0.15 * motion;
      n.sphere.rotation.y += dt * 0.25 * motion;
      n.sphere.material.uniforms.uTime.value = t * motion;
      const active = n.u.id === selected || n.u.id === hovered ? 1 : 0;
      const u = n.sphere.material.uniforms.uActive;
      u.value += (active - u.value) * 0.12;
      n.halo.material.opacity = 0.45 + u.value * 0.4;
    });
    threads.forEach(({ line }) => (line.material.uniforms.uTime.value = t * motion));
    dust.rotation.y = t * 0.01 * motion;
    stars.rotation.y = -t * 0.003 * motion;

    const sel = selected ? nodes.get(selected) : null;
    if (sel) {
      ringGroup.position.copy(sel.group.position);
      const s = sel.sphere.scale.x * 1.35;
      ringGroup.scale.setScalar(s);
      ring.rotation.set(Math.PI / 2 + Math.sin(t) * 0.2 * motion, t * 0.5 * motion, 0);
      ring2.rotation.set(Math.PI / 2.4, -t * 0.7 * motion, Math.PI / 6);
    }

    if (flying) {
      controls.target.lerp(flyTarget, 0.07);
      camera.position.lerp(flyCam, 0.07);
      if (camera.position.distanceTo(flyCam) < 0.05) flying = false;
    }
    controls.update();
    renderer.render(scene, camera);
    labels.render(scene, camera);
  }
  refresh();
  frame();

  return {
    select(id) {
      selected = id;
      refresh();
      flyTo(id);
    },
    setFilter(m) {
      filter = m;
      refresh();
    },
    setSpoilers(show) {
      spoilers = show;
      refresh();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      glow.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
      container.removeChild(labels.domElement);
    },
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
