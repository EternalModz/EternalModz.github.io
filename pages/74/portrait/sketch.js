function setup() {
  createCanvas(500, 600);
}

function draw() {
  drawRoom();
  drawPortrait();
}


// ---------------- ROOM ----------------

function drawRoom() {
  background(43, 33, 31);
  noStroke();

  // wall
  fill(57, 43, 40);
  rect(0, 0, 500, 430);

  fill(120, 65, 35, 28);
  ellipse(420, 330, 280, 300);

  fill(170, 88, 42, 18);
  ellipse(420, 370, 190, 220);

  fill(42, 32, 30);
  rect(0, 430, 500, 170);

  fill(72, 54, 47);
  rect(0, 423, 500, 9);

  // window
  fill(28, 24, 24);
  rect(24, 62, 168, 205);

  fill(82, 61, 51);
  rect(28, 66, 160, 197);

  fill(25, 44, 72);
  rect(38, 76, 140, 175);

  // snow
  fill(174, 193, 211);
  beginShape();
  vertex(38, 217);
  bezierVertex(63, 207, 88, 211, 111, 220);
  bezierVertex(136, 227, 157, 214, 178, 219);
  vertex(178, 251);
  vertex(38, 251);
  endShape(CLOSE);

  fill(220, 229, 238);

  let snow = [
    [52, 99, 4], [78, 121, 5], [106, 94, 4],
    [136, 113, 5], [163, 91, 4], [61, 151, 4],
    [92, 171, 5], [121, 145, 4], [152, 180, 5],
    [49, 198, 5], [81, 213, 4], [119, 199, 5],
    [160, 226, 4]
  ];

  for (let s of snow) {
    ellipse(s[0], s[1], s[2], s[2]);
  }

  // window trim
  fill(72, 54, 47);
  rect(103, 76, 10, 175);
  rect(38, 159, 140, 10);

  fill(91, 67, 54);
  rect(18, 255, 180, 14);

  // fireplace
  fill(64, 46, 40);
  rect(338, 260, 147, 220);

  stroke(76, 54, 46);
  strokeWeight(2);
  line(338, 295, 485, 295);
  line(338, 345, 360, 345);
  line(465, 345, 485, 345);
  line(338, 455, 485, 455);
  line(372, 260, 372, 310);
  line(451, 260, 451, 310);
  noStroke();

  fill(93, 65, 51);
  rect(323, 244, 177, 23);

  fill(111, 76, 57);
  rect(330, 241, 163, 7);

  fill(19, 16, 16);
  rect(359, 309, 107, 133);

  // glow
  fill(150, 67, 31, 70);
  ellipse(412, 398, 92, 70);

  fill(207, 94, 34, 45);
  ellipse(412, 385, 65, 95);

  // logs
  stroke(72, 42, 28);
  strokeWeight(9);
  line(381, 422, 434, 402);
  line(396, 402, 448, 422);
  noStroke();

  // flames
  fill(230, 105, 38);
  beginShape();
  vertex(390, 415);
  vertex(401, 376);
  vertex(410, 398);
  vertex(421, 355);
  vertex(429, 397);
  vertex(441, 373);
  vertex(439, 416);
  endShape(CLOSE);

  fill(255, 180, 66);
  beginShape();
  vertex(401, 411);
  vertex(410, 389);
  vertex(417, 402);
  vertex(425, 378);
  vertex(431, 412);
  endShape(CLOSE);
}


// ---------------- PORTRAIT ----------------

