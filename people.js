"use strict";
/* pose = [lean°, leftArm°, rightArm°, leftLeg°, rightLeg°, armLen]  (angles from straight down, positive = outward) */
const POSES={stand:[0,12,12,8,8],dance1:[0,150,150,16,16],dance2:[0,150,70,20,6],dance3:[0,65,150,6,20],wide:[0,82,82,12,12],
 walk:[0,28,-28,20,-16],run:[10,70,-55,38,-28],bend:[58,-18,22,6,6],sit:[0,22,22,80,78],namaste:[0,-42,-42,8,8,.2],
 pot:[0,156,156,8,8,.24],flute:[0,142,142,8,8,.2],bow:[0,92,48,14,10],swing:[18,-30,170,16,6],stick:[6,10,-10,8,8],
 fish:[0,40,108,10,10],carry:[0,95,95,8,8],hold:[0,10,62,8,8],ride:[0,30,30,36,36],cheer:[0,158,158,10,10],plant:[50,-20,12,10,10]};
const POSE_IDX=["stand","dance1","dance2","wide","dance3","walk"];
function person(x,y,u,o){o=o||{};
 const pn=typeof o.pose==="number"?POSE_IDX[((o.pose%6)+6)%6]:(o.pose||"stand"),P=POSES[pn]||POSES.stand,f=!!o.f,rd=a=>a*Math.PI/180;
 const lean=rd(P[0]),aL=rd(P[1]),aR=rd(P[2]),gL=rd(P[3]),gR=rd(P[4]),al=(P[5]||.3)*u;
 const legL=u*(f?.2:.3),lowH=u*(f?.3:.2),tw=u*.19,bw=u*(f?.27:.15),hrad=u*.1,lw=Math.max(1.1,u*.05);
 const hipY=y-Math.max(legL*Math.cos(gL),legL*Math.cos(gR)),wx=x,wy=hipY-lowH,cl=Math.cos(lean),sl=Math.sin(lean);
 const rot=(dx,dy)=>[wx+dx*cl-dy*sl,wy+dx*sl+dy*cl];
 const SL=rot(-tw,-u*.28),SR=rot(tw,-u*.28),S=rot(0,-u*.28),hd=rot(0,-u*.28-hrad*1.25);
 g.beginPath();g.arc(hd[0],hd[1],hrad,0,TAU);
 g.moveTo(SL[0],SL[1]);g.lineTo(SR[0],SR[1]);g.lineTo(wx,wy);g.closePath();
 g.moveTo(wx,wy);g.lineTo(x+bw,hipY);g.lineTo(x-bw,hipY);g.closePath();g.fill();
 const aSL=rot(-tw*.85,-u*.28+lw*.6),aSR=rot(tw*.85,-u*.28+lw*.6);let hl,hr;
 hl=o.hl?[x+o.hl[0]*u,y-o.hl[1]*u]:[aSL[0]-Math.sin(aL)*al,aSL[1]+Math.cos(aL)*al];
 hr=o.hr?[x+o.hr[0]*u,y-o.hr[1]*u]:[aSR[0]+Math.sin(aR)*al,aSR[1]+Math.cos(aR)*al];
 g.lineWidth=lw;g.beginPath();
 g.moveTo(aSL[0],aSL[1]);g.lineTo(hl[0],hl[1]);g.moveTo(aSR[0],aSR[1]);g.lineTo(hr[0],hr[1]);
 g.moveTo(x-bw*.5,hipY);g.lineTo(x-bw*.5-Math.sin(gL)*legL,hipY+Math.cos(gL)*legL);
 g.moveTo(x+bw*.5,hipY);g.lineTo(x+bw*.5+Math.sin(gR)*legL,hipY+Math.cos(gR)*legL);g.stroke();
 const I={x,y,u,lw,hd,hrad,hl,hr,S,hipY,wy};
 if(o.prop&&PROPS[o.prop])PROPS[o.prop](I,o);
 if(o.hat)PROPS.hat(I);
 return I}
