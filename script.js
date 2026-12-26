// true yaparsan her kutu yalnızca Aralık ayında kendi gününde (veya sonrasında) açılır
const TARIH_KILIDI = false;

// ---- ÜRÜNLER: [ad, tip, renk, açıklama]  (burayı kendi ürünlerinle değiştir) ----
const URUNLER = [
 ["Génifique Ultimate Recovery Serum","serum","#2b3a67","Cilt bariyeri onarımına yönelik serum."],
 ["La Vie Est Belle Eau de Parfum","parfum","#dbe8f8","İris ve sıcak vanilya notaları."],
 ["L'Absolu Rouge Cream","ruj","#a3123a","Kremsi dokulu ikonik ruj."],
 ["Hypnôse Drama Mascara","maskara","#1c2541","Hacimli kirpikler için maskara."],
 ["Teint Idole Ultra Wear","serum","#d8ab88","Uzun süre kalıcı fondöten."],
 ["Bi-Facil Yeux","parfum","#5a9bd8","Çift fazlı göz makyajı temizleyici."],
 ["Lash Idôle Mascara","maskara","#3b4a75","Kirpiklere uzunluk veren maskara."],
 ["Absolue Longevity MD Cream","krem","#c5d3e8","Yaşlanma belirtilerine yönelik lüks krem."],
 ["Idôle Eau de Parfum","parfum","#c9d6ea","Modern çiçeksi koku."],
 ["L'Absolu Rouge Drama Matte","ruj","#7c0f2e","Yoğun renkli mat ruj."],
 ["Rénergie Cream","krem","#6c86bd","Sıkılık veren bakım kremi."],
 ["Hypnôse Stylo","ruj","#23305c","Göz kalemi."],
 ["Clarifique","parfum","#a9cdec","Aydınlık görünüm için bakım losyonu."],
 ["Monsieur Big Mascara","maskara","#14182b","Yoğun hacim veren maskara."],
 ["Juicy Tubes Lip Gloss","tup","#d98ba6","Parlak dudak parlatıcısı."],
 ["La Nuit Trésor","parfum","#3a2352","Gece için yoğun koku."],
 ["Hydra Zen","krem","#b7e0e6","Yatıştırıcı nemlendirici."],
 ["Hypnôse Eye Palette","palet","#27335f","Göz farı paleti."],
 ["Cils Booster","maskara","#dfe7f5","Maskara öncesi kirpik bazı."],
 ["Miracle Eau de Parfum","parfum","#f0cdd8","Ferah çiçeksi koku."],
 ["Teint Idole Setting Powder","pudra","#ecd5c2","Makyajı sabitleyen pudra."],
 ["Idôle Lip Juicy Treat","oje","#a83f68","Işıltılı dudak bakımı."],
 ["Lash Idôle Curl Goddess","maskara","#4a3b73","Kıvrım ve hacim veren maskara."],
 ["La Vie Est Belle Vanille Nude","parfum","#ead9c4","Vanilya ve kremsi misk notaları."],
 ["La Vie Est Belle L'Elixir","parfum","#8d1f48","25. günün yıldızı."]
];

