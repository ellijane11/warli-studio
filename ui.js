"use strict";
const art=$("art"),out=art.getContext("2d");
const layer=document.createElement("canvas");layer.width=W;layer.height=H;const lg=layer.getContext("2d");
const S={objs:[],wall:"#a8532f",frame:true,sel:null,nextId:1,seed:7,mode:"stamps"};
let dlOK=false,fastRaf=0;
const hist=[];let hi=-1;
function snapshot(){return JSON.stringify({objs:S.objs,wall:S.wall,frame:S.frame,nextId:S.nextId})}
function restore(js){const d=JSON.parse(js);S.objs=d.objs||[];S.wall=d.wall||S.wall;S.frame=d.frame!==false;S.nextId=d.nextId||(S.objs.reduce((m,o)=>Math.max(m,o.id),0)+1);if(!S.objs.some(o=>o.id===S.sel))S.sel=null;$("frame").checked=S.frame;syncSw()}
function commit(){hist.length=hi+1;hist.push(snapshot());if(hist.length>100)hist.shift();hi=hist.length-1;try{localStorage.setItem("warli-studio-2",hist[hi])}catch(e){}updUndo()}
function undo(){if(hi>0){hi--;restore(hist[hi]);paint();syncTool();updUndo()}}
function redo(){if(hi<hist.length-1){hi++;restore(hist[hi]);paint();syncTool();updUndo()}}
function updUndo(){$("undo").disabled=hi<=0;$("redo").disabled=hi>=hist.length-1}

/* ---------- rendering ---------- */
function renderArt(c,scale,fast){resetCtx(c);if(scale!==1)c.scale(scale,scale);
 if(PH.an&&PH.mode==="layer")g.drawImage(PH.canvas,0,0,W,H);
 for(const o of S.objs)drawObj(o);
 if(S.frame)border();if(!fast)grain(S.seed)}
function present(){out.setTransform(1,0,0,1,0,0);out.fillStyle=S.wall;out.fillRect(0,0,W,H);out.drawImage(tex,0,0);
 if(PH.an&&PH.mode==="guide"){out.globalAlpha=.4;out.drawImage(PH.img,PH.an.dx,PH.an.dy,PH.an.dw,PH.an.dh);out.globalAlpha=1}
 out.drawImage(layer,0,0)}
function paint(fast){renderArt(lg,1,fast);present();overlay();if(fast){clearTimeout(paint.t);paint.t=setTimeout(()=>paint(false),220)}}
function schedFast(){if(fastRaf)return;fastRaf=requestAnimationFrame(()=>{fastRaf=0;paint(true)})}

/* ---------- selection geometry ---------- */
const sel=()=>S.objs.find(o=>o.id===S.sel);
const kpx=()=>W/art.getBoundingClientRect().width;
function toLocal(o,p){const dx=p.x-o.x,dy=p.y-o.y,c=Math.cos(-(o.r||0)),s=Math.sin(-(o.r||0));let x=dx*c-dy*s,y=dx*s+dy*c;if(o.f)x=-x;return[x,y]}
function toWorld(o,lx,ly){if(o.f)lx=-lx;const c=Math.cos(o.r||0),s=Math.sin(o.r||0);return{x:o.x+lx*c-ly*s,y:o.y+lx*s+ly*c}}
function hitObj(p){const pad=7*kpx();for(let i=S.objs.length-1;i>=0;i--){const o=S.objs[i],b=objBox(o),[x,y]=toLocal(o,p);if(Math.abs(x)<=b.w/2+pad&&Math.abs(y)<=b.h/2+pad)return o}return null}
function handles(o){const b=objBox(o),k=kpx(),hw=b.w/2+4*k,hh=b.h/2+4*k;
 return{corners:[[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]].map(c=>toWorld(o,c[0],c[1])),rot:toWorld(o,0,-hh-34*k),top:toWorld(o,0,-hh)}}
