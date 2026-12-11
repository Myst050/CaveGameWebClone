class KeyListener {
    static #Instance;
    #Keys = new Set();

    constructor() {
        window.addEventListener('keydown', (event) => {
            this.#Keys.add(event.code);
        });
        window.addEventListener('keyup', (event) => {
            this.#Keys.delete(event.code);
        });
        window.addEventListener('blur', () => {
            this.#Keys.clear();
        });
    }

    static getInstance() {
        if (!KeyListener.#Instance) {
            KeyListener.#Instance = new KeyListener();
        }
        return KeyListener.#Instance;
    }

    isKeyPressed(keyCode) {
        return this.#Keys.has(keyCode);
    }
}

export default KeyListener;