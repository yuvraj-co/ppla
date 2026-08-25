(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

function spawn(n=12){
  const chars=["♥","♡","✦","✨"];
  for(let i=0;i<n;i++){
    const e=document.createElement("span");e.className="float-heart";
    e.textContent=chars[Math.floor(Math.random()*chars.length)];
    e.style.left=(Math.random()*100)+"vw";e.style.top=(60+Math.random()*30)+"vh";
    e.style.setProperty("--x",(Math.random()*160-80)+"px");
    document.body.appendChild(e);setTimeout(()=>e.remove(),1900);
  }
}

function moodWhack(){
  const field=$("#field");const start=$("#start");if(!field||!start)return;
  let timer=30,score=0,hits=0,interval=null,game=false;
  const update=()=>{$("#time").textContent=timer;$("#gameScore").textContent=String(score).padStart(4,"0");$("#hits").textContent=hits};
  function end(){
    game=false;clearInterval(interval);field.replaceChildren();
    $("#result").innerHTML=`TIME UP. You whacked ${hits} moods.<br><b>${hits>=12?"Verdict: boyfriend is impressed.":"Verdict: the girlfriend remains extremely powerful."}</b>`;
  }
  function bubble(){
    if(!game)return;
    const b=document.createElement("button");b.className="mood-bubble";b.type="button";b.textContent=["😒","🙄","😤","🥺","😑"][Math.floor(Math.random()*5)];
    b.style.left=(3+Math.random()*88)+"%";b.style.top=(5+Math.random()*82)+"%";
    b.addEventListener("click",()=>{hits++;score+=100;update();b.remove();spawn(2)});
    field.appendChild(b);setTimeout(()=>b.remove(),1200);
  }
  start.addEventListener("click",()=>{
    if(game)return;game=true;timer=30;score=0;hits=0;update();$("#result").textContent="";
    interval=setInterval(()=>{timer--;update();if(timer<=0)end()},1000);
    const spawnTimer=setInterval(()=>{if(!game){clearInterval(spawnTimer);return}bubble()},480);
    for(let i=0;i<4;i++)bubble();
  });
  update();
}

function runner(){
  const zone=$("#runnerZone"),btn=$("#runnerBtn");if(!zone||!btn)return;
  let attempts=0,catches=0;
  function move(){
    const zr=zone.getBoundingClientRect(),bw=btn.offsetWidth,bh=btn.offsetHeight;
    const x=Math.max(4,Math.random()*(zr.width-bw-8)),y=Math.max(4,Math.random()*(zr.height-bh-8));
    btn.style.left=x+"px";btn.style.top=y+"px";btn.classList.add("moved");
  }
  btn.addEventListener("pointerenter",()=>{attempts++;$("#attempts").textContent=attempts;move()});
  btn.addEventListener("click",()=>{catches++;$("#catches").textContent=catches;btn.textContent="FINE 😭";btn.style.position="static";$("#runnerResult").textContent=catches>=3?"Okay. You caught the attitude. Now collect your hug.":"Nice try. I'm still a little moody.";spawn(9);setTimeout(()=>{btn.textContent="STILL MAD 😒";btn.style.position="absolute";move()},700)});
}

function wheel(){
  const button=$("#spinBtn"),wheel=$("#wheel"),out=$("#wheelResult");if(!button||!wheel||!out)return;
  let spin=0;
  button.addEventListener("click",()=>{
    spin+=720+Math.random()*720;wheel.style.transform=`rotate(${spin}deg)`;
    out.textContent="SPINNING…";
    setTimeout(()=>{out.textContent=POOKIE_DATA.rage[Math.floor(Math.random()*POOKIE_DATA.rage.length)];spawn(10)},1000);
  });
}

function match(){
  const grid=$("#memoryGrid"),matchesOut=$("#matches"),movesOut=$("#moves");if(!grid)return;
  const icons=[...POOKIE_DATA.memoryIcons,...POOKIE_DATA.memoryIcons].sort(()=>Math.random()-.5);
  let first=null,lock=false,matches=0,moves=0;
  icons.forEach((icon,index)=>{
    const card=document.createElement("button");card.className="memory-card";card.type="button";
    card.dataset.icon=icon;card.dataset.index=index;card.innerHTML="<span>?</span>";
    card.addEventListener("click",()=>{
      if(lock||card.classList.contains("open")||card.classList.contains("matched"))return;
      card.classList.add("open");card.innerHTML=`<span>${icon}</span>`;
      if(!first){first=card;return}
      moves++;movesOut.textContent=moves;
      if(first.dataset.icon===card.dataset.icon){
        first.classList.add("matched");card.classList.add("matched");matches++;matchesOut.textContent=matches;first=null;spawn(4);
        if(matches===6)$("#matchResult").textContent="YOU MATCHED EVERYTHING. Suspiciously perfect. ♡";
      }else{
        lock=true;setTimeout(()=>{first.classList.remove("open");card.classList.remove("open");first.innerHTML="<span>?</span>";card.innerHTML="<span>?</span>";first=null;lock=false},650);
      }
    });
    grid.appendChild(card);
  });
}

function slot(){
  const button=$("#slotBtn");if(!button)return;
  button.addEventListener("click",()=>{
    const sets=POOKIE_DATA.compliments[Math.floor(Math.random()*POOKIE_DATA.compliments.length)];
    const [a,b,c]=sets;
    ["r1","r2","r3"].forEach((id,i)=>{const el=$("#"+id);if(el){el.classList.add("rolling");setTimeout(()=>{el.textContent=sets[i]||"♡";el.classList.remove("rolling")},350+i*170)}});
    setTimeout(()=>{$("#slotResult").textContent=`RESULT: ${a} ${b} ${c} — yep, still cute.`;spawn(10)},900);
  });
}

function court(){
  $$(".court-actions [data-verdict]").forEach(b=>b.addEventListener("click",()=>{$("#verdict").textContent=b.dataset.verdict;spawn(9)}));
}

function vault(){
  $$(".vault").forEach(card=>card.addEventListener("click",()=>{
    const open=card.classList.toggle("opened"),small=$("small",card);
    if(small)small.textContent=open?card.dataset.secret:"decrypt";spawn(open?5:1);
  }));
}

function final(){
  $("#hugFinal")?.addEventListener("click",()=>{$("#hugFinalOut").innerHTML="🫂 HUG RECEIVED.<br><small>court order: one more hug required.</small>";spawn(55)});
  const out=$("#reasonFinalOut"),btn=$("#reasonFinal");let i=0;
  btn?.addEventListener("click",()=>{out.textContent=POOKIE_DATA.reasons[i++%POOKIE_DATA.reasons.length];spawn(8)});
}

const page=document.body.dataset.page;
moodWhack();runner();wheel();match();slot();court();vault();final();
})();