function overlay(){
 if(!S.objs.length&&!PH.an){out.save();out.fillStyle="rgba(248,241,226,.75)";out.font="600 26px 'DM Sans',sans-serif";out.textAlign="center";out.fillText("Pick a stamp on the left to start your painting",W/2,H/2-8);out.font="18px 'DM Sans',sans-serif";out.fillStyle="rgba(248,241,226,.55)";out.fillText("or describe a scene, or drop in a photo",W/2,H/2+26);out.restore()}
 const o=sel();if(!o)return;const h=handles(o),k=kpx();out.save();out.strokeStyle="#ffd37a";out.fillStyle="#ffd37a";out.lineWidth=1.6*k;out.setLineDash([6*k,5*k]);
 out.beginPath();h.corners.forEach((c,i)=>i?out.lineTo(c.x,c.y):out.moveTo(c.x,c.y));out.closePath();out.stroke();out.setLineDash([]);
 out.beginPath();out.moveTo(h.top.x,h.top.y);out.lineTo(h.rot.x,h.rot.y);out.stroke();
 out.beginPath();out.arc(h.rot.x,h.rot.y,7*k,0,TAU);out.fill();
 for(const c of h.corners){out.fillStyle="#2a1a0c";out.beginPath();out.rect(c.x-6*k,c.y-6*k,12*k,12*k);out.fill();out.stroke()}out.restore()}

/* ---------- pointer interaction ---------- */
const pos=e=>{const r=art.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
let drag=null;
art.addEventListener("pointerdown",e=>{if(e.button>0)return;art.focus({preventScroll:true});const p=pos(e),k=kpx();let o=sel();
 if(o){const h=handles(o);
  if(Math.hypot(p.x-h.rot.x,p.y-h.rot.y)<16*k){drag={t:"rot",o};art.setPointerCapture(e.pointerId);return}
  for(const c of h.corners)if(Math.hypot(p.x-c.x,p.y-c.y)<16*k){drag={t:"scale",o,d0:Math.hypot(p.x-o.x,p.y-o.y)||1,s0:o.s};art.setPointerCapture(e.pointerId);return}}
 o=hitObj(p);
 if(o){S.sel=o.id;drag={t:"move",o,dx:p.x-o.x,dy:p.y-o.y,moved:false};art.setPointerCapture(e.pointerId)}else S.sel=null;
 syncTool();paint(false)});
art.addEventListener("pointermove",e=>{const p=pos(e);
 if(!drag){const o=sel(),k=kpx();let cur="default";if(o){const h=handles(o);if(Math.hypot(p.x-h.rot.x,p.y-h.rot.y)<16*k)cur="grab";else if(h.corners.some(c=>Math.hypot(p.x-c.x,p.y-c.y)<16*k))cur="nwse-resize"}if(cur==="default"&&hitObj(p))cur="move";art.style.cursor=cur;return}
 const o=drag.o;
 if(drag.t==="move"){o.x=p.x-drag.dx;o.y=p.y-drag.dy;drag.moved=true}
 else if(drag.t==="scale"){o.s=clamp(drag.s0*Math.hypot(p.x-o.x,p.y-o.y)/drag.d0,12,1500);drag.moved=true}
 else{let a=Math.atan2(p.y-o.y,p.x-o.x)+Math.PI/2;if(o.f)a=-a;const sn=Math.PI/12;if(e.shiftKey||Math.abs(a-Math.round(a/sn)*sn)<.05)a=Math.round(a/sn)*sn;o.r=o.f?-a:a;drag.moved=true}
 schedFast();syncTool(true)});
const endDrag=e=>{if(!drag)return;const m=drag.moved;drag=null;if(m){commit();paint(false)}syncTool()};
art.addEventListener("pointerup",endDrag);art.addEventListener("pointercancel",endDrag);
art.addEventListener("dragover",e=>{e.preventDefault()});
art.addEventListener("drop",e=>{e.preventDefault();const id=e.dataTransfer.getData("text/plain");if(BYID[id]){const p=pos(e);addStamp(id,p.x,p.y)}});
art.addEventListener("keydown",e=>{const o=sel();if(!o)return;const st=e.shiftKey?10:2;let u=true;
 if(e.key==="Delete"||e.key==="Backspace")delSel();else if(e.key==="ArrowLeft")o.x-=st;else if(e.key==="ArrowRight")o.x+=st;else if(e.key==="ArrowUp")o.y-=st;else if(e.key==="ArrowDown")o.y+=st;
 else if(e.key==="["){o.r=(o.r||0)-Math.PI/36}else if(e.key==="]"){o.r=(o.r||0)+Math.PI/36}else if(e.key==="+"||e.key==="="){o.s=clamp(o.s*1.06,12,1500)}else if(e.key==="-"){o.s=clamp(o.s/1.06,12,1500)}
 else if(e.key==="d"||e.key==="D")dupSel();else if(e.key==="f"||e.key==="F")flipSel();else if(e.key==="PageUp")zSel(1);else if(e.key==="PageDown")zSel(-1);else u=false;
 if(u){e.preventDefault();paint(false);syncTool();clearTimeout(art._kt);art._kt=setTimeout(commit,350)}});
document.addEventListener("keydown",e=>{const tg=e.target.tagName;if(tg==="TEXTAREA"||tg==="INPUT")return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?redo():undo()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="y"){e.preventDefault();redo()}});

