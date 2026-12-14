/* ===== DATA: Joshua's own work ===== */
const V = [
  // id, title, category, client/label, vertical?
  [356,"Luxury Serum — Cinematic Commercial","ads"],
  [365,"Real Estate Listing — Property Film","ads"],
  [348,"Luxury Resort — Brand Film","ads"],
  [364,"Fleet Management — Cinematic Ad","ads"],
  [333,"Skincare Serum — UGC Testimonial Ad","ads"],
  [354,"Automotive Interior — Product Reveal","ads"],
  [358,"Beverage — UGC Creator Ad","ads"],
  [360,"Corporate Spokesperson — Explainer","ads"],
  [362,"Car Dealership — Promo Ad","ads"],
  [363,"Fleet Services — Brand Commercial","ads"],
  [340,"Men's Grooming — Lifestyle Ad","ads"],
  [336,"Gummy Vitamins — Product Spot","ads"],
  [410,"Christmas Ornament — Holiday Ad","ads"],
  [462,"Ceramic Studio — Product Commercial","ads",1],
  [463,"Artisan Product — Cinematic Commercial","ads",1],
  [425,"CRM Ad — The Cost of Lost Leads","ads",1],
  [426,"CRM Ad — Organised & Winning","ads",1],
  [403,"AI Agent — UGC Short","ads",1],
  [383,"The Fallen Angel — Fantasy Film","film"],
  [389,"Old Friends — Drama Short","film"],
  [387,"The Last Stand — Epic Short","film"],
  [385,"The Sorceress — Fantasy Scene","film"],
  [391,"The Nativity — Story Film","film"],
  [424,"Escape the Island — Fantasy Action","film"],
  [409,"Rain — Romance Scene","film"],
  [370,"Forest Morning — Nature Animation","animation"],
  [366,"Best Friends — 3D Animated Story","animation"],
  [368,"Winter Cabin — Holiday Animation","animation"],
  [376,"Waiting by the Window — Kids Story","animation"],
  [378,"Light — Animated Kids Series","animation"],
  [372,"Skate Park — 3D Character Animation","animation"],
  [374,"The Puppy — Animated Short","animation"],
  [406,"The Tiny Dragon — Fantasy Animation","animation"],
  [417,"Starlight Friend — Night-sky Animation","animation"],
  [4,"Longbourn Handcrafted — Christmas Promo","client"],
  [332,"VentureFrame — Business Promo","client"],
  [0,"FrostBuddy — Holiday Campaign I","client",1],
  [3,"FrostBuddy — Holiday Campaign II","client",1],
  [2,"FrostBuddy — Product Close-up","client",1],
];
const DUR={0:10,2:10,3:10,4:20,332:15,333:27,336:10,340:35,348:28,354:31,356:62,358:29,360:50,362:35,363:23,364:18,365:75,366:36,368:39,370:53,372:30,374:10,376:45,378:63,383:61,385:10,387:45,389:59,391:10,403:6,406:8,409:10,410:10,417:10,424:10,425:10,426:10,462:10,463:10};
const CAT={ads:"AI Video Ad",film:"AI Film & Storytelling",animation:"AI Animation",client:"Client Project"};

