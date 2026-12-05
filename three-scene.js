import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { RectAreaLightUniformsLib } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/lights/RectAreaLightUniformsLib.js';

RectAreaLightUniformsLib.init();

const canvas = document.querySelector('#noir3d');
if (!canvas) throw new Error('3D canvas #noir3d was not found');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
renderer.setSize(canvas.clientWidth || canvas.parentElement.clientWidth, canvas.clientHeight || canvas.parentElement.clientHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x090e14, 0.026);
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

scene.add(new THREE.HemisphereLight(0xc8e4ff, 0x11151a, 1.8));
const key = new THREE.DirectionalLight(0xe7f3ff, 3.2);
key.position.set(-4, 8, 5);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
scene.add(key);

const rim = new THREE.SpotLight(0xb8d9ff, 145, 28, Math.PI / 5, 0.65);
rim.position.set(4, 7, -5);
scene.add(rim);
const warm = new THREE.SpotLight(0xffbd83, 90, 22, Math.PI / 4, 0.7);
warm.position.set(-7, 4, -1);
scene.add(warm);
const stripA = new THREE.RectAreaLight(0xd9ecff, 5, 1.2, 7);
stripA.position.set(-4, 3.4, 1);
stripA.lookAt(0, 0.8, 0);
scene.add(stripA);
const stripB = new THREE.RectAreaLight(0xffd8b0, 3.5, 1, 6);
stripB.position.set(4, 2.8, 0);
stripB.lookAt(0, 0.8, 0);
scene.add(stripB);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshPhysicalMaterial({ color: 0x101820, metalness: 0.58, roughness: 0.2, clearcoat: 1 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.035;
floor.receiveShadow = true;
scene.add(floor);

const grid = new THREE.GridHelper(40, 50, 0x526779, 0x25333d);
grid.position.y = -0.025;
grid.material.transparent = true;
grid.material.opacity = 0.1;
scene.add(grid);

const car = new THREE.Group();
scene.add(car);

const paint = new THREE.MeshPhysicalMaterial({
  color: 0x182432, metalness: 0.82, roughness: 0.2,
  clearcoat: 1, clearcoatRoughness: 0.07
});
const glass = new THREE.MeshPhysicalMaterial({
  color: 0x07131e, metalness: 0.35, roughness: 0.1,
  clearcoat: 1, transparent: true, opacity: 0.98
});
const chrome = new THREE.MeshStandardMaterial({ color: 0xb9c8d2, metalness: 1, roughness: 0.18 });
const rubber = new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.88 });
const dark = new THREE.MeshStandardMaterial({ color: 0x090d12, metalness: 0.55, roughness: 0.38 });
const lamp = new THREE.MeshStandardMaterial({ color: 0xe7f5ff, emissive: 0x9acfff, emissiveIntensity: 2.2 });
const tailLamp = new THREE.MeshStandardMaterial({ color: 0xff2037, emissive: 0xff001e, emissiveIntensity: 1.8 });

function sideShape(points, material, depth, xOffset, bevel = 0.025) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelSegments: 3,
    steps: 1, bevelSize: bevel, bevelThickness: bevel
  });
  geometry.rotateY(Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.x = xOffset;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  car.add(mesh);
  return mesh;
}

// Low, wide sports-car silhouette, extruded across the vehicle's width.
sideShape([
  [2.22, 0.57], [2.08, 0.88], [1.48, 1.02], [0.88, 1.53],
  [-0.72, 1.53], [-1.34, 1.04], [-2.02, 0.91], [-2.22, 0.62]
], paint, 1.86, -0.93, 0.055);

// Dark side windows on both sides.
const windowPoints = [
  [1.28, 1.08], [0.78, 1.43], [-0.63, 1.43],
  [-1.12, 1.08], [-0.82, 1.045], [0.98, 1.045]
];
sideShape(windowPoints, glass, 0.025, -0.947, 0.012);
sideShape(windowPoints, glass, 0.025, 0.922, 0.012);

// Roof highlight and lower side skirts.
const roof = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.075, 1.25), paint);
roof.position.set(0, 1.55, -0.05);
roof.castShadow = true;
car.add(roof);
for (const x of [-0.94, 0.94]) {
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 2.65), dark);
  skirt.position.set(x, 0.55, 0);
  car.add(skirt);
}

// Wheels, multi-piece rims and brake hubs.
const wheels = [];
for (const x of [-0.99, 0.99]) {
  for (const z of [-1.38, 1.38]) {
    const wheel = new THREE.Group();
    wheel.position.set(x, 0.52, z);
    wheel.rotation.z = Math.PI / 2;
    car.add(wheel);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.25, 48), rubber);
    tire.castShadow = true;
    wheel.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.265, 40), chrome);
    wheel.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.28, 24), dark);
    wheel.add(hub);
    for (let n = 0; n < 10; n++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.025, 0.54), chrome);
      spoke.position.y = 0.135;
      spoke.rotation.y = n * Math.PI / 5;
      wheel.add(spoke);
    }
    wheels.push(wheel);
  }
}

