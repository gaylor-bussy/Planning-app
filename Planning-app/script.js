let currentDate = new Date();
function renderPlanning(){

// ===== SELECTION =====
const table = document.getElementById("planning");
const thead = table.querySelector("thead");
const tbody = table.querySelector("tbody");

 // nettoyage
  thead.innerHTML = "";
  tbody.innerHTML = "";

// ===== DATE ACTUELLE =====

const year = currentDate.getFullYear();
const month = currentDate.getMonth();

// ===== MOIS EN TEXTE =====
const months = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

// ===== TITRE =====
const title = document.getElementById("title");
title.textContent = `Planning - ${months[month]} ${year}`;

// ===== NOMBRE DE JOURS =====
const days = new Date(year, month + 1, 0).getDate();

// ===== EMPLOYÉS (fake pour l'instant) =====
const employees = ["Lisa", "Laura", "Axel"];

// ===== HEADER (jours) =====
const headerRow = document.createElement("tr");

// première cellule (Nom)
const nameHeader = document.createElement("th")
nameHeader.textContent = "Nom";
headerRow.appendChild(nameHeader);

// jours du mois
for (let i = 1; i <= days; i++) {
  const th = document.createElement("th");
  th.textContent = i.toString().padStart(2, "0");
  headerRow.appendChild(th);
}

thead.appendChild(headerRow);

// ===== LIGNES EMPLOYÉS =====
employees.forEach(emp => {
  const row = document.createElement("tr");

  // nom employé
  const nameCell = document.createElement("td");
  nameCell.textContent = emp;
  row.appendChild(nameCell);

  // cases jours
  for (let i = 1; i <= days; i++) {
    const cell = document.createElement("td");
    row.appendChild(cell);
  }

  tbody.appendChild(row);
});
};
renderPlanning();

document.getElementById("next").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderPlanning();
});

document.getElementById("prev").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderPlanning();
});