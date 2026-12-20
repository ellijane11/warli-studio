"use strict";
const Q={
 deer:{L:.5,bh:.44,fh:.17,rh:.13,nk:[.18,1.0],horn:"deer",ears:"up",tail:"short"},
 stag:{L:.55,bh:.47,fh:.2,rh:.15,nk:[.2,1.08],horn:"stag",ears:"up",tail:"short",mane:1},
 cow:{L:.52,bh:.42,fh:.2,rh:.17,nk:[.14,.8],horn:"cow",ears:"side",tail:"tuft"},
 bull:{L:.55,bh:.44,fh:.23,rh:.17,nk:[.14,.82],horn:"bull",ears:"side",tail:"tuft",hump:1,lw:1.2},
 buffalo:{L:.55,bh:.4,fh:.22,rh:.2,nk:[.14,.7],horn:"buff",ears:"side",tail:"tuft",lw:1.4},
 goat:{L:.4,bh:.4,fh:.15,rh:.13,nk:[.12,.8],horn:"goat",ears:"side",tail:"up",beard:1},
 dog:{L:.4,bh:.38,fh:.15,rh:.12,nk:[.1,.72],ears:"drop",tail:"up"},
 cat:{L:.3,bh:.3,fh:.11,rh:.1,nk:[.08,.56],ears:"up",tail:"curl"},
 horse:{L:.55,bh:.5,fh:.18,rh:.15,nk:[.2,1.1],ears:"up",tail:"long",mane:1},
 donkey:{L:.45,bh:.42,fh:.17,rh:.14,nk:[.16,.9],ears:"long",tail:"tuft"},
 camel:{L:.55,bh:.5,fh:.17,rh:.16,nk:[.22,1.18],ears:"up",tail:"short",humps:2},
 tiger:{L:.55,bh:.36,fh:.17,rh:.15,nk:[.16,.62],ears:"round",tail:"long",stripes:1},
 pig:{L:.4,bh:.3,fh:.17,rh:.16,nk:[.12,.5],ears:"drop",tail:"curl",snout:1},
 rabbit:{L:.22,bh:.24,fh:.1,rh:.1,nk:[.06,.5],ears:"long2",tail:"dot"},
 sheep:{fluff:1,L:.4,bh:.38,fh:.16,rh:.14,nk:[.12,.68],ears:"side",tail:"short"}
};
function quad(k,u,flip,ox){
 const q=Q[k];g.save();g.translate(ox||0,0);g.scale(flip||1,1);
 const L=u*q.L,by=-u*q.bh,fh=u*q.fh,rh=u*q.rh,lw=Math.max(1.3,u*.035),lwl=lw*(q.lw||1);
 if(q.fluff){for(const[dx,dy,r]of[[-.9,0,.15],[-.45,-.07,.17],[0,-.03,.18],[.5,-.05,.17],[.9,0,.14],[-.2,.08,.13],[.3,.08,.13]])circ(dx*L*.8,by+dy*u,r*u*.8,true)}
 else{g.beginPath();g.moveTo(-L,by-rh);g.lineTo(-L,by+rh);g.lineTo(0,by);g.closePath();g.moveTo(L,by-fh);g.lineTo(L,by+fh);g.lineTo(0,by);g.closePath();g.fill()}
 if(q.hump)poly([[L*.35,by-fh*.7],[L*.95,by-fh],[L*.78,by-fh-u*.13]],true);
 if(q.humps)for(const dx of[.1,.6])poly([[L*dx-u*.12,by-fh*.7],[L*dx+u*.12,by-fh*.7],[L*dx,by-fh-u*.2]],true);
 if(q.stripes)erase(()=>{g.lineWidth=Math.max(1.2,u*.025);for(let i=-3;i<=3;i++){if(!i)continue;const x=i*L*.26,hh=(i<0?rh:fh)*(1-Math.abs(i)*.18);ln(x,by-hh*.9,x+u*.02,by+hh*.9,g.lineWidth)}});
 g.lineWidth=lwl;g.beginPath();
 g.moveTo(-L,by+rh*.7);g.lineTo(-L-u*.04,0);g.moveTo(-L+u*.06,by+rh*.6);g.lineTo(-L+u*.12,0);
 g.moveTo(L-u*.05,by+fh*.7);g.lineTo(L-u*.12,0);g.moveTo(L,by+fh*.7);g.lineTo(L+u*.05,0);g.stroke();
 const hx=L+u*q.nk[0],hy=-u*q.nk[1];
 g.lineWidth=lw*(q.nk[1]>1?1.2:1.5);g.beginPath();g.moveTo(L-u*.03,by-fh*.85);g.lineTo(hx,hy+u*.04);g.stroke();
 g.lineWidth=lw;g.beginPath();g.moveTo(-L,by-rh*.7);
 const t=q.tail;if(t==="up")g.lineTo(-L-u*.14,by-u*.36);else if(t==="curl"){g.quadraticCurveTo(-L-u*.2,by-u*.1,-L-u*.1,by-u*.22)}else if(t==="long"){g.quadraticCurveTo(-L-u*.15,by+u*.05,-L-u*.12,by+u*.3)}else if(t==="dot")g.lineTo(-L-u*.03,by-rh*.6);else g.lineTo(-L-u*.1,by+u*.14);g.stroke();
 if(t==="tuft")circ(-L-u*.11,by+u*.16,u*.035,true);
 const hs=u*(q.snout?.1:.15);
 poly([[hx-u*.04,hy-u*.05],[hx-u*.04,hy+u*.06],[hx+hs,hy+u*.03]],true);
 g.lineWidth=lw;g.beginPath();const ex=hx-u*.02,ey=hy-u*.05;
 const hn=q.horn;
 if(hn==="deer"){g.moveTo(ex,ey);g.lineTo(ex-u*.1,ey-u*.3);g.moveTo(ex-u*.05,ey-u*.15);g.lineTo(ex-u*.16,ey-u*.2);g.moveTo(ex-u*.08,ey-u*.24);g.lineTo(ex-u*.02,ey-u*.32);g.moveTo(ex,ey);g.lineTo(ex+u*.06,ey-u*.3);g.moveTo(ex+u*.03,ey-u*.16);g.lineTo(ex+u*.12,ey-u*.22)}
 else if(hn==="stag"){for(const s of[-1,1]){g.moveTo(ex,ey);g.lineTo(ex+s*u*.12,ey-u*.45);for(const f of[.3,.55,.8]){g.moveTo(ex+s*u*.12*f,ey-u*.45*f);g.lineTo(ex+s*u*.12*f+s*u*.1,ey-u*.45*f-u*.1)}g.moveTo(ex+s*u*.12,ey-u*.45);g.lineTo(ex+s*u*.2,ey-u*.5)}}
 else if(hn==="cow"){g.moveTo(ex,ey);g.lineTo(ex-u*.1,ey-u*.13);g.moveTo(ex+u*.02,ey);g.lineTo(ex+u*.08,ey-u*.14)}
 else if(hn==="bull"){g.moveTo(ex,ey);g.quadraticCurveTo(ex-u*.14,ey-u*.03,ex-u*.14,ey-u*.2);g.moveTo(ex+u*.02,ey);g.quadraticCurveTo(ex+u*.14,ey-u*.03,ex+u*.14,ey-u*.2)}
 else if(hn==="buff"){g.moveTo(ex,ey);g.quadraticCurveTo(ex-u*.18,ey-u*.02,ex-u*.2,ey+u*.1);g.moveTo(ex+u*.02,ey);g.quadraticCurveTo(ex+u*.12,ey-u*.1,ex+u*.04,ey-u*.2)}
 else if(hn==="goat"){g.moveTo(ex,ey);g.lineTo(ex-u*.04,ey-u*.2);g.moveTo(ex+u*.02,ey);g.lineTo(ex+u*.07,ey-u*.2)}
 g.stroke();
 const es=q.ears;
 if(es==="up"||es==="round")poly([[ex-u*.02,ey+u*.02],[ex+u*.04,ey+u*.02],[ex,ey-u*.1]],true);
 else if(es==="drop")poly([[ex-u*.02,ey+u*.0],[ex+u*.04,ey+u*.02],[ex-u*.07,ey+u*.1]],true);
 else if(es==="side")poly([[ex-u*.02,ey+u*.04],[ex-u*.12,ey+u*.02],[ex-u*.02,ey+u*.09]],true);
 else if(es==="long"){poly([[ex-u*.03,ey+u*.02],[ex+u*.02,ey+u*.02],[ex-u*.04,ey-u*.2]],true);poly([[ex+u*.01,ey+u*.02],[ex+u*.05,ey+u*.02],[ex+u*.06,ey-u*.2]],true)}
 else if(es==="long2"){poly([[ex-u*.03,ey+u*.02],[ex+u*.01,ey+u*.02],[ex-u*.02,ey-u*.28]],true);poly([[ex+u*.01,ey+u*.02],[ex+u*.05,ey+u*.02],[ex+u*.05,ey-u*.26]],true)}
 if(q.mane){g.lineWidth=lw;g.beginPath();for(let i=0;i<5;i++){const f=i/5;g.moveTo(L-u*.03+(hx-L+u*.03)*f-u*.01,by-fh*.85+(hy-by+fh*.85)*f);g.lineTo(L-u*.03+(hx-L+u*.03)*f-u*.09,by-fh*.85+(hy-by+fh*.85)*f-u*.04)}g.stroke()}
 if(q.beard)poly([[hx+u*.02,hy+u*.06],[hx+u*.08,hy+u*.05],[hx+u*.04,hy+u*.15]],true);
 g.restore()}