// ---- Ürün çizimleri (SVG) ----
const A = "#cfe0f5", K = "#2b2b38";
const CIZIM = {
 ruj:c=>`<rect x="33" y="62" width="34" height="50" rx="3" fill="${K}"/><rect x="36" y="45" width="28" height="18" fill="${A}"/><path d="M39 45V20q0-6 6-8l16-6v39z" fill="${c}"/>`,
 serum:c=>`<rect x="43" y="6" width="14" height="24" rx="7" fill="${K}"/><rect x="36" y="28" width="28" height="12" fill="${A}"/><rect x="24" y="40" width="52" height="72" rx="14" fill="${c}"/><rect x="34" y="60" width="32" height="30" rx="3" fill="#fff" opacity=".85"/>`,
 tup:c=>`<path d="M24 10h52l-9 86H33z" fill="${c}"/><rect x="35" y="96" width="30" height="18" rx="3" fill="${A}"/><circle cx="50" cy="48" r="13" fill="#fff" opacity=".85"/>`,
 parfum:c=>`<circle cx="50" cy="20" r="14" fill="${A}"/><rect x="42" y="30" width="16" height="12" fill="${K}"/><path d="M30 42h40l14 22v36l-12 14H28L16 100V64z" fill="${c}"/><path d="M26 66l10-15v54L26 96z" fill="#fff" opacity=".45"/>`,
 oje:c=>`<rect x="39" y="6" width="22" height="50" rx="5" fill="${K}"/><rect x="24" y="54" width="52" height="58" rx="18" fill="${c}"/><path d="M33 68v30" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`,
 pudra:c=>`<circle cx="50" cy="62" r="44" fill="${A}"/><circle cx="50" cy="62" r="34" fill="${c}"/><path d="M28 52q12-22 36-14" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>`,
 krem:c=>`<rect x="18" y="34" width="64" height="24" rx="6" fill="${A}"/><rect x="14" y="56" width="72" height="50" rx="16" fill="${c}"/><rect x="30" y="68" width="40" height="22" rx="4" fill="#fff" opacity=".85"/>`,
 mum:c=>`<path d="M50 6q16 22 0 32-16-10 0-32z" fill="#ffb13d"/><path d="M50 36v12" stroke="${K}" stroke-width="3"/><rect x="22" y="46" width="56" height="66" rx="10" fill="${c}"/><rect x="22" y="70" width="56" height="18" fill="${A}"/>`,
 maskara:c=>`<rect x="26" y="34" width="22" height="80" rx="7" fill="${c}"/><rect x="26" y="50" width="22" height="7" fill="${A}"/><rect x="62" y="4" width="14" height="38" rx="5" fill="${A}"/><path d="M69 42v70" stroke="${K}" stroke-width="4"/><path d="M60 76h18M60 84h18M60 92h18M60 100h18M60 108h18" stroke="${K}" stroke-width="3"/>`,
 palet:c=>`<rect x="6" y="28" width="88" height="68" rx="9" fill="${c}"/><g stroke="${A}" stroke-width="3"><circle cx="30" cy="50" r="13" fill="#f3d7c2"/><circle cx="68" cy="50" r="13" fill="#d99a8b"/><circle cx="30" cy="77" r="13" fill="#cfe0f5"/><circle cx="68" cy="77" r="13" fill="#5c3550"/></g>`,
 firca:c=>`<path d="M30 40Q28 8 50 4q22 4 20 36z" fill="${c}"/><rect x="34" y="40" width="32" height="18" fill="${A}"/><path d="M39 58h22l-6 56h-10z" fill="${K}"/>`,
 maske:c=>`<rect x="14" y="10" width="72" height="104" rx="8" fill="${c}"/><path d="M50 30c30 0 30 70 0 70S20 30 50 30z" fill="#fff"/><g fill="${c}"><ellipse cx="39" cy="56" rx="7" ry="4"/><ellipse cx="61" cy="56" rx="7" ry="4"/><ellipse cx="50" cy="81" rx="9" ry="4"/></g>`
};
const svg = i => `<svg viewBox="0 0 100 120" aria-hidden="true">${CIZIM[URUNLER[i][1]](URUNLER[i][2])}</svg>`;

// ---- Kutu renkleri, şekilleri ve karışık numara yerleşimi ----
const RENKLER = [["#f4f8ff","#1e3a6e"],["#a9c8ee","#0f1c3a"],["#5f7fb8","#fff"],["#2d6470","#fff"],["#d5dce8","#1a2a4a"],["#8b86c4","#fff"]];
const SEKILLER = ["r:999px 999px 8px 8px","r:10px","r:50%","c:polygon(14% 0,86% 0,100% 14%,100% 86%,86% 100%,14% 100%,0 86%,0 14%)","r:40% 8px","r:8px 40%","c:polygon(50% 0,100% 16%,100% 100%,0 100%,0 16%)"];
const NUMARALAR = [7,19,2,25,11,4,16,9,22,13,1,18,5,24,10,3,15,21,8,17,12,23,6,20,14];
const ALANLAR = "abcdefghijklmnopqrstuvwxy";

const $ = id => document.getElementById(id);
const bekle = ms => new Promise(r => setTimeout(r, ms));
let acilanlar = [];          // açık çekmeceler, açılma sırasıyla
let toplanan = new Set();    // rafa giren ürünler
let mesgul = false, sonOdak = null;
const kutular = [];

try {
  const k = JSON.parse(localStorage.getItem("lancomeKisSatosu"));
  if (k) { acilanlar = k.a; toplanan = new Set(k.t); }
} catch (e) {}
const kaydet = () => { try { localStorage.setItem("lancomeKisSatosu", JSON.stringify({a:acilanlar, t:[...toplanan]})); } catch (e) {} };