/* ---------- object operations ---------- */
function addStamp(id,x,y){const st=BYID[id];if(!st)return;const cnt=S.objs.length%7;
 const o={id:S.nextId++,k:id,x:x??W/2+(cnt-3)*26,y:y??H/2+(cnt-3)*20,s:st.ds||DEFSIZE[st.cat]||120,r:0,f:false,seed:1+Math.floor(Math.random()*9998),sx:1};if(st.n)o.n=st.n[2];
 S.objs.push(o);S.sel=o.id;commit();paint(false);syncTool();if(innerWidth<900)art.scrollIntoView({behavior:"smooth",block:"nearest"})}
function delSel(){const o=sel();if(!o)return;S.objs=S.objs.filter(x=>x!==o);S.sel=null;commit();paint(false);syncTool()}
function dupSel(){const o=sel();if(!o)return;const c=Object.assign({},o,{id:S.nextId++,x:o.x+30,y:o.y+24,seed:o.seed});S.objs.push(c);S.sel=c.id;commit();paint(false);syncTool()}
function flipSel(){const o=sel();if(!o)return;o.f=!o.f;commit();paint(false)}
function reshapeSel(){const o=sel();if(!o)return;o.seed=1+Math.floor(Math.random()*9998);commit();paint(false)}
function zSel(d){const o=sel();if(!o)return;const i=S.objs.indexOf(o),j2=clamp(i+d,0,S.objs.length-1);S.objs.splice(i,1);S.objs.splice(j2,0,o);commit();paint(false)}
function toFront(top){const o=sel();if(!o)return;S.objs=S.objs.filter(x=>x!==o);top?S.objs.push(o):S.objs.unshift(o);commit();paint(false)}

/* ---------- toolbar ---------- */
function syncTool(live){const o=sel(),t=$("tool");t.classList.toggle("off",!o);
 $("selName").textContent=o?BYID[o.k].name:"Nothing selected";
 if(!o){$("tHint").hidden=false;return}$("tHint").hidden=true;
 const st=BYID[o.k];$("rSize").value=Math.round(o.s);$("vSize").textContent=Math.round(o.s);
 $("rRot").value=Math.round(((o.r||0)*180/Math.PI+540)%360-180);$("vRot").textContent=$("rRot").value+"°";
 $("rowN").hidden=!st.n;if(st.n){$("rN").min=st.n[0];$("rN").max=st.n[1];$("rN").value=o.n||st.n[2];$("vN").textContent=$("rN").value}
 $("rowW").hidden=!st.wide;if(st.wide){$("rW").value=Math.round((o.sx||1)*100);$("vW").textContent=$("rW").value+"%"}}
