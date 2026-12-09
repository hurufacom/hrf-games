/* juz30-v1.js | hurufa.com | t.me/hurufacom | skrip halaman Juz 30 */
(function(){
/* ===== DATA GAME =====
   D: [nomor surat, nama Arab, nama latin, jumlah ayat] urut mushaf (An-Naba' -> An-Nas).
   LV: tingkat latihan = indeks awal di D (sampai akhir D) dan jumlah kartu saat menyusun.
   TM: link Taman Murojaah, WA: saluran WhatsApp Hurufa. */
var D = [[78, "\u0627\u0644\u0646\u064e\u0651\u0628\u064e\u0623", "An-Naba'", 40], [79, "\u0627\u0644\u0646\u064e\u0651\u0627\u0632\u0650\u0639\u064e\u0627\u062a", "An-Nazi'at", 46], [80, "\u0639\u064e\u0628\u064e\u0633\u064e", "'Abasa", 42], [81, "\u0627\u0644\u062a\u064e\u0651\u0643\u0652\u0648\u0650\u064a\u0631", "At-Takwir", 29], [82, "\u0627\u0644\u0650\u0627\u0646\u0652\u0641\u0650\u0637\u064e\u0627\u0631", "Al-Infitar", 19], [83, "\u0627\u0644\u0645\u064f\u0637\u064e\u0641\u0650\u0651\u0641\u0650\u064a\u0646", "Al-Mutaffifin", 36], [84, "\u0627\u0644\u0650\u0627\u0646\u0652\u0634\u0650\u0642\u064e\u0627\u0642", "Al-Insyiqaq", 25], [85, "\u0627\u0644\u0628\u064f\u0631\u064f\u0648\u062c", "Al-Buruj", 22], [86, "\u0627\u0644\u0637\u064e\u0651\u0627\u0631\u0650\u0642", "At-Tariq", 17], [87, "\u0627\u0644\u0623\u064e\u0639\u0652\u0644\u064e\u0649", "Al-A'la", 19], [88, "\u0627\u0644\u063a\u064e\u0627\u0634\u0650\u064a\u064e\u0629", "Al-Gasyiyah", 26], [89, "\u0627\u0644\u0641\u064e\u062c\u0652\u0631", "Al-Fajr", 30], [90, "\u0627\u0644\u0628\u064e\u0644\u064e\u062f", "Al-Balad", 20], [91, "\u0627\u0644\u0634\u064e\u0651\u0645\u0652\u0633", "Asy-Syams", 15], [92, "\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644", "Al-Lail", 21], [93, "\u0627\u0644\u0636\u064f\u0651\u062d\u064e\u0649", "Ad-Duha", 11], [94, "\u0627\u0644\u0634\u064e\u0651\u0631\u0652\u062d", "Asy-Syarh (Al-Insyirah)", 8], [95, "\u0627\u0644\u062a\u0650\u0651\u064a\u0646", "At-Tin", 8], [96, "\u0627\u0644\u0639\u064e\u0644\u064e\u0642", "Al-'Alaq", 19], [97, "\u0627\u0644\u0642\u064e\u062f\u0652\u0631", "Al-Qadr", 5], [98, "\u0627\u0644\u0628\u064e\u064a\u0650\u0651\u0646\u064e\u0629", "Al-Bayyinah", 8], [99, "\u0627\u0644\u0632\u064e\u0651\u0644\u0652\u0632\u064e\u0644\u064e\u0629", "Az-Zalzalah", 8], [100, "\u0627\u0644\u0639\u064e\u0627\u062f\u0650\u064a\u064e\u0627\u062a", "Al-'Adiyat", 11], [101, "\u0627\u0644\u0642\u064e\u0627\u0631\u0650\u0639\u064e\u0629", "Al-Qari'ah", 11], [102, "\u0627\u0644\u062a\u064e\u0651\u0643\u064e\u0627\u062b\u064f\u0631", "At-Takatsur", 8], [103, "\u0627\u0644\u0639\u064e\u0635\u0652\u0631", "Al-'Asr", 3], [104, "\u0627\u0644\u0647\u064f\u0645\u064e\u0632\u064e\u0629", "Al-Humazah", 9], [105, "\u0627\u0644\u0641\u0650\u064a\u0644", "Al-Fil", 5], [106, "\u0642\u064f\u0631\u064e\u064a\u0652\u0634", "Quraisy", 4], [107, "\u0627\u0644\u0645\u064e\u0627\u0639\u064f\u0648\u0646", "Al-Ma'un", 7], [108, "\u0627\u0644\u0643\u064e\u0648\u0652\u062b\u064e\u0631", "Al-Kautsar", 3], [109, "\u0627\u0644\u0643\u064e\u0627\u0641\u0650\u0631\u064f\u0648\u0646", "Al-Kafirun", 6], [110, "\u0627\u0644\u0646\u064e\u0651\u0635\u0652\u0631", "An-Nasr", 3], [111, "\u0627\u0644\u0645\u064e\u0633\u064e\u062f", "Al-Lahab (Al-Masad)", 5], [112, "\u0627\u0644\u0625\u0650\u062e\u0652\u0644\u064e\u0627\u0635", "Al-Ikhlas", 4], [113, "\u0627\u0644\u0641\u064e\u0644\u064e\u0642", "Al-Falaq", 5], [114, "\u0627\u0644\u0646\u064e\u0651\u0627\u0633", "An-Nas", 6]];
var TM = "https://www.hurufa.com/", WA = "https://whatsapp.com/channel/0029Vb8tP3C4IBhBoShl7I3z";
var LV = {
  a:{s:27, k:3, n:"Pemula", d:"Al-Fil sampai An-Nas (10 surat)"},
  b:{s:15, k:4, n:"Menengah", d:"Ad-Duha sampai An-Nas (22 surat)"},
  c:{s:0,  k:5, n:"Juz 30 lengkap", d:"An-Naba' sampai An-Nas (37 surat)"}
};
var JUMLAH_SOAL = 10;
/* ===== akhir DATA GAME ===== */

if(!document.getElementById("uj-css")){
  var lk = document.createElement("link"); lk.rel = "stylesheet";
  lk.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Baloo+2:wght@700;800&family=Nunito:wght@600;700;800;900&display=swap";
  document.head.appendChild(lk);
  var st = document.createElement("style"); st.id = "uj-css"; st.textContent = "#uj{--hj:#1f8a5b;--hj2:#e8f6ee;--kr:#f4a83a;--tx:#24343a;max-width:760px;margin:0 auto;font-family:Nunito,system-ui,sans-serif;color:var(--tx);font-size:17px;line-height:1.65}\n#uj *{box-sizing:border-box}\n#uj h2{font-family:'Baloo 2',Nunito,sans-serif;font-weight:800;color:#155c3e;font-size:23px;line-height:1.3;margin:30px 0 10px;scroll-margin-top:70px}\n#uj p{margin:0 0 14px}\n#uj a{color:var(--hj)}\n#uj button{font-family:Nunito,sans-serif;font-weight:800;cursor:pointer;border:0;-webkit-tap-highlight-color:transparent;text-transform:none;letter-spacing:0;line-height:1.2;margin:0;box-shadow:none;background:none;color:inherit}\n#uj .uj-lead{font-size:18px;background:#fffaf0;border-left:5px solid var(--kr);padding:12px 14px;border-radius:12px}\n#uj .uj-sum{display:flex;gap:10px;margin:14px 0}\n#uj .uj-sum div{flex:1;background:var(--hj2);border-radius:16px;padding:10px 6px;text-align:center;box-shadow:0 4px 0 #bfe3cf}\n#uj .uj-sum b{display:block;font-family:'Baloo 2',sans-serif;font-size:26px;color:var(--hj);line-height:1.1}\n#uj .uj-sum span{font-size:14px}\n#uj .uj-toc{display:flex;flex-direction:column;gap:2px;background:#f6f8f7;border-radius:14px;padding:12px 14px;margin:14px 0;font-size:16px}\n#uj .uj-toc a{text-decoration:none}\n#uj .uj-bar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:8px;padding:8px 0;background:rgba(255,255,255,.95)}\n#uj .uj-tsec{position:relative}\n#uj .uj-tg{background:#fff !important;color:var(--hj) !important;border:2px solid var(--hj) !important;border-radius:999px;padding:8px 11px;font-size:14px;min-height:44px}\n#uj .uj-tg.uj-on{background:var(--hj) !important;color:#fff !important}\n#uj .uj-wrap{overflow-x:auto;border-radius:14px;box-shadow:0 0 0 1px #d9e9e0}\n#uj .uj-tb{width:100%;border-collapse:collapse;font-size:15px;margin:0;border:0}\n#uj .uj-tb th{background:var(--hj);color:#fff;padding:9px 8px;text-align:left;white-space:nowrap;border:0;font-weight:800}\n#uj .uj-tb td{padding:8px;border:0;border-top:1px solid #e3efe8;vertical-align:middle}\n#uj .uj-tb tr:nth-child(even) td{background:#f5fbf7}\n#uj .uj-ar{font-family:Amiri,serif;font-weight:700;font-size:22px;direction:rtl;line-height:1.6;white-space:nowrap}\n#uj .uj-tb td.uj-ar{text-align:right}\n#uj.uj-nolat .uj-lat{display:none}\n#uj .uj-note{font-size:14px;color:#61737a;margin-top:8px}\n#uj .uj-rev{columns:2;column-gap:20px;padding-left:28px;margin:0 0 14px}\n#uj .uj-rev li{break-inside:avoid;margin:0 0 4px}\n#uj .uj-rev small{color:#7a8a90}\n#uj .uj-ul{padding-left:22px}\n#uj .uj-ul li{margin-bottom:8px}\n#uj .uj-cta{background:linear-gradient(160deg,#e8f6ee,#fff6e3);border-radius:20px;padding:18px;margin:24px 0;box-shadow:0 5px 0 #cfe6d8;text-align:center}\n#uj .uj-ctah{display:block;font-family:'Baloo 2',sans-serif;font-size:22px;color:#155c3e;margin-bottom:4px}\n#uj .uj-btn{display:block;text-align:center;background:var(--hj);color:#fff !important;text-decoration:none;font-weight:900;border-radius:16px;padding:14px;margin:10px 0 0;box-shadow:0 5px 0 #136142;font-size:17px}\n#uj .uj-btn2{background:#fff;color:var(--hj) !important;box-shadow:0 5px 0 #cfe6d8;border:2px solid var(--hj)}\n#uj .uj-faq{background:#f6f8f7;border-radius:14px;margin:0 0 10px;padding:0 14px}\n#uj .uj-faq summary{cursor:pointer;font-weight:800;padding:12px 0;list-style-position:outside}\n#uj .uj-faq p{margin:0;padding:0 0 12px}\n#uj .uj-brand{text-align:center;font-size:14px;color:#7a8a90;margin-top:20px}\n/* latihan */\n#uj .uj-lx{background:linear-gradient(180deg,#dff3ff 0%,#eaf8ef 55%,#d3efdd 100%);border-radius:24px;padding:16px;box-shadow:0 6px 0 #b9dcc6;position:relative;overflow:hidden;min-height:300px}\n#uj .uj-lxh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}\n#uj .uj-pts{font-family:'Baloo 2',sans-serif;font-size:26px;color:#155c3e;line-height:1}\n#uj .uj-pts small{font-size:14px;color:#557;font-family:Nunito,sans-serif}\n#uj .uj-sm{background:#fff !important;color:#155c3e !important;border-radius:999px;padding:8px 12px;font-size:14px;min-height:40px;box-shadow:0 3px 0 #b9dcc6 !important}\n#uj .uj-prog{height:10px;background:#fff;border-radius:9px;overflow:hidden;margin-bottom:12px}\n#uj .uj-prog i{display:block;height:100%;background:var(--kr);border-radius:9px;transition:width .4s}\n#uj .uj-q{background:#fff;border-radius:18px;padding:14px;text-align:center;box-shadow:0 4px 0 #cfe6d8;margin-bottom:12px}\n#uj .uj-qt{font-weight:800;font-size:17px;margin:0 0 6px}\n#uj .uj-qs{font-family:Amiri,serif;font-weight:700;font-size:34px;color:#155c3e;line-height:1.5;direction:rtl}\n#uj .uj-ql{font-weight:800;color:#3a5b4c}\n#uj .uj-ops{display:grid;gap:10px}\n#uj .uj-op{background:#fff !important;color:var(--tx) !important;border-radius:18px;min-height:64px;padding:8px 12px;box-shadow:0 5px 0 #b9dcc6 !important;display:flex;align-items:center;justify-content:center;gap:10px;font-size:17px;transition:transform .12s}\n#uj .uj-op:active{transform:translateY(3px)}\n#uj .uj-op .uj-oa{font-family:Amiri,serif;font-size:26px;line-height:1.3}\n#uj .uj-op.uj-ok{background:#2fae6e !important;color:#fff !important;box-shadow:0 5px 0 #1d7a4b !important}\n#uj .uj-op.uj-no{background:#ffe3df !important;animation:ujShake .4s}\n#uj .uj-op.uj-hint{animation:ujPulse 1s infinite}\n#uj .uj-op[disabled]{opacity:.55}\n#uj .uj-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:56px;background:rgba(255,255,255,.6);border:2px dashed #9fcfb4;border-radius:16px;padding:8px;margin-bottom:10px}\n#uj .uj-row .uj-ch{background:#2fae6e !important;color:#fff !important;border-radius:12px;padding:4px 10px;font-weight:800}\n#uj .uj-row .uj-ch .uj-oa{font-family:Amiri,serif;font-size:22px}\n#uj .uj-row em{color:#6c8a7b;font-style:normal;align-self:center;font-size:15px}\n#uj .uj-fb{min-height:26px;text-align:center;font-weight:800;color:#155c3e;margin:8px 0 0}\n#uj .uj-fb.uj-bad{color:#c2412d}\n#uj .uj-go{display:block;width:100%;background:var(--kr) !important;color:#fff !important;border-radius:999px;padding:16px;font-size:20px;font-family:'Baloo 2',sans-serif !important;box-shadow:0 6px 0 #c47e1e !important;margin-top:12px;animation:ujBeat 1.6s infinite}\n#uj .uj-lv{display:grid;gap:10px;margin:10px 0}\n#uj .uj-lvb{background:#fff !important;color:var(--tx) !important;border-radius:16px;padding:12px;text-align:left;box-shadow:0 4px 0 #b9dcc6 !important;font-size:16px;min-height:56px;border:3px solid transparent !important}\n#uj .uj-lvb b{display:block;font-size:17px;color:#155c3e}\n#uj .uj-lvb.uj-sel{border-color:var(--hj) !important}\n#uj .uj-hero{text-align:center}\n#uj .uj-hero svg{width:100%;max-width:340px;height:auto;display:block;margin:0 auto}\n#uj .uj-ttl{font-family:'Baloo 2',sans-serif;font-size:24px;color:#155c3e;text-align:center;margin:4px 0}\n#uj .uj-stars{font-size:44px;color:#f4b400;text-align:center;letter-spacing:6px;line-height:1.2}\n#uj .uj-stars span{color:#d7e3dc}\n#uj .uj-big{font-family:'Baloo 2',sans-serif;font-size:40px;color:#155c3e;text-align:center;line-height:1.1}\n#uj .uj-rep{background:#fff;border-radius:16px;padding:12px;margin:12px 0;font-size:15px}\n#uj .uj-two{display:flex;gap:10px}\n#uj .uj-two button{flex:1}\n#uj .uj-cf{position:absolute;width:9px;height:12px;border-radius:3px;top:-14px;animation:ujFall 1.6s ease-in forwards;pointer-events:none}\n#uj .uj-hand{position:absolute;width:44px;height:44px;pointer-events:none;animation:ujTap 1s infinite;z-index:3}\n@keyframes ujShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}\n@keyframes ujPulse{0%,100%{box-shadow:0 5px 0 #b9dcc6,0 0 0 0 rgba(244,168,58,.8)}50%{box-shadow:0 5px 0 #b9dcc6,0 0 0 9px rgba(244,168,58,0)}}\n@keyframes ujBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}\n@keyframes ujFall{to{transform:translateY(380px) rotate(540deg);opacity:0}}\n@keyframes ujTap{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-8px)}}\n@media (max-width:520px){#uj .uj-rev{columns:1}#uj .uj-tb{font-size:14px}#uj .uj-ar{font-size:20px}}\n@media (prefers-reduced-motion:reduce){#uj *{animation:none !important}}\n"; document.head.appendChild(st);
}
var R = document.getElementById("uj"); if(!R) return;
function q(s){ return R.querySelector(s); }
function store(k,v){ try{ if(v===undefined) return localStorage.getItem("uj_"+k); localStorage.setItem("uj_"+k,v); }catch(e){ return null; } }

/* ---------- latin & urutan tabel ---------- */
var lat = store("lat") !== "0", rev = false;
function setLat(){
  if(lat) R.classList.remove("uj-nolat"); else R.classList.add("uj-nolat");
  var b = q('[data-act="lat"]'); if(b){ b.textContent = "Latin: " + (lat ? "Tampil" : "Sembunyi"); if(lat) b.classList.add("uj-on"); else b.classList.remove("uj-on"); }
}
function setRev(){
  var tb = q("#uj-tbody"); if(!tb) return;
  var rows = [].slice.call(tb.children); rows.reverse(); rows.forEach(function(r){ tb.appendChild(r); });
  var b = q('[data-act="rev"]'); if(b) b.textContent = "Urutan: " + (rev ? "114 ke 78" : "78 ke 114");
}
function cetak(){
  var t = q("#uj-tb"); if(!t) return;
  var w = window.open("", "_blank"); if(!w){ alert("Izinkan pop up untuk mencetak."); return; }
  w.document.write('<html><head><meta charset="utf-8"><title>Urutan Surat Juz 30 - hurufa.com</title><link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Nunito:wght@700&display=swap" rel="stylesheet"><style>body{font-family:Nunito,sans-serif;padding:16px;color:#222}h1{font-size:20px;margin:0 0 8px}table{width:100%;border-collapse:collapse;font-size:12px}th,td{border:1px solid #9bb;padding:4px 6px;text-align:left}th{background:#e8f6ee}.uj-ar{font-family:Amiri,serif;font-size:17px;text-align:right;direction:rtl}' + (lat ? "" : ".uj-lat{display:none}") + 'p{font-size:11px;color:#555}</style></head><body><h1>Urutan Surat Juz 30 (Juz Amma)</h1>' + t.outerHTML + '<p>37 surat, 564 ayat. Dicetak dari hurufa.com | t.me/hurufacom</p></body></html>');
  w.document.close(); w.focus(); setTimeout(function(){ w.print(); }, 700);
}

/* ---------- suara (noise, tanpa nada) ---------- */
var ctx = null, bunyi = store("snd") !== "0";
function siapAudio(){ if(!ctx){ var A = window.AudioContext || window.webkitAudioContext; if(A) ctx = new A(); } if(ctx && ctx.state === "suspended") ctx.resume(); }
function desis(dur, tipe, f0, f1, vol, qq){
  if(!ctx || !bunyi) return;
  var n = ctx.sampleRate*dur|0, b = ctx.createBuffer(1,n,ctx.sampleRate), d = b.getChannelData(0);
  for(var i=0;i<n;i++) d[i] = Math.random()*2-1;
  var s = ctx.createBufferSource(); s.buffer = b;
  var f = ctx.createBiquadFilter(); f.type = tipe; f.Q.value = qq||0.7;
  var t = ctx.currentTime; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  var g = ctx.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*0.15); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(f); f.connect(g); g.connect(ctx.destination); s.start();
}
function sPop(){ desis(0.08,"lowpass",2500,300,0.6); }
function sTetes(){ desis(0.12,"bandpass",1800,600,0.4,6); }
function sSalah(){ desis(0.18,"lowpass",500,120,0.35); }
function sAngin(){ desis(0.9,"bandpass",400,1200,0.22); }

/* ---------- util ---------- */
function acak(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j = Math.random()*(i+1)|0, t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function nm(i, kecil){ var x = D[i]; return '<span class="uj-oa">' + x[1] + '</span>' + (lat ? ' <span>' + x[2] + '</span>' : ''); }
function nmTeks(i){ return D[i][2] + " (" + D[i][0] + ")"; }
function konfeti(n){
  var box = q("#uj-lx"), w = box.clientWidth, c = ["#f4a83a","#2fae6e","#4aa3df","#f26d6d","#ffd54a"];
  for(var i=0;i<n;i++){ var e = document.createElement("i"); e.className = "uj-cf"; e.style.left = (Math.random()*w)+"px"; e.style.background = c[i%5]; e.style.animationDelay = (Math.random()*0.4)+"s"; box.appendChild(e); (function(e){ setTimeout(function(){ if(e.parentNode) e.parentNode.removeChild(e); }, 2200); })(e); }
}

/* ---------- latihan ---------- */
var L = { lv: store("lv") || "a" }, BOX = q("#uj-lx");
var HERO = '<svg viewBox="0 0 340 130" aria-hidden="true">' +
 '<circle cx="292" cy="30" r="17" fill="#ffd54a"/>' +
 '<path d="M40 40h40a10 10 0 0 0 1-20 13 13 0 0 0-26-3 10 10 0 0 0-15 23z" fill="#fff"/>' +
 '<path d="M180 30h30a8 8 0 0 0 1-16 11 11 0 0 0-21-3 8 8 0 0 0-10 19z" fill="#fff"/>' +
 '<path d="M0 100Q85 70 170 96T340 90V130H0z" fill="#9ad6b0"/>' +
 '<path d="M0 118Q120 96 340 116V130H0z" fill="#6cc08f"/>' +
 '<rect x="36" y="62" width="7" height="36" rx="3" fill="#8a6440"/><circle cx="40" cy="56" r="20" fill="#3ea56d"/><circle cx="30" cy="64" r="12" fill="#4fbb7e"/>' +
 '<rect x="298" y="60" width="7" height="34" rx="3" fill="#8a6440"/><circle cx="302" cy="54" r="18" fill="#3ea56d"/>' +
 '<g font-family="Nunito,sans-serif" font-weight="900" font-size="14" text-anchor="middle">' +
 '<ellipse cx="100" cy="104" rx="20" ry="9" fill="#fff7e0"/><text x="100" y="109" fill="#c47e1e">1</text>' +
 '<ellipse cx="150" cy="98" rx="20" ry="9" fill="#fff7e0"/><text x="150" y="103" fill="#c47e1e">2</text>' +
 '<ellipse cx="200" cy="100" rx="20" ry="9" fill="#fff7e0"/><text x="200" y="105" fill="#c47e1e">3</text>' +
 '<ellipse cx="250" cy="106" rx="20" ry="9" fill="#fff7e0"/><text x="250" y="111" fill="#c47e1e">4</text></g>' +
 '<circle cx="76" cy="96" r="4" fill="#f26d6d"/><circle cx="270" cy="92" r="4" fill="#ffd54a"/><circle cx="126" cy="110" r="3" fill="#fff"/>' +
 '<text x="170" y="60" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="11" fill="#2b7a52">hurufa.com</text></svg>';
var TANGAN = '<svg class="uj-hand" viewBox="0 0 48 48"><path d="M18 22V9a3 3 0 0 1 6 0v11l1-1a3 3 0 0 1 5 1 3 3 0 0 1 5 1 3 3 0 0 1 5 2v9c0 7-5 12-12 12h-2c-5 0-8-3-10-7l-5-9a3 3 0 0 1 5-3z" fill="#fff" stroke="#24343a" stroke-width="2.5" stroke-linejoin="round"/></svg>';

function layarAwal(){
  var best = store("best_"+L.lv);
  var h = '<div class="uj-hero">' + HERO + '</div><div class="uj-ttl">Latihan Urutan Juz 30</div>' +
    '<p style="text-align:center;margin:0 0 4px">Susun &raquo; Sesudahnya &raquo; Sebelumnya</p><div class="uj-lv">';
  for(var k in LV){ h += '<button type="button" class="uj-lvb' + (k===L.lv?' uj-sel':'') + '" data-act="lv" data-v="' + k + '"><b>' + LV[k].n + '</b>' + LV[k].d + '</button>'; }
  h += '</div>' + (best ? '<p style="text-align:center;margin:0">Nilai terbaik tingkat ini: <b>' + best + '</b></p>' : '') +
    '<button type="button" class="uj-go" data-act="mulai">MULAI LATIHAN</button>';
  BOX.innerHTML = h;
}
function buatSoal(){
  var s = LV[L.lv].s, e = D.length - 1, list = [], tipe = ["susun","sesudah","sebelum"];
  for(var n=0;n<JUMLAH_SOAL;n++){
    var t = tipe[n%3], o = {t:t};
    if(t==="susun"){ var k = LV[L.lv].k, a = s + (Math.random()*(e-s-k+2)|0); o.idx = []; for(var j=0;j<k;j++) o.idx.push(a+j); }
    else {
      var i = t==="sesudah" ? s + (Math.random()*(e-s)|0) : s + 1 + (Math.random()*(e-s)|0);
      var ans = t==="sesudah" ? i+1 : i-1, cand = [];
      [i+2,i-1,i+3,i-2,i+4,i-3,i+5].forEach(function(c){ if(c>=0 && c<=e && c!==ans && c!==i && cand.indexOf(c)<0) cand.push(c); });
      o.i = i; o.ans = ans; o.ops = acak([ans, cand[0], cand[1]]);
    }
    list.push(o);
  }
  return acak(list);
}
function mulai(){
  siapAudio(); sAngin();
  L.soal = buatSoal(); L.n = 0; L.sk = 0; L.ulang = {}; L.panduan = !store("pandu");
  konfeti(30); tampil();
}
function hud(){
  return '<div class="uj-lxh"><div class="uj-pts">' + L.sk + ' <small>poin</small></div><div>' +
    '<button type="button" class="uj-sm" data-act="snd">Suara: ' + (bunyi?'Nyala':'Mati') + '</button> ' +
    '<button type="button" class="uj-sm" data-act="keluar">Keluar</button></div></div>' +
    '<div class="uj-prog"><i style="width:' + (L.n/JUMLAH_SOAL*100) + '%"></i></div>';
}
function tampil(){
  var o = L.soal[L.n]; o.salah = 0; o.step = 0;
  var h = hud();
  if(o.t==="susun"){
    o.ac = acak(o.idx);
    h += '<div class="uj-q"><p class="uj-qt">Ketuk surat sesuai urutan mushaf</p><div class="uj-ql">dari nomor kecil ke nomor besar</div></div>' +
      '<div class="uj-row" id="uj-row"><em>Urutan kamu muncul di sini</em></div><div class="uj-ops">';
    o.ac.forEach(function(ix){ h += '<button type="button" class="uj-op" data-act="pilih" data-v="' + ix + '">' + nm(ix) + '</button>'; });
  } else {
    h += '<div class="uj-q"><p class="uj-qt">Surat apa yang ' + (o.t==="sesudah" ? 'sesudah' : 'sebelum') + ' surat ini?</p>' +
      '<div class="uj-qs">' + D[o.i][1] + '</div>' + (lat ? '<div class="uj-ql">' + D[o.i][2] + '</div>' : '') + '</div><div class="uj-ops">';
    o.ops.forEach(function(ix){ h += '<button type="button" class="uj-op" data-act="pilih" data-v="' + ix + '">' + nm(ix) + '</button>'; });
  }
  h += '</div><p class="uj-fb" id="uj-fb">&nbsp;</p>';
  BOX.innerHTML = h;
  if(L.panduan) panduan();
}
function benarBerikut(o){ return o.t==="susun" ? o.idx[o.step] : o.ans; }
function panduan(){
  var o = L.soal[L.n], b = q('.uj-op[data-v="' + benarBerikut(o) + '"]'); if(!b) return;
  var r = b.getBoundingClientRect(), p = BOX.getBoundingClientRect(), w = document.createElement("div");
  w.innerHTML = TANGAN; var hnd = w.firstChild;
  hnd.style.left = (r.left - p.left + r.width - 50) + "px"; hnd.style.top = (r.top - p.top + r.height/2 - 6) + "px";
  BOX.appendChild(hnd); b.classList.add("uj-hint");
}
function hapusPanduan(){
  if(!L.panduan) return; L.panduan = false; store("pandu","1");
  var h = q(".uj-hand"); if(h) h.parentNode.removeChild(h);
  var b = q(".uj-op.uj-hint"); if(b) b.classList.remove("uj-hint");
}
function pilih(btn){
  hapusPanduan();
  var o = L.soal[L.n], v = +btn.getAttribute("data-v"), fb = q("#uj-fb"), target = benarBerikut(o);
  if(o.selesai) return;
  if(v === target){
    if(o.t==="susun"){
      var row = q("#uj-row"); if(o.step===0) row.innerHTML = "";
      var c = document.createElement("span"); c.className = "uj-ch"; c.innerHTML = nm(v); row.appendChild(c);
      btn.disabled = true; btn.classList.remove("uj-hint"); o.step++; sTetes();
      if(o.step < o.idx.length){ fb.className = "uj-fb"; fb.textContent = "Benar, lanjutkan!"; return; }
      fb.innerHTML = "Masya Allah, urutannya benar!";
    } else {
      btn.classList.add("uj-ok"); sPop();
      fb.innerHTML = "Benar! " + (o.t==="sesudah" ? "Sesudah " + D[o.i][2] + " adalah " : "Sebelum " + D[o.i][2] + " adalah ") + nmTeks(o.ans) + ".";
    }
    fb.className = "uj-fb"; o.selesai = true;
    var p = o.salah ? 5 : 10; L.sk += p; q(".uj-pts").innerHTML = L.sk + ' <small>poin</small>';
    konfeti(12);
    setTimeout(lanjut, 1500);
  } else {
    o.salah++; sSalah(); btn.classList.remove("uj-no"); void btn.offsetWidth; btn.classList.add("uj-no");
    L.ulang[target] = 1;
    fb.className = "uj-fb uj-bad";
    fb.textContent = o.t==="susun" ? "Belum tepat. Surat mana yang nomornya paling kecil?" : "Belum tepat, coba lagi ya.";
    if(o.salah >= 2){ var b = q('.uj-op[data-v="' + target + '"]'); if(b) b.classList.add("uj-hint"); }
  }
}
function lanjut(){ L.n++; if(L.n < JUMLAH_SOAL) tampil(); else akhir(); }
function akhir(){
  var max = JUMLAH_SOAL*10, st = L.sk >= max*0.9 ? 3 : (L.sk >= max*0.7 ? 2 : 1);
  var best = +(store("best_"+L.lv) || 0); if(L.sk > best){ best = L.sk; store("best_"+L.lv, best); }
  var ul = Object.keys(L.ulang).map(function(i){ return nmTeks(+i); });
  var bt = ""; for(var i=0;i<3;i++) bt += i < st ? "\u2605" : "<span>\u2605</span>";
  BOX.innerHTML = '<div class="uj-ttl">Latihan Selesai</div><div class="uj-stars">' + bt + '</div>' +
    '<div class="uj-big">' + L.sk + '/' + max + '</div><p style="text-align:center;margin:0">Nilai terbaik: <b>' + best + '</b> &bull; Tingkat ' + LV[L.lv].n + '</p>' +
    '<div class="uj-rep"><b>Perlu diulang:</b> ' + (ul.length ? ul.join(", ") : "tidak ada, alhamdulillah. Coba tingkat berikutnya.") + '</div>' +
    '<div class="uj-two"><button type="button" class="uj-go" style="animation:none" data-act="mulai">Ulangi</button>' +
    '<button type="button" class="uj-go" style="animation:none;background:#2fae6e !important;box-shadow:0 6px 0 #1d7a4b !important" data-act="keluar">Ganti Tingkat</button></div>' +
    '<a class="uj-btn" href="' + TM + '">Lanjut murojaah ayat di Taman Murojaah</a>' +
    '<a class="uj-btn uj-btn2" href="' + WA + '" target="_blank" rel="noopener">Gabung Saluran WA Hurufa</a>' +
    '<p class="uj-brand" style="margin-top:12px">hurufa.com &bull; t.me/hurufacom</p>';
  konfeti(70); sAngin();
}

/* ---------- klik ---------- */
R.addEventListener("click", function(ev){
  var b = ev.target.closest ? ev.target.closest("[data-act]") : null; if(!b || !R.contains(b)) return;
  var a = b.getAttribute("data-act");
  if(a==="lat"){ lat = !lat; store("lat", lat?"1":"0"); setLat(); if(L.soal && L.n < JUMLAH_SOAL && !q(".uj-lvb")) { var o=L.soal[L.n]; if(!o.selesai && (!o.step)) tampil(); } }
  else if(a==="rev"){ rev = !rev; setRev(); }
  else if(a==="print"){ cetak(); }
  else if(a==="lv"){ L.lv = b.getAttribute("data-v"); store("lv", L.lv); layarAwal(); }
  else if(a==="mulai"){ mulai(); }
  else if(a==="pilih"){ pilih(b); }
  else if(a==="snd"){ bunyi = !bunyi; store("snd", bunyi?"1":"0"); b.textContent = "Suara: " + (bunyi?"Nyala":"Mati"); if(bunyi){ siapAudio(); sPop(); } }
  else if(a==="keluar"){ L.soal = null; layarAwal(); }
});

setLat(); if(BOX) layarAwal();
})();

