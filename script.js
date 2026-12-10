const IMG='https://anupasna.com/images/', PAGE='https://anupasna.com/';
const P=[
['Pure Harmony Face Wash','face wash small.png','Facewash','face','clean'],
['Revive & Nourish Shampoo','shampoo small.png','Shampoo','hair','clean'],
['Floral Silk Body Lotion','body lotion small.png','BodyLotion','body','nourish'],
['Nourishing Nature Body Wash','body wash small.png','BodyWash','body','clean'],
["Nature's Glow De Tan Pack",'detan small.png','Detanpack','face','glow'],
['Gentle Glow Face Scrub','facescrub small.png','Facescrub','face','clean'],
['Light & Bright Day Cream','day cream small.png','Dayfacecream','face','glow'],
['Night Bliss Nourishing Cream','night cream small.png','Nightfacecream','face','nourish'],
['Pure Radiance Pigmentation Cream','Prp cream small.png','PigmentationCream','face','glow'],
['Radiant Glow Face Serum','Face serum small.png','FaceSerum','face','glow'],
["Nature's Frizz Free Hair Serum",'hair serum small.png','HairSerum','hair','nourish'],
['SilkWave Hair Conditioner','hair conditioner small.png','HairConditioner','hair','nourish'],
['Silken Glide Botanical Shave Gel','face toner small.png','Shavegel','face','clean'],
['Eco Bliss Mist Body Toner','body toner small.png','Bodytoner','body','clean'],
['Glow Fusion Face Gel','face gel small.png','Facegel','face','nourish'],
['Velvet Touch Lip Balm','lip balm small.png','LipBalm','lips','nourish'],
['Rosy Lip Scrub','lip scrub small.png','LipScrub','lips','glow'],
['Natural Revital Eye Cream','eye cream small.png','EyeCream','face','nourish']
].map(([n,i,p,a,g])=>({n,img:IMG+encodeURIComponent(i),url:PAGE+p+'.html',a,g}));
const $=s=>document.querySelector(s), AREAS={face:'Face',hair:'Hair',body:'Body',lips:'Lips'}, GOALS={clean:'Cleanse and refresh',nourish:'Nourish and repair',glow:'Brighten and glow'};
const wa=n=>'https://wa.me/919398212214?text='+encodeURIComponent('Hi Anupasana Naturals, I\'d like to know more about '+n+'.');

// nav
addEventListener('scroll',()=>$('#nav').classList.toggle('solid',scrollY>60),{passive:true});

// petals: drift on their own, drawn toward the cursor
(()=>{const c=$('#petals'),x=c.getContext('2d');let W,H,m={x:-999,y:-999};
const cols=['#c6a15b','#e0b4ba','#8fbf8f','#f4e3c1'];
const ps=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),s:4+Math.random()*9,v:.05+Math.random()*.15,r:Math.random()*6,c:cols[Math.random()*4|0],dx:0,dy:0}));
const fit=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight};fit();addEventListener('resize',fit);
c.parentElement.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();m={x:e.clientX-b.left,y:e.clientY-b.top}});
if(matchMedia('(prefers-reduced-motion:reduce)').matches){ps.forEach(p=>{x.fillStyle=p.c;x.globalAlpha=.5;x.beginPath();x.ellipse(p.x*W,p.y*H,p.s,p.s/2,p.r,0,7);x.fill()});return}
(function f(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.y+=p.v/100;p.r+=.004;if(p.y>1.05){p.y=-.05;p.x=Math.random()}
const px=p.x*W+p.dx,py=p.y*H+p.dy,d=Math.hypot(m.x-px,m.y-py);
if(d<220){p.dx+=(m.x-px)*.004;p.dy+=(m.y-py)*.004}p.dx*=.98;p.dy*=.98;
x.save();x.translate(p.x*W+p.dx,p.y*H+p.dy);x.rotate(p.r);x.globalAlpha=.55;x.fillStyle=p.c;x.beginPath();x.ellipse(0,0,p.s,p.s/2,0,0,7);x.fill();x.restore()});requestAnimationFrame(f)})()})();

