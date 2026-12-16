
// INTERACTIE: Op de kaart komt een stipje die je kan aanklikken
// 1. Selecteer het bolletje + het tekstveld voor de opdracht
// 2. Wacht tot iemand op het bolletje klikt
// 3. Kies een nieuwe opdracht en toon 'm

let opdrachten = [
  "Vraag 1",
  "Vraag 2",
  "Vraag 3",
  "Vraag 4",
  "Vraag 5",
  "Vraag 6",
];

let bolletje = document.querySelector('.kaart-bolletje');
let opdrachtTekst = document.querySelector('.opdracht-tekst');

// welke opdracht is nu in beeld:
let huidigeIndex = 0;

if (bolletje && opdrachtTekst) {
  bolletje.addEventListener('click', function () {
    // de opdracht
    opdrachtTekst.textContent = opdrachten[huidigeIndex];

    // volgende
    huidigeIndex = (huidigeIndex + 1) % opdrachten.length;
  });
}


// OPDRACHTEN-KNOP: toont/verbergt het opdrachten-paneell

const opdrachtenKnop = document.getElementById('opdrachten-knop');
const opdrachtenPaneel = document.getElementById('opdrachten-paneel');

if (opdrachtenKnop && opdrachtenPaneel) {
  opdrachtenKnop.addEventListener('click', function () {
    const isOpen = !opdrachtenPaneel.hidden;

    opdrachtenPaneel.hidden = isOpen;
    opdrachtenKnop.setAttribute('aria-expanded', String(!isOpen));
  });
}