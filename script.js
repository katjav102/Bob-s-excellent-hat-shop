let knop2 = document.querySelector("#knop2");
let mySubtotalButton = document.querySelector("#mySubtotal");
let naamInput = document.querySelector("#naam");
let welkomTitel = document.querySelector("#welkomTitel");
let blackbox = document.querySelector("#blackbox");
let bluebox = document.querySelector("#bluebox");
let whitebox = document.querySelector("#whitebox");
let tekstbasis = document.querySelector("#tekstbasis");
let mask = document.querySelector("#mask");
let popup = document.querySelector("#popup");
let naam = document.querySelector("#naam");
let kleurGekozen = false;

function leesInput() {
    welkomTitel.textContent = naamInput.value; // Pas de inhoud van welkomTitel aan met de waarde uit het inputveld
}

knop2.addEventListener("click", leesInput);

function veranderPet(event) {
    if (event.target.id === "blackbox") {
        tekstbasis.style.backgroundImage = "url('images/black.png')";
    } else if (event.target.id === "bluebox") {
        tekstbasis.style.backgroundImage = "url('images/blue.png')";
    } else if (event.target.id === "whitebox") {
        tekstbasis.style.backgroundImage = "url('images/white.png')";
    }
    kleurGekozen = true;
}

document.querySelectorAll(".colorbox").forEach(function (button) {
    button.addEventListener("click", veranderPet);
});

function totaal() {
    let subtotaal = 0;

    if (naam.value === "") {
        popup.innerHTML = "Vul alstublieft uw naam in.";
    } else if (!kleurGekozen) {
        popup.innerHTML = "Kies alstublieft een hoedkleur.";
    } else {
        if (tekstbasis.style.backgroundImage.includes("blue.png")) {
            subtotaal = 45;
        } else if (tekstbasis.style.backgroundImage.includes("white.png")) {
            subtotaal = 55;
        } else {
            subtotaal = 35; // Standaard subtotaal voor zwarte pet
        }

        popup.innerHTML = "Uw subtotaal is " + subtotaal + " Euro.";
    }

    mask.style.display = "block"; // Zorg ervoor dat het mask wordt weergegeven
    popup.style.display = "block"; // Zorg ervoor dat de popup wordt weergegeven
}


mySubtotalButton.onclick = totaal;


function modalClose() {
    mask.style.display = "none";
}

popup.onclick = modalClose;