function elephant(u,flip,ox){g.save();g.translate(ox||0,0);g.scale(flip||1,1);const L=u*.52,by=-u*.5,lw=Math.max(1.5,u*.035);
 g.beginPath();g.moveTo(-L,by-u*.24);g.lineTo(-L,by+u*.22);g.lineTo(0,by);g.closePath();g.moveTo(L,by-u*.3);g.lineTo(L,by+u*.28);g.lineTo(0,by);g.closePath();g.fill();
 g.lineWidth=lw*2.4;g.beginPath();g.moveTo(-L,by+u*.15);g.lineTo(-L-u*.02,0);g.moveTo(-L+u*.12,by+u*.15);g.lineTo(-L+u*.13,0);g.moveTo(L-u*.1,by+u*.2);g.lineTo(L-u*.1,0);g.moveTo(L,by+u*.2);g.lineTo(L+u*.02,0);g.stroke();
 const hx=L+u*.18,hy=-u*.78;circ(hx,hy,u*.2,true);poly([[L-u*.08,by-u*.3],[L+u*.04,by-u*.18],[L,by+u*.02]],true);
 g.lineWidth=lw*3;g.beginPath();g.moveTo(hx+u*.12,hy+u*.1);g.quadraticCurveTo(hx+u*.32,hy+u*.3,hx+u*.22,hy+u*.52);g.quadraticCurveTo(hx+u*.2,hy+u*.62,hx+u*.3,hy+u*.62);g.stroke();
 g.lineWidth=lw;g.beginPath();g.moveTo(hx+u*.1,hy+u*.16);g.quadraticCurveTo(hx+u*.28,hy+u*.2,hx+u*.3,hy+u*.04);g.stroke();
 knock(()=>{g.ellipse(hx-u*.1,hy+u*.04,u*.1,u*.14,0,0,TAU)},lw*2);erase(()=>circ(hx+u*.08,hy-u*.05,u*.022,true));
 ln(-L,by-u*.12,-L-u*.1,by+u*.25,lw);g.restore()}