const PROPS={
 hat(I){const{hd,hrad}=I;poly([[hd[0]-hrad*1.9,hd[1]-hrad*.1],[hd[0]+hrad*1.9,hd[1]-hrad*.1],[hd[0],hd[1]-hrad*1.7]],true)},
 pot(I){const m=[(I.hl[0]+I.hr[0])/2,(I.hl[1]+I.hr[1])/2],u=I.u;ell(m[0],m[1]-u*.03,u*.13,u*.1,0,true);ln(m[0]-u*.06,m[1]-u*.12,m[0]+u*.06,m[1]-u*.12,I.lw)},
 basket(I){const m=[(I.hl[0]+I.hr[0])/2,(I.hl[1]+I.hr[1])/2],u=I.u;poly([[m[0]-u*.17,m[1]],[m[0]+u*.17,m[1]],[m[0]+u*.12,m[1]-u*.15],[m[0]-u*.12,m[1]-u*.15]],true);erase(()=>{g.lineWidth=Math.max(1,u*.02);for(let k=1;k<3;k++)ln(m[0]-u*.14,m[1]-k*u*.05,m[0]+u*.14,m[1]-k*u*.05)})},
 stick(I){ln(I.hr[0],I.hr[1]-I.u*.12,I.hr[0]+I.u*.04,I.y,I.lw*1.2)},
 sickle(I){const{hr,u}=I;g.lineWidth=I.lw*1.4;g.beginPath();g.arc(hr[0]+u*.1,hr[1]-u*.02,u*.14,Math.PI*.85,Math.PI*1.85);g.stroke()},
 axe(I){const{hr,u}=I,t=[hr[0]+u*.14,hr[1]-u*.3];ln(hr[0]-u*.04,hr[1]+u*.1,t[0],t[1],I.lw*1.3);poly([[t[0]-u*.02,t[1]-u*.05],[t[0]+u*.14,t[1]],[t[0]+u*.03,t[1]+u*.13]],true)},
 bow(I){const{hl,hr,u}=I;g.lineWidth=I.lw*1.2;g.beginPath();g.moveTo(hl[0]-u*.02,hl[1]-u*.32);g.quadraticCurveTo(hl[0]-u*.26,hl[1],hl[0]-u*.02,hl[1]+u*.32);g.stroke();ln(hl[0]-u*.02,hl[1]-u*.32,hl[0]-u*.02,hl[1]+u*.32,I.lw*.6);ln(hr[0],hr[1],hl[0]-u*.3,hl[1],I.lw*.8);poly([[hl[0]-u*.3,hl[1]],[hl[0]-u*.2,hl[1]-u*.03],[hl[0]-u*.2,hl[1]+u*.03]],true)},
 flute(I){const{hl,hr,u}=I;ln(hl[0]-u*.12,hl[1]+u*.04,hr[0]+u*.3,hr[1]+u*.12,I.lw*1.4)},
 drum(I){const{x,u,hipY}=I,cx=x,cy=hipY-u*.1;knock(()=>{g.ellipse(cx,cy,u*.19,u*.11,0,0,TAU)},I.lw*2);erase(()=>ln(cx-u*.19,cy,cx+u*.19,cy,I.lw));ln(I.hl[0],I.hl[1],cx-u*.08,cy-u*.1,I.lw);ln(I.hr[0],I.hr[1],cx+u*.08,cy-u*.1,I.lw)},
 tarpa(I){const{hr,u}=I;poly([[hr[0]-u*.04,hr[1]],[hr[0]+u*.36,hr[1]-u*.4],[hr[0]+u*.4,hr[1]-u*.32],[hr[0]+u*.04,hr[1]+u*.08]],true);circ(hr[0]+u*.42,hr[1]-u*.4,u*.05,true)},
 rod(I){const{hr,u}=I,t=[hr[0]+u*.8,hr[1]-u*.5];ln(hr[0],hr[1],t[0],t[1],I.lw*1.2);ln(t[0],t[1],t[0]+u*.04,I.y-u*.02,I.lw*.5);g.beginPath();g.arc(t[0]+u*.06,I.y-u*.02,u*.025,0,Math.PI);g.stroke()},
 pole(I){const{S,u}=I;ln(S[0]-u*.65,S[1]-u*.02,S[0]+u*.65,S[1]-u*.02,I.lw*1.4);for(const s of[-1,1]){ln(S[0]+s*u*.6,S[1],S[0]+s*u*.6,S[1]+u*.22,I.lw*.7);ell(S[0]+s*u*.6,S[1]+u*.32,u*.1,u*.11,0,true)}},
 torch(I){const{hr,u}=I;ln(hr[0],hr[1]+u*.05,hr[0]+u*.03,hr[1]-u*.3,I.lw*1.3);poly([[hr[0]-u*.06,hr[1]-u*.28],[hr[0]+u*.1,hr[1]-u*.28],[hr[0]+u*.02,hr[1]-u*.5]],true)},
 umbrella(I){const{hr,hd,u}=I,cx=hd[0],cy=hd[1]-u*.12;g.beginPath();g.ellipse(cx,cy,u*.46,u*.24,0,Math.PI,TAU);g.closePath();g.fill();erase(()=>{for(const k of[-.18,0,.18])ln(cx+k*u*2,cy-u*.02,cx+k*u*1.2,cy-u*.22,I.lw*.8)});ln(cx,cy,hr[0],hr[1],I.lw*.8)},
 broom(I){const{hr,u}=I;ln(hr[0],hr[1]-u*.25,hr[0]+u*.12,I.y-u*.14,I.lw*1.2);poly([[hr[0]+u*.1,I.y-u*.16],[hr[0]+u*.2,I.y-u*.16],[hr[0]+u*.24,I.y],[hr[0]+u*.06,I.y]],true)},
 pestle(I){const{u}=I,px=I.x+u*.33;ln(px,I.y-u*1.15,px,I.y-u*.2,I.lw*1.5);poly([[px-u*.17,I.y-u*.2],[px+u*.17,I.y-u*.2],[px+u*.11,I.y],[px-u*.11,I.y]],true)},
 chakki(I){const{u,y,x}=I,cx=x+u*.5;knock(()=>{g.ellipse(cx,y-u*.05,u*.3,u*.07,0,0,TAU)},I.lw*2);knock(()=>{g.ellipse(cx,y-u*.14,u*.22,u*.06,0,0,TAU)},I.lw*2);circ(cx+u*.13,y-u*.2,u*.025,true)},
 cook(I){const{u,y,x}=I,cx=x+u*.5;for(const dx of[-.14,0,.14])poly([[cx+dx*u-u*.08,y],[cx+dx*u+u*.08,y],[cx+dx*u,y-u*.26]],true);erase(()=>poly([[cx-u*.03,y],[cx+u*.03,y],[cx,y-u*.12]],true));knock(()=>{g.ellipse(cx,y-u*.3,u*.17,u*.1,0,0,TAU)},I.lw*2);ln(I.hr[0],I.hr[1],cx,y-u*.34,I.lw*.8)},
 bundle(I){const m=[(I.hl[0]+I.hr[0])/2,(I.hl[1]+I.hr[1])/2],u=I.u;ell(m[0],m[1]-u*.04,u*.22,u*.11,0,true);erase(()=>{for(let k=-1;k<=1;k++)ln(m[0]+k*u*.1,m[1]-u*.12,m[0]+k*u*.1,m[1]+u*.04,I.lw*.8)})}
};
function stdPerson(id,name,pose,prop,f,w,ex){return def("people",id,name,w||.72,1,(u,o)=>person(0,0,u,Object.assign({pose,prop,f},ex)),{})}
stdPerson("p_man","Man standing","stand",null,false);
stdPerson("p_woman","Woman standing","stand",null,true);
def("people","p_boy","Boy",.45,.62,u=>person(0,0,u*.62,{pose:"stand"}));
def("people","p_girl","Girl",.45,.62,u=>person(0,0,u*.62,{pose:"stand",f:true}));
stdPerson("p_elder","Elder with stick","stick","stick",false,.8,{hat:false});
stdPerson("p_farmer","Farmer with hat","stand",null,false,.7,{hat:true});
stdPerson("p_walk","Walking","walk",null,false,.8);
stdPerson("p_run","Running","run",null,false,.9);
stdPerson("p_cheer","Arms up","cheer",null,false,.75);
stdPerson("p_namaste","Namaste","namaste",null,false,.6);
stdPerson("p_potw","Woman with pot on head","pot","pot",true,.75);
stdPerson("p_basketw","Woman with basket","pot","basket",true,.8);
stdPerson("p_bundle","Carrying bundle","pot","bundle",false,.8);
stdPerson("p_kavad","Man with shoulder pole","stand","pole",false,1.4);
stdPerson("p_wood","Woodcutter","hold","axe",false,.95);
stdPerson("p_harvest","Harvesting with sickle","swing","sickle",false,1.0);
stdPerson("p_plant","Planting / bending","plant",null,false,.95);
stdPerson("p_hunter","Hunter with bow","bow","bow",false,.95);
stdPerson("p_fisher","Fisherman with rod","fish","rod",false,1.5,{hat:true});
stdPerson("p_torch","Man with torch","hold","torch",false,.85);
stdPerson("p_broom","Woman sweeping","hold","broom",true,.85);
stdPerson("p_umb","Man with umbrella","hold","umbrella",false,1.0);
stdPerson("p_flute","Flute player","flute","flute",false,1.0);
stdPerson("p_dhol","Drummer (dhol)","stand","drum",false,.8,{hl:[-.3,.5],hr:[.3,.5],hat:true});
stdPerson("p_tarpa","Tarpa player","dance2","tarpa",false,1.1);
def("people","p_sitm","Sitting man",.8,.75,u=>person(0,0,u,{pose:"sit"}));
def("people","p_sitw","Sitting woman",.8,.7,u=>person(0,0,u,{pose:"sit",f:true}));
def("people","p_pound","Woman pounding grain",.95,1.15,u=>person(0,0,u,{pose:"stand",f:true,prop:"pestle",hl:[.33,.74],hr:[.33,.98]}),{});
def("people","p_grind","Woman grinding grain",1.1,.75,u=>person(0,0,u,{pose:"sit",f:true,prop:"chakki",hl:[.3,.26],hr:[.45,.2]}));
def("people","p_cook","Woman cooking",1.1,.75,u=>person(0,0,u,{pose:"sit",f:true,prop:"cook",hl:[-.28,.3],hr:[.4,.3]}));
def("people","p_dancer","Dancer, arms up",.85,1,u=>person(0,0,u,{pose:"dance1"}));
def("people","p_dancer2","Dancer, one arm up",.85,1,u=>person(0,0,u,{pose:"dance2"}));
def("people","p_dancer3","Dancer, arms out",.95,1,u=>person(0,0,u,{pose:"wide"}));
def("people","p_dancerw","Woman dancer",.95,1,u=>person(0,0,u,{pose:"dance1",f:true}));

