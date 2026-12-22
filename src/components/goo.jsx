class Goo extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.appendChild(this.render());
    }

    render() {
        let container = document.createElement("div");
        container.className = "list";

        for (let x = 0; x <= 1; x++) {
            const parent = document.createElement("div");
            parent.className = "parent";
            parent.ariaHidden = true;

            for (let i = 1; i <= 3; i++) {
                const child = document.createElement("p");
                child.textContent = i;
                child.className = "child";
                parent.appendChild(child);
            }
            
            container.appendChild(parent);
        }

        return container;
    }
}

export default Goo;