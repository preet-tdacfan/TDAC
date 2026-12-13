import * as THREE from "three";
// THE AMAZING DIGITAL HANGOUT 🎪
// Our first 3D circus world!

const scene = new THREE.Scene();

// Pretty blue sky
scene.background = new THREE.Color(0x87ceeb);

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 6, 10);
camera.lookAt(0, 0, 0);

// 3D graphics
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.body.appendChild(renderer.domElement);

// Lighting
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(5, 10, 5);
scene.add(sunlight);

scene.add(new THREE.AmbientLight(0xffffff, 1));

// Colorful circus floor
const floorGeometry = new THREE.PlaneGeometry(30, 30);
const floorMaterial = new THREE.MeshStandardMaterial({
  color: 0xff66cc
});

const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Little jester player!
const player = new THREE.Group();

// Body
const body = new THREE.Mesh(
  new THREE.CylinderGeometry(0.35, 0.45, 1, 8),
  new THREE.MeshStandardMaterial({ color: 0xff3333 })
);
body.position.y = 1;
player.add(body);

// Head
const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.4, 24, 24),
  new THREE.MeshStandardMaterial({ color: 0xffddbb })
);
head.position.y = 1.8;
player.add(head);

// Jester hat
const hat = new THREE.Mesh(
  new THREE.ConeGeometry(0.35, 0.8, 8),
  new THREE.MeshStandardMaterial({ color: 0x9933ff })
);
hat.position.y = 2.35;
player.add(hat);

scene.add(player);

// Circus decorations!
for (let i = 0; i < 12; i++) {
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 16, 16),
    new THREE.MeshStandardMaterial({
      color: [0xffff00, 0xff00ff, 0x00ffff][i % 3]
    })
  );

  const angle = (i / 12) * Math.PI * 2;
  ball.position.set(
    Math.cos(angle) * 8,
    0.5,
    Math.sin(angle) * 8
  );

  scene.add(ball);
}

// Game animation
function animate() {
  requestAnimationFrame(animate);

  player.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();

// Resize the game when the window changes
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
