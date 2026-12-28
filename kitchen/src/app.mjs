// The scroll walk on the home page. Build from the repository root:
//   npm i --no-save three@0.170.0 esbuild@0.28.2 && npx esbuild kitchen/src/app.mjs --bundle --minify --format=esm --outfile=kitchen/app.js
import {WebGLRenderer,Scene,PerspectiveCamera,PlaneGeometry,MeshBasicMaterial,Mesh,Group,SRGBColorSpace,RepeatWrapping,DoubleSide,Fog,Color,Texture,ImageLoader,Raycaster,Vector2,Vector3} from 'three';
const M={"chef": [4, 0.711], "boss": [3, 0.7208], "g1": [4, 0.7158], "g2": [4, 0.6879], "g3": [4, 1.0], "g4": [4, 0.7158], "g5": [4, 0.7158], "g6": [4, 0.7065], "goog": [4, 0.878], "c1": [2, 1.2151], "c2": [2, 1.1397], "c3": [2, 1.0699], "c4": [2, 1.1857], "c5": [2, 1.1195], "c6": [2, 1.1912], "plate": [1, 1.0], "shard": [1, 1.0], "pan": [1, 1.1574], "pot": [1, 1.1364], "knife": [1, 0.2593], "cleaver": [1, 0.5592], "fish": [1, 1.7677], "egg": [1, 1.1753], "glass": [1, 0.5738], "tick": [1, 0.6796], "flame": [4, 0.8791], "table": [1, 1.4901], "sg1": [1, 3.2143], "sg2": [1, 2.0909], "dwall": [1, 2.0], "dfloor": [1, 1.0], "dceil": [1, 1.0], "kwall": [1, 2.0], "kfloor": [1, 1.0], "kceil": [1, 1.0], "doorL": [1, 0.5], "doorR": [1, 0.5], "dend": [1, 2.0], "pass": [1, 4.0], "fwall": [1, 2.0], "fend": [1, 1.0], "fdoor": [1, 1.0], "vas": [4, 0.5217], "q1": [2, 0.524], "q2": [2, 0.524], "q3": [2, 0.524], "front": [1, 2.0], "fleaf": [1, 0.4], "pave": [1, 1.0], "city": [1, 2.0], "aboard": [1, 0.6533], "w1": [2, 0.5435], "w2": [2, 0.5435], "w3": [2, 0.5435], "k_ah": [2, 0.649], "k_gsc": [2, 0.649], "k_cl": [2, 0.649], "k_sem": [2, 0.649], "k_ga": [2, 0.649], "k_frog": [2, 0.9143], "links": [1, 2.9112], "board": [1, 2.0206], "mach": [1, 1.1373], "strip": [1, 0.3018], "n1": [1, 1.9713], "n2": [1, 1.9713], "n3": [1, 2.8851], "p_eco": [1, 0.5873], "p_saas": [1, 0.5873], "p_start": [1, 0.5873], "p_b2b": [1, 0.5873], "p_b2c": [1, 0.5873], "pad": [3, 0.5651], "k_gpt": [2, 0.649], "t_frog": [1, 2.4324], "t_ah": [1, 2.4324], "t_gsc": [1, 2.4324], "t_cl": [1, 2.4324], "t_sem": [1, 2.4324], "t_ga": [1, 2.4324], "t_gpt": [1, 2.4324], "p_ig": [1, 0.5873], "p_loc": [1, 0.5873], "p_glob": [1, 0.5873]};
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=t=>t*t*(3-2*t),rnd=(a,b)=>a+Math.random()*(b-a);
const f=$('#hire form');f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),g=k=>(d.get(k)||'').trim(),site=g('site'),body=[g('msg'),site&&'Business: '+site,g('name')].filter(Boolean).join('\n\n');location.href=f.action+'?subject='+encodeURIComponent(site?'Table for '+site:'Table for one')+'&body='+encodeURIComponent(body);$('#done').hidden=false});

