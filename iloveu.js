const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const messages = [
  "Are you sure? 😏",
  "Nice try 😜",
  "Try again 💗",
  "No escape 😈",
  "Just click YES 💖"
];

let msgIndex = 0;

// Make NO button run away
noBtn.addEventListener("mouseover", () => {
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noBtn.innerText = messages[msgIndex];
  msgIndex = (msgIndex + 1) % messages.length;
});

// YES → go to love page
yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});