NUMARALAR.forEach((no, sira) => {
  const [renk, yazi] = RENKLER[sira % RENKLER.length];
  const sekil = SEKILLER[sira % SEKILLER.length];
  const b = document.createElement("button");
  b.className = "kutu";
  b.style.gridArea = ALANLAR[sira];
  b.style.setProperty("--renk", renk);
  b.style.setProperty("--yazi", yazi);
  b.style.setProperty("--" + sekil[0], sekil.slice(2));
  b.innerHTML = `<span class="ic">${svg(no-1)}</span><span class="on">${no}</span>`;
  b.style.setProperty("--g", (sira*7 % 25) * .24 + "s");
  b.onclick = () => tikla(no);
  kutular[no] = b;
  $("izgara").appendChild(b);
});

function ciz() {
  for (let n = 1; n <= 25; n++) {
    const acik = acilanlar.includes(n);
    kutular[n].classList.toggle("cekik", acik);
    kutular[n].setAttribute("aria-label", n + ". çekmeceyi " + (acik ? "kapat" : "aç"));
  }
  $("raf").innerHTML = URUNLER.map((u, i) => toplanan.has(i+1)
    ? `<button title="${u[0]}" aria-label="${u[0]}" data-no="${i+1}">${svg(i)}</button>`
    : `<span>${i+1}</span>`).join("");
  $("sayac").textContent = toplanan.size + "/25";
  $("geriKapat").disabled = mesgul || !acilanlar.length;
}

async function tikla(no) {
  if (mesgul) return;
  if (acilanlar.includes(no)) {            // açık çekmeceye tekrar basınca kapanır
    SES.kapat(); acilanlar = acilanlar.filter(n => n !== no);
    kaydet(); ciz(); return;
  }
  const bugun = new Date();
  if (TARIH_KILIDI && !(bugun.getMonth() === 11 && bugun.getDate() >= no)) {
    SES.kilitli(); kutular[no].animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}], 250);
    return;
  }
  acilanlar.push(no); toplanan.add(no); kaydet(); ciz();
  mesgul = true;
  SES.cekmece(); isilda(kutular[no]);
  await bekle(600);                        // önce çekmece açılsın, sonra ürün çıksın
  mesgul = false; ciz();
  goster(no);
}

let sonNo = 0;
function goster(no) {
  sonNo = no;
  const u = URUNLER[no-1];
  sonOdak = document.activeElement;
  $("gun").textContent = no + ". gün";
  $("resim").innerHTML = svg(no-1);
  $("ad").textContent = u[0];
  $("aciklama").textContent = u[3];
  $("perde").hidden = false;
  SES.surpriz(); setTimeout(() => isilda($("resim"), 60), 300);
  $("tamam").focus();
}
function gizle() { if ($("perde").hidden) return; $("perde").hidden = true; isilda($("raf").querySelector('[data-no="' + sonNo + '"]'), 18); sonOdak && sonOdak.focus && sonOdak.focus(); }
$("tamam").onclick = gizle;
$("perde").onclick = e => { if (e.target === $("perde")) gizle(); };
addEventListener("keydown", e => { if (e.key === "Escape") gizle(); });
$("raf").onclick = e => { const b = e.target.closest("button"); if (b) goster(+b.dataset.no); };

// ---- Sesler (dosya gerekmez, tarayıcıda üretilir) ----
let ses = true, ac = null;
function nota(frekans, gecikme = 0, sure = .5, guc = .12, tip = "sine", bitis = frekans) {
  if (!ses) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const t = ac.currentTime + gecikme, o = ac.createOscillator(), g = ac.createGain();
    o.type = tip;
    o.frequency.setValueAtTime(frekans, t);
    o.frequency.exponentialRampToValueAtTime(bitis, t + sure);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(guc, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + sure);
    o.connect(g).connect(ac.destination);
    o.start(t); o.stop(t + sure);
  } catch (e) {}
}
const SES = {
  kapi:     () => { nota(90, 0, 1.1, .08, "sawtooth", 140); [523,659,784,1047].forEach((f,i) => nota(f, .7 + i*.14, .9)); },
  cekmece:  () => { nota(180, 0, .28, .14, "triangle", 420); nota(120, .28, .1, .1, "square"); },
  surpriz:  () => [1047,1319,1568,2093,2637].forEach((f,i) => nota(f, i*.08, .7, .08)),
  kapat:    () => nota(300, 0, .18, .12, "triangle", 110),
  kilitli:  () => nota(140, 0, .25, .1, "square")
};
$("sesDugme").onclick = () => {
  ses = !ses;
  $("sesDugme").textContent = ses ? "🔊 Ses açık" : "🔇 Ses kapalı";
  $("sesDugme").setAttribute("aria-pressed", ses);
  nota(880, 0, .2);
};

