import About from "./about";

class Router extends HTMLElement {
    constructor() {
        super();

        this.routes = {
            home: "home",
            about: "about",
            goo: "goo"
        };
    }

    connectedCallback() {
        this.appendChild(this.render());

        const section = document.getElementById("root");

        this.routeHandler(window.location.hash, section);
    }

    render() {
        let container = document.createElement("nav");
        container.className = "nav";

        const section = document.getElementById("root");
        console.log(section);

        this.routeHandler(window.location.hash, section);

        console.log(window.location.hash);

        for (let [key, value] of Object.entries(this.routes)) {
            let child = document.createElement("a");
            child.href = key;
            child.textContent = value;
            child.id = key;

            container.appendChild(child);
        }

        container.childNodes.forEach((e) => {
            e.addEventListener("click", (btn) => {
                btn.preventDefault();

                this.routeHandler(e.id, section, e.id);
            });
        });
        
        return container;
    }

    routeHandler(hash, section, e=null) {
        hash = hash || e;

        const test = document.createElement(`${hash.replace("#", "")}-element`);

        window.location.hash = hash;

        console.log(test);

        for (let [key, value] of Object.entries(this.routes)) {
            const temp = document.querySelector(`${key}-element`);

            if (temp) {
                temp.parentNode.removeChild(temp);
            }
        }
                
        section.appendChild(test);
    }
}

customElements.define("router-element", Router);

export default Router;