const $ = s => document.querySelector(s);
const store = { get(k){try{return localStorage.getItem(k)}catch{return null}}, set(k,v){try{localStorage.setItem(k,v)}catch{}} };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- piano ---------- */
const KEYS = [["About","#/",261.63],["News","#/news",293.66],["Research","#/research",329.63],["Experience","#/experience",349.23],["Resume","resume.pdf",392],["Blog","#/blog",440],["Off the Clock","#/off-the-clock",493.88]];
const piano = $("#piano");
piano.innerHTML = KEYS.map(([n,h]) => `<a class="key" href="${h}"${n==="Resume"?' target="_blank" rel="noopener" aria-label="Resume (PDF, opens in a new tab)"':""}><span>${n}</span></a>`).join("")
  + [1,2,4,5,6].map(i => `<i class="black" aria-hidden="true" style="left:${i/7*100}%"></i>`).join("")
  + `<i id="rest" class="ball" aria-hidden="true"></i>`;
const keys = [...document.querySelectorAll(".key")], rest = $("#rest");

/* ---------- sound ---------- */
let ctx, soundOn = store.get("sound") !== "off";
function audio(){ const A = window.AudioContext || window.webkitAudioContext; if(!A) return null; ctx ||= new A(); if(ctx.state==="suspended") ctx.resume(); return ctx; }
function tone(freq, type, peak, len, at=0){
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq; o.connect(g).connect(ctx.destination);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(peak,t+.008); g.gain.exponentialRampToValueAtTime(0.0001,t+len);
  o.start(t); o.stop(t+len);
}
function play(i, at=0){
  if(!soundOn || !audio()) return;
  if(KEYS[i][0]==="Blog" && !POSTS.length) return tone(85,"sine",.35,.16,at);
  const f = KEYS[i][2]; tone(f,"triangle",.22,1.3,at); tone(f*2,"sine",.07,.8,at); tone(f*3,"sine",.025,.45,at);
}
function showSound(){ const b=$("#sound"); b.textContent = soundOn ? "Sound on" : "Sound off"; b.setAttribute("aria-pressed", soundOn); }
$("#sound").onclick = () => { soundOn = !soundOn; store.set("sound", soundOn?"on":"off"); showSound(); };
showSound();
keys.forEach((k,i) => k.addEventListener("click", () => play(i)));