// ---- the optional table name. It stays in this page and only changes the jokes
let NAME='';const names=$$('[data-name]');const setName=v=>{NAME=v.replace(/\s+/g,' ').trim().slice(0,26);names.forEach(i=>{if(i!==document.activeElement)i.value=NAME});$$('[data-n]').forEach(e=>e.textContent=NAME||e.dataset.n);$('#tip').textContent=NAME?`Hungry? Try ${NAME}.`:'Hungry? I know a place.'};
names.forEach(i=>i.addEventListener('input',()=>setName(i.value)));$('#tname').addEventListener('submit',e=>{e.preventDefault();e.target.querySelector('input').blur();e.target.classList.add('ok')});
// ---- the menu we write together
const DISH={ghost:['Grilled GEO','geo','GEO and AEO',"I ask the AI about you, many times, and note who it names instead. Then we work on why."],drop:['Slow-cooked audit','audit','GEO and SEO audit','We find what changed, what it cost you and what you can safely ignore.'],fresh:['Starter plate','strategy','Strategy','We pick the first pages worth having, and the places that should be talking about you.'],buy:['Page reduction','seo','SEO','Fewer pages, clearer answers, closer to what buyers really ask.'],plan:["Chef's choice",'strategy','Strategy',"Three jobs, in order, with somebody's name next to each one."],move:['Migration, off the bone','seo','SEO','Every old page gets a new home before anything is switched off.'],far:['Imported goods','local','International SEO','The right page, in the right language, for each country you sell to.'],hand:['Robot sous-chef','automation','SEO automation','The copying and checking runs by itself. You keep the decisions.']};
let auto='';const list=$('#dishes'),ops=$$('.ops button');const write=()=>{const on=ops.filter(b=>b.getAttribute('aria-pressed')=='true');list.querySelectorAll('li').forEach(l=>{if(!on.some(b=>b.dataset.d==l.dataset.d))l.remove()});on.forEach(b=>{if(list.querySelector(`[data-d=${b.dataset.d}]`))return;const l=document.createElement('li'),h=document.createElement('h3'),p=document.createElement('p'),a=document.createElement('a');l.dataset.d=b.dataset.d;h.textContent=DISH[b.dataset.d][0];a.href='#'+DISH[b.dataset.d][1];a.textContent=DISH[b.dataset.d][2];p.textContent=DISH[b.dataset.d][3];l.append(h,a,p);list.append(l)});$('#card').classList.toggle('has',!!on.length);const m=$('[name=msg]'),was=auto;auto=on.length?'What hurts: '+on.map(b=>b.textContent.trim()).join('. ')+'.':'';if(was&&m.value.includes(was))m.value=m.value.replace(was,()=>auto).trim();else if(!m.value.trim())m.value=auto};
ops.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');write()}));
// ---- kitchen noise, made on the spot, silent until asked for
let AC,bed,noisy=false;const burst=(d,f,v,q=1)=>{if(!noisy)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n)**3;const s=AC.createBufferSource(),k=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;k.type='bandpass';k.frequency.value=f;k.Q.value=q;g.gain.value=v;s.connect(k).connect(g).connect(AC.destination);s.start()};
$('#snd').addEventListener('click',e=>{noisy=!noisy;e.currentTarget.setAttribute('aria-pressed',noisy);e.currentTarget.textContent=noisy?'Noise on':'Noise off';if(noisy&&!AC){AC=new AudioContext();const n=AC.sampleRate*4,b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.96+(Math.random()*2-1)*.04;c[i]=l*(6+4*Math.sin(i/AC.sampleRate*Math.PI*5)*Math.sin(i/AC.sampleRate*Math.PI*3.5))+(Math.random()<.0009?.5:0)}const s=AC.createBufferSource(),k=AC.createBiquadFilter();s.buffer=b;s.loop=true;k.type='bandpass';k.frequency.value=700;k.Q.value=.4;bed=AC.createGain();bed.gain.value=0;s.connect(k).connect(bed).connect(AC.destination);s.start()}if(!noisy&&bed)bed.gain.value=0});

