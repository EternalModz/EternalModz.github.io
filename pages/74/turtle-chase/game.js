// Turtle Chase by EternalModz

let turtleX = 300;
let turtleY = 330;
let angle = 0;
let goalX = 450;
let goalY = 330;
let score = 0;
let goalCount = 10;
let timeLimit = 35;
let timeLeft = 35;
let speed = 7;
let startTime = 0;
let timed = true;
let gameState = 'begin';
let flashX, flashY;
let flash = 0;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent('game');
  textAlign(CENTER, CENTER);
  textFont('Arial');
  describe('Move the turtle to collect purple squares. Set a score goal and choose a timed or untimed round.');
}

function draw() {
  background('#1a1a1a');
  drawGrid();

  if (gameState === 'begin') {
    beginScreen();
  } else if (gameState === 'playing') {
    playGame();
  } else {
    endScreen();
  }
}

function startGame(useTimer) {
  timed = useTimer;
  goalCount = readSetting('goal', 10, 1, 99);
  timeLimit = readSetting('time', 35, 5, 300);
  timeLeft = timeLimit;
  speed = document.getElementById('steady').checked ? 4 : 7;
  score = 0;
  turtleX = 300;
  turtleY = 330;
  angle = 0;
  flash = 0;
  placeGoal();
  startTime = millis();
  gameState = 'playing';
  document.getElementById('game').focus();
  document.getElementById('status').textContent = 'Collect ' + goalCount + ' squares.';
}

function readSetting(id, fallback, minimum, maximum) {
  let input = document.getElementById(id);
  let value = Number(input.value);
  if (input.value === '' || !Number.isFinite(value)) value = fallback;
  value = constrain(round(value), minimum, maximum);
  input.value = value;
  return value;
}

function playGame() {
  if (timed) {
    timeLeft = max(0, timeLimit - (millis() - startTime) / 1000);
    if (timeLeft === 0) {
      finishGame(false);
      endScreen();
      return;
    }
  }

  moveTurtle();
  if (dist(turtleX, turtleY, goalX, goalY) < 34) {
    score++;
    flashX = goalX;
    flashY = goalY;
    flash = 1;
    document.getElementById('status').textContent = 'Score ' + score + ' of ' + goalCount;
    if (score === goalCount) {
      finishGame(true);
      endScreen();
      return;
    }
    placeGoal();
  }

  drawGoal(goalX, goalY);
  drawTurtle(turtleX, turtleY, angle, 1);
  if (flash > 0) {
    noFill();
    stroke(184, 154, 255, flash * 255);
    strokeWeight(3);
    circle(flashX, flashY, 75 - flash * 40);
    flash = max(0, flash - deltaTime / 350);
  }
  drawScore();
}

function moveTurtle() {
  let dx = 0;
  let dy = 0;
  let pointer = false;
  if (document.activeElement.tagName === 'INPUT') return;

  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx--;
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx++;
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy--;
  if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy++;

  if (dx === 0 && dy === 0 && (mouseIsPressed || touches.length > 0)) {
    let x = touches.length > 0 ? touches[0].x : mouseX;
    let y = touches.length > 0 ? touches[0].y : mouseY;
    if (x >= 0 && x <= width && y >= 0 && y <= height) {
      pointer = true;
      dx = constrain(x, 45, 555) - turtleX;
      dy = constrain(y, 110, 555) - turtleY;
    }
  }

  let distance = sqrt(dx * dx + dy * dy);
  if (distance > 0) {
    let step = speed * min(deltaTime / 16.67, 2);
    if (pointer) step = min(step, distance);
    turtleX += dx / distance * step;
    turtleY += dy / distance * step;
    angle = atan2(dy, dx);
  }
  turtleX = constrain(turtleX, 45, 555);
  turtleY = constrain(turtleY, 110, 555);
}

function keyPressed() {
  if (document.activeElement.tagName === 'INPUT') return;
  if (gameState === 'playing' && (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW || keyCode === UP_ARROW || keyCode === DOWN_ARROW)) {
    return false;
  }
}

function placeGoal() {
  do {
    goalX = random(45, 555);
    goalY = random(110, 555);
  } while (dist(turtleX, turtleY, goalX, goalY) < 100);
}

function finishGame(won) {
  gameState = won ? 'win' : 'end';
  document.getElementById('status').textContent = won ? 'Goal reached. All ' + goalCount + ' squares collected.' : 'Time is up. Score ' + score + ' of ' + goalCount + '.';
}

function drawGrid() {
  stroke('#262626');
  strokeWeight(1);
  for (let x = 20; x <= 580; x += 40) line(x, 80, x, 580);
  for (let y = 80; y <= 580; y += 40) line(20, y, 580, y);
  stroke('#454545');
  noFill();
  rect(20, 80, 560, 500, 8);
}

function drawScore() {
  noStroke();
  fill('#f3f4f6');
  textSize(23);
  textAlign(LEFT, CENTER);
  text('Score: ' + score + ' / ' + goalCount, 20, 30);
  textAlign(RIGHT, CENTER);
  text(timed ? ceil(timeLeft) + 's' : 'No timer', 580, 30);
  textAlign(CENTER, CENTER);
  fill('#a8a8a8');
  fill('#ff8000');
  textSize(14);
  text('Turtle Chase', 300, 57);
}

function beginScreen() {
  drawTurtle(225, 345, -0.2, 1.8);
  drawGoal(375, 345);
  noStroke();
  fill('#ff8000');
  textSize(44);
  text('Turtle Chase', 300, 190);
  fill('#f3f4f6');
  textSize(21);
  text('Collect the purple squares.', 300, 245);
  fill('#a8a8a8');
  textSize(18);
  text('Set your goal and start a round below.', 300, 455);
}

function endScreen() {
  drawScore();
  drawTurtle(300, 260, 0, 1.8);
  noStroke();
  fill('#f3f4f6');
  textSize(38);
  text(gameState === 'win' ? 'Goal reached!' : 'Time is up', 300, 355);
  textSize(23);
  text('You collected ' + score + ' of ' + goalCount + ' squares.', 300, 408);
  fill('#a8a8a8');
  textSize(18);
  text('Start another round below.', 300, 470);
}

function drawTurtle(x, y, direction, size) {
  push();
  translate(x, y);
  rotate(direction);
  scale(size);
  stroke('#1d6545');
  strokeWeight(2);
  fill('#80e7a5');
  ellipse(-13, -17, 14, 19);
  ellipse(12, -17, 14, 19);
  ellipse(-13, 17, 14, 19);
  ellipse(12, 17, 14, 19);
  triangle(-17, -7, -29, 0, -17, 7);
  ellipse(0, 0, 43, 37);
  fill('#34ad70');
  ellipse(-3, 0, 31, 29);
  stroke('#257d56');
  line(-3, -13, -3, 13);
  line(-16, 0, 10, 0);
  fill('#80e7a5');
  stroke('#1d6545');
  ellipse(24, 0, 22, 22);
  noStroke();
  fill('#163d2e');
  circle(29, -5, 3.5);
  circle(29, 5, 3.5);
  pop();
}

function drawGoal(x, y) {
  push();
  translate(x, y);
  rectMode(CENTER);
  noStroke();
  fill('#a88bfb');
  rect(0, 0, 33, 33, 8);
  fill('#f3eaff');
  rect(0, 0, 12, 12, 3);
  pop();
}
