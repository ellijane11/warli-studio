"use strict";
/* photo -> Warli layer. Draws into its own canvas using the same primitives. */
const P={style:"fig",paint:"dark",cell:20,contrast:.5,amount:.5,edge:.45,focus:0};
const PH={img:null,an:null,canvas:document.createElement("canvas"),mode:"layer"};
PH.canvas.width=W;PH.canvas.height=H;
function analyse(im,frame){
 const box=W-(frame?150:90),sc=Math.min(box/im.width,box/im.height),dw=im.width*sc,dh=im.height*sc,dx=(W-dw)/2,dy=(H-dh)/2;
 const fs=Math.min(1,440/Math.max(dw,dh)),fw=Math.max(8,Math.round(dw*fs)),fh=Math.max(8,Math.round(dh*fs));
 const c=document.createElement("canvas");c.width=fw;c.height=fh;const x=c.getContext("2d",{willReadFrequently:true});
 x.fillStyle="#fff";x.fillRect(0,0,fw,fh);x.imageSmoothingQuality="high";x.drawImage(im,0,0,fw,fh);
 const d=x.getImageData(0,0,fw,fh).data,gr=new Float32Array(fw*fh);
 for(let i=0;i<gr.length;i++)gr[i]=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)/255;
 const sorted=Float32Array.from(gr).sort(),lo=sorted[Math.floor(sorted.length*.02)],hi=sorted[Math.floor(sorted.length*.98)],rg=Math.max(.05,hi-lo);
 for(let i=0;i<gr.length;i++)gr[i]=clamp((gr[i]-lo)/rg,0,1);
 const I=new Float64Array((fw+1)*(fh+1));
 for(let yy=0;yy<fh;yy++){let row=0;for(let xx=0;xx<fw;xx++){row+=gr[yy*fw+xx];I[(yy+1)*(fw+1)+xx+1]=I[yy*(fw+1)+xx+1]+row}}
 let b=gr;for(let p=0;p<2;p++){const n=new Float32Array(b.length);for(let yy=0;yy<fh;yy++)for(let xx=0;xx<fw;xx++){let s=0,k=0;for(let a=-1;a<=1;a++)for(let e=-1;e<=1;e++){const X=xx+e,Y=yy+a;if(X>=0&&Y>=0&&X<fw&&Y<fh){s+=b[Y*fw+X];k++}}n[yy*fw+xx]=s/k}b=n}
 const mag=new Float32Array(gr.length),gx=new Float32Array(gr.length),gy=new Float32Array(gr.length);
 const at=(X,Y)=>b[clamp(Y,0,fh-1)*fw+clamp(X,0,fw-1)];
 for(let yy=0;yy<fh;yy++)for(let xx=0;xx<fw;xx++){const sx=-at(xx-1,yy-1)-2*at(xx-1,yy)-at(xx-1,yy+1)+at(xx+1,yy-1)+2*at(xx+1,yy)+at(xx+1,yy+1),sy=-at(xx-1,yy-1)-2*at(xx,yy-1)-at(xx+1,yy-1)+at(xx-1,yy+1)+2*at(xx,yy+1)+at(xx+1,yy+1);const i=yy*fw+xx;gx[i]=sx;gy[i]=sy;mag[i]=Math.hypot(sx,sy)}
 const ms=Float32Array.from(mag).sort(),m97=Math.max(.05,ms[Math.floor(ms.length*.97)]);
 for(let i=0;i<mag.length;i++)mag[i]=Math.min(1.4,mag[i]/m97);
 return{fw,fh,dw,dh,dx,dy,ppf:dw/fw,I,mag,gx,gy}}
function avg(A,x0,y0,x1,y1){let a=Math.floor((x0-A.dx)/A.ppf),b=Math.floor((y0-A.dy)/A.ppf),c=Math.ceil((x1-A.dx)/A.ppf),d=Math.ceil((y1-A.dy)/A.ppf);
 a=clamp(a,0,A.fw-1);b=clamp(b,0,A.fh-1);c=clamp(c,a+1,A.fw);d=clamp(d,b+1,A.fh);const w=A.fw+1;return(A.I[d*w+c]-A.I[b*w+c]-A.I[d*w+a]+A.I[b*w+a])/((c-a)*(d-b))}
const MIX_SMALL=["bird:sparrow","fish","bfly","leaf","flower"];
function miniStamp(kind,x,y,u,h){g.save();g.translate(x,y);R=mul(h+1);
 if(kind==="bird:sparrow"){bird("sparrow",u*1.2)}
 else if(kind==="fish"){g.translate(0,-u*.4);fishShape(u*.9)}
 else if(kind==="bfly"){g.translate(0,-u*.5);bfly(u*.9)}
 else if(kind==="leaf"){g.translate(0,-u*.3);ell(0,0,u*.3,u*.13,(h%2?.6:-.6),true)}
 else{ln(0,0,0,-u*.5);flowerHead(0,-u*.62,u*.18,6)}
 g.restore()}