const ANI=[["deer","Deer",1.2],["stag","Stag",1.25],["cow","Cow",1.1],["bull","Bull / ox",1.15],["buffalo","Buffalo",1.1],["goat","Goat",1.0],["sheep","Sheep",.95],["dog","Dog",.95],["cat","Cat",.75],["horse","Horse",1.3],["donkey","Donkey",1.1],["camel","Camel",1.35],["tiger","Tiger",1.0],["pig","Pig / boar",.9],["rabbit","Rabbit",.75]];
for(const[k,n,h]of ANI)def("animals","a_"+k,n,k==="camel"||k==="horse"?1.5:1.4,h*.9,u=>quad(k,u*.9),{});
def("animals","a_elephant","Elephant",1.7,1.0,u=>elephant(u));
/* fix heights: stamps with tall necks */
for(const[k,n,h]of ANI){BYID["a_"+k].h=Math.max(.75,Q[k].nk[1]+.1)*.9;BYID["a_"+k].w=(Q[k].L*2+Q[k].nk[0]+.35)*.9}
BYID.a_elephant.h=1.05;BYID.a_elephant.w=1.7;

/* ---------- birds ---------- */
function bird(k,u,flip){
 g.save();g.scale(flip||1,1);const lw=Math.max(1.4,u*.035);g.lineWidth=lw;
 const B={sparrow:[.2,.12,.07,0,.28],crow:[.25,.14,.075,.5,.32],parrot:[.18,.13,.07,.3,.55],hen:[.27,.19,.08,0,.0],rooster:[.28,.2,.085,0,.0]}[k];
 if(k==="owl"){ell(0,-.5*u,.2*u,.3*u,0,true);erase(()=>{circ(-.08*u,-.62*u,.07*u,true);circ(.08*u,-.62*u,.07*u,true)});circ(-.08*u,-.62*u,.025*u,true);circ(.08*u,-.62*u,.025*u,true);poly([[-.01*u,-.58*u],[.01*u,-.58*u],[0,-.5*u]],true);poly([[-.17*u,-.75*u],[-.09*u,-.78*u],[-.15*u,-.88*u]],true);poly([[.17*u,-.75*u],[.09*u,-.78*u],[.15*u,-.88*u]],true);erase(()=>{for(let i=0;i<3;i++)ln(-.1*u,-.42*u+i*.07*u,.1*u,-.42*u+i*.07*u,lw*.8)});ln(-.07*u,-.2*u,-.07*u,0);ln(.07*u,-.2*u,.07*u,0);g.restore();return}
 if(k==="crane"||k==="swan"){const sw=k==="swan";ell(0,sw?-.3*u:-.58*u,.26*u,.12*u,-.25,true);poly([[-.2*u,sw?-.38*u:-.65*u],[-.5*u,sw?-.5*u:-.6*u],[-.18*u,sw?-.3*u:-.55*u]],true);
  if(sw){curve([[.15*u,-.35*u],[.3*u,-.45*u],[.2*u,-.7*u],[.3*u,-.85*u]],lw*1.6);circ(.31*u,-.87*u,.05*u,true);poly([[.35*u,-.88*u],[.47*u,-.85*u],[.35*u,-.83*u]],true);g.restore();return}
  curve([[.18*u,-.62*u],[.3*u,-.8*u],[.24*u,-.95*u]],lw*1.3);circ(.25*u,-.98*u,.04*u,true);poly([[.28*u,-.99*u],[.5*u,-.97*u],[.28*u,-.96*u]],true);ln(-.02*u,-.5*u,-.02*u,0);ln(.08*u,-.5*u,.1*u,0);ln(.1*u,0,.18*u,0);g.restore();return}
 if(k==="duck"){ell(0,-.15*u,.3*u,.14*u,0,true);poly([[-.28*u,-.2*u],[-.46*u,-.3*u],[-.25*u,-.12*u]],true);curve([[.2*u,-.2*u],[.28*u,-.3*u],[.26*u,-.42*u]],lw*1.6);circ(.27*u,-.46*u,.06*u,true);poly([[.32*u,-.46*u],[.46*u,-.44*u],[.32*u,-.41*u]],true);ln(-.5*u,0,-.2*u,0,lw*.7);ln(.2*u,0,.5*u,0,lw*.7);g.restore();return}
 if(k==="eagle"){poly([[-.6*u,-.6*u],[0,-.5*u],[-.45*u,-.35*u]],true);poly([[.6*u,-.6*u],[0,-.5*u],[.45*u,-.35*u]],true);poly([[-.62*u,-.62*u],[-.45*u,-.45*u],[-.8*u,-.5*u]],true);poly([[.62*u,-.62*u],[.45*u,-.45*u],[.8*u,-.5*u]],true);ell(0,-.45*u,.07*u,.2*u,0,true);circ(0,-.7*u,.06*u,true);poly([[0,-.66*u],[.05*u,-.64*u],[0,-.6*u]],true);poly([[-.06*u,-.28*u],[.06*u,-.28*u],[0,-.1*u]],true);g.restore();return}
 if(k==="fly"){g.beginPath();g.moveTo(-.5*u,-.55*u);g.quadraticCurveTo(-.2*u,-.85*u,0,-.5*u);g.quadraticCurveTo(.2*u,-.85*u,.5*u,-.55*u);g.lineWidth=lw*1.6;g.stroke();ell(0,-.45*u,.06*u,.16*u,0,true);g.restore();return}
 if(k==="flock"){g.restore();return}
 if(k==="peacock"||k==="peacock2"){const fan=k==="peacock";
  if(fan){const bx=-.1*u,by=-.5*u;for(let i=0;i<13;i++){const a=Math.PI*(.07+.86*i/12),len=.62*u,ex=bx-Math.cos(a)*len,ey=by-Math.sin(a)*len;ln(bx,by,ex,ey,lw*.7);ell(ex,ey,.05*u,.07*u,a,true);erase(()=>circ(ex,ey,.017*u,true))}}
  else{for(let i=0;i<7;i++){const a=.1+i*.12,ex=-.3*u-Math.cos(a)*.7*u,ey=-.3*u+Math.sin(a)*.4*u-.1*u;ln(-.15*u,-.45*u,ex,ey,lw*.7);ell(ex,ey,.045*u,.06*u,a,true);erase(()=>circ(ex,ey,.015*u,true))}}
  ell(0,-.5*u,.24*u,.13*u,-.35,true);ln(.15*u,-.58*u,.26*u,-.82*u);circ(.28*u,-.86*u,.065*u,true);poly([[.33*u,-.88*u],[.46*u,-.84*u],[.33*u,-.82*u]],true);ln(.26*u,-.9*u,.22*u,-1*u);ln(.29*u,-.92*u,.3*u,-1.03*u);ln(-.02*u,-.4*u,-.04*u,0);ln(.06*u,-.4*u,.07*u,0);g.restore();return}
 if(k==="nest"){g.beginPath();g.ellipse(0,-.1*u,.4*u,.14*u,0,0,Math.PI);g.stroke();ln(-.4*u,-.1*u,.4*u,-.1*u);for(const dx of[-.2,0,.2])ell(dx*u,-.18*u,.07*u,.09*u,0,true);for(let i=0;i<4;i++)ln(-.3*u+i*.2*u,-.06*u,-.25*u+i*.17*u,-.02*u,lw*.8);g.restore();return}
 const b=B||[.22,.13,.07,.3,.3];
 if(k==="parrot"){ell(0,-.5*u,.14*u,.26*u,0,true);poly([[-.06*u,-.28*u],[.06*u,-.28*u],[.0,-.02*u]],true);for(let i=0;i<3;i++)ln(-.02*u+i*.03*u,-.3*u,-.06*u+i*.05*u,-.02*u,lw*.9);circ(.02*u,-.8*u,.08*u,true);poly([[.08*u,-.82*u],[.2*u,-.78*u],[.1*u,-.7*u]],true);erase(()=>circ(.03*u,-.82*u,.018*u,true));ln(-.1*u,-.55*u,-.2*u,-.4*u);g.restore();return}
 ell(0,-.5*u,b[0]*u,b[1]*u,-.3,true);
 if(k==="hen"||k==="rooster"){const r=k==="rooster";poly([[-.2*u,-.55*u],[-.42*u,-.78*u*(r?1.15:.9)],[-.28*u,-.5*u]],true);if(r){curve([[-.25*u,-.55*u],[-.5*u,-.8*u],[-.5*u,-.5*u]],lw*1.4)}
  ln(.18*u,-.55*u,.26*u,-.75*u,lw*1.5);circ(.28*u,-.8*u,.06*u,true);poly([[.32*u,-.8*u],[.42*u,-.77*u],[.32*u,-.74*u]],true);for(const dx of[-.02,.03,.08])circ(.27*u+dx*u,-.87*u,.025*u,true);ln(-.02*u,-.4*u,-.03*u,0);ln(.07*u,-.4*u,.08*u,0);g.restore();return}
 poly([[-b[0]*u*.85,-.55*u],[-b[0]*u*2.2,-.5*u-(k==="crow"?0:.05*u)],[-b[0]*u*.8,-.45*u]],true);
 ln(b[0]*.6*u,-.55*u,b[0]*.95*u,-.68*u,lw*1.5);circ(b[0]*u,-.72*u,b[2]*u,true);poly([[b[0]*u+b[2]*u*.8,-.73*u],[b[0]*u+b[2]*u*2.4,-.7*u],[b[0]*u+b[2]*u*.8,-.67*u]],true);
 ln(-.02*u,-.4*u,-.03*u,0);ln(.06*u,-.4*u,.07*u,0);g.restore()}
