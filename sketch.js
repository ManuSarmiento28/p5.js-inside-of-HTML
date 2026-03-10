let osc, delay, env;

function setup() {
  let cnv = createCanvas(400, 400);
  background(220);
  textAlign(CENTER, CENTER);
  textSize(13);
  text('click and drag mouse', width / 2, 150);

  osc = new p5.Oscillator('sawtooth');
  osc.amp(0); 

  env = new p5.Envelope();
  env.setADSR(0.01, 0.1, 0.7, 0.5);
  env.setRange(0.74, 0);

  delay = new p5.Delay();

  osc.start();
  delay.process(osc, 0.12, 0.7, 2300);

  cnv.mousePressed(oscStart);
  cnv.mouseReleased(oscStop);
  cnv.mouseOut(oscStop);

  describe('Click and release or hold to play a sawtooth wave with delay effect.');
}

function oscStart() {
  userStartAudio(); 
  background(0, 255, 255);
  text('release to hear delay', width / 2, 150);
  env.play(osc);
}

function oscStop() {
  background(220);
  text('click and drag mouse', width / 2, 150);
  env.triggerRelease(osc);
}

function draw() {
  let freq = map(mouseY, height, 0, 440, 880);
  osc.freq(freq);

  let dtime = map(mouseX, 0, width, 0.1, 0.5);
  delay.delayTime(dtime);
}