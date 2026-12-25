/* Text-art Indian city scenery for the site footer.
   Four cities, three landmarks each. Click the scene to change city.
   The sky follows the visitor's local time; birds, kites, clouds and boats move. */
(()=>{
'use strict';
const box=document.getElementById('scenery');if(!box)return;

/* ---------- helpers ---------- */
const rnd=s=>{s=Math.imul(s^s>>>15,0x2c1b3c6d);s=Math.imul(s^s>>>12,0x297a2d39);return((s^s>>>15)>>>0)/4294967296};
const PI=Math.PI;
function grad(g,y0,y1,stops){const l=g.createLinearGradient(0,y0,0,y1);stops.forEach(([o,c])=>l.addColorStop(o,c));return l}
function poly(g,pts,c){g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))g.lineTo(p[0],p[1]);g.closePath();g.fillStyle=c;g.fill()}
function disc(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=c;g.fill()}
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function arch(g,x,yb,w,h,c,pointed){
  g.beginPath();g.moveTo(x-w/2,yb);g.lineTo(x-w/2,yb-h+w/2);
  if(pointed){g.quadraticCurveTo(x-w/2,yb-h+w*.12,x,yb-h);g.quadraticCurveTo(x+w/2,yb-h+w*.12,x+w/2,yb-h+w/2)}
  else g.arc(x,yb-h+w/2,w/2,PI,0);
  g.lineTo(x+w/2,yb);g.closePath();g.fillStyle=c;g.fill();
}
function dome(g,x,yb,rx,ry,c,fin){g.beginPath();g.ellipse(x,yb,rx,ry,0,PI,0);g.closePath();g.fillStyle=c;g.fill();if(fin){g.strokeStyle=fin;g.lineWidth=Math.max(2,rx*.12);g.beginPath();g.moveTo(x,yb-ry);g.lineTo(x,yb-ry-rx*.6);g.stroke()}}
function spire(g,x,yb,w,h,c,rib){
  g.beginPath();g.moveTo(x-w/2,yb);g.bezierCurveTo(x-w/2,yb-h*.6,x-w*.14,yb-h*.85,x,yb-h);g.bezierCurveTo(x+w*.14,yb-h*.85,x+w/2,yb-h*.6,x+w/2,yb);g.closePath();g.fillStyle=c;g.fill();
  g.strokeStyle=rib;g.lineWidth=Math.max(1.5,w*.06);g.beginPath();for(const f of[-.3,0,.3]){g.moveTo(x+f*w,yb);g.quadraticCurveTo(x+f*w*.6,yb-h*.6,x,yb-h)}g.stroke();
  g.fillStyle=rib;g.fillRect(x-w*.04,yb-h-w*.35,w*.08,w*.35);
}
function shade(g,x,y,w,h,a){g.fillStyle=`rgba(60,30,10,${a||.2})`;g.fillRect(x,y,w,h)}
function treeline(g,x0,x1,y,c,seed,sz){for(let x=x0,i=0;x<x1;x+=sz*.8,i++){const h=sz*(.6+rnd(i+seed)*.7);disc(g,x,y-h*.4,h*.55,c)}}
function palm(g,x,G,h){g.strokeStyle='#7a5c3e';g.lineWidth=h*.06;g.beginPath();g.moveTo(x,G);g.quadraticCurveTo(x+h*.12,G-h*.5,x+h*.05,G-h);g.stroke();g.strokeStyle='#2f6b34';g.lineWidth=h*.05;for(const a of[-2.6,-2.1,-1.6,-1.1,-.5,0]){g.beginPath();g.moveTo(x+h*.05,G-h);g.quadraticCurveTo(x+h*.05+Math.cos(a)*h*.3,G-h+Math.sin(a)*h*.18-h*.08,x+h*.05+Math.cos(a)*h*.42,G-h+Math.sin(a)*h*.05+h*.12);g.stroke()}}
function lamp(g,x,G,h){rect(g,x-2,G-h,4,h,'#3d3d3d');disc(g,x,G-h-4,7,'#f2b705')}

let tod='day';
function sky(g,W,G,hz){const c=tod==='dusk'?'#ffcf9e':tod==='night'?'#dfe5f2':hz;g.fillStyle=grad(g,0,G,[[0,'#fff'],[.5,'#fff'],[1,c]]);g.fillRect(0,0,W,G)}

