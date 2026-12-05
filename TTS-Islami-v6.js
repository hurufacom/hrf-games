/*
  TTS Islami v6 (by Hurufa) - VERSI PUBLIK: TTS 1-7 gratis, TTS 8-12 ada di Versi Lengkap (saluran) - hurufa.com
  12 teka-teki silang islami untuk anak, 3 tingkat.
  Cara pakai di Blogger: tempel 2 baris embed di "Tampilan HTML" postingan:
  Jangan kembali ke "Tampilan menulis" setelah menempel, karena kode bisa rusak.
  Untuk mengubah soal: lihat blok DATA GAME di awal skrip.

  Embed Blogger (Tampilan HTML):
  <div id="ttsi">Memuat TTS Islami...</div>
  <script src="https://cdn.jsdelivr.net/gh/hrfsetengahhari/hrf-games@main/TTS-Islami-v6.js"></script>
*/
(function(){
  if(!document.getElementById("ttsi")) return;
  if(!document.getElementById("ttsi-font")){
    var l = document.createElement("link"); l.id = "ttsi-font"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Lexend:wght@400;500;600;700;800&display=swap"; document.head.appendChild(l);
  }
  if(!document.getElementById("ttsi-css")){
    var st = document.createElement("style"); st.id = "ttsi-css";
    st.textContent = "#ttsi{--s1:#8fd3ff;--s2:#e9f8ff;--h1:#a3df7c;--h2:#6cc35a;--h3:#3f9e48;--sun:#ffe27a;--acc:#2f9a46;--accd:#1e6b2e;\n position:relative;max-width:540px;margin:0 auto;height:100vh;height:100dvh;min-height:560px;overflow:hidden;\n font-family:'Lexend',system-ui,sans-serif;font-size:16px;line-height:1.3;color:#233127;border-radius:22px;\n -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;touch-action:manipulation;\n background:linear-gradient(180deg,var(--s1) 0%,var(--s2) 70%);transition:background .8s}\n#ttsi *{box-sizing:border-box;margin:0;padding:0;font-family:inherit;font-size:inherit;line-height:inherit;letter-spacing:normal;text-transform:none}\n#ttsi button{font-family:'Lexend',system-ui,sans-serif;border:0;background:none;color:inherit;cursor:pointer;line-height:1.1;text-transform:none;letter-spacing:0;box-shadow:none;outline:none;min-width:0;width:auto;height:auto}\n#ttsi.tt-fix{position:fixed;inset:0;top:0;left:0;right:0;bottom:0;z-index:9990;max-width:none;border-radius:0;overflow:auto;height:100%}\n#ttsi .tt-load{padding:40px;text-align:center;font-weight:800}\n/* latar */\n#ttsi .tt-bg{position:absolute;inset:0;pointer-events:none;z-index:0}\n#ttsi .tt-sun{position:absolute;top:6%;right:9%;width:74px;height:74px;border-radius:50%;background:var(--sun);box-shadow:0 0 0 14px rgba(255,240,170,.35),0 0 0 30px rgba(255,240,170,.18);transition:background .8s}\n#ttsi .tt-cloud{position:absolute;opacity:.95;animation:tt-drift linear infinite}\n#ttsi .tt-hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:30%}\n#ttsi .tt-petal{position:absolute;top:-30px;width:12px;height:9px;border-radius:60% 60% 60% 0;opacity:.85;animation:tt-fall linear infinite}\n#ttsi .tt-leaf{border-radius:0 100% 0 100%;width:13px;height:13px}\n@keyframes tt-drift{from{transform:translateX(-160px)}to{transform:translateX(640px)}}\n@keyframes tt-fall{0%{transform:translate(0,-40px) rotate(0)}50%{transform:translate(30px,50vh) rotate(200deg)}100%{transform:translate(-10px,105vh) rotate(400deg)}}\n/* layar */\n#ttsi .tt-app{position:relative;z-index:1;height:100%;display:flex;flex-direction:column}\n#ttsi .tt-scr{display:none;flex-direction:column;height:100%;padding:12px 14px 14px}\n#ttsi .tt-scr.tt-show{display:flex}\n/* pembuka */\n#ttsi .tt-start{align-items:center;justify-content:space-between;text-align:center;padding-top:16px}\n#ttsi .tt-pill{display:inline-block;background:#fff;border-radius:99px;padding:5px 14px;font-weight:800;font-size:13px;color:var(--accd);box-shadow:0 3px 0 rgba(0,0,0,.08)}\n#ttsi .tt-title{font-family:'Fredoka',sans-serif;font-weight:700;font-size:56px;line-height:.98;color:var(--accd);text-shadow:0 4px 0 #fff,0 7px 0 rgba(30,107,46,.18);margin-top:6px;letter-spacing:.5px}\n#ttsi .tt-title b{color:#e8701a;font-weight:700}\n#ttsi .tt-sub{background:#fff6dc;border:2px solid #f1dc9f;border-radius:14px;padding:6px 14px;font-weight:800;font-size:14px;margin-top:10px;color:#5b4a1a}\n#ttsi .tt-ill{width:190px;height:150px;margin:4px auto 0}\n#ttsi .tt-steps{font-size:13px;font-weight:800;color:#36513c;background:rgba(255,255,255,.75);border-radius:14px;padding:7px 12px}\n#ttsi .tt-steps b{color:var(--accd)}\n#ttsi .tt-lv{display:flex;gap:8px;width:100%;max-width:400px}\n#ttsi .tt-lvb{flex:1;background:#fff;border-radius:16px;padding:9px 4px;box-shadow:0 5px 0 #c9d9cc;min-height:62px;transition:transform .1s}\n#ttsi .tt-lvb b{display:block;font-family:'Fredoka',sans-serif;font-size:19px;color:#36513c}\n#ttsi .tt-lvb span{font-size:11px;font-weight:800;color:#6d7f71}\n#ttsi .tt-lvb.tt-sel{background:#ffd83d;box-shadow:0 5px 0 #d6a91c}\n#ttsi .tt-lvb.tt-sel b{color:#5b3d00}\n#ttsi .tt-go{width:122px;height:122px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#7be27f,var(--acc));color:#fff;font-family:'Fredoka',sans-serif;font-size:27px;font-weight:700;box-shadow:0 8px 0 var(--accd),0 0 0 8px rgba(255,255,255,.6);animation:tt-pulse 1.3s ease-in-out infinite}\n#ttsi .tt-go small{display:block;font-size:13px;font-weight:700;opacity:.9}\n@keyframes tt-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}\n#ttsi .tt-foot{font-size:12px;font-weight:800;color:#fff;background:rgba(30,107,46,.75);border-radius:99px;padding:4px 14px}\n/* bar atas */\n#ttsi .tt-bar{display:flex;align-items:center;gap:7px;flex:0 0 auto}\n#ttsi .tt-ib{width:46px;height:46px;border-radius:14px;background:#fff;box-shadow:0 4px 0 #c9d9cc;font-size:20px;display:flex;align-items:center;justify-content:center;flex:0 0 auto}\n#ttsi .tt-ib:active,#ttsi .tt-lvb:active,#ttsi .tt-btn:active,#ttsi .tt-key:active,#ttsi .tt-card:active{transform:translateY(3px)}\n#ttsi .tt-bt{flex:1;min-width:0;background:rgba(255,255,255,.88);border-radius:14px;padding:4px 10px;line-height:1.15}\n#ttsi .tt-bt b{display:block;font-family:'Fredoka',sans-serif;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--accd)}\n#ttsi .tt-bt span{font-size:12px;font-weight:800;color:#6d7f71}\n#ttsi .tt-score{background:#ffd83d;border-radius:14px;padding:4px 10px;font-family:'Fredoka',sans-serif;font-weight:700;font-size:24px;color:#5b3d00;box-shadow:0 4px 0 #d6a91c;min-width:70px;text-align:center;flex:0 0 auto}\n#ttsi .tt-bump{animation:tt-bump .35s}\n@keyframes tt-bump{50%{transform:scale(1.25)}}\n/* peta */\n#ttsi .tt-mh{text-align:center;margin:10px 0 6px;font-family:'Fredoka',sans-serif;font-size:26px;font-weight:700;color:var(--accd);text-shadow:0 3px 0 #fff}\n#ttsi .tt-map .tt-lv{margin:0 auto 10px}\n#ttsi .tt-map .tt-lvb{min-height:46px;padding:5px 4px}\n#ttsi .tt-map .tt-lvb b{font-size:16px}\n#ttsi .tt-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;overflow:auto;padding:2px 2px 86px;flex:1;min-height:0}\n#ttsi .tt-card{background:#fff;border-radius:18px;padding:8px 5px 7px;box-shadow:0 5px 0 #c9d9cc;text-align:center;min-height:104px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;position:relative}\n#ttsi .tt-card i{font-style:normal;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Fredoka',sans-serif;font-weight:700;font-size:19px;color:#fff}\n#ttsi .tt-card b{font-size:12px;font-weight:800;line-height:1.15;color:#36513c}\n#ttsi .tt-card span{font-size:13px;letter-spacing:1px}\n#ttsi .tt-card.tt-lock{opacity:.6;background:#eef3ef}\n#ttsi .tt-card.tt-full{background:#e4f4e6;box-shadow:0 5px 0 #bfdcc4}\n#ttsi .tt-card.tt-full b{color:#4a6a52}\n#ttsi .tt-card.tt-full span{font-size:11px;font-weight:700;color:#2f9a46;letter-spacing:0}\n#ttsi .tt-vl{position:absolute;top:-7px;left:50%;transform:translateX(-50%);white-space:nowrap;font-style:normal;background:#2f9a46;color:#fff;font-size:10px;font-weight:700;border-radius:99px;padding:2px 8px}\n#ttsi .tt-glist{text-align:left;background:#f3faf1;border-radius:14px;padding:8px 12px;margin:0 0 4px;font-size:14px;font-weight:600;color:#36513c;line-height:1.6}\n#ttsi .tt-card.tt-next{box-shadow:0 5px 0 #d6a91c,0 0 0 3px #ffd83d}\n/* main */\n#ttsi .tt-note{flex:0 0 auto;text-align:center;font-size:12px;font-weight:800;color:#5b4a1a;background:#fff6dc;border-radius:10px;padding:3px 8px;margin-top:6px}\n#ttsi .tt-board{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;margin:8px 0;background:rgba(255,255,255,.55);border-radius:20px;border:2px solid rgba(255,255,255,.9);position:relative}\n#ttsi .tt-grid{position:relative}\n#ttsi .tt-cell{position:absolute;background:#fff;border:2px solid #b9d6bd;border-radius:7px;display:flex;align-items:center;justify-content:center;font-family:'Fredoka',sans-serif;font-weight:700;color:var(--accd);transition:background .2s;cursor:pointer}\n#ttsi .tt-cell i{position:absolute;top:0;left:2px;font-style:normal;font-family:'Lexend',sans-serif;font-weight:800;color:#8a9a8e;line-height:1}\n#ttsi .tt-cell.tt-on{background:#fff3c4;border-color:#f2c53d}\n#ttsi .tt-cell.tt-tg{background:#ffd84d;border-color:#d6a91c;box-shadow:0 0 0 3px rgba(255,216,77,.5)}\n#ttsi .tt-cell.tt-ok{background:#dcf5d3;border-color:#7cc56a}\n#ttsi .tt-cell.tt-gv{color:#7d8f81}\n#ttsi .tt-cell.tt-ht{color:#d08a00}\n#ttsi .tt-cell.tt-pop{animation:tt-cpop .35s}\n#ttsi .tt-cell.tt-no,#ttsi .tt-key.tt-no{animation:tt-shake .4s;background:#ffd5d5}\n@keyframes tt-cpop{50%{transform:scale(1.22)}}\n@keyframes tt-shake{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}\n#ttsi .tt-clue{flex:0 0 auto;display:flex;align-items:stretch;gap:6px}\n#ttsi .tt-ct{flex:1;min-width:0;background:#fff;border-radius:16px;padding:6px 10px;box-shadow:0 4px 0 #c9d9cc;min-height:64px;display:flex;flex-direction:column;justify-content:center}\n#ttsi .tt-ct b{font-size:11.5px;font-weight:800;color:#fff;background:var(--acc);border-radius:99px;padding:1px 9px;align-self:flex-start;margin-bottom:3px}\n#ttsi .tt-ct span{font-size:16px;font-weight:600;line-height:1.3}\n#ttsi .tt-arw{width:40px;border-radius:14px;background:#fff;box-shadow:0 4px 0 #c9d9cc;font-size:18px;font-weight:800;color:var(--accd);flex:0 0 auto}\n#ttsi .tt-tools{flex:0 0 auto;display:flex;gap:8px;margin-top:8px}\n#ttsi .tt-btn{flex:1;min-height:46px;border-radius:14px;background:#fff;box-shadow:0 4px 0 #c9d9cc;font-weight:800;font-size:14px;color:#36513c}\n#ttsi .tt-kb{flex:0 0 auto;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:9px;padding-bottom:4px}\n#ttsi .tt-key{background:#fffaf0;border-radius:13px;box-shadow:0 5px 0 #e0c98e;font-family:'Fredoka',sans-serif;font-weight:700;color:#3a2f12;display:flex;align-items:center;justify-content:center;position:relative}\n#ttsi .tt-key.tt-big{width:58px;height:58px;font-size:28px}\n#ttsi .tt-key.tt-sm{width:calc((100% - 48px)/9);height:48px;font-size:21px}\n#ttsi .tt-key.tt-help{animation:tt-wig .6s ease-in-out infinite;background:#ffe680}\n@keyframes tt-wig{25%{transform:rotate(-8deg) scale(1.08)}75%{transform:rotate(8deg) scale(1.08)}}\n#ttsi .tt-hand{position:absolute;width:44px;height:52px;pointer-events:none;z-index:30;animation:tt-tap 1s ease-in-out infinite}\n#ttsi .tt-ring{position:absolute;border-radius:16px;border:4px solid #ff8a3d;pointer-events:none;z-index:29;animation:tt-pulse 1s infinite}\n@keyframes tt-tap{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}\n/* toast, konfeti, akhir */\n#ttsi .tt-toast{position:absolute;left:50%;top:84px;transform:translateX(-50%);background:#fff;border-radius:99px;padding:8px 18px;font-weight:800;font-size:15px;color:var(--accd);box-shadow:0 6px 18px rgba(0,0,0,.15);z-index:40;white-space:nowrap;animation:tt-toast 1.8s forwards;pointer-events:none}\n@keyframes tt-toast{0%{opacity:0;margin-top:-10px}12%,80%{opacity:1;margin-top:0}100%{opacity:0}}\n#ttsi .tt-cf{position:absolute;top:-16px;width:10px;height:14px;z-index:50;pointer-events:none;border-radius:3px;animation:tt-cfall 2.6s ease-in forwards}\n@keyframes tt-cfall{to{transform:translate(var(--dx),110vh) rotate(720deg)}}\n#ttsi .tt-ov{position:absolute;inset:0;background:rgba(20,50,30,.45);z-index:45;display:none;align-items:center;justify-content:center;padding:16px}\n#ttsi .tt-ov.tt-show{display:flex}\n#ttsi .tt-end{background:#fff;border-radius:26px;padding:16px 16px 14px;width:100%;max-width:400px;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.12);max-height:100%;overflow:auto}\n#ttsi .tt-end h3{font-family:'Fredoka',sans-serif;font-size:28px;color:var(--accd);line-height:1.1}\n#ttsi .tt-stars{display:flex;justify-content:center;gap:6px;margin:6px 0}\n#ttsi .tt-stars svg{width:54px;height:54px}\n#ttsi .tt-stars svg.tt-mid{width:66px;height:66px;margin-top:-10px}\n#ttsi .tt-nums{display:flex;gap:8px;margin:8px 0}\n#ttsi .tt-nums div{flex:1;background:#f3faf1;border-radius:14px;padding:6px}\n#ttsi .tt-nums b{display:block;font-family:'Fredoka',sans-serif;font-size:24px;color:var(--accd);line-height:1.1}\n#ttsi .tt-nums span{font-size:12px;font-weight:800;color:#6d7f71}\n#ttsi .tt-rev{font-size:13px;font-weight:800;color:#5b4a1a;background:#fff6dc;border-radius:14px;padding:7px 10px;margin:6px 0}\n#ttsi .tt-rev em{font-style:normal;display:inline-block;background:#fff;border:2px solid #f1dc9f;border-radius:99px;padding:1px 8px;margin:3px 2px 0;color:#8a5a00}\n#ttsi .tt-eb{display:flex;flex-direction:column;gap:8px;margin-top:8px}\n#ttsi .tt-eb .tt-btn{min-height:50px;font-size:16px}\n#ttsi .tt-btn.tt-pri{background:var(--acc);color:#fff;box-shadow:0 5px 0 var(--accd)}\n#ttsi .tt-btn.tt-wa{background:#ffd83d;color:#5b3d00;box-shadow:0 5px 0 #d6a91c;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:14px;padding:6px 10px;line-height:1.2}\n#ttsi .tt-brandline{margin-top:10px;font-size:12px;font-weight:800;color:var(--accd)}\n#ttsi .tt-brandline a{color:var(--accd);text-decoration:none}\n#ttsi .tt-gift{display:flex;align-items:center;gap:8px;background:#ffd83d;color:#5b3d00;border-radius:99px;padding:7px 16px 7px 8px;font-weight:800;font-size:14px;box-shadow:0 5px 0 #d6a91c;animation:tt-gwig 6s ease-in-out infinite;transform-origin:50% 60%}\n#ttsi .tt-gift svg{width:30px;height:30px;flex:0 0 auto}\n#ttsi .tt-gift small{display:block;font-size:11px;font-weight:600;opacity:.85}\n#ttsi .tt-gift span{text-align:left;line-height:1.15}\n#ttsi .tt-floatbar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:8px;z-index:5;align-items:stretch}\n#ttsi .tt-floatbar .tt-gift{flex:1.5;min-width:0;justify-content:center;font-size:13px;padding:7px 10px 7px 6px}\n#ttsi .tt-gsm{width:58px;flex:0 0 auto;padding:0;justify-content:center;border-radius:14px}\n#ttsi .tt-gsm svg{width:32px;height:32px}\n@keyframes tt-gwig{0%,84%,100%{transform:rotate(0) scale(1)}87%{transform:rotate(-7deg) scale(1.08)}90%{transform:rotate(7deg) scale(1.08)}93%{transform:rotate(-5deg) scale(1.05)}96%{transform:rotate(4deg)}}\n#ttsi .tt-gov{position:absolute;inset:0;background:rgba(20,50,30,.5);z-index:60;display:none;align-items:center;justify-content:center;padding:18px}\n#ttsi .tt-gov.tt-show{display:flex}\n#ttsi .tt-gbox{background:#fff;border-radius:26px;padding:18px 16px 14px;width:100%;max-width:380px;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.12)}\n#ttsi .tt-gbox svg{width:64px;height:64px}\n#ttsi .tt-gbox h3{font-family:'Fredoka',sans-serif;font-weight:700;font-size:25px;color:var(--accd);line-height:1.15;margin-top:4px}\n#ttsi .tt-gbox p{font-size:14px;font-weight:500;color:#4a5a4e;margin:6px 0 12px;line-height:1.45}\n#ttsi .tt-join{display:flex;align-items:center;justify-content:center;min-height:54px;border-radius:16px;color:#fff;font-weight:700;font-size:16px;text-decoration:none;margin-top:9px}\n#ttsi .tt-jwa{background:#25b35a;box-shadow:0 5px 0 #17803d}\n#ttsi .tt-jtg{background:#229ed9;box-shadow:0 5px 0 #15729e}\n#ttsi .tt-join:active{transform:translateY(3px)}\n#ttsi .tt-later{margin-top:12px;font-size:13px;font-weight:600;color:#6d7f71;padding:8px}\n#ttsi .tt-endgift{justify-content:center;min-height:54px}\n#ttsi .tt-saran{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;background:#fff;border-radius:99px;box-shadow:0 5px 0 #c9d9cc;padding:7px 10px 7px 8px;text-decoration:none;color:var(--accd);font-weight:800;font-size:13px;line-height:1.15}\n#ttsi .tt-saran svg{width:28px;height:28px;flex:0 0 auto}\n#ttsi .tt-saran small{display:block;font-size:11px;font-weight:600;color:#6d7f71}\n#ttsi .tt-saran:active{transform:translateY(3px)}\n#ttsi .tt-wm{position:absolute;right:12px;bottom:6px;font-size:10px;font-weight:800;color:rgba(30,107,46,.55);pointer-events:none}"; document.head.appendChild(st);
  }
})();
(function(){
var ROOT = document.getElementById("ttsi");
if(!ROOT) return;

/* ================= DATA GAME =================
   Setiap TTS: judul, catatan (boleh kosong), baris & kolom kotak,
   kata: [nomor, arah ("a" = mendatar, "d" = menurun), baris, kolom, JAWABAN, soal]
   Baris/kolom dihitung dari 0 (kiri atas). Jawaban huruf kapital tanpa spasi.
   Mengubah teks soal aman. Mengubah jawaban/posisi: pastikan huruf yang bersilangan sama. */
var TTS = [
  {judul:"Rukun Islam", catatan:"", baris:10, kolom:10, kata:[
      [4, "a", 1, 5, "HAJI", "Rukun Islam kelima, ke Baitullah bagi yang mampu"],
      [5, "a", 2, 1, "PUASA", "Menahan makan dan minum dari terbit fajar sampai Maghrib"],
      [6, "a", 4, 2, "RAMADHAN", "Bulan diwajibkannya puasa"],
      [8, "a", 6, 0, "KABAH", "Kiblat kaum muslimin di Masjidil Haram (Ka'bah)"],
      [1, "d", 0, 3, "SYAHADAT", "Rukun Islam pertama, bersaksi tiada yang berhak disembah selain Allah"],
      [2, "d", 0, 5, "SHALAT", "Ibadah wajib lima waktu sehari semalam"],
      [3, "d", 0, 8, "FITRAH", "Zakat ... dibayar di akhir bulan Ramadhan"],
      [7, "d", 5, 1, "ZAKAT", "Mengeluarkan sebagian harta untuk orang yang berhak"]
  ]},
  {judul:"Rukun Iman", catatan:"", baris:11, kolom:10, kata:[
      [3, "a", 1, 5, "KITAB", "Iman kepada ...-... Allah, rukun iman ketiga"],
      [4, "a", 3, 5, "ALLAH", "Satu-satunya yang berhak disembah"],
      [7, "a", 7, 3, "KIAMAT", "Hari akhir disebut juga hari ..."],
      [9, "a", 10, 0, "JIBRIL", "Malaikat yang menyampaikan wahyu"],
      [1, "d", 0, 5, "AKBAR", "Allahu ..., artinya Allah Maha Besar"],
      [2, "d", 0, 8, "MALAIKAT", "Makhluk Allah yang diciptakan dari cahaya"],
      [5, "d", 5, 3, "TAKDIR", "Qadha dan qadar disebut juga ..."],
      [6, "d", 6, 5, "RASUL", "Utusan Allah yang membawa syariat"],
      [8, "d", 7, 7, "ARSY", "Allah berada di atas langit, di atas ..."]
  ]},
  {judul:"Kisah Para Nabi", catatan:"Ucapkan 'alaihissalam untuk para nabi", baris:9, kolom:9, kata:[
      [4, "a", 1, 0, "YUSUF", "Nabi yang pandai menafsirkan mimpi"],
      [5, "a", 3, 0, "MUHAMMAD", "Nabi terakhir, shallallahu 'alaihi wa sallam"],
      [6, "a", 5, 6, "ISA", "Nabi yang dilahirkan oleh Maryam 'alaihassalam"],
      [8, "a", 6, 0, "MUSA", "Dengan izin Allah, tongkat nabi ini membelah laut"],
      [9, "a", 7, 3, "NUH", "Nabi yang membuat kapal besar atas perintah Allah"],
      [1, "d", 0, 1, "YUNUS", "Nabi yang berdoa di dalam perut ikan besar"],
      [2, "d", 0, 3, "SULAIMAN", "Nabi sekaligus raja, putra Nabi Dawud"],
      [3, "d", 0, 6, "IBRAHIM", "Nabi yang Allah selamatkan dari api"],
      [7, "d", 5, 8, "ADAM", "Nabi dan manusia pertama"]
  ]},
  {judul:"Haji dan Umrah", catatan:"", baris:9, kolom:9, kata:[
      [2, "a", 1, 2, "IHRAM", "Niat memulai haji atau umrah, dengan pakaian khusus"],
      [4, "a", 3, 1, "TAHALLUL", "Keluar dari ihram, ditandai mencukur atau memendekkan rambut"],
      [6, "a", 5, 0, "MAKKAH", "Kota tempat Ka'bah berada"],
      [7, "a", 6, 6, "SAI", "Berjalan antara bukit Shafa dan Marwah"],
      [8, "a", 7, 0, "ZAMZAM", "Air yang diberkahi di Masjidil Haram"],
      [1, "d", 0, 2, "MINA", "Tempat bermalam dan melempar jumrah"],
      [3, "d", 2, 7, "JUMRAH", "Melempar ... di Mina"],
      [4, "d", 3, 1, "THAWAF", "Mengelilingi Ka'bah tujuh kali"],
      [5, "d", 3, 4, "ARAFAH", "Wukuf dilakukan di padang ..."]
  ]},
  {judul:"Kitab Suci dan Al-Qur'an", catatan:"", baris:10, kolom:10, kata:[
      [2, "a", 1, 4, "INJIL", "Kitab yang diturunkan kepada Nabi Isa"],
      [4, "a", 3, 7, "JUZ", "Al-Qur'an terdiri dari 30 ..."],
      [6, "a", 5, 3, "FATIHAH", "Surat pertama dalam mushaf (Al-...)"],
      [8, "a", 7, 0, "ZABUR", "Kitab yang diturunkan kepada Nabi Dawud"],
      [9, "a", 8, 4, "AYAT", "Bagian-bagian kecil di dalam surat"],
      [1, "d", 0, 8, "ALQURAN", "Kitab yang diturunkan kepada Nabi Muhammad"],
      [3, "d", 1, 5, "NAS", "Surat terakhir dalam mushaf (An-...)"],
      [5, "d", 4, 4, "TAURAT", "Kitab yang diturunkan kepada Nabi Musa"],
      [7, "d", 5, 6, "IQRA", "Kata pertama yang turun, artinya bacalah"]
  ]},
  {judul:"Ayo Shalat", catatan:"", baris:11, kolom:8, kata:[
      [4, "a", 3, 0, "MAGHRIB", "Shalat wajib tiga rakaat saat matahari terbenam"],
      [5, "a", 5, 4, "AZAN", "Panggilan untuk shalat"],
      [7, "a", 7, 0, "SUBUH", "Shalat wajib dua rakaat di waktu fajar"],
      [8, "a", 9, 0, "ZUHUR", "Shalat wajib empat rakaat di siang hari"],
      [1, "d", 0, 1, "ISYA", "Shalat wajib empat rakaat di waktu malam"],
      [2, "d", 0, 3, "WUDHU", "Bersuci dengan air sebelum shalat"],
      [3, "d", 1, 6, "KIBLAT", "Arah yang kita hadapi saat shalat"],
      [5, "d", 5, 4, "ASHAR", "Shalat wajib empat rakaat di sore hari"],
      [6, "d", 6, 1, "SUJUD", "Gerakan shalat dengan dahi menempel di lantai"]
  ]},
  {judul:"Bulan Hijriah", catatan:"", baris:11, kolom:10, kata:[
      [5, "a", 3, 4, "SYAWAL", "Bulan kesepuluh, awalnya hari raya Idul Fitri"],
      [6, "a", 5, 0, "MUHARRAM", "Bulan pertama kalender Hijriah"],
      [8, "a", 8, 0, "HIJRAH", "Kalender ini dihitung sejak ... Nabi ke Madinah"],
      [1, "d", 0, 8, "SAFAR", "Bulan kedua kalender Hijriah"],
      [2, "d", 1, 2, "DZULHIJJAH", "Bulan kedua belas, bulan ibadah haji"],
      [3, "d", 1, 6, "SYABAN", "Bulan kedelapan, sebelum Ramadhan (Sya'ban)"],
      [4, "d", 3, 0, "RAMADHAN", "Bulan kesembilan, bulan puasa"],
      [7, "d", 5, 4, "RAJAB", "Bulan haram, bulan ketujuh kalender Hijriah"]
  ]},
  {judul:"Akhlak Terpuji", catatan:"", baris:11, kolom:10, kata:[
      [2, "a", 1, 4, "IKHLAS", "Beramal hanya mengharap wajah Allah"],
      [3, "a", 3, 6, "MAAF", "Memberi ... kepada teman yang berbuat salah"],
      [4, "a", 6, 4, "SYUKUR", "Mengucap Alhamdulillah dan memakai nikmat Allah untuk kebaikan"],
      [5, "a", 9, 4, "AMANAH", "Dapat dipercaya menjaga titipan"],
      [6, "a", 10, 0, "JUJUR", "Berkata sesuai kenyataan"],
      [1, "d", 0, 8, "TAWADHU", "Rendah hati, tidak sombong"],
      [3, "d", 3, 6, "MALU", "Sifat yang termasuk cabang iman, membuat enggan berbuat buruk"],
      [4, "d", 6, 4, "SABAR", "Menahan diri ketika mendapat kesulitan"]
  ]},
  {judul:"Dzikir & Ucapan Harian", catatan:"", baris:13, kolom:11, kata:[
      [4, "a", 1, 0, "SUBHANALLAH", "Diucapkan untuk menyucikan Allah, artinya Maha Suci Allah"],
      [6, "a", 3, 0, "INSYAALLAH", "Diucapkan saat berencana esok hari"],
      [7, "a", 8, 5, "AAMIIN", "Diucapkan setelah doa"],
      [8, "a", 11, 0, "MASYAALLAH", "Diucapkan saat melihat sesuatu yang bagus"],
      [1, "d", 0, 0, "ISTIGHFAR", "Memohon ampun kepada Allah disebut ..."],
      [2, "d", 0, 4, "SALAM", "Assalamu'alaikum adalah ucapan ..."],
      [3, "d", 0, 8, "ALHAMDULILLAH", "Diucapkan setelah makan dan setelah bersin"],
      [5, "d", 1, 2, "BISMILLAH", "Diucapkan sebelum makan"]
  ]},
  {judul:"Nabi Muhammad", catatan:"Ucapkan shallallahu 'alaihi wa sallam", baris:11, kolom:9, kata:[
      [1, "a", 0, 2, "MADINAH", "Kota tujuan hijrah Nabi"],
      [6, "a", 5, 0, "AMINAH", "Nama ibu Nabi"],
      [8, "a", 7, 0, "KHADIJAH", "Istri pertama Nabi"],
      [9, "a", 9, 2, "QURAISY", "Suku Nabi di Makkah"],
      [2, "d", 0, 3, "AMIN", "Gelar Nabi sejak muda: Al-..., yang terpercaya"],
      [3, "d", 0, 7, "ABDULLAH", "Nama ayah Nabi"],
      [4, "d", 4, 0, "MAKKAH", "Kota kelahiran Nabi"],
      [5, "d", 4, 2, "HIRA", "Gua tempat wahyu pertama turun"],
      [7, "d", 5, 5, "HIJRAH", "Pindahnya Nabi dari Makkah ke Madinah"]
  ]},
  {judul:"Para Sahabat", catatan:"Ucapkan radhiyallahu 'anhum untuk para sahabat", baris:10, kolom:10, kata:[
      [2, "a", 1, 6, "ALI", "... bin Abi Thalib, khalifah keempat"],
      [4, "a", 3, 4, "UTSMAN", "... bin Affan, khalifah ketiga"],
      [5, "a", 5, 0, "ABUBAKAR", "Khalifah pertama, bergelar Ash-Shiddiq"],
      [6, "a", 8, 2, "UMAR", "... bin Khattab, khalifah kedua"],
      [1, "d", 0, 8, "BILAL", "Sahabat yang mengumandangkan azan di Madinah"],
      [2, "d", 1, 6, "ANSHAR", "Penduduk Madinah yang menolong kaum Muhajirin"],
      [3, "d", 3, 0, "KHALID", "... bin Walid, bergelar Pedang Allah"],
      [4, "d", 3, 4, "UBAIDAH", "Abu ... bin Jarrah, orang kepercayaan umat ini"]
  ]},
  {judul:"Perlengkapan Ibadah", catatan:"", baris:10, kolom:10, kata:[
      [2, "a", 0, 5, "SIWAK", "Kayu untuk membersihkan gigi, sunnah Nabi"],
      [4, "a", 1, 0, "MUKENA", "Pakaian yang biasa dipakai perempuan Indonesia untuk menutup aurat saat shalat"],
      [5, "a", 4, 0, "MASJID", "Tempat shalat berjamaah"],
      [7, "a", 9, 0, "MIMBAR", "Tempat khatib berkhutbah"],
      [1, "d", 0, 1, "MUSHAF", "Al-Qur'an yang ditulis dan dibukukan"],
      [2, "d", 0, 5, "SAJADAH", "Alas untuk shalat"],
      [3, "d", 0, 9, "KOPYAH", "Penutup kepala yang biasa dipakai laki-laki Indonesia"],
      [6, "d", 4, 3, "JILBAB", "Pakaian muslimah untuk menutup aurat"]
  ]}
];

var TINGKAT = [
  {nama:"Mudah", ket:"TK - Kelas 1"},
  {nama:"Sedang", ket:"Kelas 2 - 3"},
  {nama:"Sulit", ket:"Kelas 4 ke atas"}
];
var LINK_WA = "https://wa.me/6287702009035?text=" + encodeURIComponent("Assalamu'alaikum, saya mau gabung Teman Hurufa dan dapat worksheet TTS Islami");
var LINK_TG = "https://t.me/hurufacom";
var JUMLAH_GRATIS = 7; /* taman 1-7 bisa dimainkan; sisanya ajakan ke Versi Lengkap di saluran */
var EMAIL_SARAN = "kontak.hurufa@gmail.com";
var LINK_SARAN = "mailto:" + EMAIL_SARAN + "?subject=" + encodeURIComponent("Masukan TTS Islami (Hurufa)") +
  "&body=" + encodeURIComponent("Assalamu'alaikum Hurufa,\n\nUsia anak: \nBagian yang disukai: \nBagian yang sulit: \nSaran: \n\nJazakumullahu khairan.");
var LINK_SALURAN_WA = "https://whatsapp.com/channel/0029Vb8tP3C4IBhBoShl7I3z";
var SUASANA = [ /* langit atas, langit bawah, bukit 1-3, matahari, aksen, aksen gelap */
  ["#8fd3ff","#e9f8ff","#a3df7c","#6cc35a","#3f9e48","#ffe27a","#2f9a46","#1e6b2e"],
  ["#ffb48a","#ffe9cf","#b5d77a","#7fbf5c","#4f9a4a","#ffd36b","#e0743a","#9a4a1c"],
  ["#8fe3d6","#ecfffb","#8fdcae","#52b98a","#2e8f70","#fff1a6","#1f9a80","#13695a"],
  ["#b9b7ff","#f1efff","#a9dc8a","#73c06a","#46985a","#ffe08a","#6a62d8","#3f3a9a"]
];
var KUNCI = "ttsiHurufaV1";
/* ============== akhir DATA GAME ============== */

var S = {lvl:0, bintang:{}, rekor:{}, pandu:0};
try{ var sv = JSON.parse(localStorage.getItem(KUNCI)); if(sv) for(var k in sv) S[k] = sv[k]; }catch(e){}
function simpan(){ try{ localStorage.setItem(KUNCI, JSON.stringify(S)); }catch(e){} }

/* ---------- suara (hanya desis/noise, tanpa nada) ---------- */
var ctx = null, bunyi = true;
function siapAudio(){ if(!ctx){ var A = window.AudioContext || window.webkitAudioContext; if(A){ try{ ctx = new A(); }catch(e){} } } if(ctx && ctx.state === "suspended") ctx.resume(); }
function desis(dur, tipe, f0, f1, vol, q){
  if(!ctx || !bunyi) return;
  var n = ctx.sampleRate * dur | 0, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for(var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  var s = ctx.createBufferSource(); s.buffer = b;
  var f = ctx.createBiquadFilter(); f.type = tipe; f.Q.value = q || 0.7;
  var t = ctx.currentTime; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  var g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(ctx.destination); s.start();
}
function sPop(){ desis(0.08, "lowpass", 2500, 300, 0.55); }
function sSalah(){ desis(0.16, "lowpass", 420, 120, 0.6); }
function sTetes(){ desis(0.12, "bandpass", 1800, 600, 0.45, 6); setTimeout(function(){ desis(0.12, "bandpass", 1500, 500, 0.35, 6); }, 140); }
function sAngin(){ desis(1.1, "bandpass", 400, 1300, 0.28); }
function bacakan(t){
  if(!bunyi || !window.speechSynthesis) return;
  try{ speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/\.\.\./g, " titik titik ")); u.lang = "id-ID"; u.rate = 0.95; speechSynthesis.speak(u); }catch(e){}
}

/* ---------- alat bantu ---------- */
function el(tag, cls, html){ var e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
function $(sel){ return ROOT.querySelector(sel); }
function bintangSVG(on, cls){
  return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24"><path d="M12 2.2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6L2.5 9.1l6.6-.8z" fill="' + (on ? "#ffd83d" : "#e2e8e3") + '" stroke="' + (on ? "#d6a91c" : "#c7d0c9") + '" stroke-width="1.4" stroke-linejoin="round"/></svg>';
}
function bintangTeks(n){ var s = ""; for(var i = 0; i < 3; i++) s += i < n ? "\u2b50" : "\u2606"; return s; }
function setSuasana(i){
  var p = SUASANA[i % SUASANA.length], v = ["--s1","--s2","--h1","--h2","--h3","--sun","--acc","--accd"];
  for(var j = 0; j < v.length; j++) ROOT.style.setProperty(v[j], p[j]);
}
function toast(t){ var o = $(".tt-toast"); if(o) o.parentNode.removeChild(o); o = el("div", "tt-toast", t); ROOT.appendChild(o); setTimeout(function(){ if(o.parentNode) o.parentNode.removeChild(o); }, 1900); }
function konfeti(n){
  var warna = ["#ffd83d","#ff8fb1","#7be27f","#7fd3ff","#ffffff","#ffb36b"];
  for(var i = 0; i < n; i++){
    var c = el("div", "tt-cf"); c.style.left = (Math.random() * 100) + "%"; c.style.background = warna[i % warna.length];
    c.style.setProperty("--dx", (Math.random() * 120 - 60) + "px"); c.style.animationDelay = (Math.random() * 0.6) + "s";
    c.style.animationDuration = (2 + Math.random() * 1.4) + "s"; if(i % 3 === 0) c.style.borderRadius = "50%";
    ROOT.appendChild(c); (function(c){ setTimeout(function(){ if(c.parentNode) c.parentNode.removeChild(c); }, 4200); })(c);
  }
}
function hujanKelopak(){
  for(var i = 0; i < 26; i++){
    var c = el("div", "tt-cf"); c.style.left = (Math.random() * 100) + "%";
    c.style.background = ["#ffc2d6","#ffffff","#ffe9a8"][i % 3]; c.style.borderRadius = "60% 60% 60% 0";
    c.style.width = "14px"; c.style.height = "11px"; c.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    c.style.animationDelay = (Math.random() * 0.9) + "s"; c.style.animationDuration = (2.6 + Math.random()) + "s";
    ROOT.appendChild(c); (function(c){ setTimeout(function(){ if(c.parentNode) c.parentNode.removeChild(c); }, 4800); })(c);
  }
}

/* ---------- worksheet gratis: tombol & pop up gabung saluran ---------- */
var kadoSVG = '<svg viewBox="0 0 40 40"><rect x="6" y="16" width="28" height="20" rx="3" fill="#ff7aa8"/><rect x="4" y="11" width="32" height="8" rx="2.5" fill="#ff5a8f"/><rect x="17.5" y="11" width="5" height="25" fill="#fff3b0"/><path d="M20 11c-3-6-10-7-10-2 0 3 6 3 10 2zm0 0c3-6 10-7 10-2 0 3-6 3-10 2z" fill="#fff3b0" stroke="#e0a000" stroke-width="1.2"/></svg>';
function tombolKado(cls){ return '<button class="tt-gift ' + (cls || "") + '" aria-label="Worksheet Islami gratis">' + kadoSVG + '<span>Worksheet Islami GRATIS<small>ketuk untuk ambil</small></span></button>'; }
function tombolKadoKecil(){ return '<button class="tt-gift tt-gsm" aria-label="Worksheet Islami gratis">' + kadoSVG + '</button>'; }
function bukaLengkap(){
  gov.innerHTML = '<div class="tt-gbox">' + kadoSVG + '<h3>Mau Lanjut?</h3>' +
    '<p>Aplikasi TTS versi lengkap tersedia di saluran Hurufa.</p>' +
    '<a class="tt-join tt-jwa" href="' + LINK_SALURAN_WA + '" target="_blank" rel="noopener">Gabung Saluran WhatsApp</a>' +
    '<a class="tt-join tt-jtg" href="' + LINK_TG + '" target="_blank" rel="noopener">Gabung Channel Telegram</a>' +
    '<button class="tt-later">Nanti saja</button></div>';
  ov.classList.remove("tt-show"); gov.classList.add("tt-show"); sAngin();
}
function bukaKado(){
  gov.innerHTML = '<div class="tt-gbox">' + kadoSVG + '<h3>Worksheet Islami Gratis</h3>' +
    '<p>TTS, mewarnai, hijaiyah, dan worksheet Islami lainnya dibagikan berkala di saluran Hurufa. Gabung gratis, lalu unduh dari sana.</p>' +
    '<a class="tt-join tt-jwa" href="' + LINK_SALURAN_WA + '" target="_blank" rel="noopener">Gabung Saluran WhatsApp</a>' +
    '<a class="tt-join tt-jtg" href="' + LINK_TG + '" target="_blank" rel="noopener">Gabung Saluran Telegram</a>' +
    '<button class="tt-later">Nanti saja</button></div>';
  gov.classList.add("tt-show"); sPop();
}

/* ---------- layar penuh ---------- */
function layarPenuh(paksa){
  var d = document, on = d.fullscreenElement || d.webkitFullscreenElement;
  if(on && !paksa){ var x = d.exitFullscreen || d.webkitExitFullscreen; if(x) try{ x.call(d); }catch(e){} ROOT.classList.remove("tt-fix"); }
  else if(ROOT.classList.contains("tt-fix") && !paksa){ ROOT.classList.remove("tt-fix"); }
  else {
    ROOT.classList.add("tt-fix");
    var f = ROOT.requestFullscreen || ROOT.webkitRequestFullscreen;
    if(f && !on){ try{ var pr = f.call(ROOT); if(pr && pr.catch) pr.catch(function(){}); }catch(e){} }
  }
  setTimeout(atur, 350);
}
function fsBerubah(){ if(!(document.fullscreenElement || document.webkitFullscreenElement)) ROOT.classList.remove("tt-fix"); setTimeout(atur, 200); }
document.addEventListener("fullscreenchange", fsBerubah);
document.addEventListener("webkitfullscreenchange", fsBerubah);

/* ---------- bangun latar ---------- */
ROOT.innerHTML = "";
var bg = el("div", "tt-bg");
bg.appendChild(el("div", "tt-sun"));
var awanSVG = '<svg width="120" height="54" viewBox="0 0 120 54"><ellipse cx="38" cy="34" rx="30" ry="18" fill="#fff"/><ellipse cx="66" cy="24" rx="30" ry="22" fill="#fff"/><ellipse cx="92" cy="36" rx="24" ry="15" fill="#fff"/><rect x="14" y="34" width="96" height="18" rx="9" fill="#fff"/></svg>';
[[8, 46, 0], [22, 60, -22], [3, 75, -48]].forEach(function(a, i){
  var c = el("div", "tt-cloud", awanSVG); c.style.top = a[0] + "%"; c.style.animationDuration = a[1] + "s"; c.style.animationDelay = a[2] + "s";
  c.style.transform = "scale(" + (1 - i * 0.18) + ")"; bg.appendChild(c);
});
var bunga = "";
[[40,78],[90,88],[150,80],[230,92],[300,84],[360,94],[60,100],[270,104]].forEach(function(p, i){
  var col = ["#fff","#ffc2d6","#ffe680"][i % 3], r = 4;
  for(var k = 0; k < 5; k++){ var a = k * 1.2566; bunga += '<circle cx="' + (p[0] + Math.cos(a) * r).toFixed(1) + '" cy="' + (p[1] + Math.sin(a) * r).toFixed(1) + '" r="3.2" fill="' + col + '"/>'; }
  bunga += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#ffb300"/>';
});
bg.insertAdjacentHTML("beforeend", '<svg class="tt-hills" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice">' +
  '<path d="M0 50 Q70 10 150 42 T300 30 T400 40 V120 H0Z" style="fill:var(--h1)"/>' +
  '<path d="M0 72 Q90 40 190 68 T400 60 V120 H0Z" style="fill:var(--h2)"/>' +
  '<path d="M0 96 Q120 70 240 94 T400 88 V120 H0Z" style="fill:var(--h3)"/>' + bunga + '</svg>');
for(var pi = 0; pi < 9; pi++){
  var pt = el("div", "tt-petal" + (pi % 3 === 2 ? " tt-leaf" : ""));
  pt.style.left = (pi * 11 + Math.random() * 8) + "%"; pt.style.background = ["#ffc2d6","#ffffff","#7cc56a"][pi % 3];
  pt.style.animationDuration = (11 + Math.random() * 8) + "s"; pt.style.animationDelay = (-Math.random() * 18) + "s";
  bg.appendChild(pt);
}
ROOT.appendChild(bg);
var app = el("div", "tt-app"); ROOT.appendChild(app);

function tombolAtas(){
  return '<button class="tt-ib tt-snd" aria-label="Suara">' + (bunyi ? "\ud83d\udd0a" : "\ud83d\udd07") + '</button>' +
         '<button class="tt-ib tt-fs" aria-label="Layar penuh">\u26f6</button>';
}

/* ---------- layar pembuka ---------- */
var scStart = el("div", "tt-scr tt-start");
function ilustrasi(){
  var t = "", A = [["I",0,0],["M",1,0],["A",2,0],["N",3,0],["S",0,1],["L",0,2],["A",0,3],["M",0,4]], warna = ["#ffd83d","#fff","#fff","#fff","#fff","#fff","#fff","#fff"];
  A.forEach(function(a, i){
    var x = 40 + a[1] * 32, y = 8 + a[2] * 28;
    t += '<rect x="' + x + '" y="' + y + '" width="28" height="26" rx="6" fill="' + warna[i] + '" stroke="#3f9e48" stroke-width="2.5"/>' +
         '<text x="' + (x + 14) + '" y="' + (y + 20) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="800" font-size="18" fill="#1e6b2e">' + a[0] + '</text>';
  });
  t += '<g transform="translate(160,106)"><circle cx="0" cy="-9" r="7" fill="#ffc2d6"/><circle cx="8.5" cy="-3" r="7" fill="#ffc2d6"/><circle cx="5" cy="7" r="7" fill="#ffc2d6"/><circle cx="-5" cy="7" r="7" fill="#ffc2d6"/><circle cx="-8.5" cy="-3" r="7" fill="#ffc2d6"/><circle r="5" fill="#ffb300"/></g>';
  t += '<path d="M150 140 q10-20 6-32" stroke="#3f9e48" stroke-width="3" fill="none"/><path d="M150 132 q-14-4-18-14 q14 0 18 14z" fill="#6cc35a"/>';
  return '<svg class="tt-ill" viewBox="0 0 190 150">' + t + '</svg>';
}
function pilihTingkatHTML(){
  var h = '<div class="tt-lv">';
  TINGKAT.forEach(function(t, i){ h += '<button class="tt-lvb' + (S.lvl === i ? " tt-sel" : "") + '" data-lv="' + i + '"><b>' + t.nama + '</b><span>' + t.ket + '</span></button>'; });
  return h + '</div>';
}
function adaProgres(){ for(var k in S.bintang) return true; return false; }
function gambarStart(){
  setSuasana(0);
  scStart.innerHTML = tombolKado() +
    '<div><div class="tt-title">TTS<br><b>Islami</b></div><div class="tt-sub">Teka-Teki Silang untuk Anak Muslim</div></div>' +
    ilustrasi() +
    '<div class="tt-steps"><b>Isi kotak</b> \u00bb <b>Kumpulkan bintang</b> \u00bb <b>Buka taman baru</b></div>' +
    pilihTingkatHTML() +
    '<button class="tt-go">' + (adaProgres() ? "LANJUT<small>belajar</small>" : "MULAI") + '</button>' +
    '<div class="tt-foot">hurufa.com \u2022 t.me/hurufacom</div>';
}
app.appendChild(scStart);

/* ---------- peta taman ---------- */
var scMap = el("div", "tt-scr tt-map");
app.appendChild(scMap);
function terbuka(i){ if(i >= JUMLAH_GRATIS) return false; return i === 0 || !!S.bintang[i - 1]; }
function lengkap(i){ return i >= JUMLAH_GRATIS; }
function totalBintang(){ var t = 0; for(var k in S.bintang) t += S.bintang[k]; return t; }
function gambarPeta(){
  setSuasana(0);
  var h = '<div class="tt-bar"><button class="tt-ib tt-home" aria-label="Keluar">\u2715</button>' +
    '<div class="tt-bt"><b>Peta Taman TTS</b><span>\u2b50 ' + totalBintang() + ' / ' + (JUMLAH_GRATIS * 3) + ' bintang</span></div>' + tombolAtas() + '</div>' +
    '<div class="tt-mh">Pilih Taman</div>' + pilihTingkatHTML() + '<div class="tt-cards">';
  var berikut = -1;
  TTS.forEach(function(p, i){
    var buka = terbuka(i), b = S.bintang[i] || 0;
    if(buka && !b && berikut < 0) berikut = i;
    var full = lengkap(i);
    h += '<button class="tt-card' + (buka ? "" : full ? " tt-full" : " tt-lock") + (berikut === i ? " tt-next" : "") + '" data-tts="' + i + '">' +
      '<i style="background:' + SUASANA[i % SUASANA.length][6] + '">' + (buka ? (i + 1) : "\ud83d\udd12") + '</i>' +
      '<b>' + p.judul + '</b><span>' + (buka ? bintangTeks(b) : full ? "khusus" : "terkunci") + '</span></button>';
  });
  var amplop = '<svg viewBox="0 0 32 32"><rect x="3" y="7" width="26" height="19" rx="4" fill="#dff3e4" stroke="#2f9a46" stroke-width="2.2"/><path d="M5 10l11 8 11-8" fill="none" stroke="#2f9a46" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  scMap.innerHTML = h + '</div><div class="tt-floatbar">' + tombolKado() +
    '<a class="tt-saran" href="' + LINK_SARAN + '" title="' + EMAIL_SARAN + '" aria-label="Kirim masukan dan saran lewat email">' + amplop + '<span>Kirim Saran<small>lewat email</small></span></a></div>';
}

/* ---------- layar main ---------- */
var scPlay = el("div", "tt-scr tt-play");
app.appendChild(scPlay);
var ov = el("div", "tt-ov"); ROOT.appendChild(ov);
var gov = el("div", "tt-gov"); ROOT.appendChild(gov);

var idx, P, G, KATA, cur, kursor, skor, beruntun, salahTotal, bantuan, tapAkhir;
function key(r, c){ return r + "," + c; }

function mulaiTTS(i){
  idx = i; P = TTS[i]; G = {}; KATA = [];
  P.kata.forEach(function(k){
    var w = {no:k[0], dir:k[1], jaw:k[4], soal:k[5], sel:[], beres:false, ulang:false};
    for(var j = 0; j < k[4].length; j++) w.sel.push(k[1] === "a" ? key(k[2], k[3] + j) : key(k[2] + j, k[3]));
    KATA.push(w);
  });
  KATA.forEach(function(w, wi){ w.sel.forEach(function(s, j){
    if(!G[s]){ var rc = s.split(","); G[s] = {ch:w.jaw[j], r:+rc[0], c:+rc[1], kata:[], isi:false, beri:false, salah:0, no:0}; }
    G[s].kata.push(wi); if(j === 0) G[s].no = w.no;
  }); });
  if(S.lvl === 0) KATA.forEach(function(w){ var g = G[w.sel[0]]; g.isi = true; g.beri = true; });
  skor = 0; beruntun = 0; salahTotal = 0; bantuan = 0; tapAkhir = null;
  setSuasana(i);
  scPlay.innerHTML = '<div class="tt-bar"><button class="tt-ib tt-back" aria-label="Kembali ke peta">\u2715</button>' +
    '<div class="tt-bt"><b>' + (i + 1) + '. ' + P.judul + '</b><span class="tt-prog"></span></div>' +
    '<div class="tt-score">0</div>' + tombolAtas() + '</div>' +
    (P.catatan ? '<div class="tt-note">' + P.catatan + '</div>' : "") +
    '<div class="tt-board"><div class="tt-grid"></div><div class="tt-wm">hurufa.com</div></div>' +
    '<div class="tt-clue"><button class="tt-arw tt-prev" aria-label="Soal sebelumnya">\u25c0</button>' +
    '<div class="tt-ct"><b class="tt-cl"></b><span class="tt-cs"></span></div>' +
    '<button class="tt-arw tt-nxt" aria-label="Soal berikutnya">\u25b6</button></div>' +
    '<div class="tt-tools"><button class="tt-btn tt-read">\ud83d\udd08 Bacakan</button><button class="tt-btn tt-hint">\ud83d\udca1 Petunjuk</button>' + tombolKadoKecil() + '</div>' +
    '<div class="tt-kb"></div>';
  var grid = $(".tt-grid");
  for(var s in G){
    var g = G[s], d = el("div", "tt-cell");
    d.setAttribute("data-k", s);
    d.innerHTML = (g.no ? '<i>' + g.no + '</i>' : "") + '<span>' + (g.isi ? g.ch : "&nbsp;") + '</span>';
    g.el = d; grid.appendChild(d);
  }
  tampil(scPlay);
  cur = 0; kursor = kosongPertama(0);
  render(); atur();
  if(!S.pandu) setTimeout(pandu, 400);
}
function kosongPertama(wi, dari){
  var w = KATA[wi], st = dari ? Math.max(0, w.sel.indexOf(dari)) : 0;
  for(var n = 0; n < w.sel.length; n++){ var s = w.sel[(st + n) % w.sel.length]; if(!G[s].isi) return s; }
  return null;
}
function atur(){
  if(!scPlay.classList.contains("tt-show") || !P) return;
  var b = $(".tt-board"), grid = $(".tt-grid"); if(!b) return;
  var aw = b.clientWidth - 16, ah = b.clientHeight - 16;
  var cs = Math.floor(Math.min(aw / P.kolom, ah / P.baris, 46)); if(cs < 18) cs = 18;
  grid.style.width = (cs * P.kolom) + "px"; grid.style.height = (cs * P.baris) + "px";
  for(var s in G){
    var g = G[s], d = g.el;
    d.style.left = (g.c * cs + 1) + "px"; d.style.top = (g.r * cs + 1) + "px";
    d.style.width = (cs - 2) + "px"; d.style.height = (cs - 2) + "px";
    d.style.fontSize = Math.round(cs * 0.62) + "px"; d.style.borderRadius = Math.max(4, cs * 0.2) + "px";
    var i = d.querySelector("i"); if(i) i.style.fontSize = Math.max(8, Math.round(cs * 0.26)) + "px";
  }
}
window.addEventListener("resize", function(){ setTimeout(atur, 60); });

var huruf26 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function gambarKeyboard(){
  var kb = $(".tt-kb"), w = KATA[cur], h = "";
  if(S.lvl === 2){
    for(var i = 0; i < 26; i++) h += '<button class="tt-key tt-sm" data-h="' + huruf26[i] + '">' + huruf26[i] + '</button>';
  } else {
    var set = {}, arr = [];
    for(var j = 0; j < w.jaw.length; j++) set[w.jaw[j]] = 1;
    var pengecoh = "AIUEOKMNRSTLHBDJ".split(""), jml = S.lvl === 0 ? 2 : 5, seed = w.no * 7 + w.jaw.length;
    for(var n = 0; n < pengecoh.length && jml > 0; n++){ var x = pengecoh[(seed + n * 5) % pengecoh.length]; if(!set[x]){ set[x] = 1; jml--; } }
    for(var y in set) arr.push(y);
    arr.sort();
    arr.forEach(function(x){ h += '<button class="tt-key tt-big" data-h="' + x + '">' + x + '</button>'; });
  }
  kb.innerHTML = h;
  kb.setAttribute("data-w", cur);
}
function render(){
  var w = KATA[cur];
  for(var s in G){
    var g = G[s], d = g.el, on = w.sel.indexOf(s) >= 0, ok = true;
    g.kata.forEach(function(wi){ if(!KATA[wi].beres) ok = false; });
    d.className = "tt-cell" + (ok ? " tt-ok" : on ? " tt-on" : "") + (s === kursor && !w.beres ? " tt-tg" : "") + (g.beri ? " tt-gv" : "") + (g.ht ? " tt-ht" : "");
    d.querySelector("span").innerHTML = g.isi ? g.ch : "&nbsp;";
  }
  $(".tt-cl").innerHTML = (w.dir === "a" ? "MENDATAR " : "MENURUN ") + w.no + (w.dir === "a" ? " \u2192" : " \u2193");
  $(".tt-cs").innerHTML = w.soal + ' <span style="color:#8a9a8e;font-size:13px">(' + w.jaw.length + ' huruf)</span>';
  var beres = 0; KATA.forEach(function(k){ if(k.beres) beres++; });
  $(".tt-prog").innerHTML = beres + " / " + KATA.length + " kata \u2022 " + TINGKAT[S.lvl].nama;
  $(".tt-score").innerHTML = skor;
  if($(".tt-kb").getAttribute("data-w") !== String(cur)) gambarKeyboard();
  var help = ROOT.querySelectorAll(".tt-key.tt-help"); for(var i = 0; i < help.length; i++) help[i].classList.remove("tt-help");
  if(kursor && G[kursor].salah >= 2 && !w.beres){ var kk = ROOT.querySelector('.tt-key[data-h="' + G[kursor].ch + '"]'); if(kk) kk.classList.add("tt-help"); }
}
function pilihKata(wi){ cur = wi; kursor = kosongPertama(wi); render(); }
function kataBerikut(arah){
  var n = KATA.length;
  for(var t = 1; t <= n; t++){ var j = (cur + arah * t + n * 2) % n; if(!KATA[j].beres) return pilihKata(j); }
  pilihKata((cur + arah + n) % n);
}
function ketukSel(s){
  var g = G[s]; if(!g) return;
  var ws = g.kata.slice(), pilih;
  if(ws.length > 1 && ws.indexOf(cur) >= 0 && tapAkhir === s) pilih = ws[0] === cur ? ws[1] : ws[0];
  else if(ws.indexOf(cur) >= 0) pilih = cur;
  else { pilih = ws[0]; if(KATA[pilih].beres && ws[1] != null && !KATA[ws[1]].beres) pilih = ws[1]; }
  tapAkhir = s; cur = pilih;
  kursor = g.isi ? kosongPertama(cur, s) : s;
  render();
}
function isiSel(s, lewatBantuan){
  var g = G[s]; g.isi = true; if(lewatBantuan) g.ht = true;
  var baru = [];
  g.kata.forEach(function(wi){ var w = KATA[wi]; if(!w.beres){ var p = true; w.sel.forEach(function(x){ if(!G[x].isi) p = false; }); if(p){ w.beres = true; baru.push(wi); } } });
  g.el.classList.remove("tt-pop"); void g.el.offsetWidth; g.el.classList.add("tt-pop");
  if(baru.length){
    sTetes(); skor += 50 * baru.length;
    baru.forEach(function(){ beruntun++; if(beruntun % 3 === 0){ skor += 30; hujanKelopak(); sAngin(); toast("Masya Allah! 3 kata beruntun +30"); } });
    if(beruntun % 3 !== 0) toast(["Ahsanta! Benar", "Barakallahu fiik!", "Masya Allah, tepat!"][Math.floor(Math.random() * 3)]);
    konfeti(14);
  }
  kursor = KATA[cur].beres ? null : kosongPertama(cur, s);
  render(); bumpSkor();
  var semua = true; KATA.forEach(function(k){ if(!k.beres) semua = false; });
  if(semua) setTimeout(selesai, 700);
  else if(KATA[cur].beres) setTimeout(function(){ kataBerikut(1); }, 650);
}
function bumpSkor(){ var e = $(".tt-score"); if(!e) return; e.classList.remove("tt-bump"); void e.offsetWidth; e.classList.add("tt-bump"); }
function tekanHuruf(h, tombol){
  var w = KATA[cur]; if(w.beres) return;
  if(!kursor) kursor = kosongPertama(cur); if(!kursor) return;
  var g = G[kursor];
  if(h === g.ch){ skor += 10; sPop(); isiSel(kursor, false); }
  else {
    g.salah++; salahTotal++; w.ulang = true; beruntun = 0; sSalah();
    g.el.classList.remove("tt-no"); void g.el.offsetWidth; g.el.classList.add("tt-no");
    if(tombol){ tombol.classList.remove("tt-no"); void tombol.offsetWidth; tombol.classList.add("tt-no"); }
    toast(g.salah >= 2 ? "Lihat huruf yang bergoyang" : "Belum tepat, coba lagi ya");
    render();
  }
}
function petunjuk(){
  var w = KATA[cur]; if(w.beres) return;
  if(!kursor) kursor = kosongPertama(cur); if(!kursor) return;
  bantuan++; w.ulang = true; sPop(); isiSel(kursor, true);
}

/* panduan tangan untuk pertama kali */
var tanganSVG = '<svg viewBox="0 0 44 52" width="44" height="52"><path d="M16 4a4 4 0 0 1 8 0v18l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2l1 2a4 4 0 0 1 4 4v8c0 7-5 12-12 12h-5c-5 0-8-3-10-7L8 33a4 4 0 0 1 6-5l2 2z" fill="#fff" stroke="#233127" stroke-width="2.5" stroke-linejoin="round"/></svg>';
function pandu(){
  if(!kursor || S.pandu) return;
  var k = ROOT.querySelector('.tt-key[data-h="' + G[kursor].ch + '"]'); if(!k) return;
  var rr = ROOT.getBoundingClientRect(), kr = k.getBoundingClientRect();
  var ring = el("div", "tt-ring"), hand = el("div", "tt-hand", tanganSVG);
  ring.style.left = (kr.left - rr.left - 5) + "px"; ring.style.top = (kr.top - rr.top - 5) + "px";
  ring.style.width = (kr.width + 10) + "px"; ring.style.height = (kr.height + 10) + "px";
  hand.style.left = (kr.left - rr.left + kr.width / 2 - 8) + "px"; hand.style.top = (kr.top - rr.top + kr.height * 0.45) + "px";
  ROOT.appendChild(ring); ROOT.appendChild(hand);
  toast("Ketuk huruf yang benar untuk kotak kuning");
  function hapus(){ if(ring.parentNode) ring.parentNode.removeChild(ring); if(hand.parentNode) hand.parentNode.removeChild(hand); S.pandu = 1; simpan(); ROOT.removeEventListener("pointerdown", hapus, true); }
  ROOT.addEventListener("pointerdown", hapus, true);
}

/* ---------- layar akhir ---------- */
function selesai(){
  var nilai = salahTotal + bantuan * 2, bin = nilai <= 3 ? 3 : nilai <= 8 ? 2 : 1;
  var kRekor = idx + "_" + S.lvl, lama = S.rekor[kRekor] || 0, rekorBaru = skor > lama;
  if(rekorBaru) S.rekor[kRekor] = skor;
  if(bin > (S.bintang[idx] || 0)) S.bintang[idx] = bin;
  simpan();
  sAngin(); setTimeout(sTetes, 300); konfeti(60);
  var ulang = KATA.filter(function(w){ return w.ulang; });
  var h = '<div class="tt-end"><h3>Masya Allah, selesai!</h3>' +
    '<div style="font-weight:800;color:#6d7f71;font-size:14px">' + (idx + 1) + '. ' + P.judul + ' \u2022 ' + TINGKAT[S.lvl].nama + '</div>' +
    '<div class="tt-stars">' + bintangSVG(bin >= 1) + bintangSVG(bin >= 2, "tt-mid") + bintangSVG(bin >= 3) + '</div>' +
    '<div class="tt-nums"><div><b>' + skor + '</b><span>poin</span></div><div><b>' + Math.max(skor, lama) + '</b><span>' + (rekorBaru ? "rekor baru!" : "rekor terbaik") + '</span></div></div>';
  if(ulang.length){
    h += '<div class="tt-rev">Yuk ulangi kata ini:<br>';
    ulang.forEach(function(w){ h += '<em>' + w.jaw + '</em>'; });
    h += '</div>';
  } else h += '<div class="tt-rev">Hebat, semua kata benar tanpa bantuan!</div>';
  h += '<div class="tt-eb">' + (idx + 1 < TTS.length ? '<button class="tt-btn tt-pri tt-lanjut">' + "Taman Berikutnya \u25b6" + '</button>' : "") +
    '<div style="display:flex;gap:8px"><button class="tt-btn tt-ulangi">\u21bb Ulangi</button><button class="tt-btn tt-peta">Peta Taman</button></div>' +
    tombolKado("tt-endgift") + '</div>' +
    '<div class="tt-brandline"><a href="https://www.hurufa.com" target="_blank" rel="noopener">hurufa.com</a> \u2022 <a href="' + LINK_TG + '" target="_blank" rel="noopener">t.me/hurufacom</a></div></div>';
  ov.innerHTML = h;
  ov.classList.add("tt-show");
}

/* ---------- navigasi ---------- */
function tampil(sc){
  [scStart, scMap, scPlay].forEach(function(x){ x.classList.remove("tt-show"); });
  sc.classList.add("tt-show"); ov.classList.remove("tt-show");
  if(window.speechSynthesis) try{ speechSynthesis.cancel(); }catch(e){}
}
function keStart(){ gambarStart(); tampil(scStart); }
function kePeta(){ gambarPeta(); tampil(scMap); }

ROOT.addEventListener("click", function(e){
  var t = e.target, b;
  function dekat(sel){ var n = t; while(n && n !== ROOT){ if(n.matches && n.matches(sel)) return n; n = n.parentNode; } return null; }
  if((b = dekat(".tt-lvb"))){ S.lvl = +b.getAttribute("data-lv"); simpan(); sPop(); var all = ROOT.querySelectorAll(".tt-lvb"); for(var i = 0; i < all.length; i++) all[i].classList.toggle("tt-sel", all[i] === b); return; }
  if(dekat(".tt-later")){ gov.classList.remove("tt-show"); return; }
  if(dekat(".tt-gift")){ siapAudio(); bukaKado(); return; }
  if(dekat(".tt-gbox")) return;
  if(t === gov){ gov.classList.remove("tt-show"); return; }
  if(dekat(".tt-go")){ siapAudio(); layarPenuh(true); sAngin(); konfeti(30); kePeta(); return; }
  if(dekat(".tt-snd")){ bunyi = !bunyi; if(!bunyi && window.speechSynthesis) try{ speechSynthesis.cancel(); }catch(e2){} var s = ROOT.querySelectorAll(".tt-snd"); for(var j = 0; j < s.length; j++) s[j].innerHTML = bunyi ? "\ud83d\udd0a" : "\ud83d\udd07"; siapAudio(); sPop(); return; }
  if(dekat(".tt-fs")){ layarPenuh(false); return; }
  if(dekat(".tt-home")){ keStart(); return; }
  if((b = dekat(".tt-card"))){ var n = +b.getAttribute("data-tts"); siapAudio(); if(lengkap(n)){ bukaLengkap(); return; } if(!terbuka(n)){ sSalah(); toast("Selesaikan taman sebelumnya dulu ya"); return; } sPop(); mulaiTTS(n); return; }
  if(dekat(".tt-back")){ kePeta(); return; }
  if((b = dekat(".tt-cell"))){ ketukSel(b.getAttribute("data-k")); return; }
  if((b = dekat(".tt-key"))){ tekanHuruf(b.getAttribute("data-h"), b); return; }
  if(dekat(".tt-prev")){ sPop(); kataBerikut(-1); return; }
  if(dekat(".tt-nxt")){ sPop(); kataBerikut(1); return; }
  if(dekat(".tt-read")){ var w = KATA[cur]; bacakan((w.dir === "a" ? "Mendatar nomor " : "Menurun nomor ") + w.no + ". " + w.soal + ". " + w.jaw.length + " huruf."); return; }
  if(dekat(".tt-hint")){ petunjuk(); return; }
  if(dekat(".tt-lanjut")){ if(lengkap(idx + 1)){ bukaLengkap(); return; } sPop(); mulaiTTS(idx + 1); return; }
  if(dekat(".tt-ulangi")){ sPop(); mulaiTTS(idx); return; }
  if(dekat(".tt-peta")){ sPop(); kePeta(); return; }
});

keStart();
})();