// ---- Işıltı parçacıkları ----
const isik = $("isilti"), y = isik.getContext("2d");
const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
let yildizlar = [], ciziliyor = false;
function isilda(el, adet = 28) {
  if (azHareket || !el) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < adet; i++) {
    const aci = Math.random()*Math.PI*2, hiz = Math.random()*3.5 + 1;
    yildizlar.push({x:r.left + r.width/2, y:r.top + r.height/2, dx:Math.cos(aci)*hiz, dy:Math.sin(aci)*hiz - 1,
      b:Math.random()*7 + 3, omur:1, renk:["#ffffff","#cfe6ff","#d9ccff"][i%3]});
  }
  if (!ciziliyor) { ciziliyor = true; requestAnimationFrame(isiltiCiz); }
}
function isiltiCiz() {
  isik.width = innerWidth; isik.height = innerHeight;
  yildizlar = yildizlar.filter(p => (p.omur -= .016) > 0);
  for (const p of yildizlar) {
    p.x += p.dx; p.y += p.dy; p.dx *= .97; p.dy = p.dy*.97 + .05;
    const b = p.b * p.omur;
    y.globalAlpha = p.omur; y.fillStyle = p.renk; y.shadowColor = p.renk; y.shadowBlur = 8;
    y.beginPath();                              // dört köşeli yıldız
    y.moveTo(p.x, p.y - b*1.6); y.quadraticCurveTo(p.x, p.y, p.x + b*1.6, p.y);
    y.quadraticCurveTo(p.x, p.y, p.x, p.y + b*1.6); y.quadraticCurveTo(p.x, p.y, p.x - b*1.6, p.y);
    y.quadraticCurveTo(p.x, p.y, p.x, p.y - b*1.6);
    y.fill();
  }
  if (yildizlar.length) requestAnimationFrame(isiltiCiz); else ciziliyor = false;
}

// ---- Kapılar ----
function kapilar(ac) {
  $("sahne").classList.toggle("acik", ac);
  $("izgara").inert = !ac;
  $("kanatSol").tabIndex = $("kanatSag").tabIndex = ac ? -1 : 0;
  $("kapiKapat").disabled = !ac;
}
["kanatSol","kanatSag","kapiYazi"].forEach(id => $(id).onclick = () => { SES.kapi(); kapilar(true); setTimeout(() => isilda($("sahne"), 70), 700); });

// Son açılandan ilk açılana doğru tek tek kapat
async function geriKapat() {
  mesgul = true; ciz();
  while (acilanlar.length) { acilanlar.pop(); SES.kapat(); kaydet(); ciz(); await bekle(220); }
  mesgul = false; ciz();
}
$("geriKapat").onclick = geriKapat;
$("kapiKapat").onclick = async () => {
  if (mesgul) return;
  if (acilanlar.length) { await geriKapat(); await bekle(500); }
  SES.kapat(); kapilar(false);
};

kapilar(false);
ciz();

// ---- Kar yağışı ----
const tuval = $("kar"), x = tuval.getContext("2d");
const taneler = Array.from({length:110}, () => ({x:Math.random(), y:Math.random(), r:Math.random()*2.4+.6, h:Math.random()*.0012+.0005}));
function yagdir(t) {
  if (tuval.width !== innerWidth || tuval.height !== innerHeight) { tuval.width = innerWidth; tuval.height = innerHeight; }
  x.clearRect(0, 0, tuval.width, tuval.height);
  x.fillStyle = "#ffffffcc";
  for (const k of taneler) {
    k.y = (k.y + k.h) % 1;
    x.beginPath();
    x.arc(k.x*tuval.width + Math.sin(t/900 + k.r*9)*12, k.y*tuval.height, k.r, 0, 7);
    x.fill();
  }
  requestAnimationFrame(yagdir);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(yagdir);