let R;try{R=new WebGLRenderer({canvas:$('#gl'),antialias:true,powerPreference:'high-performance'})}catch(e){document.documentElement.classList.add('flat')}
if(R)go();
function go(){
const S=new Scene(),C=new PerspectiveCamera(72,1,.05,60);S.fog=new Fog('#1a0408',5,26);S.background=new Color('#1a0408');
const tx={},il=new ImageLoader(),TIER=[/^(front|fleaf|pave|city|vas|q\d|aboard)$/,/^(table|g\d|goog|dwall|dfloor|dceil|plate|w\d|egg|shard)$/,/./],todo=[[],[],[]];
 // the street first, then the dining room, then everything behind the swing doors
 const load=i=>{if(i>2)return;let left=todo[i].length;if(!left)return load(i+1);const next=()=>{if(--left<=0)load(i+1)};todo[i].forEach(([t,n])=>il.load(`/kitchen/art/${n}.webp`,im=>{t.image=im;t.needsUpdate=true;next()},undefined,next))};
const tex=(n,rx=1,ry=1)=>{const k=n+rx+ry;if(tx[k])return tx[k];const t=new Texture();todo[TIER.findIndex(r=>r.test(n))].push([t,n]);t.colorSpace=SRGBColorSpace;t.anisotropy=8;if(rx!=1||ry!=1){t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(rx,ry)}return tx[k]=t};
let dirty=1;
const mats={},mat=n=>mats[n]??=new MeshBasicMaterial({map:tex(n),alphaTest:.5,side:DoubleSide});
const geos={},geo=(n,h)=>geos[n+(h=Math.round(h*50)/50)]??=Array.from({length:M[n][0]},(_,i)=>{const g=new PlaneGeometry(h*M[n][1],h),u=g.attributes.uv,k=M[n][0];for(let j=0;j<4;j++)u.setX(j,(u.getX(j)+i)/k);return g});
const spr=(n,h,x,y,z,flip)=>{const g=geo(n,h),m=new Mesh(g[0],mat(n));m.position.set(x,y,z);if(flip)m.scale.x=-1;m.userData={g,n,h,y,x,z,fl:flip?-1:1,ph:Math.random()*9};S.add(m);return m};
const wall=(n,w,h,x,y,z,ry=0,rx=0,a=1,b=1)=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:tex(n,a,b),side:DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');S.add(m);return m};
const Q=Math.PI/2,H=3.8;
// ---- rooms
const box=(z0,z1,w,wl,fl,ce,wr,fr,cr)=>{const L=z0-z1,m=(z0+z1)/2;wall(wl,L,H,-w,H/2,m,Q,0,wr);wall(wl,L,H,w,H/2,m,-Q,0,wr);wall(fl,w*2,L,0,0,m,0,-Q,fr[0],fr[1]);wall(ce,w*2,L,0,H,m,0,Q,cr[0],cr[1])};
box(8,-18,4.4,'dwall','dfloor','dceil',3.4,[1.6,4.8],[2,6]);
box(-18,-50,3.8,'kwall','kfloor','kceil',4.2,[1.5,6.4],[1.4,5.9]);
box(-50,-68,2.6,'fwall','fend','fend',2.4,[1,3.6],[1,3.6]);
box(-68,-87,4.4,'dwall','dfloor','dceil',2.5,[1.6,3.5],[2,4.4]);wall('dend',8.8,H,0,H/2,-86.9);
// ---- the street
{const fr=wall('front',16,8,0,4,8);fr.material.alphaTest=.5;fr.material.needsUpdate=true;wall('pave',44,26,0,-.01,21,0,-Q,11,6.5);wall('city',28,14,-22,7,7.8);wall('city',28,14,22,7,7.8)}
const vas=spr('vas',2.15,0,1.06,6.4),queue=[spr('q1',2.05,-3.1,1.02,10.2),spr('q3',1.95,-4.5,.98,10.6),spr('q2',2.05,-6,1.02,10.1)];spr('aboard',1.25,2.9,.62,9.6);
// door wall
const DW=1.35,DH=2.9;wall('dend',3.05,H,-DW-1.525,H/2,-18);wall('dend',3.05,H,DW+1.525,H/2,-18);wall('dend',DW*2,H-DH,0,(H+DH)/2,-18.0,0,0,1,.24);
const s1=spr('sg1',.52,0,3.28,-17.9);
const hinge=(n,x,w,h,z)=>{const g=new Group();g.position.set(x,h/2,z);const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:tex(n),side:DoubleSide}));m.position.x=x<0?w/2:-w/2;g.add(m);S.add(g);return g};
const el=hinge('fleaf',-1.17,1.17,2.95,7.96),er=hinge('fleaf',1.17,1.17,2.95,7.96);er.children[0].scale.x=-1;
const dl=hinge('doorL',-DW,DW,DH,-18),dr=hinge('doorR',DW,DW,DH,-18);let da=0,dv=0;
// fridge wall and door
wall('fwall',1.75,H,-1.77,H/2,-67.95,0,0,.32);wall('fwall',1.75,H,1.77,H/2,-67.95,0,0,.32);wall('fend',1.8,.9,0,3.35,-67.95);const bd=hinge('fleaf',.9,1.8,2.9,-67.94);
wall('pass',2.9,H,-2.35,H/2,-50,0,0,.3);wall('pass',2.9,H,2.35,H/2,-50,0,0,.3);wall('pass',1.8,.9,0,3.35,-50,0,0,.2);const fd=hinge('fdoor',-.9,1.8,2.9,-50);
// ---- dining room
const T=[],guests=[];const table=(x,z,k,h=1.8,lines)=>{const t=spr('table',1.25,x,.6,z);const g=spr(k,h,x+rnd(-.1,.1),.62+h/2,z-.5,x>0);g.userData.lines=lines;g.userData.hit=0;g.userData.tb=t;guests.push(g);T.push(t);return g};
const n_=(f,d)=>()=>NAME?f(NAME):d;
table(-2.3,.6,'g4',1.8,["There's no title!","Lovely site. What do you DO?","I can't read text in a picture!"]);
table(2.35,-1.4,'g1',1.85,[n_(n=>`Never heard of ${n}!`,'Never heard of them!'),"Where's the price?!","Forty pages. No price!"]);
table(-2.1,-3.8,'g3',1.75,["Who wrote this?!","I need a NAME!","Why are there three H1s?!"]);
table(2.2,-5.9,'g6',1.85,["It says 2019!","Is the chef still alive?","This page is a 404!"]);
table(-2.2,-7.9,'g2',1.85,["Everyone says they're number one!",n_(n=>`Is ${n} any good? Nobody says!`,'Any good? Nobody says!'),"Prove it!"]);
table(2.1,-9.9,'g5',1.85,["Nine seconds to load!","I'll just make it up then!","I sent them next door!"]);
const goog=table(-1.95,-12.4,'goog',1.8,["NEW RULES!","No, NEWER rules!","Core update! Sorry!"]);
table(2.4,-14,'g4',1.8,["Two pages, same keyword!","It was behind a pop-up!","I ate it. Won't say where."]);
[[-3.7,-1.5,'g6'],[3.75,1,'g2'],[-3.8,-6,'g1'],[3.8,-3.9,'g3'],[3.8,-8,'g4'],[-3.8,-10.4,'g5'],[3.8,-12,'g1']].forEach(a=>table(...a));
spr('table',1.25,-3.3,.6,-2.7);const dancer=spr('q3',1.5,-3.3,1.95,-2.8),bat=spr('q2',1.5,1.25,3.0,-6.6);bat.rotation.z=Math.PI;
// runners: [picture, z, speed, line]
const run=(n,z,v,s)=>{const w=n[0]=='w',m=spr(n,w?1.95:1.75,0,w?.97:.95,z,v<0);m.userData.v=v;m.userData.lines=[s];return m};
const runners=[run('w1',-2.9,1.3,"Coming! Coming!"),run('w3',-8.8,-1.5,"They changed the order AGAIN!"),run('w2',-11.2,1.2,"Table nine is crying!")];
// ---- kitchen
const chef=spr('boss',1.75,-1.35,1.72,-31.6);
wall('pass',4.4,1.1,-1.7,.55,-31);wall('pass',.9,1.1,.5,.55,-31.45,Q,0,.2);wall('pass',4.4,.9,-1.7,1.1,-31.45,0,-Q,.34);wall('pass',4.4,.24,-1.7,2.98,-31.1,0,0,.34);
[['n1',-2.4],['n2',-1.4],['n3',.02]].forEach(([n,x])=>spr(n,.24,x,2.98,-31.02));
const SL=[[-2.7,2.63],[-2.4,2.63],[-2.1,2.63],[-1.7,2.63],[-1.4,2.63],[-1.1,2.63],[-.28,2.6],[.02,2.6],[.32,2.6],[-.28,2.3],[.02,2.3],[.32,2.3]];const ticks=SL.map(([x,y],i)=>{const t=spr('tick',.4,x,y,-31.04+i*.002);t.userData.s=[x,y];t.userData.k=i*2.4;return t});
spr('mach',.62,-2.3,1.4,-31.1);const strip=spr('strip',1.5,-2.3,1,-30.93);
const callers=[['w1',-2.75,-5,-30.5],['w2',.25,4.2,-30.45],['w3',-3.6,-6,-30.2]].map(([n,x,f,z],i)=>{const m=spr(n,1.85,x,.92,z,x>-1);Object.assign(m.userData,{to:x,from:f,lines:[["Table six says it's slow!","Table six says it's REALLY slow!"],["Google wants everything redone!","By Friday!"],["The robots want sources!"]][i]});return m});
// ---- the crew: calm people with good tools
const gear=[],tags=$$('#tags>div'),TOOLS=[['frog',-36,1.8],['ah',-38.2,-2.1],['gsc',-40,2.15],['sem',-41.8,-2.1],['ga',-43.6,2.15],['cl',-45.4,-2.1],['gpt',-47.2,2.15]];
const crew=TOOLS.map(([n,z,x],i)=>{gear.push(wall('pass',1.75,.95,x,.475,z+.42,0,0,.3),wall('pass',1.75,.5,x,.95,z+.17,0,-Q,.3),spr('t_'+n,.64,x,3.36,z+.1));const m=i?spr('k_'+n,1.75,x,1.72,z):spr('k_frog',1.95,x,1.9,z);m.userData.tag=tags[i];return m});
// the frog sits on his counter and does what the name says
const frog=crew[0];Object.assign(frog.userData,{by:-.75,bx:-1.65,lines:['404 ON THE MENU PAGE!','NO TITLE ON THE HOME PAGE!','A REDIRECT TO A REDIRECT!']});
[['links',.42,-2.1,1,-37.72],['pot',.5,2.7,1.2,-39.7],['plate',.4,-2.65,1.14,-41.5],['board',.26,-1.7,1.07,-45.08],['plate',.36,2.7,1.13,-46.9]].forEach(a=>gear.push(spr(...a)));gear.forEach(m=>m.userData.x=m.position.x);
const boss2=spr('vas',2.1,-.95,1.04,-48.9);boss2.userData.lines=[n_(n=>`${n} first. They've waited 20 minutes.`,"Table one first. They've waited 20 minutes."),"Then table four. The rest can wait."];
// ---- in the fridge
const goods=['p_eco','p_saas','p_ig','p_b2b','p_b2c','p_start','p_loc','p_glob'].map((n,i)=>{const x=i%2?1.65:-1.65,m=spr(n,1.75,x,.87,-54-i*1.7);m.userData.tag=tags[TOOLS.length+i];return m});
// ---- the same dining room, after
const quiet=[];[[-3.3,-73.5,'g5'],[3.3,-73.8,'g3'],[-3.2,-77.4,'g2'],[-3.4,-81.5,'g6'],[3.6,-77.6,'g1'],[2.3,-80.6,'g6'],[3.8,-80.9,'g4'],[-1.4,-83.5,'g1']].forEach(([x,z,k])=>{spr('table',1.25,x,.6,z);const g=spr(k,1.8,x,1.52,z-.5,x>0);quiet.push(g)});
quiet[5].userData.lines=[n_(n=>`Hungry? Try ${n}.`,'Hungry? I know a place.')];quiet[6].userData.lines=['Ooh. Noted.'];
spr('table',1.35,-.2,.5,-79);const pad=spr('pad',2.15,.75,1.06,-79.6);
const s2=spr('sg2',.8,1.9,2.9,-27.4);
const fl=[];for(let i=0;i<13;i++){const z=-20-i*1.95,x=i%2?-3.2:3.2;if(z<-29.5&&z>-33&&x<0)continue;if(z<-44)continue;const p=spr(i%3?'pan':'pot',.9,x,1.75,z);p.rotation.y=x>0?-.7:.7;const u=spr('flame',.62,x*.97,1.32,z+.12);u.rotation.y=p.rotation.y;fl.push(u);p.userData.pan=1;fl.push(p);if(i%3==1&&z>-29){const b=spr('flame',1.7,x*1.02,2.75,z-.05);b.rotation.y=p.rotation.y;b.userData.big=1;fl.push(b)}}
const cooks=[['c1',-20.6,1.3,"I can't find the brief!"],['c4',-21.9,-1.5,"Who deleted the redirects?!"],['c5',-23.2,1.2,"It worked on staging!"],['c2',-24.6,-1.5,"The sitemap's on FIRE!"],['c3',-25.8,1.3,"I quit!"],['w2',-22.6,1.4,"ORDER! ORDER! ORDER!"]].map(a=>run(...a));
const kinds=['plate','knife','fish','egg','pan','cleaver','tick','glass','plate','pot','tick','shard'];
const fly=Array.from({length:23},(_,i)=>{const n=kinds[i%kinds.length],m=spr(n,{knife:.7,pan:.7,cleaver:.6,pot:.6,tick:.4,shard:.25}[n]||.45,0,1,0);const d=m.userData;d.z=i<6?rnd(-3,-16):rnd(-19.4,-26.6);d.sp=rnd(.4,.85)*(Math.random()<.5?-1:1);d.hi=rnd(1,2.6);d.off=Math.random();d.rs=rnd(-6,6);return m});
// ---- shouting, kept as real text over the canvas
const ys=$('#yells'),yell=(m,c='')=>{const b=document.createElement('b');b.className=c;ys.append(b);m.userData.b=b;m.userData.li=-1};
const say=m=>{const d=m.userData,i=calm?0:Math.floor(clock/1.9+d.ph)%d.lines.length,l=d.lines[i],s=typeof l=='function'?l():l;if(d.txt!==s){d.txt=s;d.b.textContent=s}};
guests.filter(g=>g.userData.lines).forEach(g=>yell(g));[...cooks,...runners,...callers,frog].forEach(c=>yell(c,'k'));yell(boss2);yell(quiet[5]);yell(quiet[6]);
const v3=new Vector3();let W=1,Hh=1;
const place=(m,near,far)=>{const d=m.userData,b=d.b,dz=C.position.z-m.position.z;let on=dz>near&&dz<far&&!d.mute;if(on){say(m);v3.set(m.position.x+(W<Hh?0:d.bx||0),m.position.y+d.h*.49+(W<Hh&&d.by?-1.75:d.by||0),m.position.z).project(C);const s=clamp(4.4/dz,.62,1.6);const wob=calm?0:Math.sin(clock*1.6+d.ph)*1.5;const w=b.offsetWidth*1;b.style.setProperty('--s',s.toFixed(2));const X=clamp((v3.x*.5+.5)*W-w/2,6,Math.max(6,W-w-6)),Y=(-v3.y*.5+.5)*Hh-b.offsetHeight*.9;on=v3.x>-1.15&&v3.x<1.15&&Y>-60;b.style.transform=`translate(${X}px,${Math.max(74,Y)}px) rotate(${wob}deg)`}b.classList.toggle('on',on)};
// ---- the ride
const K=[[0,17.6,-2.5,1.75],[.03,16.7,-2.1,1.75],[.08,15.4,.1,1.7],[.145,14.7,.1,1.68],[.182,8.6,0,1.55],[.21,5,0,1.5],[.25,1.4,.15,1.5],[.365,-11.4,-.1,1.5],[.395,-16.6,0,1.5],[.42,-20,0,1.55],[.47,-26,0,1.6],[.495,-27.9,.1,1.62],[.59,-28.6,.3,1.62],[.615,-31.8,1.5,1.65],[.632,-33,.5,1.7],[.655,-33.5,.1,1.7],[.745,-45.4,0,1.6],[.77,-49.6,0,1.55],[.785,-51,0,1.5],[.875,-64.6,0,1.5],[.9,-68.4,0,1.5],[.935,-74,-.6,1.5],[.965,-76,-1.1,1.45],[1,-76.4,-1.1,1.4]];
// a curve through the stops with no overshoot, so the walk speeds up and slows down instead of jerking
const TG=[1,2,3].map(c=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(K[i+1][c]-K[i][c])/(K[i+1][0]-K[i][0]);m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++){const h0=K[i][0]-K[i-1][0],h1=K[i+1][0]-K[i][0],a=2*h1+h0,b=h1+2*h0;m[i]=d[i-1]*d[i]<=0?0:(a+b)/(a/d[i-1]+b/d[i])}return m});
const at=p=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],t=clamp((p-K[i][0])/h),u=t*t,q=u*t;return [1,2,3].map((c,j)=>(2*q-3*u+1)*K[i][c]+(q-2*u+t)*h*TG[j][i]+(3*u-2*q)*K[i+1][c]+(q-u)*h*TG[j][i+1])};
// labels that belong to a thing in the room, kept as real text
const pin=(set,low,side)=>{const sw=W<Hh?(side?1.7:2.5):2,far=W<Hh?6.4:4.6;let now=null;for(const m of set){const dz=C.position.z-m.position.z;if(!now&&dz>sw&&dz<far)now=m}
 for(const m of set){const e=m.userData.tag,on=m===now;if(on){const w=e.offsetWidth,h=e.offsetHeight;if(W>=Hh&&(side||Hh<480)){const q=m.position.x<0?1:-1;v3.set(m.position.x+q*(side?.56:.95),side?.95:1.5,m.position.z).project(C);v3.x+=q*(w+24)/W}else v3.set(m.position.x,low,m.position.z+.4).project(C);e.style.transform=`translate(${clamp((v3.x*.5+.5)*W-w/2,12,W-w-12)}px,${clamp((-v3.y*.5+.5)*Hh-h*.3,90,Hh-h-(Hh<480?74:96))}px)`}e.classList.toggle('on',on)}};
