class CountCharacter extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' });

        this.output = document.createElement('div');
        this.shadowRoot.appendChild(this.output);

        this.updateCount = this.updateCount.bind(this);
    }

    connectedCallback() {
        const elementId = this.getAttribute('for');
        this.elementInput = document.getElementById(elementId);

        if (this.elementInput) {
            this.elementInput.addEventListener('input', this.updateCount);
            this.updateCount();
        } else {
            this.output.textContent = 'Input element is not pointing';
        }
    }

    disconnectedCallback() {
        if (this.elementInput) {
            this.elementInput.removeEventListener('input', this.updateCount);
        }
    }

    updateCount() {
        this.output.textContent = `character count ${this.elementInput.value.length}`;
    }
}

customElements.define('character-counter', CountCharacter);