/* groups */
function ring(cx,cy,r,n,u){for(let i=0;i<n;i++){const th=i/n*TAU-Math.PI/2;g.save();g.translate(cx+Math.cos(th)*r,cy+Math.sin(th)*r);g.rotate(th+Math.PI/2);
 const reach=(r+u*.62)*Math.tan(Math.PI/n)/u;person(0,0,u,{f:i%2===1,hl:[-reach,.62],hr:[reach,.62]});g.restore()}}
function chakra(cx,cy,r,n,u){ring(cx,cy,r,n,u);g.lineWidth=Math.max(2,LW);circ(cx,cy,r*.22,false);for(let i=0;i<8;i++){const a=i/8*TAU;ln(cx+Math.cos(a)*r*.27,cy+Math.sin(a)*r*.27,cx+Math.cos(a)*r*.4,cy+Math.sin(a)*r*.4)}circ(cx,cy,r*.07,true)}
def("dance","d_ring","Dance circle (chakra)",1.5,1.5,(u,o)=>{const n=o.n||10,rr=u*.5,pu=u*.4*Math.min(1,9/n);chakra(0,0,rr,n,pu)},{n:[5,18,10],c:true,ds:360});
def("dance","d_ringplain","Dance circle (open)",1.5,1.5,(u,o)=>{const n=o.n||12,rr=u*.5,pu=u*.4*Math.min(1,9/n);ring(0,0,rr,n,pu)},{n:[5,18,12],c:true,ds:360});
def("dance","d_ringfire","Dance circle with drummer",1.5,1.5,(u,o)=>{const n=o.n||10,rr=u*.5,pu=u*.4*Math.min(1,9/n);ring(0,0,rr,n,pu);person(0,u*.08,pu*1.1,{pose:"dance2",prop:"tarpa"})},{n:[5,18,10],c:true,ds:360});
def("dance","d_chain","Line of linked dancers",2.4,1,(u,o)=>{const n=o.n||5,d=u*.52,x0=-(n-1)*d/2;for(let i=0;i<n;i++)person(x0+i*d,0,u,{f:i%2===1,hl:i?[-.26,.62]:null,hr:i<n-1?[.26,.62]:null,pose:i%2?"dance2":"dance3"})},{n:[2,9,5],ds:150});
function pair(a,b,gap,u){person(-gap,0,a.u*u,Object.assign({hr:[gap,.55]},a));person(gap,0,b.u*u,Object.assign({hl:[-gap,.55]},b))}
def("dance","d_couple","Couple holding hands",1.2,1,u=>{person(-u*.3,0,u,{hr:[.3,.55]});person(u*.3,0,u,{f:true,hl:[-.3,.55]})});
def("dance","d_bride","Bride & groom",1.2,1,u=>{person(-u*.3,0,u,{hat:true,hr:[.3,.55]});person(u*.3,0,u,{f:true,pose:"dance1",hl:[-.3,.55]})});
def("dance","d_mother","Mother and child",1.0,1,u=>{person(-u*.2,0,u,{f:true,hr:[.18,.45]});person(u*.22,0,u*.55,{pose:"stand",hl:[-.16,.42]})});
def("dance","d_family","Family",1.7,1,u=>{person(-u*.6,0,u,{hr:[-.3,.45]});person(0,0,u,{f:true});person(u*.42,0,u*.6,{});person(u*.7,0,u*.45,{f:true})});
def("dance","d_threew","Three women dancing",1.8,1,u=>{for(let i=-1;i<=1;i++)person(i*u*.55,0,u,{f:true,pose:i===0?"dance1":"dance2"})});
def("dance","d_threem","Three men dancing",1.8,1,u=>{for(let i=-1;i<=1;i++)person(i*u*.55,0,u,{pose:i===0?"dance1":"dance3"})});
def("dance","g_plough","Ploughing with bullocks",3.0,1,u=>{
 quad("bull",u*.75,1,-u*1.0);quad("bull",u*.75,1,-u*.45);ln(-u*.2,-u*.6,u*.6,-u*.1,LW*1.4);ln(u*.6,-u*.1,u*.85,0,LW*1.4);poly([[u*.85,0],[u*1.05,0],[u*.9,-u*.14]],true);
 person(u*1.0,0,u*.95,{pose:"plant",hl:[.0,.55],hr:[-.02,.45]})},{w2:1});
def("dance","g_rider","Rider on horse",1.5,1.25,u=>{quad("horse",u*.95,1,0);person(-u*.02,-u*.28,u*.8,{pose:"ride"})});
def("dance","g_shepherd","Shepherd with flock",2.2,.9,u=>{person(-u*.8,0,u*.9,{pose:"stick",prop:"stick",hat:true});quad("sheep",u*.45,1,-u*.15);quad("sheep",u*.4,-1,u*.4);quad("sheep",u*.38,1,u*.85)});
def("dance","g_fishers","Two fishermen with net",2.2,1,u=>{person(-u*.8,0,u*.95,{pose:"wide",hat:true,hr:[.8,.45]});person(u*.8,0,u*.95,{pose:"wide",hl:[-.8,.45]});for(let i=0;i<5;i++)ln(-u*.2+i*u*.1,u*.0,-u*.0+(i-2)*u*.22,-u*.5,LW*.6);g.beginPath();g.moveTo(-u*.8,-u*.45);g.quadraticCurveTo(0,u*.2,u*.8,-u*.45);g.stroke()});
