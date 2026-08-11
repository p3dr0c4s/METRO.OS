/* =========================================
   METRO.OS
   JAVASCRIPT
   ========================================= */

const metroLines = {
    1: {
        name: "Linha 01",
        route: "Central → Norte",
        status: "OPERACIONAL",
        trains: 7,
        passengers: "18.420",
        incidents: 1,
        color: "blue"
    },
    2: {
        name: "Linha 02",
        route: "Oeste → Leste",
        status: "OPERACIONAL",
        trains: 5,
        passengers: "13.802",
        incidents: 0,
        color: "green"
    },
    3: {
        name: "Linha 03",
        route: "Sul → Central",
        status: "OPERACIONAL",
        trains: 6,
        passengers: "21.144",
        incidents: 1,
        color: "red"
    },
    4: {
        name: "Linha 04",
        route: "Aeroporto → Central",
        status: "ATRASOS",
        trains: 4,
        passengers: "16.927",
        incidents: 2,
        color: "yellow"
    },
    5: {
        name: "Linha 05",
        route: "Industrial → Norte",
        status: "OPERACIONAL",
        trains: 5,
        passengers: "11.302",
        incidents: 0,
        color: "purple"
    },
    6: {
        name: "Linha 06",
        route: "Centro → Universitária",
        status: "OPERACIONAL",
        trains: 4,
        passengers: "9.811",
        incidents: 0,
        color: "orange"
    }
};

const stationData = {
    Norte: {
        status: "● OPERACIONAL",
        capacity: "62%",
        train: "03 min",
        lines: "01, 03",
        incidents: "0"
    },
    Oeste: {
        status: "● OPERACIONAL",
        capacity: "48%",
        train: "05 min",
        lines: "02",
        incidents: "0"
    },
    Central: {
        status: "● OPERACIONAL",
        capacity: "74%",
        train: "02 min",
        lines: "01, 03, 04",
        incidents: "1"
    },
    Leste: {
        status: "● OPERACIONAL",
        capacity: "53%",
        train: "04 min",
        lines: "02, 05",
        incidents: "0"
    },
    Sul: {
        status: "● OPERACIONAL",
        capacity: "81%",
        train: "06 min",
        lines: "03",
        incidents: "1"
    },
    Terminal: {
        status: "⚠ ATENÇÃO",
        capacity: "91%",
        train: "08 min",
        lines: "04, 06",
        incidents: "2"
    }
};

const incidentFeed = [
    {
        line: 4,
        type: "warning",
        icon: "⚠",
        title: "Linha 04 com atrasos",
        time: "6 minutos atrás",
        message: "Evento operacional não especificado."
    },
    {
        line: 0,
        type: "danger",
        icon: "!",
        title: "Estação Central",
        time: "14 minutos atrás",
        message: "Lotação acima do nível recomendado."
    },
    {
        line: 0,
        type: "info",
        icon: "i",
        title: "Sistema atualizado",
        time: "31 minutos atrás",
        message: "Nenhuma ação necessária."
    }
];

const state = {
    selectedLine: "all",
    notifications: []
};

function atualizarRelogio() {
    const agora = new Date();
    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = `${horas}:${minutos}:${segundos}`;
    }
}

function showNotification(message, type = "info") {
    const stack = document.getElementById("notificationStack");

    if (!stack) {
        return;
    }

    const item = document.createElement("div");
    item.className = `notification ${type}`;
    item.textContent = message;

    stack.appendChild(item);

    setTimeout(() => {
        item.classList.add("hidden");
        setTimeout(() => item.remove(), 300);
    }, 2400);
}

function updateLineDetail() {
    const title = document.getElementById("detailLineTitle");
    const status = document.getElementById("detailLineStatus");
    const route = document.getElementById("detailLineRoute");
    const trains = document.getElementById("detailLineTrains");
    const passengers = document.getElementById("detailLinePassengers");
    const incidents = document.getElementById("detailLineIncidents");

    if (!title || !status || !route || !trains || !passengers || !incidents) {
        return;
    }

    if (state.selectedLine === "all") {
        title.textContent = "Todas as linhas";
        status.textContent = "VISÃO GERAL";
        route.textContent = "Rede completa";
        trains.textContent = "31";
        passengers.textContent = "91.406";
        incidents.textContent = "4";
        return;
    }

    const line = metroLines[state.selectedLine];

    if (!line) {
        return;
    }

    title.textContent = line.name;
    status.textContent = line.status;
    route.textContent = line.route;
    trains.textContent = String(line.trains);
    passengers.textContent = line.passengers;
    incidents.textContent = String(line.incidents);

    status.classList.remove("online", "attention");
    status.classList.add(line.status === "ATRASOS" ? "attention" : "online");
}

