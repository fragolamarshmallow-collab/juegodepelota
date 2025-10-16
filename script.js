const ball = document.getElementById("ball");
const paddle = document.getElementById("paddle");
const scoreDisplay = document.getElementById("score");
const gameArea = document.getElementById("gameArea");

let score = 0;
let ballY = 0;
let ballX = Math.random() * 375;
let ballSpeed = 3;
let paddleX = 170;
const paddleSpeed = 20;

function movePaddle(event) {
  if (event.key === "ArrowLeft" && paddleX > 0) {
    paddleX -= paddleSpeed;
  } else if (event.key === "ArrowRight" && paddleX < 340) {
    paddleX += paddleSpeed;
  }

  paddle.style.left = paddleX + "px";
}

document.addEventListener("keydown", movePaddle);

function dropBall() {
  ballY += ballSpeed;
  ball.style.top = ballY + "px";
  ball.style.left = ballX + "px";

  // Detectar colisión
  if (ballY > 460 && ballX + 25 >= paddleX && ballX <= paddleX + 80) {
    score++;
    scoreDisplay.textContent = "Puntaje: " + score;
    resetBall();
    ballSpeed += 0.3; // aumenta dificultad
  }

  // Si cae fuera
  if (ballY > 500) {
    alert("¡Perdiste! Puntaje final: " + score);
    score = 0;
    scoreDisplay.textContent = "Puntaje: 0";
    ballSpeed = 3;
    resetBall();
  }

  requestAnimationFrame(dropBall);
}

function resetBall() {
  ballY = 0;
  ballX = Math.random() * 375;
}
dropBall();