
import * as THREE from "three";
import { supabase } from "./supabase.js";

console.log("🎪 Amazing Digital Hangout loaded!");
console.log("Supabase client ready:", !!supabase);

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color("#9bdcff");
scene.fog = new THREE.Fog("#9bdcff", 35, 100);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);
camera.position.set(0, 7, 13);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.body.style.margin = "0";
document.body.style.overflow = "hidden";
document.body.appendChild(renderer.domElement);

// LIGHTS
scene.add(new THREE.HemisphereLight("#ffffff", "#b18acb", 2));

const sun = new THREE.DirectionalLight("#fff4d6", 3);
sun.position.set(-8, 15, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -25;
sun.shadow.camera.right = 25;
sun.shadow.camera.top = 25;
sun.shadow.camera.bottom = -25;
scene.add(sun);

// MATERIAL HELPER
function material(color, roughness = 0.75) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness
  });
}

// GROUND
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  material("#70d99a")
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// CIRCUS PLATFORM
const platform = new THREE.Mesh(
  new THREE.CylinderGeometry(15, 15, 0.35, 96),
  material("#ffe5f4")
);
platform.position.y = 0.05;
platform.receiveShadow = true;
scene.add(platform);

// CIRCUS FLOOR
const centerFloor = new THREE.Mesh(
  new THREE.CircleGeometry(11, 96),
  material("#ffb5dd")
);
centerFloor.rotation.x = -Math.PI / 2;
centerFloor.position.y = 0.24;
centerFloor.receiveShadow = true;
scene.add(centerFloor);

// CIRCUS TENT
const tent = new THREE.Group();
scene.add(tent);

const tentColors = [
  "#ff477e",
  "#fff2a6",
  "#5edcff",
  "#a77bff",
  "#ff9cce",
  "#fff2a6"
];

// Striped tent walls
for (let i = 0; i < 12; i++) {
  const panel = new THREE.Mesh(
    new THREE.CylinderGeometry(
      4.5, 4.5, 4.2, 12, 1, true,
      (i / 12) * Math.PI * 2,
      Math.PI / 6 + 0.01
    ),
    material(tentColors[i % tentColors.length])
  );

  panel.position.y = 2.35;
  panel.castShadow = true;
  tent.add(panel);
}

// Striped roof
for (let i = 0; i < 12; i++) {
  const roofPanel = new THREE.Mesh(
    new THREE.ConeGeometry(
      5.1, 3.3, 12, 1, true,
      (i / 12) * Math.PI * 2,
      Math.PI / 6 + 0.01
    ),
    material(tentColors[i % tentColors.length])
  );

  roofPanel.position.y = 6.1;
  roofPanel.castShadow = true;
  tent.add(roofPanel);
}

// Tent topper
const topper = new THREE.Mesh(
  new THREE.SphereGeometry(0.4, 24, 24),
  material("#ffe45c")
);
topper.position.y = 7.85;
tent.add(topper);

// Tent entrance
const entrance = new THREE.Mesh(
  new THREE.TorusGeometry(1.5, 0.12, 16, 64, Math.PI),
  material("#fff2a6")
);
entrance.position.set(0, 1.3, 4.53);
tent.add(entrance);

// PLAYER
const player = new THREE.Group();
scene.add(player);

const skin = material("#ffd5bd");
const outfit = material("#39cfff");
const purple = material("#a77bff");
const pink = material("#ff5d9e");

// Rounded body
const body = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.48, 0.75, 8, 24),
  outfit
);
body.position.y = 1.25;
body.castShadow = true;
player.add(body);

// Rounded head
const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.58, 40, 40),
  skin
);
head.position.y = 2.35;
head.castShadow = true;
player.add(head);

// Eyes
for (const x of [-0.2, 0.2]) {
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 20, 20),
    material("#29213c")
  );
  eye.position.set(x, 2.4, 0.51);
  player.add(eye);
}

// Smile
const smile = new THREE.Mesh(
  new THREE.TorusGeometry(0.13, 0.025, 8, 24, Math.PI),
  material("#d65c78")
);
smile.position.set(0, 2.18, 0.55);
smile.rotation.z = Math.PI;
player.add(smile);

// Jester hat
const hat = new THREE.Group();
hat.position.y = 2.85;
player.add(hat);

for (const side of [-1, 1]) {
  const point = new THREE.Mesh(
    new THREE.ConeGeometry(0.25, 0.9, 24),
    side === -1 ? purple : pink
  );
  point.position.set(side * 0.3, 0.25, 0);
  point.rotation.z = side * -0.4;
  hat.add(point);

  const bell = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 20, 20),
    material("#ffe45c")
  );
  bell.position.set(side * 0.45, 0.72, 0);
  hat.add(bell);
}

// Arms and legs
const limbs = [];

