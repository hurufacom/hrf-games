/* Hurufa - Katalog Aplikasi & Worksheet (hurufa-aplikasi-v6.js)
   hurufa.com | t.me/hurufacom
   Pasang di Blogger: <div id="hfa">Memuat Hurufa...</div> lalu <script src=".../hurufa-aplikasi-v6.js"></script>
   Ubah isi di blok DATA di bawah. */
(function(){
  var F = ["https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&family=Amiri:wght@700&display=swap"];
  F.forEach(function(u){ var l = document.createElement("link"); l.rel = "stylesheet"; l.href = u; document.head.appendChild(l); });
  var st = document.createElement("style"); st.textContent = "\n#hfa{position:fixed;inset:0;z-index:9990;overflow-y:auto;overflow-x:hidden;background:#efe9fb;-webkit-overflow-scrolling:touch;font-family:Nunito,Arial,sans-serif;color:#2a2140;-webkit-tap-highlight-color:transparent}\n#hfa *{box-sizing:border-box;margin:0;padding:0;font-family:inherit;line-height:1.35}\n#hfa button{font-family:Nunito,Arial,sans-serif;border:0;background:none;color:inherit;cursor:pointer;text-transform:none;letter-spacing:0;box-shadow:none;min-height:0;width:auto}\n#hfa a{text-decoration:none;color:inherit}\n#hfa svg{display:block;border:0;max-width:none;background:none}\n#hfa .hfa-wrap{max-width:540px;margin:0 auto;padding:0 0 140px;min-height:100%;background:#fbf9ff}\n#hfa .hfa-hd{position:relative;overflow:hidden;background:linear-gradient(150deg,#9473e6 0%,#6c4ccf 60%,#5236b5 100%);padding:16px 16px 18px;border-radius:0 0 26px 26px;color:#fff}\n#hfa .hfa-hd .hfa-lf{position:absolute;pointer-events:none}\n#hfa .hfa-brand{position:relative;display:flex;align-items:center;gap:10px;margin-bottom:10px}\n#hfa .hfa-logo{position:relative;width:42px;height:42px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;color:#6646c8;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:25px;box-shadow:0 3px 0 rgba(0,0,0,.18)}\n#hfa .hfa-logo .hfa-lf{position:absolute;right:-8px;top:-9px}\n#hfa .hfa-name{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:24px;line-height:1}\n#hfa .hfa-tag{font-size:12px;opacity:.9}\n#hfa .hfa-trust{position:relative;display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}\n#hfa .hfa-trust span{font-size:11px;font-weight:800;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28)}\n#hfa .hfa-search{position:relative;display:flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:0 16px;height:46px;box-shadow:0 3px 0 rgba(0,0,0,.12)}\n#hfa .hfa-search input{flex:1;border:0;background:transparent;outline:none;font-size:15px;color:#2a2140;height:46px;font-family:Nunito,Arial,sans-serif;min-width:0}\n#hfa .hfa-tabs{position:sticky;top:0;z-index:6;display:flex;background:#fbf9ff;padding:4px 16px 0;border-bottom:1px solid #ece5fa}\n#hfa .hfa-tab{flex:1;padding:12px 0 10px;font-weight:800;font-size:15px;color:#8b84a0;border-bottom:3px solid transparent;border-radius:0}\n#hfa .hfa-tab.hfa-on{color:#6646c8;border-bottom-color:#6646c8}\n#hfa .hfa-ann{display:flex;align-items:center;gap:10px;margin:12px 16px 0;padding:10px 12px;border-radius:14px;background:linear-gradient(90deg,#ff8a5c,#ff6f9f);color:#fff;font-size:13px;font-weight:700}\n#hfa .hfa-ann a{flex:1}\n#hfa .hfa-ann button{flex:none;color:#fff;font-size:18px;padding:0 4px;opacity:.85}\n#hfa .hfa-chips{display:flex;gap:8px;overflow-x:auto;padding:10px 16px 2px;scrollbar-width:none}\n#hfa .hfa-chips::-webkit-scrollbar{display:none}\n#hfa .hfa-lbl{flex:none;align-self:center;font-size:12px;font-weight:800;color:#9a92ad;width:50px}\n#hfa .hfa-chip{flex:none;padding:7px 13px;border-radius:999px;border:1.5px solid #e2d8f6;font-size:13px;font-weight:700;color:#4d4566;background:#fff}\n#hfa .hfa-chip.hfa-on{background:#6646c8;border-color:#6646c8;color:#fff}\n#hfa .hfa-sec{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:18px;padding:16px 16px 6px;color:#3f9a6c}\n#hfa .hfa-feat{display:flex;gap:12px;overflow-x:auto;padding:4px 16px 8px;scroll-snap-type:x mandatory;scrollbar-width:none}\n#hfa .hfa-feat::-webkit-scrollbar{display:none}\n#hfa .hfa-card{position:relative;overflow:hidden;flex:none;width:80%;scroll-snap-align:start;border-radius:24px;padding:16px;color:#fff;min-height:140px;display:flex;gap:12px;align-items:flex-start;box-shadow:0 5px 0 rgba(40,20,90,.18)}\n#hfa .hfa-card .hfa-lf{position:absolute;right:-12px;bottom:-14px;opacity:.3}\n#hfa .hfa-card b{display:block;font-family:'Baloo 2',sans-serif;font-size:20px;line-height:1.1}\n#hfa .hfa-card small{display:block;font-size:12.5px;opacity:.95;margin-top:3px}\n#hfa .hfa-cbtn{display:inline-block;background:#fff;color:#2a2140;font-weight:800;font-size:13px;padding:6px 16px;border-radius:999px;margin-top:10px}\n#hfa .hfa-mini{display:flex;gap:14px;overflow-x:auto;padding:4px 16px 6px;scrollbar-width:none}\n#hfa .hfa-mini::-webkit-scrollbar{display:none}\n#hfa .hfa-mi{flex:none;width:68px;text-align:center;font-size:11.5px;font-weight:700;color:#4d4566}\n#hfa .hfa-mi svg{margin:0 auto 4px}\n#hfa .hfa-list{padding:0 8px}\n#hfa .hfa-row{display:flex;align-items:center;gap:12px;padding:10px 8px;border-radius:18px;cursor:pointer}\n#hfa .hfa-row:active{background:#f3eefc}\n#hfa .hfa-ic{flex:none;filter:drop-shadow(0 3px 0 rgba(40,20,90,.16))}\n#hfa .hfa-mid{flex:1;min-width:0}\n#hfa .hfa-t{font-weight:800;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#hfa .hfa-s{font-size:12px;color:#7a7290;margin-top:1px}\n#hfa .hfa-bs{display:flex;gap:4px;flex-wrap:wrap;margin-top:4px}\n#hfa .hfa-b{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px}\n#hfa .hfa-b-g{background:#e2f3e8;color:#3f9a6c}\n#hfa .hfa-b-l{background:#ebe4fd;color:#6646c8}\n#hfa .hfa-b-i{background:#fdf0d8;color:#9a6200}\n#hfa .hfa-b-s{background:#eeeaf5;color:#777}\n#hfa .hfa-b-n{background:#4fb57e;color:#fff}\n#hfa .hfa-b-p{background:linear-gradient(90deg,#ff7aa8,#ff9a5c);color:#fff}\n#hfa .hfa-rr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}\n#hfa .hfa-fav{font-size:18px;color:#cfc6e3;padding:0 6px;line-height:1}\n#hfa .hfa-fav.hfa-on{color:#f2b01e}\n#hfa .hfa-go{background:#6646c8;color:#fff;font-weight:800;font-size:13px;padding:8px 16px;border-radius:999px;box-shadow:0 3px 0 #4a2fa3}\n#hfa .hfa-go.hfa-soon{background:#eeeaf5;color:#8d86a0;box-shadow:none}\n#hfa .hfa-go.hfa-dl{background:#5cc08c;box-shadow:0 3px 0 #3f9a6c}\n#hfa .hfa-go.hfa-kb{background:#5cc08c;box-shadow:0 3px 0 #3f9a6c;color:#fff}\n#hfa a.hfa-cbtn{color:#2a2140}\n#hfa .hfa-kd{margin-top:12px;border:2px dashed #c9b8f6;border-radius:16px;padding:12px;text-align:center;background:#faf7ff}\n#hfa .hfa-kdl{font-size:12px;font-weight:800;color:#7a7290}\n#hfa .hfa-kdv{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:32px;color:#6646c8;letter-spacing:1px;line-height:1.1;margin:2px 0 8px}\n#hfa .hfa-kdb{background:#6646c8;color:#fff;font-weight:800;font-size:13.5px;padding:9px 20px;border-radius:999px;box-shadow:0 3px 0 #4a2fa3}\n#hfa .hfa-lw{position:relative;overflow:hidden;margin:18px 16px 4px;padding:18px 16px;border-radius:22px;background:linear-gradient(140deg,#fff0e6,#f1ebff 55%,#e6f8ee);text-align:center;border:1px solid #f3dcea}\n#hfa .hfa-lw .hfa-lf{position:absolute;left:-14px;bottom:-16px}\n#hfa .hfa-lw b{display:block;font-family:'Baloo 2',sans-serif;font-size:19px;color:#3f9a6c}\n#hfa .hfa-lw p{font-size:13px;color:#4d4566;margin:2px 0 12px}\n#hfa .hfa-lwb{background:#5cc08c;color:#fff;font-weight:800;font-size:15px;padding:12px 26px;border-radius:999px;box-shadow:0 3px 0 #3f9a6c}\n#hfa .hfa-int{position:relative;overflow:hidden;margin:10px 8px;padding:16px;border-radius:22px;background:linear-gradient(140deg,#6c4ccf 0%,#b45fc8 55%,#ff7aa0 100%);color:#fff;box-shadow:0 5px 0 rgba(80,40,140,.18)}\n#hfa .hfa-int .hfa-lf{position:absolute;right:-10px;top:-10px;opacity:.25}\n#hfa .hfa-int b{display:block;font-family:'Baloo 2',sans-serif;font-size:19px}\n#hfa .hfa-int p{font-size:13px;opacity:.95;margin:2px 0 10px}\n#hfa .hfa-price{display:flex;gap:8px;margin-bottom:12px}\n#hfa .hfa-price span{position:relative;flex:1;text-align:center;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:8px 4px;font-size:12px}\n#hfa .hfa-price strong{display:block;font-size:18px;color:#fff}\n#hfa .hfa-price span.hfa-best{background:#fff;color:#4a2fa3;border-color:#fff}\n#hfa .hfa-price span.hfa-best strong{color:#ff6a3d}\n#hfa .hfa-hemat{font-style:normal;position:absolute;top:-9px;left:50%;transform:translateX(-50%);white-space:nowrap;background:linear-gradient(90deg,#ff9a3c,#ff6f9f);color:#fff;font-size:10px;font-weight:800;padding:2px 8px;border-radius:999px}\n#hfa .hfa-intn{font-size:10.5px;opacity:.85;text-align:center;margin-top:8px}\n#hfa .hfa-intb{display:block;text-align:center;background:#fff;color:#6646c8;font-weight:800;border-radius:14px;height:44px;line-height:44px}\n#hfa .hfa-vine{display:flex;justify-content:center;padding:14px 0 0}\n#hfa .hfa-empty{text-align:center;color:#9a92ad;padding:30px 16px;font-size:14px}\n#hfa .hfa-leg{margin:16px;padding:14px;border-radius:16px;background:#f3eefc;font-size:13px;color:#4d4566}\n#hfa .hfa-leg div{display:flex;gap:8px;align-items:center;margin:5px 0}\n#hfa .hfa-foot{text-align:center;font-size:12px;color:#9a92ad;padding:8px 16px 20px}\n#hfa .hfa-cta{position:fixed;left:0;right:0;bottom:0;z-index:20;display:flex;justify-content:center;pointer-events:none}\n#hfa .hfa-ctab{pointer-events:auto;width:100%;max-width:540px;background:#fff;border-top:1px solid #ece5fa;padding:10px 14px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -6px 18px rgba(60,30,120,.08);border-radius:18px 18px 0 0}\n#hfa .hfa-ctat{font-size:12.5px;font-weight:800;color:#3f9a6c;text-align:center;margin-bottom:8px}\n#hfa .hfa-ctar{display:flex;gap:10px}\n#hfa .hfa-wa,#hfa .hfa-tg{flex:1;display:flex;align-items:center;justify-content:center;height:48px;border-radius:14px;color:#fff;font-weight:800;font-size:15px}\n#hfa .hfa-wa{background:#25a35a;box-shadow:0 3px 0 #1a7a42}\n#hfa .hfa-tg{background:#2a8fd6;box-shadow:0 3px 0 #1d6ca5}\n#hfa .hfa-ov{position:fixed;inset:0;z-index:30;background:rgba(42,33,64,.5);display:none;align-items:flex-end;justify-content:center}\n#hfa .hfa-ov.hfa-open{display:flex}\n#hfa .hfa-ov.hfa-mid2{align-items:center;padding:16px}\n#hfa .hfa-sh{width:100%;max-width:540px;background:#fff;border-radius:26px 26px 0 0;padding:10px 20px calc(22px + env(safe-area-inset-bottom));max-height:88dvh;overflow-y:auto;animation:hfaUp .22s ease-out}\n#hfa .hfa-mid2 .hfa-sh{border-radius:26px;max-width:420px;padding:22px 20px}\n@keyframes hfaUp{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}\n#hfa .hfa-grab{width:44px;height:5px;border-radius:9px;background:#e4dcf3;margin:0 auto 14px}\n#hfa .hfa-shh{display:flex;gap:14px;align-items:center}\n#hfa .hfa-shn{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:22px;line-height:1.1}\n#hfa .hfa-sp{font-size:13px;font-weight:800;color:#3f9a6c;margin-top:12px}\n#hfa .hfa-shd{font-size:15px;color:#4d4566;margin:12px 0}\n#hfa .hfa-shi{font-size:13px;color:#7a7290;margin:4px 0}\n#hfa .hfa-pv{display:flex;gap:10px;overflow-x:auto;margin:12px 0 4px;scrollbar-width:none}\n#hfa .hfa-pv img{flex:none;height:190px;border-radius:14px;border:1px solid #ece5fa}\n#hfa .hfa-big{display:block;width:100%;text-align:center;margin-top:14px;height:52px;line-height:52px;border-radius:16px;font-weight:800;font-size:16px;color:#fff;background:#6646c8;box-shadow:0 4px 0 #4a2fa3}\n#hfa .hfa-big.hfa-soon{background:#eeeaf5;color:#8d86a0;box-shadow:none}\n#hfa .hfa-big.hfa-grn{background:#5cc08c;box-shadow:0 4px 0 #3f9a6c}\n#hfa .hfa-acts{display:flex;gap:10px;margin-top:12px}\n#hfa .hfa-acts button,#hfa .hfa-acts a{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;height:44px;border-radius:14px;border:1.5px solid #e2d8f6;font-weight:800;font-size:13.5px;color:#4d4566;background:#fff}\n#hfa .hfa-note{margin-top:12px;font-size:13px;background:#f3eefc;border-radius:12px;padding:10px 12px;color:#4d4566}\n#hfa .hfa-x{display:block;margin:14px auto 0;font-size:14px;font-weight:700;color:#7a7290;padding:8px 20px}\n#hfa .hfa-ageq{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:21px;text-align:center;color:#2a2140;line-height:1.2}\n#hfa .hfa-ages{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\n#hfa .hfa-age{height:72px;border-radius:18px;color:#fff;font-weight:800;font-size:16px;box-shadow:0 4px 0 rgba(0,0,0,.16);line-height:1.15}\n#hfa .hfa-age small{display:block;font-size:12px;opacity:.9;font-weight:700}\n"; document.head.appendChild(st);
  if(!document.getElementById("hfa")){ var d = document.createElement("div"); d.id = "hfa"; var sc = document.currentScript; if(sc && sc.parentNode) sc.parentNode.insertBefore(d, sc); else document.body.appendChild(d); }
})();

