const $=id=>document.getElementById(id);
const ORDER=["woman","fox","earth","skeleton","aldrin","boy","falls","puffin","knit","launch","bear","boot"];
const LABEL={real:"Real",ai:"Made by AI",mis:"Real photo, false caption"};
let i,score,zoom,done;
function start(){i=0;score=0;done=[];$("intro").hidden=true;$("game").hidden=false;show();}
function rail(){return `<ol class="rail" aria-label="Progress">${ORDER.map((_,k)=>`<li class="${k<done.length?(done[k]?"good":"bad"):k===i?"now":""}">${k+1}</li>`).join("")}</ol>`;}
function show(){
 const [file,caption,,hint,info]=CASES[ORDER[i]];
 $("game").innerHTML=`<div id="rail">${rail()}</div>
 <h2 tabindex="-1" id="step">Step ${i+1} of ${ORDER.length}</h2>
 <div class="split enter"><figure><div id="frame" tabindex="0" aria-label="Picture. Scroll to move when zoomed."><img id="photo" src="${img(file)}" alt="Picture to judge"></div>
 <figcaption id="source">Source: Wikimedia Commons</figcaption>
 <div class="row"><button class="alt" id="out">Zoom out</button><button class="alt" id="in">Zoom in</button><span id="level">100%</span></div></figure>
 <div class="panel"><p id="caption">“${caption}”</p>
 <div class="row"><button class="alt" id="hintBtn">Hint</button><button class="alt" id="infoBtn">Photo info</button></div><p id="extra" aria-live="polite"></p>
 <div class="stack">${Object.entries(LABEL).map(([k,v])=>`<button class="answer ${k}" data-a="${k}">${v}</button>`).join("")}</div>
 <div id="result" aria-live="polite"></div><button id="next" hidden>${i===ORDER.length-1?"See my score":"Next step"}</button></div></div>`;
 zoom=1;
 $("in").onclick=()=>setZoom(zoom+.5);$("out").onclick=()=>setZoom(zoom-.5);
 $("hintBtn").onclick=()=>$("extra").textContent=hint;
 $("infoBtn").onclick=()=>$("extra").textContent=info;
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>answer(b.dataset.a));
 $("next").onclick=()=>{++i<ORDER.length?show():finish();};
 scrollTo({top:0,behavior:"instant"});$("step").focus({preventScroll:true});
}
function setZoom(z){
 const f=$("frame"),x=(f.scrollLeft+f.clientWidth/2)/zoom,y=(f.scrollTop+f.clientHeight/2)/zoom;
 zoom=Math.min(4,Math.max(1,z));
 $("photo").style.width=$("photo").style.height=zoom*100+"%";
 f.scrollLeft=x*zoom-f.clientWidth/2;f.scrollTop=y*zoom-f.clientHeight/2;
 $("level").textContent=zoom*100+"%";
}
function answer(a){
 const [file,,correct,,,why]=CASES[ORDER[i]],ok=a===correct;
 if(ok)score++;done.push(ok);$("rail").innerHTML=rail();
 document.querySelectorAll(".answer").forEach(b=>b.disabled=true);
 $("result").className=ok?"good":"bad";
 $("result").textContent=`${ok?"Correct.":"Not quite. Answer: "+LABEL[correct]+"."} ${why}`;
 $("source").innerHTML=`Source: <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ","_"))}">${file}</a>, Wikimedia Commons`;
 $("next").hidden=false;
}
function finish(){
 $("game").innerHTML=`<div class="screen"><h2>You got ${score} out of ${ORDER.length}</h2><p>Remember: pause, zoom in and check before you share.</p><div class="row"><button id="again">Play again</button><a class="button alt" href="index.html">Read the tips</a></div></div>`;
 $("again").onclick=start;scrollTo(0,0);
}
$("startBtn").onclick=start;
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>{$("game").hidden=true;$("intro").hidden=false;});

// drifting field of light that follows the pointer
const c=$("bg"),x=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let W,H,mx=0,my=0;
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;if(still)draw(0);};
function draw(t){
 x.fillStyle="#000";x.fillRect(0,0,W,H);x.globalCompositeOperation="lighter";
 ["#0b3cff","#7a12d6","#007d8a"].forEach((col,k)=>{
  const px=W*(.5+.35*Math.sin(t/7000+k*2))+mx*(k+1)*20,py=H*(.5+.35*Math.cos(t/9000+k*2))+my*(k+1)*20,r=Math.max(W,H)*.45;
  const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,col+"88");g.addColorStop(1,col+"00");
  x.fillStyle=g;x.fillRect(0,0,W,H);
 });
 x.fillStyle="#ffffff99";
 for(let n=0;n<90;n++){const s=1+n%3;x.fillRect((n*137+t*s/90+mx*s*15)%W,(n*89+t*s/160+my*s*15)%H,s,s);}
 x.globalCompositeOperation="source-over";
 if(!still)requestAnimationFrame(draw);
}
addEventListener("pointermove",e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;});
addEventListener("resize",size);size();if(!still)requestAnimationFrame(draw);