function drawPortrait() {
  noStroke();

  // neck
  fill(150, 92, 70);

  push();
  translate(250, 405);
  rotate(0.04);
  rectMode(CENTER);
  rect(0, 0, 100, 135, 28);
  pop();

  // hoodie
  fill(24);
  beginShape();
  vertex(0, 600);
  vertex(0, 525);
  bezierVertex(45, 490, 85, 455, 130, 440);
  bezierVertex(170, 426, 205, 430, 230, 447);
  bezierVertex(245, 458, 255, 458, 270, 447);
  bezierVertex(295, 430, 330, 430, 370, 447);
  bezierVertex(415, 465, 455, 500, 500, 540);
  vertex(500, 600);
  endShape(CLOSE);

  // hoodie opening
  fill(18);
  beginShape();
  vertex(135, 450);
  bezierVertex(160, 420, 195, 405, 225, 430);
  bezierVertex(240, 443, 260, 443, 275, 430);
  bezierVertex(305, 405, 340, 420, 365, 450);
  bezierVertex(335, 468, 300, 478, 250, 478);
  bezierVertex(200, 478, 165, 468, 135, 450);
  endShape(CLOSE);

  // drawstrings
  stroke(210);
  strokeWeight(3);
  line(235, 452, 225, 565);
  line(265, 452, 278, 565);

  stroke(45);
  strokeWeight(5);
  line(233, 469, 230, 490);
  line(229, 508, 227, 530);
  line(226, 550, 225, 565);
  line(267, 469, 270, 490);
  line(272, 508, 275, 530);
  line(277, 550, 278, 565);

  noStroke();
  fill(20);
  ellipse(225, 570, 8, 16);
  ellipse(278, 570, 8, 16);

  // head
  push();
  translate(250, 270);
  rotate(0.04);
  scale(0.92);

  // ears
  fill(163, 96, 74);
  ellipse(-97, -1, 23, 41);
  ellipse(97, -1, 23, 41);

  fill(137, 76, 62);
  ellipse(-97, 0, 9, 22);
  ellipse(97, 0, 9, 22);

  // face
  fill(170, 105, 80);

  beginShape();
  vertex(-66, -122);
  bezierVertex(-86, -109, -98, -80, -100, -48);
  bezierVertex(-99, -15, -91, 18, -80, 40);
  bezierVertex(-75, 60, -68, 78, -57, 95);
  bezierVertex(-44, 114, -22, 132, 4, 136);
  bezierVertex(29, 132, 49, 114, 61, 96);
  bezierVertex(72, 78, 78, 60, 81, 40);
  bezierVertex(91, 17, 98, -16, 98, -48);
  bezierVertex(96, -80, 85, -109, 64, -122);
  bezierVertex(35, -137, -36, -137, -66, -122);
  endShape(CLOSE);

  // beard
  fill(48, 30, 25);

  beginShape();
  vertex(-79, 40);

  bezierVertex(-78, 64, -70, 90, -54, 109);
  bezierVertex(-38, 128, -17, 137, 4, 139);

  bezierVertex(25, 137, 45, 128, 60, 108);
  bezierVertex(74, 89, 80, 64, 80, 40);

  bezierVertex(68, 53, 60, 68, 53, 82);
  bezierVertex(42, 99, 24, 109, 4, 112);

  bezierVertex(-17, 110, -34, 100, -46, 82);
  bezierVertex(-57, 68, -66, 52, -79, 40);

  endShape(CLOSE);

  // open face
  fill(170, 105, 80);

  beginShape();
  vertex(-50, 35);

  bezierVertex(-43, 50, -39, 63, -32, 74);
  bezierVertex(-24, 86, -11, 93, 4, 95);

  bezierVertex(19, 93, 32, 86, 41, 74);
  bezierVertex(48, 63, 52, 50, 56, 35);

  bezierVertex(38, 46, 21, 50, 4, 50);
  bezierVertex(-15, 50, -32, 46, -50, 35);

  endShape(CLOSE);

  // chin beard
  fill(48, 30, 25);

  beginShape();
  vertex(-44, 80);

  bezierVertex(-34, 90, -19, 98, 4, 100);
  bezierVertex(25, 98, 40, 90, 49, 80);

  bezierVertex(45, 99, 31, 116, 5, 122);
  bezierVertex(-21, 118, -38, 100, -44, 80);

  endShape(CLOSE);


  // ---------------- EYES ----------------

  fill(232, 207, 195);

  // left eye
  beginShape();
  vertex(-64, -18);
  bezierVertex(-53, -28, -37, -29, -22, -18);
  bezierVertex(-35, -9, -51, -8, -64, -18);
  endShape(CLOSE);

  // right eye
  // raised slightly to compensate for head rotation
  beginShape();
  vertex(20, -21);
  bezierVertex(32, -31, 47, -31, 59, -21);
  bezierVertex(47, -12, 33, -12, 20, -21);
  endShape(CLOSE);

  // irises
  fill(35, 23, 21);
  ellipse(-42, -18, 16, 17);
  ellipse(40, -21, 14, 16);

  fill(7);
  ellipse(-42, -18, 8, 9);
  ellipse(40, -21, 7, 8);

  fill(245);
  ellipse(-39, -21, 3, 3);
  ellipse(43, -24, 3, 3);

  // eyebrows
  noFill();
  stroke(55, 34, 28);
  strokeWeight(5);
  strokeCap(ROUND);

  bezier(-66, -43, -53, -50, -37, -50, -22, -43);
  bezier(20, -46, 33, -53, 47, -53, 59, -46);

  noStroke();

  drawNose();


  // ---------------- MOUTH ----------------

  fill(105, 58, 55);

  beginShape();
  vertex(-28, 69);
  bezierVertex(-18, 65, -8, 66, 1, 70);
  bezierVertex(8, 67, 18, 66, 29, 68);
  bezierVertex(21, 73, 11, 74, 1, 74);
  bezierVertex(-9, 74, -19, 73, -28, 69);
  endShape(CLOSE);

  fill(126, 72, 66);

  beginShape();
  vertex(-26, 71);
  bezierVertex(-16, 75, -6, 77, 2, 76);
  bezierVertex(13, 76, 22, 73, 29, 68);
  bezierVertex(25, 78, 14, 82, 3, 82);
  bezierVertex(-8, 82, -19, 78, -26, 71);
  endShape(CLOSE);

  // smile
  noFill();
  stroke(73, 40, 39);
  strokeWeight(2);

  bezier(-27, 70, -15, 74, -5, 73, 2, 73);
  bezier(2, 73, 13, 76, 29, 68);

  noStroke();

  drawHair();

  pop();
}


