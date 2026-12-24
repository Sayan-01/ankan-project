const bouquet = document.getElementById("bouquet");
const flowerGroup = document.getElementById("flowerGroup");
const sparkles = document.getElementById("sparkles");
const giftButton = document.getElementById("giftButton");
const letterModal = document.getElementById("letterModal");
const closeButton = document.getElementById("closeButton");
const tapHint = document.getElementById("tapHint");

const flowers = [
    {
        type: "tulip",
        x: 63,
        y: 110,
        rotation: -28,
        light: "#ffc8d8",
        dark: "#dd6896"
    },
    {
        type: "rose",
        x: 130,
        y: 68,
        rotation: -12,
        light: "#ff97b3",
        dark: "#c94b78"
    },
    {
        type: "lily",
        x: 205,
        y: 65,
        rotation: 15,
        light: "#fff1ed",
        dark: "#e6a2b8"
    },
    {
        type: "tulip",
        x: 278,
        y: 114,
        rotation: 26,
        light: "#f3d2ff",
        dark: "#b982c8"
    },
    {
        type: "lily",
        x: 90,
        y: 168,
        rotation: -17,
        light: "#fff9ea",
        dark: "#e6b7b4"
    },
    {
        type: "rose",
        x: 170,
        y: 135,
        rotation: 8,
        light: "#ffadc8",
        dark: "#c74977"
    },
    {
        type: "rose",
        x: 252,
        y: 171,
        rotation: 14,
        light: "#f9d2d9",
        dark: "#d77d9c"
    },
    {
        type: "tulip",
        x: 120,
        y: 208,
        rotation: -12,
        light: "#ffe1eb",
        dark: "#ec83a5"
    },
    {
        type: "lily",
        x: 218,
        y: 212,
        rotation: 12,
        light: "#fff7f7",
        dark: "#dc9ab5"
    }
];

function createStem(flower) {
    const stem = document.createElement("div");
    stem.className = "stem";

    const endX = 170;
    const endY = 340;

    const dx = endX - flower.x;
    const dy = endY - flower.y;

    const length = Math.hypot(dx, dy);
    const angle = -Math.atan2(dx, dy) * (180 / Math.PI);

    stem.style.left = `${flower.x / 340 * 100}%`;
    stem.style.top = `${flower.y / 400 * 100}%`;
    stem.style.height = `${length / 400 * 100}%`;
    stem.style.transform = `rotate(${angle}deg)`;

    flowerGroup.appendChild(stem);

    const leaf = document.createElement("div");

    leaf.className = Math.random() > 0.5
        ? "leaf right"
        : "leaf";

    leaf.style.left = `${(flower.x + dx * 0.4) / 340 * 100}%`;
    leaf.style.top = `${(flower.y + dy * 0.4) / 400 * 100}%`;

    flowerGroup.appendChild(leaf);
}

function createPetal(parent, angle, inner = false) {
    const petal = document.createElement("span");

    petal.className = inner ? "petal inner" : "petal";
    petal.style.setProperty("--angle", `${angle}deg`);

    parent.appendChild(petal);
}

function createCenter(parent) {
    const center = document.createElement("span");
    center.className = "center";

    parent.appendChild(center);
}

function createFlower(flower, index) {
    const element = document.createElement("div");

    element.className = `flower ${flower.type}`;

    element.style.left = `${flower.x / 340 * 100}%`;
    element.style.top = `${flower.y / 400 * 100}%`;

    element.style.setProperty("--light", flower.light);
    element.style.setProperty("--dark", flower.dark);
    element.style.setProperty("--rotation", `${flower.rotation}deg`);
    element.style.setProperty("--delay", `${index * 0.035}s`);

    if (flower.type === "tulip") {
        for (let i = 0; i < 3; i++) {
            createPetal(element, 0);
        }
    }

    if (flower.type === "rose") {
        for (let i = 0; i < 8; i++) {
            createPetal(element, i * 45);
        }

        for (let i = 0; i < 6; i++) {
            createPetal(element, i * 60 + 25, true);
        }

        createCenter(element);
    }

    if (flower.type === "lily") {
        for (let i = 0; i < 6; i++) {
            createPetal(element, i * 60);
        }

        createCenter(element);
    }

    flowerGroup.appendChild(element);
}

// Add all stems first so they remain behind the flowers.

flowers.forEach(createStem);

// Small decorative white flowers.

for (let i = 0; i < 12; i++) {
    const smallFlower = document.createElement("span");

    smallFlower.className = "flower baby-flower";

    smallFlower.style.left = `${12 + Math.random() * 76}%`;
    smallFlower.style.top = `${20 + Math.random() * 35}%`;

    smallFlower.style.setProperty("--rotation", "0deg");
    smallFlower.style.setProperty("--delay", `${Math.random() * 0.3}s`);

    flowerGroup.appendChild(smallFlower);
}

// Add main flowers.

flowers.forEach(createFlower);

// Star burst animation.

function createSparkles() {
    const symbols = ["✦", "✧", "★", "♡", "✷"];

    const colors = [
        "#e9a54c",
        "#ffffff",
        "#ec8eb4",
        "#db79a2"
    ];

    for (let i = 0; i < 35; i++) {
        const star = document.createElement("span");

        star.className = "sparkle";
        star.textContent = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        const angle = Math.random() * Math.PI * 2;
        const distance = 70 + Math.random() * 150;

        star.style.setProperty("--x", `${25 + Math.random() * 50}%`);
        star.style.setProperty("--y", `${15 + Math.random() * 35}%`);

        star.style.setProperty(
            "--move-x",
            `${Math.cos(angle) * distance}px`
        );

        star.style.setProperty(
            "--move-y",
            `${Math.sin(angle) * distance - 60}px`
        );

        star.style.setProperty(
            "--color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        star.style.setProperty("--size", `${12 + Math.random() * 17}px`);
        star.style.setProperty("--delay", `${Math.random() * 0.3}s`);

        sparkles.appendChild(star);

        setTimeout(() => star.remove(), 1900);
    }
}

// Tap the bouquet to make flowers pop up.

bouquet.addEventListener("click", () => {
    bouquet.classList.add("bloom");

    createSparkles();

    bouquet.setAttribute("aria-label", "Blooming flowers");
    tapHint.textContent = "♡ These flowers are for you ♡";
    tapHint.style.animation = "none";
});

// Open the surprise letter.

giftButton.addEventListener("click", () => {
    bouquet.classList.add("bloom");
    createSparkles();
    letterModal.showModal();
});

// Close the letter.

closeButton.addEventListener("click", () => {
    letterModal.close();
});

letterModal.addEventListener("click", (event) => {
    if (event.target === letterModal) {
        letterModal.close();
    }
});

// Floating hearts and stars in the background.

const backgroundParticles = document.getElementById("backgroundParticles");

for (let i = 0; i < 22; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent = ["♡", "✦", "✧"][
        Math.floor(Math.random() * 3)
    ];

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${10 + Math.random() * 15}px`;
    particle.style.setProperty("--duration", `${7 + Math.random() * 8}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 15}s`);

    backgroundParticles.appendChild(particle);
}
