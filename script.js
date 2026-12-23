
const SECRET_PASSWORD = "2401";

// SCREEN NAVIGATION
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// PASSWORD LOCK
function unlockWebsite() {
  const enteredPassword = document.getElementById("passwordInput").value;
  const message = document.getElementById("passwordMessage");

  if (enteredPassword === SECRET_PASSWORD) {
    message.textContent = "Access granted! Welcome, birthday boy! 💜";

    setTimeout(() => {
      showScreen("homeScreen");
      updateCountdown();
    }, 600);
  } else {
    message.textContent = "Oops! Wrong date, Babes. Try again! 😝";
    document.getElementById("passwordInput").value = "";
  }
}

document.getElementById("passwordInput").addEventListener("keydown", event => {
  if (event.key === "Enter") unlockWebsite();
});

// BIRTHDAY COUNTDOWN
function updateCountdown() {
  const birthday = new Date(2027, 0, 24, 0, 0, 0).getTime();
  const now = Date.now();
  const difference = birthday - now;

  const message = document.getElementById("countdownMessage");

  if (difference <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    message.textContent =
      "IT'S YOUR BIRTHDAY, BABES! HAPPY BIRTHDAY! 🎂❤️";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");

  message.textContent =
    "Every second brings us closer to celebrating YOU! 💜";
}

updateCountdown();
setInterval(updateCountdown, 1000);

// BACKGROUND MUSIC
const ourSong = document.getElementById("ourSong");
const musicButton = document.getElementById("musicButton");

async function toggleMusic() {
  if (ourSong.paused) {
    try {
      await ourSong.play();
      musicButton.textContent = "⏸ Pause our song";
    } catch (error) {
      musicButton.textContent = "Song not found — check music folder";
      console.error("Music playback error:", error);
    }
  } else {
    ourSong.pause();
    musicButton.textContent = "▶ Play our song";
  }
}

ourSong.addEventListener("ended", () => {
  musicButton.textContent = "▶ Play our song";
});

// SECRET TREASURE HUNT
const clues = [
  {
    title: "Clue 1 — The Beginning 💬",
    question: "Where did our beautiful story begin? Think about how we first connected.",
    answer: ["online", "chat", "chatting", "online chat"],
    success: "Correct! Our little online world brought us together. 💜"
  },
  {
    title: "Clue 2 — The First Move 🙋‍♀️",
    question: "Who sent the first message in August 2020?",
    answer: ["me", "you", "her", "moksha"],
    success: "YES! I made the first move. You're welcome, Babes! 😂"
  },
  {
    title: "Clue 3 — The Nervous One 🦋",
    question: "Who was nervous during our first in-person meeting?",
    answer: ["babes", "you", "him"],
    success: "Caught you, Babes! You were pretending to be normal. 😂"
  },
  {
    title: "Clue 4 — The Confession 💌",
    question: "Who confessed their feelings first?",
    answer: ["me", "you", "her", "moksha"],
    success: "That's right! I confessed first. You owe me extra kisses! 😘"
  },
  {
    title: "Clue 5 — The Magic Words ❤️",
    question: "What did you finally say after all that teasing?",
    answer: ["i love you", "i love you too", "love you"],
    success: "And that's how our little love story became even more special! ❤️"
  }
];

let currentClue = 0;

function loadClue() {
  const clue = clues[currentClue];

  document.getElementById("clueTitle").textContent = clue.title;
  document.getElementById("clueText").textContent = clue.question;

  document.getElementById("clueCounter").textContent =
    `Clue ${currentClue + 1} of ${clues.length}`;

  document.getElementById("treasureProgress").style.width =
    `${(currentClue / clues.length) * 100}%`;

  document.getElementById("clueInput").value = "";
  document.getElementById("clueMessage").textContent = "";
  document.getElementById("clueInput").classList.remove("hidden");
  document.getElementById("checkClueButton").classList.remove("hidden");
}

function checkClue() {
  const answer = document.getElementById("clueInput").value
    .trim()
    .toLowerCase()
    .replace(/[.!?]/g, "");

  const clue = clues[currentClue];
  const message = document.getElementById("clueMessage");

  if (!answer) {
    message.textContent = "Come on, Babes! Give it a try. 😂";
    return;
  }

  if (clue.answer.includes(answer)) {
    message.textContent = clue.success;
    currentClue++;

    if (currentClue === clues.length) {
      document.getElementById("treasureProgress").style.width = "100%";
      document.getElementById("clueInput").classList.add("hidden");
      document.getElementById("checkClueButton").classList.add("hidden");

      setTimeout(() => {
        document.getElementById("treasureComplete")
          .classList.remove("hidden");
      }, 900);
    } else {
      setTimeout(loadClue, 1200);
    }
  } else {
    message.textContent =
      "Not quite! Think about our memories. Try again! 😝";
  }
}

document.getElementById("clueInput").addEventListener("keydown", event => {
  if (event.key === "Enter") checkClue();
});

loadClue();

// OUR UNIVERSE — REASONS I LOVE YOU
const reasons = [
  "Because your smile can make even my worst days better. 🥹",
  "Because you make ordinary moments feel special. 💜",
  "Because I love the way you care about me.",
  "Because you're my favourite person to annoy. 😂",
  "Because your little teasing is secretly adorable. 🤭",
  "Because I can be completely myself with you.",
  "Because you make my heart feel at home. ❤️",
  "Because out of everyone in this universe, I'd still choose you. ♾️"
];

function revealReason(index) {
  const box = document.getElementById("reasonBox");
  box.textContent = reasons[index];

  box.animate(
    [
      { opacity: 0, transform: "scale(.9)" },
      { opacity: 1, transform: "scale(1)" }
    ],
    { duration: 350 }
  );
}

// CLICK-TO-OPEN RELATIONSHIP TIMELINE
function openMemory(index) {
  const memories = document.querySelectorAll(".memory-box");
  const selectedMemory = memories[index];

  if (!selectedMemory) return;

  const wasAlreadyOpen = selectedMemory.classList.contains("open");

  // Close every memory first
  memories.forEach(memory => {
    memory.classList.remove("open");

    const button = memory.querySelector(".memory-toggle");
    const arrow = memory.querySelector(".memory-arrow");

    button.setAttribute("aria-expanded", "false");
    arrow.textContent = "＋";
  });

  // Open only the clicked memory
  if (!wasAlreadyOpen) {
    selectedMemory.classList.add("open");

    const button = selectedMemory.querySelector(".memory-toggle");
    const arrow = selectedMemory.querySelector(".memory-arrow");

    button.setAttribute("aria-expanded", "true");
    arrow.textContent = "－";
  }
}

// VIRTUAL HUG AND KISS
function animateAffection() {
  const animation = document.getElementById("hugAnimation");

  animation.classList.remove("pop");
  void animation.offsetWidth;
  animation.classList.add("pop");
}

function sendHug() {
  document.getElementById("hugAnimation").textContent = "🤗💜";

  document.getElementById("hugMessage").textContent =
    "A HUGE virtual hug! Imagine me holding you super tight. Never letting go! 🥹";

  animateAffection();
  createHearts(8);
}

function sendKiss() {
  document.getElementById("hugAnimation").textContent = "😘💋";

  document.getElementById("hugMessage").textContent =
    "MUAHHH! A million kisses for my birthday boy! 😘❤️";

  animateAffection();
  createHearts(12);
}

function sendExtraLove() {
  document.getElementById("hugAnimation").textContent = "🥰💞";

  document.getElementById("hugMessage").textContent =
    "Unlimited love activated! No expiry date. No cancellation. You're stuck with me FOREVER! 😂❤️";

  animateAffection();
  createHearts(20);
}

// BIRTHDAY CAKE
let blownCandles = new Set();

function blowCandle(number) {
  if (blownCandles.has(number)) return;

  blownCandles.add(number);

  document.getElementById(`candle${number}`).classList.add("blown");

  const remaining = 3 - blownCandles.size;

  if (remaining > 0) {
    document.getElementById("cakeMessage").textContent =
      `${remaining} candle${remaining === 1 ? "" : "s"} left! Keep going, Babes! 🕯️`;
  } else {
    document.getElementById("cakeMessage").textContent =
      "All candles are out! Now close your eyes and make a wish! 🥹";

    document.getElementById("wishButton").classList.remove("hidden");
  }
}

function makeWish() {
  document.getElementById("wishButton").classList.add("hidden");

  document.getElementById("cakeMessage").textContent =
    "Your wish is now with the universe! ✨";

  document.getElementById("finalMessage").classList.remove("hidden");

  createHearts(35);
  launchConfetti();
}

// FLOATING HEARTS
function createHearts(amount = 10) {
  const container = document.getElementById("floatingHearts");
  const heartOptions = ["💜", "💗", "💕", "❤️", "✨", "💖"];

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent =
      heartOptions[Math.floor(Math.random() * heartOptions.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (16 + Math.random() * 22) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 6500);
  }
}

// CONFETTI FINALE
function launchConfetti() {
  const container = document.getElementById("floatingHearts");
  const symbols = ["🎉", "💜", "🎂", "✨", "💗", "🥳"];

  for (let i = 0; i < 55; i++) {
    const piece = document.createElement("span");

    piece.className = "floating-heart";
    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left = Math.random() * 100 + "%";
    piece.style.fontSize = (18 + Math.random() * 24) + "px";
    piece.style.animationDuration = (3 + Math.random() * 3) + "s";

    container.appendChild(piece);

    setTimeout(() => piece.remove(), 6500);
  }
}

// GENTLE BACKGROUND HEARTS
setInterval(() => {
  createHearts(1);
}, 1800);