/* ---------- Delhi ---------- */
function qutub(g,x,G,k){
  const h=380*k,f=[0,.33,.58,.78,.92,1],wb=60*k,wt=26*k,wy=y=>wt+(wb-wt)*((G-y)/h<0?0:1-(G-y)/h);
  rect(g,x-90*k,G-22*k,180*k,22*k,'#c58b68');
  for(let i=0;i<5;i++){
    const y0=G-h*f[i],y1=G-h*f[i+1],w0=wy(y0),w1=wy(y1);
    const c=i<3?(i%2?'#a94c33':'#b9583e'):(i===3?'#e3d3bd':'#d8c3a8');
    poly(g,[[x-w0/2,y0],[x+w0/2,y0],[x+w1/2,y1],[x-w1/2,y1]],c);
    g.strokeStyle=i<3?'#7e3221':'#a38c70';g.lineWidth=2*k;g.beginPath();
    for(let j=-2;j<=2;j++){g.moveTo(x+j*w0/6,y0);g.lineTo(x+j*w1/6,y1)}g.stroke();
    poly(g,[[x,y0],[x+w0/2,y0],[x+w1/2,y1],[x,y1]],'rgba(60,20,10,.22)');
    rect(g,x-w1/2-9*k,y1-2*k,w1+18*k,9*k,'#6e2c1d');rect(g,x-w1/2-9*k,y1-2*k,w1+18*k,2.5*k,'#e7b99a');
  }
  dome(g,x,G-h,14*k,16*k,'#cdb89c','#5a3a22');
}
function indiaGate(g,x,G,k){
  const hw=108*k,H=310*k,st='#d6a46c',lt='#f0cf9c',dk='#4e2f1b',sh='rgba(70,35,10,.24)';
  const yb=G-H*.74,ya=G-H*.9,yt=G-H*.97;
  rect(g,x-hw-12*k,G-16*k,2*hw+24*k,16*k,'#b98955');
  rect(g,x-hw,yb,2*hw,G-yb-16*k,st);
  rect(g,x-hw-10*k,yb-10*k,2*hw+20*k,12*k,'#c48f58');rect(g,x-hw-10*k,yb-10*k,2*hw+20*k,3*k,lt);
  rect(g,x-hw+16*k,ya,2*hw-32*k,yb-ya-10*k,st);rect(g,x-hw*.62,ya+12*k,hw*1.24,9*k,'#8a5f3b');
  rect(g,x-hw+6*k,ya-8*k,2*hw-12*k,9*k,'#c48f58');
  rect(g,x-hw+40*k,yt,2*hw-80*k,ya-yt-8*k,st);
  dome(g,x,yt,34*k,13*k,'#c48f58');
  arch(g,x,G-16*k,82*k,H*.6,dk,false);
  rect(g,x-hw+18*k,yb+22*k,22*k,70*k,'#c3925d');rect(g,x+hw-40*k,yb+22*k,22*k,70*k,'#c3925d');
  shade(g,x+hw-24*k,yb,24*k,G-yb-16*k,.25);g.fillStyle=sh;g.fillRect(x+hw-40*k,yt,0,0);
}
function redFort(g,x,G,k,W){
  const red='#b8432f',lt='#dc6a50',wh='#f2ede3',T=G-120*k;
  rect(g,x-280*k,T,W-x+300*k,G-T,red);rect(g,x-280*k,T,W-x+300*k,4*k,lt);
  rect(g,x-280*k,G-26*k,W-x+300*k,26*k,'#93321f');
  for(let xx=x-280*k;xx<W;xx+=16*k)arch(g,xx+6*k,T,10*k,14*k,red,true);
  for(const bx of[x-280*k,x+250*k,x+520*k]){if(bx>W+40)continue;rect(g,bx-24*k,T-30*k,48*k,G-T+30*k,'#c24b34');shade(g,bx+6*k,T-30*k,18*k,G-T+30*k,.22);dome(g,bx,T-30*k,20*k,18*k,wh,'#7a5a3a')}
  const gw=70*k,gt=G-200*k;
  rect(g,x-gw,gt,2*gw,G-gt,'#c44c34');shade(g,x+gw-18*k,gt,18*k,G-gt,.2);
  arch(g,x,G,52*k,112*k,'#4a2218',true);
  rect(g,x-gw,gt,2*gw,5*k,lt);
  for(let i=-3;i<=3;i++)dome(g,x+i*18*k,gt,8*k,10*k,wh);
  for(const d of[-1,1]){const tx=x+d*(gw+12*k);rect(g,tx-13*k,G-250*k,26*k,250*k,'#c9503a');shade(g,tx+1*k,G-250*k,12*k,250*k,.2);rect(g,tx-18*k,G-254*k,36*k,6*k,wh);
    for(const p of[-11,-4,4,11])rect(g,tx+p*k-1.5*k,G-274*k,3*k,20*k,wh);dome(g,tx,G-274*k,17*k,16*k,wh,'#7a5a3a')}
  const fx=x,fy=gt-70*k;g.strokeStyle='#4a4a4a';g.lineWidth=3*k;g.beginPath();g.moveTo(fx,gt);g.lineTo(fx,fy);g.stroke();
  rect(g,fx,fy,46*k,10*k,'#ff8a1e');rect(g,fx,fy+10*k,46*k,10*k,'#f4f4f4');rect(g,fx,fy+20*k,46*k,10*k,'#138808');disc(g,fx+23*k,fy+15*k,3.5*k,'#1a237e');
}
function delhi(g,W){
  const G=540,k=Math.min(1.1,W/2000);
  sky(g,W,G,'#f7e8d6');
  treeline(g,0,W,G,'#6c9a58',3,46);
  qutub(g,W*.15,G,k);
  redFort(g,W*.77,G,k,W);
  rect(g,0,G,W,60,'#bcdca2');
  const x=W*.46;
  poly(g,[[x-70*k,G],[x+70*k,G],[x+320*k,600],[x-320*k,600]],'#e6d6b8');
  for(let i=1;i<=4;i++){lamp(g,x-120*k-i*70*k,G+i*10,52*k);lamp(g,x+120*k+i*70*k,G+i*10,52*k)}
  indiaGate(g,x,G,k);
  return{water:[],sprite:'kites',ink:'#2b2b2b'};
}

