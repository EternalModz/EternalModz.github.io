var img;
var choice = '1';
var screenbg = '#211719';

function setup() {
  createCanvas(600, 600);
  theater();

  var url = 'https://eternalmodz.github.io/pages/74/work-in-progress/diy-photoshop/popcorn.png';
  if (document.querySelector('script[src="diyps2026.js"]')) {
    url = 'popcorn.png';
  }
  loadImage(url, function (loadedImage) {
    img = loadedImage;
  }, function () {});
}

function draw() {
  if (mouseIsPressed && '12346'.includes(choice)) {
    if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
      newkeyChoice(choice);
    }
  }
}

function keyPressed() {
  if ('1234567890g'.includes(key.toLowerCase()) && key.length == 1) {
    choice = key.toLowerCase();
  }
  if (key.toLowerCase() === 'x') theater();
  if (key.toLowerCase() === 'p') saveCanvas('movie-night', 'png');
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    newkeyChoice(choice);
  }
}

function newkeyChoice(toolChoice) {
  push();
  if (toolChoice == '1') {
    stroke('#d69a5c');
    strokeWeight(3);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '2') {
    stroke('#872e36');
    strokeWeight(20);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '3') {
    stroke(247, 169, 75, 38);
    strokeWeight(36);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '4') {
    stroke('#ffe1a0');
    strokeWeight(5);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '5') {
    noStroke();
    for (var i = 120; i > 0; i -= 15) {
      fill(255, 180, 85, 12);
      ellipse(mouseX, mouseY, i, i);
    }
  } else if (toolChoice == '6') {
    stroke(23, 15, 18, 170);
    strokeWeight(32);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '7') {
    seat(mouseX, mouseY, 1);
  } else if (toolChoice == '8') {
    kernel(mouseX, mouseY, 1);
  } else if (toolChoice == '9') {
    ticket(mouseX, mouseY);
  } else if (toolChoice == '0') {
    bucket(mouseX, mouseY);
  } else if (toolChoice == 'g') {
    if (img) {
      imageMode(CENTER);
      image(img, mouseX, mouseY, 62, 62);
    } else {
      kernel(mouseX, mouseY, 2);
    }
  }
  pop();
}

function theater() {
  background(screenbg);
  noStroke();

  // Screen and curtains
  fill('#352426');
  rect(54, 34, 492, 280, 6);
  fill('#b87542');
  rect(66, 46, 468, 256, 4);
  fill('#614535');
  rect(71, 51, 458, 246, 3);
  for (var y = 52; y < 297; y++) {
    stroke(lerpColor(color('#846144'), color('#3e2c2a'), (y - 52) / 245));
    line(72, y, 528, y);
  }
  noStroke();
  for (var x = 0; x < 60; x += 15) {
    fill(x % 30 == 0 ? '#51242d' : '#3b1e26');
    rect(x, 0, 15, 330);
    rect(width - x - 15, 0, 15, 330);
  }
  fill('#a35d3b');
  rect(0, 315, width, 4);
  fill('#2a1c20');
  rect(0, 319, width, 281);

  // Rows of seats and the foreground ledge
  for (var x = 30; x < width; x += 67) {
    seat(x, 350, 0.72);
  }
  for (var x = 0; x < width + 80; x += 88) {
    seat(x, 410, 0.96);
  }
  noStroke();
  fill('#171318');
  rect(0, 465, width, 135);
  fill('#52362b');
  rect(0, 465, width, 8);
}

function seat(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill('#4a2028');
  rect(-34, -29, 68, 66, 14);
  fill('#853842');
  rect(-28, -25, 56, 45, 10);
  fill('#a34a48');
  rect(-23, -23, 46, 5, 3);
  fill('#321b22');
  rect(-39, 16, 78, 12, 4);
  pop();
}

function kernel(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill('#c88b44');
  ellipse(0, 4, 25, 20);
  fill('#f3c66c');
  ellipse(-7, -2, 17, 17);
  ellipse(7, -3, 17, 16);
  fill('#fff0b4');
  ellipse(-1, -8, 16, 16);
  ellipse(0, 2, 15, 12);
  pop();
}

function ticket(x, y) {
  push();
  translate(x, y);
  rotate(-0.12);
  noStroke();
  fill('#dfad71');
  rect(-48, -19, 96, 38, 5);
  stroke('#8f523b');
  strokeWeight(1);
  noFill();
  rect(-43, -14, 86, 28, 3);
  line(27, -14, 27, 14);
  noStroke();
  fill('#653629');
  textAlign(CENTER, CENTER);
  textSize(11);
  text('ADMIT ONE', -8, 0);
  pop();
}

function bucket(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill('#bc823f');
  ellipse(0, -43, 142, 64);
  for (var i = -52; i <= 52; i += 21) {
    kernel(i, -47 - 14 * cos(i / 30), 1.3);
    kernel(i + 5, -36, 1.1);
  }
  fill('#f5d9a0');
  quad(-73, -32, 73, -32, 50, 83, -50, 83);
  fill('#a9363d');
  quad(-65, -32, -43, -32, -30, 83, -44, 83);
  quad(-11, -32, 11, -32, 8, 83, -8, 83);
  quad(43, -32, 65, -32, 44, 83, 30, 83);
  fill('#f9e6bc');
  rect(-77, -36, 154, 13, 4);
  fill('#7e2932');
  rect(-42, 10, 84, 26, 4);
  fill('#ffedc5');
  textAlign(CENTER, CENTER);
  textSize(13);
  text('POPCORN', 0, 23);
  pop();
}
