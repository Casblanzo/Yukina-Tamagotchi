let hunger = 100;
let happiness = 100;
let energy = 100;
let isSleeping = false;

const petContainer = document.getElementById('pet-container');
const tongue = document.getElementById('tongue');
const msg = document.getElementById('message');
const btnSleep = document.getElementById('btn-sleep');

// Ciclo di vita ogni 4 secondi per non essere troppo punitivo
setInterval(() => {
    if (!isSleeping) {
        updateStats(-3, -2, -1);
        checkStatus();
    } else {
        updateStats(-1, 0, 10);
        if (energy >= 100) sleepToggle(); // Si sveglia da solo se carico
    }
    draw();
}, 4000);

function updateStats(h, ha, e) {
    hunger = Math.min(100, Math.max(0, hunger + h));
    happiness = Math.min(100, Math.max(0, happiness + ha));
    energy = Math.min(100, Math.max(0, energy + e));
}

function feed() {
    if (isSleeping || hunger >= 100) return;
    updateStats(25, 5, 0);
    msg.innerText = "Gnam! Buono il caciocavallo!";
    animatePet();
    draw();
}

function play() {
    if (isSleeping) return;
    if (energy < 20) {
        msg.innerText = "Troppo stanca per correre...";
        return;
    }
    updateStats(-15, 30, -20);
    msg.innerText = "Bau bau! Sono Yukina e adoro la pallina!";
    tongue.style.display = "block"; // Mostra la lingua quando gioca
    setTimeout(() => tongue.style.display = "none", 1000);
    animatePet();
    draw();
}

function sleepToggle() {
    isSleeping = !isSleeping;
    if (isSleeping) {
        petContainer.classList.add('sleeping');
        msg.innerText = "Zzzzz...";
        btnSleep.innerText = "SVEGLIA";
    } else {
        petContainer.classList.remove('sleeping');
        msg.innerText = "Buongiorno Faustina!";
        btnSleep.innerText = "NANNA";
    }
    draw();
}

function checkStatus() {
    if (hunger <= 0 || energy <= 0) {
        petContainer.classList.add('dead');
        msg.innerText = "OK, GAME OVER";
    } else if (hunger < 35) {
        msg.innerText = "Ho fame Faustinaaaa!";
    } else if (happiness < 35) {
        msg.innerText = "Mi annoio...";
    }
}

function draw() {
    document.getElementById('hunger').innerText = Math.floor(hunger);
    document.getElementById('happiness').innerText = Math.floor(happiness);
    document.getElementById('energy').innerText = Math.floor(energy);
}

function animatePet() {
    petContainer.classList.remove('bounce');
    void petContainer.offsetWidth; // Trigger reflow per riavviare animazione
    petContainer.classList.add('bounce');
}
