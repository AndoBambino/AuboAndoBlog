class About extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.appendChild(this.render());
    }

    render() {
        let container = document.createElement("div");
        container.textContent = "hello!";

        return container;
    }
}

customElements.define("about-element", About);

export default About;