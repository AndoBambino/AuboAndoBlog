class About extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.appendChild(this.render());
    }

    render() {
        const base = document.createElement("div");
        base.className = "base";

        let container = document.createElement("div");
        container.className = "flex";
        base.appendChild(container);

        const testItems = ["Wahoo", "Yippie", "Wowzer"];

        // const image = document.createElement("img");
        // image.src = "https://thumbs.dreamstime.com/b/duck-drinking-14485480.jpg";
        // container.appendChild(image);

        const test = document.createElement("div");
        test.className = "test";
        test.ariaHidden = true;

        for (const item of testItems) {
            const testChild = document.createElement("p");
            testChild.textContent = item;
            testChild.className = `list-item ${item}`;
            testChild.dataset.text = item;

            // testChild.style.transform = `skewY(${this.randomGen(-10, 10)}deg)`;
            testChild.style.fontWeight = this.randomGen(700, 900);
            testChild.style.textShadow = "0px 2px, 2px 0px, 2px 2px";
            testChild.style.letterSpacing = "1px";
            testChild.style.color = `#${this.randomGen(0, 9)}DFFF8`;
            testChild.style.filter = `brightness(${this.randomGen(90, 100)}%)`;

            test.appendChild(testChild);
        }
        
        container.appendChild(test);

        test.childNodes.forEach((e) => {
            e.addEventListener("click", (btn) => {
                location.hash = btn.target.textContent; // no logic for hash change
            });
        });

        return base;
    }

    randomGen(min, max) {
        const newMax = Math.ceil(max);
        const newMin = Math.floor(min);
        const randomNr = Math.floor(Math.random() * (newMax - newMin + 1) + newMin);
        return randomNr;
    }
}

export default About;