window.onload = function () {
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  const dialog = document.getElementById("dialog");
  const container = document.getElementById("popupContainer");

  let scale = 1;
  let popups = [];

const messages = [
  "现在你远超从前的你",
  "万事如意",
  "保持好心情",
  "今天也要开心",
  "愿你们平安喜乐",
  "你们很棒",
  "好好爱自己",
  "梦想成真",
  "一切都会好起来的",
  "橹穆常见面",
  "祝你们星途璀璨",
  "橹橹春韵，穆穆良朝",
  "期待一个梅雨季",
  "橹橹恩恩要开心",
  "愿爱包围全世界和你",
  "多远都要在一起",
  "小杰得祗 心想事丞",
  "幸福降临橹穆手心",
  "与幸福同在",
  "全世界第一喜欢你们"
];

 const colors = [
  // 🌸 粉色系
  "#ffd6e8","#ffe4f0","#fff0f5",
  "#ffb6c1","#ffc0cb","#ff9ebc",
  "#f8c8dc","#fce1e4","#f7cad0",

  // ❄️ 蓝色系（柔和，不突兀）
  "#dbeafe",  // 浅蓝
  "#e0f2fe",  // 天蓝
  "#d1ecff",  // 淡冰蓝
  "#c7e9ff",
  "#e6f4ff",
  "#d8f0ff",

  // 🌌 冷粉紫（过渡色，提升高级感）
  "#e9d5ff",
  "#f0e6ff"
];

  noBtn.onclick = function () {
    scale *= 1.6;
    yesBtn.style.transform = `scale(${scale})`;
  };

 const bgm = document.getElementById("bgm");

yesBtn.onclick = function () {
  dialog.style.display = "none";

  // 🎵 播放音乐（用户点击触发，浏览器才允许）
  bgm.currentTime = 0;
  bgm.volume = 0.9;
  bgm.play().catch(e => {
    console.log("播放被拦截：", e);
  });

  startPopups();
};

  function startPopups() {
    let count = 120;
    let created = 0;

    let interval = setInterval(() => {
      createPopup();
      created++;

      if (created >= count) {
        clearInterval(interval);
        setTimeout(makeHeart, 3500);
      }
    }, 80);
  }

  function createPopup() {
    let div = document.createElement("div");
    div.className = "popup";
    div.innerText = messages[Math.floor(Math.random() * messages.length)];
    div.style.background = colors[Math.floor(Math.random() * colors.length)];

    let x = Math.random() * (window.innerWidth - 200);
    let y = Math.random() * (window.innerHeight - 100);

    div.style.left = x + "px";
    div.style.top = y + "px";

    container.appendChild(div);
    popups.push(div);
  }

  function makeHeart() {
    let centerX = window.innerWidth / 2;
    let centerY = window.innerHeight / 2;
    let n = popups.length;

    popups.forEach((p, i) => {
      let t = i / n * Math.PI * 2;

      let x = 16 * Math.pow(Math.sin(t), 3);
      let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      p.style.transition = "2.5s";
      p.style.left = centerX + x * 15 + "px";
      p.style.top = centerY + y * 15 + "px";
    });
  }
};

/* ❤️ 排列成爱心 */
function makeHeart() {
  let popupW = 180;
  let popupH = 80;

  let centerX = window.innerWidth / 2 - 220;
  let centerY = window.innerHeight / 2 - 110;

  let n = popups.length;

  popups.forEach((p, i) => {
    let t = i / n * Math.PI * 2;

    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    p.style.transition = "2.8s cubic-bezier(0.25, 1, 0.5, 1)";
    p.style.left = centerX + x * 15 - popupW / 2 + "px";
    p.style.top = centerY + y * 15 - popupH / 2 + "px";
  });
}