function updateMapFilter() {
    const map = document.querySelector(".metro-map");
    const cards = document.querySelectorAll(".line-card");
    const stations = document.querySelectorAll(".station");

    if (map) {
        map.dataset.line = state.selectedLine;
    }

    cards.forEach((card) => {
        const isVisible = state.selectedLine === "all" || card.dataset.line === state.selectedLine;
        const isActive = state.selectedLine !== "all" && card.dataset.line === state.selectedLine;
        card.style.display = isVisible ? "flex" : "none";
        card.classList.toggle("is-active", isActive);
    });

    stations.forEach((station) => {
        const selected = station.dataset.lines || "";
        const lines = selected.split(",").map((item) => item.trim());
        const visible = state.selectedLine === "all" || lines.includes(state.selectedLine);
        const isActive = state.selectedLine !== "all" && lines.includes(state.selectedLine);
        station.style.display = visible ? "flex" : "none";
        station.classList.toggle("is-active", isActive);
    });

    const activeButton = document.querySelector(`.filter-button[data-line="${state.selectedLine}"]`);
    const buttons = document.querySelectorAll(".filter-button");
    buttons.forEach((button) => button.classList.toggle("active", button === activeButton));

    if (state.selectedLine === "all") {
        map?.setAttribute("data-line", "all");
    }
}

function renderAlertList() {
    const alertList = document.getElementById("alertList");

    if (!alertList) {
        return;
    }

    const filtered = state.selectedLine === "all"
        ? incidentFeed
        : incidentFeed.filter((item) => item.line === Number(state.selectedLine) || item.line === 0);

    if (!filtered.length) {
        alertList.innerHTML = `
            <div class="alert empty-state">
                <div class="alert-icon blue">✓</div>
                <div>
                    <strong>Sem incidentes nesta linha</strong>
                    <span>Monitoramento estável</span>
                    <p>Não há ocorrências registradas para este filtro.</p>
                </div>
            </div>
        `;
        return;
    }

    alertList.innerHTML = filtered
        .map((alert) => {
            const iconClass = alert.type === "warning" ? "yellow" : alert.type === "danger" ? "red" : "blue";
            return `
                <div class="alert">
                    <div class="alert-icon ${iconClass}">${alert.icon}</div>
                    <div>
                        <strong>${alert.title}</strong>
                        <span>${alert.time}</span>
                        <p>${alert.message}</p>
                    </div>
                </div>
            `;
        })
        .join("");
}

function setupClock() {
    setInterval(atualizarRelogio, 1000);
    atualizarRelogio();
}

function setupRefreshButton() {
    const refreshButton = document.getElementById("refreshButton");

    if (!refreshButton) {
        return;
    }

    refreshButton.addEventListener("click", () => {
        refreshButton.textContent = "↻ Atualizando...";

        setTimeout(() => {
            refreshButton.textContent = "✓ Atualizado";
            showNotification("Dados da rede atualizados.", "info");

            setTimeout(() => {
                refreshButton.textContent = "↻ Atualizar";
            }, 1500);
        }, 700);
    });
}

function setupTrainSpeedSimulation() {
    const speeds = document.querySelectorAll(".train-speed");

    setInterval(() => {
        speeds.forEach((speed) => {
            if (speed.classList.contains("warning")) {
                const novaVelocidade = Math.floor(Math.random() * 8) + 18;
                speed.textContent = `${novaVelocidade} km/h`;
            }
        });
    }, 4000);
}