/* ---------- pages ---------- */
const todo = t => `<span class="todo">${t}</span>`;
const ext = (t,u) => `<a href="${u}">${t}</a>`;
const svg = (label, inner) => `<svg viewBox="0 0 300 190" role="img" aria-label="${label}">${inner}</svg>`;
const ART = {
  hil: svg("A path that stops at a gap, where the agent asks a question", `<rect width="300" height="190" fill="#2a5f94"/><path d="M24 130H128" stroke="#fff" stroke-width="6"/><path d="M190 130H276" stroke="#fff" stroke-width="6" stroke-dasharray="4 10"/><circle cx="128" cy="130" r="13" fill="#d9ee3f"/><path d="M136 34h58a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10h-36l-18 18v-18h-4a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10z" fill="#fff"/><text x="165" y="76" text-anchor="middle" font-size="42" font-weight="700" fill="#17222d" font-family="Bricolage Grotesque,sans-serif">?</text>`),
  reject: svg("An open padlock on an empty box", `<rect width="300" height="190" fill="#d9ee3f"/><path d="M122 92V62a28 28 0 0 1 54-10" fill="none" stroke="#17222d" stroke-width="11" stroke-linecap="round"/><rect x="98" y="92" width="104" height="70" rx="8" fill="none" stroke="#17222d" stroke-width="6" stroke-dasharray="9 8"/>`),
  coop: svg("Three speech bubbles reading ask, wait and tell", `<rect width="300" height="190" fill="#2f6b4f"/>${[["Ask",28,26],["Wait",104,74],["Tell",180,122]].map(([t,x,y],i)=>`<rect x="${x}" y="${y}" width="92" height="42" rx="${i==1?21:9}" fill="${i==1?"none":"#fff"}" stroke="#fff" stroke-width="3"/><text x="${x+46}" y="${y+28}" text-anchor="middle" font-size="19" font-weight="600" fill="${i==1?"#fff":"#17222d"}" font-family="Instrument Sans,sans-serif">${t}</text>`).join("")}`),
  mentor: svg("An agent running past the coin it was meant to collect", `<rect width="300" height="190" fill="#e6edf2"/><path d="M0 150H300" stroke="#17222d" stroke-width="5"/><circle cx="120" cy="66" r="20" fill="#d9ee3f" stroke="#17222d" stroke-width="4"/><rect x="212" y="114" width="32" height="34" rx="5" fill="#2a5f94"/><path d="M40 131H198" stroke="#2a5f94" stroke-width="4" stroke-dasharray="3 9"/><path d="M252 131h26m-9-9 9 9-9 9" fill="none" stroke="#2a5f94" stroke-width="4"/>`),
  browser: svg("A browser window holding 100 dots, 98 of them filled", `<rect width="300" height="190" fill="#17222d"/><rect x="58" y="16" width="184" height="158" rx="8" fill="#fff"/><path d="M58 38H242" stroke="#d5dde3" stroke-width="3"/>${Array.from({length:100},(_,i)=>`<circle cx="${79+(i%10)*15.8}" cy="${50+(i/10|0)*12.6}" r="4" fill="${i<98?"#2a5f94":"none"}" stroke="#2a5f94" stroke-width="1.5"/>`).join("")}`),
};
const acts = p => `<div class="acts">${ext(p.url.includes("arxiv")?"Paper":"Google Scholar",p.url)}${p.extra?ext(...p.extra):""}</div>`;
const by = p => `<p class="by">${p.by}<br>${[p.venue,p.year].filter(Boolean).join(", ").replace(/(\d{4}), \1/,"$1")}</p>`;
const big = p => `<article class="paper">${ART[p.id]}<div><h3>${p.title}</h3>${by(p)}<p class="blurb">${p.blurb}</p>${acts(p)}</div></article>`;
const small = p => `<article class="small"><h3>${p.title}</h3>${by(p)}<p class="blurb">${p.blurb||todo(p.todo)}</p>${acts(p)}</article>`;
const news = l => `<ul class="news">${l.map(([d,t,u])=>`<li><span class="when">${d}</span><span>${t} ${ext("Read it",u)}</span></li>`).join("")}</ul>`;
const jobs = full => `<div class="jobs">${JOBS.map(([o,t,d,b])=>`<div class="job"><span><strong>${o}</strong>, ${todo(t)}</span><span class="when">${todo(d)}</span>${full?`<p>${todo(b)}</p>`:""}</div>`).join("")}</div>`;
const posts = l => `<ul class="news">${l.map(([d,t,u])=>`<li><span class="when">${d}</span>${ext(t,u)}</li>`).join("")}</ul>`;
const featured = PAPERS.filter(p=>p.featured).sort((a,b)=>a.featured-b.featured);

const PAGES = {
  "": [0, "Tu Trinh", () => `
    <div class="about"><div><h1>Does an AI know when it needs help?</h1>
      <p>I'm Tu Trinh, an AI researcher. I study whether AI agents can tell when they're out of their depth, and what they do next: ask, wait, or guess. I also work on AI safety, including how models get misused and how to measure it honestly.</p>
      <ul class="links">${LINKS.map(([n,u])=>`<li>${u?ext(n,u):todo(n+" to add")}</li>`).join("")}</ul></div>
      <div class="photo">${todo("Your photo")}</div></div>
    <section><h2>News</h2>${news(NEWS.slice(0,3))}<a class="more" href="#/news">See all news →</a></section>
    <section><h2>Research</h2>${featured.map(big).join("")}<a class="more" href="#/research">See all research →</a></section>
    <section><h2>Experience</h2>${jobs(false)}<a class="more" href="#/experience">See all experience →</a></section>
    ${POSTS.length?`<section><h2>Blog</h2>${posts(POSTS.slice(0,2))}<a class="more" href="#/blog">See all posts →</a></section>`:""}`],
  "news": [1,"News",()=>`<h1>News</h1>${news(NEWS)}`],
  "research": [2,"Research",()=>`<h1>Research</h1>${GROUPS.map(([g,n])=>{const l=PAPERS.filter(p=>p.group===g);return `<section class="group"><h2>${n}</h2>${l.filter(p=>p.featured).map(big).join("")}${l.filter(p=>!p.featured).map(small).join("")}</section>`}).join("")}`],
  "experience": [3,"Experience",()=>`<h1>Experience</h1>${jobs(true)}`],
  "blog": [5,"Blog",()=>`<h1>Blog</h1>${POSTS.length?posts(POSTS):`<p class="lead">This key doesn't play yet. The first post is on its way.</p>`}`],
  "off-the-clock": [6,"Off the Clock",()=>`<h1>Off the Clock</h1><section><h2>Piano</h2><p class="blurb">${todo("What you're practicing, or a clip of you playing")}</p></section><section><h2>Tennis</h2><p class="blurb">${todo("A photo, or a few lines on how you play")}</p></section>`],
};
const MISSING = [-1,"Out!",()=>`<h1>Out!</h1><p class="lead">That page landed just past the line. <a href="#/">Back to the home page</a></p><div class="out" aria-hidden="true"><i class="ball"></i></div>`];

let at = null;
function slim(){ document.body.classList.toggle("slim", !document.body.classList.contains("home") || scrollY > 50); }
function route(){
  if(location.hash && !location.hash.startsWith("#/")) return;      // the skip link
  const path = location.hash.replace(/^#\/?/,""), [i,title,html] = Object.hasOwn(PAGES,path) ? PAGES[path] : MISSING;
  $("#main").innerHTML = html();
  document.title = title==="Tu Trinh" ? title : title+" | Tu Trinh";
  document.body.classList.toggle("home", path==="");
  keys.forEach((k,n)=> n===i ? k.setAttribute("aria-current","page") : k.removeAttribute("aria-current"));
  rest.hidden = i<0; if(i>=0) rest.style.left = (i+.5)/7*100+"%";
  if(at!==null){ rest.classList.remove("hop"); void rest.offsetWidth; rest.classList.add("hop"); $("#main").focus({preventScroll:true}); }
  at = i; scrollTo(0,0); slim();
}
addEventListener("hashchange", route); addEventListener("scroll", slim, {passive:true});
route();

/* ---------- serve: in from the right, one bounce, lands on the first key, keys ripple C to B ---------- */
let frame, timers = [], serving = false;
function finish(){
  if(!serving) return; serving = false;
  cancelAnimationFrame(frame); timers.forEach(clearTimeout); timers = [];
  keys.forEach(k=>k.classList.remove("down"));
  $("#flyer").hidden = $("#skipserve").hidden = true; rest.style.visibility = "";
  $("#court").classList.add("out"); setTimeout(()=>{ if(!serving) $("#court").hidden = true; },300);
}
function serve(withSound){
  if(serving) return;
  scrollTo(0,0); slim(); serving = true;
  const court=$("#court"), ball=$("#flyer"), mark=$("#mark"), W=innerWidth, H=innerHeight;
  court.hidden=false; court.classList.remove("out"); mark.style.opacity=0; ball.hidden=false; $("#skipserve").hidden=false; rest.style.visibility="hidden";
  const r=rest.getBoundingClientRect(), A=[W+40,H*.3], B=[W*.52,H*.86], C=[r.left+r.width/2,r.top+r.height/2], T1=480, T2=620, t0=performance.now();
  mark.style.left=B[0]+"px"; mark.style.top=B[1]+12+"px";
  const step = now => {
    const t=now-t0, first=t<T1, p=first?Math.max(0,t/T1):Math.min(1,(t-T1)/T2), [a,b]=first?[A,B]:[B,C];
    const x=a[0]+(b[0]-a[0])*p, y=a[1]+(b[1]-a[1])*(first?p*p:p) - (first?0:Math.min(H*.1,70)*4*p*(1-p)), s=first?1.6+1.2*p:2.8-1.8*p;
    ball.style.transform=`translate(${x}px,${y}px) rotate(${t}deg) scale(${s})`;
    if(!first) mark.style.opacity=.8;
    if(t<T1+T2) frame=requestAnimationFrame(step); else land();
  };
  const land = () => {
    ball.hidden=true; rest.style.visibility="";
    keys.forEach((k,i)=>{ timers.push(setTimeout(()=>k.classList.add("down"),i*60), setTimeout(()=>k.classList.remove("down"),i*60+150)); if(withSound) play(i,i*.06); });
    timers.push(setTimeout(finish,570));
  };
  frame=requestAnimationFrame(step);
}
$("#skipserve").onclick = finish; $("#court").onclick = finish;
addEventListener("keydown", e => { if(serving && e.key!=="Tab") finish(); });
addEventListener("hashchange", finish);
$("#replay").onclick = () => { if(!document.body.classList.contains("home")){ location.hash="#/"; setTimeout(()=>serve(true),60); } else serve(true); };
if(document.body.classList.contains("home") && !calm && !store.get("served")){ store.set("served","1"); serve(false); }
