"use strict";
const $=id=>document.getElementById(id);
const ABILITIES=[["Strength",15],["Dexterity",14],["Constitution",13],["Intelligence",11],["Wisdom",12],["Charisma",10]];
const DICE=[4,6,8,10,12,20,100];
const FIRST=["Wren","Bram","Sable","Tomas","Isolde","Fenwick","Marigold","Casimir","Odette","Rook","Alder","Seraphine","Hollis","Mira","Thorne","Elowen"];
const LAST=["Halloway","Thistledown","Emberfall","Ravensworth","Mossgrove","Ironhart","Valemont","Nightingale","Stonebridge","Wildmere","Ashdown","Fenrider"];
let selectedDie=20, rollCount=0;
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,isNaN(n)?lo:n));
const modifier=score=>Math.floor((score-10)/2);
const signed=n=>(n>=0?"+":"")+n;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

$("abilities").innerHTML=ABILITIES.map(([name,score],i)=>
 '<div class="ability"><label for="ab'+i+'">'+name+'</label>'+
 '<input id="ab'+i+'" type="number" min="1" max="30" value="'+score+'" data-ability="'+name+'">'+
 '<p class="mod" id="mod'+i+'"><span></span><small>modifier</small></p>'+
 '<button type="button" class="checkBtn no-print" data-i="'+i+'">Roll check</button></div>').join("");
const abilityInput=i=>$("ab"+i);

function renderModifiers(){
  ABILITIES.forEach((_,i)=>{
    const score=clamp(parseInt(abilityInput(i).value,10),1,30);
    $("mod"+i).querySelector("span").textContent=signed(modifier(score));
  });
  const dexMod=modifier(clamp(parseInt(abilityInput(1).value,10),1,30));
  $("initHint").textContent="Initiative often follows Dexterity — yours suggests "+signed(dexMod)+". Edit freely; your table, your rules.";
}
function renderHp(){
  let max=clamp(parseInt($("hpMax").value,10),1,999);
  let cur=clamp(parseInt($("hpCurrent").value,10),0,max);
  $("hpCurrent").value=cur;$("hpMax").value=max;
  const pct=Math.round(cur/max*100);
  $("hpFill").style.width=pct+"%";
  $("hpStatus").textContent=cur===0?"Down, but not forgotten — someone lend a hand!":
    pct<=25?"Bloodied and breathing hard ("+pct+"%).":
    pct<=60?"Scratched, standing, still smiling ("+pct+"%).":
    pct<100?"In fine fighting form ("+pct+"%).":"At full strength — ready for anything.";
}
function changeHp(delta){
  $("hpCurrent").value=clamp(parseInt($("hpCurrent").value,10)+delta,0,999);
  renderHp();save();
}

