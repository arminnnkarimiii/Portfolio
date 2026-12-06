// Begroeting
let welkom = document.getElementById("welkom");

if (welkom) {
    let uur = new Date().getHours();
    let groet = "Goedenacht";

    if (uur >= 6 && uur < 12) {
        groet = "Goedemorgen";
    } else if (uur >= 12 && uur < 18) {
        groet = "Goedemiddag";
    } else if (uur >= 18) {
        groet = "Goedenavond";
    }

    welkom.textContent = groet + "! Welkom op mijn portfolio.";
}

// Hamburgermenu
let menuKnop = document.getElementById("menu-btn");
let menu = document.getElementById("menu");

menuKnop.addEventListener("click", function () {
    menu.classList.toggle("open");
});

// Dark mode
let themaKnop = document.getElementById("theme-btn");

if (localStorage.getItem("thema") == "dark") {
    document.body.classList.add("dark");
}

themaKnop.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("thema", "dark");
    } else {
        localStorage.setItem("thema", "light");
    }
});