(function(){
/* ===================== DATA =====================
   Ubah isi di sini saja.
   t  = tingkat: "PAUD","TK","SD 1-3","SD 4-6"
   a  = akses: "Gratis","Lite","Intensif"  (Lite = khusus Teman Hurufa / anggota saluran)
   l  = link halaman. Kosong ("") = otomatis mencari judulnya di hurufa.com
   s  = true kalau belum rilis (tombol "Segera" + "Kabari saya")
   f  = true kalau tampil di banner atas
   r  = tanggal rilis "YYYY-MM-DD" -> label "Baru" muncul 30 hari
   p  = true kalau ingin diberi label "Populer"
   kd = kode worksheet di saluran, mis. "#wt001" (tampil di pop up unduh)
   sp = kalimat bukti kepercayaan (kosongkan kalau belum ada data asli)
   pv = daftar link gambar pratinjau, mis. ["https://.../1.png","https://.../2.png"]
   g  = ikon (huruf/angka/emoji benda), ar = true kalau huruf Arab
   c  = nomor warna ikon 0-7 (lihat PAL di bawah)
================================================== */
var D = {
  waNo: "6287702009035",
  tg: "https://t.me/hurufacom",
  perbaikan: true,   /* true = tombol Buka menampilkan pesan perbaikan; ganti false kalau aplikasi sudah siap */
  pesanPerbaikan: "Maaf, seluruh aplikasi masih ada perbaikan. Kembali lagi pekan depan, atau gabung saluran untuk mendapatkan kabar terbaru. Baarakallaahu fiikum.",
  ann: {id:"des26-1", t:"Worksheet Mewarnai Hijaiyah 30 halaman tersedia gratis di saluran Teman Hurufa", l:"https://t.me/hurufacom"},
  intensif: {p1:"Rp10rb", p1t:"coba 1 bulan", p2:"Rp50rb", p2t:"selamanya"},
  apps: [
    {n:"Taman Murojaah", k:"Qur'an", t:["PAUD","TK","SD 1-3","SD 4-6"], a:["Gratis","Intensif"], d:"Murojaah hafalan Juz 30 tiap hari, lengkap dengan rapor yang bisa dibagikan.", l:"", g:"\u0642", ar:true, c:0, f:true, p:true, r:"2026-12-01", sp:"Kerja sama elfaz edu \u00d7 Hurufa", pv:[]},
    {n:"Zuramadu", k:"Belajar Santai", t:["PAUD","TK","SD 1-3"], a:["Gratis","Intensif"], d:"Belajar santai yang bikin puas: susun, rapikan, dan selesaikan tantangan kecil.", l:"", g:"\u2728", c:7, f:true, sp:"", pv:[]},
    {n:"Matematikana", k:"Matematika", t:["SD 1-3","SD 4-6"], a:["Gratis","Lite","Intensif"], d:"Tes kemampuan matematika per kelas: tambah, kurang, kali, bagi. Ada rapor per operasi.", l:"https://www.hurufa.com/p/matematikana.html", g:"123", c:1, f:true, r:"2026-12-01", sp:"", pv:[]},
    {n:"Hijaiyah Playland", k:"Hijaiyah", t:["PAUD","TK"], a:["Gratis","Intensif"], d:"Belajar huruf hijaiyah bertahap: huruf, harakat, tanwin, tasydid, sampai huruf sambung.", l:"", g:"\u0623\u0628", ar:true, c:2, f:true, s:true, sp:"", pv:[]},
    {n:"Jelajah Matematika", k:"Matematika", t:["TK","SD 1-3"], a:["Intensif"], d:"Simulasi matematika dalam cerita perjalanan.", l:"", g:"+\u2212", c:4, sp:"", pv:[]},
    {n:"Pesawat Matematika", k:"Matematika", t:["TK","SD 1-3"], a:["Gratis","Intensif"], d:"Latihan hitung cepat sambil menerbangkan pesawat.", l:"", g:"\u2708\ufe0f", c:3, sp:"", pv:[]},
    {n:"Kebun Perkalian", k:"Matematika", t:["SD 1-3","SD 4-6"], a:["Lite"], d:"Hafalan perkalian sedikit demi sedikit sampai kebun penuh.", l:"", g:"\u00d7", c:1, sp:"", pv:[]},
    {n:"Taman Sedekah", k:"Adab", t:["PAUD","TK","SD 1-3"], a:["Gratis","Intensif"], d:"Simulasi menanam, merawat, lalu bersedekah dari hasil kebun.", l:"", g:"\ud83c\udf31", c:0, sp:"", pv:[]},
    {n:"Taman Kosakata Qur'an", k:"Qur'an", t:["TK","SD 1-3","SD 4-6"], a:["Lite"], d:"Mengenal arti kata-kata yang sering muncul dalam Al-Qur'an.", l:"", g:"\u0643", ar:true, c:3, sp:"", pv:[]},
    {n:"Balon Murojaah", k:"Qur'an", t:["PAUD","TK","SD 1-3"], a:["Gratis"], d:"Murojaah ringan bersama orang tua: pilih balon, setorkan surat.", l:"", g:"\ud83c\udf88", c:6, sp:"", pv:[]},
    {n:"Kuis Adab", k:"Adab", t:["TK","SD 1-3"], a:["Gratis"], d:"Kuis adab harian: makan, tidur, masuk rumah, dan lainnya.", l:"", g:"\u2b50", c:5, sp:"", pv:[]},
    {n:"Kedai Hadiah", k:"Adab", t:["PAUD","TK"], a:["Gratis"], d:"Belajar memberi hadiah dan menghitung uang di kedai.", l:"", g:"\ud83c\udf81", c:2, sp:"", pv:[]},
    {n:"Kebun Bunga Kecil", k:"Adab", t:["PAUD","TK"], a:["Gratis"], d:"Merawat bunga dengan sabar setiap hari.", l:"", g:"\ud83c\udf37", c:6, sp:"", pv:[]},
    {n:"Ayo Hitung", k:"Matematika", t:["PAUD","TK","SD 1-3"], a:["Gratis","Intensif"], d:"Mengenal angka dan bilangan langkah demi langkah.", l:"", g:"1 2", c:5, s:true, sp:"", pv:[]},
    {n:"Ayo Ngaji", k:"Hijaiyah", t:["PAUD","TK","SD 1-3"], a:["Gratis","Intensif"], d:"Mengenal hijaiyah, harakat, menebalkan huruf, dan mewarnai.", l:"", g:"\u0627", ar:true, c:1, s:true, sp:"", pv:[]},
    {n:"Bahasa Arab", k:"Bahasa", t:["TK","SD 1-3","SD 4-6"], a:["Gratis","Intensif"], d:"Kosakata Arab sehari-hari.", l:"", g:"\u0639", ar:true, c:0, s:true, sp:"", pv:[]},
    {n:"Bahasa Inggris", k:"Bahasa", t:["TK","SD 1-3","SD 4-6"], a:["Gratis","Intensif"], d:"Kosakata Inggris dasar.", l:"", g:"Aa", c:4, s:true, sp:"", pv:[]},
    {n:"Peta Dunia", k:"Pengetahuan", t:["SD 1-3","SD 4-6"], a:["Gratis","Intensif"], d:"Mengenal negara, benua, dan arah kiblat.", l:"", g:"\ud83c\udf0d", c:3, s:true, sp:"", pv:[]},
    {n:"Langit Waktu Shalat", k:"Ibadah", t:["TK","SD 1-3","SD 4-6"], a:["Gratis","Intensif"], d:"Mengenal waktu shalat dari posisi matahari.", l:"", g:"\ud83d\udd4c", c:2, s:true, sp:"", pv:[]}
  ],
  ws: [
    {n:"Mewarnai Hijaiyah", kd:"#wt002", k:"30 halaman", t:["PAUD","TK"], d:"Mewarnai 28 huruf hijaiyah dengan bunga, kendaraan, rumah, dan pemandangan. Ada sertifikat di akhir.", g:"\ud83d\udd8d\ufe0f", c:6, r:"2026-11-15", pv:[]},
    {n:"Hijaiyah Lengkap", kd:"#wt003", k:"30 halaman", t:["PAUD","TK"], d:"Latihan mengenal dan menebalkan huruf hijaiyah.", g:"\u0628", ar:true, c:1, pv:[]},
    {n:"TTS Adab", kd:"#wt001", k:"Teka-teki silang", t:["SD 1-3","SD 4-6"], d:"Teka-teki silang adab harian anak muslim.", g:"\u270f\ufe0f", c:5, pv:[]},
    {n:"Matematika per Kelas", kd:"#wt004", k:"SD kelas 1-6", t:["SD 1-3","SD 4-6"], d:"Latihan matematika sesuai kelas, pasangan tes Matematikana.", g:"\u00f7", c:0, pv:[]}
  ]
};
/* warna ikon: [terang, gelap, daun] */
var PAL = [
  ["#a487f0","#6646c8","#8fe0b0"],
  ["#4fae82","#3f9a6c","#d9c8ff"],
  ["#c08ae8","#8b4fc4","#9fe6bf"],
  ["#5cc0a0","#2f8a72","#ffe08a"],
  ["#8f96f0","#6258d0","#a7ecc6"],
  ["#f2c46a","#c47d1c","#5cc08c"],
  ["#ff9cc2","#e0568f","#b4f0cf"],
  ["#b9a2f4","#5fb88a","#fff3b0"]
];
/* ================================================ */

var R = document.getElementById("hfa");
if(!R) return;
var LV = ["Semua","PAUD","TK","SD 1-3","SD 4-6"], AC = ["Semua","Gratis","Lite","Intensif"];
var LVN = {"PAUD":"2-4 tahun","TK":"4-6 tahun","SD 1-3":"kelas 1-3","SD 4-6":"kelas 4-6"};
var BC = {Gratis:"hfa-b-g", Lite:"hfa-b-l", Intensif:"hfa-b-i"};
function ld(k,d){ try{ var v = localStorage.getItem("hfa_"+k); return v===null ? d : JSON.parse(v); }catch(e){ return d; } }
function sv(k,v){ try{ localStorage.setItem("hfa_"+k, JSON.stringify(v)); }catch(e){} }
var st = {tab:"app", lv:ld("lv","Semua"), ac:"Semua", q:""};
if(LV.indexOf(st.lv)<0) st.lv = "Semua";
var fav = ld("fav",[]), rec = ld("rec",[]);
var gid = 0;

function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }
function wa(txt){ return "https://wa.me/"+D.waNo+"?text="+encodeURIComponent(txt); }
var WAJOIN = wa("Assalamu'alaikum, saya mau gabung Teman Hurufa");
function link(x){ return x.l ? x.l : "https://www.hurufa.com/search?q=" + encodeURIComponent(x.n); }
function isNew(x){ if(!x.r) return false; var t = Date.parse(x.r), n = Date.now(); return !isNaN(t) && n>=t && n-t < 30*864e5; }
function leaf(w,c,r,op,pos){ return '<svg class="hfa-lf" width="'+w+'" height="'+w+'" viewBox="0 0 40 40" style="'+(pos||'')+'transform:rotate('+(r||0)+'deg);opacity:'+(op||1)+'"><path d="M6 34 C6 16 18 6 36 4 C34 22 24 34 6 34 Z" fill="'+c+'"/><path d="M8 32 C16 24 24 16 32 8" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>'; }
function vine(){ return '<div class="hfa-vine"><svg width="160" height="22" viewBox="0 0 160 22"><path d="M5 11 H155" stroke="#d9cdf3" stroke-width="2" stroke-linecap="round"/><path d="M64 11 C66 3 74 1 80 1 C79 8 72 12 64 11Z M96 11 C94 19 86 21 80 21 C81 14 88 10 96 11Z" fill="#5cc08c"/><circle cx="80" cy="11" r="2.5" fill="#6646c8"/></svg></div>'; }
function ico(x,sz){
  var P = PAL[x.c||0] || PAL[0], id = "hfag"+(gid++), g = esc(x.g);
  var emo = /[\ud800-\udfff\u2600-\u27bf\u2b50]/.test(x.g);
  var fs = x.ar ? 30 : (g.length>2 ? 20 : (emo ? 28 : 27));
  var ff = x.ar ? "Amiri,serif" : "'Baloo 2',Nunito,sans-serif";
  var y = x.ar ? 30 : 33;
  return '<svg class="hfa-ic" width="'+sz+'" height="'+sz+'" viewBox="0 0 64 64">'+
    '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+P[0]+'"/><stop offset="1" stop-color="'+P[1]+'"/></linearGradient></defs>'+
    '<rect width="64" height="64" rx="19" fill="url(#'+id+')"/>'+
    '<circle cx="56" cy="6" r="20" fill="#fff" opacity=".13"/><circle cx="4" cy="62" r="14" fill="#fff" opacity=".08"/>'+
    '<path d="M44 60 C44 50 50 44 60 43 C59 53 54 59 44 60 Z" fill="'+P[2]+'" opacity=".95"/><path d="M45.5 58.5 C49 54 53 50 58 45" stroke="#fff" stroke-opacity=".6" stroke-width="1" fill="none"/>'+
    '<circle cx="12" cy="13" r="2" fill="#fff" opacity=".55"/><circle cx="18" cy="8" r="1.2" fill="#fff" opacity=".45"/>'+
    (emo ? '' : '<text x="32" y="'+(y+2)+'" text-anchor="middle" dominant-baseline="central" font-family="'+ff+'" font-weight="800" font-size="'+fs+'" fill="#000" opacity=".18">'+g+'</text>')+
    '<text x="32" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-family="'+ff+'" font-weight="800" font-size="'+fs+'" fill="#fff">'+g+'</text>'+
  '</svg>';
}
function kbUrl(x){ return wa("Assalamu'alaikum, tolong kabari saya kalau aplikasi "+x.n+" sudah rilis"); }
function kb(x,cls){ return '<a class="'+cls+'" href="'+kbUrl(x)+'" target="_blank" rel="noopener" data-a="kb">Kabari saya</a>'; }
function badges(x){
  var h = "";
  if(x.s) h += '<span class="hfa-b hfa-b-s">Segera</span>';
  if(isNew(x)) h += '<span class="hfa-b hfa-b-n">Baru</span>';
  if(x.p) h += '<span class="hfa-b hfa-b-p">Populer</span>';
  (x.a||[]).forEach(function(a){ h += '<span class="hfa-b '+BC[a]+'">'+a+'</span>'; });
  return h;
}
function chips(arr, key){
  return arr.map(function(v){ var on = st[key]===v; return '<button class="hfa-chip'+(on?' hfa-on':'')+'" data-a="'+key+'" data-v="'+v+'">'+(on&&v!=="Semua"?'\u2713 ':'')+v+'</button>'; }).join("");
}
function match(x){
  if(st.lv!=="Semua" && x.t.indexOf(st.lv)<0) return false;
  if(st.tab==="app" && st.ac!=="Semua" && (x.a||[]).indexOf(st.ac)<0) return false;
  if(st.q){ var q = st.q.toLowerCase(); if((x.n+" "+x.k+" "+x.d+" "+(x.kd||"")).toLowerCase().indexOf(q)<0) return false; }
  return true;
}
function fid(type,x){ return type+":"+x.n; }
function isFav(id){ return fav.indexOf(id)>=0; }

function shell(){
  R.innerHTML =
  '<div class="hfa-wrap">'+
    '<div class="hfa-hd">'+
      leaf(90,"#5cc08c",15,.55,"right:-18px;top:-14px;")+
      leaf(46,"#7fd3a0",-40,.45,"right:58px;top:-16px;")+
      '<div class="hfa-brand"><div class="hfa-logo">h'+leaf(20,"#5cc08c",0)+'</div><div><div class="hfa-name">hurufa</div><div class="hfa-tag">Aplikasi belajar islami untuk anak</div></div></div>'+
      '<div class="hfa-trust"><span>\u2713 Bebas musik</span><span>\u2713 Tanpa gambar makhluk bernyawa</span><span>\u2713 Tanpa iklan</span></div>'+
      '<div class="hfa-search"><span style="color:#9a92ad;font-size:17px">\u2315</span><input id="hfa-q" type="search" placeholder="Cari aplikasi atau worksheet"></div>'+
    '</div>'+
    '<div class="hfa-tabs"><button class="hfa-tab" data-a="tab" data-v="app">Aplikasi</button><button class="hfa-tab" data-a="tab" data-v="ws">Worksheet</button><button class="hfa-tab" data-a="tab" data-v="fav">\u2605 Favorit</button></div>'+
    '<div id="hfa-body">.</div>'+
    '<div class="hfa-leg">'+
      '<div><span class="hfa-b hfa-b-g">Gratis</span> langsung buka</div>'+
      '<div><span class="hfa-b hfa-b-l">Lite</span> khusus Teman Hurufa (anggota saluran)</div>'+
      '<div><span class="hfa-b hfa-b-i">Intensif</span> semua fitur terbuka di semua aplikasi</div>'+
    '</div>'+
    '<div class="hfa-foot">hurufa.com \u00b7 t.me/hurufacom<br>Bebas musik \u00b7 tanpa gambar makhluk bernyawa</div>'+
  '</div>'+
  '<div class="hfa-cta"><div class="hfa-ctab">'+
    '<div class="hfa-ctat">Gabung Teman Hurufa: '+D.ws.length+' worksheet gratis + akses Lite</div>'+
    '<div class="hfa-ctar"><a class="hfa-wa" href="'+WAJOIN+'" target="_blank" rel="noopener">WhatsApp</a><a class="hfa-tg" href="'+D.tg+'" target="_blank" rel="noopener">Telegram</a></div>'+
  '</div></div>'+
  '<div class="hfa-ov" id="hfa-ov"><div class="hfa-sh" id="hfa-sh">.</div></div>';
}

function appRow(x){
  var ix = D.apps.indexOf(x), id = fid("a",x);
  return '<div class="hfa-row" data-a="app" data-v="'+ix+'">'+ico(x,60)+
    '<div class="hfa-mid"><div class="hfa-t">'+esc(x.n)+'</div><div class="hfa-s">'+esc(x.k)+' \u00b7 '+x.t.join(", ")+'</div><div class="hfa-bs">'+badges(x)+'</div></div>'+
    '<div class="hfa-rr"><button class="hfa-fav'+(isFav(id)?' hfa-on':'')+'" data-a="fav" data-v="'+esc(id)+'" aria-label="Simpan">\u2605</button>'+(x.s?kb(x,"hfa-go hfa-kb"):(D.perbaikan?'<span class="hfa-go" data-a="fix">Buka</span>':'<span class="hfa-go">Buka</span>'))+'</div></div>';
}
function wsRow(x){
  var ix = D.ws.indexOf(x), id = fid("w",x);
  return '<div class="hfa-row" data-a="ws" data-v="'+ix+'">'+ico(x,60)+
    '<div class="hfa-mid"><div class="hfa-t">'+esc(x.n)+'</div><div class="hfa-s">'+(x.kd?'<b style="color:#6646c8">'+esc(x.kd)+'</b> \u00b7 ':'')+esc(x.k)+' \u00b7 '+x.t.join(", ")+'</div><div class="hfa-bs">'+(isNew(x)?'<span class="hfa-b hfa-b-n">Baru</span>':'')+'<span class="hfa-b hfa-b-l">Teman Hurufa</span></div></div>'+
    '<div class="hfa-rr"><button class="hfa-fav'+(isFav(id)?' hfa-on':'')+'" data-a="fav" data-v="'+esc(id)+'" aria-label="Simpan">\u2605</button><span class="hfa-go hfa-dl">Unduh</span></div></div>';
}
function intCard(){
  var I = D.intensif;
  return '<div class="hfa-int">'+leaf(80,"#ffd0e0",20,.35)+'<b>Paket Intensif</b><p>Semua fitur Intensif terbuka di semua aplikasi, untuk anak yang ingin belajar lebih banyak. Bonus aplikasi &amp; worksheet eksklusif yang terus bertambah.</p>'+
    '<div class="hfa-price" style="margin-top:14px"><span><strong>'+I.p1+'</strong>'+I.p1t+'</span><span class="hfa-best"><i class="hfa-hemat">paling hemat</i><strong>'+I.p2+'</strong>'+I.p2t+'</span></div>'+
    '<a class="hfa-intb" href="'+wa("Assalamu'alaikum, saya mau tanya Paket Intensif Hurufa")+'" target="_blank" rel="noopener">Ambil lewat WhatsApp</a><div class="hfa-intn">*Akses selamanya berlaku selama Hurufa beroperasi.</div></div>';
}
function listWithInt(arr){
  var h = "", put = false;
  arr.forEach(function(x,i){ h += appRow(x); if(i===2){ h += intCard(); put = true; } });
  if(!put) h += intCard();
  return '<div class="hfa-list">'+h+'</div>';
}

function render(){
  var tabs = R.querySelectorAll(".hfa-tab");
  for(var i=0;i<tabs.length;i++) tabs[i].className = "hfa-tab"+(tabs[i].getAttribute("data-v")===st.tab?" hfa-on":"");
  var h = "";
  if(D.ann && D.ann.t && ld("annx","")!==D.ann.id)
    h += '<div class="hfa-ann"><span>\ud83d\udce2</span><a href="'+D.ann.l+'" target="_blank" rel="noopener">'+esc(D.ann.t)+'</a><button data-a="annx" aria-label="Tutup">\u00d7</button></div>';
  if(st.tab==="fav"){
    var fa = D.apps.filter(function(x){return isFav(fid("a",x));}), fw = D.ws.filter(function(x){return isFav(fid("w",x));});
    if(!fa.length && !fw.length) h += '<div class="hfa-empty">Belum ada favorit.<br>Ketuk \u2605 pada aplikasi atau worksheet untuk menyimpannya di sini.</div>';
    if(fa.length) h += '<div class="hfa-sec">Aplikasi Favorit</div><div class="hfa-list">'+fa.map(appRow).join("")+'</div>';
    if(fw.length) h += '<div class="hfa-sec">Worksheet Favorit</div><div class="hfa-list">'+fw.map(wsRow).join("")+'</div>';
    document.getElementById("hfa-body").innerHTML = h; return;
  }
  h += '<div class="hfa-chips"><span class="hfa-lbl">Tingkat</span>'+chips(LV,"lv")+'</div>';
  if(st.tab==="app") h += '<div class="hfa-chips"><span class="hfa-lbl">Akses</span>'+chips(AC,"ac")+'</div>';
  var list = (st.tab==="app"?D.apps:D.ws).filter(match);
  var plain = st.ac==="Semua" && !st.q;
  if(st.tab==="app"){
    if(plain){
      var rx = rec.map(function(n){ for(var j=0;j<D.apps.length;j++) if(D.apps[j].n===n) return D.apps[j]; return null; }).filter(Boolean);
      if(rx.length){
        h += '<div class="hfa-sec">Terakhir dibuka</div><div class="hfa-mini">';
        rx.forEach(function(x){ h += '<div class="hfa-mi" data-a="app" data-v="'+D.apps.indexOf(x)+'">'+ico(x,56)+esc(x.n)+'</div>'; });
        h += '</div>';
      }
      h += '<div class="hfa-sec">Pilihan Hurufa</div><div class="hfa-feat">';
      D.apps.forEach(function(x,ix){ if(!x.f) return;
        var P = PAL[x.c||0];
        h += '<div class="hfa-card" data-a="app" data-v="'+ix+'" style="background:linear-gradient(140deg,'+P[0]+','+P[1]+')">'+leaf(90,P[2],10,.35)+ico(x,58)+'<div><b>'+esc(x.n)+'</b><small>'+esc(x.d)+'</small>'+(x.s?kb(x,"hfa-cbtn"):'<span class="hfa-cbtn"'+(D.perbaikan?' data-a="fix"':'')+'>Buka</span>')+'</div></div>';
      });
      h += '</div>';
    }
    var ready = list.filter(function(x){return !x.s;}), soon = list.filter(function(x){return x.s;});
    if(ready.length){ h += '<div class="hfa-sec">Aplikasi'+(st.lv!=="Semua"?' untuk '+st.lv:'')+'</div>'+listWithInt(ready); }
    if(soon.length){ h += vine()+'<div class="hfa-sec">Segera Hadir</div><div class="hfa-list">'+soon.map(appRow).join("")+'</div>'; }
    h += '<div class="hfa-lw">'+leaf(70,"#c9b8f6",-20,.5)+'<b>Ada '+D.ws.length+' worksheet islami</b><p>Gratis untuk Teman Hurufa. Cetak di rumah, belajar tanpa layar.</p><button class="hfa-lwb" data-a="tab" data-v="ws">Lihat Worksheet</button></div>';
  } else {
    h += '<div class="hfa-sec">Worksheet Islami</div><div class="hfa-note" style="margin:0 16px 8px">Link unduh hanya dibagikan di saluran Teman Hurufa (WhatsApp / Telegram).</div>';
    h += '<div class="hfa-list">'+list.map(wsRow).join("")+'</div>';
  }
  if(!list.length) h += '<div class="hfa-empty">Belum ada yang cocok. Coba pilihan lain.</div>';
  document.getElementById("hfa-body").innerHTML = h;
}

function openSheet(h, center){
  document.getElementById("hfa-sh").innerHTML = (center?'':'<div class="hfa-grab"></div>')+h;
  document.getElementById("hfa-ov").className = "hfa-ov hfa-open"+(center?" hfa-mid2":"");
}
function closeSheet(){ document.getElementById("hfa-ov").className = "hfa-ov"; }
function joinBtns(){ return '<div class="hfa-ctar" style="margin-top:14px"><a class="hfa-wa" href="'+WAJOIN+'" target="_blank" rel="noopener">WhatsApp</a><a class="hfa-tg" href="'+D.tg+'" target="_blank" rel="noopener">Telegram</a></div>'; }
function pv(x){ return (x.pv&&x.pv.length) ? '<div class="hfa-pv">'+x.pv.map(function(u){return '<img src="'+esc(u)+'" alt="Pratinjau '+esc(x.n)+'" loading="lazy">';}).join("")+'</div>' : ''; }
function pageUrl(){ try{ return location.href.split("#")[0]; }catch(e){ return "https://www.hurufa.com"; } }
function shareBtn(x, url){
  var t = "Rekomendasi belajar islami untuk anak: "+x.n+". "+x.d+" Bebas musik dan tanpa gambar makhluk bernyawa.\n"+url;
  return '<a href="https://wa.me/?text='+encodeURIComponent(t)+'" target="_blank" rel="noopener">Bagikan ke WA</a>';
}
function favBtn(id){ return '<button data-a="favs" data-v="'+esc(id)+'">'+(isFav(id)?'\u2605 Tersimpan':'\u2606 Simpan')+'</button>'; }
function showApp(ix){
  var x = D.apps[ix], id = fid("a",x);
  var h = '<div class="hfa-shh">'+ico(x,76)+'<div><div class="hfa-shn">'+esc(x.n)+'</div><div class="hfa-bs" style="margin-top:6px">'+badges(x)+'</div></div></div>'+
    (x.sp?'<div class="hfa-sp">\u2713 '+esc(x.sp)+'</div>':'')+
    '<div class="hfa-shd">'+esc(x.d)+'</div>'+
    '<div class="hfa-shi"><b>Tingkat:</b> '+x.t.join(", ")+'</div><div class="hfa-shi"><b>Materi:</b> '+esc(x.k)+'</div>'+pv(x);
  if(x.s){
    h += '<span class="hfa-big hfa-soon">Segera Hadir</span>'+
      '<a class="hfa-big hfa-grn" href="'+kbUrl(x)+'" target="_blank" rel="noopener" data-a="kb">Kabari saya lewat WA</a>';
  } else {
    h += D.perbaikan ? '<button class="hfa-big" data-a="fix">Buka</button>' : '<a class="hfa-big" href="'+link(x)+'" data-a="go" data-v="'+ix+'">Buka</a>';
    if(x.a.indexOf("Lite")>=0 && x.a.indexOf("Gratis")<0) h += '<div class="hfa-note">Aplikasi ini khusus Teman Hurufa. Gabung saluran dulu untuk mendapat akses.</div>'+joinBtns();
    else if(x.a.indexOf("Lite")>=0) h += '<div class="hfa-note">Teman Hurufa mendapat akses Lite yang lebih lengkap.</div>';
  }
  h += '<div class="hfa-acts">'+favBtn(id)+shareBtn(x, x.s?pageUrl():link(x))+'</div><button class="hfa-x" data-a="close">Tutup</button>';
  openSheet(h);
}
function showWs(ix){
  var x = D.ws[ix], id = fid("w",x);
  openSheet('<div class="hfa-shh">'+ico(x,76)+'<div><div class="hfa-shn">'+esc(x.n)+'</div><div class="hfa-shi">'+esc(x.k)+' \u00b7 '+x.t.join(", ")+'</div></div></div>'+
    '<div class="hfa-shd">'+esc(x.d)+'</div>'+pv(x)+
    (x.kd?'<div class="hfa-kd"><div class="hfa-kdl">Kode worksheet</div><div class="hfa-kdv">'+esc(x.kd)+'</div><button class="hfa-kdb" data-a="copy" data-v="'+esc(x.kd)+'">Salin kode</button></div>':'')+
    '<div class="hfa-note"><b>Link unduh khusus di saluran.</b> Buka saluran Teman Hurufa, lalu cari '+(x.kd?'<b>'+esc(x.kd)+'</b>':'judul worksheet ini')+'. Belum gabung? Pilih salah satu:</div>'+joinBtns()+
    '<div class="hfa-acts">'+favBtn(id)+shareBtn(x, pageUrl())+'</div><button class="hfa-x" data-a="close">Tutup</button>');
}
function askAge(){
  var cols = {"PAUD":PAL[6],"TK":PAL[0],"SD 1-3":PAL[1],"SD 4-6":PAL[4]};
  var h = '<div class="hfa-ageq">Anak Ayah/Bunda di tingkat apa?</div><div class="hfa-shi" style="text-align:center;margin-top:6px">Aplikasi akan disaring sesuai tingkatnya. Bisa diubah kapan saja.</div><div class="hfa-ages">';
  LV.slice(1).forEach(function(v){ var P = cols[v]; h += '<button class="hfa-age" data-a="age" data-v="'+v+'" style="background:linear-gradient(140deg,'+P[0]+','+P[1]+')">'+v+'<small>'+LVN[v]+'</small></button>'; });
  h += '</div><button class="hfa-x" data-a="age" data-v="Semua">Lihat semua dulu</button>';
  openSheet(h, true);
}
function copyTxt(t){
  function fb(){ try{ var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; R.appendChild(ta); ta.select(); document.execCommand("copy"); R.removeChild(ta); }catch(e){} }
  try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(null, fb); return; } }catch(e){}
  fb(); return;
  try{ var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; R.appendChild(ta); ta.select(); document.execCommand("copy"); R.removeChild(ta); }catch(e){}
}
function toggleFav(id){ var i = fav.indexOf(id); if(i>=0) fav.splice(i,1); else fav.push(id); sv("fav",fav); }

