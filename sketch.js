let stars = [];
let redoStack = [];
let osc;
let melodyIndex = 0;

// Track overlay visibility so clicks used to dismiss it don't add stars
window.overlayState = {
  instructionsVisible: true,
};

// Twinkle Twinkle Hz frequencies
const C4 = 261.63;
const E4 = 329.63;
const F4 = 349.23;
const G4 = 392.00;
const A4 = 440.00;
const D4 = 293.66;

let melody = [  
    // Phrase 1
    C4, C4, G4, G4, A4, A4, G4,
    // Phrase 2
    F4, F4, E4, E4, D4, D4, C4,
    // Phrase 3
    G4, G4, F4, F4, E4, E4, D4,
    // Phrase 4
    G4, G4, F4, F4, E4, E4, D4,
    // Phrase 5
    C4, C4, G4, G4, A4, A4, G4,
    // Phrase 6
    F4, F4, E4, E4, D4, D4, C4
];


function setup() {
  createCanvas(windowWidth, windowHeight); 
  osc = new p5.Oscillator('sine'); // Necessary for sound
  osc.start();
  osc.amp(0); // silent until click
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(5, 5, 20);

  drawConnections();

  for (let star of stars) {
    star.draw();
  }
}

function mousePressed() {
  if (window.overlayState?.instructionsVisible) {
    return;
  }
  userStartAudio();
  stars.push(new Star(mouseX, mouseY)); // Add new star at mouse position
  redoStack = []; // new action clears redo history
  playNextNote();
}

function playNextNote() {
  let freq = melody[melodyIndex];
  osc.freq(freq);

  // quick pluck-like sound
  osc.amp(0.4, 0.05);
  osc.amp(0, 0.2);

  melodyIndex++;

  // loop melody
  if (melodyIndex >= melody.length) {
    melodyIndex = 0;
  }
}


function keyPressed() {
  if (key === 'c' || key === 'C') {
    // Clear all stars
    stars = [];
    redoStack = [];
  }

  if (key === 's' || key === 'S') {
    // Save canvas as image
    saveCanvas('my_constellation', 'png');
  }

  if (key === 'u' || key === 'U') {
    if (stars.length > 0) {
      userStartAudio();
      redoStack.push(stars.pop());
      playNextNote();
    }
  }

  if (key === 'r' || key === 'R') {
    if (redoStack.length > 0) {
      userStartAudio();
      stars.push(redoStack.pop());
      playNextNote();
    }
  }
}

function drawConnections() {
  stroke(180, 180, 255, 150);
  strokeWeight(1);

  // Draw lines between stars closer than 120 pixels
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      let d = dist(
        stars[i].x, stars[i].y,
        stars[j].x, stars[j].y
      );

      if (d < 120) {
        line(
          stars[i].x, stars[i].y,
          stars[j].x, stars[j].y
        );
      }
    }
  }
}

class Star {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(2, 10);
  }

  draw() {
    noStroke();
    // Glow effect
    drawingContext.shadowBlur = 10;
    drawingContext.shadowColor = color(200, 200, 255);
    fill(255);
    circle(this.x, this.y, this.size);
  }
}
