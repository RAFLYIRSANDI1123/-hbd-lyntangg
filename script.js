function nextPage(pageId) {
  document.querySelectorAll(".container").forEach((page) => {
    page.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
}

function restart() {
  nextPage("page1");
}

const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

function copyMessage() {
  const text = document.getElementById("romanticMessage").innerText;
  navigator.clipboard.writeText(text).then(() => {
    alert("Pesan manis buat Lyntang berhasil disalin! ✨");
  });
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.innerHTML = "✨"; // Diganti bintang biar lebih netral buat HTS
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";
  heart.style.position = "fixed";
  heart.style.top = "-20px";
  heart.style.fontSize = Math.random() * 10 + 15 + "px";
  heart.style.opacity = Math.random();

  document.getElementById("bgAnimation").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 300);

const style = document.createElement("style");
style.innerHTML = `
    @keyframes fall {
        to { transform: translateY(105vh) rotate(360deg); }
    }
    .floating-heart {
        animation: fall linear forwards;
        color: #ff4d6d;
    }
`;
document.head.appendChild(style);