shell(); render();
if(ld("lv",null)===null) askAge();

R.addEventListener("click", function(e){
  if(e.target.id==="hfa-ov"){ closeSheet(); return; }
  var el = e.target;
  while(el && el!==R && !(el.getAttribute && el.getAttribute("data-a"))) el = el.parentNode;
  if(!el || el===R) return;
  var a = el.getAttribute("data-a"), v = el.getAttribute("data-v");
  if(a==="close"){ closeSheet(); }
  else if(a==="lv"){ st.lv = v; sv("lv",v); render(); }
  else if(a==="ac"){ st.ac = v; render(); }
  else if(a==="tab"){ st.tab = v; st.ac = "Semua"; render(); R.scrollTop = 0; }
  else if(a==="app"){ showApp(+v); }
  else if(a==="ws"){ showWs(+v); }
  else if(a==="fav"){ e.stopPropagation(); toggleFav(v); render(); }
  else if(a==="favs"){ toggleFav(v); el.innerHTML = isFav(v)?'\u2605 Tersimpan':'\u2606 Simpan'; render(); }
  else if(a==="annx"){ sv("annx", D.ann.id); render(); }
  else if(a==="age"){ st.lv = v; sv("lv",v); closeSheet(); render(); }
  else if(a==="kb"){ return; }
  else if(a==="fix"){ openSheet('<div class="hfa-ageq">Mohon maaf</div><div class="hfa-shd" style="text-align:center">'+esc(D.pesanPerbaikan)+'</div>'+joinBtns()+'<button class="hfa-x" data-a="close">Tutup</button>', true); }
  else if(a==="copy"){ copyTxt(v); el.innerHTML = "Tersalin \u2713"; }
  else if(a==="go"){ var n = D.apps[+v].n; rec = [n].concat(rec.filter(function(m){return m!==n;})).slice(0,8); sv("rec",rec); }
});
document.getElementById("hfa-q").addEventListener("input", function(){ st.q = this.value.trim(); render(); });
})();