/* ---------- Kolkata ---------- */
function dakshineswar(g,x,G,k){
  const cr='#e3c999',ochre='#b8462e',dk='#7a2a1c';
  rect(g,x-130*k,G-34*k,260*k,34*k,'#b5452e');for(let i=0;i<4;i++)rect(g,x-150*k+i*6*k,G-8*k*i,300*k-i*12*k,3*k,'#8f3322');
  rect(g,x-90*k,G-130*k,180*k,96*k,cr);for(const d of[-50,0,50])arch(g,x+d*k,G-34*k,24*k,52*k,dk,true);
  rect(g,x-96*k,G-136*k,192*k,9*k,ochre);rect(g,x-96*k,G-70*k,192*k,4*k,ochre);
  shade(g,x+60*k,G-130*k,30*k,96*k,.16);
  for(const d of[-70,-25,25,70])spire(g,x+d*k,G-136*k,30*k,52*k,cr,ochre);
  rect(g,x-62*k,G-182*k,124*k,8*k,ochre);rect(g,x-56*k,G-176*k,112*k,40*k,cr);
  for(const d of[-40,0,40])if(d)spire(g,x+d*k,G-182*k,28*k,50*k,cr,ochre);
  spire(g,x,G-182*k,50*k,98*k,cr,ochre);
  poly(g,[[x,G-300*k],[x+18*k,G-294*k],[x,G-288*k]],'#d6336c');
}
function howrah(g,x,deck,k){
  const span=360*k,t1=x-span*.48,t2=x+span*.48,top=deck-240*k,A=x-span,B=x+span,steel='#24343c';
  const pts=[[A,deck-8*k],[t1,top+8*k],[x-120*k,deck-110*k],[x+120*k,deck-110*k],[t2,top+8*k],[B,deck-8*k]];
  const chord=xx=>{for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];if(xx>=a[0]&&xx<=b[0])return a[1]+(b[1]-a[1])*(xx-a[0])/(b[0]-a[0])}return deck};
  g.strokeStyle=steel;g.lineWidth=3*k+1;g.beginPath();
  for(let xx=A;xx<B;xx+=28*k){g.moveTo(xx,chord(xx));g.lineTo(xx+14*k,deck);g.lineTo(xx+28*k,chord(xx+28*k))}
  g.stroke();
  g.lineWidth=9*k+1;g.beginPath();g.moveTo(A,deck-8*k);for(let xx=A;xx<=B;xx+=6)g.lineTo(xx,chord(xx));g.stroke();
  rect(g,A-12*k,deck-6*k,B-A+24*k,13*k,steel);
  for(const t of[t1,t2]){poly(g,[[t-20*k,deck+8*k],[t-10*k,top],[t+10*k,top],[t+20*k,deck+8*k]],'#1d2a31');rect(g,t-26*k,deck+6*k,52*k,60*k,'#55534d')}
  rect(g,x-80*k,deck-17*k,26*k,10*k,'#f2c200');rect(g,x+30*k,deck-17*k,26*k,10*k,'#f2c200');rect(g,x-10*k,deck-19*k,34*k,12*k,'#c92a2a');
}
function victoria(g,x,G,k){
  const m='#c5ccd6',sh='#939dab',dk='#4f5763',lt='#eef0f3';
  rect(g,x-200*k,G-74*k,400*k,74*k,m);rect(g,x-206*k,G-80*k,412*k,8*k,sh);
  for(let i=-8;i<=8;i++)if(Math.abs(i)>2)arch(g,x+i*22*k,G-16*k,12*k,36*k,dk,false);
  rect(g,x-78*k,G-150*k,156*k,150*k,m);arch(g,x,G,52*k,100*k,dk,false);rect(g,x-84*k,G-156*k,168*k,8*k,sh);
  shade(g,x+50*k,G-150*k,28*k,150*k,.12);
  rect(g,x-50*k,G-186*k,100*k,32*k,m);for(let i=-2;i<=2;i++)rect(g,x+i*18*k-3*k,G-182*k,6*k,24*k,sh);
  g.beginPath();g.ellipse(x,G-186*k,58*k,74*k,0,PI,0);g.closePath();g.fillStyle=m;g.fill();
  g.beginPath();g.ellipse(x,G-186*k,58*k,74*k,0,PI*1.5,0);g.lineTo(x,G-186*k);g.closePath();g.fillStyle='rgba(80,90,110,.18)';g.fill();
  rect(g,x-10*k,G-284*k,20*k,26*k,m);
  g.fillStyle='#2b2b2b';poly(g,[[x-6*k,G-284*k],[x+6*k,G-284*k],[x+3*k,G-312*k],[x-3*k,G-312*k]],'#2b2b2b');disc(g,x,G-316*k,4*k,'#2b2b2b');poly(g,[[x-3*k,G-306*k],[x-22*k,G-322*k],[x-4*k,G-298*k]],'#2b2b2b');poly(g,[[x+3*k,G-306*k],[x+22*k,G-322*k],[x+4*k,G-298*k]],'#2b2b2b');
  for(const d of[-1,1]){const tx=x+d*182*k;rect(g,tx-24*k,G-150*k,48*k,150*k,m);shade(g,tx+8*k,G-150*k,16*k,150*k,.12);rect(g,tx-28*k,G-154*k,56*k,6*k,sh);dome(g,tx,G-154*k,22*k,26*k,m,dk);
    const mx=x+d*104*k;dome(g,mx,G-80*k,15*k,18*k,m,dk)}
  rect(g,x-200*k,G-2,400*k,2,lt);
}
function kolkata(g,W){
  const G=500,k=Math.min(1.1,W/2000);
  sky(g,W,G,'#fbe3c8');
  for(let x=W*.24,i=0;x<W*.7;x+=16,i++){const h=12+rnd(i+7)*34;rect(g,x,G-h,15,h,'#d9bfb6')}
  g.fillStyle=grad(g,G,600,[[0,'#a7bec4'],[1,'#56778a']]);g.fillRect(0,G,W*.7,100);
  poly(g,[[W*.66,600],[W*.7,G],[W,G],[W,600]],'#b8d99c');
  rect(g,W*.7,G+30,W*.3,26,'#a9c9d4');
  treeline(g,W*.69,W,G,'#5d8f4c',9,40);
  dakshineswar(g,W*.12,G+16,k);
  howrah(g,W*.44,G-64*k,k);
  victoria(g,W*.84,G+22,k);
  return{water:[[0,G+6,W*.66,600]],sprite:'boats',ink:'#2b2b2b'};
}

