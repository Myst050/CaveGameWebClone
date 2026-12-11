import Box from './Box.js'

class Level {
    #width;
    #height;
    #blocks = [];

    constructor(width, height) {
        this.#width = width;
        this.#height = height;
    }

    generateLevel(scene) {
        for (let x = 0; x < this.#width; x++) {
            for (let y = 0; y < this.#height; y++) {
                const block = new Box();
                block.setPosition(x, 0, y);
                this.#blocks.push(block);
                scene.add(block.getInstance());
            }
        }
    }

    getBlocks() {
        return this.#blocks;
    }
}

export default Level;