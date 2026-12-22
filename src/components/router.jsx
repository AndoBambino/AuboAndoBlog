import "./main.jsx";
import { ViewTransition } from 'react'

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

        this.routeHandler((window.location.hash || "#home"), section);
        sessionStorage.setItem("route", window.location.hash);
    }

    render() {
        let container = document.createElement("nav");
        container.className = "nav";

        const section = document.getElementById("root");
        console.log(section);

        this.routeHandler((window.location.hash || "#home"), section);

        console.log(window.location.hash);

        for (let [key, value] of Object.entries(this.routes)) {
            let child = document.createElement("a");
            child.href = key;
            child.textContent = value;
            child.dataset.name = key;
            child.className = key;

            container.appendChild(child);
        }

        container.childNodes.forEach((e) => {
            e.addEventListener("click", (btn) => {
                btn.preventDefault();

                this.routeHandler(e.dataset.name, section);
                sessionStorage.setItem("route", e.dataset.name);

                for (let [key, value] of Object.entries(this.routes)) {
                    const tempElem = document.querySelector(`.${key}`);
                    
                    if (tempElem) {
                        tempElem.classList.remove("navActive");
                    }
                }

                const seshElem = document.querySelector((`.${sessionStorage.getItem("route")}`).replace("#", ""));

                if (seshElem) {
                    seshElem.classList.add("navActive");
                }
            });
        });

        return container;
    }

    routeHandler(hash="home", section) {
        const test = document.createElement(`${hash.replace("#", "")}-element`);
        const seshElem = document.querySelector((`.${sessionStorage.getItem("route")}`).replace("#", ""));

        window.location.hash = hash;

        for (let [key, value] of Object.entries(this.routes)) {
            const temp = document.querySelector(`${key}-element`);
            const tempElem = document.querySelector(`.${key}`);
            
            if (tempElem) {
                tempElem.classList.remove("navActive");
            }

            if (temp) {
                temp.parentNode.removeChild(temp);
            }
        }

        if (seshElem) {
            seshElem.classList.add("navActive");
        }

        section.appendChild(test);
    }
}

customElements.define("router-element", Router);

export default Router;