/* ---------- Pune ---------- */
function sinhagad(g,x,G,k){
  const top=G-250*k;
  g.beginPath();g.moveTo(x-330*k,G);g.bezierCurveTo(x-240*k,G-90*k,x-200*k,top+30*k,x-150*k,top+6*k);
  g.lineTo(x+120*k,top);g.bezierCurveTo(x+170*k,top+40*k,x+220*k,G-110*k,x+320*k,G);g.closePath();g.fillStyle='#6f9157';g.fill();
  g.beginPath();g.moveTo(x-158*k,top+10*k);g.lineTo(x+126*k,top+4*k);g.lineTo(x+140*k,top+46*k);g.lineTo(x-176*k,top+50*k);g.closePath();g.fillStyle='#8a7357';g.fill();
  g.strokeStyle='#5e4a35';g.lineWidth=2*k;g.beginPath();for(let xx=x-160*k;xx<x+130*k;xx+=22*k){g.moveTo(xx,top+12*k);g.lineTo(xx+4*k,top+46*k)}g.stroke();
  rect(g,x-150*k,top-22*k,270*k,24*k,'#7b5b3e');for(let xx=x-150*k;xx<x+120*k;xx+=14*k)rect(g,xx,top-30*k,8*k,8*k,'#7b5b3e');
  for(const d of[-150,-40,70,120]){disc(g,x+d*k,top-10*k,18*k,'#6b4d33')}
  rect(g,x-20*k,top-66*k,40*k,44*k,'#e9dcc2');spire(g,x,top-66*k,34*k,40*k,'#e9dcc2','#b36b3c');
  g.strokeStyle='#4a3a2a';g.lineWidth=2.5*k;g.beginPath();g.moveTo(x+90*k,top-30*k);g.lineTo(x+90*k,top-100*k);g.stroke();
  poly(g,[[x+90*k,top-100*k],[x+132*k,top-88*k],[x+90*k,top-74*k]],'#f76707');
  g.strokeStyle='#cdbb94';g.lineWidth=4*k;g.beginPath();g.moveTo(x+250*k,G);g.lineTo(x+90*k,G-70*k);g.lineTo(x+190*k,G-120*k);g.lineTo(x+110*k,top+60*k);g.stroke();
}
function shaniwar(g,cx,G,k){
  const wall='#c8692e',sh='#9a4a1c',lt='#e89a5e',T=G-116*k;
  rect(g,cx-270*k,T,540*k,G-T,wall);rect(g,cx-270*k,T,540*k,4*k,lt);
  for(let x=cx-270*k;x<cx+270*k;x+=18*k)rect(g,x,T-10*k,10*k,10*k,lt);
  for(const o of[-270,-135,135,270]){const x=cx+o*k;rect(g,x-36*k,T-26*k,72*k,G-T+26*k,wall);g.beginPath();g.arc(x,T-26*k,36*k,PI,0);g.fillStyle=wall;g.fill();shade(g,x+6*k,T-26*k,30*k,G-T+26*k,.25)}
  rect(g,cx-86*k,T-110*k,172*k,G-T+110*k,'#d27a3c');shade(g,cx+50*k,T-110*k,36*k,G-T+110*k,.25);
  rect(g,cx-70*k,T-146*k,140*k,38*k,'#e08a48');
  for(let i=0;i<5;i++)arch(g,cx-52*k+i*26*k,T-110*k,14*k,26*k,'#5a3a22',true);
  poly(g,[[cx-82*k,T-146*k],[cx+82*k,T-146*k],[cx+60*k,T-170*k],[cx-60*k,T-170*k]],sh);
  g.strokeStyle='#5a3a22';g.lineWidth=2.5*k;g.beginPath();g.moveTo(cx,T-170*k);g.lineTo(cx,T-235*k);g.stroke();
  poly(g,[[cx,T-235*k],[cx+46*k,T-222*k],[cx,T-205*k]],'#f76707');
  arch(g,cx,G,84*k,120*k,'#5a3a22',true);
  for(let y=T-40*k;y<G-8*k;y+=18*k)for(let x=cx-30*k;x<cx+34*k;x+=18*k)disc(g,x,y,2.5*k,'#d8b06e');
}
function agaKhan(g,x,G,k){
  const c='#dfc694',sh='#c2a873',dk='#5e4c33',tr='#7d6b52',w=300*k;
  rect(g,x-w/2,G-112*k,w,112*k,c);rect(g,x-w/2-6*k,G-118*k,w+12*k,8*k,tr);rect(g,x-w/2-4*k,G-60*k,w+8*k,5*k,tr);
  for(let i=0;i<13;i++){const ax=x-w/2+12*k+i*(w-24*k)/12;arch(g,ax,G,14*k,40*k,dk,false);arch(g,ax,G-62*k,12*k,34*k,dk,false)}
  rect(g,x-56*k,G-160*k,112*k,160*k,c);rect(g,x-62*k,G-166*k,124*k,8*k,tr);
  for(const d of[-30,0,30]){arch(g,x+d*k,G,20*k,52*k,dk,false);arch(g,x+d*k,G-62*k,18*k,44*k,dk,false);arch(g,x+d*k,G-112*k,14*k,34*k,dk,false)}
  shade(g,x+30*k,G-160*k,26*k,160*k,.12);shade(g,x+w/2-26*k,G-112*k,26*k,112*k,.12);
  for(let i=-5;i<=5;i++)rect(g,x+i*10*k-2*k,G-178*k,4*k,12*k,tr);
  palm(g,x-w/2-36*k,G,130*k);palm(g,x+w/2+40*k,G,150*k);
}
function pune(g,W){
  const G=545,k=Math.min(1.1,W/2000);
  sky(g,W,G,'#e6efe9');
  g.beginPath();g.moveTo(0,G);for(let x=0;x<=W;x+=8){const n=.5+.3*Math.sin(x/190+1)+.2*Math.sin(x/70+3);g.lineTo(x,G-60-70*Math.min(1,Math.max(0,n*1.6-.4)))}g.lineTo(W,G);g.fillStyle='#c4d6cc';g.fill();
  sinhagad(g,W*.15,G,k);
  rect(g,0,G,W,60,'#bcdca2');
  shaniwar(g,W*.49,G,k*.85);
  poly(g,[[W*.49-40*k,G],[W*.49+40*k,G],[W*.49+130*k,600],[W*.49-130*k,600]],'#cdb58c');
  agaKhan(g,W*.82,G,k);
  return{water:[],sprite:'kites',ink:'#2b2b2b'};
}