// reveal on scroll (steps and cards only)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.step').forEach((s,i)=>{s.classList.add('reveal');s.style.transitionDelay=i*.15+'s';io.observe(s)});

// ingredients
const ING=[['Turmeric','#b07a1a','Traditionally used in Indian homes for a bright, even-looking complexion.'],['Neem','#2f5d44','A bitter leaf long used in cleansing and clarifying routines.'],['Rose','#7a2e45','Valued for its scent and its soothing, toning feel.'],['Aloe vera','#4f8a5b','A cooling, hydrating gel used across skin and hair care.'],['Sandalwood','#9a6b3f','Prized for its calming aroma and smooth, cooling feel.'],['Coconut','#5b7a8a','A classic nourishing base for hair and body care.']];
$('#ingGrid').innerHTML=ING.map(([n,c,t])=>`<button class="ing" style="background:${c}" aria-expanded="false"><b>${n}</b><span>${t}</span></button>`).join('');
$('#ingGrid').onclick=e=>{const b=e.target.closest('.ing');if(!b)return;const o=b.classList.toggle('open');b.setAttribute('aria-expanded',o)};

// product cards + filters + modal
const card=p=>`<button class="card" data-n="${p.n}"><div class="im"><img src="${p.img}" alt="${p.n}" loading="lazy" onerror="this.style.opacity=.15"></div><b>${p.n}</b><small>${AREAS[p.a]}</small></button>`;
function show(f){$('#grid').innerHTML=P.filter(p=>f==='all'||p.a===f).map(card).join('');document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.f===f))}
$('#filters').innerHTML=['all',...Object.keys(AREAS)].map(k=>`<button class="chip" data-f="${k}">${k==='all'?'All':AREAS[k]}</button>`).join('');
$('#filters').onclick=e=>e.target.dataset.f&&show(e.target.dataset.f);show('all');
function open(n){const p=P.find(x=>x.n===n);$('#mImg').src=p.img;$('#mImg').alt=p.n;$('#mTitle').textContent=p.n;$('#mTags').textContent=AREAS[p.a]+' care. '+GOALS[p.g]+'.';$('#mLink').href=p.url;$('#mWa').href=wa(p.n);$('#modal').hidden=false;$('#mClose').focus()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-n]');if(c)open(c.dataset.n);if(e.target.id==='modal'||e.target.id==='mClose')$('#modal').hidden=true});
addEventListener('keydown',e=>e.key==='Escape'&&($('#modal').hidden=true));

// quiz
let ans={};
function q1(){ans={};$('#quizBody').innerHTML=`<p>Where would you like to start?</p><div class="opts">${Object.entries(AREAS).map(([k,v])=>`<button class="opt" data-a="${k}">${v}</button>`).join('')}</div>`}
function q2(){$('#quizBody').innerHTML=`<p>What should it do for you?</p><div class="opts">${Object.entries(GOALS).map(([k,v])=>`<button class="opt" data-g="${k}">${v}</button>`).join('')}</div>`}
function res(){let r=P.filter(p=>p.a===ans.a&&p.g===ans.g);const exact=r.length>0;if(!exact)r=P.filter(p=>p.a===ans.a);
$('#quizBody').innerHTML=`<p>${exact?'Your routine':'We have no exact match, so here is everything for '+AREAS[ans.a].toLowerCase()}:</p><div class="picks">${r.slice(0,4).map(p=>`<button class="pick" data-n="${p.n}"><img src="${p.img}" alt=""><br>${p.n}</button>`).join('')}</div><div class="opts"><a class="btn gold" href="${wa('a routine for '+AREAS[ans.a].toLowerCase()+' ('+GOALS[ans.g].toLowerCase()+')')}" target="_blank" rel="noopener">Get personal advice on WhatsApp</a><button class="opt" id="again">Start again</button></div>`}
$('#quizBody').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a){ans.a=b.dataset.a;q2()}else if(b.dataset.g){ans.g=b.dataset.g;res()}else if(b.id==='again')q1()};q1();

// newsletter (demo only: connect to Mailchimp/Brevo)
$('#news').onsubmit=e=>{e.preventDefault();$('#newsMsg').textContent='Thank you. (Demo only: connect this form to an email service.)';e.target.reset()};
