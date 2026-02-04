// ================== ẢNH TẠO HÌNH TRÁI TIM ==================
const bouquet = document.getElementById("bouquet");
const imageCount = 20;

for (let i = 1; i <= imageCount; i++) {
  const img = document.createElement("img");
  img.src = `images/${i}.jpg`;

  const t = Math.random() * Math.PI * 2;
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

  img.style.left = 160 + x * 8 + "px";
  img.style.top = 160 + y * 8 + "px";

  bouquet.appendChild(img);
}

// ================== TIM BAY ==================
const hearts = document.querySelector(".hearts");
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 15 + Math.random() * 20 + "px";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 300);

// ================== TEXT ==================
const introText = `
Em à,

Giữa rất nhiều người trên thế giới,
anh vẫn luôn chọn em.

Bởi vì em
là điều đẹp nhất mà anh có.
`;

const loveText = `
❤️ ANH YÊU EM ❤️
`;

const textEl = document.getElementById("text");

function typeText(text, speed = 40) {
  let i = 0;
  textEl.innerHTML = "";
  function typing() {
    if (i < text.length) {
      textEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

typeText(introText);

// ================== YOUTUBE IDOL ==================
let player;
let started = false;

// đoạn cao trào (giây) – có thể chỉnh
const CHORUS_TIME = 60;

function onYouTubeIframeAPIReady() {
  player = new YT.Player("ytMusic");
}

const tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
document.body.appendChild(tag);

// ================== AUTO PLAY + FADE IN ==================
document.body.addEventListener("click", () => {

  if (!started && player) {

    player.seekTo(CHORUS_TIME);
    player.playVideo();

    // fade in volume
    let volume = 5;
    player.setVolume(volume);

    const fade = setInterval(() => {
      volume += 5;
      player.setVolume(volume);
      if (volume >= 80) clearInterval(fade);
    }, 400);

    // đúng lúc điệp khúc hiện chữ
    setTimeout(() => {
      typeText(loveText, 90);
    }, 2500);

    started = true;
  }

}, { once: true });
