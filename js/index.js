console.log("Pagina geladen: " + document.title);

const plaatjes = document.querySelectorAll("img");

plaatjes.forEach((img) => {
    img.addEventListener("mouseenter", () => {
        console.log("Gebruiker hovert over plaatje: " + img.alt);
    });
});

const links = document.querySelectorAll("a");

links.forEach((link) => {
    link.addEventListener("click", () => {
        console.log("Gebruiker klikt op link: " + link.textContent.trim());
    });
});

const welkom = document.getElementById("welkom");

if (welkom) {
    const uur = new Date().getHours();
    let groet = "Goedenacht";

    if (uur >= 6 && uur < 12) {
        groet = "Goedemorgen";
    } else if (uur >= 12 && uur < 18) {
        groet = "Goedemiddag";
    } else if (uur >= 18) {
        groet = "Goedeavond";
    }

    welkom.textContent = groet + "! Welkom op mijn portfolio.";
    console.log("Begroeting: " + groet);
}

const countdown = document.getElementById("countdown");

function updateCountdown() {
    const nu = new Date();
    let kerst = new Date(nu.getFullYear(), 11, 25);

    if (nu > kerst) {
        kerst = new Date(nu.getFullYear() + 1, 11, 25);
    }

    const verschil = kerst - nu;
    const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
    const uren = Math.floor((verschil / (1000 * 60 * 60)) % 24);
    const minuten = Math.floor((verschil / (1000 * 60)) % 60);
    const seconden = Math.floor((verschil / 1000) % 60);

    countdown.textContent = "Nog " + dagen + " dagen, " + uren + " uur, " + minuten + " minuten en " + seconden + " seconden tot Kerst!";
}

if (countdown) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

const menuKnop = document.getElementById("menu-btn");
const menu = document.querySelector("header ul");

if (menuKnop && menu) {
    menuKnop.addEventListener("click", () => {
        menu.classList.toggle("open");
        console.log("Menu open: " + menu.classList.contains("open"));
    });
}

const themaKnop = document.getElementById("theme-btn");

if (themaKnop) {
    themaKnop.addEventListener("click", () => {
        console.log("Thema veranderd naar: " + themaKnop.textContent);
    });
}


