// Original particle halo and signal waves from the selected Site.
export function initializePortrait(root) {
 const controller=new AbortController(),signal=controller.signal,observers=[],cleanups=[];
 const resizeObserver=callback=>{const observer=new ResizeObserver(callback);observers.push(observer);return observer;};
 const intersectionObserver=callback=>{const observer=new IntersectionObserver(callback);observers.push(observer);return observer;};
/* A field of points on a distorted torus behind the portrait. Redraw on
   resize only. A small CSS shift tracks a mouse without a render loop. */
(()=>{
 const canvas=root.querySelector('#halo'),context=canvas.getContext('2d'),hero=root;
 const randomSource=()=>{let s=17852;return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296}};
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(w===0||h===0)return;
  const density=Math.min(2,window.devicePixelRatio||1.5);
  canvas.width=w*density; canvas.height=h*density;
  context.setTransform(canvas.width/1040,0,0,canvas.height/960,0,0);
  const ctx=context,rand=randomSource(),tau=Math.PI*2;
  ctx.translate(520,491);ctx.globalCompositeOperation="lighter";
  let paint=ctx.createLinearGradient(-360,210,350,-238);
  paint.addColorStop(0,'#315cdd');paint.addColorStop(.29,'#8987ff');paint.addColorStop(.6,'#9863f9');paint.addColorStop(1,'#be64fc');
  ctx.fillStyle=paint;ctx.strokeStyle=paint;
  function coords(t,s){
    const a=t+.16*Math.sin(t*2+.8),p=3*t+s+.5;
    const r=319+31*Math.sin(3*t+.2)+18*Math.cos(t*5)+42*Math.cos(p)+14*Math.sin(s*2+3*t);
    return [Math.cos(a)*r*1.02+18*Math.sin(2*t+s),Math.sin(a)*r*.94+28*Math.cos(t*2+s*.4)+27]
  }
  for(let i=0;i<65;i++){
    const s=i/64*tau;
    ctx.beginPath();for(let j=0;j<=400;j++){const p=coords(j/400*tau,s);if(j===0)ctx.moveTo(...p);else ctx.lineTo(...p)}
    ctx.lineWidth=i%7?.78:1.18;ctx.globalAlpha=i%7?.067:.21;ctx.stroke()
  }
  for(let i=0;i<30000;i++){
    let t=rand()*tau,s=rand()*tau,p=coords(t,s),k=rand(),spread=2+Math.pow(k,3)*130;
    const x=p[0]+(rand()-.5)*spread,y=p[1]+(rand()-.5)*spread;
    let r=rand();r=.28+r*r*r*1.82;
    ctx.globalAlpha=(.1+rand()*.74)*(1-k*.6);
    ctx.fillRect(x,y,r,r);
  }
  for(let j=0;j<3;j++){
   ctx.beginPath();ctx.ellipse(0,5,398+j*21,337+j*20,-.85,0,tau);ctx.globalAlpha=.2-j*.04;ctx.lineWidth=1;ctx.stroke()
  }
  for(let i=0;i<230;i++){
    let a=rand()*tau,r=260+rand()*271,x=Math.cos(a)*r,y=Math.sin(a)*r;
    ctx.globalAlpha=rand()*.55;ctx.beginPath(); ctx.arc(x,y,.25+rand()*1.6,0,tau);ctx.fill()
  }
  ctx.globalAlpha=1;
 }
 resizeObserver(draw).observe(canvas);
 const mouse=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
 hero.addEventListener('pointermove',e=>{
   if(!mouse.matches || hero.classList.contains("paused"))return;
   const b=hero.getBoundingClientRect();
   canvas.style.translate=((e.clientX-b.left)/b.width-.5)*21+'px '+((e.clientY-b.top)/b.height-.5)*16+'px'
 });
 hero.addEventListener('pointerleave',()=>{canvas.style.translate='0px 0px'},{signal});
})();
// Moving field of curved signal paths. Pointer input deflects nearby paths.
(()=>{
 const canvas=root.querySelector('#current'),ctx=canvas.getContext('2d'),hero=canvas.parentElement,control=root.querySelector('#motion');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let w,h,t=0,last=0,raf=0,visible=true,paused=reduce.matches,x=0,y=0,weight=0,hover=0;
 const waves=25;
 function paint(){
   ctx.clearRect(0,0,w,h);
   const compact=w<801;
   const grad=ctx.createLinearGradient(0,0,w,0);
   for(const [pos,alpha] of [[0,.72],[.12,.24],[.32,.14],[.49,.64],[.72,.84],[1,1]])grad.addColorStop(pos,'rgba(165,131,255,'+alpha+')');
   ctx.strokeStyle=grad;
   const amp=compact?h*.09:h*.11;
   const stride=w<700?8:13;
   for(let i=0;i<waves;i++){
     const v=i/(waves-1)-.5,phase=t*.51+v*2.6;
     function path(px){
       const f=px/w;
       let py=h*(compact?.80:.77)+amp*(Math.cos(f*6.1+phase)+.45*Math.sin(f*10-phase*1.1)+v*1.22)-f*f*h*(compact?.12:.31);
       if(weight>.005) py+=weight*85*Math.exp(-((px-x)**2+(py-y)**2)/36000)*Math.tanh((py-y)/60);
       return py;
     }
     ctx.lineWidth=i%6===0?1.4:.8;
     ctx.globalAlpha=.14+.25*Math.pow(Math.cos(v*3),2);
     ctx.beginPath();
     for(let px=-1;px<w+stride;px+=stride)ctx.lineTo(px,path(px));
     ctx.stroke();
     if(i%3===0){
       const px=((t*(30+i*.6)+w*i*.347)%(w+130))-50,py=path(px);
       ctx.beginPath();ctx.moveTo(px,py);
       for(let j=2;j<=40;j+=2)ctx.lineTo(px-j,path(px-j));
       ctx.globalAlpha=.75;ctx.stroke();ctx.globalAlpha=px<w*.43?.37:.92;ctx.fillStyle='#e5dfff';
       ctx.beginPath();ctx.arc(px,py,1.85,0,Math.PI*2);ctx.fill();
     }
   }
   for(let i=0;i<Math.min(180,w/7);i++){
     let px=(w*(i*.618034%1)+t*(3+i%6))%w,py=(i*107.38%h)+Math.sin(t*.6+i)*11;
     const d=Math.hypot(px-x,py-y),strength=weight*Math.max(0,1-d/155);
     ctx.globalAlpha=.18+strength*.73+.1*Math.cos(i+t);
     ctx.fillStyle='#c2afff';ctx.beginPath();ctx.arc(px,py,.55+i%4*.22+strength,0,7);ctx.fill();
     if(strength>.18){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(px,py);ctx.globalAlpha=.46*strength;ctx.stroke()}
   }
   ctx.globalAlpha=1;
 }
 function frame(now){
   if(now-last>32){t+=Math.min(60,now-last)*.001;last=now;weight+=(hover-weight)*.13;paint()}
   raf=requestAnimationFrame(frame)
 }
 function sync(){
   cancelAnimationFrame(raf);
   hero.classList.toggle('paused',paused);
   control.classList.toggle('still',paused);
   control.title=paused?'Play animation':'Pause animation';
   control.setAttribute('aria-label',control.title);
   if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(frame)
 }
 function move(e){if(paused)return;const rect=canvas.getBoundingClientRect();x=e.clientX-rect.left;y=e.clientY-rect.top;hover=1}
 hero.addEventListener('pointermove',move,{signal});
 hero.addEventListener('pointerdown',move,{signal});
 for(const ev of ['pointerleave','pointercancel','pointerup'])hero.addEventListener(ev,()=>hover=0,{signal});
 control.onclick=()=>{paused=!paused;sync()};
 reduce.addEventListener('change',()=>{paused=reduce.matches;sync()},{signal});
 resizeObserver(()=>{
   const ratio=Math.min(devicePixelRatio,1.6);
   w=canvas.clientWidth;h=canvas.clientHeight;
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
   ctx.setTransform(ratio,0,0,ratio,0,0);paint()
 }).observe(canvas);
 intersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
 document.addEventListener('visibilitychange',sync,{signal});cleanups.push(()=>cancelAnimationFrame(raf));sync();
})();

 return ()=>{controller.abort();observers.forEach(observer=>observer.disconnect());cleanups.forEach(cleanup=>cleanup());};
}
