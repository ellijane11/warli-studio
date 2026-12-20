"use strict";
const W=1000,H=1000,TAU=Math.PI*2,INK="#f8f1e2";
const $=id=>document.getElementById(id);
let g=null,R=Math.random,WOB=0,LW=3;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function j(){return WOB?(R()-.5)*WOB:0}
function ln(x1,y1,x2,y2,w){g.lineWidth=w||LW;g.beginPath();g.moveTo(x1+j(),y1+j());g.lineTo(x2+j(),y2+j());g.stroke()}
function poly(p,fill){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();fill?g.fill():g.stroke()}
function circ(x,y,r,fill){g.beginPath();g.arc(x,y,Math.max(.3,r),0,TAU);fill?g.fill():g.stroke()}
function ell(x,y,rx,ry,rot,fill){g.beginPath();g.ellipse(x,y,Math.max(.3,rx),Math.max(.3,ry),rot||0,0,TAU);fill?g.fill():g.stroke()}
function erase(fn){g.save();g.globalCompositeOperation="destination-out";g.fillStyle=g.strokeStyle="#000";fn();g.restore()}
function knock(path,pad){g.save();g.globalCompositeOperation="destination-out";g.fillStyle=g.strokeStyle="#000";g.lineWidth=pad;g.beginPath();path();g.fill();g.stroke();g.restore();g.beginPath();path();g.fill()}
function curve(pts,w){g.lineWidth=w||LW;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length-1;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;g.quadraticCurveTo(pts[i][0],pts[i][1],mx,my)}const l=pts[pts.length-1];g.lineTo(l[0],l[1]);g.stroke()}
function resetCtx(c){g=c;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-over";c.globalAlpha=1;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.fillStyle=c.strokeStyle=INK;c.lineCap=c.lineJoin="round"}
function baseLW(u){return clamp(u*.03,1.3,5)}

/* stamp registry */
const STAMPS=[],BYID={};
const CATS=[["people","People"],["dance","Dance & groups"],["animals","Animals"],["birds","Birds"],["small","Insects & water"],["trees","Trees"],["plants","Plants & flowers"],["home","Home & tools"],["transport","Transport"],["sky","Sky & land"],["pattern","Patterns"]];
const DEFSIZE={people:150,dance:170,animals:130,birds:100,small:80,trees:300,plants:110,home:150,transport:170,sky:130,pattern:90};
function def(cat,id,name,w,h,d,o){const s=Object.assign({cat,id,name,w,h,d},o||{});STAMPS.push(s);BYID[id]=s;return s}

/* draw one scene object: o={k,x,y,s,r,f,seed,n,sx} ; origin = bbox centre */
function objBox(o){const st=BYID[o.k];const sx=st.wide?(o.sx||1):1;return{w:st.w*o.s*sx,h:st.h*o.s,st}}
function drawObj(o){const st=BYID[o.k];if(!st)return;
 g.save();g.translate(o.x,o.y);g.rotate(o.r||0);if(o.f)g.scale(-1,1);
 R=mul((o.seed||1)*2654435761);WOB=Math.min(1.1,o.s*.008);const u=o.s;LW=baseLW(u);g.lineWidth=LW;g.lineCap=g.lineJoin="round";
 if(!st.c)g.translate(0,st.h*u/2);
 st.d(u,o);g.restore();WOB=0}

/* wall */
const tex=document.createElement("canvas");tex.width=W;tex.height=H;
(function(){const t=tex.getContext("2d"),r=mul(99);
 for(let i=0;i<14000;i++){const x=r()*W,y=r()*H,s=r()*2.2+.4;t.fillStyle=r()<.5?`rgba(0,0,0,${r()*.16})`:`rgba(255,235,200,${r()*.09})`;t.fillRect(x,y,s,s)}
 for(let i=0;i<40;i++){const x=r()*W,y=r()*H,rad=40+r()*120,gr=t.createRadialGradient(x,y,0,x,y,rad);const d=r()<.5;gr.addColorStop(0,d?"rgba(0,0,0,.07)":"rgba(255,230,190,.05)");gr.addColorStop(1,"rgba(0,0,0,0)");t.fillStyle=gr;t.fillRect(x-rad,y-rad,rad*2,rad*2)}
 const v=t.createRadialGradient(W/2,H/2,W*.35,W/2,H/2,W*.75);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.35)");t.fillStyle=v;t.fillRect(0,0,W,H)})();
function border(){g.save();g.lineWidth=5;g.strokeRect(30,30,W-60,H-60);g.lineWidth=2.5;g.strokeRect(50,50,W-100,H-100);
 for(let s=0;s<4;s++){g.save();g.translate(W/2,H/2);g.rotate(s*Math.PI/2);g.translate(-W/2,-H/2);for(let x=34;x<W-35;x+=22)poly([[x,34],[x+22,34],[x+11,49]],true);g.restore()}g.restore()}
function grain(seed){const r=mul(seed*31+5);erase(()=>{for(let i=0;i<9000;i++){g.globalAlpha=.25+r()*.6;g.fillRect(r()*W,r()*H,r()*1.6+.3,r()*1.6+.3)}g.globalAlpha=1})}
