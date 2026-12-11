import * as THREE from 'three';
import KeyListener from './KeyListener.js';

class Player {
    #camera;
    #speed
    #sensitivity

    #yaw = 0;
    #pitch = 0;

    #forward;
    #right;
    #up;

    #Key;

    constructor(camera, speed = 0.1, sensitivity = 0.002) {
        this.#camera = camera;
        this.#speed = speed;
        this.#sensitivity = sensitivity;

        this.#Key = KeyListener.getInstance();
        this.#forward = new THREE.Vector3();
        this.#up = new THREE.Vector3(0, 1, 0);
        this.#right = new THREE.Vector3();
    }

    update() {
        this.#camera.getWorldDirection(this.#forward);
        this.#forward.y = 0;
        this.#forward.normalize();

        this.#right.crossVectors(this.#forward, this.#up).normalize();

        if(this.#Key.isKeyPressed('KeyW')) {
            this.#camera.position.addScaledVector(this.#forward, this.#speed);
        }
        if(this.#Key.isKeyPressed('KeyS')) {
            this.#camera.position.addScaledVector(this.#forward, -this.#speed);
        }
        if(this.#Key.isKeyPressed('KeyA')) {
            this.#camera.position.addScaledVector(this.#right, -this.#speed);
        }
        if(this.#Key.isKeyPressed('KeyD')) {
            this.#camera.position.addScaledVector(this.#right, this.#speed);
        }
    }

    getCamera() {
        return this.#camera;
    }
    
}

export default Player;