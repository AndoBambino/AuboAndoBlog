import "./main.jsx";

class Footer extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.appendChild(this.render());
    }

    render() {
        let container = document.createElement("div");
        container.className = "max-width";

        let footerContainer = document.createElement("div");
        footerContainer.className = "footer";

        footerContainer.innerHTML = `
            <p class="footer-child">Hello!</p>
            <p class="footer-child">Hello!</p>
            <p class="footer-child">Hello!</p>
        `;
        container.appendChild(footerContainer);

        return container;
    }
}

customElements.define("footer-element", Footer);

export default Footer;