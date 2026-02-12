const SECRET_PASSWORD = "kannalu@1012"; // ❤️ change if you want

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("errorMsg");

  if (input === SECRET_PASSWORD) {
    document.getElementById("lockScreen").style.display = "none";
  } else {
    error.innerText = "❌ Oops… that’s not the secret word 😢";
  }
}

let pages = document.querySelectorAll(".page");
let currentPage = 0;

function nextPage() {
  pages[currentPage].classList.remove("active");
  currentPage++;
  if (currentPage >= pages.length) currentPage = pages.length - 1;
  pages[currentPage].classList.add("active");
}

function exitSite() {
  alert("You are exiting… but my heart is staying ❤️");
  window.location.href = "https://www.google.com";
}

/* ❤️ FALLING HEARTS */
const heartBox = document.querySelector(".falling-hearts");

for (let i = 0; i < 40; i++) {
  let heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 10 + "px";
  heart.style.animationDuration = 8 + Math.random() * 6 + "s";
  heartBox.appendChild(heart);
}

/* 😈 NO BUTTON ESCAPE */
document.addEventListener("mouseover", (e) => {
  if (e.target.classList.contains("no-btn")) {
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);
    e.target.style.position = "absolute";
    e.target.style.left = x + "px";
    e.target.style.top = y + "px";
  }
});