const SHOTS = {
  ghl:[
    [47,"Facebook & Instagram Lead Flow"],
    [46,"Conversational AI Bot Workflow"],
    [48,"Multi-branch Nurture Engine"],
    [49,"Review Request Workflow"],
    [50,"2-Way SMS Booking Sequence"],
    [74,"New / Existing Lead — Appointment Booked"],
    [52,"Free Webinar — 14-day Email Follow-up"],
    [51,"Early Access Follow-up"],
    [81,"New Leads — Missed-Call Text-Back"],
    [60,"Quick Quote Form — Routing"],
    [61,"Quick Quote — Opportunity Pipeline"],
    [62,"Quick Quote — Confirmation Flow"],
    [78,"Opportunity Create / Update"],
    [79,"Pipeline Stage Automation"],
    [80,"Tag-based Branching & Go-To"],
    [75,"Lead Qualification Tree"],
    [76,"Appointment Reminder Tree"],
    [82,"If / Else Smart Routing"],
  ],
  hubspot:[
    [12,"Call Outcome → Deal Stage Automation"],
    [13,"Deal Stage Automation Engine"],
    [8,"Deal — Primary Contact Flag Update"],
    [10,"Lead Assignment & Task Workflow"],
    [15,"Lifecycle Stage Branching"],
    [16,"Lead Scoring & Routing"],
    [17,"Multi-path Nurture Workflow"],
    [42,"Large-scale Nurture Programme"],
    [14,"Sequential Follow-up Workflow"],
    [39,"Enrolment & Re-engagement Flow"],
    [41,"Onboarding Sequence"],
  ],
  n8n:[
    [65,"Multi-Platform Social Media Content Generator & Auto-Publisher"],
    [66,"Automated YouTube Video Production (Script → Scenes → Upload)"],
    [67,"AI-Personalised Email Sequence with Tracking"],
    [68,"Multi-Channel Lead Capture, Qualification & Follow-up"],
    [70,"AI Voice Agent — Outbound Calling & Appointment Setting"],
    [71,"E-commerce Order Fulfilment & Customer Support System"],
    [72,"Visual Image Generation with Quality Control"],
    [73,"Multi-AI Video Generation & Social Publisher"],
    [69,"Content Pipeline Automation"],
  ],
  edit:[[394,"Video Editing Timeline — Ad Production"],[395,"Product Ad Edit — Supplement Brand"]],
};

/* ===== SHARED NAV / FOOTER ===== */
const PAGES=[["index.html","Home"],["videos.html","AI Videos"],["automations.html","CRM & Automation"],["clients.html","Client Work"],["demos.html","Live Demos"]];
const here=(location.pathname.split('/').pop()||'index.html');
const MAIL="mailto:joshuacog331@gmail.com?subject=Project%20enquiry%20for%20Joshua%20Ikujuni";
document.body.insertAdjacentHTML('afterbegin',`
<div class="progress"></div><div class="cursor"></div>
<header class="nav"><div class="wrap">
 <a class="brand" href="index.html"><span class="mono">JI</span><span>Joshua Ikujuni</span></a>
 <nav class="links">${PAGES.map(([h,t])=>`<a href="${h}" class="${h===here?'on':''}">${t}</a>`).join('')}<a href="index.html#contact">Contact</a></nav>
 <a class="btn btn-gold btn-sm" href="index.html#contact">Book a Call</a>
 <button class="burger" aria-label="Menu">☰</button>
</div></header>`);
document.body.insertAdjacentHTML('beforeend',`
<footer><div class="wrap">
 <a class="brand" href="index.html"><span class="mono">JI</span><span>Joshua Ikujuni Ayobamidele</span></a>
 <nav>${PAGES.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav>
 <span>© ${new Date().getFullYear()} · <a href="${MAIL}" class="gold">joshuacog331@gmail.com</a></span>
</div></footer>
<div class="lb"><button class="x" aria-label="Close">✕</button><button class="nv pv">‹</button><button class="nv nx">›</button><div class="box"></div></div>`);

/* ===== RENDER HELPERS ===== */
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function vcard(v,i){const[id,t,c,vert]=v;return `<div class="vcard rv d${i%4} ${vert?'tall':''}" data-v="${id}" data-i="${i}">
 <img loading="lazy" src="media/p/${id}.jpg" alt="${t}"><span class="dur">${fmt(DUR[id])}</span><span class="mini">▶</span>
 <div class="meta"><small>${CAT[c]}</small><h4>${t}</h4></div></div>`}
function shot(s,i,tag,dark){return `<div class="shot rv d${i%3} ${dark?'dark':''}" data-img="${s[0]}">
 <div class="img"><img loading="lazy" src="media/w/${s[0]}-t.jpg" alt="${s[1]}"></div>
 <div class="t"><h4>${s[1]}</h4><small>${tag}</small></div></div>`}
function fill(sel,html){const el=document.querySelector(sel);if(el)el.innerHTML=html}

