const $=id=>document.getElementById(id);
const q=new URLSearchParams(location.search).get("pack");
const [name,list]=PACKS[q]||PACKS.all;
let i=0,right=0,points=0,zoom=1,sure=1;
const answers=[...$("answers").children],sureBtns=[...$("sure").children];
function setSure(n){sure=n;sureBtns.forEach((b,k)=>b.setAttribute("aria-pressed",k===n));}
function setZoom(z){
 const f=$("frame"),x=(f.scrollLeft+f.clientWidth/2)/zoom,y=(f.scrollTop+f.clientHeight/2)/zoom;
 zoom=Math.min(4,Math.max(1,z));
 $("photo").style.width=$("photo").style.height=zoom*100+"%";
 f.scrollLeft=x*zoom-f.clientWidth/2;f.scrollTop=y*zoom-f.clientHeight/2;
 $("level").textContent=zoom*100+"%";
}
function show(){
 const [file,caption]=CASES[list[i]];
 $("count").textContent=`Picture ${i+1} of ${list.length}`;$("points").textContent=`Points: ${points}`;
 $("photo").src=img(file);$("caption").textContent=`“${caption}”`;
 $("extra").textContent=$("result").textContent="";$("result").className="";$("next").hidden=true;
 answers.forEach(b=>b.disabled=false);sureBtns.forEach(b=>b.disabled=false);setSure(1);setZoom(1);
}
sureBtns.forEach((b,k)=>b.onclick=()=>setSure(k));
answers.forEach(b=>b.onclick=()=>{
 const c=CASES[list[i]],ok=b.dataset.a===c[2];
 const p=ok?[40,115,140][sure]:[0,-125,-300][sure];
 points+=p;if(ok)right++;
 $("result").className=ok?"good":"bad";
 $("result").textContent=`${ok?"Correct.":"Not quite."} ${c[5]} (${p>0?"+":""}${p} points)`;
 $("points").textContent=`Points: ${points}`;
 [...answers,...sureBtns].forEach(x=>x.disabled=true);
 $("next").textContent=i===list.length-1?"See my results":"Next picture";$("next").hidden=false;
});
$("next").onclick=()=>{
 if(++i<list.length){show();scrollTo(0,0);return;}
 $("game").innerHTML=`<div class="panel"><h2>You got ${right} out of ${list.length}, with ${points} points</h2><div class="row"><a class="button" href="${location.href}">Play again</a><a class="button gold" href="index.html">Choose another set</a></div></div>`;
};
$("in").onclick=()=>setZoom(zoom+.5);$("out").onclick=()=>setZoom(zoom-.5);
$("hintBtn").onclick=()=>$("extra").textContent=CASES[list[i]][3];
$("infoBtn").onclick=()=>$("extra").textContent=CASES[list[i]][4];
$("pack").textContent=name;show();