/* ---------- Hyderabad ---------- */
function golconda(g,x,G,k){
  const top=G-230*k;
  g.beginPath();g.moveTo(x-300*k,G);
  const bumps=[[-240,-70],[-190,-120],[-130,-170],[-70,-205],[0,-230],[60,-200],[120,-150],[190,-90],[260,-30]];
  for(const[bx,by]of bumps)g.lineTo(x+bx*k,G+by*k);g.lineTo(x+300*k,G);g.closePath();g.fillStyle='#a1937f';g.fill();
  for(const[bx,by,r]of[[-200,-70,34],[-140,-118,38],[-60,-150,42],[30,-170,40],[110,-110,36],[180,-60,32],[-10,-80,46],[80,-50,40],[-120,-40,40]]){disc(g,x+bx*k,G+by*k,r*k,'#b3a58f');g.beginPath();g.arc(x+bx*k,G+by*k,r*k,-.3,PI*.7);g.strokeStyle='#7b6e5c';g.lineWidth=3*k;g.stroke()}
  g.strokeStyle='#8c6e4f';g.lineWidth=9*k;g.beginPath();g.moveTo(x-290*k,G-14*k);g.lineTo(x-200*k,G-84*k);g.lineTo(x-120*k,G-150*k);g.lineTo(x-40*k,G-200*k);g.lineTo(x-10*k,G-214*k);g.stroke();
  for(const[bx,by]of[[-270,-30],[-200,-90],[-120,-156],[-50,-205]]){rect(g,x+bx*k-10*k,G+by*k-16*k,20*k,18*k,'#8c6e4f')}
  rect(g,x-34*k,top-60*k,68*k,62*k,'#b89c78');shade(g,x+14*k,top-60*k,20*k,62*k,.2);
  for(const d of[-18,0,18])arch(g,x+d*k,top,12*k,30*k,'#4e3826',true);
  rect(g,x-40*k,top-66*k,80*k,8*k,'#8c6e4f');for(let i=-3;i<=3;i++)rect(g,x+i*11*k-3*k,top-76*k,6*k,10*k,'#8c6e4f');
}
function charminar(g,cx,G,s){
  const stone='#d9ab74',shd='rgba(70,35,10,.24)',dark='#5a3d27',lite='#f0cf9c',by=G-232*s;
  rect(g,cx-122*s,by,244*s,232*s,stone);rect(g,cx-122*s,by,244*s,6*s,lite);rect(g,cx-122*s,by+8*s,244*s,40*s,'#c79563');
  for(let i=0;i<7;i++)arch(g,cx-90*s+i*30*s,by+44*s,16*s,30*s,dark,true);
  for(let i=0;i<12;i++)rect(g,cx-120*s+i*20.5*s,by-9*s,10*s,9*s,'#c79563');
  dome(g,cx,by-6*s,30*s,26*s,'#e6c08c',dark);
  arch(g,cx,G,100*s,178*s,dark,true);
  for(const x of[cx-122*s,cx+122*s]){
    const tp=G-420*s;
    rect(g,x-18*s,tp+70*s,36*s,350*s,stone);g.fillStyle=shd;g.fillRect(x+1*s,tp+70*s,17*s,350*s);
    rect(g,x-12*s,tp+28*s,24*s,44*s,stone);g.fillRect(x+1*s,tp+28*s,11*s,44*s);
    for(const y of[tp+70*s,tp+150*s,by])rect(g,x-28*s,y-5*s,56*s,10*s,'#a5733f');
    g.beginPath();g.ellipse(x,tp+24*s,16*s,20*s,0,0,PI*2);g.fillStyle='#e7c391';g.fill();
    rect(g,x-1.5*s,tp-12*s,3*s,18*s,dark);
  }
}
function buddha(g,x,L,k){
  disc(g,x,L+30*k,70*k,'#8b8070');rect(g,x-74*k,L,148*k,40*k,'#8b8070');
  rect(g,x-34*k,L-34*k,68*k,34*k,'#c9c3b8');rect(g,x-26*k,L-50*k,52*k,16*k,'#b7b0a3');
  const w='#c3c0b8',s2='rgba(60,60,70,.22)',b=L-50*k;
  poly(g,[[x-26*k,b],[x+26*k,b],[x+20*k,b-130*k],[x-20*k,b-130*k]],w);
  poly(g,[[x,b],[x+26*k,b],[x+20*k,b-130*k],[x,b-130*k]],s2);
  g.strokeStyle='#b5b0a6';g.lineWidth=2*k;g.beginPath();for(const f of[-14,-4,6])g.moveTo(x+f*k,b),g.lineTo(x+f*k*.7,b-120*k);g.stroke();
  rect(g,x-23*k,b-150*k,46*k,22*k,w);
  rect(g,x+20*k,b-160*k,10*k,34*k,w);rect(g,x+18*k,b-172*k,14*k,14*k,w);
  disc(g,x,b-164*k,14*k,w);disc(g,x,b-180*k,7*k,'#c9c5bc');
}
function hyderabad(g,W){
  const G=540,k=Math.min(1.1,W/2000);
  sky(g,W,G,'#eaf4fa');
  for(let x=W*.6,i=0;x<W;x+=18,i++){const h=14+rnd(i+21)*40;rect(g,x,G-30-h,17,h,'#c6d0da')}
  golconda(g,W*.15,G,k);
  rect(g,0,G,W*.64,60,'#e6d7b8');
  const cx=W*.44,aw=['#e03131','#2f9e44','#f08c00','#1c7ed6','#c2255c'];
  for(let i=-5;i<=5;i++){if(Math.abs(i)<2)continue;const x=cx+i*62*k;poly(g,[[x-26*k,G+12],[x+26*k,G+12],[x+20*k,G-14*k],[x-20*k,G-14*k]],aw[(i+5)%5]);rect(g,x-22*k,G+12,4,26,'#7a5a3a');rect(g,x+18*k,G+12,4,26,'#7a5a3a')}
  charminar(g,cx,G,k*.86);
  g.fillStyle=grad(g,G-30,600,[[0,'#b3cfdc'],[1,'#5b8399']]);g.fillRect(W*.64,G-30,W*.36,90);
  buddha(g,W*.83,G-26,k);
  return{water:[[W*.64,G-24,W,600]],sprite:'boats',ink:'#2b2b2b'};
}

