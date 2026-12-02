/* Hurufa Landing Page | hurufa.com | t.me/hurufacom */
(function(){
var JUMLAH_DAUN = 9;

var wadahLuar = document.getElementById("hlpw");
var akar = document.getElementById("hlp");
if(!akar || !wadahLuar) return;

/* ===== daun berjatuhan ===== */
var WARNA_DAUN = ["#86efac","#4ade80","#a3e635","#bef264","#fcd34d","#fdba74"];
var lapisan = document.getElementById("hlp-daun");
function acak(a,b){ return a + Math.random()*(b-a); }
if(lapisan){
  for(var n=0;n<JUMLAH_DAUN;n++){
    var w = WARNA_DAUN[n % WARNA_DAUN.length];
    var uk = Math.round(acak(14,24));
    var t = acak(16,26);
    var d = document.createElement("span");
    d.className = "hlp-leaf";
    d.style.setProperty("--x", acak(-5,92).toFixed(1) + "%");
    d.style.setProperty("--t", t.toFixed(1) + "s");
    d.style.setProperty("--dl", (-acak(0,t)).toFixed(1) + "s");
    d.style.setProperty("--w", Math.round(acak(50,140)) + "px");
    d.style.setProperty("--s", acak(2.6,4.2).toFixed(1) + "s");
    d.innerHTML = '<i><svg width="' + uk + '" height="' + uk + '" viewBox="0 0 24 24"><path d="M12 2C6 6 4 13 7 21c7-1 12-7 11-16-2-1-4-2-6-3z" fill="' + w + '"/><path d="M8 20C10 14 13 9 16 5" stroke="rgba(0,0,0,.18)" stroke-width="1.2" fill="none"/></svg></i>';
    lapisan.appendChild(d);
  }
}

/* ===== carousel ===== */
var semuaCar = akar.querySelectorAll(".hlp-car");
for(var c=0;c<semuaCar.length;c++){ pasangCarousel(semuaCar[c]); }

function pasangCarousel(car){
  var track = car.querySelector(".hlp-track");
  var slides = track.querySelectorAll(".hlp-slide");
  var dotsWadah = car.querySelector(".hlp-dots");
  if(!slides.length) return;
  var dots = [];
  for(var i=0;i<slides.length;i++){
    var b = document.createElement("button");
    b.setAttribute("aria-label","Slide " + (i+1));
    b.setAttribute("type","button");
    (function(k){ b.addEventListener("click", function(){ ke(k); jeda(); }); })(i);
    dotsWadah.appendChild(b);
    dots.push(b);
  }
  function posisi(){
    if(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) return slides.length - 1;
    var terbaik = 0, min = 1e9;
    for(var i=0;i<slides.length;i++){
      var jarak = Math.abs(slides[i].offsetLeft - slides[0].offsetLeft - track.scrollLeft);
      if(jarak < min){ min = jarak; terbaik = i; }
    }
    return terbaik;
  }
  function tandai(){
    var p = posisi();
    for(var i=0;i<dots.length;i++) dots[i].className = (i === p) ? "hlp-on" : "";
  }
  function ke(i){
    track.scrollTo({left: slides[i].offsetLeft - slides[0].offsetLeft, behavior:"smooth"});
  }
  var tunda = null;
  track.addEventListener("scroll", function(){
    if(tunda) clearTimeout(tunda);
    tunda = setTimeout(tandai, 80);
  });
  tandai();

  /* geser otomatis (hanya carousel yang punya data-auto) */
  var jeda_sampai = 0;
  function jeda(){ jeda_sampai = Date.now() + 9000; }
  track.addEventListener("touchstart", jeda, {passive:true});
  track.addEventListener("pointerdown", jeda);
  track.addEventListener("wheel", jeda, {passive:true});
  var auto = parseInt(car.getAttribute("data-auto"), 10);
  if(auto > 0){
    setInterval(function(){
      if(Date.now() < jeda_sampai) return;
      ke((posisi() + 1) % slides.length);
    }, auto);
  }
}

/* ===== bagian muncul pelan saat digulir ===== */
if("IntersectionObserver" in window){
  akar.className += " hlp-js";
  var pengamat = new IntersectionObserver(function(isi){
    for(var i=0;i<isi.length;i++){
      if(isi[i].isIntersecting){
        isi[i].target.className += " hlp-tampil";
        pengamat.unobserve(isi[i].target);
      }
    }
  }, {root: wadahLuar, threshold: 0.12});
  var muncul = akar.querySelectorAll(".hlp-muncul");
  for(var m=0;m<muncul.length;m++) pengamat.observe(muncul[m]);
}

/* ===== tautan # di dalam halaman: gulir di dalam wadah layar penuh ===== */
akar.addEventListener("click", function(e){
  var el = e.target;
  while(el && el !== akar && el.tagName !== "A") el = el.parentNode;
  if(!el || el.tagName !== "A") return;
  var h = el.getAttribute("href") || "";
  if(h.charAt(0) === "#" && h.length > 1){
    var tuju = document.getElementById(h.slice(1));
    if(tuju){ e.preventDefault(); tuju.scrollIntoView({behavior:"smooth", block:"start"}); }
  }
});
})();