$("rSize").oninput=e=>{const o=sel();if(!o)return;o.s=+e.target.value;$("vSize").textContent=o.s;schedFast()};
$("rRot").oninput=e=>{const o=sel();if(!o)return;o.r=+e.target.value*Math.PI/180;$("vRot").textContent=e.target.value+"°";schedFast()};
$("rN").oninput=e=>{const o=sel();if(!o)return;o.n=+e.target.value;$("vN").textContent=o.n;schedFast()};
$("rW").oninput=e=>{const o=sel();if(!o)return;o.sx=+e.target.value/100;$("vW").textContent=e.target.value+"%";schedFast()};
for(const id of["rSize","rRot","rN","rW"])$(id).onchange=()=>{commit();paint(false)};
$("bFlip").onclick=flipSel;$("bShape").onclick=reshapeSel;$("bDup").onclick=dupSel;$("bDel").onclick=delSel;$("bFront").onclick=()=>toFront(true);$("bBack").onclick=()=>toFront(false);

/* ---------- stamp library ---------- */
let curCat="people",q="";const thumbs={};
function thumb(st){if(thumbs[st.id])return thumbs[st.id];const c=document.createElement("canvas");c.width=c.height=96;const x=c.getContext("2d");
 const keep=g;g=x;x.fillStyle=x.strokeStyle=INK;x.lineCap=x.lineJoin="round";x.save();x.translate(48,48);const u=78/Math.max(st.w,st.h);R=mul(5);WOB=0;LW=baseLW(u)*.9;x.lineWidth=LW;if(!st.c)x.translate(0,st.h*u/2);
 try{st.d(u,{n:st.n?st.n[2]:undefined,seed:3,sx:1})}catch(e){}x.restore();g=keep;thumbs[st.id]=c;return c}
function buildLib(){const box=$("stamps");box.textContent="";const qq=q.trim().toLowerCase();
 const list=STAMPS.filter(s=>qq?(s.name.toLowerCase().includes(qq)||s.id.includes(qq)||(CATS.find(c=>c[0]===s.cat)[1].toLowerCase().includes(qq))):s.cat===curCat);
 if(!list.length){box.textContent="No stamps match.";return}
 for(const st of list){const b=document.createElement("button");b.className="stamp";b.title=st.name;b.draggable=true;b.dataset.id=st.id;
  b.appendChild(thumb(st).cloneNode(false));b.firstChild.getContext("2d").drawImage(thumb(st),0,0);
  const sp=document.createElement("span");sp.textContent=st.name;b.appendChild(sp);
  b.onclick=()=>addStamp(st.id);b.addEventListener("dragstart",e=>{e.dataTransfer.setData("text/plain",st.id);e.dataTransfer.effectAllowed="copy"});box.appendChild(b)}}
function buildCats(){const el=$("cats");el.textContent="";for(const[id,name]of CATS){const b=document.createElement("button");b.className="cat";b.textContent=name;b.setAttribute("aria-pressed",id===curCat&&!q);b.onclick=()=>{curCat=id;q="";$("search").value="";buildCats();buildLib()};el.appendChild(b)}}
$("search").oninput=e=>{q=e.target.value;buildCats();buildLib()};

/* ---------- tabs ---------- */
const TABS=["stamps","photo","describe","canvas"];
function tab(n){S.mode=n;for(const t of TABS){$("tab_"+t).setAttribute("aria-selected",t===n);$("pane_"+t).hidden=t!==n}}
for(const t of TABS)$("tab_"+t).onclick=()=>tab(t);

