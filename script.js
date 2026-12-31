const chapters = [
  {
    eyebrow: "A NOTE FOR YOU",
    title: "Haiiii, Ririiii!",
    photo: "assets/foto1.jpg",
    alt: "Foto untuk pesan pembuka",
    text: "haiiii ririiii!! 🎀\n\nselamaaaat tahuuun baruuuu yaaaaa ga kerasa bangettt kita udah masuk ke tahun yang baruuu. akuuu mauu bilang makasiii karena udah jadi salah satu orang yang bikin hari-hari akuuu lebih berwarnaaa. mungkin buat kamuuu beberapa hal yang kita lewatin biasa ajaaa, tapii buat akuuu ada banyak hal kecil yang bakal tetep akuuu ingettt.",
    sign: "a little note, just for you ♡"
  },
  {
    eyebrow: "THINGS I APPRECIATE",
    title: "Tentang kamuuu",
    photo: "assets/foto2.jpg",
    alt: "Foto untuk pesan kedua",
    text: "ririiii, akuuu gatau harus mulai dari manaaa, tapii akuuu senenggg bisa kenal sama kamuuu. ada banyak hal dari kamuuu yang bikin akuuu nyaman, mulai dari cara kamuuu ngobrol, cerita-cerita random, sampai hal kecil yang mungkin kamuuu sendiri ga sadarrr.\n\nakuuu harap kamuuu ga pernah ngerasa kalau keberadaan kamuuu itu ga berarti. karenaa tanpa kamuuu sadari, kamuuu udah jadi bagian dari beberapa hari yang akuuu syukuriiii.",
    sign: "you make days feel softer ♡"
  },
  {
    eyebrow: "A WISH FOR 2027",
    title: "Buat tahun baruuu",
    photo: "assets/foto3.jpg",
    alt: "Foto untuk pesan ketiga",
    text: "di tahun yang baruuu iniii, akuuu berharap semogaaa banyak hal baik dateng ke hidup kamuuu. semogaaa apa yang selama ini kamuuu usahain bisa tercapai satu per satuuu. kalau nanti ada hari yang berattt, jangan terlalu keras sama diri sendiriii yaaaa.\n\nsemogaaa kamuuu selalu punya alasan buat tersenyum, punya banyak cerita menyenangkan, dan dikelilingi orang-orang yang tulus sama kamuuu. jangan lupa bahagiaaa, ririiii!!",
    sign: "you deserve good things ♡"
  },
  {
    eyebrow: "ONE LAST THING",
    title: "Happy New Yearrr!",
    photo: "assets/foto4.jpg",
    alt: "Foto untuk pesan penutup",
    text: "sekali lagiii, happy new yearrrrr ririiii!! 🎀\n\nmakasiii udah jadi bagian dari cerita di tahun iniii. akuuu gatau tahun depan bakal bawa cerita seperti apaaa, tapii akuuu berharap masih ada banyak kesempatan buat ngobrol, bercanda, dan bikin kenangan bareng kamuuu.\n\nsemogaaa tahun 2027 jadi tahun yang baik buat kamuuu. tetap jadi riri yang akuuu kenalll, jangan kehilangan senyum kamuuu, dan jangan lupa kalau kamuuu pantes dapetin banyak hal baikkkk.\n\nHAPPY NEW YEAR 2027, RIRIIII 💗",
    sign: "with warm wishes, always ♡"
  }
];

const opening = document.getElementById("opening");
const messages = document.getElementById("messages");
const ending = document.getElementById("ending");
const envelope = document.getElementById("envelopeWrap");
const openBtn = document.getElementById("openBtn");
const music = document.getElementById("bgMusic");
let current = 0;
let typingTimer = null;

function showScreen(screen) {
  [opening, messages, ending].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}
function startMusic() {
  music.volume = 0.35;
  music.play().catch(() => {});
}
function typeText(text) {
  clearInterval(typingTimer);
  const target = document.getElementById("messageText");
  target.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    target.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(typingTimer);
  }, 18);
}
function renderChapter(index) {
  current = index;
  const item = chapters[index];
  const card = document.getElementById("messageCard");
  card.classList.remove("card-in");
  void card.offsetWidth;
  card.classList.add("card-in");
  document.getElementById("chapterLabel").textContent = `${String(index + 1).padStart(2,"0")} / 04`;
  document.getElementById("progressFill").style.width = `${(index + 1) * 25}%`;
  document.getElementById("messageEyebrow").textContent = item.eyebrow;
  document.getElementById("messageTitle").textContent = item.title;
  document.getElementById("messagePhoto").src = item.photo;
  document.getElementById("messagePhoto").alt = item.alt;
  document.getElementById("messageSignature").textContent = item.sign;
  document.getElementById("backBtn").disabled = index === 0;
  document.getElementById("nextBtn").innerHTML = index === chapters.length - 1 ? "Selesai <span>♡</span>" : 'Pesan berikutnya <span>→</span>';
  document.getElementById("dots").innerHTML = chapters.map((_,i) => `<span class="dot ${i===index?"active":""}"></span>`).join("");
  typeText(item.text);
}
function begin() {
  envelope.classList.add("opened");
  startMusic();
  setTimeout(() => { showScreen(messages); renderChapter(0); }, 650);
}
openBtn.addEventListener("click", begin);
envelope.addEventListener("click", begin);
document.getElementById("backBtn").addEventListener("click", () => { if(current>0) renderChapter(current-1); });
document.getElementById("nextBtn").addEventListener("click", () => {
  if(current < chapters.length-1) renderChapter(current+1);
  else { clearInterval(typingTimer); showScreen(ending); launchFireworks(); }
});
document.getElementById("replayBtn").addEventListener("click", () => { showScreen(messages); renderChapter(0); });
function makePetal() {
  const p = document.createElement("i");
  p.className = "petal";
  p.style.left = Math.random()*100+"vw";
  p.style.setProperty("--drift", (Math.random()*160-80)+"px");
  p.style.animationDuration = (7+Math.random()*7)+"s";
  p.style.transform = `rotate(${Math.random()*180}deg)`;
  document.getElementById("petals").appendChild(p);
  setTimeout(()=>p.remove(),15000);
}
setInterval(makePetal, 650);
function launchFireworks() {
  const area = document.getElementById("fireworks");
  area.innerHTML = "";
  for(let burst=0;burst<12;burst++){
    const cx=10+Math.random()*80, cy=12+Math.random()*70;
    for(let n=0;n<12;n++){
      const s=document.createElement("i"); s.className="spark";
      s.style.left=cx+"%"; s.style.top=cy+"%";
      const a=(Math.PI*2*n)/12, d=35+Math.random()*65;
      s.style.setProperty("--x",Math.cos(a)*d+"px");
      s.style.setProperty("--y",Math.sin(a)*d+"px");
      s.style.animationDelay=(Math.random()*1.5)+"s";
      area.appendChild(s);
    }
  }
}