function flock(u,n){g.lineWidth=Math.max(1.6,u*.03);for(let i=0;i<n;i++){const k=i-(n-1)/2,px=k*u*.3,py=Math.abs(k)*u*.12,s=u*.14*(1-.08*Math.abs(k));g.beginPath();g.moveTo(px-s,py-s*.5);g.quadraticCurveTo(px-s*.4,py-s*.2,px,py);g.quadraticCurveTo(px+s*.4,py-s*.2,px+s,py-s*.5);g.stroke()}}
const BRD=[["sparrow","Sparrow",.9,.8],["crow","Crow",1,.8],["parrot","Parrot",.7,.9],["owl","Owl",.6,.95],["hen","Hen",.8,.9],["rooster","Rooster",.8,1],["duck","Duck",1,.55],["crane","Crane",.9,1],["swan","Swan",.95,.9],["peacock","Peacock (fan)",1.3,1.1],["peacock2","Peacock (tail down)",1.5,.8],["eagle","Eagle flying",1.7,.7],["fly","Bird flying",1,.7]];
for(const[k,n,w,h]of BRD)def("birds","b_"+k,n,w,h,u=>bird(k,u),{ds:k==="peacock"||k==="peacock2"?150:undefined});
def("birds","b_flock","Flock of birds",1.8,.5,(u,o)=>flock(u,o.n||5),{n:[2,11,5],c:true,ds:150});
def("birds","b_nest","Nest with eggs",.9,.35,u=>bird("nest",u));
