
import * as THREE from "three";
import { supabase } from "./supabase.js";

// 🎪 THE AMAZING DIGITAL HANGOUT

console.log("🎪 Welcome to The Amazing Digital Hangout!");
console.log("Supabase client ready:", !!supabase);

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 25, 100);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 5, 10);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// LIGHTING
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(5, 10, 5);
scene.add(sunlight);
scene.add(new THREE.AmbientLight(0xffffff, 1));

// FLOOR
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({ color: 0xff8bd1 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// CIRCUS TENT
const tent = new THREE.Group();

const tentBase = new THREE.Mesh(
  new THREE.CylinderGeometry(5, 5, 5, 12),
  new THREE.MeshStandardMaterial({ color: 0xff335f })
);
tentBase.position.y = 2.5;
tent.add(tentBase);

const tentRoof = new THREE.Mesh(
  new THREE.ConeGeometry(5.5, 3, 12),
  new THREE.MeshStandardMaterial({ color: 0xffdf45 })
);
tentRoof.position.y = 6.5;
tent.add(tentRoof);

scene.add(tent);

// PLAYER
const player = new THREE.Group();

const body = new THREE.Mesh(
  new THREE.CylinderGeometry(0.5, 0.7, 1.5, 16),
  new THREE.MeshStandardMaterial({ color: 0x35d9ff })
);
body.position.y = 1.3;
player.add(body);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.65, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xffdfbd })
);
head.position.y = 2.5;
player.add(head);

const hat = new THREE.Mesh(
  new THREE.ConeGeometry(0.5, 1.2, 16),
  new THREE.MeshStandardMaterial({ color: 0xff315b })
);
hat.position.y = 3.4;
player.add(hat);

const pompom = new THREE.Mesh(
  new THREE.SphereGeometry(0.2, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xffff00 })
);
pompom.position.y = 4;
player.add(pompom);

scene.add(player);

// COLORFUL CIRCUS BALLS
const ballColors = [
  0xff0000,
  0xffff00,
  0x00ff99,
  0x00aaff,
  0xff66cc,
  0x9900ff
];

for (let i = 0; i < 30; i++) {
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 20, 20),
    new THREE.MeshStandardMaterial({
      color: ballColors[i % ballColors.length]
    })
  );

  ball.position.set(
    Math.random() * 30 - 15,
    0.5,
    Math.random() * 30 - 15
  );

  scene.add(ball);
}

// RAINBOW PORTAL
const portal = new THREE.Mesh(
  new THREE.TorusGeometry(2, 0.3, 16, 100),
  new THREE.MeshStandardMaterial({
    color: 0x9900ff,
    emissive: 0x6600ff
  })
);
portal.position.set(8, 2.5, -8);
scene.add(portal);

// CONTROLS
const keys = {};

window.addEventListener("keydown", (event) => {
  keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});

let verticalSpeed = 0;
let onGround = true;

function movePlayer() {
  const speed = 0.12;

  if (keys["w"] || keys["arrowup"]) player.position.z -= speed;
  if (keys["s"] || keys["arrowdown"]) player.position.z += speed;
  if (keys["a"] || keys["arrowleft"]) player.position.x -= speed;
  if (keys["d"] || keys["arrowright"]) player.position.x += speed;

  if (keys[" "] && onGround) {
    verticalSpeed = 0.22;
    onGround = false;
  }

  verticalSpeed -= 0.01;
  player.position.y += verticalSpeed;

  if (player.position.y <= 0) {
    player.position.y = 0;
    verticalSpeed = 0;
    onGround = true;
  }

  camera.position.x = player.position.x;
  camera.position.z = player.position.z + 10;
  camera.position.y = player.position.y + 5;

  camera.lookAt(
    player.position.x,
    player.position.y + 1.5,
    player.position.z
  );
}

// ANIMATION
function animate() {
  requestAnimationFrame(animate);

  movePlayer();

  portal.rotation.z += 0.02;
  tent.rotation.y += 0.001;

  renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