// ---------------- NOSE ----------------

function drawNose() {
  // bridge
  noFill();
  stroke(126, 72, 58);
  strokeWeight(2);
  strokeCap(ROUND);

  // slight compensation keeps it visually straight
  bezier(2, -18, 2.5, -6, 3, 8, 3.5, 20);
  bezier(3.5, 20, 3.7, 25, 3.8, 29, 4, 32);

  noStroke();

  // tip and wings
  fill(153, 88, 68);

  beginShape();
  vertex(4, 30);

  // upper tip
  bezierVertex(8, 30, 12, 32, 15, 35);

  // right wing
  bezierVertex(19, 38, 20, 42, 18, 45);
  bezierVertex(16, 48, 12, 49, 8, 48);

  // base
  bezierVertex(5, 50, 1, 50, -2, 48);

  // left wing
  bezierVertex(-6, 49, -10, 47, -11, 44);
  bezierVertex(-12, 41, -10, 38, -7, 36);
  bezierVertex(-4, 34, 0, 33, 3, 34);

  // back into bridge
  bezierVertex(3, 32, 3, 31, 4, 30);

  endShape(CLOSE);

  // highlight
  fill(174, 103, 79);
  ellipse(5, 36, 5, 3);

  // nostrils
  fill(74, 42, 38);

  beginShape();
  vertex(-8, 43);
  bezierVertex(-6, 41, -3, 41, -1, 43);
  bezierVertex(-3, 45, -6, 45, -8, 43);
  endShape(CLOSE);

  beginShape();
  vertex(9, 43);
  bezierVertex(11, 41, 14, 41, 16, 43);
  bezierVertex(14, 45, 11, 45, 9, 43);
  endShape(CLOSE);

  // underside
  noFill();
  stroke(108, 59, 49);
  strokeWeight(1.2);

  bezier(-8, 45, -3, 50, 12, 50, 17, 45);

  noStroke();
}


// ---------------- HAIR ----------------

function drawHair() {
  fill(20);

  beginShape();

  vertex(-101, -54);
  vertex(-106, -82);
  vertex(-99, -108);

  vertex(-88, -123);
  vertex(-80, -126);

  vertex(-76, -138);
  vertex(-69, -130);
  vertex(-60, -146);
  vertex(-53, -134);
  vertex(-43, -151);
  vertex(-36, -137);
  vertex(-25, -154);
  vertex(-18, -140);

  vertex(-9, -157);
  vertex(0, -142);
  vertex(9, -157);

  vertex(18, -140);
  vertex(25, -154);
  vertex(36, -137);
  vertex(43, -151);
  vertex(53, -134);
  vertex(60, -146);
  vertex(69, -130);
  vertex(76, -138);

  vertex(80, -126);
  vertex(88, -123);
  vertex(99, -108);

  vertex(106, -82);
  vertex(101, -54);

  bezierVertex(89, -59, 82, -55, 76, -48);
  bezierVertex(61, -65, 44, -75, 27, -79);
  bezierVertex(8, -83, -11, -83, -29, -79);
  bezierVertex(-47, -75, -64, -66, -79, -48);
  bezierVertex(-87, -50, -95, -52, -101, -54);

  endShape(CLOSE);

  sideHair();

  push();
  scale(-1, 1);
  sideHair();
  pop();
}

function sideHair() {
  beginShape();
  vertex(-101, -91);
  bezierVertex(-106, -75, -106, -57, -101, -42);
  bezierVertex(-98, -34, -94, -31, -90, -34);
  bezierVertex(-92, -50, -92, -66, -89, -82);
  bezierVertex(-93, -88, -97, -91, -101, -91);
  endShape(CLOSE);
}