const slim=()=>{const k=W<Hh?.62:1;[...crew,...goods,...gear].forEach(m=>m.position.x=m.userData.x*k)};
const ride=$('#ride'),panes=$$('.pane'),lis=$$('.menu li'),cue=$('#cue');
// scroll share -> place on the walk. The tools and the fridge get twice the scroll of the rest
const MAP=[[0,0],[.615*.8095,.615],[.915,.895],[1,1]],lerpM=(v,a,b)=>{let i=0;while(i<MAP.length-2&&v>MAP[i+1][a])i++;const p=MAP[i],q=MAP[i+1];return p[b]+(q[b]-p[b])*(v-p[a])/(q[a]-p[a])},toP=v=>lerpM(v,0,1),toS=p=>lerpM(p,1,0);
let P=0,tp=0,clock=0,last=0,mx=0,my=0,sx=0,sy=0,ch=0,kick=0;
const cols=[[-199,'#1a0408'],[-67.5,'#1a0408'],[-64.5,'#cfeaf4'],[-50,'#cfeaf4'],[-49,'#3a3f3f'],[-19,'#3a3f3f'],[-17,'#1a0408'],[7,'#1a0408'],[9.5,'#0d1322'],[99,'#0d1322']],cA=new Color(),cB=new Color();
const plates=[],bits=[];const ray=new Raycaster(),nd=new Vector2();
const size=()=>{const e=$('#stage');W=e.clientWidth;Hh=e.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,W<760?1.5:1.6));R.setSize(W,Hh,false);C.aspect=W/Hh;C.fov=W<Hh?84:70;if(W<Hh)C.setViewOffset(W,Hh,0,Hh*.13,W,Hh);else C.clearViewOffset();C.updateProjectionMatrix();slim();dirty=1};
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;mx=e.clientX/W*2-1;my=e.clientY/Hh*2-1});
const seat=b=>{const r=ride.getBoundingClientRect(),y=scrollY+r.top+(r.height-innerHeight)*toS(.985);scrollTo({top:y,behavior:b})},toTable=()=>{if(location.hash=='#order')seat('instant')};
$$('.totable').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();seat(calm?'instant':'smooth')}));addEventListener('hashchange',toTable);if(document.readyState=='complete')toTable();else addEventListener('load',toTable);
$('#gl').addEventListener('click',e=>{const r=$('#gl').getBoundingClientRect();nd.set((e.clientX-r.left)/W*2-1,-(e.clientY-r.top)/Hh*2+1);ray.setFromCamera(nd,C);const hit=ray.intersectObjects([...guests,...cooks,...runners,...callers,chef,...crew,...quiet],false).find(h=>h.distance>1);const wallD=5.5;const m=spr('plate',.5,0,0,0);m.position.copy(C.position).addScaledVector(ray.ray.direction,.6);plates.push({m,d:ray.ray.direction.clone(),t:0,D:hit?hit.distance-.1:wallD,who:hit&&hit.object})});
const W_=['CRASH!','SMASH!','OPA!','SORRY!','REFUND?','OOPS!'];let wn=0;
const smash=p=>{v3.copy(p.m.position).project(C);const b=document.createElement('b');b.className='x';b.textContent=W_[wn++%6];b.style.left=clamp((v3.x*.5+.5)*W-90,8,W-200)+'px';b.style.top=clamp((-v3.y*.5+.5)*Hh-30,80,Hh-80)+'px';ys.append(b);setTimeout(()=>b.remove(),560);kick=1;burst(.35,2600,.5,.8);if(p.who)p.who.userData.hit=1;for(let i=0;i<7;i++){const s=spr('shard',rnd(.12,.26),0,0,0);s.position.copy(p.m.position);bits.push({m:s,v:new Vector3(rnd(-2.4,2.4),rnd(.6,3.4),rnd(-.4,2)),r:rnd(-9,9),t:0})}S.remove(p.m)};
const goP=()=>{const r=ride.getBoundingClientRect();tp=toP(clamp(-r.top/(r.height-innerHeight)))};
let step=-1,jolt=1;
const BW=['CRASH!','404!','BANG!','OPA!','SMASH!','UPDATE!','OUCH!'];let bi=0;
const bang=()=>{kick=1;burst(.3,1900,.4,.7);const b=document.createElement('b');b.className='x';b.textContent=BW[bi++%7];b.style.left=rnd(W*.3,W*.86-90)+'px';b.style.top=rnd(Hh*.14,Hh*.42)+'px';ys.append(b);setTimeout(()=>b.remove(),560);const z=C.position.z-rnd(2.6,5),x=rnd(-2.4,2.4);for(let i=0;i<6;i++){const s=spr(i%3?'shard':'egg',rnd(.12,.24),x,rnd(1.2,2.4),z);bits.push({m:s,v:new Vector3(rnd(-2.6,2.6),rnd(1,3.6),rnd(-.4,1.6)),r:rnd(-9,9),t:0})}};
const tix=$('#tix'),skip=$('#skip');
function frame(now){
 const dt=Math.min(.05,(now-last)/1000||.016);last=now;goP();if(ride.getBoundingClientRect().bottom<0)return;
 clock+=calm?0:dt;const v=(tp-P);P+=v*(calm?1:1-Math.exp(-dt*5.2));if(Math.abs(v)<1e-5)P=tp;draw(dt,v)}