const scenes={
  hyderabad:{f:hyderabad,cap:'Hyderabad · Golconda, Charminar, Hussain Sagar'},
  kolkata:{f:kolkata,cap:'Kolkata · Dakshineswar, Howrah Bridge, Victoria Memorial'},
  delhi:{f:delhi,cap:'Delhi · Qutub Minar, India Gate, Red Fort'},
  pune:{f:pune,cap:'Pune · Sinhagad, Shaniwar Wada, Aga Khan Palace'}
};
const ORDER=['hyderabad','kolkata','delhi','pune'];

/* ---------- text-art renderer ---------- */
const LV=[[".","'"],[":",":"],["-","~"],["=","="],["+","+"],["*","*"],["o","x"],["#","#"],["%","&"],["@","@"]];
const cv=box.querySelector('canvas'),cap=box.querySelector('.scenery__cap'),ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FONT='600 9px "JetBrains Mono", Consolas, Menlo, monospace',CH=10,SKY=110;
let CW=5.4,cur='hyderabad',grid=null,raf=0,tick=0,played=false,visible=false,base=null,t0=performance.now();
try{const v=localStorage.getItem('sg-scene');cur=v&&ORDER.includes(v)?ORDER[(ORDER.indexOf(v)+1)%ORDER.length]:'hyderabad';localStorage.setItem('sg-scene',cur)}catch(e){}
const hr=new Date().getHours();tod=hr>=6&&hr<17?'day':hr>=17&&hr<19?'dusk':'night';
{const q=new URLSearchParams(location.search);if(scenes[q.get('scene')])cur=q.get('scene');if(['day','dusk','night'].includes(q.get('tod')))tod=q.get('tod')}
const dark=()=>document.documentElement.getAttribute('data-theme')==='dark';

