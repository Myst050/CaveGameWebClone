import * as THREE from 'three';

class Box {
    #geometry;
    #material;
    #colorCode;
    #instance;

    constructor() {
        this.#geometry = new THREE.BoxGeometry();
        this.#colorCode = 0x00ff00;
        this.#material = new THREE.MeshBasicMaterial({ color: this.#colorCode, wireframe: true });
        this.#instance = new THREE.Mesh(this.#geometry, this.#material);
    }

    setPosition(x, y, z) {
        this.#instance.position.set(x, y, z);
    }

    translate(x, y, z) {
        this.#instance.translateX(x);
        this.#instance.translateY(y);
        this.#instance.translateZ(z);
    }

    getInstance() {
        return this.#instance;
    }
}

export default Box;