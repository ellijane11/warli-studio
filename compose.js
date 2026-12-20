"use strict";
/* description -> list of scene objects (local keyword composer) and the Claude prompt */
const NUMW={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,couple:2,few:3,several:4,many:7,dozen:12};
const LIST=[
 [/\b(huts?|village|hamlet|settlement|cottages?|homes?)\b/,["h_hut","h_hutd","h_hutr"],2,.2,"mid","huts"],
 [/\bhouses?\b/,["h_house"],1,.22,"mid","house"],[/temple|shrine/,["h_temple"],1,.22,"mid","temple"],[/\bwell\b/,["h_well"],1,.16,"ground","well"],
 [/trees?\b|forest|jungle|woods?\b|grove|orchard/,["t_leafy","t_leafy","t_pine","t_fruit"],2,.34,"mid","trees"],
 [/banyan/,["t_banyan"],1,.38,"mid","banyan"],[/palm|coconut/,["t_coconut","t_palm"],2,.34,"mid","palms"],[/mango/,["t_mango"],1,.3,"mid","mango tree"],[/bamboo/,["t_bamboo"],1,.3,"mid","bamboo"],
 [/deer|stag|antelope/,["a_deer","a_stag"],1,.14,"ground","deer"],[/\b(cows?|cattle|calf|calves)\b/,["a_cow"],1,.13,"ground","cow"],[/\b(ox|oxen|bulls?|bullocks?)\b/,["a_bull"],1,.14,"ground","bull"],[/buffalo/,["a_buffalo"],1,.14,"ground","buffalo"],
 [/\bgoats?\b/,["a_goat"],1,.1,"ground","goat"],[/\bsheep|lamb/,["a_sheep"],2,.1,"ground","sheep"],[/\b(dogs?|puppy|puppies)\b/,["a_dog"],1,.1,"ground","dog"],[/\b(cats?|kitten)/,["a_cat"],1,.08,"ground","cat"],
 [/horse|pony/,["a_horse"],1,.16,"ground","horse"],[/donkey/,["a_donkey"],1,.13,"ground","donkey"],[/camel/,["a_camel"],1,.17,"ground","camel"],[/elephant/,["a_elephant"],1,.2,"ground","elephant"],[/tiger/,["a_tiger"],1,.13,"ground","tiger"],[/\bpigs?\b|boar/,["a_pig"],1,.1,"ground","pig"],[/rabbit|hare/,["a_rabbit"],1,.08,"ground","rabbit"],
 [/peacock|peahen/,["b_peacock","b_peacock2"],1,.18,"ground","peacock"],[/parrot/,["b_parrot"],1,.1,"mid","parrot"],[/\bowl/,["b_owl"],1,.1,"mid","owl"],[/\bcrows?\b/,["b_crow"],1,.09,"mid","crow"],[/sparrow/,["b_sparrow"],1,.08,"mid","sparrow"],
 [/\bhens?\b|chicken/,["b_hen"],1,.09,"ground","hen"],[/rooster|\bcock\b/,["b_rooster"],1,.1,"ground","rooster"],[/\bducks?\b/,["b_duck"],1,.08,"ground","duck"],[/\bcranes?\b/,["b_crane"],1,.12,"ground","crane"],[/swan/,["b_swan"],1,.11,"ground","swan"],[/eagle|hawk|kite\b/,["b_eagle"],1,.12,"sky","eagle"],
 [/butterfl/,["s_butterfly"],2,.07,"sky2","butterfly"],[/\bbees?\b/,["s_bee"],2,.05,"sky2","bee"],[/dragonfl/,["s_dragonfly"],1,.06,"sky2","dragonfly"],[/spider/,["s_spider"],1,.07,"ground","spider"],[/scorpion/,["s_scorpion"],1,.07,"ground","scorpion"],[/snail/,["s_snail"],1,.06,"ground","snail"],[/snake/,["s_snake"],1,.1,"ground","snake"],[/lizard/,["s_lizard"],1,.08,"ground","lizard"],[/frog/,["s_frog"],1,.06,"ground","frog"],[/turtle|tortoise/,["s_turtle"],1,.07,"ground","turtle"],[/\bcrabs?\b/,["s_crab"],1,.07,"ground","crab"],
 [/\bfish|fisher/,["s_fish","s_fish2"],3,.07,"water","fish"],
 [/flowers?|garden|bloom/,["f_daisy","f_tulip","f_sunflower"],4,.09,"ground","flowers"],[/lotus/,["f_lotus"],2,.1,"ground","lotus"],[/sunflower/,["f_sunflower"],2,.1,"ground","sunflowers"],
 [/paddy|\brice\b/,["f_paddy"],4,.1,"ground","paddy"],[/sugarcane|\bcane\b/,["f_cane"],2,.14,"ground","sugarcane"],[/wheat/,["f_wheat"],4,.1,"ground","wheat"],[/jowar|millet/,["f_jowar"],3,.12,"ground","millet"],[/banana/,["f_banana"],1,.2,"ground","banana plant"],[/\bbush/,["f_bush"],2,.08,"ground","bush"],[/pumpkin/,["f_pumpkin"],2,.06,"ground","pumpkin"],[/mushroom/,["f_mushroom"],2,.06,"ground","mushroom"],
 [/\bpots?\b|matka/,["h_pot","h_pots"],1,.1,"ground","pot"],[/basket/,["h_basket"],1,.08,"ground","basket"],[/\b(cot|charpai)\b/,["h_cot"],1,.1,"ground","cot"],[/ladder/,["h_ladder"],1,.16,"ground","ladder"],[/fence/,["h_fence"],1,.12,"ground","fence"],[/haystack|hay\b/,["h_haystack"],1,.12,"ground","haystack"],[/granary/,["h_granary"],1,.12,"ground","granary"],[/flag/,["h_flag"],1,.2,"mid","flag"],[/scarecrow/,["h_scarecrow"],1,.2,"ground","scarecrow"],
 [/plough|plow/,["h_plough"],1,.15,"ground","plough"],[/sickle/,["h_sickle"],1,.1,"ground","sickle"],[/\baxe\b/,["h_axe"],1,.12,"ground","axe"],[/\bbow\b|arrow/,["h_bow"],1,.14,"ground","bow"],[/\bnet\b/,["h_net"],1,.15,"ground","net"],[/diya|\blamp/,["h_diya"],2,.05,"ground","lamp"],[/\bdhol\b|\bdrums?\b/,["h_dhol"],1,.1,"ground","drum"],
 [/bicycle|\bcycles?\b/,["v_bicycle"],1,.16,"ground","bicycle"],[/\bcars?\b/,["v_car"],1,.18,"ground","car"],[/\bbus\b/,["v_bus"],1,.2,"ground","bus"],[/\btrains?\b/,["v_train"],1,.16,"back","train"],[/aeroplane|airplane|\bplane\b|aircraft/,["v_plane"],1,.18,"sky","aeroplane"],[/helicopter/,["v_heli"],1,.16,"sky","helicopter"],[/tractor/,["v_tractor"],1,.18,"ground","tractor"],[/bullock cart|\bcart\b/,["v_cart"],1,.2,"ground","cart"],
 [/\bboats?\b|canoe|\bships?\b/,["v_boat","v_sail"],1,.16,"water","boat"],
 [/farmers?\b/,["p_farmer"],1,.14,"ground","farmer"],[/fisher/,["p_fisher"],1,.13,"ground","fisherman"],[/hunter|archer/,["p_hunter"],1,.14,"ground","hunter"],[/\belders?\b|\bold (man|woman)|grand/,["p_elder"],1,.14,"ground","elder"],
 [/\b(women|woman|ladies|lady|girls?|mother)\b/,["p_woman","p_potw","p_broom"],1,.14,"ground","women"],[/\b(men|man|boys?|father)\b/,["p_man","p_walk","p_torch"],1,.14,"ground","men"],[/\b(child|children|kids?)\b/,["p_boy","p_girl"],2,.14,"ground","children"],
 [/family/,["d_family"],1,.14,"ground","family"],[/couple/,["d_couple"],1,.14,"ground","couple"],[/bride|groom|wedding/,["d_bride"],1,.14,"ground","bride & groom"],[/woodcutter|wood ?cutter|chopp/,["p_wood"],1,.14,"ground","woodcutter"],
 [/drummer|musician|tarpa/,["p_dhol","p_tarpa"],1,.14,"ground","musician"],[/flute/,["p_flute"],1,.14,"ground","flute player"],[/pound|grain/,["p_pound"],1,.14,"ground","woman pounding grain"],[/grind/,["p_grind"],1,.14,"ground","woman grinding"],[/cook/,["p_cook"],1,.14,"ground","woman cooking"],
 [/harvest/,["p_harvest"],1,.14,"ground","harvester"],[/sow|plant(ing)?\b|transplant/,["p_plant"],2,.13,"ground","planter"],[/water carrier|carrying water|pot on|fetch/,["p_potw"],2,.14,"ground","woman with pot"],[/ploughing|plowing/,["g_plough"],1,.18,"ground","ploughing"],[/shepherd/,["g_shepherd"],1,.15,"ground","shepherd"],[/riding|rider/,["g_rider"],1,.16,"ground","rider"],
 [/\bpeople|villagers?|crowd|persons?\b/,["p_man","p_woman","p_boy","p_girl"],3,.13,"ground","people"]
];
function countOf(t,src,def){const m=t.match(new RegExp("\\b(\\d+|"+Object.keys(NUMW).join("|")+")\\s+(?:[a-z]+\\s+)?(?:"+src+")"));if(m)return clamp(isNaN(m[1])?NUMW[m[1]]:+m[1],1,12);if(new RegExp("(?:"+src+")s\\b").test(t))return Math.max(def,3);return def}
function boxOf(k,s){const st=BYID[k];return{w:st.w*s,h:st.h*s}}
function composeLocal(text,seed){
 const t=" "+text.toLowerCase()+" ";R=mul(seed*104729+11);
 const objs=[],boxes=[],found=[];let nid=1;
 const note=n=>{if(!found.includes(n))found.push(n)};
 const has=re=>re.test(t);
 const night=has(/night|moon|midnight|stars?\b|dark/),river=has(/river|lake|\bsea\b|water\b|pond|boat|fish|ocean|stream|canoe/)&&!has(/carry|fetch|pot on/),dance=has(/danc|festival|celebrat|tarpa|garba|wedding|harvest|holi|diwali|party|\bfest|circle|joy/);
 const sc=dance?.62:1,gMax=river?.8:.92;
 function add(k,xf,ybf,sf,o){const st=BYID[k],s=sf*H,x=xf*W;let y=ybf*H;if(!st.c)y-=st.h*s/2;const ob=Object.assign({id:nid++,k,x,y,s,r:0,f:R()<.5,seed:1+Math.floor(R()*9998),sx:1},st.n?{n:st.n[2]}:{},o||{});objs.push(ob);boxes.push({x:ob.x,y:ob.y,...boxOf(k,s)});return ob}
 function overlap(a,b){const dx=Math.min(a.x+a.w/2,b.x+b.w/2)-Math.max(a.x-a.w/2,b.x-b.w/2),dy=Math.min(a.y+a.h/2,b.y+b.h/2)-Math.max(a.y-a.h/2,b.y-b.h/2);return dx>0&&dy>0?dx*dy:0}
 function put(k,sf,y0,y1,x0,x1,o){const st=BYID[k],s=sf*H,bw=st.w*s,bh=st.h*s;let best=null,bs=1e18;x0=x0??.1;x1=x1??.9;
  for(let i=0;i<70;i++){const xc=(x0+R()*(x1-x0))*W,yb=(y0+R()*(y1-y0))*H,yc=st.c?yb:yb-bh/2,c={x:xc,y:yc,w:bw,h:bh};let sc2=0;for(const b of boxes)sc2+=overlap(c,b);if(xc-bw/2<40||xc+bw/2>W-40)sc2+=1e6*0+bw*bh;if(sc2<bs){bs=sc2;best=c;if(sc2===0)break}}
  const ob=Object.assign({id:nid++,k,x:best.x,y:best.y,s,r:0,f:R()<.5,seed:1+Math.floor(R()*9998),sx:1},st.n?{n:st.n[2]}:{},o||{});objs.push(ob);boxes.push(best);return ob}
 /* sky */
 if(night){note("moon");add(has(/full/)?"k_fullmoon":"k_moon",.8,.17,.13);note("stars");add("k_stars",.45,.17,.5,{n:11})}
 else{note("sun");has(/sunrise|dawn|sunset/)?add("k_sunrise",has(/sunset|evening/)?.2:.8,.24,.18):add("k_sun",.8,.17,.14)}
 if(has(/cloud|rain|monsoon|storm|overcast/)){note("clouds");const n=Math.min(4,countOf(t,"clouds?",2));for(let i=0;i<n;i++)add("k_cloud",.18+i*.22+R()*.06,.1+R()*.14,.15+R()*.06);if(has(/rain|monsoon|storm/)){note("rain");add("k_rain",.45,.3,.28)}if(has(/storm|thunder|lightning/))add("k_bolt",.6,.27,.15)}
 if(has(/rainbow/)){note("rainbow");add("k_rainbow",.4,.4,.3)}
 if(has(/\bbirds?\b|\bsky\b|flock|flying|\bfly\b/)){note("birds");add("b_flock",.4,.2,.14,{n:5})}
 /* land */
 if(has(/mountain|hill/)){note("mountains");[[.2,.22],[.55,.3],[.86,.22]].slice(0,Math.min(3,countOf(t,"mountains?|hills?",3))).forEach(([x,s])=>add("k_mountain",x,.52,s))}
 if(river){note("river");add("k_river",.5,.87,.18,{sx:1})}
 if(dance){note("dance circle");const n=Math.max(11,countOf(t,"dancers?|people|women|men|villagers?",10));const r=add("d_ring",.5,river?.58:.62,.3,{n,f:false});r.y=(river?.58:.62)*H;boxes[boxes.length-1]={x:r.x,y:r.y,w:r.s*1.55,h:r.s*1.55}}
 if(has(/fire|bonfire|campfire/)){note("bonfire");if(dance){const f=add("h_bonfire",.5,.63,.07);f.y=(river?.59:.63)*H}else put("h_bonfire",.1,.7,.8,.4,.6)}
 /* the rest */
 for(const[re,ids,def,sf,zone,name]of LIST){if(!has(re))continue;if(zone==="sky2"&&0)continue;
  let n=countOf(t,re.source,def);if(/forest|jungle|woods/.test(t)&&name==="trees")n=Math.max(n,6);if(name==="huts"&&has(/village/))n=Math.max(n,3);if(dance&&(name==="people"||name==="men"||name==="women")&&!has(/\d|two|three/))continue;
  if(name==="fish"&&!river){}note(name);n=Math.min(n,8);
  for(let i=0;i<n;i++){const k=ids[(i+Math.floor(R()*ids.length))%ids.length];const s=sf*sc*(0.9+R()*.2);
   if(zone==="sky"||zone==="sky2")put(k,s,.12,.3,.08,.92);
   else if(zone==="back")put(k,s,.5,.58);
   else if(zone==="mid")put(k,s,.56,.74,.1,.9);
   else if(zone==="water"){if(!river&&name!=="fish"){put(k,s,.7,.88)}else if(name==="fish")put(k,s,.9,.93,.12,.88);else add(k,dance?(i%2?.84:.16):.22+i*.3+R()*.08,.865,s)}
   else put(k,s,.74,gMax,.1,.9)}}
 if(!objs.some(o=>!["k_sun","k_moon","k_fullmoon","k_stars","k_sunrise","k_cloud"].includes(o.k))){note("village scene");put("t_leafy",.32*sc,.6,.78,.1,.25);put("t_leafy",.3*sc,.6,.78,.75,.9);put("h_hut",.2,.58,.7,.2,.4);put("h_hutd",.2,.58,.7,.6,.8)}
 const gr=has(/field|farm|paddy|crop|grass/)?12:7;for(let i=0;i<gr;i++)put("f_grass",.04+R()*.02,.7,gMax+.03,.08,.92,{});
 return{objs,found,title:text.trim().replace(/\s+/g," ").slice(0,70)}}