function setupStationDetails() {
    const stationButtons = document.querySelectorAll(".station");

    stationButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const stationName = button.dataset.station;
            const station = stationData[stationName];

            if (!station) {
                return;
            }

            const stationTitle = document.getElementById("stationTitle");
            const stationStatus = document.getElementById("stationStatus");
            const stationCapacity = document.getElementById("stationCapacity");
            const stationTrain = document.getElementById("stationTrain");
            const stationLines = document.getElementById("stationLines");
            const stationIncidents = document.getElementById("stationIncidents");
            const stationInfo = document.getElementById("stationInfo");

            if (!stationTitle || !stationStatus || !stationCapacity || !stationTrain || !stationLines || !stationIncidents || !stationInfo) {
                return;
            }

            stationTitle.textContent = `Estação ${stationName}`;
            stationStatus.textContent = station.status;
            stationCapacity.textContent = station.capacity;
            stationTrain.textContent = station.train;
            stationLines.textContent = station.lines;
            stationIncidents.textContent = station.incidents;
            stationInfo.classList.add("visible");

            if (station.status.includes("ATENÇÃO")) {
                stationStatus.style.color = "var(--yellow)";
                stationStatus.style.background = "rgba(250, 204, 21, 0.1)";
            } else {
                stationStatus.style.color = "var(--green)";
                stationStatus.style.background = "rgba(34, 197, 94, 0.1)";
            }

            showNotification(`Estação ${stationName} selecionada.`, "info");
        });
    });
}

function setupMapTrain() {
    const mapTrain = document.getElementById("mapTrain");

    if (!mapTrain) {
        return;
    }

    let trainPosition = 20;

    setInterval(() => {
        trainPosition += 10;

        if (trainPosition > 80) {
            trainPosition = 20;
        }

        mapTrain.style.left = `${trainPosition}%`;
    }, 3000);
}

function setupLineFilter() {
    const filterButtons = document.querySelectorAll(".filter-button");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            state.selectedLine = button.dataset.line || "all";
            updateMapFilter();
            updateLineDetail();
            renderAlertList();
            showNotification(state.selectedLine === "all" ? "Filtro: todas as linhas" : `Filtro: ${metroLines[state.selectedLine].name}`, "info");
        });
    });

    updateMapFilter();
    updateLineDetail();
    renderAlertList();
}

function setupClickableTrains() {
    const trainButtons = document.querySelectorAll(".train");

    trainButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const trainName = button.dataset.train;
            const lineMatch = button.querySelector("strong")?.textContent || "Linha";
            showNotification(`${trainName} selecionado em ${lineMatch}.`, "info");
            button.classList.add("active");

            setTimeout(() => {
                button.classList.remove("active");
            }, 800);
        });
    });
}

function setupSearch() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", (event) => {
        const query = event.target.value.trim().toLowerCase();
        const stationButtons = document.querySelectorAll(".station");
        const trainButtons = document.querySelectorAll(".train");

        document.querySelectorAll(".search-hit").forEach((item) => item.classList.remove("search-hit"));

        if (!query) {
            return;
        }

        let found = false;

        stationButtons.forEach((button) => {
            const stationName = (button.dataset.station || "").toLowerCase();
            if (stationName.includes(query)) {
                button.classList.add("search-hit");
                found = true;
                button.scrollIntoView({ behavior: "smooth", block: "center" });
                showNotification(`Estação encontrada: ${button.dataset.station}.`, "info");
            }
        });

        trainButtons.forEach((button) => {
            const trainName = (button.dataset.train || "").toLowerCase();
            if (trainName.includes(query)) {
                button.classList.add("search-hit");
                found = true;
                button.scrollIntoView({ behavior: "smooth", block: "center" });
                showNotification(`Trem encontrado: ${button.dataset.train}.`, "info");
            }
        });

        if (!found) {
            showNotification("Nenhum resultado encontrado.", "warning");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupClock();
    setupRefreshButton();
    setupTrainSpeedSimulation();
    setupStationDetails();
    setupMapTrain();
    setupLineFilter();
    setupClickableTrains();
    setupSearch();

    console.log("🚇 METRO.OS iniciado.");
    console.log("⚠️ Todos os sistemas operacionais.");
    console.log("🧑‍💻 Nenhum passageiro foi consultado.");
});