function build(){
  const w=box.clientWidth,h=cv.clientHeight;if(!w||!h)return null;
  ctx.font=FONT;CW=ctx.measureText('M').width||5.4;
  const cols=Math.floor(w/CW),rows=Math.floor(h/CH),S=6,OW=cols*S;
  const off=document.createElement('canvas');off.width=OW;off.height=rows*S;
  const g=off.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,off.width,off.height);
  const sc=h/(600-SKY);g.setTransform(sc*S/CW,0,0,sc*S/CH,0,-SKY*sc*S/CH);
  const info=scenes[cur].f(g,w/sc);
  const px=g.getImageData(0,0,off.width,off.height).data;
  const D=new Float32Array(OW*rows*S);
  for(let i=0;i<D.length;i++)D[i]=1-(.299*px[i*4]+.587*px[i*4+1]+.114*px[i*4+2])/255;
  const toCell=([x0,y0,x1,y1])=>[x0*sc/CW,(y0-SKY)*sc/CH,x1*sc/CW,(y1-SKY)*sc/CH];
  const wat=info.water.map(toCell),inW=(x,y)=>wat.some(r=>x+.5>=r[0]&&x+.5<=r[2]&&y+.5>=r[1]&&y+.5<=r[3]);
  const cells=[],occ=new Uint8Array(cols*rows);
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    let r=0,gg=0,b=0,d=0,jxx=0,jyy=0,jxy=0;
    for(let j=0;j<S;j++)for(let i=0;i<S;i++){
      const X=x*S+i,Y=y*S+j,o=Y*OW+X;
      r+=px[o*4];gg+=px[o*4+1];b+=px[o*4+2];d+=D[o];
      if(X>0&&X<OW-1&&Y>0&&Y<rows*S-1){const gx=D[o+1]-D[o-1],gy=D[o+OW]-D[o-OW];jxx+=gx*gx;jyy+=gy*gy;jxy+=gx*gy}
    }
    const n=S*S;r/=n;gg/=n;b/=n;d/=n;
    if(d<.085)continue;
    const E=(jxx+jyy)/n,coh=Math.sqrt((jxx-jyy)**2+4*jxy*jxy)/(jxx+jyy+1e-9),seed=x*7919+y*104729;
    let ch;
    if(E>.03&&coh>.5&&d<.75){
      const a=((.5*Math.atan2(2*jxy,jxx-jyy)+PI/2)*180/PI+360)%180;
      ch=a<22.5||a>=157.5?(E>.12?'=':'-'):a<67.5?'\\':a<112.5?'|':'/';
    }else{
      const lv=Math.min(LV.length-1,Math.max(0,Math.floor(Math.pow((d-.085)/.8,.85)*LV.length)));
      ch=LV[lv][(x+y)&1];
    }
    const w2=inW(x,y)&&!/[|\\\/]/.test(ch);
    occ[y*cols+x]=w2?2:1;
    cells.push({x,y,ch,d,r,g:gg,b,lock:.18+.5*rnd(seed)+.3*(1-y/rows),w:w2});
  }
  const sp=makeSprites(cols,rows,info,wat,occ);
  return{w,h,cols,rows,cells,occ,sp,ox:(w-cols*CW)/2,oy:h-rows*CH,info};
}
function col(c,dk){
  if(dk){const m=.25+.35*(1-c.d);return `rgb(${c.r+(255-c.r)*m|0},${c.g+(255-c.g)*m|0},${c.b+(255-c.b)*m|0})`}
  const f=c.d<.2?.52:c.d<.35?.68:.86;return `rgb(${c.r*f|0},${c.g*f|0},${c.b*f|0})`;
}

/* ---------- living sky: birds, kites, clouds, sun/moon/stars, boats ---------- */
function makeSprites(cols,rows,info,wat,occ){
  const R=i=>rnd(i*31+cols);
  const free=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows&&!occ[y*cols+x];
  const sp={birds:[],kites:[],clouds:[],stars:[],boats:[],sun:null};
  const nb=Math.max(3,Math.round(cols/45));
  for(let i=0;i<nb;i++)sp.birds.push({x:R(i)*cols,y:1+Math.floor(R(i+50)*rows*.32),v:1.2+R(i+90)*1.6,ph:R(i+7)*6});
  for(let i=0;i<3;i++)sp.clouds.push({x:R(i+200)*cols,y:Math.floor(R(i+210)*rows*.18),v:.25+R(i+220)*.25,s:R(i+230)>.5?['.-~~~-.','(_______)']:['.--.','(____)']});
  if(info.sprite==='kites'&&tod!=='night'){const cs=['#e8590c','#1c7ed6','#d6336c','#2f9e44'];for(let i=0;i<3;i++){const ax=Math.floor(cols*(.3+.3*i)+R(i+300)*cols*.08),ay=2+Math.floor(R(i+310)*rows*.15);sp.kites.push({x:ax,y:ay,c:cs[i%4],ph:R(i+320)*6})}}
  if(tod==='night'){for(let i=0;i<cols*rows*.012;i++){const x=Math.floor(R(i+400)*cols),y=Math.floor(R(i+500)*rows*.55);if(free(x,y))sp.stars.push({x,y,ph:R(i+600)*6})}}
  const sx=Math.floor(cols*.58),sy=tod==='dusk'?Math.floor(rows*.42):1;
  sp.sun={x:sx,y:sy};
  if(info.sprite==='boats'&&wat.length){const r=wat[0];const y0=Math.ceil(r[1])+1,y1=Math.floor(r[3])-2;if(y1>y0)for(let i=0;i<3;i++)sp.boats.push({x:r[0]+R(i+700)*(r[2]-r[0]),y:y0+Math.floor(R(i+710)*(y1-y0)),v:(R(i+720)>.5?1:-1)*(.3+R(i+730)*.5),x0:r[0],x1:r[2]-6})}
  return sp;
}
function put(s,x,y,c,G,skipOcc){
  x=Math.round(x);y=Math.round(y);
  for(let i=0;i<s.length;i++){const xx=x+i;if(s[i]===' '||xx<0||xx>=G.cols||y<0||y>=G.rows)continue;if(!skipOcc&&G.occ[y*G.cols+xx]===1)continue;ctx.fillStyle=c;ctx.fillText(s[i],G.ox+xx*CW,G.oy+y*CH)}
}
function drawSprites(G,t,dk){
  const sp=G.sp,ink=dk?'#c9ccd2':'#55524a',soft=dk?'#7d828c':'#b9b5a8';
  if(tod==='night'){
    for(const s of sp.stars){const v=Math.sin(t*1.3+s.ph);put(v>.3?'*':'.',s.x,s.y,dk?'#e9e3b4':'#a39b72',G)}
    put(' .-.',sp.sun.x,sp.sun.y,dk?'#f1e7a8':'#b8a24a',G);put('(  (',sp.sun.x,sp.sun.y+1,dk?'#f1e7a8':'#b8a24a',G);put(" '-'",sp.sun.x,sp.sun.y+2,dk?'#f1e7a8':'#b8a24a',G);
  }else{
    const c=tod==='dusk'?'#f76707':'#f59f00';
    if(tod==='dusk'){put(' .-. ',sp.sun.x,sp.sun.y,c,G);put('(   )',sp.sun.x,sp.sun.y+1,c,G)}
    else{put('\\ | /',sp.sun.x,sp.sun.y,c,G);put('- O -',sp.sun.x,sp.sun.y+1,c,G);put('/ | \\',sp.sun.x,sp.sun.y+2,c,G)}
  }
  for(const cl of sp.clouds){const x=((cl.x+t*cl.v)%(G.cols+12))-10;put(cl.s[0],x+1,cl.y,soft,G);put(cl.s[1],x,cl.y+1,soft,G)}
  for(const k of sp.kites){const x=k.x+Math.sin(t*.7+k.ph)*1.6,y=k.y+Math.sin(t*.9+k.ph)*.6;put('<>',x,y,k.c,G);for(let j=1;j<6;j++)put('.',x-j*.7+Math.sin(t+j)*.3,y+j,soft,G)}
  if(tod!=='night')for(const b of sp.birds){const x=((b.x+t*b.v)%(G.cols+6))-3,y=b.y+Math.sin(t*.8+b.ph)*.5;put(Math.sin(t*6+b.ph)>0?'v':'-',x,y,ink,G)}
  for(const b of sp.boats){let x=b.x+t*b.v;const L=b.x1-b.x0;x=b.x0+(((x-b.x0)%L)+L)%L;put(b.v>0?' |\\':' /|',x,b.y-1,dk?'#e5dccb':'#f8f1e0',G,true);put('\\___/',x-1,b.y,dk?'#c8a27a':'#5b3a24',G,true)}
}