/* ---------- canvas settings ---------- */
const WALLS=[["#a8532f","Terracotta"],["#c58a3d","Ochre"],["#7d2f23","Oxblood"],["#24325e","Indigo"],["#1d1b1a","Charcoal"],["#4d5a3a","Olive"]];
function syncSw(){[...$("sws").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===S.wall))}
WALLS.forEach(([c,n])=>{const b=document.createElement("button");b.className="sw";b.style.background=c;b.dataset.c=c;b.title=n;b.setAttribute("aria-label",n+" wall");b.onclick=()=>{S.wall=c;syncSw();commit();paint(false)};$("sws").appendChild(b)});
$("frame").onchange=e=>{S.frame=e.target.checked;if(PH.img){PH.an=analyse(PH.img,S.frame);renderPhoto(S.frame,S.seed)}commit();paint(false)};
$("bClear").onclick=()=>{if(!S.objs.length)return;S.objs=[];S.sel=null;commit();paint(false);syncTool();setStatus("Cleared. Undo brings it back.")};
$("bReseed").onclick=()=>{for(const o of S.objs)o.seed=1+Math.floor(Math.random()*9998);S.seed=1+Math.floor(Math.random()*9000);commit();paint(false)};

/* ---------- photo ---------- */
function setStatus(t){$("status").textContent=t}
function loadFile(f){if(!f||!f.type.startsWith("image/")){setStatus("That doesn't look like an image.");return}
 const url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{PH.img=im;PH.an=analyse(im,S.frame);renderPhoto(S.frame,S.seed);$("phTools").hidden=false;paint(false);URL.revokeObjectURL(url);
  setStatus(PH.mode==="layer"?"Photo converted. Add stamps on top, or tune it with the sliders. Try “Light” if your subject is brighter than its background.":"Photo is shown as a faint guide. Trace it with stamps.")};
 im.onerror=()=>setStatus("Couldn't read that image.");im.src=url}
$("file").onchange=e=>loadFile(e.target.files[0]);
const dz=$("drop");["dragenter","dragover"].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.add("on")}));
["dragleave","drop"].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.remove("on")}));dz.addEventListener("drop",e=>loadFile(e.dataTransfer.files[0]));
function seg(id,key,after){const el=$(id);el.onclick=e=>{const b=e.target.closest("button");if(!b)return;[...el.children].forEach(x=>x.setAttribute("aria-pressed",x===b));after(b.dataset.v)}}
let praf=0;function rePhoto(){if(!PH.an)return;cancelAnimationFrame(praf);praf=requestAnimationFrame(()=>{renderPhoto(S.frame,S.seed);paint(false)})}
seg("styleSeg","style",v=>{P.style=v;rePhoto()});seg("paintSeg","paint",v=>{P.paint=v;rePhoto()});
seg("modeSeg","mode",v=>{PH.mode=v;$("convOpts").hidden=v!=="layer";paint(false)});
[["rDetail","cell",1],["rContrast","contrast",100],["rAmount","amount",100],["rEdge","edge",100],["rFocus","focus",100]].forEach(([id,k,d])=>{$(id).oninput=e=>{P[k]=+e.target.value/d;rePhoto()}});
$("bPhotoOff").onclick=()=>{PH.img=null;PH.an=null;resetCtx(PH.canvas.getContext("2d"));$("phTools").hidden=true;$("file").value="";paint(false);setStatus("Photo removed.")};

