document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('sp-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='TRANSMITTING...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ SIGNAL RECEIVED';b.style.borderColor='var(--volt)';b.style.color='var(--volt)';b.style.boxShadow='0 0 20px rgba(163,230,53,.12)';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.borderColor='';b.style.color='';b.style.boxShadow=''},3000)},1500)})}
    // Photon beams + grid lines + light particles
    const cv=document.getElementById('photon-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    // Photon beams (short fast streaks)
    const beams=[];for(let i=0;i<6;i++){beams.push({x:Math.random()*w,y:Math.random()*h,len:Math.random()*40+20,angle:-(Math.PI/2)+((Math.random()-.5)*.4),speed:Math.random()*1.5+.8,o:Math.random()*.02+.005,life:0,maxLife:Math.random()*80+40,
    color:Math.random()>.5?'6,182,212':'129,140,248'})}
    // Grid lines (faint horizontal)
    const grids=[];for(let i=0;i<6;i++){grids.push({y:h*.15+i*(h*.15),o:Math.random()*.008+.002,phase:Math.random()*Math.PI*2})}
    // Light particles (photons)
    const photons=[];for(let i=0;i<22;i++){photons.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*.7+.2,vy:-(Math.random()*.2+.05),vx:(Math.random()-.5)*.08,o:Math.random()*.05+.015,phase:Math.random()*Math.PI*2,
    color:['6,182,212','129,140,248','163,230,53','103,232,249'][Math.floor(Math.random()*4)]})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.008;
    // Beams
    beams.forEach(b=>{b.life++;
    const dx=Math.cos(b.angle)*b.speed;const dy=Math.sin(b.angle)*b.speed;
    b.x+=dx;b.y+=dy;
    if(b.life>b.maxLife||b.y<-20||b.x<-20||b.x>w+20){b.x=Math.random()*w;b.y=h+20;b.life=0;b.maxLife=Math.random()*80+40}
    const prog=b.life/b.maxLife;const fadeA=prog<.15?prog/0.15:prog>.8?(1-prog)*5:1;
    const ex=b.x-Math.cos(b.angle)*b.len;const ey=b.y-Math.sin(b.angle)*b.len;
    const g=ctx.createLinearGradient(b.x,b.y,ex,ey);
    g.addColorStop(0,`rgba(${b.color},${b.o*fadeA})`);g.addColorStop(1,`rgba(${b.color},0)`);
    ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(ex,ey);ctx.strokeStyle=g;ctx.lineWidth=1;ctx.stroke();
    ctx.beginPath();ctx.arc(b.x,b.y,.8,0,Math.PI*2);ctx.fillStyle=`rgba(${b.color},${b.o*fadeA*1.5})`;ctx.fill()});
    // Grids
    grids.forEach(g=>{const fl=.5+.5*Math.sin(t+g.phase);
    ctx.beginPath();ctx.moveTo(0,g.y);ctx.lineTo(w,g.y);ctx.strokeStyle=`rgba(6,182,212,${g.o*fl})`;ctx.lineWidth=.5;ctx.stroke()});
    // Photons
    photons.forEach(p=>{p.y+=p.vy;p.x+=p.vx;
    if(p.y<-10){p.y=h+10;p.x=Math.random()*w}
    const fl=.3+.7*Math.sin(t*3+p.phase);
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*fl,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*fl})`;ctx.fill()});
    requestAnimationFrame(dr)}dr()}
});