/* ===== LIGHTBOX ===== */
const lb=document.querySelector('.lb'),box=lb.querySelector('.box');let list=[],pos=0,kind='v';
function openLB(l,p,k){list=l;pos=p;kind=k;show();lb.classList.add('open');document.body.style.overflow='hidden'}
function show(){const it=list[pos];
  if(kind==='v'){box.innerHTML=`<video src="media/v/${it[0]}.mp4" poster="media/p/${it[0]}.jpg" controls autoplay playsinline></video><div class="ttl"><small>${CAT[it[2]]} · Sound on 🔊</small>${it[1]}</div>`;const vd=box.querySelector('video');vd.volume=.9;vd.play().catch(()=>{})}
  else box.innerHTML=`<img src="media/w/${it[0]}.jpg" alt=""><div class="ttl"><small>${it[2]||'Workflow'}</small>${it[1]}</div>`;
  lb.querySelectorAll('.nv').forEach(b=>b.style.display=list.length>1?'':'none')}
function closeLB(){lb.classList.remove('open');box.innerHTML='';document.body.style.overflow=''}
lb.querySelector('.x').onclick=closeLB;
lb.onclick=e=>{if(e.target===lb)closeLB()};
lb.querySelector('.pv').onclick=()=>{pos=(pos-1+list.length)%list.length;show()};
lb.querySelector('.nx').onclick=()=>{pos=(pos+1)%list.length;show()};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')lb.querySelector('.nx').click();if(e.key==='ArrowLeft')lb.querySelector('.pv').click()});

function bindVideos(root,l){(root||document).querySelectorAll('.vcard[data-v]').forEach(c=>{
  if(c.dataset.b)return;c.dataset.b=1;
  c.onclick=()=>{const L=l||[...c.parentElement.querySelectorAll('.vcard[data-v]')].map(x=>V.find(v=>v[0]==x.dataset.v));openLB(L,L.findIndex(v=>v[0]==c.dataset.v),'v')};
  if(matchMedia('(hover:hover)').matches){let pv;
    c.onmouseenter=()=>{if(!pv){pv=document.createElement('video');pv.src=`media/v/${c.dataset.v}.mp4#t=2`;pv.muted=true;pv.loop=true;pv.playsInline=true;pv.preload='none';c.insertBefore(pv,c.children[1])}pv.play().then(()=>c.classList.add('hovering')).catch(()=>{})};
    c.onmouseleave=()=>{c.classList.remove('hovering');if(pv)pv.pause()}}
})}
function bindShots(root,l,tag){(root||document).querySelectorAll('.shot[data-img]').forEach(c=>{
  c.onclick=()=>{const L=l.map(s=>[s[0],s[1],tag]);openLB(L,l.findIndex(s=>s[0]==c.dataset.img),'i')}})}

/* ===== ANIMATIONS ===== */
function splitText(){document.querySelectorAll('.split').forEach(h=>{if(h.dataset.s)return;h.dataset.s=1;
  const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o)});ch.replaceWith(f)}else if(ch.nodeType===1&&ch.tagName!=='BR')walk(ch)})};walk(h);
  h.querySelectorAll('.w>span').forEach((s,k)=>s.style.transitionDelay=(k*.06)+'s')})}
function counters(el){const t=+el.dataset.n,suf=el.dataset.s||'';let s=null;const step=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/1800,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function observe(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.n)counters(e.target);io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv:not(.in),.split:not(.in),[data-n]').forEach(el=>io.observe(el))}
window.refresh=()=>{splitText();observe();bindVideos()};

/* nav, progress, cursor */
const nav=document.querySelector('.nav'),bar=document.querySelector('.progress');
addEventListener('scroll',()=>{nav.classList.toggle('solid',scrollY>40);bar.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%'},{passive:true});
document.querySelector('.burger').onclick=()=>document.querySelector('.links').classList.toggle('open');
const cur=document.querySelector('.cursor');
if(matchMedia('(hover:hover)').matches){addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
  document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,.vcard,.shot,.film')))}else cur.remove();