// Front and rear light bars, grille, mirrors and trim.
for (const x of [-0.68, 0.68]) {
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.075, 0.055), lamp);
  head.position.set(x, 0.78, 2.17);
  car.add(head);
  const rear = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.065, 0.055), tailLamp);
  rear.position.set(x, 0.79, -2.14);
  car.add(rear);
}
const grille = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.19, 0.07), dark);
grille.position.set(0, 0.62, 2.18);
car.add(grille);
for (const x of [-1, 1]) {
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.28), paint);
  mirror.position.set(x * 1.03, 1.12, 0.78);
  car.add(mirror);
}
const lowerFront = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.07, 0.12), chrome);
lowerFront.position.set(0, 0.49, 2.16);
car.add(lowerFront);

const underGlow = new THREE.PointLight(0x70a9d8, 7, 7);
underGlow.position.set(0, 0.38, 0);
car.add(underGlow);

// Subtle floor reflection and studio light pools.
const reflection = new THREE.Mesh(
  new THREE.PlaneGeometry(3.8, 5.5),
  new THREE.MeshBasicMaterial({ color: 0x9bbbd0, transparent: true, opacity: 0.08, side: THREE.DoubleSide })
);
reflection.rotation.x = -Math.PI / 2;
reflection.position.y = 0.002;
scene.add(reflection);

const count = 650;
const particles = new Float32Array(count * 3);
for (let i = 0; i < count; i++) {
  particles[i * 3] = (Math.random() - 0.5) * 6;
  particles[i * 3 + 1] = Math.random() * 4;
  particles[i * 3 + 2] = (Math.random() - 0.5) * 7;
}
const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particles, 3));
const spray = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({ color: 0xc8e5f5, size: 0.035, transparent: true, opacity: 0, depthWrite: false })
);
scene.add(spray);

const polishSweep = new THREE.Mesh(
  new THREE.PlaneGeometry(5.5, 3.4),
  new THREE.MeshBasicMaterial({ color: 0xd9edff, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
);
polishSweep.position.set(0, 1.2, 0);
polishSweep.rotation.y = -0.28;
car.add(polishSweep);

let progress = 0;
window.NOIR3D = {
  setProgress(value) { progress = THREE.MathUtils.clamp(value, 0, 1); }
};

function resize() {
  const width = canvas.clientWidth || canvas.parentElement.clientWidth;
  const height = canvas.clientHeight || canvas.parentElement.clientHeight;
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function render() {
  requestAnimationFrame(render);
  const time = clock.getElapsedTime();

  // A slow studio orbit tied to scroll position, with a small cinematic lift.
  const angle = -0.42 + progress * Math.PI * 1.55;
  const radius = 9.1 - Math.sin(progress * Math.PI) * 0.65;
  camera.position.set(
    Math.sin(angle) * radius,
    2.25 + Math.sin(progress * Math.PI) * 0.9,
    Math.cos(angle) * radius
  );
  camera.lookAt(0, 0.88, 0);

  car.rotation.y = Math.sin(progress * Math.PI * 2) * 0.035;
  car.position.y = 0.012 + Math.sin(time * 1.35) * 0.009;
  wheels.forEach((wheel, index) => { wheel.rotation.x = Math.sin(time * 0.5 + index) * 0.012; });

  // Wash mist during stage 2, polish light sweep during stage 3, protection glow during stage 4.
  const wash = progress > 0.18 && progress < 0.42 ? Math.sin(((progress - 0.18) / 0.24) * Math.PI) : 0;
  spray.material.opacity = wash * 0.58;
  polishSweep.material.opacity = progress > 0.4 && progress < 0.64
    ? Math.sin(((progress - 0.4) / 0.24) * Math.PI) * 0.16 : 0;
  underGlow.intensity = 6 + (progress > 0.64 && progress < 0.88 ? 8 : 0);
  paint.roughness = 0.22 - (progress > 0.4 && progress < 0.64 ? 0.07 : 0);
  rim.intensity = 125 + Math.sin(time * 0.7) * 12;

  for (let i = 0; i < count; i++) {
    particles[i * 3 + 1] -= 0.012;
    if (particles[i * 3 + 1] < 0) {
      particles[i * 3 + 1] = 3.8;
      particles[i * 3] = (Math.random() - 0.5) * 6;
    }
  }
  particleGeometry.attributes.position.needsUpdate = true;
  reflection.material.opacity = 0.065 + Math.sin(time * 1.8) * 0.015;
  renderer.render(scene, camera);
}
render();
