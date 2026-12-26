// Original selected Site project cover artwork.
export function paintCover(canvas,index){
 const c=canvas.getContext('2d'),tau=Math.PI*2,hue=[254,345,182][index];
 let seed=230;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function tone(l,a=1,offset=0){return 'hsla('+(hue+offset)+',88%,'+l+'%,'+a+')'}
 function line(coords,stroke,width=1,fill){
   c.beginPath();for(const [x,y] of coords)c.lineTo(x,y);
   if(fill){c.closePath();c.fillStyle=fill;c.fill()}
   c.strokeStyle=stroke;c.lineWidth=width;c.stroke()
 }
 function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
 const bg=c.createRadialGradient(415,240,25,410,180,470);
 bg.addColorStop(0,tone(25,.98));bg.addColorStop(1,'#10101e');c.fillStyle=bg;c.fillRect(0,0,820,428);
 for(let i=0;i<1000;i++)dot(rand()*820,rand()*428,rand()*1.35,tone(85,rand()*.48));
 c.lineJoin='round';
 if(index===0){
   for(let j=-7;j<=7;j++)for(let s of [-1,1]){
     const y=210+j*47,x=410+s*257;
     line([[410,210+j*8],[x,y],[410+s*420,y]],tone(71,.42),1.5);
     dot(x,y,4,tone(85));dot(x+s*(20+rand()*130),y,3,tone(83))
   }
   for(let k=2;k>=0;k--){
     const y=115+84*k;
     let a=[207,y],b=[410,y-79],d=[613,y],e=[410,y+80];
     const fill=c.createLinearGradient(207,y,613,y);
     fill.addColorStop(0,tone(44,.96));fill.addColorStop(.5,tone(73,.94));fill.addColorStop(1,tone(29,.93));
     line([a,e,d,[613,y+30],[410,y+110],[207,y+30]],tone(78),2,fill);
     line([a,b,d,e],tone(90),2.5,k===1?tone(70,.97):tone(20,.96));
     for(let z=0;z<4;z++)dot(556+z*11,y+38-z*4,3,'#f6eaff');
     for(let j=0;j<7;j++){const r=25+j*17;line([[410-r,y],[410,y-r*.39],[410+r,y],[410,y+r*.39],[410-r,y]],tone(90,.48),1.4)}
   }
 }else if(index===1){
   for(let i=-27;i<=27;i++){
     const x=i*14+410,v=Math.exp(-i*i/246),height=16+v*(200+Math.cos(i*.49)*95+rand()*54);
     for(const sign of [-1,1]){
       const y=214+sign*height*(sign<0?.54:.42);
       line([[x,214],[x,y]],tone(66,.64,sign*22),2);
       dot(x,y,4,tone(84,1,sign*22));dot(x,y,9,tone(72,.14,sign*22))
     }
   }
   for(let n=0;n<16;n++){
     const pts=[];
     for(let i=-415;i<=415;i+=3)pts.push([410+i,214+(118-n*3)*Math.sin(i/64+n*.072)*Math.exp(-i*i/48900)]);
     line(pts,tone(93-n*2,.92,7-n),2)
   }
 }else{
   for(let k=0;k<3;k++){
     for(let j=0;j<57;j++){
       let pts=[];
       for(let x=-10;x<840;x+=5){
         const a=x/128+j*.024+k*2.09;
         pts.push([x,214+Math.sin(a)*128+Math.cos(x/57+j*.04)*24+(j-28)*1.03])
       }
       line(pts,tone(62+j*.42,.42,k*21),1.25);
       for(let n=0;n<4;n++){const [x,y]=pts[Math.floor(rand()*pts.length)];dot(x,y,rand()*2.6,tone(90,.83))}
     }
   }
 }
}
