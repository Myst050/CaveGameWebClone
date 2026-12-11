import * as THREE from 'three';
import Box from './Box.js';
import Level from './Level.js';
import KeyListener from './KeyListener.js';
import Player from './Player.js';


const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();

const forward = new THREE.Vector3();

const level = new Level(10, 10);
level.generateLevel(scene);

const player = new Player(
  new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000),
  renderer.domElement
);
const camera = player.getCamera();
camera.position.set(0, 1.6, 5);
scene.add(camera);

function animate() {
  requestAnimationFrame(animate);
  player.update();
  renderer.render(scene, camera);
}
animate();