for (const side of [-1, 1]) {
  const arm = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.15, 0.55, 6, 16),
    side === -1 ? purple : pink
  );
  arm.position.set(side * 0.62, 1.35, 0);
  arm.rotation.z = side * -0.2;
  arm.castShadow = true;
  player.add(arm);
  limbs.push(arm);

  const leg = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.18, 0.48, 6, 16),
    material("#fff2a6")
  );
  leg.position.set(side * 0.25, 0.35, 0);
  leg.castShadow = true;
  player.add(leg);
  limbs.push(leg);
}

// COLORFUL TREES
function makeTree(x, z, size = 1) {
  const tree = new THREE.Group();
  tree.position.set(x, 0, z);
  tree.scale.setScalar(size);

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.3, 1.6, 16),
    material("#a86b4b")
  );
  trunk.position.y = 0.8;
  tree.add(trunk);

  const colors = ["#ff8dc8", "#b58bff", "#6de6d0"];

  for (let i = 0; i < 3; i++) {
    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(0.85 - i * 0.1, 24, 24),
      material(colors[i])
    );
    leaves.position.set(
      (Math.random() - 0.5) * 0.5,
      1.7 + i * 0.55,
      0
    );
    tree.add(leaves);
  }

  tree.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
    }
  });

  scene.add(tree);
}

for (const position of [
  [-10, -8], [10, -8], [-12, 2],
  [12, 2], [-9, 10], [9, 10],
  [-15, -3], [15, -3]
]) {
  makeTree(position[0], position[1], 1 + Math.random() * 0.4);
}

// FLOWERS
for (let i = 0; i < 45; i++) {
  const flower = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 16, 16),
    material(["#fff17a", "#ff77bb", "#ffffff"][i % 3])
  );

  const angle = Math.random() * Math.PI * 2;
  const radius = 11 + Math.random() * 8;

  flower.position.set(
    Math.cos(angle) * radius,
    0.25,
    Math.sin(angle) * radius
  );

  scene.add(flower);
}

// RAINBOW PORTAL
const portal = new THREE.Group();
portal.position.set(8, 2.3, -6);
scene.add(portal);

const rainbow = [
  "#ff4b72",
  "#ffae45",
  "#fff16a",
  "#58e99a",
  "#55cfff",
  "#a77bff"
];

rainbow.forEach((color, i) => {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.5 - i * 0.13, 0.055, 12, 80),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.35
    })
  );
  portal.add(ring);
});

// FLOATING CLOUDS
const clouds = [];

for (let i = 0; i < 9; i++) {
  const cloud = new THREE.Group();

  for (let j = 0; j < 5; j++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.8, 24, 24),
      material("#ffffff")
    );

    puff.position.set(j * 0.65, Math.random() * 0.4, 0);
    cloud.add(puff);
  }

  cloud.position.set(
    (Math.random() - 0.5) * 50,
    9 + Math.random() * 8,
    -20 - Math.random() * 20
  );

  scene.add(cloud);
  clouds.push(cloud);
}

// MOVEMENT
const keys = {};

window.addEventListener("keydown", (event) => {
  keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});

let jumpSpeed = 0;
let grounded = true;
let walkTime = 0;

function movePlayer() {
  const speed = 0.11;
  let moving = false;

  if (keys["w"] || keys["arrowup"]) {
    player.position.z -= speed;
    moving = true;
  }

  if (keys["s"] || keys["arrowdown"]) {
    player.position.z += speed;
    moving = true;
  }

  if (keys["a"] || keys["arrowleft"]) {
    player.position.x -= speed;
    moving = true;
  }

  if (keys["d"] || keys["arrowright"]) {
    player.position.x += speed;
    moving = true;
  }

  if (moving) {
    walkTime += 0.13;
    player.rotation.y = Math.atan2(
      (keys["a"] || keys["arrowleft"] ? -1 : 0) +
      (keys["d"] || keys["arrowright"] ? 1 : 0),
      (keys["w"] || keys["arrowup"] ? -1 : 0) +
      (keys["s"] || keys["arrowdown"] ? 1 : 0)
    );
  }

  if (keys[" "] && grounded) {
    jumpSpeed = 0.22;
    grounded = false;
  }

  jumpSpeed -= 0.009;
  player.position.y += jumpSpeed;

  if (player.position.y <= 0) {
    player.position.y = 0;
    jumpSpeed = 0;
    grounded = true;
  }

  limbs[0].rotation.z = moving ? Math.sin(walkTime) * 0.35 : 0;
  limbs[1].rotation.z = moving ? Math.sin(walkTime + Math.PI) * 0.35 : 0;

  camera.position.lerp(
    new THREE.Vector3(
      player.position.x,
      player.position.y + 6,
      player.position.z + 12
    ),
    0.08
  );

  camera.lookAt(
    player.position.x,
    player.position.y + 1.5,
    player.position.z
  );
}

// ANIMATION
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  movePlayer();

  portal.rotation.z += 0.008;
  hat.rotation.z = Math.sin(time * 2) * 0.06;

  clouds.forEach((cloud) => {
    cloud.position.x += 0.008;
    if (cloud.position.x > 30) cloud.position.x = -30;
  });

  renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
