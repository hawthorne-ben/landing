var inc = 0.06;
var scl = 27;
var rows, cols;

var values = [];
var zoff = 0.00;

var particles = [];
var canvas;

function resizeGrid() {
  rows = floor(height / scl);
  cols = floor(width / scl);
}

function centerCanvas() {
  var el = document.getElementById('canvas');
  var w = el.offsetWidth;
  var h = el.offsetHeight;
  canvas = createCanvas(w, h);
  canvas.position(0, 0);
  canvas.style('z-index', '0');
  canvas.parent('canvas');
  resizeGrid();
}

function setup() {
  centerCanvas();
  background(5);
  noLoop();
  setTimeout(function() {
    var el = document.getElementById('canvas');
    centerCanvas();
    background(5);
    particles = [];
    for (var i = 0; i < 700; i++) {
      particles.push(new Particle());
    }
    loop();
  }, 200);
}

function windowResized() {
  centerCanvas();
  particles = [];
  for (var i = 0; i < 700; i++) {
    particles.push(new Particle());
  }
}



function draw() {
  values = [];
  background('rgba(5, 5, 5, 0.2)');

  var xoff = 0;
  for (var j = 0; j < cols; j++) {
    var yoff = 0;
    for (var i = 0; i < rows; i++) {
      yoff += inc;
      var angle = noise(xoff, yoff, zoff) * 2 * TWO_PI;
      var vector = createVector(sin(angle), cos(angle));
      vector.normalize();
      vector.mult(0.05);
      values.push(vector);
      yoff += inc;
    }
    xoff += inc;
  }

  var attractorRadius = 150;
  var attractorStrength = 0.4;
  var mouse = createVector(mouseX, mouseY);

  for (var i = 0; i < particles.length; i++) {
    var col = constrain(floor(particles[i].pos.x / scl), 0, cols - 1);
    var row = constrain(floor(particles[i].pos.y / scl), 0, rows - 1);
    var force = values[index(row, col)].copy();

    var toMouse = p5.Vector.sub(mouse, particles[i].pos);
    var d = toMouse.mag();
    if (d < attractorRadius && mouseX > 0 && mouseY > 0) {
      var influence = 1 - (d / attractorRadius);
      toMouse.normalize();
      toMouse.mult(attractorStrength * influence);
      force.lerp(toMouse, influence);
    }

    particles[i].applyForce(force);
    particles[i].update();
    particles[i].show();
  }

  zoff += 0.001;
}

function index(i, j) {
  return j + i * cols;
}