function renderPhoto(frame,seed){
 const A=PH.an;resetCtx(PH.canvas.getContext("2d"));if(!A)return;R=mul(seed*13+1);WOB=0;
 const style=P.style,cell=P.cell,cw=style==="fig"||style==="mix"?cell*.8:cell,ch=style==="fig"||style==="mix"?cell*1.1:cell;
 const cols=Math.ceil(A.dw/cw),rows=Math.ceil(A.dh/ch),dark=P.paint==="dark",k=.5+P.contrast*2.2,bias=(P.amount-.5)*.6;
 const occ=new Uint8Array(cols*rows),occT=style==="fig"||style==="mix"?.62:style==="geo"?.6:.55;
 const hc=Math.hypot(A.dw,A.dh)/2,cx0=A.dx+A.dw/2,cy0=A.dy+A.dh/2;
 LW=Math.max(1.2,cell*.1);g.lineWidth=LW;
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const off=(style==="fig"||style==="mix")&&r%2?cw*.5:0,x0=A.dx+c*cw+off,y0=A.dy+r*ch,mx=x0+cw/2,my=y0+ch/2;
  if(mx<A.dx||mx>A.dx+A.dw||my<A.dy||my>A.dy+A.dh)continue;
  let t=avg(A,x0,y0,x0+cw,y0+ch);if(dark)t=1-t;t=clamp((t-.5)*k+.5+bias,0,1);
  if(P.focus>0){const rr=Math.hypot(mx-cx0,my-cy0)/hc;t*=clamp(1-P.focus*rr*rr*1.6,0,1)}
  const hsh=((r*73856093)^(c*19349663))>>>0,rnd=(hsh%1000)/1000;
  if(t>=occT)occ[r*cols+clamp(Math.floor((mx-A.dx)/cw),0,cols-1)]=1;
  if(style==="fig"){if(t>.62){const u=ch*(.98+(t-.62)*1.5);person(mx+(rnd-.5)*cw*.12,my+u*.5,u,{pose:hsh%6,f:hsh%5===0})}else if(t>.4)circ(mx,my,cell*(.07+(t-.4)*.5),true)}
  else if(style==="mix"){if(t>.62){const u=ch*(.98+(t-.62)*1.5);person(mx+(rnd-.5)*cw*.12,my+u*.5,u,{pose:hsh%6,f:hsh%5===0})}else if(t>.4){miniStamp(MIX_SMALL[hsh%MIX_SMALL.length],mx,my+ch*.35,ch*.9,hsh)}}
  else if(style==="geo"){const h=cell*.42,flip=(r+c)%2;
   if(t>.78){if(flip){poly([[mx-h,my-h],[mx+h,my-h],[mx,my]],true);poly([[mx,my],[mx+h,my+h],[mx-h,my+h]],true)}else{poly([[mx-h,my-h],[mx,my],[mx-h,my+h]],true);poly([[mx+h,my-h],[mx,my],[mx+h,my+h]],true)}}
   else if(t>.6){if(flip){poly([[mx-h,my-h],[mx+h,my-h],[mx,my]],false);poly([[mx,my],[mx+h,my+h],[mx-h,my+h]],false)}else{poly([[mx-h,my-h],[mx,my],[mx-h,my+h]],false);poly([[mx+h,my-h],[mx,my],[mx+h,my+h]],false)}}
   else if(t>.45)poly(flip?[[mx-h*.8,my-h*.7],[mx+h*.8,my-h*.7],[mx,my+h*.8]]:[[mx-h*.8,my+h*.7],[mx+h*.8,my+h*.7],[mx,my-h*.8]],true);
   else if(t>.3)circ(mx,my,cell*.1,true)}
  else{const h=cell*.45;if(t>.8){ln(mx-h,my+h,mx+h,my-h);ln(mx-h,my-h,mx+h,my+h)}else if(t>.55){const s=(r%2)?1:-1;ln(mx-h,my+s*h,mx+h,my-s*h)}else if(t>.4)circ(mx,my,cell*.08,true)}}
 if(P.edge>0){
  const thr=.8-P.edge*.62,sp=Math.max(6,cell*.55),cands=[],{fw,fh,mag,gx,gy}=A;
  for(let y=1;y<fh-1;y++)for(let x=1;x<fw-1;x++){const i=y*fw+x,m=mag[i];if(m<thr)continue;const l=Math.hypot(gx[i],gy[i])||1,ux=Math.round(gx[i]/l),uy=Math.round(gy[i]/l);if(m>=mag[(y+uy)*fw+x+ux]&&m>=mag[(y-uy)*fw+x-ux])cands.push([m,x,y])}
  cands.sort((a,b)=>b[0]-a[0]);
  const gs=sp,gW=Math.ceil(W/gs)+2,grid=new Map(),rad=Math.max(1.6,cell*.1);let n=0;
  for(const[m,x,y]of cands){if(n>7000)break;const px=A.dx+(x+.5)*A.ppf,py=A.dy+(y+.5)*A.ppf,gi=Math.floor(px/gs),gj=Math.floor(py/gs);
   let ok=true;for(let a=-1;a<=1&&ok;a++)for(let b=-1;b<=1&&ok;b++){const q=grid.get((gj+b)*gW+gi+a);if(q&&Math.hypot(q[0]-px,q[1]-py)<sp)ok=false}
   if(!ok)continue;const ci=clamp(Math.floor((px-A.dx)/cw),0,cols-1),ri=clamp(Math.floor((py-A.dy)/ch),0,rows-1);
   if(style!=="out"&&occ[ri*cols+ci])continue;grid.set(gj*gW+gi,[px,py]);circ(px,py,rad*(.8+Math.min(m,1.2)*.35),true);n++}}}
