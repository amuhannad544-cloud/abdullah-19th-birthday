/* ===== EDIT ME ===== */
const PHOTOS=[
  "assets/images/01-school-days.jpg",
  "assets/images/02-the-lawyer-joke.jpg",
  "assets/images/03-formal-portrait.jpg",
  "assets/images/04-evening-portrait.jpg"
];
const CAPTIONS=[
  "The school-days evidence 😂",
  "Future CA? Height still loading. 😂",
  "Okay, looking respectable here.",
  "Fine, this one's actually a good look."
];
const STARS=[
  "You're the funniest chaos I know. ⭐",
  "May your CA journey go smoothly. 📚",
  "May you find a great life partner... eventually. 😂",
  "Never change, Abdullah.",
  "Plot twist: you're actually a great friend. 😉"
];
const FUNNY=[
  "I told you not to press it. 😤",
  "Stop. It's a birthday, not a game.",
  "Okay fine, you're still short. 😂",
  "Final warning: cake is mine.",
  "Happy Birthday, troublemaker! 🎉"
];
const LETTER=[
  ["HAPPY 19TH BIRTHDAY, ABDULLAH! 🎂","hd"],
  ["Look who's turning 19… STILL SHORT. 😂"],
  ["Bro, you're getting older, but I'm still waiting for you to start acting your age. Life would definitely be more boring without your random talks, stupid jokes and endless nonsense."],
  ["Jokes apart, I'm genuinely glad to have you as a friend and son. We've had some pretty funny moments, and I hope there are plenty more waiting for us."],
  ["BAKI...","hd"],
  ["Yaar Abdullah, bas aise hi hasta muskuraata reh, apne goals achieve kar, aur zindagi mein khoob taraqqi kar. CA ban, aur shaadi bhi kar lena—koi achhi si bandi dhoond kar. 😂"],
  ["Aur haan, 19 ke ho gaye ho, ab thori aqal bhi le aao. Zyada shareef ban'ne ki zaroorat nahi, mere haathon mein hi khele ho. 😂"],
  ["I hope this year brings you happiness, success, good memories and everything you're working for."],
  ["Enjoy your day, birthday boy!"],
  ["Happy Birthday once again, bro! ❤️"]
];
/* ==================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=0,N=7,tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)}
/* canvas fx */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,P=[],S=[];
function rs(){const d=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*d;H=cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0);W/=d;H/=d}
addEventListener('resize',rs);rs();
for(let i=0;i<(RM?25:innerWidth<600?50:90);i++)S.push({x:Math.random(),y:Math.random(),r:Math.random()*1.5+.4,p:Math.random()*6,g:Math.random()<.4});
function burst(x,y,n=70,conf){const cs=['#ffe9a8','#e8c777','#fff','#8fb8ff','#ff9db5'];for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(conf?3:1.5)+Math.random()*(conf?6:5);P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(conf?4:0),l:1,c:cs[i%5],s:conf?5:2,r:conf})}}
function frame(t){cx.clearRect(0,0,W,H);for(const s of S){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t/1200+s.p));cx.fillStyle=s.g?'#e8c777':'#fff';cx.beginPath();cx.arc(s.x*W,(s.y*H+(RM?0:t*.003*s.r))%H,s.r,0,6.283);cx.fill()}
for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.vx*=.99;p.l-=.011;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;p.r?cx.fillRect(p.x,p.y,p.s,p.s*1.6):(cx.beginPath(),cx.arc(p.x,p.y,p.s,0,6.283),cx.fill())}
P=P.filter(p=>p.l>0);requestAnimationFrame(frame)}requestAnimationFrame(frame);
let fw;function fireworks(on){clearInterval(fw);if(on){const f=()=>burst(W*(.15+Math.random()*.7),H*(.12+Math.random()*.4),60);f();fw=setInterval(f,RM?1800:700)}}
/* music: synthesized piano-like loop */
let ac,mg,mt,musOn=false;
const CH=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];
function note(f,t,v=.5,d=2.2){const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);o2.connect(g);g.connect(mg);o.start(t);o2.start(t);o.stop(t+d);o2.stop(t+d)}
let step=0,nt=0;
function sched(){while(nt<ac.currentTime+.6){const c=CH[Math.floor(step/8)%4],k=step%8,pat=[0,1,2,1,2,1,2,1][k];if(k==0)note(c[0]/2,nt,.35,3.5);note(c[pat]*(k%4==2?2:1),nt,.28,2);if(step%16==6)note(c[2]*2,nt,.22,2.5);nt+=.5;step++}}
function music(){try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=.14;const dl=ac.createDelay();dl.delayTime.value=.38;const fb=ac.createGain();fb.gain.value=.35;mg.connect(ac.destination);mg.connect(dl);dl.connect(fb);fb.connect(dl);fb.connect(ac.destination);nt=ac.currentTime+.1;mt=setInterval(sched,200)}ac.resume();musOn=true;$('#mus').textContent='♪ Music on'}catch(e){$('#mus').hidden=true}}
$('#mus').onclick=()=>{if(!ac||!musOn){music()}else{ac.suspend();musOn=false;$('#mus').textContent='♪ Music off'}};
/* scenes */
function go(n){n=Math.max(0,Math.min(N-1,n));$$('.scene').forEach((s,i)=>s.classList.toggle('on',i==n));cur=n;$('#bar').style.width=(n/(N-1)*100)+'%';$('#nav').classList.toggle('off',n==0);$('#prev').style.visibility=n<2?'hidden':'visible';$('#next').style.visibility=n==N-1?'hidden':'visible';
fireworks(n==6);if(n==2)slide();if(n==3){const b=$('#big');b.classList.remove('go');void b.offsetWidth;b.classList.add('go');setTimeout(()=>burst(W/2,H/3,50),900)}if(n!=2)clearInterval(sl);if(n!=1&&typing)skipT=true}
$('#unlock').onclick=()=>{music();$('#mus').hidden=false;burst(W/2,H/2,90);go(1)};
$('#next').onclick=()=>go(cur+1);$('#prev').onclick=()=>go(cur-1);
addEventListener('keydown',e=>{if(cur>0&&!e.target.isContentEditable){if(e.key=='ArrowRight')go(cur+1);if(e.key=='ArrowLeft'&&cur>1)go(cur-1)}});
/* letter */
let abort=false,skipT=false,typing=false;
$('#env').onclick=async function(){if(typing||this.classList.contains('open'))return;this.classList.add('open');burst(W/2,H/2,40);await new Promise(r=>setTimeout(r,RM?0:900));const L=$('#letter');L.innerHTML='';L.classList.add('on');$('#skip').style.display='inline-block';typing=true;abort=false;skipT=RM;
for(const [t,k] of LETTER){if(abort)break;const p=document.createElement('p');if(k=='hd')p.className='hd';if(k=='ur'){p.dir='rtl';p.lang='ur'}L.appendChild(p);
if(skipT||k=='ur'&&false){p.textContent=t;continue}
for(let i=0;i<t.length&&!skipT&&!abort;i++){p.textContent=t.slice(0,i+1);L.scrollTop=L.scrollHeight;await new Promise(r=>setTimeout(r,t.charCodeAt(0)>1500?22:16))}p.textContent=t;L.scrollTop=L.scrollHeight}
typing=false;$('#skip').style.display='none'};
$('#skip').onclick=()=>{skipT=true};
/* photos */
const wall=$('#wall');
for(let i=0;i<4;i++){
  const d=document.createElement('figure');
  d.className='pol';
  const img=document.createElement('img');
  img.className='ph';
  img.src=PHOTOS[i];
  img.alt=['Abdullah in school uniform','Abdullah in a funny portrait','Abdullah in a formal portrait','Abdullah in an evening portrait'][i];
  img.loading='eager';
  img.decoding='async';
  img.onerror=()=>{img.alt='Photo could not be loaded: '+PHOTOS[i];img.classList.add('image-error');};
  const cap=document.createElement('figcaption');
  cap.className='cap';
  cap.textContent=CAPTIONS[i];
  d.append(img,cap);
  wall.appendChild(d);
}
let sl,si=0;function slide(){const ps=$$('.pol');clearInterval(sl);const f=()=>{ps.forEach((p,i)=>p.classList.toggle('focus',i==si%ps.length));si++};f();sl=setInterval(f,RM?6000:3000)}
/* cake */
const cds=$('#cds');for(let i=0;i<19;i++){const c=document.createElement('div');c.className='c';c.innerHTML='<i></i>';cds.appendChild(c)}
let blown=false;
function blow(){if(blown)return;blown=true;$$('.c').forEach((c,i)=>setTimeout(()=>c.classList.add('out'),i*70));setTimeout(()=>{$('#wish').style.display='none';$('#done').style.display='block';$('#blow').style.display=$('#mic').style.display='none';for(let i=0;i<6;i++)setTimeout(()=>burst(W*Math.random(),H*(.15+Math.random()*.3),70),i*350);burst(W/2,H*.3,160,true);burst(W/4,H*.2,100,true);burst(W*.75,H*.2,100,true)},19*70+300)}
$('#blow').onclick=blow;
$('#mic').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),a=new (window.AudioContext||window.webkitAudioContext)(),an=a.createAnalyser();a.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.fftSize);let hits=0,t0=Date.now();toast('Blow into your mic… 🎤');const iv=setInterval(()=>{an.getByteTimeDomainData(d);let m=0;d.forEach(v=>m=Math.max(m,Math.abs(v-128)));hits=m>60?hits+1:0;if(hits>4||Date.now()-t0>10000){clearInterval(iv);s.getTracks().forEach(t=>t.stop());a.close();if(hits>4)blow();else toast('Couldn’t hear a blow. Use the button! 😄')}},60)}catch(e){toast('Microphone unavailable. Use the button instead. 😄')}};
/* surprises */
let found=0;const sky=$('#sky');
STARS.forEach((m,i)=>{const b=document.createElement('button');b.className='st';b.textContent='★';b.setAttribute('aria-label','Mystery star '+(i+1));b.style.left=(8+i*18+Math.random()*6)+'%';b.style.top=(10+(i%2?95:5)+Math.random()*40)+'px';
b.onclick=()=>{if(!b.classList.contains('f')){b.classList.add('f');found++;$('#cnt').textContent=found;if(found==5)setTimeout(()=>{toast('All 5 found! Bonus: you owe me a treat. 🍕');burst(W/2,H/2,120,true)},1800)}toast(m);burst(b.getBoundingClientRect().x,b.getBoundingClientRect().y,25)};sky.appendChild(b)});
$('#mem').onclick=function(){this.classList.add('r');this.querySelector('small')?.remove();burst(W/2,H/2,40)};
let fi=0;$('#fun').onclick=()=>{toast(FUNNY[fi%FUNNY.length]);burst(W/2,H/2,30+fi*10,fi>3);fi++};
$$('.hid').forEach(h=>h.onclick=()=>{toast(h.dataset.wish);burst(h.getBoundingClientRect().x,h.getBoundingClientRect().y,30)});
/* replay */
$('#replay').onclick=()=>{blown=false;$$('.c').forEach(c=>c.classList.remove('out'));$('#wish').style.display='';$('#done').style.display='none';$('#blow').style.display=$('#mic').style.display='';$('#env').classList.remove('open');$('#letter').classList.remove('on');$('#skip').style.display='none';found=0;$('#cnt').textContent=0;$$('.st').forEach(s=>s.classList.remove('f'));abort=true;typing=false;go(0)};