function draw(dt,v=0){
 let [z,x,y]=at(P);if(W<Hh){if(z>8)x=0;z+=3.3*clamp((z-13)/2)}if(W<Hh){if(z<-70)x=.2;x-=.75*clamp((-26-z)/2)*clamp((z+30.5)/1.5);x+=.35*clamp((-31-z)/2)*clamp((z+36)/2)};const t=clock,kit=clamp((-18-z)/1.5)*clamp((z+49.6)/1.2),din=clamp((4-z)/8)*(z>-18?1:0);
 ch=mix(ch,kit*1+din*.45,.08);kick*=Math.exp(-dt*7);sx=mix(sx,mx,.07);sy=mix(sy,my,.07);
 const mad=clamp((7-z)/3)*clamp((z+17.4)/1.2)*.75+clamp((-18.6-z)/1)*clamp((z+27.6)/2.2);if(bed)bed.gain.value=noisy?mad*.9:0;
 jolt-=dt;if(!calm&&mad>.4&&jolt<0){jolt=rnd(.9,2.1);bang()}
 const sh=calm?0:mad*.02+kick*.05*Math.max(mad,.35);
 C.position.set(x+sx*.22+Math.sin(t*13.1)*sh*.6,y+Math.cos(t*17.3)*sh*.6-sy*.08,z);
 const look=z<-26&&z>-30?-.17*clamp((-26-z)*2):0;
 C.rotation.set(-sy*.05-.2*ss(clamp((P-.955)/.045))+Math.sin(t*9.7)*sh*.35,-sx*.055,Math.sin(t*7.3)*sh*.7,'YXZ');
 let i=0;while(z>cols[i+1][0])i++;cA.set(cols[i][1]).lerp(cB.set(cols[i+1][1]),(z-cols[i][0])/(cols[i+1][0]-cols[i][0]));S.fog.color.copy(cA);S.background.copy(cA);
 const st=clamp((z-6)/4);S.fog.near=5+st*13;S.fog.far=(z<-48?18:26)+st*22;
 // two-frame cut-outs breathe slowly; anything that travels does it smoothly
 const e=Math.floor(t*7),slow=e>>1,tick=e!==step;step=e;
 for(const g of guests){const d=g.userData,dz=z-g.position.z,m=dz<13&&dz>-1&&z<7;if(d.hit>0)d.hit-=dt*.6;if(tick&&!d.fl2){g.geometry=d.g[(m?2:0)+((m?e:slow)+(d.ph|0))%2];g.position.y=d.y+(m&&!calm?(e%2)*.11+Math.random()*.06:0);g.rotation.z=calm?0:d.hit>0?rnd(-.35,.35):m?rnd(-.075,.075):0;d.tb.position.y=.6+(m&&!calm?Math.random()*.05:0);d.tb.rotation.z=m&&!calm?rnd(-.03,.03):0}if(d.b)place(g,1.9,6.8)}
 // the update flips its table
 {const f=calm?0:clamp((-7.4-z)/3.2),tb=goog.userData.tb;goog.userData.fl2=f>0;if(f>0){tb.position.set(-1.95+f*2.6,.6+Math.sin(f*Math.PI*.9)*2.3,-12.4+f*.8);tb.rotation.z=-f*5.2;if(tick){goog.geometry=goog.userData.g[2+e%2];goog.position.y=goog.userData.y+.35+(e%2)*.14;goog.rotation.z=rnd(-.12,.12)}}else tb.position.set(-1.95,tb.position.y,-12.4)}
 if(!calm&&tick){dancer.geometry=dancer.userData.g[e%2]}dancer.position.y=1.95+(calm?0:Math.abs(Math.sin(t*6))*.32);dancer.rotation.z=calm?0:Math.sin(t*6)*.12;bat.rotation.z=Math.PI+(calm?0:Math.sin(t*2.1)*.3);bat.position.x=1.25+(calm?0:Math.sin(t*2.1)*.2);
 if(tick)queue.forEach((o,i)=>o.geometry=o.userData.g[(slow+i>>1)%2]);queue.forEach((o,i)=>o.rotation.z=calm?0:Math.sin(t*1.1+i*2)*.02);
 // Vasil: the scroll walks him out, he talks, then he steps aside to let you in
 const w1=ss(clamp((P-.055)/.045)),w2=ss(clamp((P-.147)/.028)),walking=(P>.055&&P<.1)||(P>.147&&P<.175),steps=(w1*4.4+w2*1.4)*2.1;vas.visible=P>.045&&P<.22;vas.position.set((W<Hh?.62:1.2)*w1+w2*1.1,1.06+(walking?Math.abs(Math.sin(steps*Math.PI))*.07:0),6.3+w1*5.4-w2*1.6);vas.geometry=vas.userData.g[walking?Math.floor(steps)%2:P<.1?1:slow%4<2?2:3];vas.rotation.z=walking?Math.sin(steps*Math.PI)*.03:0;
 const od=ss(clamp((P-.035)/.035))*1.72;el.rotation.y=od;er.rotation.y=-od;
 // doors: a spring, so they flap behind you
 const want=z<-15.6&&z>-19.4?1.75:0;dv+=((want-da)*20-dv*5.6)*dt;da+=dv*dt;if(calm)da=want;dl.rotation.y=da;dr.rotation.y=-da;
 fd.rotation.y=ss(clamp((-46.6-z)/1.8))*1.9;bd.rotation.y=-ss(clamp((-64.4-z)/2))*1.9;
 for(const o of fl){const d=o.userData;if(d.pan){o.position.y=d.y+(calm?0:Math.abs(Math.sin(t*2.6+d.ph))*.13);o.rotation.z=calm?0:Math.sin(t*2.6+d.ph)*.1}else if(tick){o.geometry=d.g[(e+(d.ph|0))%4];if(d.big){const s=.55+.6*Math.max(0,Math.sin(t*1.7+d.ph*3));o.scale.setScalar(s);o.position.y=1.9+.85*s}}}
 for(const o of [...cooks,...runners]){const d=o.userData;const X=((t*Math.abs(d.v)*2.3+d.ph)%7.2)-3.6;o.position.x=d.v>0?X:-X;o.position.y=d.y+(calm?0:Math.abs(Math.sin(t*9+d.ph))*.13);if(tick)o.geometry=d.g[e%2];d.mute=Math.abs(X)>2.6;place(o,2,5.6)}
 // the counter: noise in front of it, none behind it
 const so=ss(clamp((P-.515)/.05)),inn=ss(clamp((P-.45)/.035)),out=ss(clamp((P-.555)/.03));
 callers.forEach((o,i)=>{const d=o.userData,k=clamp(inn*1.3-i*.12)*(1-out),mv=(k>.02&&k<.98);o.visible=k>0;o.position.x=mix(d.from,d.to,k);o.position.y=d.y+(calm?0:mv?Math.abs(Math.sin(t*9+i))*.09:(e+i)%2*.05);o.rotation.z=calm||mv?0:rnd(-.02,.02)+Math.sin(t*7+i)*.03;if(tick)o.geometry=d.g[(e+i)%2];d.mute=k<.9;place(o,1,4.5)});
 ticks.forEach((k,i)=>{const d=k.userData,a=t*1.5+d.k,q=clamp(so*1.5-i*.045);const w=ss(q);k.position.x=mix(-1.35+Math.cos(a)*1.45,d.s[0],w);k.position.y=mix(2+Math.sin(a*1.3)*.75,d.s[1],w);k.rotation.z=mix(Math.sin(a)*1.4,calm?0:Math.sin(t*1.6+i)*.04,w)});
 {const g=clamp((P-.44)/.09);strip.scale.y=.05+g*.95;strip.position.y=1.42-.75*strip.scale.y+(calm||so>.9?0:(e%2)*.012)}
 if(tick){chef.geometry=chef.userData.g[so>.7?2:slow%8<7?0:1];s2.rotation.z=Math.sin(t*2.3)*.06}
 // the crew: slow, even, unbothered
 const scr=calm||(t+frog.userData.ph)%1.9<1.25;crew.forEach((m,i)=>{const d=m.userData;m.geometry=d.g[i?Math.floor(t*.8+i*.4)%2:scr?1:0];m.position.y=d.y+(calm?0:Math.sin(t*1.7+i)*.018);});frog.position.x=frog.userData.x*(W<Hh?mix(.42,1,clamp(-33.3-z)):1)+(scr&&!calm&&z<-30?Math.sin(t*47)*.018:0);frog.userData.mute=!scr;place(frog,W<Hh?2.5:2,6.2);pin(crew,.62);pin(goods,.2,1);
 {const bz=clamp(z-4.6,-48.6,-40.6),mv=bz>-48.6&&bz<-40.6,sp=bz*1.25,e2=ss(clamp((-45-z)/2.2));boss2.visible=z<-32.3;boss2.position.set(mix(-.1,W<Hh?-1.2:-1.9,e2),1.06+(mv?Math.abs(Math.sin(sp*Math.PI))*.05:0),bz);boss2.geometry=boss2.userData.g[mv?Math.abs(Math.floor(sp))%2:slow%6<3?2:3];place(boss2,1.6,7)}
 quiet.forEach((g,i)=>{g.geometry=g.userData.g[Math.floor(t*.7+i*.3)%2];if(g.userData.b){g.userData.mute=P<.945||(i==6)!==(!calm&&t%6>3.4);place(g,1,8)}});pad.geometry=pad.userData.g[slow%8<4?0:slow%8<6?1:2];if(W<Hh)pad.position.x=.3;
 {const on=P>.215&&P<.61;tix.classList.toggle('on',on);if(on){const s=so>.6?'3 now, 5 next, 29 not tonight':Math.round(1+clamp((P-.215)/.28)*36)+' open orders';if(tix.textContent!=s)tix.textContent=s;tix.classList.toggle('ok',so>.6)}skip.classList.toggle('on',P>.03&&P<.86)}
 for(const o of fly){const d=o.userData,q=((t*Math.abs(d.sp)*.62+d.off)%1),a=d.z>-18?z<8:z<-14&&z>-31;o.visible=a;const X=(q*2-1)*4;o.position.set(d.sp>0?X:-X,.5+Math.sin(q*Math.PI)*d.hi,d.z);o.rotation.z=t*d.rs;}
 for(let i=plates.length;i--;){const p=plates[i];p.t+=dt*13;p.m.position.addScaledVector(p.d,dt*13);p.m.rotation.set(p.t*.9,p.t*.5,p.t*1.7);if(p.t>p.D-.6){smash(p);plates.splice(i,1)}}
 for(let i=bits.length;i--;){const b=bits[i];b.t+=dt;b.v.y-=9*dt;b.m.position.addScaledVector(b.v,dt);b.m.rotation.z+=b.r*dt;if(b.t>1.1){S.remove(b.m);bits.splice(i,1)}}
 panes.forEach(p=>p.classList.toggle('on',P>+p.dataset.a&&P<+p.dataset.b));lis.forEach((l,i)=>l.classList.toggle('in',true));cue.style.visibility=P<.025?'visible':'hidden';
 R.render(S,C)}
if(location.hostname=='localhost')window.__k={go(){R.setAnimationLoop(frame)},set(p,t){R.setAnimationLoop(null);P=tp=p;clock=t;jolt=9;da=(at(p)[0]<-15.6&&at(p)[0]>-19.4)?1.4:0;ch=1;for(let i=0;i<3;i++)draw(.016)}};
load(0);R.setAnimationLoop(frame);
}