$("dieBtns").innerHTML=DICE.map(d=>'<button type="button" data-die="'+d+'" aria-pressed="'+(d===20)+'">d'+d+'</button>').join("");
document.querySelectorAll("[data-die]").forEach(b=>b.addEventListener("click",()=>{
  selectedDie=parseInt(b.dataset.die,10);
  document.querySelectorAll("[data-die]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
  $("bigDie").textContent=selectedDie;
}));
function roll(sides,mod,label){
  const face=1+Math.floor(Math.random()*sides);
  const total=face+mod;rollCount++;
  const die=$("bigDie");die.textContent=face;
  die.classList.remove("rolling");void die.offsetWidth;die.classList.add("rolling");
  const flair=sides===20&&face===20?" — a natural 20! The table erupts.":
              sides===20&&face===1?" — a natural 1. Oh no. Oh no no no.":"";
  $("rollDetail").innerHTML="<strong>"+esc(label)+":</strong> rolled "+face+" on a d"+sides+
    (mod?" "+signed(mod)+" modifier":"")+" = <strong>"+total+"</strong>"+flair;
  const li=document.createElement("li");
  li.innerHTML="<span>#"+rollCount+" · "+esc(label)+" (d"+sides+(mod?" "+signed(mod):"")+") → <strong>"+total+"</strong></span>"+
    '<span class="when">'+new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})+"</span>";
  $("rollLog").prepend(li);$("logEmpty").style.display="none";
  return total;
}
$("rollBtn").addEventListener("click",()=>roll(selectedDie,clamp(parseInt($("rollMod").value,10),-50,50),"Dice tray"));
document.querySelectorAll(".checkBtn").forEach(b=>b.addEventListener("click",()=>{
  const i=parseInt(b.dataset.i,10);
  const score=clamp(parseInt(abilityInput(i).value,10),1,30);
  selectedDie=20;
  document.querySelectorAll("[data-die]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.die==="20"?"true":"false"));
  roll(20,modifier(score),ABILITIES[i][0]+" check");
}));
$("clearLog").addEventListener("click",()=>{$("rollLog").innerHTML="";rollCount=0;$("logEmpty").style.display="block";});

$("hpMinus").addEventListener("click",()=>changeHp(-1));
$("hpPlus").addEventListener("click",()=>changeHp(1));
$("hpDamage").addEventListener("click",()=>changeHp(-Math.abs(parseInt($("hpAmount").value,10)||0)));
$("hpHeal").addEventListener("click",()=>changeHp(Math.abs(parseInt($("hpAmount").value,10)||0)));

$("randomName").addEventListener("click",()=>{
  $("charName").value=FIRST[Math.floor(Math.random()*FIRST.length)]+" "+LAST[Math.floor(Math.random()*LAST.length)];
  save();
});
$("rollStats").addEventListener("click",()=>{
  ABILITIES.forEach((_,i)=>{
    const dice=[0,0,0,0].map(()=>1+Math.floor(Math.random()*6)).sort((a,b)=>a-b);
    abilityInput(i).value=dice[1]+dice[2]+dice[3];   });
  renderModifiers();save();
  $("rollDetail").innerHTML="<strong>Ability scores rolled</strong> — four dice each, lowest dropped. The forge has spoken.";
});
$("resetSheet").addEventListener("click",()=>{
  if(!confirm("Start a fresh sheet? This clears the hero on this page."))return;
  $("charName").value="";$("charClass").value="";$("charLevel").value=1;
  $("hpCurrent").value=10;$("hpMax").value=10;$("armor").value=10;$("speed").value=30;$("initiative").value=0;
  ABILITIES.forEach((_,i)=>abilityInput(i).value=10);
  $("inventory").value="";$("notes").value="";
  renderModifiers();renderHp();save();$("charName").focus();
});
$("printBtn").addEventListener("click",()=>window.print());

const FIELDS=["charName","charClass","charLevel","hpCurrent","hpMax","armor","speed","initiative","inventory","notes"];
function save(){
  try{
    const data={};FIELDS.forEach(id=>data[id]=$(id).value);
    data.abilities=ABILITIES.map((_,i)=>abilityInput(i).value);
    localStorage.setItem("character-sheet-forge",JSON.stringify(data));
    $("saveNote").textContent="Saved on this device — your hero will be here when you return.";
  }catch(e){
    $("saveNote").textContent="This preview blocks saving, so print or copy your sheet before you leave.";
  }
}
function load(){
  try{
    const raw=localStorage.getItem("character-sheet-forge");
    if(!raw)return;
    const data=JSON.parse(raw);
    FIELDS.forEach(id=>{if(data[id]!=null)$(id).value=data[id];});
    if(Array.isArray(data.abilities))data.abilities.forEach((v,i)=>{if(abilityInput(i))abilityInput(i).value=v;});
    $("saveNote").textContent="Welcome back — your saved hero was restored from this device.";
  }catch(e){}
}
document.querySelectorAll("input,textarea").forEach(el=>el.addEventListener("input",()=>{
  renderModifiers();renderHp();save();
}));
load();renderModifiers();renderHp();
