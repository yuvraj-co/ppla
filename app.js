(() => {
"use strict";

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

function spawn(count=12){
  const chars=["♥","♡","✦","✨"];
  const frag=document.createDocumentFragment();
  for(let i=0;i<count;i++){
    const e=document.createElement("span");
    e.className="float-heart";
    e.textContent=chars[Math.floor(Math.random()*chars.length)];
    e.style.left=(Math.random()*100)+"vw";
    e.style.top=(55+Math.random()*35)+"vh";
    e.style.setProperty("--x",(Math.random()*160-80)+"px");
    frag.appendChild(e);
  }
  document.body.appendChild(frag);
  setTimeout(()=>$$(".float-heart").forEach(e=>e.remove()),1900);
}

function starfield(){
  const c=$("#starfield");
  if(!c)return;
  const ctx=c.getContext("2d");
  if(!ctx)return;
  let w=0,h=0,stars=[];
  function resize(){
    const d=Math.min(devicePixelRatio||1,2);
    w=innerWidth;h=innerHeight;
    c.width=Math.floor(w*d);c.height=Math.floor(h*d);
    ctx.setTransform(d,0,0,d,0,0);
    stars=Array.from({length:Math.min(190,Math.max(80,Math.floor(w/5)))},()=>({
      x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.2+.15,a:Math.random()*6.28,s:Math.random()*.2+.02
    }));
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    for(const s of stars){
      s.a+=.01;s.y-=s.s;
      if(s.y<0){s.y=h;s.x=Math.random()*w}
      ctx.globalAlpha=.12+.22*Math.sin(s.a);
      ctx.fillStyle="#fff";
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize",resize,{passive:true});
  resize();draw();
}

function reveal(){
  const nodes=$$(".reveal");
  if(!("IntersectionObserver" in window)){
    nodes.forEach(n=>n.classList.add("visible"));
    return;
  }
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("visible");
      io.unobserve(e.target);
    }
  }),{threshold:.1});
  nodes.forEach(n=>io.observe(n));
}

function sharedHome(){
  $("#loveTap")?.addEventListener("click",()=>{
    const el=$("#loveTapCount");
    if(!el)return;
    let n=Number(el.dataset.n||0)+1;
    el.dataset.n=n;
    el.textContent=n.toLocaleString();
    spawn(n<8?4:9);
  });
  $("#hugBtn")?.addEventListener("click",()=>{
    const btn=$("#hugBtn");
    if(btn)btn.textContent="HUG DEPLOYED 🫂";
    spawn(25);
  });
}

function loveCore(){
  const n=$("#loveCount"),b=$("#loveBtn"),s=$("#loveStatus");
  if(!n||!b||!s)return;
  let value=0;
  b.addEventListener("click",()=>{
    value+=Math.max(1,Math.floor(value/2)+1);
    n.textContent=value.toLocaleString();
    s.textContent=
      value>1000000?"SYSTEM OVERLOAD: love exceeds measurable units. ♡":
      value>10000?"This number is becoming disrespectful.":
      value>500?"Okay, you're going to break the website.":
      "Keep pressing. Apparently love needs a scoreboard.";
    if(value>4000)spawn(5);
  });
  $("#sparkLetter")?.addEventListener("click",()=>spawn(28));
}

function finale(){
  $("#hugFinal")?.addEventListener("click",()=>{
    spawn(55);
    const out=$("#hugFinalOut");
    if(out)out.innerHTML="🫂 HUG RECEIVED.<br><small>court order: one more hug required.</small>";
  });
  const b=$("#reasonFinal"),out=$("#reasonFinalOut");
  if(!b||!out)return;
  let i=0;
  b.addEventListener("click",()=>{
    out.textContent=POOKIE_DATA.reasons[i++%POOKIE_DATA.reasons.length];
    spawn(8);
  });
}

starfield();
reveal();
sharedHome();
loveCore();
finale();
})();