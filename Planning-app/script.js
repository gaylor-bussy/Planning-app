let currentDate = new Date();
const employees = ["Julie", "Laura", "Axel"];
const filter = document.getElementById("filter");
const compactViewToggle = document.getElementById("compact-view-toggle");
const coworkersToggle = document.getElementById("coworkers-toggle");
let showCoworkers = false;

// ===== FONCTION POUR METTRE A JOUR UNE CELLULE =====
function updateCell(cell, value) {

  if (value === "P") {
    cell.dataset.state = "work";
    cell.textContent = "P";
    cell.className = "work";

  } else if (value === "OFF") {
    cell.dataset.state = "off";
    cell.textContent = "OFF";
    cell.className = "off";

  } else if (value === "URG") {
    cell.dataset.state = "leave";
    cell.textContent = "URG";
    cell.className = "leave";

  } else if (value === "DEM") {
    cell.dataset.state = "request";
    cell.textContent = "DEM";
    cell.className = "request";

  } else {
    cell.dataset.state = "empty";
    cell.textContent = "";
    cell.className = "";
  }
}

// ===== MENU =====
const menu = document.getElementById("menu");

function applyCompactView() {
  const headerCells = document.querySelectorAll("#planning thead th");
  const rows = document.querySelectorAll("#planning tbody tr");

  headerCells.forEach((cell, index) => {
    cell.style.display = "";
  });

  rows.forEach(row => {
    row.querySelectorAll("td").forEach(cell => {
      cell.style.display = "";
    });
  });

  if (!compactViewToggle.checked || filter.value === "all") {
    return;
  }

  const visibleDayIndexes = new Set();
  const selectedName = filter.value;
  const selectedRow = Array.from(rows).find(row => row.children[0].textContent === selectedName);

  if (!selectedRow) {
    return;
  }

  const selectedWorkedDays = new Set();

  selectedRow.querySelectorAll("td").forEach((cell, index) => {
    if (index === 0) return;

    if (cell.dataset.state === "work") {
      selectedWorkedDays.add(index);
      visibleDayIndexes.add(index);
    }
  });

  if (showCoworkers) {
    rows.forEach(row => {
      if (row === selectedRow || row.style.display === "none") {
        return;
      }

      row.querySelectorAll("td").forEach((cell, index) => {
        if (index === 0) return;

        if (selectedWorkedDays.has(index) && cell.dataset.state === "work") {
          visibleDayIndexes.add(index);
        }
      });
    });
  }

  if (visibleDayIndexes.size === 0) {
    return;
  }

  headerCells.forEach((cell, index) => {
    if (index === 0) return;

    cell.style.display = visibleDayIndexes.has(index) ? "" : "none";
  });

  rows.forEach(row => {
    row.querySelectorAll("td").forEach((cell, index) => {
      if (index === 0) return;

      cell.style.display = visibleDayIndexes.has(index) ? "" : "none";
    });
  });
}

function applyFilter() {
  const selected = filter.value;
  const rows = document.querySelectorAll("#planning tbody tr");

  if (selected === "all") {
    rows.forEach(row => {
      row.style.display = "";
      row.classList.remove("selected-row");
    });
    applyCompactView();
    return;
  }

  let selectedRow = null;

  rows.forEach(row => {
    if (row.children[0].textContent === selected) {
      selectedRow = row;
    }
  });

  if (!selectedRow) {
    applyCompactView();
    return;
  }

  const selectedWorkedDays = [];

  selectedRow.querySelectorAll("td").forEach((cell, index) => {
    if (index === 0) return;

    if (cell.dataset.state === "work") {
      selectedWorkedDays.push(index);
    }
  });

  rows.forEach(row => {
    const name = row.children[0].textContent;

    if (name === selected) {
      row.style.display = "";
      row.classList.add("selected-row");
      return;
    }

    row.classList.remove("selected-row");

    if (!showCoworkers) {
      row.style.display = "none";
      return;
    }

    let shared = false;

    row.querySelectorAll("td").forEach((cell, index) => {
      if (selectedWorkedDays.includes(index) && cell.dataset.state === "work") {
        shared = true;
      }
    });

    row.style.display = shared ? "" : "none";
  });

  applyCompactView();
}

// clic sur une option
document.querySelectorAll("#menu div").forEach(option => {
  option.addEventListener("click", () => {
    const value = option.dataset.value;

    if (window.selectedCell) {
      updateCell(window.selectedCell, value);
      applyFilter();
    }

    menu.style.display = "none";
  });
});

// fermer menu si clic ailleurs
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) {
    menu.style.display = "none";
  }
});

// ===== RENDER =====
function renderPlanning() {

  const table = document.getElementById("planning");
  const thead = table.querySelector("thead");
  const tbody = table.querySelector("tbody");

  thead.innerHTML = "";
  tbody.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const months = [
    "Janvier", "Fevrier", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Aout", "Septembre", "Octobre", "Novembre", "Decembre"
  ];

  const weekDays = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  const days = new Date(year, month + 1, 0).getDate();

  generateFilter(employees);

  const title = document.getElementById("title");
  title.textContent = `Planning - ${months[month]} ${year}`;

  // HEADER
  const headerRow = document.createElement("tr");
  const nameHeader = document.createElement("th");
  nameHeader.textContent = "Nom";
  headerRow.appendChild(nameHeader);

  for (let day = 1; day <= days; day++) {
    const th = document.createElement("th");
    const dateObj = new Date(year, month, day);
    const dayName = weekDays[dateObj.getDay()];

    th.textContent = `${dayName} ${day.toString().padStart(2, "0")}`;
    headerRow.appendChild(th);
  }

  thead.appendChild(headerRow);

  // LIGNES
  employees.forEach((employee) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = employee;
    row.appendChild(nameCell);

    for (let day = 1; day <= days; day++) {
      const cell = document.createElement("td");
      cell.dataset.state = "empty";

      // clic -> ouvre menu
      cell.addEventListener("click", (e) => {
        e.stopPropagation();

        menu.style.display = "block";
        menu.style.left = e.pageX + "px";
        menu.style.top = e.pageY + "px";

        window.selectedCell = cell;
      });

      row.appendChild(cell);
    }

    tbody.appendChild(row);
  });

  applyFilter();
}

// ===== NAVIGATION =====
renderPlanning();

document.getElementById("next").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderPlanning();
});

document.getElementById("prev").addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderPlanning();
});

filter.addEventListener("change", applyFilter);
compactViewToggle.addEventListener("change", applyFilter);
coworkersToggle.addEventListener("click", () => {
  showCoworkers = !showCoworkers;
  coworkersToggle.classList.toggle("active", showCoworkers);
  applyFilter();
});

function generateFilter(employeeList) {
  const currentValue = filter.value;

  filter.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Tous";
  filter.appendChild(allOption);

  employeeList.forEach(emp => {
    const option = document.createElement("option");
    option.value = emp;
    option.textContent = emp;
    filter.appendChild(option);
  });

  const employeeExists = employeeList.includes(currentValue);
  filter.value = employeeExists ? currentValue : "all";
}