function claudePrompt(text){
 const list=STAMPS.map(s=>`${s.id}:${s.w.toFixed(1)}x${s.h.toFixed(1)}${s.n?" n"+s.n[0]+"-"+s.n[1]:""}${s.wide?" wide":""}`).join(" ");
 return `You compose Warli paintings (tribal art of Maharashtra, India) by choosing stamps from a library and placing them on a square canvas. Output ONLY JSON, no markdown: {"title":"short evocative title","items":[{"k":stampId,"x":n,"y":n,"s":n,"f":false,"n":optional},...]}.
Coordinates are fractions 0-1 of the canvas (x left to right, y top to bottom). x,y is the CENTRE of the stamp's box. s is the stamp's unit size as a fraction of canvas height; the box is (w*s) wide and (h*s) tall, using the w x h listed after each id. "f":true mirrors it. "n" sets the count of dancers/birds/stars for stamps showing n-range. "wide" stamps (river, ground, bands) can be stretched with "sx" (0.4-2.5).
Stamp ids (id:w x h): ${list}
Typical unit sizes s: people .13-.15; trees .3-.38; huts .18-.22; animals .1-.16; birds .08-.12; small creatures .05-.08; sun/moon .12-.15 (centre y .1-.25); clouds .14-.2; mountains .2-.3 (centre y about .45); dance rings .3 (centre y .6); river .18 with its centre y .85. Ground objects should have their box bottom (y + h*s/2) between .6 and .92, sky objects at the top. Use 15-45 items, spread across the canvas, little overlap, horizon things (mountains, huts, trees) behind foreground people and animals, add a few small plants. Keep a dance ring's area (x .27-.73, y .37-.85) free of other items. Stay faithful to the description; use real stamp ids only.
Description: """${text}"""`}
function cleanItems(v){if(!v||!Array.isArray(v.items))return null;let id=1;
 const objs=v.items.slice(0,90).filter(o=>o&&BYID[o.k]&&isFinite(o.x)&&isFinite(o.y)&&isFinite(o.s)).map(o=>{const st=BYID[o.k];return{id:id++,k:o.k,x:clamp(+o.x,-.05,1.05)*W,y:clamp(+o.y,-.05,1.1)*H,s:clamp(+o.s,.015,1.2)*H,r:0,f:!!o.f,seed:1+Math.floor(Math.random()*9998),sx:st.wide&&isFinite(o.sx)?clamp(+o.sx,.3,2.6):1,n:st.n?clamp(Math.round(+o.n||st.n[2]),st.n[0],st.n[1]):undefined}});
 return objs.length>=3?{objs,title:String(v.title||"").slice(0,80)}:null}
