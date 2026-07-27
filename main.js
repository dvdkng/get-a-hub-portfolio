import Panzoom from '@panzoom/panzoom';

const area = document.querySelector(".area");
const viewport = document.querySelector('.viewport');

const init = () => {
  renderAreaItems();
}

const panzoom = Panzoom(area, {
  maxScale: 2.5,
  minScale: 0.1,
  duration: "200s",
  startScale: 0.4,
  startX: -3000,
  startY: -2000
});

viewport.addEventListener('pointerdown', panzoom.handlePointerDown);
viewport.addEventListener('wheel', panzoom.zoomWithWheel);


const renderAreaItems = () => {
  document.querySelectorAll('.item').forEach(el => {
    const left = el.getAttribute('left');
    const top = el.getAttribute('top');
    const rotate = el.getAttribute('rotate') || 0;

    if (left) el.style.left = `${left}px`;
    if (top) el.style.top = `${top}px`;
    if (rotate) el.style.transform = `rotate(${rotate}deg)`;
  });
}

const camera = document.getElementById("camera");
const photos = document.getElementById("photos");
camera.addEventListener("click", () => {
  photos.classList.toggle("active");
  photos.classList.contains("active") && new Audio("audio/camera.mp3").play();
})
const taperecorder = document.getElementById("taperecorder");

const soundEffect = new Audio("audio/taperecorder.mp3");
const music = new Audio("./audio/music.mp3");

music.loop = true;

taperecorder.addEventListener("click", () => {
  soundEffect.currentTime = 0;
  soundEffect.play();
  taperecorder.classList.toggle("active");
  const isActive = taperecorder.classList.contains("active");
  const img = taperecorder.querySelector("img");
  if (isActive) {
    img.setAttribute("src", "/assets/Taperecorder-active.png");
    music.play();
  } else {
    img.setAttribute("src", "/assets/Taperecorder.png");
    music.pause();
    music.currentTime = 0;
  }
});

const overlayList = {
  diary: "Diary-content.png",
  passport: "Passport-content.png",
  foto1: "Foto 1-big.png",
  foto2: "Foto 2-big.png",
  foto3: "Foto 3-big.png",
  foto4: "Foto 4-big.png",
  todos: "TODOs-big.png",
  aboutme: "About me-big.png",
  dailyroutine: "Daily Routine-big.png",
};

const overlay = document.getElementById("overlay");
const overlayImage = document.getElementById("overlay-image");

Object.keys(overlayList).forEach(key => {
  const element = document.getElementById(key);

  if (element) {
    element.addEventListener("click", () => {
      overlayImage.src = `/assets/${overlayList[key]}`;
      overlay.classList.add("active");
    });
  }
});

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    overlay.classList.remove("active");
    setTimeout(() => {
      if (!overlay.classList.contains("active")) {
        overlayImage.src = "";
      }
    }, 300);
  }
});

const cookie = document.getElementById("cookie");
cookie.addEventListener("click", () => {
  new Audio("audio/eat.mp3").play();
  cookie.classList.add("shake");

  setTimeout(() => {
    cookie.classList.remove("shake");
  }, 1500);
})

const key = document.getElementById("key");
key.addEventListener("click", () => {
  key.classList.add("hidden");
  key.classList.contains("hidden") && new Audio("audio/swoosh.mp3").play()

  setTimeout(() => {
    key.classList.remove("hidden");
  }, 2500);
})

// --- RPG Dialog Logik mit Schreibmaschinen-Effekt ---

const dialogLines = [
  "Psst... hi, ich bins! :D",
  "Sooo schön, dass du da bist! Ich hab mich schon riesig darauf gefreut, dich endlich kennenzulernen. :^)",
  "Ich hab noch kein Namen bitte gib hier mein neu'n Namen ein ...",
  "Hahaha spass, du hast noch bisschen Zeit um dir ein Namen auszusuchen ;)",
  "Hier kannst du mich besser kennen lernen ... :3",
  "Klick dich ruhig durch meine Sachen und schau dich um! :-)",
  "Und vergiss nicht: Falls es dir mal schlecht geht, bin ich immer da. Viel Spaß! :D"
];

let currentLine = 0;
let currentCharIndex = 0;
let typingInterval = null;
let isTyping = false;
const typingSpeed = 35; // Tempo in Millisekunden pro Buchstabe (35ms ist ideal für RPGs)

const dialogOverlay = document.getElementById("dialog-overlay");
const dialogText = document.getElementById("dialog-text");

function typeWriter(text) {
  dialogText.innerText = "";
  currentCharIndex = 0;
  isTyping = true;

  clearInterval(typingInterval);

  typingInterval = setInterval(() => {
    if (currentCharIndex < text.length) {
      dialogText.innerText += text.charAt(currentCharIndex);
      currentCharIndex++;
    } else {
      clearInterval(typingInterval);
      isTyping = false;
    }
  }, typingSpeed);
}

if (dialogText) {
  typeWriter(dialogLines[currentLine]);
}

if (dialogOverlay) {
  dialogOverlay.addEventListener("click", () => {
    if (isTyping) {
      clearInterval(typingInterval);
      dialogText.innerText = dialogLines[currentLine];
      isTyping = false;
      return;
    }

    currentLine++;

    if (currentLine < dialogLines.length) {
      typeWriter(dialogLines[currentLine]);
    } else {
      dialogOverlay.classList.add("hidden");

      setTimeout(() => {
        dialogOverlay.style.display = "none";
      }, 600);
    }
  });
}

init();