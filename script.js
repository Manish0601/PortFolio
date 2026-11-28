const API = {
  "/api/profile": {name:"Manish Kumar",role:"Java Backend Developer",degree:"B.Tech Cyber Security",graduation:2027,cgpa:8.4,location:"Bhopal, India",openToWork:true},
  "/api/skills": {languages:["Java","SQL"],frameworks:["Spring Boot","Spring Data JPA","Hibernate","Spring Security"],security:["JWT","Authentication","Authorization"],database:["MySQL"],tools:["Git","Maven","Postman","IntelliJ IDEA"]},
  "/api/projects": [{name:"MediMap",stack:["Spring Boot","JWT","MySQL"],repo:"github.com/Manish0601/Medimap"},{name:"Questify",stack:["Spring Boot","Groq AI","PDFBox","MySQL"],repo:"github.com/Manish0601/Questify"}],
  "/api/certifications": ["ServiceNow CSA","ServiceNow CAD (100%)","Infosys Java Programming","Wipro Database Solution Expert"]
};
const tabs=document.getElementById("tabs"),out=document.getElementById("out"),path=document.getElementById("path"),status=document.getElementById("status"),send=document.getElementById("send");
let current="/api/profile",timer=null;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function hl(json){
  return esc(json).replace(/("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false)\b|(-?\d+\.?\d*)/g,(m,str,colon,bool,num)=>{
    if(str) return colon?'<span class="jk">'+str+'</span>'+colon:'<span class="js">'+str+'</span>';
    return '<span class="jn">'+m+'</span>';
  });
}
function select(p){
  current=p;clearInterval(timer);path.textContent=p;
  tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.dataset.p===p));
  out.innerHTML="";status.textContent="Press Send to call the endpoint.";
}
Object.keys(API).forEach(p=>{
  const b=document.createElement("button");b.role="tab";b.dataset.p=p;b.textContent=p.replace("/api","");
  b.onclick=()=>select(p);tabs.appendChild(b);
});
send.onclick=()=>{
  clearInterval(timer);
  const text=JSON.stringify(API[current],null,2);
  const t0=performance.now();status.innerHTML="Sending…";out.textContent="";
  setTimeout(()=>{
    status.innerHTML='<i>200 OK</i> · application/json · '+Math.round(8+Math.random()*14)+' ms';
    if(reduce){out.innerHTML=hl(text);return}
    let i=0;timer=setInterval(()=>{i+=4;out.innerHTML=hl(text.slice(0,i));if(i>=text.length)clearInterval(timer)},14);
  },reduce?0:280);
};
select(current);
/* motion */
send.addEventListener("click",()=>send.classList.remove("pulse"),{once:true});
if(!reduce){
  /* headline word reveal */
  const h1=document.getElementById("h1");
  h1.innerHTML=h1.textContent.split(" ").map((w,i)=>'<span class="w" style="--i:'+i+'">'+w+'</span>').join(" ");
  /* typewriter role */
  const phrases=["Java Developer","Spring Boot • REST APIs","JWT & application security","MySQL • Hibernate"],typed=document.getElementById("typed");
  let pi=0,ci=0,del=false;
  (function tick(){
    const p=phrases[pi];ci+=del?-1:1;typed.textContent=p.slice(0,ci);
    let d=del?35:70;
    if(!del&&ci===p.length){del=true;d=1500}else if(del&&ci===0){del=false;pi=(pi+1)%phrases.length;d=300}
    setTimeout(tick,d);
  })();
  /* scroll reveal with stagger */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");setTimeout(()=>e.target.classList.add("settled"),1100);io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll("section h2,section .sub,.card").forEach(el=>{
    const sibs=[...el.parentElement.children];el.style.setProperty("--d",sibs.indexOf(el));
    el.classList.add("reveal");io.observe(el);
  });
  /* counter */
  document.querySelectorAll("[data-count]").forEach(el=>{
    const end=+el.dataset.count;el.textContent="0+";
    new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();const t0=performance.now();
      (function f(t){const k=Math.min((t-t0)/1400,1),e=1-Math.pow(1-k,3);el.textContent=Math.round(end*e)+"+";if(k<1)requestAnimationFrame(f)})(t0)}}).observe(el);
  });
  /* 3D tilt on project cards */
  if(matchMedia("(hover:hover) and (pointer:fine)").matches){
    document.querySelectorAll(".proj .card").forEach(c=>{
      c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform="perspective(900px) rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg) translateY(-4px)"});
      c.addEventListener("pointerleave",()=>c.style.transform="");
    });
  }
  /* scroll progress + parallax-free */
  const bar=document.getElementById("progress");
  addEventListener("scroll",()=>{const h=document.documentElement;bar.style.transform="scaleX("+(scrollY/(h.scrollHeight-innerHeight||1))+")"},{passive:true});
  /* network background */
  const cv=document.getElementById("bg"),cx=cv.getContext("2d");
  let W,H,pts=[],mouse={x:-999,y:-999},run=true,col="29,78,158";
  const setCol=()=>{const dark=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()==="#0d1523";col=dark?"127,180,255":"29,78,158"};
  function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);
    pts=Array.from({length:Math.min(70,Math.floor(W/16))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
  size();addEventListener("resize",size);
  addEventListener("pointermove",e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
  document.addEventListener("visibilitychange",()=>{run=!document.hidden;if(run)draw()});
  function draw(){
    if(!run)return;setCol();cx.clearRect(0,0,W,H);
    for(const p of pts){
      p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*.8;p.y+=dy/d*.8}
      cx.fillStyle="rgba("+col+",.45)";cx.beginPath();cx.arc(p.x,p.y,1.8,0,6.3);cx.fill();
    }
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
      if(d<120){cx.strokeStyle="rgba("+col+","+(.22*(1-d/120))+")";cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);cx.stroke()}
    }
    requestAnimationFrame(draw);
  }
  draw();
}
if(!reduce){
  if(matchMedia("(hover:hover) and (pointer:fine)").matches){
    /* custom cursor */
    const dot=document.createElement("div"),ring=document.createElement("div");
    dot.id="cur-dot";ring.id="cur-ring";document.body.append(dot,ring);document.body.classList.add("hascursor");
    let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
    addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;dot.style.transform="translate("+mx+"px,"+my+"px)"});
    (function f(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.transform="translate("+rx+"px,"+ry+"px)";requestAnimationFrame(f)})();
    document.querySelectorAll("a,button").forEach(el=>{el.addEventListener("pointerenter",()=>ring.classList.add("big"));el.addEventListener("pointerleave",()=>ring.classList.remove("big"))});
    /* magnetic buttons */
    document.querySelectorAll(".btn,.icon-btn").forEach(b=>{
      b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.25)+"px,"+((e.clientY-r.top-r.height/2)*.35)+"px)"});
      b.addEventListener("pointerleave",()=>b.style.transform="");
    });
  }
  /* hero parallax fade */
  const hl=document.querySelector(".hero>div");
  addEventListener("scroll",()=>{const y=Math.min(scrollY,600);hl.style.transform="translateY("+(y*.14)+"px)";hl.style.opacity=1-y/900},{passive:true});
}
/* cursor spotlight on cards (all users) */
document.querySelectorAll(".card").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}));
/* scrollspy */
const links=[...document.querySelectorAll("nav a[href^='#']:not(.logo)")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.hash==='#'+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("section[id]").forEach(s=>spy.observe(s));
/* dynamic features */
const FACTS="Manish Kumar is a B.Tech Cyber Security undergraduate (CGPA 8.40/10, graduating 2027) at Lakshmi Narain College of Technology & Science, Bhopal, India. Class XII 88%, Class X 86.8%. Skills: Java, SQL; Spring Boot, Spring Framework, Spring Data JPA, Hibernate, REST APIs, JWT authentication; Core Java, OOP, Collections, exception handling, multithreading, Java 8 features; MySQL; data structures and algorithms, operating systems, DBMS; Git, GitHub, Postman, Maven, IntelliJ IDEA, VS Code. Familiar with SDLC, Agile, requirement analysis, software testing, debugging and application security. Projects: (1) MediMap, a location-based web app to find nearby pharmacies and check medicine availability, built with Java, Spring Boot, HTML, CSS, JavaScript, REST APIs with Spring Data JPA and MySQL, and Spring Security with JWT for authentication and authorization. (2) Questify, an AI-powered multiplayer quiz platform built with Java, Spring Boot, MySQL, HTML, CSS, JavaScript; it uses Groq AI to generate multiple-choice questions from topics and PDFs, and Apache PDFBox to extract PDF text. Certifications: ServiceNow Certified System Administrator, ServiceNow Certified Application Developer (scored 100%), Infosys Java Programming, Wipro Database Solution Expert. Solved 250+ LeetCode problems. Contact: manish06jan2004@gmail.com, +91 8709430357, github.com/Manish0601.";
/* live clock */
const clock=document.getElementById("clock"),fmt=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Kolkata"});
(function tickClock(){clock.textContent="Bhopal, India, "+fmt.format(new Date())+" IST";setTimeout(tickClock,30000)})();
/* project filters */
const fbox=document.getElementById("filters"),pcards=[...document.querySelectorAll(".proj .card")];
["All","Spring Boot","JWT","AI","MySQL"].forEach((t,i)=>{
  const b=document.createElement("button");b.className="fc";b.textContent=t;b.setAttribute("aria-pressed",String(i===0));
  b.onclick=()=>{fbox.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    pcards.forEach(c=>c.classList.toggle("dim",t!=="All"&&!c.dataset.tags.split(",").includes(t)))};
  fbox.appendChild(b);
});
/* ask about me (needs the sample capability) */
(async()=>{
  let sample=null;
  try{sample=window.claude&&await claude.use("sample")}catch(e){}
  if(!sample)return;
  document.getElementById("ask").hidden=false;document.getElementById("asknav").hidden=false;
  const q=document.getElementById("q"),btn=document.getElementById("askbtn"),ans=document.getElementById("ans"),chips=document.getElementById("qchips");
  async function ask(text){
    text=text.trim();if(!text)return;
    ans.classList.remove("empty");ans.classList.add("busy");ans.textContent="";btn.disabled=true;
    try{
      await sample("You are the assistant on Manish Kumar’s portfolio website. Answer the visitor’s question in one to three short paragraphs, in plain text with no markdown, speaking about Manish in the third person. Use only the facts below. If the facts do not answer the question, say so and suggest emailing him. Never invent employers, experience or numbers.\n\nFacts: "+FACTS+"\n\nVisitor question: "+text,
        {modelTier:"quick",cache:false,onText:({text})=>{ans.textContent=text}});
    }catch(e){
      const c=e&&e.code;
      ans.textContent=c==="not_granted"?"Permission was declined, so I can’t answer here. You can email manish06jan2004@gmail.com instead.":c==="rate_limited"?"That’s a lot of questions in a short time. Please try again in a minute.":"I couldn’t get an answer just now. Please email manish06jan2004@gmail.com.";
    }finally{ans.classList.remove("busy");btn.disabled=false}
  }
  ["What is Manish’s strongest skill?","Explain the MediMap architecture","Which certifications does he hold?","Why hire him as a Java developer?"].forEach(t=>{
    const b=document.createElement("button");b.className="qc";b.textContent=t;b.onclick=()=>{q.value=t;ask(t)};chips.appendChild(b);
  });
  btn.onclick=()=>ask(q.value);
  q.addEventListener("keydown",e=>{if(e.key==="Enter")ask(q.value)});
})();
/* resume download (needs the downloads capability) */
(async()=>{
  let dl=null;
  try{dl=window.claude&&await claude.use("downloads")}catch(e){}
  if(!dl)return;
  const b=document.getElementById("dl");b.hidden=false;
  b.onclick=async()=>{
    const md="# Manish Kumar\nJava Backend Developer\n\nmanish06jan2004@gmail.com | +91 8709430357 | github.com/Manish0601\n\n## Summary\n"+FACTS.split(" Skills:")[0]+"\n\n## Skills\n- Languages: Java, SQL\n- Backend: Spring Boot, Spring Framework, Spring Data JPA, Hibernate, REST APIs, JWT authentication\n- Java: Core Java, OOP, Collections, exception handling, multithreading, Java 8\n- Database: MySQL\n- Fundamentals: DSA, OS, DBMS\n- Tools: Git, GitHub, Postman, Maven, IntelliJ IDEA, VS Code\n\n## Projects\n- MediMap: nearby pharmacy and medicine finder (Java, Spring Boot, Spring Data JPA, MySQL, Spring Security, JWT). github.com/Manish0601/Medimap\n- Questify: AI-powered multiplayer quiz platform (Java, Spring Boot, MySQL, Groq AI, Apache PDFBox). github.com/Manish0601/Questify\n\n## Certifications\n- ServiceNow Certified System Administrator\n- ServiceNow Certified Application Developer (100%)\n- Infosys: Java Programming\n- Wipro: Database Solution Expert\n";
    try{await dl.save({filename:"Manish_Kumar_Resume.md",data:md})}catch(e){}
  };
})();
/* theme */
const root=document.documentElement;
try{const t=localStorage.getItem("theme");if(t)root.dataset.theme=t}catch(e){}
document.getElementById("theme").onclick=()=>{
  const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme=dark?"light":"dark";
  try{localStorage.setItem("theme",root.dataset.theme)}catch(e){}
};
