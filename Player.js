import * as THREE from 'three';
import KeyListener from './KeyListener.js';

class Player {
    #camera;
    #domElement;
    #speed
    #sensitivity

    #yaw = 0;
    #pitch = 0;

    #forward;
    #right;
    #up;

    #Key;

    constructor(camera, domElement, speed = 0.1, sensitivity = 0.002) {
        this.#camera = camera;
        this.#domElement = domElement;
        this.#speed = speed;
        this.#sensitivity = sensitivity;

        this.#Key = KeyListener.getInstance();
        this.#forward = new THREE.Vector3();
        this.#up = new THREE.Vector3(0, 1, 0);
        this.#right = new THREE.Vector3();

        this.#initMouseControls();
        this.#camera.rotation.order = 'YXZ';
    }

    #initMouseControls() {
        if (!this.#domElement) return;

        this.#domElement.addEventListener('click', () => {
            console.log('Requesting pointer lock');
            this.#domElement.requestPointerLock();
        });

        window.addEventListener('mousemove', (e) => {
            if (document.pointerLockElement !== this.#domElement) return;

            this.#yaw -= e.movementX * this.#sensitivity;
            this.#pitch -= e.movementY * this.#sensitivity;
            const pitchLimit = Math.PI / 2 - 0.05;
            this.#pitch = Math.max(-pitchLimit, Math.min(pitchLimit, this.#pitch));
        });
    }

    update() {
        this.#camera.rotation.x = this.#pitch;
        this.#camera.rotation.y = this.#yaw;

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