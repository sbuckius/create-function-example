let r, g, b; // color variables

function setup() {
  createCanvas(400, 200);
  pickNewColor(); // start with a random color
}

function draw() {
  background(r, g, b);

  // Draw text in the center
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(24);
  text("Click to change color!", width / 2, height / 2);
}

// This function runs once every time you click the mouse
function mousePressed() {
  pickNewColor(); // choose a new color when clicked
}

// Custom helper function that picks random colors
function pickNewColor() {
  r = random(255);
  g = random(255);
  b = random(255);
}