/* ---------- painting ---------- */
function bake(){
  const G=grid,dk=dark(),dpr=devicePixelRatio||1;
  base=document.createElement('canvas');base.width=Math.round(G.w*dpr);base.height=Math.round(G.h*dpr);
  const b=base.getContext('2d');b.setTransform(dpr,0,0,dpr,0,0);b.font=FONT;b.textBaseline='top';
  for(const c of G.cells)if(!c.w){b.fillStyle=col(c,dk);b.fillText(c.ch,G.ox+c.x*CW,G.oy+c.y*CH)}
}
function size(){const G=grid,dpr=devicePixelRatio||1;if(cv.width!==Math.round(G.w*dpr)||cv.height!==Math.round(G.h*dpr)){cv.width=Math.round(G.w*dpr);cv.height=Math.round(G.h*dpr)}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font=FONT;ctx.textBaseline='top'}
function intro(p){
  const G=grid,dk=dark();size();ctx.clearRect(0,0,G.w,G.h);
  for(const c of G.cells){
    if(p<c.lock-.22)continue;
    const X=G.ox+c.x*CW,Y=G.oy+c.y*CH;
    if(p<c.lock){ctx.fillStyle=dk?'#5c5f66':'#b7b5a6';ctx.fillText('.:-=+*#'[Math.random()*7|0],X,Y);continue}
    ctx.fillStyle=col(c,dk);ctx.fillText(c.ch,X,Y);
  }
}
function frame(t){
  const G=grid,dk=dark();if(!base)bake();size();
  ctx.clearRect(0,0,G.w,G.h);ctx.drawImage(base,0,0,G.w,G.h);
  for(const c of G.cells)if(c.w){let ch=c.ch;if(!reduce){const v=Math.sin(t*1.6+c.x*.33+c.y*2.3);if(v>.6)ch='~';else if(v<-.75)ch=' '}ctx.fillStyle=col(c,dk);ctx.fillText(ch,G.ox+c.x*CW,G.oy+c.y*CH)}
  drawSprites(G,reduce?0:t,dk);
}
function run(){clearInterval(tick);if(reduce||!visible)return;tick=setInterval(()=>frame((performance.now()-t0)/1000),110)}
function start(animate){
  cancelAnimationFrame(raf);clearInterval(tick);base=null;
  grid=build();if(!grid)return;
  setCap();
  if(reduce||!animate){frame((performance.now()-t0)/1000);run();return}
  played=true;const s=performance.now(),D=1900;
  const step=now=>{const p=(now-s)/D*1.2;if(p<1.2){intro(p);raf=requestAnimationFrame(step)}else{frame((now-t0)/1000);run()}};
  raf=requestAnimationFrame(step);
}
function setCap(){const t=scenes[cur].cap;cap.textContent=box.clientWidth<700?t.split(' · ')[0]:t}
function next(){cur=ORDER[(ORDER.indexOf(cur)+1)%ORDER.length];try{localStorage.setItem('sg-scene',cur)}catch(e){}start(true)}
cv.addEventListener('click',next);cap.addEventListener('click',next);
let rt,lastW=0;
const ro=new ResizeObserver(()=>{if(Math.abs(box.clientWidth-lastW)<4&&grid)return;lastW=box.clientWidth;clearTimeout(rt);rt=setTimeout(()=>start(false),180)});
const io=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible&&!played)start(true);else if(visible)run();else clearInterval(tick)},{threshold:.15});
new MutationObserver(()=>{if(grid){base=null;frame((performance.now()-t0)/1000)}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

let begun=false;
const go=()=>{if(begun)return;begun=true;lastW=box.clientWidth;grid=build();if(grid){setCap();if(reduce)frame(0)}ro.observe(box);io.observe(box)};
(document.fonts?document.fonts.load(FONT):Promise.resolve()).catch(()=>{}).then(go);setTimeout(go,1500);
})();
