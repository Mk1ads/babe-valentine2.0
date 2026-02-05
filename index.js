<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Valentine 💘</title>

<style>
  body {
    margin: 0;
    height: 100vh;
    background: linear-gradient(135deg, #ff9a9e, #fad0c4);
    font-family: 'Comic Sans MS', 'Poppins', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
  }

  .container {
    background: white;
    padding: 30px 20px;
    border-radius: 20px;
    text-align: center;
    width: 90%;
    max-width: 360px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    z-index: 2;
  }

  h1 {
    color: #ff4d6d;
    margin-bottom: 10px;
  }

  #no-choice {
    display: none;
    color: #ff4d6d;
    font-weight: bold;
    animation: pulse 1s infinite;
  }

  #yay {
    display: none;
    position: fixed;
    top: 40%;
    width: 100%;
    text-align: center;
    font-size: 36px;
    color: white;
    z-index: 20;
  }

  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }

  .buttons {
    position: relative;
    height: 140px;
  }

  button {
    padding: 12px 24px;
    font-size: 18px;
    border: none;
    border-radius: 30px;
    cursor: pointer;
  }

  #yes {
    background: #ff4d6d;
    color: white;
  }

  #no {
    background: #ccc;
    color: #333;
    position: absolute;
    left: 50%;
    transform: translateX(-50%) scale(1);
  }

  .heart {
    position: absolute;
    bottom: -20px;
    animation: floatUp linear infinite;
  }

  @keyframes floatUp {
    0% { transform: translateY(0); opacity: 0.8; }
    100% { transform: translateY(-120vh); opacity: 0; }
  }

  canvas {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 10;
  }
</style>
</head>

<body>

<canvas id="confetti"></canvas>

<div id="yay">YAY ELLA!!! 💕😍</div>

<div class="container">
  <h1>Ella 💖<br>Will you be my Valentine?</h1>
  <div id="no-choice">Ella, you have no choice 😈💖</div>

  <div class="buttons">
    <button id="yes">YES 💘</button>
    <button id="no">NO 😅</button>
  </div>
</div>

<script>
  const noBtn = document.getElementById("no");
  const yesBtn = document.getElementById("yes");
  const yay = document.getElementById("yay");
  const noChoiceText = document.getElementById("no-choice");

  let scale = 1;

  function playSound(freq, duration = 0.15) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  function moveAndShrink() {
    playSound(300, 0.1);

    scale -= 0.12;
    if (scale < 0.3) scale = 0.3;

    if (scale <= 0.6) {
      noChoiceText.style.display = "block";
    }

    noBtn.style.left =
      Math.random() * (window.innerWidth - noBtn.offsetWidth) + "px";
    noBtn.style.top =
      Math.random() * (window.innerHeight - noBtn.offsetHeight) + "px";
    noBtn.style.transform = `scale(${scale})`;
  }

  noBtn.addEventListener("mouseover", moveAndShrink);
  noBtn.addEventListener("touchstart", moveAndShrink);

  yesBtn.addEventListener("click", () => {
    playSound(700, 0.3);
    yay.style.display = "block";
    launchConfetti();
  });

  // Hearts
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 400);

  // Confetti
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  let confetti = [];

  function launchConfetti() {
    for (let i = 0; i < 150; i++) {
      confetti.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        dx: Math.random() * 10 - 5,
        dy: Math.random() * -10 - 5,
        r: Math.random() * 6 + 4,
        c: `hsl(${Math.random() * 360},100%,70%)`
      });
    }
  }

  (function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      p.dy += 0.3;
      if (p.y > canvas.height) confetti.splice(i, 1);
    });
    requestAnimationFrame(animate);
  })();
</script>

</body>
</html>
