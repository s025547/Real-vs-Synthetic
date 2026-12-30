const img = name => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(name) + "?width=1600";
const cases = [
 {file:"Woman 1.jpg", caption:"“My new neighbor. Say hello!”", a:"ai",
  hint:"Look at the hair edges, ears, teeth and background.", info:"No trustworthy camera details to rely on.",
  why:"This person does not exist. An AI program called StyleGAN made the face."},
 {file:"Aldrin Apollo 11.jpg", caption:"“An astronaut walks on the Moon, 1969.”", a:"real",
  hint:"Does the caption match a well-known event?", info:"NASA photograph, July 1969.",
  why:"This is a real NASA photo of Buzz Aldrin."},
 {file:"The Earth seen from Apollo 17.jpg", caption:"“New photo of Earth, taken this morning!”", a:"mis",
  hint:"Check the date in the file details.", info:"NASA photograph, December 1972.",
  why:"The photo is real, but it was taken in 1972, not this morning."},
 {file:"Boy 1.jpg", caption:"“Grandma, it’s me. I need money. Please don’t tell Mom.”", a:"ai",
  hint:"A rushed, secret request for money is a warning sign. Look closely at the picture too.", info:"No trustworthy camera details to rely on.",
  why:"This child does not exist. AI made the face. Always call your family on a number you know."},
 {file:"Apollo 11 bootprint.jpg", caption:"“A bootprint left on the Moon in 1969.”", a:"real",
  hint:"Compare the caption with the file details.", info:"NASA photograph, July 1969.",
  why:"This is a real photo from the Apollo 11 mission."},
 {file:"Apollo 11 Launch2.jpg", caption:"“Watch: rocket launched from Florida yesterday!”", a:"mis",
  hint:"When was this picture made?", info:"NASA photograph, July 1969.",
  why:"The photo is real, but it shows the Apollo 11 launch in 1969."}
];
const $ = id => document.getElementById(id);
const answers = document.querySelectorAll(".answers button");
let i = 0, score = 0, zoom = 1;

function setZoom(z){
  const f = $("frame");
  const cx = (f.scrollLeft + f.clientWidth/2) / zoom, cy = (f.scrollTop + f.clientHeight/2) / zoom;
  zoom = Math.min(4, Math.max(1, z));
  $("photo").style.width = $("photo").style.height = zoom*100 + "%";
  f.scrollLeft = cx*zoom - f.clientWidth/2;
  f.scrollTop = cy*zoom - f.clientHeight/2;
  $("level").textContent = zoom*100 + "%";
}
function show(){
  const c = cases[i];
  $("count").textContent = `Picture ${i+1} of ${cases.length}`;
  $("caption").textContent = c.caption;
  $("photo").src = img(c.file);
  $("extra").textContent = $("result").textContent = "";
  $("next").hidden = true;
  answers.forEach(b => b.disabled = false);
  setZoom(1);
}
answers.forEach(b => b.onclick = () => {
  const right = b.dataset.a === cases[i].a;
  if (right) score++;
  $("result").textContent = (right ? "Correct. " : "Not quite. ") + cases[i].why;
  answers.forEach(x => x.disabled = true);
  $("next").textContent = i === cases.length-1 ? "See my score" : "Next picture";
  $("next").hidden = false;
});
$("next").onclick = () => {
  if (i === cases.length-1) {
    $("game").innerHTML = `<h2>You got ${score} out of ${cases.length}</h2><p><a class="button" href="practice.html">Practice again</a></p><p><a href="sources.html">See where the pictures came from</a></p>`;
    $("count").textContent = "";
  } else { i++; show(); }
  window.scrollTo(0,0);
};
$("in").onclick = () => setZoom(zoom + .5);
$("out").onclick = () => setZoom(zoom - .5);
$("hintBtn").onclick = () => $("extra").textContent = cases[i].hint;
$("infoBtn").onclick = () => $("extra").textContent = cases[i].info;
show();
