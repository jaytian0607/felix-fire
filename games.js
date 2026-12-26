/* Felix the Firefighter: emergency missions and the mini games (gear up, drive, hose, ladder) */
(()=>{
const F=window.FX,{S,say,SFX,L,tx,esc,ART}=F;const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>
#play{position:fixed;inset:0;z-index:20;background:#9fdcff;touch-action:none;-webkit-user-select:none;user-select:none}
#play[hidden]{display:none}
#pc{position:absolute;inset:0;width:100%;height:100%;display:block}
.phud{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));pointer-events:none;z-index:3}
.phud>*{pointer-events:auto}
.px{width:60px;height:60px;border-radius:50%;background:#fff;color:var(--red);display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.2);flex:none}
.px svg{width:28px;height:28px}
.pt{font-weight:800;font-size:clamp(17px,2.4vw,25px);color:#24304d;background:rgba(255,255,255,.88);border-radius:22px;padding:6px 16px;line-height:1.15}
.pt:empty{display:none}
.pi{display:flex;gap:10px;align-items:center;margin-left:auto;background:rgba(255,255,255,.88);border-radius:999px;padding:8px 16px;font-weight:800;font-size:22px;color:#24304d;flex:none}
.pi:empty{display:none}
.pi .hrt{font-size:26px;color:#e63b2e;letter-spacing:2px}
.pi .hrt i{font-style:normal;opacity:.2}
.meter{width:clamp(90px,14vw,160px);height:20px;border-radius:10px;background:#d8dae3;overflow:hidden}
.meter i{display:block;height:100%;background:#3aa7e8;transition:width .2s}
.meter.low i{background:#e63b2e}
.pctl{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:0 max(20px,env(safe-area-inset-right)) max(20px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));pointer-events:none;z-index:3}
.pctl:empty{display:none}
.pctl .col{display:flex;flex-direction:column;gap:14px}
.pb{pointer-events:auto;width:clamp(104px,14vw,140px);height:clamp(104px,14vw,140px);border-radius:50%;background:#fff;box-shadow:0 7px 0 rgba(0,0,0,.25);display:grid;place-items:center;touch-action:none}
.pb svg{width:64%;height:64%;pointer-events:none}
.pb.on{transform:translateY(4px);box-shadow:0 3px 0 rgba(0,0,0,.25)}
.pb.hint{animation:hint .8s ease-in-out infinite}
@keyframes hint{50%{box-shadow:0 7px 0 rgba(0,0,0,.25),0 0 0 16px rgba(255,200,61,.9)}}
.ppage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2vh,18px);padding:84px 18px 18px;text-align:center;overflow:auto;z-index:2;background:#fff4e2}
.ppage[hidden]{display:none}
.ppage h2{margin:0;font-size:clamp(28px,4.6vw,46px);line-height:1.1;color:#24304d}
.ppage h2 small{font-size:.55em}
.ppage p{margin:0;font-size:clamp(20px,2.8vw,28px);font-weight:800;line-height:1.25;max-width:900px}
.ppage .bigart{width:min(28vh,260px)}
.ppage .bigart.sm{width:min(19vh,190px)}
.ppage .bigart.sm svg{max-height:24vh}
.ppage .skill{display:flex;align-items:center;gap:20px;background:#fff;border-radius:26px;padding:12px 26px;box-shadow:0 5px 0 var(--line)}
.ppage .skill svg{width:min(14vh,120px);height:auto}
.ppage .skill .pips{font-size:46px}
.ppage .skill b{display:block;font-size:26px;color:#24304d}
.ppage .bigart svg{width:100%;height:auto;display:block}
.ppage .row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.ppage.ring{animation:alb .5s steps(2) infinite}
@keyframes alb{50%{background:#ffc2b8}}
.ppage .gobig{min-height:90px;min-width:260px;border-radius:999px;background:var(--red);color:#fff;font-size:34px;font-weight:800;box-shadow:0 8px 0 var(--red2);line-height:1.05;padding:8px 30px}
.ppage .gobig small{font-size:.5em}
.ppage .gobig.green{background:var(--green);box-shadow:0 8px 0 #25935b}
.ppage .gobig.white{background:#fff;color:var(--red);box-shadow:0 8px 0 var(--line)}
.ppage .gain{font-size:clamp(26px,4vw,40px);font-weight:800;color:#d9a300}
.gear{display:grid;grid-template-columns:1fr auto 1fr;gap:clamp(10px,3vw,40px);align-items:center;width:100%;max-width:1000px}
.gcol{display:flex;flex-direction:column;gap:clamp(10px,2vh,18px);align-items:center}
.gi{width:clamp(92px,min(13vw,17vh),140px);aspect-ratio:1;border-radius:26px;background:#fff;box-shadow:0 6px 0 var(--line);padding:8px;transition:opacity .3s,transform .3s}
.gi svg{width:100%;height:100%;pointer-events:none}
.gi.on{opacity:.15;transform:scale(.85);pointer-events:none}
.gi.hint{animation:hint .8s ease-in-out infinite}
.gff .ffsvg{width:clamp(180px,min(30vw,46vh),330px);height:auto;display:block}
.chs{display:flex;gap:clamp(16px,4vw,40px);justify-content:center;flex-wrap:wrap}
.chs button{width:clamp(150px,min(26vw,32vh),240px);aspect-ratio:1;border-radius:30px;background:#fff;box-shadow:0 6px 0 var(--line);padding:10px;border:6px solid transparent;transition:opacity .3s,transform .3s}
.chs button svg{width:100%;height:100%;pointer-events:none}
.chs button.hl{border-color:var(--yel);transform:scale(1.06)}
.chs button.no{opacity:.15;pointer-events:none}
.chs button.ok{border-color:var(--green);transform:scale(1.1)}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="play" hidden><canvas id="pc"></canvas><div class="phud"><button class="px" id="pX" aria-label="close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg></button><div class="pt" id="pT"></div><div class="pi" id="pI"></div></div><div class="pctl" id="pC"></div><div class="ppage" id="pP" hidden></div></div>`);
const play=$('#play'),cv=$('#pc'),pT=$('#pT'),pI=$('#pI'),pC=$('#pC'),pP=$('#pP');

/* ---------- pictures for the canvas: original SVG drawn into images ---------- */
const spr=(svg,w,h)=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `));return i};
const ok=i=>i&&i.complete&&i.naturalWidth>0;
const TRK=spr(`<svg viewBox="0 0 200 100">${F.TRUCKSIDE}</svg>`,400,200);
const HOUSE=spr(`<svg viewBox="0 0 300 260"><rect x="30" y="100" width="240" height="160" fill="#ffd28f"/><path d="M10 104L150 14l140 90z" fill="#c8402f"/><rect x="204" y="34" width="26" height="46" fill="#9c2f22"/><rect x="128" y="180" width="44" height="80" rx="4" fill="#a06a3c"/><circle cx="162" cy="222" r="4" fill="#ffc83d"/><g fill="#bfe6ff" stroke="#fff" stroke-width="5"><rect x="56" y="130" width="52" height="44"/><rect x="192" y="130" width="52" height="44"/><rect x="126" y="62" width="48" height="34" rx="4"/></g><g fill="#3cc47c"><circle cx="40" cy="250" r="16"/><circle cx="262" cy="250" r="16"/></g></svg>`,600,520);
const CAR=spr(`<svg viewBox="0 0 260 130"><path d="M10 100V74l30-40h120l40 40h44q10 0 10 10v16z" fill="#3aa7e8"/><path d="M52 42h46v32H30zM108 42h46l30 32h-76z" fill="#bfe6ff"/><rect x="10" y="94" width="244" height="8" fill="#2a6fa0"/><circle cx="62" cy="106" r="20" fill="#24304d"/><circle cx="62" cy="106" r="8" fill="#ccd"/><circle cx="200" cy="106" r="20" fill="#24304d"/><circle cx="200" cy="106" r="8" fill="#ccd"/><rect x="238" y="80" width="14" height="8" rx="3" fill="#ffe066"/></svg>`,520,260);
const FOREST=spr(`<svg viewBox="0 0 360 240"><g fill="#8a5a34"><rect x="52" y="170" width="16" height="70"/><rect x="172" y="150" width="18" height="90"/><rect x="292" y="176" width="16" height="64"/></g><g fill="#1f9d55"><path d="M60 40l46 140H14z"/><path d="M181 10l56 150H125z"/><path d="M300 60l44 126H256z"/></g><g fill="#3cc47c"><path d="M60 76l28 84H32z"/><path d="M181 46l34 96h-68z"/><path d="M300 96l26 74h-52z"/></g></svg>`,720,480);
const TWIN=[];let tw='';for(let r=0;r<6;r++)for(let c=0;c<3;c++){const x=30+c*55,y=40+r*62;TWIN.push([(x+15)/200,(y+18)/420]);tw+=`<rect x="${x}" y="${y}" width="30" height="36" rx="3" fill="#bfe6ff" stroke="#fff" stroke-width="3"/>`}
const TOWER=spr(`<svg viewBox="0 0 200 420"><rect x="10" y="10" width="180" height="410" fill="#8fa3c8"/><rect x="0" y="0" width="200" height="16" fill="#6b7fa6"/>${tw}<rect x="80" y="404" width="40" height="16" fill="#5a6585"/></svg>`,400,840);
const TREE=spr(`<svg viewBox="0 0 260 380"><path d="M112 380V210q-2-50 24-96l14 8q-22 40-20 90v168z" fill="#8a5a34"/><path d="M118 168q-44-14-104-10l2 12q56-2 98 10z" fill="#8a5a34"/><g fill="#3cc47c"><circle cx="140" cy="110" r="80"/><circle cx="206" cy="160" r="50"/><circle cx="140" cy="52" r="46"/><circle cx="84" cy="96" r="44"/></g><g fill="#1f9d55" opacity=".45"><circle cx="110" cy="120" r="30"/><circle cx="180" cy="96" r="34"/></g></svg>`,520,760);
const STOVE=spr(`<svg viewBox="0 0 300 220"><rect x="10" y="80" width="280" height="140" rx="6" fill="#d8dae3"/><rect x="10" y="70" width="280" height="16" rx="4" fill="#9aa1b5"/><rect x="40" y="118" width="220" height="82" rx="6" fill="#3a3f52"/><rect x="60" y="130" width="180" height="10" rx="5" fill="#9aa1b5"/><ellipse cx="90" cy="70" rx="40" ry="8" fill="#24304d"/><path d="M150 50h110q-4 22-55 22t-55-22z" fill="#3a3f52"/><path d="M258 56l38-12" stroke="#3a3f52" stroke-width="9" stroke-linecap="round"/></svg>`,600,440);
const HYD=spr(`<svg viewBox="0 0 60 90"><rect x="16" y="26" width="28" height="56" rx="4" fill="#e63b2e"/><path d="M14 28q16-26 32 0z" fill="#e63b2e"/><rect x="26" y="4" width="8" height="10" rx="2" fill="#b82a20"/><rect x="4" y="40" width="12" height="12" rx="3" fill="#b82a20"/><rect x="44" y="40" width="12" height="12" rx="3" fill="#b82a20"/><circle cx="30" cy="48" r="6" fill="#ffc83d"/><rect x="10" y="80" width="40" height="8" rx="3" fill="#b82a20"/></svg>`,120,180);
const CONE=spr(`<svg viewBox="0 0 60 60"><path d="M22 6h16l14 46H8z" fill="#ff7a1a"/><path d="M18 22h24l3 10H15zM12 40h36" stroke="#fff" stroke-width="7" fill="none"/><rect x="2" y="50" width="56" height="8" rx="3" fill="#24304d"/></svg>`,120,120);
const CARC=['#3aa7e8','#3cc47c','#a46bd6','#ffb020','#ff6b8a'].map(c=>spr(`<svg viewBox="0 0 160 80"><path d="M6 62V46l20-24h70l26 24h30q6 0 6 6v10z" fill="${c}"/><path d="M34 28h26v18H20zM66 28h26l20 18H66z" fill="#e3f5ff"/><circle cx="38" cy="64" r="12" fill="#24304d"/><circle cx="38" cy="64" r="5" fill="#ccd"/><circle cx="124" cy="64" r="12" fill="#24304d"/><circle cx="124" cy="64" r="5" fill="#ccd"/></svg>`,320,160));
const KIT=spr(`<svg viewBox="0 0 80 80"><path d="M58 62q20 0 16-22" stroke="#ff9a3d" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="60" rx="20" ry="15" fill="#ff9a3d"/><circle cx="40" cy="32" r="17" fill="#ff9a3d"/><path d="M25 25l2-17 12 10zM55 25l-2-17-12 10z" fill="#ff9a3d"/><circle cx="34" cy="31" r="3" fill="#24304d"/><circle cx="46" cy="31" r="3" fill="#24304d"/><path d="M37 38q3 3 6 0" stroke="#24304d" stroke-width="2" fill="none"/><path d="M22 36H12M22 40l-9 3M58 36h10M58 40l9 3" stroke="#24304d" stroke-width="1.5"/></svg>`,160,160);
const PPL=[['#6b4a2e','#3cc47c'],['#24304d','#ff8a3d'],['#d9a300','#a46bd6'],['#8a5a34','#3aa7e8']].map(([h,s])=>spr(`<svg viewBox="0 0 60 100"><path d="M14 46l-10-30" stroke="#f3c9a4" stroke-width="7" stroke-linecap="round"/><path d="M16 40h28l4 34H12z" fill="${s}"/><path d="M14 42l-10-28M46 42l8 24" stroke="${s}" stroke-width="9" stroke-linecap="round"/><circle cx="30" cy="24" r="14" fill="#f3c9a4"/><path d="M16 22q14-20 28 0q-2-14-14-14t-14 14z" fill="${h}"/><circle cx="25" cy="24" r="2" fill="#24304d"/><circle cx="35" cy="24" r="2" fill="#24304d"/><path d="M25 30q5 4 10 0" stroke="#24304d" stroke-width="2" fill="none"/><rect x="18" y="74" width="10" height="24" rx="4" fill="#24304d"/><rect x="32" y="74" width="10" height="24" rx="4" fill="#24304d"/></svg>`,120,200));
const FACE=new Image();FACE.src='img/face-grin.jpg';

/* ---------- canvas helpers ---------- */
let c=null,W=0,H=0,DPR=1,K=1;
function fit(){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;if(w!==W||h!==H||d!==DPR){W=w;H=h;DPR=d;cv.width=Math.round(w*d);cv.height=Math.round(h*d)}c=cv.getContext('2d');c.setTransform(DPR,0,0,DPR,0,0);K=Math.min(W/1100,H/760);return true}
function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function circ(x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2)}
function img(i,x,y,w,h){if(ok(i))c.drawImage(i,x,y,w,h)}
const P2=d=>new Path2D(d);
const FP={pants:P2('M40 112h40l-1 36H64l-4-24-4 24H41z'),boots:P2('M39 144h20v16H32q0-10 7-16zM61 144h20q7 6 7 16H61z'),jacket:P2('M35 82q25-11 50 0l4 34H31z'),arms:P2('M36 84l-13 25 9 5 11-20zM84 84l13 25-9 5-11-20z'),helm:P2('M30 40q2-30 30-31 28 1 30 31z'),brim:P2('M23 40h74q3 6-4 8H27q-7-2-4-8z'),crest:P2('M54 11h12l-1 27h-10z'),badge:P2('M53 20l7-5 7 5v9l-7 4-7-4z')};
function head(){c.fillStyle='#f3c9a4';circ(60,58,24);c.fill();if(ok(FACE)){c.save();circ(60,58,22);c.clip();const iw=FACE.naturalWidth,ih=FACE.naturalHeight,s=Math.max(48/iw,48/ih);c.drawImage(FACE,60-iw*s/2,58-ih*s/2,iw*s,ih*s);c.restore()}
 c.fillStyle='#e63b2e';c.fill(FP.helm);c.fillStyle='#b82a20';c.fill(FP.brim);c.fillStyle='#ffc83d';c.fill(FP.crest);c.fill(FP.badge);c.strokeStyle='#b82a20';c.lineWidth=2;c.stroke(FP.badge)}
/* Felix in full gear; (x,y) is between his feet, s is the scale of the 120x170 drawing */
function felix(x,y,s){c.save();c.translate(x-60*s,y-160*s);c.scale(s,s);const Y='#f4e04d';
 c.fillStyle='#c9ccd6';rr(78,80,18,44,8);c.fill();
 c.fillStyle='#d6ad55';c.fill(FP.pants);c.fillStyle=Y;c.fillRect(41,134,15,5);c.fillRect(64,134,15,5);c.fillStyle='#2a2a33';c.fill(FP.boots);c.fillStyle=Y;c.fillRect(39,149,20,4);c.fillRect(61,149,20,4);
 c.fillStyle='#d6ad55';c.fill(FP.jacket);c.fill(FP.arms);c.fillStyle=Y;c.fillRect(32,102,56,6);c.fillStyle='#b68e38';c.fillRect(57,80,6,36);
 c.fillStyle='#e6b800';circ(26,112,7.5);c.fill();circ(94,112,7.5);c.fill();head();c.restore()}
function felixHead(x,y,s){c.save();c.translate(x-60*s,y-58*s);c.scale(s,s);head();c.restore()}
/* truck: x = left, gy = ground, w = width */
function truck(x,gy,w,lights,t){const h=w/2,top=gy-h*0.95;
 if(ok(TRK)){c.save();c.translate(x,top);c.scale(w/200,h/100);c.save();c.beginPath();c.moveTo(138,44);c.lineTo(160,44);c.lineTo(182,66);c.lineTo(138,66);c.closePath();c.fillStyle='#bfe6ff';c.fill();c.restore();c.drawImage(TRK,0,0,200,100);
  c.save();c.beginPath();c.moveTo(138,44);c.lineTo(160,44);c.lineTo(182,66);c.lineTo(138,66);c.closePath();c.clip();c.fillStyle='#bfe6ff';c.fillRect(136,42,50,26);felixHead(151,56,0.42);c.restore();c.restore()}
 if(lights){const on=Math.floor(t*6)%2;[[146,'255,70,60',on],[160,'60,150,255',!on]].forEach(([lx,col,b])=>{if(!b)return;const px=x+lx/200*w,py=top+34/100*h,g=c.createRadialGradient(px,py,0,px,py,w*0.12);g.addColorStop(0,`rgba(${col},.9)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;circ(px,py,w*0.12);c.fill()})}}
function sky(t,top='#8fd6ff',bot='#e3f5ff'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#ffd34d';circ(W*0.88,H*0.16,40*K);c.fill()}
function cloud(x,y,s){c.fillStyle='rgba(255,255,255,.95)';circ(x,y,30*s);c.fill();circ(x+32*s,y-12*s,26*s);c.fill();circ(x+60*s,y,24*s);c.fill();c.fillRect(x,y,60*s,24*s)}
function ground(gy,col='#7bc86c'){c.fillStyle=col;c.fillRect(0,gy,W,H-gy);c.fillStyle='#8d93a8';c.fillRect(0,gy+(H-gy)*0.45,W,H);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5*K;c.setLineDash([40*K,30*K]);c.beginPath();c.moveTo(0,gy+(H-gy)*0.72);c.lineTo(W,gy+(H-gy)*0.72);c.stroke();c.setLineDash([])}
/* flame: base at (x,y), r = size */
function flame(x,y,r,t,sd){if(r<=1)return;const g=c.createRadialGradient(x,y-r*0.6,0,x,y-r*0.6,r*1.6);g.addColorStop(0,'rgba(255,170,40,.45)');g.addColorStop(1,'rgba(255,120,0,0)');c.fillStyle=g;circ(x,y-r*0.6,r*1.6);c.fill();
 const tear=(cx,w,h,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(cx,y-h);c.bezierCurveTo(cx+w,y-h*0.45,cx+w,y,cx,y);c.bezierCurveTo(cx-w,y,cx-w,y-h*0.45,cx,y-h);c.fill()};
 for(const[o,sc]of[[-0.55,0.62],[0.55,0.62],[0,1]]){const cx=x+o*r,w=r*0.55*sc*(1+0.1*Math.sin(t*11+sd+o*3)),h=r*1.7*sc*(1+0.14*Math.sin(t*8.3+sd*2+o*5));tear(cx,w,h,'#ff4d1a');tear(cx,w*0.72,h*0.72,'#ff9a1a');tear(cx,w*0.42,h*0.45,'#ffe066')}}

/* ---------- play shell ---------- */
let G=null,raf=0,last=0,M=null;
const BTN={siren:'<svg viewBox="0 0 64 64"><rect x="10" y="44" width="44" height="10" rx="3" fill="#24304d"/><path d="M16 44V30a16 16 0 0 1 32 0v14z" fill="#e63b2e"/><path d="M22 32a10 10 0 0 1 10-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 20l6 4M58 20l-6 4M32 4v7" stroke="#ffc83d" stroke-width="4" stroke-linecap="round"/></svg>',
 jump:'<svg viewBox="0 0 64 64"><path d="M32 6l24 26H40v24H24V32H8z" fill="#3cc47c"/></svg>',
 up:'<svg viewBox="0 0 64 64"><path d="M32 6l24 26H40v24H24V32H8z" fill="#3cc47c"/></svg>',
 down:'<svg viewBox="0 0 64 64"><path d="M32 58L8 32h16V8h16v24h16z" fill="#3aa7e8"/></svg>'};
function open(){play.hidden=false;pP.hidden=true;pC.innerHTML='';pI.innerHTML='';pT.innerHTML='';document.body.classList.add('playing');cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}
function close(){F.hush();F.siren(false);F.water(false);G=null;M=null;cancelAnimationFrame(raf);play.hidden=true;pP.hidden=true;pP.className='ppage';F.show('home')}
$('#pX').addEventListener('click',()=>{SFX.tap();close()});
function loop(now){raf=requestAnimationFrame(loop);let dt=Math.min(0.05,(now-last)/1000);last=now;if(!fit())return;
 if(F.isModal()||(window.KB&&KB.isOpen())||document.hidden)dt=0;
 const g=G;if(g&&g.draw){if(dt&&g.update)g.update(dt);if(G===g)g.draw()}else c.clearRect(0,0,W,H)}
function page(html,cls=''){G=null;pC.innerHTML='';pI.innerHTML='';pP.className='ppage '+cls;pP.innerHTML=html;pP.hidden=false}
function canvasMode(title,ctl){pP.hidden=true;pP.className='ppage';pT.innerHTML=title;pC.innerHTML=ctl||'';pI.innerHTML=''}
/* hold-style buttons: pointer events, so taps are instant on the iPad */
pC.addEventListener('pointerdown',e=>{const b=e.target.closest('.pb');if(!b||!G)return;e.preventDefault();F.ac();b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}if(G.press)G.press(b.dataset.a,true)});
const rel=e=>{const b=e.target.closest&&e.target.closest('.pb');if(!b)return;b.classList.remove('on');if(G&&G.press)G.press(b.dataset.a,false)};
['pointerup','pointercancel','lostpointercapture'].forEach(t=>pC.addEventListener(t,rel));
document.addEventListener('keydown',e=>{if(play.hidden||!G||!G.press||e.repeat)return;const a={' ':'jump',ArrowUp:G.kind==='ladder'?'up':'jump',ArrowDown:'down',s:'siren',Enter:'siren'}[e.key];if(a){e.preventDefault();G.press(a,true)}});
document.addEventListener('keyup',e=>{if(play.hidden||!G||!G.press)return;const a={ArrowUp:'up',ArrowDown:'down'}[e.key];if(a)G.press(a,false)});
const hint=(a,on)=>{const b=pC.querySelector(`[data-a="${a}"]`);if(b)b.classList.toggle('hint',on)};

/* ---------- missions ---------- */
const MIS={
 house:{art:'housefire',zh:'紧急情况！玫瑰街的房子着火了！',en:'Emergency! A house on Rose Street is on fire!',steps:['alarm','gear','drive','hose','done'],sc:'house',
  ty:['火灭了！一家人都安全了。谢谢你，消防员{n}！','The fire is out and the family is safe. Thank you, Firefighter {n}!']},
 kitten:{art:'kittentree',zh:'紧急情况！一只小猫爬到大树上，下不来了！',en:'Emergency! A kitten is stuck up a big tree!',steps:['alarm','gear','drive','ladder','done'],sc:'tree',
  ty:['小猫安全了！喵喵，谢谢你！','The kitten is safe! Meow, thank you!']},
 car:{art:'carfire',zh:'紧急情况！路边的汽车冒烟着火了！',en:'Emergency! A car by the road is on fire!',steps:['alarm','gear','drive','hose','done'],sc:'car',
  ty:['汽车的火灭了！司机说：谢谢你！','The car fire is out! The driver says thank you!']},
 tall:{art:'towerfire',zh:'紧急情况！高楼着火了，楼上还有人！',en:'Emergency! A tall building is on fire and people are upstairs!',steps:['alarm','gear','drive','ladder','hose','done'],sc:'tower',
  ty:['大家都救下来了，火也灭了！你是大英雄！','Everyone is safe and the fire is out! You are a hero!']},
 kitchen:{art:'panfire',zh:'紧急情况！餐厅厨房里的油锅着火了！',en:'Emergency! A frying pan is on fire in a restaurant kitchen!',steps:['alarm','gear','drive','tool','hose','done'],sc:'kitchen',
  ty:['油锅的火灭了！厨师说：谢谢你！','The pan fire is out! The chef says thank you!']},
 forest:{art:'forestfire',zh:'紧急情况！森林里着火了！',en:'Emergency! There is a fire in the forest!',steps:['alarm','gear','drive','hose','done'],sc:'forest',
  ty:['森林的火灭了！小动物们都安全了！','The forest fire is out! All the animals are safe!']}};
const ORDER=['house','kitten','car','tall','kitchen','forest'];
function mission(id){F.ac();if(!id){id=ORDER[(S.mi||0)%ORDER.length];S.mi=(S.mi||0)+1;F.save()}M={id,m:MIS[id],i:0};open();runStep()}
function free(kind){F.ac();const sc={hose:F.pick(['house','car','forest','tower']),ladder:F.pick(['tree','tower']),drive:'house',gear:''}[kind];M={free:kind,sc,i:0,m:{steps:[kind,'reward'],sc,art:{house:'housefire',car:'carfire',forest:'forestfire',tower:'towerfire',tree:'kittentree'}[sc]||'firetruck'}};open();runStep()}
function nextStep(){if(!M)return;M.i++;runStep()}
function runStep(){const st=M.m.steps[M.i];({alarm,gear,drive,hose,ladder,tool,done:missionDone,reward})[st]()}

function alarm(){const m=M.m;page(`<div class="bigart">${ART[m.art]}</div><h2>${tx('叮铃铃！出警啦！','Ring ring! Emergency!')}</h2><p>${tx(m.zh,m.en)}</p>${F.goalRow(F.bget(M.id),S.bst[M.id]||[0,0,0])}<button class="gobig" id="goM">${tx('出发！','Let’s go!')}</button>`,'ring');pT.innerHTML='';
 SFX.bell();setTimeout(()=>{if(M&&M.m===m&&!pP.hidden)SFX.bell()},1200);say('叮铃铃！出警啦！','Ring ring! Emergency!');say(m.zh,m.en,true);
 $('#goM').onclick=()=>{SFX.horn();pP.className='ppage';nextStep()}}

/* gear up: tap each piece to put it on */
const BG=col=>`<circle cx="60" cy="60" r="58" fill="${col}"/>`;
const GEAR=[
 ['helmet',ART.helmet,'头盔，保护头！','Helmet, to protect my head!'],
 ['jacket',`<svg viewBox="0 0 120 120">${BG('#fff0d6')}<path d="M30 40q30-14 60 0l6 60H24z" fill="#d6ad55"/><path d="M30 42l-16 34 12 6 12-26zM90 42l16 34-12 6-12-26z" fill="#d6ad55"/><rect x="24" y="74" width="72" height="8" fill="#f4e04d"/><rect x="56" y="34" width="8" height="66" fill="#b68e38"/></svg>`,'消防服，不怕热！','Fire jacket, to keep the heat away!'],
 ['pants',`<svg viewBox="0 0 120 120">${BG('#e4ecff')}<path d="M34 20h52l-2 80H66l-6-50-6 50H36z" fill="#d6ad55"/><rect x="36" y="78" width="20" height="7" fill="#f4e04d"/><rect x="64" y="78" width="20" height="7" fill="#f4e04d"/><rect x="34" y="20" width="52" height="8" fill="#b68e38"/></svg>`,'消防裤，穿上！','Fire pants on!'],
 ['boots',`<svg viewBox="0 0 120 120">${BG('#e1f7ea')}<path d="M26 26h24v56H10q0-18 16-24zM70 26h24v32q16 6 16 24H70z" fill="#2a2a33"/><rect x="26" y="62" width="24" height="6" fill="#f4e04d"/><rect x="70" y="62" width="24" height="6" fill="#f4e04d"/></svg>`,'消防靴，走得稳！','Fire boots, nice and strong!'],
 ['gloves',`<svg viewBox="0 0 120 120">${BG('#fff0d6')}<rect x="20" y="34" width="34" height="54" rx="14" fill="#e6b800"/><circle cx="20" cy="58" r="9" fill="#e6b800"/><rect x="66" y="34" width="34" height="54" rx="14" fill="#e6b800"/><circle cx="100" cy="58" r="9" fill="#e6b800"/><rect x="20" y="80" width="34" height="10" fill="#b08a00"/><rect x="66" y="80" width="34" height="10" fill="#b08a00"/></svg>`,'手套，保护小手！','Gloves, to protect my hands!'],
 ['tank',ART.airtank,'空气瓶，在烟里也能呼吸！','Air tank, to breathe in the smoke!']];
function gear(){const on={};canvasMode(tx('穿上消防装备！','Put on your fire gear!'));
 const draw=()=>{pP.innerHTML=`<div class="gear"><div class="gcol">${GEAR.slice(0,3).map(gi).join('')}</div><div class="gff">${F.ff(on,Object.keys(on).length===6?'grin':'smile')}</div><div class="gcol">${GEAR.slice(3).map(gi).join('')}</div></div>`};
 const gi=([k,a])=>`<button class="gi ${on[k]?'on':''}" data-g="${k}" aria-label="${k}">${a}</button>`;
 page('');pT.innerHTML=tx('穿上消防装备！','Put on your fire gear!');draw();say('消防员要穿好装备。点一点，帮{n}穿上！','Firefighters wear special gear. Tap each one to put it on!');
 let tmo=setTimeout(function nag(){if(!M||pP.hidden||Object.keys(on).length===6)return;const b=pP.querySelector('.gi:not(.on)');if(b)b.classList.add('hint');tmo=setTimeout(nag,6000)},7000);
 pP.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=GEAR.find(x=>x[0]===b.dataset.g);on[g[0]]=1;SFX.ding();draw();say(g[2],g[3]);
  if(Object.keys(on).length===6){clearTimeout(tmo);pP.onclick=null;setTimeout(()=>{if(!M)return;SFX.win();F.confetti();say('装备穿好了！消防员{n}，出发！','All geared up! Firefighter {n}, let’s go!',true);setTimeout(()=>{if(M&&!pP.hidden){pP.innerHTML='';nextStep()}},2600)},700)}}}

/* drive: the truck drives itself; the siren clears cars, jump hops over cones */
function drive(){const m=M.m,dest={house:HOUSE,tree:TREE,car:CAR,tower:TOWER,kitchen:HOUSE,forest:FOREST}[m.sc]||HOUSE;
 canvasMode(tx('开车去现场！','Drive to the emergency!'),`<button class="pb" data-a="siren" aria-label="siren">${BTN.siren}</button><button class="pb" data-a="jump" aria-label="jump">${BTN.jump}</button>`);
 const D=32;const g={kind:'drive',t:0,d:0,hearts:3,jh:0,jv:0,obs:[],next:2.2,siren:0,shake:0,slow:0,arrived:0,teach:{car:S.tCar,cone:S.tCone}};G=g;
 const V=()=>W*0.33;
 say('开车去现场！警笛响起来，汽车会让开；看到路障，就跳过去！','Drive to the emergency! The siren makes cars move over. Jump over the cones!');
 const hud=()=>{pI.innerHTML=`<span class="hrt">${[0,1,2].map(i=>i<g.hearts?'♥':'<i>♥</i>').join('')}</span><div class="meter"><i style="width:${Math.min(100,g.d/(D*V())*100)}%"></i></div>`};hud();
 g.press=(a,dn)=>{if(!dn||g.arrived)return;if(a==='siren'){g.siren=2.6;F.siren(true);clearTimeout(g.sto);g.sto=setTimeout(()=>F.siren(false),2600);hint('siren',false);for(const o of g.obs)if(o.type==='car'&&!o.out&&o.x<W*1.2){o.out=0.01;if(!g.teach.car){g.teach.car=S.tCar=1;F.save();say('汽车让开了！谢谢！','The car moved over. Thank you!')}}}
  if(a==='jump'&&g.jh<=0.5){const tw=Math.min(W*0.3,H*0.6),x0=W*0.06,nx=g.obs.filter(o=>o.type==='cone'&&!o.hit&&o.x+o.w>x0).sort((p,q)=>p.x-q.x)[0];let T=1.15;
   if(nx&&!g.teach.cone&&nx.told){g.teach.cone=S.tCone=1;F.save()}g.airSp=g.slow>0?0.5:1;
   if(nx){const need=(nx.x+nx.w-x0)/(V()*g.airSp)+0.2;if(need<2&&nx.x<x0+tw*1.1+W*0.45)T=Math.max(0.9,need)}
   const gr=H*1.6;g.jv=gr*T/2;g.gr=gr;g.jh=0.01;F.tone(500,0.25,'triangle',0,0.1,900);hint('jump',false)}};
 g.update=dt=>{g.t+=dt;const tw=Math.min(W*0.3,H*0.6),x0=W*0.06,front=x0+tw*0.97;
  if(g.arrived){g.arrived+=dt;if(g.arrived>2.2&&!g.fin){g.fin=1;nextStep()}return}
  let sp=1;if(g.slow>0){g.slow-=dt;sp=0.5}if(g.jh>0)sp=g.airSp||1;
  const near=g.obs.find(o=>!o.out&&!o.hit&&o.x-front<W*0.42&&o.x>x0);
  if(near&&!g.teach[near.type]&&g.jh<=0){sp=0.18;if(!near.told){near.told=1;if(near.type==='car'){hint('siren',true);say('前面有车！按警笛！','A car ahead! Press the siren!')}else{hint('jump',true);say('前面有路障！跳过去！','A cone ahead! Jump!')}}}
  const v=V()*sp;g.d+=v*dt;
  if(g.siren>0)g.siren-=dt;if(g.shake>0)g.shake-=dt;
  if(g.jh>0){g.jh+=g.jv*dt;g.jv-=g.gr*dt;if(g.jh<=0){g.jh=0;F.tone(160,0.12,'sine',0,0.15)}}
  for(const o of g.obs){o.x-=(o.type==='car'?v-V()*0.32:v)*dt;if(o.out>0&&o.out<1)o.out=Math.min(1,o.out+dt*1.8)}
  g.obs=g.obs.filter(o=>o.x>-W*0.3);
  if(g.d<D*V()-W*1.2){g.next-=dt*sp;if(g.next<=0){g.next=2.1+Math.random()*1.4;const car=Math.random()<0.5;g.obs.push(car?{type:'car',x:W+20,w:tw*0.75,h:tw*0.375,col:Math.floor(Math.random()*5),out:0}:{type:'cone',x:W+20,w:tw*0.2,h:tw*0.2})}}
  for(const o of g.obs){if(o.hit||o.out)continue;const over=o.x<front-tw*0.05&&o.x+o.w>x0+tw*0.05;
   if(over&&(o.type==='car'||g.jh<o.h*0.5)){o.hit=1;g.bump=1;if(o.type==='car')o.out=0.01;g.hearts--;g.shake=0.45;g.slow=0.9;SFX.crash();hud();
    if(o.type==='cone'&&!g.teach.cone){g.teach.cone=S.tCone=1;F.save()}
    if(g.hearts<=0){g.arrived=0;G={draw:g.draw};F.siren(false);setTimeout(()=>F.gate(()=>{if(M)drive()},['消防车撞坏了！','The fire truck broke down!']),700);return}
    say('哎呀，撞到了！','Oops, a bump!')}
   if(o.type==='cone'&&!g.teach.cone&&o.x+o.w<x0){g.teach.cone=S.tCone=1;F.save();say('跳过去了！真棒！','You jumped over it! Great!')}}
  if(Math.floor(g.t*4)!==Math.floor((g.t-dt)*4))hud();
  if(g.d>=D*V()){g.d=D*V();g.arrived=0.01;M.clean=!g.bump;if(M.clean){F.bump('driver');F.toast('★ '+L('一下都没撞！','Not a single bump!'))}F.siren(false);SFX.horn();say('到了！快下车！','We’re here! Everybody out!');hud()}};
 g.draw=()=>{const tw=Math.min(W*0.3,H*0.6),x0=W*0.06,gy=H*0.8,d=g.d,t=g.t;c.save();if(g.shake>0)c.translate(Math.sin(t*70)*8*K,0);
  sky(t);for(let i=0;i<4;i++){const x=((i*420-d*0.06)%(W+500)+W+500)%(W+500)-200;cloud(x,H*(0.12+0.06*(i%2)),K*1.1)}
  for(let i=0;i<14;i++){const span=W*1.6,x=((i*span/14-d*0.25)%span+span)%span-120*K,bh=H*(0.16+0.1*((i*7)%5)/5);c.fillStyle=['#b9c7e6','#a8b8dc','#c7d2ec'][i%3];c.fillRect(x,gy-bh,100*K,bh);c.fillStyle='rgba(255,255,255,.55)';for(let r=0;r<bh/(30*K)-1;r++)c.fillRect(x+16*K,gy-bh+12*K+r*30*K,22*K,14*K),c.fillRect(x+60*K,gy-bh+12*K+r*30*K,22*K,14*K)}
  for(let i=0;i<8;i++){const span=W*1.3,x=((i*span/8-d*0.6)%span+span)%span-60*K;c.fillStyle='#8a5a34';c.fillRect(x+20*K,gy-60*K,12*K,60*K);c.fillStyle='#3cc47c';circ(x+26*K,gy-74*K,32*K);c.fill()}
  c.fillStyle='#c9ccd6';c.fillRect(0,gy-6*K,W,10*K);c.fillStyle='#6f7590';c.fillRect(0,gy+4*K,W,H);c.strokeStyle='#fff';c.lineWidth=6*K;c.setLineDash([50*K,40*K]);c.lineDashOffset=d;c.beginPath();c.moveTo(0,gy+(H-gy)*0.45);c.lineTo(W,gy+(H-gy)*0.45);c.stroke();c.setLineDash([]);
  const left=D*V()-d;if(left<W*1.3){const dh=Math.min(H*0.5,W*0.36),dw=dh*(dest.naturalWidth/dest.naturalHeight||1);const dx=x0+tw+W*0.08+left;img(dest,dx,gy-dh,dw,dh);if(m.sc!=='tree'&&m.sc!=='kitchen')flame(dx+dw*0.6,gy-dh*0.55,40*K,t,1)}
  for(const o of g.obs){if(o.type==='cone')img(CONE,o.x,gy-o.h*1.05,o.w,o.h*1.05);else{const k=1-(o.out||0)*0.28,y=gy-o.h-(o.out||0)*H*0.1;c.globalAlpha=1-(o.out||0)*0.35;img(CARC[o.col],o.x,y+o.h*(1-k),o.w*k,o.h*k);c.globalAlpha=1}}
  truck(x0,gy-g.jh,tw,g.siren>0||g.arrived>0,t);
  if(g.siren>0){c.strokeStyle=`rgba(255,80,60,${0.5*Math.abs(Math.sin(t*10))})`;c.lineWidth=6*K;for(let i=1;i<4;i++){c.beginPath();c.arc(x0+tw*0.75,gy-g.jh-tw*0.42,i*40*K+(t*120*K)%40,-0.8,0.2);c.stroke()}}
  c.restore()};}

/* hose: hold a finger where the water should go; tap the hydrant when the tank is empty */
const SC={
 house:{im:HOUSE,mw:0.48,mh:0.64,fires:[[0.27,0.58],[0.73,0.58],[0.5,0.3],[0.74,0.2]]},
 car:{im:CAR,mw:0.44,mh:0.4,fires:[[0.84,0.5],[0.7,0.58],[0.93,0.64]]},
 forest:{im:FOREST,mw:0.54,mh:0.6,fires:[[0.17,0.55],[0.5,0.3],[0.5,0.62],[0.83,0.58],[0.32,0.92]]},
 tower:{im:TOWER,mw:0.36,mh:0.76,fires:[[TWIN[2][0],TWIN[2][1]],[TWIN[7][0],TWIN[7][1]],[TWIN[9][0],TWIN[9][1]],[TWIN[14][0],TWIN[14][1]]]},
 kitchen:{im:STOVE,mw:0.5,mh:0.42,fires:[[0.6,0.2],[0.69,0.17],[0.78,0.2]],foam:1}};
function hose(){const key=M.m.sc==='tree'?'house':M.m.sc,s=SC[key],foam=!!s.foam;
 M.dry=M.full=0;canvasMode(foam?tx('用灭火器喷泡沫！','Spray the foam!'):tx('喷水灭火！','Spray the water!'));
 const g={kind:'hose',t:0,tank:100,on:false,tx:0,ty:0,drops:[],smoke:[],steam:[],fires:s.fires.map((p,i)=>({fx:p[0],fy:p[1],f:0.85+Math.random()*0.25,re:0,sd:i*1.7})),idle:0,fill:0,said:{},won:0};G=g;
 const start=g.fires.reduce((a,b)=>a+b.f,0);
 say(foam?'按住屏幕，用灭火器喷泡沫，把火盖住！':'用手指按住屏幕，往火上喷水！',foam?'Hold your finger on the screen to spray foam on the fire!':'Hold your finger on the screen to spray water on the fire!');
 const hud=()=>{pI.innerHTML=foam?'':`<span>💧</span><div class="meter ${g.tank<25?'low':''}"><i style="width:${g.tank}%"></i></div>`};hud();
 const lay=()=>{const gy=H*0.84,fs=H*0.3/170,fx=W*0.2,box=(()=>{let h=H*s.mh,w=h*(s.im.naturalWidth/s.im.naturalHeight||1.2);if(w>W*s.mw){w=W*s.mw;h=w/(s.im.naturalWidth/s.im.naturalHeight||1.2)}if(gy-h<86)h=gy-86,w=h*(s.im.naturalWidth/s.im.naturalHeight||1.2);return{x:W*0.97-w,y:gy-h,w,h}})();
  return{gy,fs,fx,box,nx:fx+34*fs+28*fs,ny:gy-48*fs-8*fs,hx:W*0.36,hy:gy,hh:H*0.13}};
 const pos=f=>{const b=lay().box;return[b.x+f.fx*b.w,b.y+f.fy*b.h]};
 g.pdown=(x,y)=>{const l=lay();if(!foam&&Math.hypot(x-l.hx,y-(l.hy-l.hh/2))<l.hh*0.75){if(g.tank<100&&!g.fill){if(g.tank>0&&!M.dry&&!M.full){M.full=1;if(!M.free)F.toast('★ '+L('加水成功！','Filled up in time!'))}g.fill=1.4;F.water(false);g.on=false;SFX.tap();say('加水啦！','Filling up!')}return}
  g.on=true;g.tx=x;g.ty=y;g.idle=0};
 g.pmove=(x,y)=>{if(g.on){g.tx=x;g.ty=y}};g.pup=()=>{g.on=false;F.water(false)};
 g.update=dt=>{g.t+=dt;const l=lay(),R=95*K;
  if(g.won){g.won+=dt;if(g.won>2.4&&!g.fin){g.fin=1;nextStep()}}
  if(g.fill>0){g.fill-=dt;g.tank=Math.min(100,g.tank+dt*75);if(g.fill<=0){g.fill=0;g.tank=100;SFX.ding();say('水加满了！','Full of water!')}hud()}
  const spraying=g.on&&!g.won&&(foam||g.tank>0)&&!g.fill;
  if(spraying){F.water(true,foam);if(!foam){g.tank=Math.max(0,g.tank-dt*6);if(Math.floor(g.tank)%4===0)hud();if(g.tank<=0){M.dry=1;F.water(false);hud();say('没水了！点一下消防栓，加满水！','Out of water! Tap the hydrant to fill up!')}}
   for(let i=0;i<4;i++){const T=0.42,gr=H*2,jx=(Math.random()-0.5)*20*K,jy=(Math.random()-0.5)*20*K;g.drops.push({x:l.nx,y:l.ny,vx:(g.tx+jx-l.nx)/T,vy:(g.ty+jy-l.ny)/T-0.5*gr*T,gr,life:T})}
   for(const f of g.fires){if(f.f<=0)continue;const[px,py]=pos(f);if(Math.hypot(g.tx-px,g.ty-(py-f.f*30*K))<R+f.f*30*K){f.f-=dt*(foam?0.75:0.6);if(Math.random()<0.3)g.steam.push({x:px+(Math.random()-0.5)*40*K,y:py-30*K,r:12*K,life:1});if(f.f<=0){f.f=0;f.re=0;F.bump('fires');SFX.hiss()}}}}
  else if(!g.on||g.won)F.water(false);
  if(!g.on&&!g.won)g.idle+=dt;
  for(const f of g.fires){if(f.f>0){f.f=Math.min(1.25,f.f+dt*0.035);if(Math.random()<dt*4*f.f){const[px,py]=pos(f);g.smoke.push({x:px+(Math.random()-0.5)*20*K,y:py-f.f*60*K,r:(10+Math.random()*10)*K,vy:-(30+Math.random()*30)*K,life:2.2})}}
   else if(!g.won&&key!=='kitchen'){const nb=g.fires.some(o=>o!==f&&o.f>0.95);if(nb){f.re+=dt;if(f.re>9){f.f=0.3;f.re=0;say('又着了！快喷！','It started again! Spray it!')}}else f.re=0}}
  const left=g.fires.reduce((a,b)=>a+b.f,0);
  if(!g.won&&left<=0){g.won=0.01;F.water(false);g.on=false;SFX.win();F.confetti();say('火灭了！','The fire is out!')}
  if(!g.won&&left<start*0.5&&!g.said.half){g.said.half=1;say('火变小了，继续喷！','The fire is getting smaller. Keep going!')}
  if(!g.won&&g.t>80&&left>start*0.9&&!g.failed){g.failed=1;F.water(false);g.on=false;G={draw:g.draw};setTimeout(()=>F.gate(()=>{if(M)hose()},['火太大了，需要支援！','The fire is too big. We need help!']),500);return}
  g.drops=g.drops.filter(d=>(d.life-=dt)>0);for(const d of g.drops){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=d.gr*dt}
  g.smoke=g.smoke.filter(p=>(p.life-=dt)>0);for(const p of g.smoke){p.y+=p.vy*dt;p.r+=dt*12*K;p.x+=Math.sin(g.t+p.y*0.01)*10*K*dt}
  g.steam=g.steam.filter(p=>(p.life-=dt)>0);for(const p of g.steam){p.y-=50*K*dt;p.r+=30*K*dt}};
 g.draw=()=>{const l=lay(),t=g.t,b=l.box;
  if(key==='kitchen'){c.fillStyle='#fff3dc';c.fillRect(0,0,W,H);c.strokeStyle='#f1dcb8';c.lineWidth=2;for(let y=0;y<l.gy;y+=48*K)for(let x=(y/48/K%2)*24*K;x<W;x+=48*K)c.strokeRect(x,y,48*K,48*K);c.fillStyle='#c9a77a';c.fillRect(0,l.gy,W,H)}
  else{sky(t);cloud(W*0.1,H*0.16,K);cloud(W*0.45,H*0.1,K*0.8);ground(l.gy);if(!foam)truck(-Math.min(W*0.3,H*0.6)*0.45,l.gy,Math.min(W*0.3,H*0.6),true,t)}
  img(s.im,b.x,b.y,b.w,b.h);
  if(!foam){const hw=l.hh*0.66;c.save();if(g.tank<(M&&!M.free&&!M.full?75:1)&&!g.fill&&!g.won){c.shadowColor='#ffc83d';c.shadowBlur=30*Math.abs(Math.sin(t*5))}img(HYD,l.hx-hw/2,l.hy-l.hh,hw,l.hh);c.restore();
   if(g.fill>0){c.fillStyle='rgba(58,167,232,.8)';for(let i=0;i<5;i++)circ(l.hx+(Math.random()-0.5)*20*K,l.hy-l.hh*0.6-Math.random()*20*K,5*K),c.fill()}
   if((g.tank<=0||g.tank<75&&M&&!M.free&&!M.full&&!M.dry&&!g.won)&&!g.fill){c.fillStyle='#24304d';c.font=`800 ${40*K}px sans-serif`;c.textAlign='center';c.fillText('👆',l.hx,l.hy-l.hh-14*K-10*K*Math.abs(Math.sin(t*5)))}}
  for(const f of g.fires){const[px,py]=pos(f);flame(px,py,f.f*42*K,t,f.sd)}
  for(const p of g.smoke){c.fillStyle=`rgba(90,90,100,${0.35*p.life/2.2})`;circ(p.x,p.y,p.r);c.fill()}
  for(const p of g.steam){c.fillStyle=`rgba(255,255,255,${0.7*p.life})`;circ(p.x,p.y,p.r);c.fill()}
  if(!foam){c.strokeStyle='#e63b2e';c.lineWidth=9*K;c.beginPath();c.moveTo(Math.min(W*0.3,H*0.6)*0.25,l.gy-30*K);c.quadraticCurveTo(l.fx-40*K,l.gy+10*K,l.fx-6*K,l.gy-50*l.fs);c.stroke()}
  felix(l.fx,l.gy,l.fs);
  const ang=g.on?Math.atan2(g.ty-l.ny,g.tx-l.nx):-0.35;c.save();c.translate(l.nx-26*l.fs,l.ny+6*l.fs);c.rotate(ang);if(foam){c.fillStyle='#e63b2e';rr(-20*l.fs,-4*l.fs,24*l.fs,40*l.fs,8*l.fs);c.fill()}c.fillStyle='#5a6585';rr(0,-5*l.fs,38*l.fs,10*l.fs,4*l.fs);c.fill();c.restore();
  const sp=g.on&&!g.won&&(foam||g.tank>0)&&!g.fill;
  if(sp){c.strokeStyle=foam?'rgba(255,255,255,.85)':'rgba(80,170,255,.7)';c.lineWidth=(foam?18:13)*K;c.lineCap='round';c.beginPath();c.moveTo(l.nx,l.ny);c.quadraticCurveTo((l.nx+g.tx)/2,Math.min(l.ny,g.ty)-H*0.12,g.tx,g.ty);c.stroke();c.lineCap='butt'}
  for(const d of g.drops){c.fillStyle=foam?'rgba(255,255,255,.95)':'rgba(70,160,255,.85)';circ(d.x,d.y,(foam?8:5)*K);c.fill()}
  if(g.idle>4&&!g.won&&g.t<40){const f=g.fires.find(o=>o.f>0);if(f){const[px,py]=pos(f);c.font=`800 ${58*K}px sans-serif`;c.textAlign='center';c.fillText('👆',px,py+50*K+12*K*Math.abs(Math.sin(t*5)))}}
  if(g.won&&key==='house'){for(let i=0;i<3;i++){const ph=H*0.15;img(PPL[i],W*0.36+i*ph*0.55,l.gy-ph+Math.abs(Math.sin(t*6+i))*-10*K,ph*0.6,ph)}}};}
cv.addEventListener('pointerdown',e=>{if(!G||!G.pdown)return;e.preventDefault();F.ac();try{cv.setPointerCapture(e.pointerId)}catch(_){}const r=cv.getBoundingClientRect();G.pdown(e.clientX-r.left,e.clientY-r.top)});
cv.addEventListener('pointermove',e=>{if(!G||!G.pmove)return;const r=cv.getBoundingClientRect();G.pmove(e.clientX-r.left,e.clientY-r.top)});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{if(G&&G.pup)G.pup()}));

/* ladder: hold up / down to bring the basket next to whoever needs help */
function ladder(){const tree=M.m.sc==='tree';
 canvasMode(tx('升云梯，去救援！','Raise the ladder to the rescue!'),`<span></span><div class="col"><button class="pb" data-a="up" aria-label="up">${BTN.up}</button><button class="pb" data-a="down" aria-label="down">${BTN.down}</button></div>`);
 const tg=tree?[{im:KIT,fx:0.12,fy:0.4,cat:1}]:F.shuffle([1,2,3].map(r=>({im:PPL[r],fx:TWIN[r*3][0],fy:TWIN[r*3][1]}))).slice(0,2).sort((a,b)=>b.fy-a.fy);
 const g={kind:'ladder',t:0,L:0,hold:0,ti:0,ph:'go',tg,saved:[],tip:0,said:{}};G=g;
 say('按住绿色的按钮，把云梯升高！',`Hold the green button to raise the ladder!`);if(tree)SFX.meow();hint('up',true);
 const lay=()=>{const gy=H*0.84,tw=Math.min(W*0.34,H*0.62),tx0=W*0.06,px=tx0+tw*0.32,py=gy-tw*0.43;const im=tree?TREE:TOWER;let h=H*(tree?0.76:0.8),w=h*(im.naturalWidth/im.naturalHeight||0.6);if(gy-h<80)h=gy-80,w=h*(im.naturalWidth/im.naturalHeight||0.6);const bx=W*0.97-w;return{gy,tw,tx0,px,py,im,box:{x:bx,y:gy-h,w,h},Lmin:tw*0.35}};
 const tpos=o=>{const b=lay().box;return[b.x+o.fx*b.w,b.y+o.fy*b.h]};
 const aim=()=>{const l=lay(),o=g.tg[Math.min(g.ti,g.tg.length-1)],[x,y]=tpos(o),ty=y+(tree?50:60)*K;return{a:Math.atan2(ty-l.py,x-80*K-l.px),Lt:Math.hypot(x-80*K-l.px,ty-l.py)}};
 /* tap the kitten to comfort it, wherever it is */
 const catAt=()=>{const l=lay();if(g.saved.length){const s=60*K;return[l.tx0+l.tw+30*K+s/2,l.gy-s/2]}if(g.ph==='go'){const[x,y]=tpos(g.tg[0]);return[x,y-20*K]}const{a}=aim();return[l.px+Math.cos(a)*g.L+44*K,l.py+Math.sin(a)*g.L-20*K]};
 if(tree){M.pat=0;g.pdown=(x,y)=>{const[cx,cy]=catAt();if(Math.hypot(x-cx,y-cy)>Math.max(70,95*K))return;g.love=1.6;SFX.meow();if(!M.pat){M.pat=1;say('别怕，小猫！我来救你！','Don’t be scared, kitten! I’m here to help!')}}}
 g.press=(a,dn)=>{if(a==='up'||a==='down'){g.hold=dn?(a==='up'?1:-1):0;if(dn)hint('up',false)}};
 g.update=dt=>{g.t+=dt;if(g.love>0)g.love-=dt;const l=lay(),{Lt}=aim();if(!g.L)g.L=l.Lmin;
  if(g.ph==='go'){g.L=Math.max(l.Lmin,Math.min(Lt*1.35,g.L+g.hold*H*0.32*dt));if(g.hold&&Math.random()<dt*8)F.tone(180+g.L/H*200,0.05,'square',0,0.03);
   if(Math.abs(g.L-Lt)<H*0.05){g.ph='grab';g.tip=0;g.hold=0;SFX.ding();say('抓住了！','Got you!');if(g.tg[g.ti].cat)SFX.meow()}
   else if(g.L>Lt+H*0.1&&!g.said.hi){g.said.hi=1;hint('down',true);say('太高了，往下一点！','Too high! Go down a little.')}
   if(g.L<Lt)hint('down',false)}
  else if(g.ph==='grab'){g.tip+=dt;if(g.tip>1.1){g.ph='back';g.tip=0}}
  else if(g.ph==='back'){g.L=Math.max(l.Lmin,g.L-H*0.45*dt);if(g.L<=l.Lmin){g.saved.push(g.tg[g.ti]);F.bump('rescue');g.ti++;g.said.hi=0;hint('down',false);
   if(g.tg[g.saved.length-1].cat){SFX.meow();say('小猫说：喵喵，谢谢你！','The kitten says: Meow, thank you!')}else say('谢谢你！','Thank you!');
   if(g.ti>=g.tg.length){g.ph='done';g.tip=0;SFX.win();F.confetti();say('全部救下来了！','Everyone is safe!',true)}else{g.ph='go';say('还有人！继续救！','Someone else needs help!',true)}}}
  else if(g.ph==='done'){g.tip+=dt;if(g.tip>2.6&&!g.fin){g.fin=1;nextStep()}}};
 g.draw=()=>{const l=lay(),t=g.t,{a,Lt}=aim();sky(t);cloud(W*0.3,H*0.14,K);ground(l.gy);
  img(l.im,l.box.x,l.box.y,l.box.w,l.box.h);
  if(!tree)flame(l.box.x+TWIN[10][0]*l.box.w,l.box.y+TWIN[10][1]*l.box.h+18*K,26*K,t,2);
  g.tg.forEach((o,i)=>{if(g.saved.includes(o)||(i===g.ti&&(g.ph==='grab'||g.ph==='back')))return;const[x,y]=tpos(o),s=o.cat?70*K:H*0.12;img(o.im,x-s*(o.cat?0.5:0.3),y-s*(o.cat?0.8:0.62)+Math.sin(t*5+i)*3*K,o.cat?s:s*0.6,s);
   if(i===g.ti&&g.ph==='go'){c.strokeStyle=Math.abs(g.L-Lt)<H*0.12?'#3cc47c':'rgba(255,200,61,.95)';c.lineWidth=6*K;c.setLineDash([14*K,10*K]);c.lineDashOffset=-t*40;circ(x,y-s*0.25,s*0.75);c.stroke();c.setLineDash([])}});
  truck(l.tx0,l.gy,l.tw,true,t);
  const ex=l.px+Math.cos(a)*g.L,ey=l.py+Math.sin(a)*g.L,nx=-Math.sin(a),ny=Math.cos(a),hw=11*K;
  c.strokeStyle='#c9ccd6';c.lineWidth=7*K;c.lineCap='round';for(const sgn of[-1,1]){c.beginPath();c.moveTo(l.px+nx*hw*sgn,l.py+ny*hw*sgn);c.lineTo(ex+nx*hw*sgn,ey+ny*hw*sgn);c.stroke()}
  c.lineWidth=4*K;for(let d=24*K;d<g.L;d+=24*K){const x=l.px+Math.cos(a)*d,y=l.py+Math.sin(a)*d;c.beginPath();c.moveTo(x+nx*hw,y+ny*hw);c.lineTo(x-nx*hw,y-ny*hw);c.stroke()}c.lineCap='butt';
  c.fillStyle='#5a6585';circ(l.px,l.py,16*K);c.fill();
  const fs=K*0.72;felix(ex-10*K,ey+44*K,fs);
  if(g.ph==='grab'||g.ph==='back'){const o=g.tg[g.ti];if(o){const s=o.cat?60*K:H*0.11;img(o.im,ex+14*K,ey-s*0.8,o.cat?s:s*0.6,s)}}
  c.fillStyle='#e63b2e';rr(ex-56*K,ey-14*K,112*K,50*K,9*K);c.fill();c.fillStyle='#ffc83d';c.fillRect(ex-56*K,ey,112*K,8*K);
  g.saved.forEach((o,i)=>{const s=o.cat?60*K:H*0.13,x=l.tx0+l.tw+30*K+i*70*K;img(o.im,x,l.gy-s-Math.abs(Math.sin(t*6+i))*12*K,o.cat?s:s*0.6,s)});
  if(tree){const[cx,cy]=catAt();c.textAlign='center';if(g.love>0){c.fillStyle='#ff5a7a';for(let i=0;i<3;i++){const q=(1.6-g.love)/1.6;c.globalAlpha=Math.max(0,1-q);c.font=`800 ${(34+i*8)*K}px sans-serif`;c.fillText('♥',cx+(i-1)*34*K,cy-(40+q*70+i%2*14)*K)}c.globalAlpha=1}
   else if(!M||!M.pat){c.fillStyle='#24304d';c.font=`800 ${44*K}px sans-serif`;c.fillText('👆',cx,cy+78*K+8*K*Math.abs(Math.sin(t*5)))}}};}

/* kitchen: water on a pan fire is dangerous, so pick the extinguisher */
const BUCKET=`<svg viewBox="0 0 120 120">${BG('#e4ecff')}<path d="M30 44h60l-8 56H38z" fill="#9aa1b5"/><ellipse cx="60" cy="44" rx="30" ry="9" fill="#3aa7e8"/><path d="M32 44q28-40 56 0" stroke="#5a6585" stroke-width="4" fill="none"/><path d="M84 30l14 6" stroke="#e63b2e" stroke-width="7" stroke-linecap="round"/><path d="M80 22l22 22M102 22L80 44" stroke="#e63b2e" stroke-width="6" stroke-linecap="round"/></svg>`;
function tool(){M.wrong=0;const opts=F.shuffle(['ext','bucket']);page(`<div class="bigart">${ART.panfire}</div><p>${tx('油锅着火了，不能用水浇！消防员用什么？','Never put water on a pan fire! What does a firefighter use?')}</p><div class="chs">${opts.map(o=>`<button data-o="${o}" aria-label="${o}">${o==='ext'?ART.extinguisher:BUCKET}</button>`).join('')}</div>`);
 pT.innerHTML=tx('选一选','Choose');say('油锅着火了，不能用水浇！消防员用什么？','Never put water on a pan fire! What does a firefighter use?');
 opts.forEach((o,i)=>{F.cue(()=>pP.querySelectorAll('.chs button').forEach((b,j)=>b.classList.toggle('hl',j===i)));o==='ext'?say('灭火器','Fire extinguisher',true):say('一桶水','A bucket of water',true)});F.cue(()=>pP.querySelectorAll('.chs button').forEach(b=>b.classList.remove('hl')));
 pP.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;F.hush();pP.querySelectorAll('.chs button').forEach(x=>x.classList.remove('hl'));
  if(b.dataset.o==='bucket'){M.wrong=1;SFX.no();b.classList.add('no');say('不对！水会让油锅的火变得更大！','No! Water makes a pan fire even bigger!')}
  else{b.classList.add('ok');pP.onclick=null;SFX.win();say('对了！用灭火器！','Yes! The fire extinguisher!');setTimeout(()=>{if(M){pP.innerHTML='';nextStep()}},2200)}}}

const GOT={done:()=>1,drive:()=>M.clean,water:()=>M.full,pat:()=>M.pat,ext:()=>!M.wrong};
function missionDone(){const m=M.m,id=M.id,b=F.bget(id),first=F.sticker(id),had=S.bd[id],r=F.missionStars(id,b.goals.map(g=>GOT[g]()?1:0));F.addStars(3);SFX.win();F.confetti();
 page(`<div class="bigart sm">${F.ff(true,'grin')}</div><h2>${tx('任务完成！','Mission complete!')}</h2><p>${tx(m.ty[0],m.ty[1])}</p>${F.goalRow(b,r.now,r.fresh)}<div class="gain">+3 ★${first?' · '+esc(L('新贴纸！','New sticker!')):''}</div><div class="row"><button class="gobig green" id="nxM">${tx('下一个任务','Next mission')}</button><button class="gobig white" id="hmM">${tx('回消防站','Back to station')}</button></div>`);pT.innerHTML='';
 r.fresh.forEach((x,i)=>{if(x)F.tone(660+i*220,0.25,'triangle',0.9+i*0.45,0.14)});
 say('任务完成！','Mission complete!');say(m.ty[0],m.ty[1],true);if(first)say('你得到了一张新贴纸！','You got a new sticker!',true);
 F.bcheck();if(S.bd[id]){if(!had)F.cue(()=>{if(M&&M.m===m&&!pP.hidden)F.celebrate()})}else{const miss=b.goals.find((g,i)=>!r.now[i]);if(miss)say(...F.GOAL[miss].next,true)}
 leave(()=>mission())}
/* the two buttons at the end; a badge that has not been celebrated yet comes first */
function leave(again){const go=fn=>()=>{SFX.tap();F.hush();F.celebrate(fn)};$('#nxM').onclick=go(again);$('#hmM').onclick=go(close)}
const SKILL={drive:'driver',hose:'fires',ladder:'rescue'};
function reward(){const k=M.free,first=F.sticker(k),b=SKILL[k]&&F.bget(SKILL[k]);F.addStars(1);SFX.win();F.confetti();
 page(`<div class="bigart sm">${F.ff(true,'grin')}</div><h2>${tx('太棒了！','Awesome!')}</h2>${b?`<div class="skill"><div class="${S.bd[b.id]?'':'mdoff'}">${F.medal(b)}</div><div>${F.pips(F.bpips(b))}<b>${F.bcount(b)} / ${b.need}</b></div></div>`:''}<div class="gain">+1 ★${first?' · '+esc(L('新贴纸！','New sticker!')):''}</div><div class="row"><button class="gobig green" id="nxM">${tx('再玩一次','Play again')}</button><button class="gobig white" id="hmM">${tx('回消防站','Back to station')}</button></div>`);pT.innerHTML='';
 say('太棒了！','Awesome!');if(first)say('你得到了一张新贴纸！','You got a new sticker!',true);const m=M;if(F.bcheck())F.cue(()=>{if(M===m&&!pP.hidden)F.celebrate()});
 leave(()=>free(k))}

window.GAMES={mission,free,close,_:()=>({G,M,W,H})};
})();