/* ---------- describe ---------- */
const sampleP=(window.claude&&claude.use)?Promise.resolve().then(()=>claude.use("sample")).catch(()=>null):Promise.resolve(null);
const wait=ms=>new Promise(r=>setTimeout(()=>r(null),ms));let busy=false,descSeed=1;
async function runDescribe(){if(busy)return;const text=$("desc").value.trim();if(!text){setStatus("Write a few words first.");return}
 busy=true;$("goD").disabled=true;let res=null,used="the built-in composer",found=[];setStatus("Asking Claude to plan the scene…");
 try{const sample=await Promise.race([sampleP,wait(2500)]);if(sample){res=cleanItems(await sample.json(claudePrompt(text)));if(res)used="Claude"}}catch(e){res=null}
 if(!res){descSeed++;const c=composeLocal(text,descSeed+S.seed);res={objs:c.objs,title:c.title};found=c.found}
 const keep=$("keep").checked;let objs=res.objs;if(keep){let id=S.nextId;objs=objs.map(o=>Object.assign(o,{id:id++}));S.objs=S.objs.concat(objs)}else S.objs=objs;
 S.nextId=S.objs.reduce((m,o)=>Math.max(m,o.id),0)+1;S.sel=null;commit();paint(false);syncTool();
 setStatus((used==="Claude"?"Composed by Claude. ":"Composed with the built-in composer"+(found.length?" from: "+found.join(", ")+". ":". "))+"Everything is editable: click an item to move, resize, rotate or delete it.");
 busy=false;$("goD").disabled=false;if(innerWidth<900)art.scrollIntoView({behavior:"smooth",block:"nearest"})}
$("goD").onclick=runDescribe;$("desc").addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey))runDescribe()});
for(const ex of["Villagers dancing around a bonfire under the moon","A peacock beneath a banyan tree in a village with three huts","Fishermen with boats and fish on a river at sunrise","Farmers ploughing with bullocks during the monsoon","Mountains, deer and a flock of birds at dawn","Women carrying pots near a well, with a bullock cart and a temple"]){const b=document.createElement("button");b.className="chip";b.textContent=ex;b.onclick=()=>{$("desc").value=ex;runDescribe()};$("chips").appendChild(b)}

/* ---------- export / projects ---------- */
const dlP=(window.claude&&claude.use)?Promise.resolve().then(()=>claude.use("downloads")).catch(()=>null):Promise.resolve(null);
dlP.then(d=>{dlOK=!!d;$("dl").hidden=!d;$("saveProj").hidden=!d;if(!d)$("noDl").hidden=false});
async function saveFile(name,data){try{const d=await Promise.race([dlP,wait(2500)]);if(!d)return;await d.save({filename:name,data});setStatus("Saved "+name)}catch(e){if(!e||e.code!=="declined")setStatus("Couldn't save here. Right-click or long-press the picture to save it.")}}
$("dl").onclick=async()=>{S.sel=null;const c=document.createElement("canvas");c.width=c.height=2000;const x=c.getContext("2d");
 x.fillStyle=S.wall;x.fillRect(0,0,2000,2000);x.drawImage(tex,0,0,2000,2000);
 const l2=document.createElement("canvas");l2.width=l2.height=2000;renderArt(l2.getContext("2d"),2,false);x.drawImage(l2,0,0);
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));await saveFile("warli-art.png",blob);paint(false);syncTool()};
$("saveProj").onclick=()=>saveFile("warli-project.json",snapshot());
$("openProj").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.objs))throw 0;d.objs=d.objs.filter(o=>o&&BYID[o.k]&&isFinite(o.x)&&isFinite(o.y)&&isFinite(o.s));restore(JSON.stringify(d));commit();paint(false);syncTool();setStatus("Project opened.")}catch(er){setStatus("That file isn't a Warli Studio project.")}};r.readAsText(f);e.target.value=""};
$("undo").onclick=undo;$("redo").onclick=redo;

/* ---------- start ---------- */
buildCats();buildLib();tab("stamps");
(function(){let loaded=false;try{const s=localStorage.getItem("warli-studio-2");if(s){const d=JSON.parse(s);if(d&&Array.isArray(d.objs)&&d.objs.length){d.objs=d.objs.filter(o=>BYID[o.k]);restore(JSON.stringify(d));loaded=true}}}catch(e){}
 if(!loaded){const c=composeLocal("village festival with a dance circle, a peacock, two huts, a banyan tree and the sun",3);S.objs=c.objs;S.nextId=c.objs.length+1}
 hist.length=0;hi=-1;commit();paint(false);syncTool();
 setStatus(loaded?"Welcome back. Your last picture was restored.":"A starter scene to play with: click any item to edit it, or pick stamps on the left.")})();
