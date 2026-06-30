/* ─── CUSTOM CURSOR ─── */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
const trail = document.getElementById('cursor-trail');
let mx=0,my=0, rx=0,ry=0, tx=0,ty=0;

document.addEventListener('mousemove', e=>{
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
});

function animateCursor(){
  rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
  tx += (mx-tx)*0.08; ty += (my-ty)*0.08;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  trail.style.left=tx+'px'; trail.style.top=ty+'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a,button,.btn-3d-primary,.btn-3d-outline,.skill-card,.project-card,.cert-item,.ach-card,.exp-card,.social-btn,.contact-item,.soft-pill,.edu-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
});

/* ─── PARTICLES ─── */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles=[];

function resize(){
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor(){
    this.x=Math.random()*canvas.width;
    this.y=Math.random()*canvas.height;
    this.size=Math.random()*2+0.5;
    this.speedX=(Math.random()-0.5)*0.4;
    this.speedY=(Math.random()-0.5)*0.4;
    this.opacity=Math.random()*0.5+0.1;
    this.color=Math.random()>0.5?'123,47,247':'0,229,255';
  }
  update(){
    this.x+=this.speedX; this.y+=this.speedY;
    if(this.x<0||this.x>canvas.width) this.speedX*=-1;
    if(this.y<0||this.y>canvas.height) this.speedY*=-1;
  }
  draw(){
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fillStyle=`rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

for(let i=0;i<120;i++) particles.push(new Particle());

function connectParticles(){
  for(let a=0;a<particles.length;a++){
    for(let b=a+1;b<particles.length;b++){
      const dx=particles[a].x-particles[b].x;
      const dy=particles[a].y-particles[b].y;
      const dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<120){
        ctx.beginPath();
        ctx.strokeStyle=`rgba(123,47,247,${0.1*(1-dist/120)})`;
        ctx.lineWidth=0.5;
        ctx.moveTo(particles[a].x,particles[a].y);
        ctx.lineTo(particles[b].x,particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{ p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ─── SCROLL REVEAL ─── */
const revealEls = document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
},{threshold:0.1});
revealEls.forEach(el=>observer.observe(el));

/* ─── 3D CARD TILT ─── */
document.querySelectorAll('.skill-card,.project-card,.ach-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const rect=card.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-0.5;
    const y=(e.clientY-rect.top)/rect.height-0.5;
    card.style.transform=`perspective(600px) rotateX(${-y*12}deg) rotateY(${x*12}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='';
  });
});

/* ─── ACTIVE NAV ─── */
const sections=document.querySelectorAll('section[id]');
window.addEventListener('scroll',()=>{
  let current='';
  sections.forEach(s=>{
    if(window.scrollY>=s.offsetTop-200) current=s.getAttribute('id');
  });
  document.querySelectorAll('.nav-links li').forEach(li=>{
    li.classList.remove('active');
    if(li.querySelector('a')?.getAttribute('href')==='#'+current) li.classList.add('active');
  });
});

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el, target, suffix=''){
  let count=0;
  const step=target/60;
  const timer=setInterval(()=>{
    count=Math.min(count+step, target);
    el.textContent=Number.isInteger(target)?Math.round(count)+suffix:count.toFixed(1)+suffix;
    if(count>=target) clearInterval(timer);
  },25);
}
const statsObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      document.querySelectorAll('.stat-num').forEach(el=>{
        const val=parseFloat(el.textContent);
        animateCounter(el,val,el.textContent.includes('+') ? '+' : '');
      });
      statsObs.disconnect();
    }
  });
},{threshold:0.5});
const statsBar=document.querySelector('.stats-bar');
if(statsBar) statsObs.observe(statsBar);
