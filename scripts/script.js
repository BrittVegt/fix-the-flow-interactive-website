// INTERACTIE: Op de kaart komy een stipje die je kan aanklikken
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

bolletje.addEventListener('click', function () {
// de opdracht
  opdrachtTekst.textContent = opdrachten[huidigeIndex];

// volgende
  huidigeIndex = (huidigeIndex + 1) % opdrachten.length;
});