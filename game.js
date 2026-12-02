const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('high-score');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayText = document.getElementById('overlay-text');
const startButton = document.getElementById('start-button');

const W = canvas.width, H = canvas.height;
const FLOOR = H - 48, CEILING = 48;
const player = { x: 150, y: FLOOR - 30, w: 28, h: 30, vy: 0, gravity: 1, grounded: true, trail: [] };
let obstacles = [], particles = [], score = 0, highScore = Number(localStorage.getItem('highScore') || 0);
let speed = 5, running = false, gameOver = false, lastTime = 0, spawnTimer = 0;
highScoreEl.textContent = highScore;

function reset() {
  player.y = FLOOR - player.h; player.vy = 0; player.gravity = 1; player.grounded = true;
  player.trail = []; obstacles = []; particles = []; score = 0; speed = 5; spawnTimer = 0;
  scoreEl.textContent = '0'; gameOver = false; running = true; overlay.classList.add('hidden');
  lastTime = performance.now(); requestAnimationFrame(loop);
}
function flipGravity() {
  if (!running) { if (!gameOver) reset(); return; }
  if (!player.grounded) return;
  player.gravity *= -1; player.grounded = false;
  player.vy = player.gravity * 1.8;
  for (let i = 0; i < 5; i++) player.trail.push({x:player.x, y:player.y, life:1});
}
function spawnObstacle() {
  const top = Math.random() < .5;
  const h = 28 + Math.random() * 28;
  obstacles.push({ x: W + 20, y: top ? CEILING : FLOOR - h, w: 25 + Math.random()*15, h });
}
function burst(x,y) {
  for(let i=0;i<18;i++) particles.push({x,y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,life:1});
}
function hit(a,b) {
  return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
}
function endGame() {
  running = false; gameOver = true;
  if(score > highScore) { highScore = score; localStorage.setItem('highScore', highScore); highScoreEl.textContent = highScore; }
  overlayTitle.innerHTML = 'OYUN <span>BİTTİ</span>';
  overlayText.textContent = `Skorun: ${score} — Yeniden denemek için R tuşuna bas.`;
  startButton.textContent = 'TEKRAR OYNA';
  overlay.classList.remove('hidden');
}
function draw() {
  ctx.clearRect(0,0,W,H);
  const hue = (score / 500 * 35) % 360;
  ctx.fillStyle = `hsl(${245+hue/8}, 45%, 8%)`; ctx.fillRect(0,0,W,H);
  ctx.strokeStyle = '#272344'; ctx.lineWidth = 1;
  for(let x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  ctx.fillStyle = '#65f4ef'; ctx.shadowColor = '#65f4ef'; ctx.shadowBlur = 15;
  ctx.fillRect(0,CEILING,W,3); ctx.fillRect(0,FLOOR,W,3); ctx.shadowBlur = 0;
  player.trail.forEach(t=>{ctx.globalAlpha=t.life*.25;ctx.fillStyle='#8b7cff';ctx.fillRect(t.x,t.y,player.w,player.h);});
  ctx.globalAlpha=1;
  ctx.fillStyle='#f4f1ff'; ctx.shadowColor='#65f4ef'; ctx.shadowBlur=18;
  ctx.fillRect(player.x,player.y,player.w,player.h); ctx.shadowBlur=0;
  obstacles.forEach(o=>{ctx.fillStyle='#ff4f9a';ctx.shadowColor='#ff4f9a';ctx.shadowBlur=12;ctx.fillRect(o.x,o.y,o.w,o.h);});
  ctx.shadowBlur=0;
  particles.forEach(p=>{ctx.globalAlpha=p.life;ctx.fillStyle='#65f4ef';ctx.fillRect(p.x,p.y,3,3);});
  ctx.globalAlpha=1;
}
function update(dt) {
  const step = Math.min(dt/16.67, 2);
  score += Math.floor(step); scoreEl.textContent = score;
  speed = Math.min(5 + score/500, 12);
  player.vy += player.gravity * .55 * step;
  player.y += player.vy * step;
  if(player.gravity===1 && player.y+player.h>=FLOOR){player.y=FLOOR-player.h;player.vy=0;player.grounded=true;}
  if(player.gravity===-1 && player.y<=CEILING){player.y=CEILING;player.vy=0;player.grounded=true;}
  player.trail.forEach(t=>t.life-=.06*step); player.trail=player.trail.filter(t=>t.life>0);
  spawnTimer += dt;
  if(spawnTimer > Math.max(650, 1400-score*1.2)){spawnObstacle();spawnTimer=0;}
  obstacles.forEach(o=>o.x-=speed*step); obstacles=obstacles.filter(o=>o.x+o.w>0);
  particles.forEach(p=>{p.x+=p.vx*step;p.y+=p.vy*step;p.life-=.035*step;});
  particles=particles.filter(p=>p.life>0);
  const box={x:player.x+3,y:player.y+3,w:player.w-6,h:player.h-6};
  for(const o of obstacles) if(hit(box,o)){burst(player.x+14,player.y+15);endGame();break;}
}
function loop(now) {
  if(!running)return;
  const dt=now-lastTime; lastTime=now;
  update(dt); draw();
  if(running)requestAnimationFrame(loop);
}
function action(){ if(gameOver){reset();return;} flipGravity(); }
window.addEventListener('keydown',e=>{
  if(['Space','ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();action();}
  if(e.code==='KeyR' && gameOver)reset();
});
canvas.addEventListener('pointerdown',action);
startButton.addEventListener('click',()=>{if(gameOver)reset();else reset();});
draw();
