let particles = [];

function setup() {
  createCanvas(800, 600);
  angleMode(DEGREES);
}

function draw() {
  background(20);

  // If mouse is held down, keep spawning particles
  if (mouseIsPressed) {
    for (let i = 0; i < 6; i++) {   // adjust amount here
      particles.push(new StarParticle(mouseX, mouseY));
    }
  }

//particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
}

class StarParticle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D().mult(random(1, 3));
    this.size = random(8, 16);
    this.rotation = random(0, 360);
    this.rotationSpeed = random(-4, 4);
    this.alpha = 255;
    this.color = color(
      random(150, 255),
      random(150, 255),
      random(150, 255),
      this.alpha
    );
  }

  update() {
    this.pos.add(this.vel);
    this.vel.mult(0.97);
    this.rotation += this.rotationSpeed;
    this.alpha -= 3;
    this.color.setAlpha(this.alpha);
  }

  finished() {
    return this.alpha <= 0;
  }

  display() {
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.rotation);
    stroke(this.color);
    strokeWeight(2);
    
    let r = this.size;
   //star
    line(-r, 0, r, 0);
    line(0, -r, 0, r);
    line(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7);
    line(r * 0.7, -r * 0.7, -r * 0.7, r * 0.7);

    pop();
  }
}
