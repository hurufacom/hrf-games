/* StatusHafalan by Hurufa - Generator Sertifikat & Kartu Status Hafalan - v13
   hurufa.com | t.me/hurufacom
   Semua data diproses di HP/komputer pengguna, tidak dikirim ke server. */
(function(){
"use strict";

/* ====================== DATA GAME (ubah di sini) ====================== */
var VERSI = "v13";
var LINK = {
  murojaah: "https://www.hurufa.com/p/taman-murojaah.html",
  saluran: "https://whatsapp.com/channel/0029Vb8tP3C4IBhBoShl7I3z",
  waKabar: "https://wa.me/6287702009035?text="+encodeURIComponent("Assalamu'alaikum, saya ingin dikabari bila Hurufa meluncurkan aplikasi bermanfaat baru."),
  emailKabar: "mailto:kontak.hurufa@gmail.com?subject="+encodeURIComponent("Kabari saya aplikasi baru Hurufa")+"&body="+encodeURIComponent("Assalamu'alaikum, saya ingin dikabari lewat email ini bila Hurufa meluncurkan aplikasi bermanfaat baru.")
};
/* Affiliate: ganti teks/tautan di sini tanpa mengubah tampilan */
var AFF_BUKU = [
  {nama:"Mushaf Tulis LMA Juz 29\u201330", tombol:"Lihat Mushaf Tulis", url:"https://s.shopee.co.id/907DzPEqOe", ikon:"mushaf"},
  {nama:"Aqidah Tauhid Anak", tombol:"Lihat Buku Aqidah", url:"https://s.shopee.co.id/4qHPaPXltn", ikon:"buku"},
  {nama:"Pendidikan Fikih Kelas 1\u20136 (Attuqa)", tombol:"Lihat Buku Fikih", url:"https://s.shopee.co.id/8pnYSrc6j1", ikon:"buku"},
  {nama:"Pendidikan Akhlak Kelas 1\u20136", tombol:"Lihat Buku Akhlak", url:"https://s.shopee.co.id/60TN5shAaE", ikon:"buku"}
];
var AFF_HADIAH = [
  {nama:"Kolam Renang Jumbo 2\u20133 Meter", tombol:"Lihat Kolam Renang", url:"https://s.shopee.co.id/7fbuvWbXsp", ikon:"kolam"},
  {nama:"Tenda Portabel Anak (DIY)", tombol:"Lihat Tenda", url:"https://s.shopee.co.id/5LE09Wzhp3", ikon:"tenda"},
  {nama:"Pasir Ajaib TAIYO 1 Kg + Alas", tombol:"Lihat Pasir Ajaib", url:"https://s.shopee.co.id/2gDEyZAvMV", ikon:"pasir"}
];
/* 114 surah: nama|jumlah ayat|juz awal */
var SURAH = ("Al-Fatihah|7|1;Al-Baqarah|286|1;Ali 'Imran|200|3;An-Nisa'|176|4;Al-Ma'idah|120|6;Al-An'am|165|7;Al-A'raf|206|8;Al-Anfal|75|9;At-Taubah|129|10;Yunus|109|11;"+
"Hud|123|11;Yusuf|111|12;Ar-Ra'd|43|13;Ibrahim|52|13;Al-Hijr|99|14;An-Nahl|128|14;Al-Isra'|111|15;Al-Kahf|110|15;Maryam|98|16;Taha|135|16;"+
"Al-Anbiya'|112|17;Al-Hajj|78|17;Al-Mu'minun|118|18;An-Nur|64|18;Al-Furqan|77|18;Asy-Syu'ara'|227|19;An-Naml|93|19;Al-Qasas|88|20;Al-'Ankabut|69|20;Ar-Rum|60|21;"+
"Luqman|34|21;As-Sajdah|30|21;Al-Ahzab|73|21;Saba'|54|22;Fatir|45|22;Yasin|83|22;As-Saffat|182|23;Sad|88|23;Az-Zumar|75|23;Gafir|85|24;"+
"Fussilat|54|24;Asy-Syura|53|25;Az-Zukhruf|89|25;Ad-Dukhan|59|25;Al-Jasiyah|37|25;Al-Ahqaf|35|26;Muhammad|38|26;Al-Fath|29|26;Al-Hujurat|18|26;Qaf|45|26;"+
"Az-Zariyat|60|26;At-Tur|49|27;An-Najm|62|27;Al-Qamar|55|27;Ar-Rahman|78|27;Al-Waqi'ah|96|27;Al-Hadid|29|27;Al-Mujadilah|22|28;Al-Hasyr|24|28;Al-Mumtahanah|13|28;"+
"As-Saff|14|28;Al-Jumu'ah|11|28;Al-Munafiqun|11|28;At-Tagabun|18|28;At-Talaq|12|28;At-Tahrim|12|28;Al-Mulk|30|29;Al-Qalam|52|29;Al-Haqqah|52|29;Al-Ma'arij|44|29;"+
"Nuh|28|29;Al-Jinn|28|29;Al-Muzzammil|20|29;Al-Muddassir|56|29;Al-Qiyamah|40|29;Al-Insan|31|29;Al-Mursalat|50|29;An-Naba'|40|30;An-Nazi'at|46|30;'Abasa|42|30;"+
"At-Takwir|29|30;Al-Infitar|19|30;Al-Mutaffifin|36|30;Al-Insyiqaq|25|30;Al-Buruj|22|30;At-Tariq|17|30;Al-A'la|19|30;Al-Gasyiyah|26|30;Al-Fajr|30|30;Al-Balad|20|30;"+
"Asy-Syams|15|30;Al-Lail|21|30;Ad-Duha|11|30;Asy-Syarh|8|30;At-Tin|8|30;Al-'Alaq|19|30;Al-Qadr|5|30;Al-Bayyinah|8|30;Az-Zalzalah|8|30;Al-'Adiyat|11|30;"+
"Al-Qari'ah|11|30;At-Takasur|8|30;Al-'Asr|3|30;Al-Humazah|9|30;Al-Fil|5|30;Quraisy|4|30;Al-Ma'un|7|30;Al-Kausar|3|30;Al-Kafirun|6|30;An-Nasr|3|30;"+
"Al-Lahab|5|30;Al-Ikhlas|4|30;Al-Falaq|5|30;An-Nas|6|30").split(";").map(function(r,i){var p=r.split("|");return {no:i+1,n:p[0],a:+p[1],j:+p[2]};});
var TEMPLATE = [{id:"klasik",nama:"Klasik Ungu"},{id:"botani",nama:"Botanical"},{id:"ceria",nama:"Ceria"},{id:"masjid",nama:"Masjid Senja"},{id:"rehal",nama:"Rehal & Mushaf"},{id:"lentera",nama:"Lentera Malam"},{id:"emerald",nama:"Emerald"},{id:"geometri",nama:"Geometri"},{id:"pelangi",nama:"Pelangi"},{id:"mihrab",nama:"Mihrab"}];
/* Kartu status (casual) */
var KEGIATAN = [["pagi","Murojaah pagi"],["sore","Murojaah sore"],["petang","Murojaah petang"],["malam","Murojaah malam"],["setoran","Setoran hafalan"],["hafal","Hafal surah baru"],["khatam","Khatam juz"],["progres","Progres target"],["ujian","Ujian hari ini"],["hasil","Hasil ujian"]];
var LABEL_KEG = {pagi:"MUROJAAH PAGI",sore:"MUROJAAH SORE",petang:"MUROJAAH PETANG",malam:"MUROJAAH MALAM",setoran:"SETORAN HAFALAN",hafal:"HAFALAN BARU",khatam:"KHATAM HAFALAN",progres:"PROGRES TARGET",ujian:"UJIAN HARI INI",hasil:"HASIL UJIAN"};
var JENIS_UJIAN = [["Ujian hifdz","ujian hifdz"],["Tasmi'","tasmi'"],["Munaqasyah","munaqasyah"]];
var PREDIKAT = ["Mumtaz","Jayyid Jiddan","Jayyid"];
/* Doa sebelum ujian (HR. Ibnu Hibban, dishahihkan Syaikh Al-Albani) - mohon dicek ulang */
var DOA_UJIAN_AR = "\u0627\u0644\u0644\u064e\u0651\u0647\u064f\u0645\u064e\u0651 \u0644\u064e\u0627 \u0633\u064e\u0647\u0652\u0644\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u064e\u0627 \u062c\u064e\u0639\u064e\u0644\u0652\u062a\u064e\u0647\u064f \u0633\u064e\u0647\u0652\u0644\u064b\u0627";
var DOA_UJIAN_LATIN = "Allahumma laa sahla illaa maa ja'altahu sahlaa";
var DOA_UJIAN_ARTI = "Ya Allah, tidak ada yang mudah kecuali yang Engkau jadikan mudah.";
var SEMANGAT = "Tetap semangat, terus murojaah ya.";
var STATUS_TGT = {belum:"Belum mulai",sedang:"Sedang menghafal",hafal:"Sudah hafal",mutqin:"Mutqin"};
var BULAN_S = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
/* Ekosistem alat Hurufa: [nama, keterangan, aktif?] */
var ALAT = [["StatusHafalan","Generator sertifikat & kartu status",1],["RaporTahfizh","Generator rapor hafalan",0],["TargetHafalan","Generator target hafalan",0],["JadwalMurojaah","Generator jadwal murojaah",0]];
var PEMBUKA = ["Alhamdulillah","Masya Allah"];
var DOA_AR_L = "\u0628\u064e\u0627\u0631\u064e\u0643\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0641\u0650\u064a\u0647\u0650", DOA_AR_P = "\u0628\u064e\u0627\u0631\u064e\u0643\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0641\u0650\u064a\u0647\u064e\u0627";
var PERAN = ["Orang Tua","Ayah","Ibu","Guru Ngaji","Ustadz","Ustadzah","Pembimbing","Kepala TPQ","Musyrif","Musyrifah"];
var DOA = "Semoga Allah menjadikan Al-Qur'an sebagai petunjuk, cahaya, dan kebaikan bagi kehidupannya.";
var ARAB_JUDUL = "\u0634\u064e\u0647\u064e\u0627\u062f\u064e\u0629\u064f \u062a\u064e\u0642\u0652\u062f\u0650\u064a\u0631\u064d"; /* syahadatu taqdir */
/* ===================== AKHIR DATA GAME ===================== */

var BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
var HARI = ["Ahad","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
var BULAN_H = ["Muharram","Safar","Rabiul Awal","Rabiul Akhir","Jumadil Awal","Jumadil Akhir","Rajab","Sya'ban","Ramadhan","Syawal","Dzulqa'dah","Dzulhijjah"];
var KUNCI = "statushafalan_v1";
var root = document.getElementById("sh");
if(!root){ root = document.createElement("div"); root.id = "sh"; document.body.appendChild(root); }

/* ---------- font ---------- */
if(!document.getElementById("sh-font")){
  var lk = document.createElement("link"); lk.id="sh-font"; lk.rel="stylesheet";
  lk.href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Baloo+2:wght@600;700;800&family=Nunito:ital,wght@0,500;0,700;0,800;1,600&display=swap";
  (document.head||root).appendChild(lk);
}

/* ---------- CSS ---------- */
var CSS = [
"#sh{--u:#4B2A7B;--u2:#6B46A8;--u3:#8A66C4;--l:#F1EAFB;--l2:#E3D6F5;--h:#2F6B4F;--hl:#E6F2EA;--g:#C9A44C;--k:#FFFBF3;--t:#2B2535;--m:#6E6680}",
"#sh.sh-full{position:fixed;inset:0;z-index:9990;overflow:auto;-webkit-overflow-scrolling:touch}",
"#sh{background:linear-gradient(180deg,#F6F0FF 0%,#FBF8FF 55%,#F3EEFA 100%);color:var(--t);font-family:Nunito,system-ui,sans-serif;font-size:16px;line-height:1.45;text-align:left;-webkit-tap-highlight-color:transparent}",
"#sh *{box-sizing:border-box;margin:0;padding:0;font-family:inherit;letter-spacing:normal}",
"#sh button{font-family:Nunito,system-ui,sans-serif;cursor:pointer;border:0;background:none;color:inherit;text-transform:none;box-shadow:none;outline:none;line-height:1.2}",
"#sh input,#sh select,#sh textarea{font-family:Nunito,system-ui,sans-serif;font-size:16px;color:var(--t);background:#fff;border:2px solid var(--l2);border-radius:14px;padding:12px 14px;width:100%;outline:none;box-shadow:none;height:auto}",
"#sh input:focus,#sh select:focus,#sh textarea:focus{border-color:var(--u3)}",
"#sh a{color:inherit;text-decoration:none}",
"#sh .sh-wrap{max-width:540px;margin:0 auto;padding:0 14px 40px;min-height:100dvh}",
"#sh .sh-top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;padding:10px 0;background:linear-gradient(180deg,#F6F0FF 70%,rgba(246,240,255,0))}",
"#sh .sh-logo{flex:1;font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:20px;color:var(--u);line-height:1}",
"#sh .sh-logo small{display:block;font-family:Nunito,system-ui,sans-serif;font-weight:700;font-size:11px;color:var(--m);letter-spacing:.5px}",
"#sh .sh-ic{width:44px;height:44px;border-radius:14px;background:#fff;box-shadow:0 3px 0 var(--l2);display:flex;align-items:center;justify-content:center;color:var(--u);font-size:18px;font-weight:800}",
"#sh .sh-ic svg{width:22px;height:22px}",
"#sh .sh-hero{text-align:center;padding:10px 6px 0}",
"#sh .sh-hero h1{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;color:var(--u);font-size:40px;line-height:1;margin-top:6px}",
"#sh .sh-hero .sh-by{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:700;color:var(--g);font-size:18px}",
"#sh .sh-hero p{color:var(--m);margin:10px auto 0;max-width:380px}",
"#sh .sh-ilu{width:100%;max-width:340px;margin:8px auto 0;display:block}",
"#sh .sh-mulai{display:block;margin:22px auto 10px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#8A66C4,#4B2A7B);color:#fff;font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:25px;line-height:1.05;box-shadow:0 9px 0 #321A57,0 16px 30px rgba(75,42,123,.35);animation:sh-denyut 1.6s ease-in-out infinite}",
"#sh .sh-mulai small{display:block;font-family:Nunito,system-ui,sans-serif;font-size:13px;font-weight:700;opacity:.9;margin-top:4px}",
"@keyframes sh-denyut{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}",
"#sh .sh-poin{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:6px 0 4px}",
"#sh .sh-poin span{background:#fff;border-radius:20px;padding:5px 12px;font-size:13px;font-weight:700;color:var(--u);box-shadow:0 2px 0 var(--l2)}",
"#sh .sh-link{display:block;text-align:center;color:var(--u2);font-weight:800;padding:12px;width:100%}",
"#sh .sh-steps{display:flex;gap:6px;margin:4px 0 14px}",
"#sh .sh-steps i{flex:1;height:8px;border-radius:8px;background:var(--l2);font-style:normal}",
"#sh .sh-steps i.on{background:linear-gradient(90deg,var(--u2),var(--u3))}",
"#sh .sh-card{background:#fff;border-radius:22px;padding:18px 16px;box-shadow:0 5px 0 var(--l2);margin-bottom:16px}",
"#sh h2{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;color:var(--u);font-size:24px;line-height:1.1;margin-bottom:4px;border:0;background:none;padding:0}",
"#sh .sh-sub{color:var(--m);font-size:14px;margin-bottom:14px}",
"#sh label.sh-l{display:block;font-weight:800;font-size:14px;color:var(--u);margin:14px 0 6px}",
"#sh label.sh-l em{font-style:normal;font-weight:600;color:var(--m)}",
"#sh .sh-seg{display:flex;gap:8px;flex-wrap:wrap}",
"#sh .sh-seg button{flex:1;min-width:calc(50% - 4px);min-height:52px;border-radius:14px;background:var(--l);color:var(--u);font-weight:800;font-size:15px;padding:8px 10px;border:2px solid transparent}",
"#sh .sh-seg button.on{background:#fff;border-color:var(--u2);box-shadow:0 3px 0 var(--u2)}",
"#sh .sh-seg.sh-3 button{min-width:calc(33% - 6px)}",
"#sh .sh-nav{display:flex;gap:10px;margin-top:6px}",
"#sh .sh-btn{flex:1;min-height:56px;border-radius:18px;background:var(--u);color:#fff;font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:19px;box-shadow:0 5px 0 #321A57;padding:8px 14px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center}",
"#sh .sh-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #321A57}",
"#sh .sh-btn.sh-2{background:#fff;color:var(--u);box-shadow:0 5px 0 var(--l2)}",
"#sh .sh-btn.sh-hj{background:var(--h);box-shadow:0 5px 0 #1D4632}",
"#sh .sh-btn.sh-kecil{min-height:46px;font-size:16px;flex:0 0 auto}",
"#sh .sh-err{color:#B3261E;font-weight:700;font-size:14px;margin-top:8px;min-height:1px}",

"#sh .sh-jml{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700;color:var(--m);margin:8px 0}",
"#sh .sh-jml b{color:var(--u)}",
"#sh .sh-jml button{color:#B3261E;font-weight:800;font-size:14px;padding:8px}",
"#sh .sh-grup{margin-top:10px}",
"#sh .sh-gh{display:flex;align-items:center;justify-content:space-between;background:var(--l);border-radius:12px;padding:8px 12px;font-weight:800;color:var(--u)}",
"#sh .sh-gh button{background:#fff;border-radius:10px;padding:8px 10px;font-size:13px;font-weight:800;color:var(--u2);box-shadow:0 2px 0 var(--l2)}",
"#sh .sh-sr{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:8px 10px;border-bottom:1px solid #F1ECF8;text-align:left}",
"#sh .sh-sr .sh-no{width:34px;height:34px;flex:0 0 34px;border-radius:10px;background:var(--l);color:var(--u);font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center}",
"#sh .sh-sr .sh-nm{flex:1;font-weight:800}",
"#sh .sh-sr .sh-nm small{display:block;font-weight:600;color:var(--m);font-size:12px}",
"#sh .sh-sr .sh-cek{width:30px;height:30px;flex:0 0 30px;border-radius:9px;border:2.5px solid var(--l2);display:flex;align-items:center;justify-content:center;color:#fff}",
"#sh .sh-sr.on{background:#FAF6FF}",
"#sh .sh-sr.on .sh-no{background:var(--u2);color:#fff}",
"#sh .sh-sr.on .sh-cek{background:var(--h);border-color:var(--h)}",
"#sh .sh-sr .sh-cek svg{width:18px;height:18px}",
"#sh .sh-juz{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}",
"#sh .sh-juz button{min-height:56px;border-radius:14px;background:var(--l);color:var(--u);font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:20px;line-height:1}",
"#sh .sh-juz button small{display:block;font-family:Nunito,system-ui,sans-serif;font-size:10px;font-weight:700;color:var(--m)}",
"#sh .sh-juz button.on{background:var(--u2);color:#fff;box-shadow:0 3px 0 var(--u)}",
"#sh .sh-juz button.on small{color:#E9DDFB}",
"#sh .sh-row{display:flex;gap:8px;align-items:center}",
"#sh .sh-geser{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:14px;color:var(--m);font-weight:700}",
"#sh .sh-geser button{width:46px;height:46px;border-radius:12px;background:var(--l);color:var(--u);font-weight:800;font-size:20px}",
"#sh .sh-geser b{flex:1;color:var(--u);text-align:center}",
"#sh .sh-tpl{display:flex;gap:8px;margin-bottom:12px}",
"#sh .sh-tpl button{flex:1;min-height:52px;border-radius:14px;font-weight:800;font-size:14px;color:var(--u);background:var(--l);border:2px solid transparent;padding:6px}",
"#sh .sh-tpl button.on{background:#fff;border-color:var(--u2);box-shadow:0 3px 0 var(--u2)}",
"#sh .sh-tpl button i{display:block;height:10px;border-radius:5px;margin:0 auto 5px;width:70%;font-style:normal}",
"#sh .sh-prev{position:relative;border-radius:14px;overflow:hidden;box-shadow:0 6px 18px rgba(75,42,123,.18);background:#fff}",
"#sh .sh-prev canvas{display:block;width:100%;height:auto}",
"#sh .sh-tunggu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.7);font-weight:800;color:var(--u)}",
"#sh .sh-aksi{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}",
"#sh .sh-aksi .sh-btn.sh-lebar{grid-column:1/3}",
"#sh .sh-info{font-size:13px;color:var(--m);margin-top:10px;text-align:center}",
"#sh .sh-after{display:none}",
"#sh .sh-after.on{display:block;animation:sh-naik .5s ease-out}",
"@keyframes sh-naik{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}",
"#sh .sh-ok{text-align:center;padding:6px 0 14px}",
"#sh .sh-ok b{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-size:22px;color:var(--h);display:block}",
"#sh .sh-tm{background:var(--hl);border-left:6px solid var(--h);box-shadow:0 5px 0 #CFE5D7}",
"#sh .sh-tm h3,#sh .sh-af h3{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:19px;color:var(--h);line-height:1.15;margin:0 0 4px;border:0;padding:0;background:none}",
"#sh .sh-af h3{color:var(--u)}",
"#sh .sh-tm p,#sh .sh-af p.sh-sub{font-size:14px;color:var(--t);margin-bottom:12px}",
"#sh .sh-af.sh-hd{background:var(--k);border:2px dashed var(--g);box-shadow:none}",
"#sh .sh-pr{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #EFE8F8}",
"#sh .sh-pr:first-of-type{border-top:0}",
"#sh .sh-pr .sh-pi{width:46px;height:46px;flex:0 0 46px;border-radius:14px;background:var(--l);display:flex;align-items:center;justify-content:center}",
"#sh .sh-hd .sh-pr .sh-pi{background:#fff}",
"#sh .sh-pr .sh-pi svg{width:30px;height:30px}",
"#sh .sh-pr b{flex:1;font-size:14px;line-height:1.25}",
"#sh .sh-pr a{background:var(--u);color:#fff;border-radius:14px;padding:10px 12px;font-weight:800;font-size:13px;box-shadow:0 3px 0 #321A57;white-space:nowrap;min-height:44px;display:flex;align-items:center}",
"#sh .sh-ket{font-size:12px;color:var(--m);text-align:center;margin:4px 0 16px}",
"#sh .sh-foot{text-align:center;font-size:13px;color:var(--m);padding:16px 0 4px}",
"#sh .sh-foot b{color:var(--u)}",
"#sh .sh-hide{display:none}",
"#sh .sh-kf{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}",
"#sh .sh-kf span{position:absolute;top:-20px;width:10px;height:14px;border-radius:3px;animation:sh-jatuh 2.4s linear forwards}",
"@keyframes sh-jatuh{to{transform:translateY(110vh) rotate(720deg);opacity:.6}}",
"#sh .sh-tst{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--u);color:#fff;padding:12px 18px;border-radius:16px;font-weight:700;font-size:14px;z-index:10000;max-width:90%;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.2)}",
"#sh .sh-pg{animation:sh-naik .35s ease-out}",
"#sh.sh-mf [data-m=c],#sh.sh-mc [data-m=f]{display:none!important}",
"#sh .sh-tpl{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding:4px 2px 10px;margin:0 -4px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:thin}",
"#sh .sh-tpl button{flex:0 0 112px;scroll-snap-align:center;padding:6px;border-radius:16px;font-size:12px;line-height:1.15;background:#fff;border:2px solid #EFE8F8;box-shadow:0 3px 0 var(--l2)}",
"#sh.sh-mf .sh-tpl button{flex-basis:156px}",
"#sh .sh-tpl button canvas{display:block;width:100%;height:auto;border-radius:10px;margin-bottom:5px;background:var(--l)}",
"#sh .sh-tpl button.on{border-color:var(--u2);box-shadow:0 3px 0 var(--u2)}",
"#sh .sh-geser-tpl{font-size:12px;color:var(--m);text-align:center;margin:-4px 0 8px;font-weight:700}",
"#sh .sh-prev.sh-pc{max-width:290px;margin:0 auto;border-radius:22px}",
"#sh .sh-pilih{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0 8px}",
"#sh .sh-pilih button{background:#fff;border-radius:22px;padding:14px 8px;box-shadow:0 6px 0 var(--l2);text-align:center;min-height:150px}",
"#sh .sh-pilih button.sh-utama{background:linear-gradient(160deg,#6B46A8,#4B2A7B);box-shadow:0 6px 0 #321A57;animation:sh-denyut 1.8s ease-in-out infinite}",
"#sh .sh-pilih button.sh-utama b,#sh .sh-pilih button.sh-utama small{color:#fff}",
"#sh .sh-pilih b{display:block;font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:19px;color:var(--u);margin-top:4px;line-height:1.1}",
"#sh .sh-pilih small{display:block;color:var(--m);font-size:12px;font-weight:700;margin-top:2px}",
"#sh .sh-pilih svg{width:64px;height:64px;display:block;margin:0 auto}",
"#sh .sh-prog{font-weight:800;color:var(--u);text-align:center;margin-top:10px;min-height:1px}",
"#sh .sh-h3{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;color:var(--u);font-size:19px;margin:0 0 4px;border:0;padding:0;background:none}",
"#sh .sh-modal{position:fixed;inset:0;z-index:10001;background:rgba(43,37,53,.55);display:flex;align-items:center;justify-content:center;padding:18px}",
"#sh .sh-modal.sh-hide{display:none}",
"#sh .sh-mbox{background:#fff;border-radius:24px;padding:22px 18px;max-width:420px;width:100%;text-align:center;animation:sh-naik .35s ease-out}",
"#sh .sh-mbox h3{font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;color:var(--u);font-size:22px;line-height:1.15;margin:0 0 6px;border:0;padding:0;background:none}",
"#sh .sh-mbox p{color:var(--m);font-size:14px;margin:0 0 14px}",
"#sh .sh-mbox .sh-btn{margin-bottom:10px;width:100%}",
"#sh .sh-mbox textarea{margin:8px 0 12px;text-align:left}",
"#sh .sh-mbox .sh-seg{margin-top:4px}",
"#sh .sh-mbox .sh-seg button{min-height:46px;font-size:14px}",
"#sh .sh-slogan{color:var(--t);font-size:16px;line-height:1.5;margin-top:12px}",
"#sh .sh-slogan b{color:var(--u)}",
"#sh .sh-slogan2{font-style:italic;font-size:14px;color:var(--m);margin-top:6px}",
"#sh .sh-aman{display:flex;gap:8px;align-items:flex-start;background:var(--hl);color:var(--h);border-radius:14px;padding:10px 12px;font-size:13px;font-weight:700;margin:4px 0 6px}",
"#sh .sh-aman svg{flex:0 0 18px;margin-top:1px}",
"#sh .sh-navwrap{position:sticky;bottom:0;z-index:6;padding:16px 0 12px;background:linear-gradient(to top,#F6F0FF 72%,rgba(246,240,255,0))}",
"#sh .sh-navwrap .sh-nav{margin-top:0}",
"#sh .sh-tlbtn{display:block;width:100%;min-height:48px;border:2px dashed var(--u3);border-radius:16px;background:#fff;color:var(--u2);font-weight:800;font-size:15px;margin-bottom:10px}",
"#sh .sh-tlbtn.sh-tlisi{border-style:solid;border-color:#C9A44C;color:#8A6A1E;background:#FFF8E6}",
"#sh .sh-stick{position:sticky;top:64px;z-index:5;background:#fff;margin:0 -16px;padding:8px 16px 4px;box-shadow:0 8px 8px -8px rgba(75,42,123,.25)}",
"#sh .sh-sheet{align-items:flex-end;padding:0}",
"#sh .sh-sheet .sh-mbox{border-radius:24px 24px 0 0;max-width:540px;text-align:left}",
"#sh .sh-desain{display:flex;gap:10px;align-items:flex-start}",
"#sh .sh-desain .sh-prev.sh-pc{flex:1 1 auto;max-width:none;margin:0;position:relative;border-radius:18px}",
"#sh .sh-vcar{flex:0 0 92px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;scroll-snap-type:y mandatory;padding:2px;height:420px}",
"#sh .sh-vi{position:relative;flex:0 0 auto;scroll-snap-align:center;border-radius:14px;padding:5px;background:#fff;border:2px solid #EFE8F8;font-size:11px;font-weight:800;color:var(--u);line-height:1.15;text-align:center}",
"#sh .sh-vi.sh-kr{background:#E9DDFB;border-color:#E9DDFB}",
"#sh .sh-vi.on{border-color:var(--u2);box-shadow:0 3px 0 var(--u2)}",
"#sh .sh-vi canvas{display:block;width:100%;height:auto;border-radius:9px;margin-bottom:4px}",
"#sh .sh-vi em{position:absolute;top:8px;right:8px;background:#fff;border-radius:8px;padding:3px 4px;display:flex;font-style:normal}",
"#sh .sh-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--m);font-weight:700;margin-bottom:8px}",
"#sh .sh-legend i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-right:5px;vertical-align:-2px}",
"#sh .sh-lg1{background:#E9DDFB}",
"#sh .sh-lg2{background:#fff;border:2px solid #E3D6F5}",
"#sh .sh-kunci-prev{position:absolute;top:10px;left:10px;background:rgba(255,255,255,.92);color:var(--u);border-radius:10px;padding:5px 9px;font-size:12px;font-weight:800;display:flex;gap:4px;align-items:center}",
"#sh .sh-kunci-prev.sh-hide{display:none}",
"#sh .sh-krbtn{width:100%;margin-top:12px;min-height:48px;font-size:16px}",
"#sh .sh-protag{display:inline-block;background:linear-gradient(90deg,#C9A44C,#E7C76A);color:#fff;font-size:11px;font-weight:800;border-radius:8px;padding:2px 7px;margin-left:6px;vertical-align:2px;font-family:Nunito,sans-serif;font-style:normal}",
"#sh .sh-protag.sh-hide{display:none}",
"#sh .sh-lembaga{position:relative}",
"#sh input.sh-terkunci{background:#F6F2FC;color:#9A92AA}",
"#sh .sh-kunci-lb{position:absolute;right:6px;top:6px;bottom:6px;border-radius:10px;background:#fff;border:2px solid var(--l2);padding:0 10px;font-size:12px;font-weight:800;color:var(--u);display:flex;align-items:center;gap:4px}",
"#sh .sh-kunci-lb.sh-hide{display:none}",
"#sh .sh-harga{display:flex;gap:10px;justify-content:center;align-items:baseline;margin:6px 0 2px}",
"#sh .sh-harga s{color:#9A92AA;font-size:16px}",
"#sh .sh-harga b{font-family:'Baloo 2',Nunito,sans-serif;font-size:34px;color:var(--h)}",
"#sh .sh-ul{text-align:left;margin:0 0 14px 20px;color:var(--t);font-size:14px}",
"#sh .sh-ul li{margin:4px 0}",
"#sh .sh-kf .sh-dn{position:absolute;top:-40px;animation:sh-turun var(--d) ease-in-out forwards}",
"#sh .sh-kf .sh-dn i{display:block;font-style:normal;animation:sh-ayun 1.6s ease-in-out infinite alternate}",
"@keyframes sh-turun{to{transform:translate(var(--x),110vh) rotate(var(--r));opacity:.2}}",
"@keyframes sh-ayun{from{transform:translateX(-18px) rotate(-14deg)}to{transform:translateX(18px) rotate(14deg)}}",
"#sh .sh-judulrow{display:flex;align-items:center;justify-content:space-between;gap:8px}",
"#sh .sh-ganti{border:2px solid var(--u3);color:var(--u2);background:#fff;border-radius:12px;padding:8px 10px;font-size:13px;font-weight:800;white-space:nowrap;min-height:40px}",
"#sh .sh-mkeg{max-height:86vh;overflow:auto}",
"#sh .sh-mkeg .sh-card{box-shadow:none;padding:0;margin:0}",
"#sh .sh-varian{display:flex;flex-direction:column;gap:8px}",
"#sh .sh-vr{text-align:left;background:var(--l);border:2px solid transparent;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.35;color:var(--t);font-weight:600}",
"#sh .sh-vr span{display:block;font-size:12px;color:var(--m);margin-bottom:2px}",
"#sh .sh-vr span b{color:#B07A1E}",
"#sh .sh-vr.on{background:#fff;border-color:var(--u2);box-shadow:0 3px 0 var(--u2)}",
"#sh .sh-pasangwrap{text-align:center;margin:16px 0 6px}",
"#sh .sh-pasang{display:inline-block;background:linear-gradient(160deg,#2F6B4F,#1F5A43);color:#fff;font-family:'Baloo 2',Nunito,system-ui,sans-serif;font-weight:800;font-size:18px;line-height:1.2;border-radius:18px;padding:12px 22px;box-shadow:0 5px 0 #173F2E;animation:sh-goyang 4s ease-in-out infinite;transform-origin:50% 60%}",
"@keyframes sh-goyang{0%,84%,100%{transform:rotate(0)}87%{transform:rotate(-2.5deg)}90%{transform:rotate(2.5deg)}93%{transform:rotate(-1.5deg)}96%{transform:rotate(1deg)}}",
"#sh .sh-pasang.sh-oranye{background:linear-gradient(160deg,#F7A548,#E0782A);box-shadow:0 5px 0 #B65A16}",
"#sh .sh-pasang-ket{font-size:13px;color:var(--m);margin-top:6px;font-weight:700}",
"#sh .sh-mbox ol.sh-ul{margin-left:22px}",
"#sh .sh-modal.sh-mchrome{z-index:10005}",
"#sh .sh-cadangan{margin-top:6px;text-align:left}",
"#sh .sh-cadangan p{text-align:left}",
"#sh .sh-niat{background:#FFF8E6;border:1.5px solid #E7C76A;color:#7A5A12;border-radius:14px;padding:10px 12px;font-size:13px;font-weight:700;margin:14px 0 4px;text-align:center}",
"#sh .sh-grp{margin-top:12px}",
"#sh .sh-grp>b{display:block;font-size:13px;color:var(--u);font-weight:800;margin-bottom:6px}",
"#sh .sh-grp .sh-aksi{margin-top:0}",
"#sh .sh-fb{display:inline-block;color:var(--u2);font-weight:800;padding:10px 6px;text-decoration:underline}",
"#sh .sh-modebar{margin:0 0 12px}",
"#sh .sh-modebar .sh-seg button{min-height:46px;font-size:14px}",
"#sh .sh-tl3 div{display:flex;align-items:center;gap:10px;margin-top:8px}",
"#sh .sh-tl3 small{flex:0 0 38%;font-weight:800;color:var(--u2);font-size:13px}",
"#sh .sh-tl3 input{flex:1;padding:10px 12px}",
"#sh .sh-tlinfo{font-weight:800;color:#B8902E;font-size:14px;margin-top:8px;min-height:1px}",
"#sh .sh-alat{background:#fff;border-radius:22px;padding:16px;box-shadow:0 5px 0 var(--l2);margin:16px 0;text-align:left}",
"#sh .sh-al{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #EFE8F8}",
"#sh .sh-al:first-of-type{border-top:0}",
"#sh .sh-ali{width:44px;height:44px;flex:0 0 44px;border-radius:14px;background:var(--l);display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',Nunito,sans-serif;font-weight:800;color:var(--u);font-size:18px}",
"#sh .sh-al.on .sh-ali{background:var(--u);color:#fff}",
"#sh .sh-al b{flex:1;font-size:15px;color:var(--u);line-height:1.2}",
"#sh .sh-al b small{display:block;font-weight:600;color:var(--m);font-size:12px}",
"#sh .sh-tag{font-size:12px;font-weight:800;color:var(--h);background:var(--hl);border-radius:12px;padding:6px 10px}",
"#sh .sh-kab{font-size:13px;font-weight:800;color:#fff;background:var(--u2);border-radius:12px;padding:10px 12px;min-height:42px}"
].join("\n");
var st = document.createElement("style"); st.textContent = CSS;

/* ---------- ikon ---------- */
var IK = {
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  fs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9c1.5 1.5 1.5 4.5 0 6M18.5 6.5c3 3 3 8 0 11"/></svg>',
  off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
  cek:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  buku:'<svg viewBox="0 0 32 32"><rect x="6" y="4" width="20" height="24" rx="3" fill="#6B46A8"/><rect x="9" y="4" width="3" height="24" fill="#4B2A7B"/><rect x="14" y="9" width="9" height="3" rx="1.5" fill="#F3E6C2"/><rect x="14" y="14" width="7" height="2" rx="1" fill="#E3D6F5"/></svg>',
  mushaf:'<svg viewBox="0 0 32 32"><rect x="5" y="4" width="22" height="24" rx="3" fill="#2F6B4F"/><rect x="8" y="7" width="16" height="18" rx="2" fill="none" stroke="#C9A44C" stroke-width="1.6"/><path d="M16 11l1.6 3.4 3.4 1.6-3.4 1.6L16 21l-1.6-3.4L11 16l3.4-1.6z" fill="#C9A44C"/></svg>',
  kolam:'<svg viewBox="0 0 32 32"><ellipse cx="16" cy="18" rx="13" ry="8" fill="#6B46A8"/><ellipse cx="16" cy="16.5" rx="10.5" ry="5.5" fill="#7FC8E8"/><path d="M9 16c2-1.5 3.5 1.5 5.5 0s3.5 1.5 5.5 0 3 1 3 1" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
  tenda:'<svg viewBox="0 0 32 32"><path d="M16 4L3 27h26z" fill="#F5C451"/><path d="M16 4l-4 23h8z" fill="#6B46A8"/><path d="M16 4v-2" stroke="#4B2A7B" stroke-width="2" stroke-linecap="round"/><path d="M2 27h28" stroke="#2F6B4F" stroke-width="2.4" stroke-linecap="round"/></svg>',
  pasir:'<svg viewBox="0 0 32 32"><path d="M4 26c3-9 8-12 12-12s9 3 12 12z" fill="#F2A7C3"/><path d="M9 26c2-6 5-8 7-8s5 2 7 8z" fill="#8FC8A6"/><path d="M14 26c1-3 1.5-4 2-4s1 1 2 4z" fill="#F5C451"/><rect x="3" y="25" width="26" height="3" rx="1.5" fill="#6B46A8"/></svg>'
};
var ILU = '<svg class="sh-ilu" viewBox="0 0 340 200"><ellipse cx="170" cy="188" rx="140" ry="10" fill="#E3D6F5"/>'+
 '<path d="M40 170c-6-40 20-70 54-72-2 36-24 64-54 72z" fill="#2F6B4F"/><path d="M42 168c14-22 28-40 48-66" stroke="#E6F2EA" stroke-width="2" fill="none"/>'+
 '<path d="M300 172c8-34-10-62-40-68 0 32 16 58 40 68z" fill="#8FB39B"/>'+
 '<rect x="70" y="30" width="200" height="140" rx="12" fill="#fff" stroke="#C9A44C" stroke-width="4"/><rect x="80" y="40" width="180" height="120" rx="8" fill="none" stroke="#4B2A7B" stroke-width="2"/>'+
 '<rect x="120" y="58" width="100" height="10" rx="5" fill="#4B2A7B"/><rect x="104" y="80" width="132" height="16" rx="8" fill="#6B46A8"/><rect x="128" y="104" width="84" height="7" rx="3.5" fill="#E3D6F5"/><rect x="116" y="118" width="108" height="7" rx="3.5" fill="#E3D6F5"/>'+
 '<g transform="translate(170 150)"><path d="M-14 0l-8 30 10-6 6 10 6-26z" fill="#6B46A8"/><path d="M14 0l8 30-10-6-6 10-6-26z" fill="#4B2A7B"/><circle r="17" fill="#C9A44C"/><path d="M0-11l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff"/></g>'+
 '<circle cx="58" cy="44" r="5" fill="#F5C451"/><circle cx="290" cy="60" r="4" fill="#F2A7C3"/><circle cx="300" cy="36" r="6" fill="#8A66C4"/></svg>';

/* ---------- state ---------- */
function hariIni(){ var d=new Date(); return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
function nomorBaru(){ return "SH-"+hariIni().replace(/-/g,"")+"-"+(100+Math.floor(Math.random()*900)); }
function dataBaru(){ return {nama:"",jk:"L",ayah:"",ibu:"",lembaga:"",kota:"",jenis:"surah",surah:[],juz:[],target:"",peran:"Orang Tua",penerbit:"",tgl:hariIni(),kal:"mh",hs:0,nomor:nomorBaru(),tpl:0,mode:"c",panggilan:"",ananda:"0",keg:"pagi",pembuka:"Alhamdulillah",kalimat:"",kalEdit:false,doa:"1",tglTampil:"1",tplC:0,tplCman:false,sapaC:"lengkap",varIdx:0,doaIdx:0,tplAcak:false,tMulai:"",tHafal:"",tMutqin:"",tgtJuz:"30",tgtStatus:"sedang",animTeks:"kata",animOn:"1",kalC:"mh",hideKredit:false,ujJenis:"Ujian hifdz",ujHasil:"lulus",predikat:"Mumtaz",predF:""}; }
var D = dataBaru(), adaSimpan = false;
try{ var sv = JSON.parse(localStorage.getItem(KUNCI)||"null"); if(sv && (sv.nama||sv.panggilan)){ for(var k in sv) if(k in D) D[k]=sv[k]; adaSimpan=true; if(D.sapaC==="nama") D.sapaC="panggilan"; } }catch(e){}
function simpan(){ try{ localStorage.setItem(KUNCI, JSON.stringify(D)); }catch(e){} }

/* ---------- suara (noise, tanpa nada) ---------- */
var ctxA, bunyi = true;
try{ bunyi = localStorage.getItem(KUNCI+"_snd")!=="0"; }catch(e){}
function siapAudio(){ if(!ctxA){ var A=window.AudioContext||window.webkitAudioContext; if(A) try{ctxA=new A();}catch(e){} } if(ctxA&&ctxA.state==="suspended") ctxA.resume(); }
function desis(dur,tipe,f0,f1,vol,q){
  if(!ctxA||!bunyi) return;
  try{
  var n=ctxA.sampleRate*dur|0,b=ctxA.createBuffer(1,n,ctxA.sampleRate),d=b.getChannelData(0);
  for(var i=0;i<n;i++) d[i]=Math.random()*2-1;
  var s=ctxA.createBufferSource(); s.buffer=b;
  var f=ctxA.createBiquadFilter(); f.type=tipe; f.Q.value=q||0.7;
  var t=ctxA.currentTime; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  var g=ctxA.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*0.15); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(f); f.connect(g); g.connect(ctxA.destination); s.start();
  }catch(e){}
}
function pop(){ desis(0.08,"lowpass",2500,300,0.5); }
function angin(){ desis(1.1,"bandpass",400,1200,0.22); }

/* ---------- util ---------- */
function $(s){ return root.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(root.querySelectorAll(s)); }
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function toast(t){ var e=document.createElement("div"); e.className="sh-tst"; e.textContent=t; root.appendChild(e); setTimeout(function(){ if(e.parentNode) e.parentNode.removeChild(e); },2600); }
function konfeti(n){
  var w=document.createElement("div"); w.className="sh-kf"; var c=["#6B46A8","#C9A44C","#2F6B4F","#F2A7C3","#F5C451","#8A66C4"];
  for(var i=0;i<n;i++){ var s=document.createElement("span"); s.style.left=(Math.random()*100)+"%"; s.style.background=c[i%c.length]; s.style.animationDelay=(Math.random()*0.6)+"s"; s.style.animationDuration=(1.8+Math.random()*1.2)+"s"; w.appendChild(s); }
  root.appendChild(w); setTimeout(function(){ if(w.parentNode) w.parentNode.removeChild(w); },3400);
}

/* ---------- teks sertifikat ---------- */
function runs(arr){ var a=arr.slice().sort(function(x,y){return x-y;}), r=[], cur=null;
  a.forEach(function(n){ if(cur && n===cur[1]+1) cur[1]=n; else { cur=[n,n]; r.push(cur);} }); return r; }
function teksSurah(){
  var s=D.surah; if(!s.length) return {t:"",sub:""};
  var tot=0; s.forEach(function(n){ tot+=SURAH[n-1].a; });
  if(s.length===1){ var x=SURAH[s[0]-1]; return {t:"Surah "+x.n,sub:x.a+" ayat"}; }
  var parts=[]; runs(s).forEach(function(r){
    if(r[1]-r[0]>=2) parts.push(SURAH[r[0]-1].n+" s.d. "+SURAH[r[1]-1].n);
    else for(var i=r[0];i<=r[1];i++) parts.push(SURAH[i-1].n);
  });
  return {t:"Surah "+parts.join(", "),sub:s.length+" surah, "+tot+" ayat"};
}
function teksJuz(){
  var j=D.juz; if(!j.length) return {t:"",sub:""};
  if(j.length===1) return {t:"Juz "+j[0],sub:""};
  var parts=[]; runs(j).forEach(function(r){
    if(r[1]-r[0]>=2) parts.push("Juz "+r[0]+" s.d. "+r[1]);
    else for(var i=r[0];i<=r[1];i++) parts.push("Juz "+i);
  });
  var t = parts.length===2 ? parts.join(" dan ") : parts.join(", ");
  return {t:t,sub:j.length+" juz"};
}
function isi(){
  if(D.jenis==="surah") return {judul:"SERTIFIKAT HAFALAN AL-QUR'AN",intro:"Atas pencapaian dalam menghafal Al-Qur'an, yaitu:",teks:teksSurah().t,sub:teksSurah().sub};
  if(D.jenis==="juz") return {judul:"SERTIFIKAT HAFALAN AL-QUR'AN",intro:"Atas pencapaian dalam menghafal Al-Qur'an, yaitu:",teks:teksJuz().t,sub:teksJuz().sub};
  if(D.jenis==="target") return {judul:"SERTIFIKAT TERCAPAINYA TARGET HAFALAN",intro:"Atas tercapainya target hafalan Al-Qur'an:",teks:D.target.trim()};
  return {judul:"SERTIFIKAT PENCAPAIAN TAHFIZH",intro:"Atas pencapaian tahfizh Al-Qur'an:",teks:D.target.trim()};
}
function tglM(){ var p=D.tgl.split("-"); if(p.length<3) return ""; return (+p[2])+" "+BULAN[+p[1]-1]+" "+p[0]; }
function tglH(){
  try{ var p=D.tgl.split("-"), d=new Date(+p[0],+p[1]-1,+p[2]+(+D.hs||0));
    var f=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(d), o={};
    f.forEach(function(x){ o[x.type]=x.value; });
    if(!o.day||!o.month||!o.year) return "";
    return (+o.day)+" "+BULAN_H[+o.month-1]+" "+String(o.year).replace(/[^0-9]/g,"")+" H";
  }catch(e){ return ""; }
}
var adaHijri = !!tglH();
function barisNama2(){
  var bb = D.jk==="P"?"binti":"bin", a=D.ayah.trim(), i=D.ibu.trim();
  if(a && i) return bb+" "+a+"  \u00b7  Ibu: "+i;
  if(a) return bb+" "+a;
  if(i) return (D.jk==="P"?"Putri":"Putra")+" dari Ibu "+i;
  return "";
}

/* ---------- gambar sertifikat (canvas) ---------- */
var W=3508, H=2480;
var FT="'Baloo 2', 'Nunito', sans-serif", FN="'Nunito', sans-serif", FA="'Amiri', serif";
function fontSiap(){
  if(!document.fonts||!document.fonts.load) return Promise.resolve();
  var l=["800 100px 'Baloo 2'","700 100px 'Baloo 2'","700 60px Nunito","500 60px Nunito","italic 600 60px Nunito","800 60px Nunito","700 100px Amiri"];
  return Promise.race([Promise.all(l.map(function(f){ return document.fonts.load(f, f.indexOf("Amiri")>=0?ARAB_JUDUL:"Aa").catch(function(){}); })), new Promise(function(r){ setTimeout(r,3500); })]);
}
function setF(c,w,s,f){ c.font=w+" "+s+"px "+f; }
function bungkus(c,teks,maxW){
  var kata=teks.split(" "), baris=[], cur="";
  kata.forEach(function(k){ var t=cur?cur+" "+k:k; if(c.measureText(t).width<=maxW||!cur) cur=t; else { baris.push(cur); cur=k; } });
  if(cur) baris.push(cur); return baris;
}
function pasWrap(c,teks,w,f,maxS,minS,maxW,maxL){
  for(var s=maxS;s>=minS;s-=4){ setF(c,w,s,f); var b=bungkus(c,teks,maxW); if(b.length<=maxL) return {s:s,b:b}; }
  setF(c,w,minS,f); var b2=bungkus(c,teks,maxW); if(b2.length>maxL){ b2=b2.slice(0,maxL); b2[maxL-1]=b2[maxL-1].replace(/\s*\S*$/,"")+" \u2026"; } return {s:minS,b:b2};
}
function pasSatu(c,teks,w,f,maxS,minS,maxW){ var s=maxS; for(;s>minS;s-=4){ setF(c,w,s,f); if(c.measureText(teks).width<=maxW) break; } setF(c,w,s,f); return s; }
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function bintang8(c,x,y,r){ c.beginPath(); for(var i=0;i<16;i++){ var a=Math.PI/8*i-Math.PI/2, rr2=i%2?r*0.72:r; c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);} c.closePath(); }
function bintang5(c,x,y,r){ c.beginPath(); for(var i=0;i<10;i++){ var a=Math.PI/5*i-Math.PI/2, rr2=i%2?r*0.45:r; c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);} c.closePath(); }
function daun(c,x,y,len,ang,warna,urat){
  c.save(); c.translate(x,y); c.rotate(ang); c.beginPath(); c.moveTo(0,0);
  c.quadraticCurveTo(len*0.5,-len*0.32,len,0); c.quadraticCurveTo(len*0.5,len*0.32,0,0); c.fillStyle=warna; c.fill();
  c.beginPath(); c.moveTo(len*0.05,0); c.lineTo(len*0.85,0); c.strokeStyle=urat; c.lineWidth=len*0.035; c.lineCap="round"; c.stroke(); c.restore();
}
function ranting(c,x,y,ang,len,n,w1,w2,skala){
  c.save(); c.translate(x,y); c.rotate(ang);
  c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(len*0.5,-len*0.08,len,0); c.strokeStyle=w1; c.lineWidth=12*skala; c.lineCap="round"; c.stroke();
  for(var i=1;i<=n;i++){ var t=i/(n+1), px=len*t, py=-len*0.08*4*t*(1-t)*0.5, L=(150-60*t)*skala;
    daun(c,px,py,L,-0.9,i%2?w1:w2,"rgba(255,255,255,.5)"); daun(c,px+10,py,L*0.95,0.9,i%2?w2:w1,"rgba(255,255,255,.5)"); }
  daun(c,len,0,130*skala,0,w1,"rgba(255,255,255,.5)");
  c.restore();
}
function bunga(c,x,y,r,warna){
  c.fillStyle=warna; for(var i=0;i<5;i++){ var a=Math.PI*2/5*i; c.beginPath(); c.arc(x+Math.cos(a)*r*0.62,y+Math.sin(a)*r*0.62,r*0.5,0,Math.PI*2); c.fill(); }
  c.fillStyle="#C9A44C"; c.beginPath(); c.arc(x,y,r*0.34,0,Math.PI*2); c.fill();
}
var TEMA = {
  klasik:{bg:"#FFFBF3",u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
    hias:function(c){
      c.fillStyle="#FFFBF3"; c.fillRect(0,0,W,H);
      c.strokeStyle="#4B2A7B"; c.lineWidth=34; c.strokeRect(80,80,W-160,H-160);
      c.strokeStyle="#C9A44C"; c.lineWidth=7; c.strokeRect(150,150,W-300,H-300);
      c.lineWidth=3; c.strokeRect(172,172,W-344,H-344);
      [[230,230],[W-230,230],[230,H-230],[W-230,H-230]].forEach(function(p){
        c.fillStyle="#4B2A7B"; bintang8(c,p[0],p[1],78); c.fill();
        c.fillStyle="#C9A44C"; bintang8(c,p[0],p[1],46); c.fill();
        c.fillStyle="#FFFBF3"; c.beginPath(); c.arc(p[0],p[1],16,0,Math.PI*2); c.fill(); });
      c.fillStyle="#C9A44C"; for(var x=420;x<=W-420;x+=90){ c.save(); c.translate(x,150); c.rotate(Math.PI/4); c.fillRect(-9,-9,18,18); c.restore(); c.save(); c.translate(x,H-150); c.rotate(Math.PI/4); c.fillRect(-9,-9,18,18); c.restore(); }
    }},
  botani:{bg:"#FBF8FF",u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
    hias:function(c){
      var g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,"#FBF8FF"); g.addColorStop(1,"#F1EAFB"); c.fillStyle=g; c.fillRect(0,0,W,H);
      c.strokeStyle="#C9A44C"; c.lineWidth=9; rr(c,110,110,W-220,H-220,70); c.stroke();
      c.strokeStyle="#E3D6F5"; c.lineWidth=4; rr(c,150,150,W-300,H-300,50); c.stroke();
      ranting(c,120,560,-0.95,560,4,"#2F6B4F","#8FB39B",1.1); ranting(c,150,170,0.18,620,4,"#8FB39B","#2F6B4F",1);
      ranting(c,W-120,H-500,Math.PI-0.95,420,3,"#2F6B4F","#8FB39B",0.95); ranting(c,W-150,H-170,Math.PI+0.18,380,3,"#8FB39B","#2F6B4F",0.85);
      ranting(c,W-170,190,Math.PI-0.35,360,2,"#8FB39B","#2F6B4F",0.75); ranting(c,170,H-190,-0.35,240,1,"#8FB39B","#2F6B4F",0.6);
      bunga(c,300,330,58,"#B79AE0"); bunga(c,520,215,40,"#D9C6F2"); bunga(c,W-260,H-300,52,"#B79AE0"); bunga(c,W-430,H-205,36,"#D9C6F2");
    }},
  ceria:{bg:"#F6F0FF",u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#F5C451",
    hias:function(c){
      c.fillStyle="#EFE6FD"; c.fillRect(0,0,W,H);
      var col=["#8A66C4","#F5C451","#8FC8A6","#F2A7C3","#B79AE0"], seed=7;
      function rnd(){ seed=(seed*9301+49297)%233280; return seed/233280; }
      for(var i=0;i<70;i++){ var x=rnd()*W, y=rnd()*H, r=14+rnd()*30; c.fillStyle=col[i%5];
        if(i%3===0){ bintang5(c,x,y,r*1.5); c.fill(); } else { c.beginPath(); c.arc(x,y,r*0.7,0,Math.PI*2); c.fill(); } }
      c.fillStyle="#fff"; rr(c,170,170,W-340,H-340,120); c.fill();
      c.strokeStyle="#6B46A8"; c.lineWidth=36; rr(c,170,170,W-340,H-340,120); c.stroke();
      c.setLineDash([4,46]); c.lineCap="round"; c.strokeStyle="#F5C451"; c.lineWidth=22; rr(c,240,240,W-480,H-480,80); c.stroke(); c.setLineDash([]);
      [[330,330,"#F5C451"],[W-330,330,"#8FC8A6"],[330,H-330,"#F2A7C3"],[W-330,H-330,"#8A66C4"]].forEach(function(p){ c.fillStyle=p[2]; bintang5(c,p[0],p[1],70); c.fill(); });
    }}
};
function gambar(cv,sk){
  var c=cv.getContext("2d"), T=TEMA[TEMPLATE[D.tpl].id], I=isi(), cx=W/2; sk=sk||1;
  c.setTransform(sk,0,0,sk,0,0); c.clearRect(0,0,W,H); c.textBaseline="alphabetic"; c.textAlign="center";
  T.hias(c);
  var y=330;
  var lbg=lembagaAktif(); if(lbg){ c.fillStyle=T.m; pasSatu(c,lbg.toUpperCase(),"800",FN,70,44,2400); c.fillText(lbg.toUpperCase(),cx,y); y+=140; } else y+=50;
  c.fillStyle=T.garis==="#F5C451"?"#C9A44C":T.garis; c.direction="rtl"; setF(c,"700",120,FA); c.fillText(ARAB_JUDUL,cx,y); c.direction="ltr";
  y+=160; c.fillStyle=T.u; pasSatu(c,I.judul,"800",FT,140,80,2700); c.fillText(I.judul,cx,y);
  y+=125; c.fillStyle=T.m; setF(c,"500",70,FN); c.fillText(D.ananda==="1"?"Diberikan kepada Ananda:":"Diberikan kepada:",cx,y);
  y+=235; c.fillStyle=T.u; var nm=D.nama.trim()||"Nama Anak"; var ns=pasSatu(c,nm,"800",FT,240,110,2600); c.fillText(nm,cx,y);
  var nw=Math.min(c.measureText(nm).width+160,2700); c.strokeStyle=T.garis; c.lineWidth=8; c.lineCap="round"; c.beginPath(); c.moveTo(cx-nw/2,y+50); c.lineTo(cx+nw/2,y+50); c.stroke();
  var n2=barisNama2(); y+=140; if(n2){ c.fillStyle=T.u; pasSatu(c,n2,"700",FN,78,50,2600); c.fillText(n2,cx,y); y+=120; } else y+=20;
  c.fillStyle=T.m; setF(c,"500",70,FN); c.fillText(I.intro,cx,y);
  var tlF=timeline(), tk=pasWrap(c,I.teks||"-","800",FT,112,64,2700,tlF.length?2:3), lh=tk.s*1.16; y+=50+lh*0.85;
  c.fillStyle=T.aks; tk.b.forEach(function(b,i){ setF(c,"800",tk.s,FT); c.fillText(b,cx,y+i*lh); }); y+=(tk.b.length-1)*lh; var subF=(I.sub||"")+(D.predF?(I.sub?"  \u00B7  ":"")+"Predikat "+D.predF:""); if(subF){ y+=85; c.fillStyle=T.m; setF(c,"700",60,FN); c.fillText(subF,cx,y); } y+=105;
  var ty;
  if(!tlF.length || y<=1640){ c.fillStyle=T.m; pasSatu(c,DOA,"italic 600",FN,60,40,2800); c.fillText(DOA,cx,y); ty=y+130; } else ty=y+40;
  if(tlF.length){ var gap=tlF.length===1?0:Math.min(820,1700/(tlF.length-1)), x0=cx-gap*(tlF.length-1)/2;
    c.strokeStyle=T.garis; c.lineWidth=6; if(tlF.length>1){ c.beginPath(); c.moveTo(x0,ty); c.lineTo(x0+gap*(tlF.length-1),ty); c.stroke(); }
    tlF.forEach(function(p,i){ var x=x0+gap*i;
      c.fillStyle=T.u; c.beginPath(); c.arc(x,ty,20,0,TAU); c.fill(); c.fillStyle="#C9A44C"; c.beginPath(); c.arc(x,ty,9,0,TAU); c.fill();
      c.fillStyle=T.m; setF(c,"700",40,FN); c.fillText(p.lab,x,ty-40); c.fillStyle=T.u; setF(c,"800",44,FN); c.fillText(tglPendek(p.t,1),x,ty+72);
      if(i>0){ var dd=selisih(tlF[i-1].t,p.t); if(dd>=0){ c.fillStyle="#B8902E"; setF(c,"800",38,FN); c.fillText(lama(dd),x-gap/2,ty-22); } } });
  }
  /* bawah */
  var by=H-480, lx=860;
  var kota=D.kota.trim(), m=tglM(), h=adaHijri?tglH():"", l1="", l2="";
  if(D.kal==="h" && h) l1=h; else if(D.kal==="mh" && h){ l1=m; l2=h; } else l1=m;
  if(kota) l1=kota+", "+l1;
  c.fillStyle=T.u; pasSatu(c,l1,"700",FN,66,40,1100); c.fillText(l1,lx,by);
  if(l2){ c.fillStyle=T.m; pasSatu(c,l2,"600",FN,60,40,1100); c.fillText(l2,lx,by+90); }
  if(D.nomor.trim()){ c.fillStyle=T.m; pasSatu(c,"No. "+D.nomor.trim(),"600",FN,48,32,1000); c.fillText("No. "+D.nomor.trim(),lx,by+(l2?180:100)); }
  /* segel */
  var sy=by+10; c.fillStyle="#C9A44C"; bintang8(c,cx,sy,165); c.fill();
  c.fillStyle=T.u; c.beginPath(); c.arc(cx,sy,114,0,Math.PI*2); c.fill();
  c.strokeStyle="#C9A44C"; c.lineWidth=8; c.beginPath(); c.arc(cx,sy,92,0,Math.PI*2); c.stroke();
  c.fillStyle="#F3E6C2"; bintang8(c,cx,sy,50); c.fill();
  /* tanda tangan */
  var tx=W-880; c.fillStyle=T.m; pasSatu(c,D.peran.trim()||"Pembimbing","700",FN,62,40,1000); c.fillText(D.peran.trim()||"Pembimbing",tx,by-110);
  c.strokeStyle=T.u; c.lineWidth=5; c.beginPath(); c.moveTo(tx-380,by+60); c.lineTo(tx+380,by+60); c.stroke();
  if(D.penerbit.trim()){ c.fillStyle=T.u; pasSatu(c,D.penerbit.trim(),"800",FT,80,48,900); c.fillText(D.penerbit.trim(),tx,by+150); }
  /* kredit */
  if(kreditFormal()){ c.fillStyle=T.m; c.globalAlpha=0.75; setF(c,"700",40,FN); c.fillText("dibuat di hurufa.com",cx,H-262); c.globalAlpha=1; }
}


/* ---------- ilustrasi bersama (tanpa makhluk bernyawa) ---------- */
var TAU=Math.PI*2, CW=1080, CH=1920, PERIODE=8000;
function acak(seed){ return function(){ seed=(seed*9301+49297)%233280; return seed/233280; }; }
function lingkar(c,x,y,r){ c.moveTo(x+r,y); c.arc(x,y,r,0,TAU); }
function awan(c,x,y,s,col){ c.fillStyle=col; c.beginPath(); lingkar(c,x,y,42*s); lingkar(c,x+48*s,y-24*s,54*s); lingkar(c,x+104*s,y,44*s); lingkar(c,x+52*s,y+14*s,46*s); c.fill(); }
function kilau(c,x,y,r){ c.beginPath(); c.moveTo(x,y-r); c.quadraticCurveTo(x,y,x+r,y); c.quadraticCurveTo(x,y,x,y+r); c.quadraticCurveTo(x,y,x-r,y); c.quadraticCurveTo(x,y,x,y-r); c.fill(); }
var CACHE={};
function sabit(c,x,y,r,col){
  var k=r+col;
  if(!CACHE[k]){ var o=document.createElement("canvas"); o.width=o.height=Math.ceil(r*2+4); var g=o.getContext("2d");
    g.fillStyle=col; g.beginPath(); g.arc(r+2,r+2,r,0,TAU); g.fill(); g.globalCompositeOperation="destination-out";
    g.beginPath(); g.arc(r+2+r*0.42,r+2-r*0.22,r*0.86,0,TAU); g.fill(); CACHE[k]=o; }
  c.drawImage(CACHE[k],x-r-2,y-r-2);
}
function masjidSil(c,cx,base,s,col,win,winA){
  c.fillStyle=col;
  c.fillRect(cx-220*s,base-200*s,440*s,200*s);
  c.beginPath(); c.moveTo(cx-175*s,base-195*s); c.bezierCurveTo(cx-200*s,base-380*s,cx-40*s,base-410*s,cx,base-470*s);
  c.bezierCurveTo(cx+40*s,base-410*s,cx+200*s,base-380*s,cx+175*s,base-195*s); c.closePath(); c.fill();
  c.fillRect(cx-5*s,base-525*s,10*s,62*s); c.beginPath(); c.arc(cx,base-528*s,13*s,0,TAU); c.fill();
  [-1,1].forEach(function(d){
    var x=cx+d*305*s; c.fillRect(x-85*s,base-140*s,170*s,140*s);
    c.beginPath(); c.moveTo(x-70*s,base-136*s); c.quadraticCurveTo(x,base-260*s,x+70*s,base-136*s); c.closePath(); c.fill();
    var m=cx+d*455*s; c.fillRect(m-26*s,base-560*s,52*s,560*s); c.fillRect(m-40*s,base-430*s,80*s,22*s); c.fillRect(m-36*s,base-575*s,72*s,20*s);
    c.beginPath(); c.moveTo(m-34*s,base-570*s); c.lineTo(m,base-670*s); c.lineTo(m+34*s,base-570*s); c.closePath(); c.fill();
  });
  if(win){ c.save(); c.globalAlpha=winA==null?1:winA; c.fillStyle=win;
    [-130,-45,45,130].forEach(function(dx){ var x=cx+dx*s, y=base-60*s; c.beginPath(); c.moveTo(x-20*s,y); c.lineTo(x-20*s,y-70*s); c.quadraticCurveTo(x,y-110*s,x+20*s,y-70*s); c.lineTo(x+20*s,y); c.closePath(); c.fill(); });
    c.beginPath(); c.moveTo(cx-34*s,base); c.lineTo(cx-34*s,base-80*s); c.quadraticCurveTo(cx,base-140*s,cx+34*s,base-80*s); c.lineTo(cx+34*s,base); c.closePath(); c.fill();
    c.restore(); }
}
function rehal(c,cx,cy,s){
  c.save(); c.translate(cx,cy); c.scale(s,s); c.lineCap="round";
  c.strokeStyle="#7A4E2F"; c.lineWidth=32; c.beginPath(); c.moveTo(-175,175); c.lineTo(135,-15); c.moveTo(175,175); c.lineTo(-135,-15); c.stroke();
  c.strokeStyle="#A8754C"; c.lineWidth=12; c.beginPath(); c.moveTo(-170,168); c.lineTo(130,-20); c.moveTo(170,168); c.lineTo(-130,-20); c.stroke();
  function hal(d){
    c.fillStyle="#2F6B4F"; c.beginPath(); c.moveTo(0,32); c.lineTo(d*205,-8); c.lineTo(d*196,-192); c.lineTo(0,-152); c.closePath(); c.fill();
    c.fillStyle="#FFFDF6"; c.beginPath(); c.moveTo(0,20); c.lineTo(d*186,-16); c.lineTo(d*178,-174); c.lineTo(0,-140); c.closePath(); c.fill();
    c.strokeStyle="#C9A44C"; c.lineWidth=4; c.stroke();
    c.strokeStyle="#D9CBB0"; c.lineWidth=5;
    for(var k=1;k<=6;k++){ var f=k/7, y1=-174+(-16+174)*f, y2=-140+(20+140)*f; c.beginPath(); c.moveTo(d*160,y1+4); c.lineTo(d*18,y2-2); c.stroke(); }
  }
  hal(-1); hal(1);
  c.strokeStyle="#C9A44C"; c.lineWidth=5; c.beginPath(); c.moveTo(0,-140); c.lineTo(0,20); c.stroke();
  c.restore();
}
function lentera(c,x,top,len,s,glow){
  c.strokeStyle="#C9A44C"; c.lineWidth=4*s; c.beginPath(); c.moveTo(x,top); c.lineTo(x,top+len); c.stroke();
  c.save(); c.translate(x,top+len); c.scale(s,s);
  var g=c.createRadialGradient(0,110,10,0,110,170); g.addColorStop(0,"rgba(255,214,120,"+glow+")"); g.addColorStop(1,"rgba(255,214,120,0)");
  c.fillStyle=g; c.fillRect(-180,-60,360,340);
  c.fillStyle="#C9A44C"; c.beginPath(); c.arc(0,-8,10,0,TAU); c.fill();
  c.beginPath(); c.moveTo(-36,0); c.lineTo(36,0); c.lineTo(58,40); c.lineTo(-58,40); c.closePath(); c.fill();
  c.fillStyle="#FFD98A"; c.beginPath(); c.moveTo(-60,40); c.lineTo(60,40); c.lineTo(72,120); c.lineTo(42,190); c.lineTo(-42,190); c.lineTo(-72,120); c.closePath(); c.fill();
  c.strokeStyle="#C9A44C"; c.lineWidth=7; c.stroke();
  c.lineWidth=5; c.beginPath(); c.moveTo(-22,40); c.lineTo(-16,190); c.moveTo(22,40); c.lineTo(16,190); c.moveTo(-72,120); c.lineTo(72,120); c.stroke();
  c.fillStyle="#C9A44C"; c.beginPath(); c.moveTo(-42,190); c.lineTo(42,190); c.lineTo(20,222); c.lineTo(-20,222); c.closePath(); c.fill();
  c.fillRect(-3,222,6,30);
  c.restore();
}

/* ---------- template formal tambahan ---------- */
TEMA.masjid={u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
  hias:function(c){
    c.fillStyle="#FFFBF3"; c.fillRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,240); g.addColorStop(0,"#3B1F6E"); g.addColorStop(0.55,"#A45C9C"); g.addColorStop(1,"#F5B184"); c.fillStyle=g; c.fillRect(0,0,W,240);
    var r=acak(3); c.fillStyle="#FFF3D6"; for(var i=0;i<26;i++){ var x=r()*W, y=r()*120+15; if(Math.abs(x-W/2)<420) continue; kilau(c,x,y,6+r()*10); }
    sabit(c,W*0.12,90,48,"#FFE9B0");
    masjidSil(c,W/2,240,0.33,"#2B1A4A","#FFD98A",0.9); masjidSil(c,W*0.24,240,0.2,"#3A2560"); masjidSil(c,W*0.76,240,0.2,"#3A2560");
    var g2=c.createLinearGradient(0,H-190,0,H); g2.addColorStop(0,"#F5B184"); g2.addColorStop(1,"#4B2A7B"); c.fillStyle=g2; c.fillRect(0,H-190,W,190);
    c.fillStyle="#2B1A4A"; c.beginPath(); c.moveTo(0,H); c.lineTo(0,H-70); c.quadraticCurveTo(W*0.25,H-150,W*0.5,H-80); c.quadraticCurveTo(W*0.75,H-10,W,H-110); c.lineTo(W,H); c.closePath(); c.fill();
    c.strokeStyle="#C9A44C"; c.lineWidth=8; c.beginPath(); c.moveTo(0,262); c.lineTo(W,262); c.moveTo(0,H-212); c.lineTo(W,H-212); c.stroke();
    c.lineWidth=5; c.strokeRect(130,262,W-260,H-474);
  }};
TEMA.rehal={u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
  hias:function(c){
    var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,"#FFFDF7"); g.addColorStop(1,"#F7F1E4"); c.fillStyle=g; c.fillRect(0,0,W,H);
    c.strokeStyle="#2F6B4F"; c.lineWidth=30; c.strokeRect(90,90,W-180,H-180);
    c.strokeStyle="#C9A44C"; c.lineWidth=6; c.strokeRect(150,150,W-300,H-300);
    [[360,385],[W-360,385]].forEach(function(p){
      var gr=c.createRadialGradient(p[0],p[1]-40,10,p[0],p[1]-40,260); gr.addColorStop(0,"rgba(255,226,154,.65)"); gr.addColorStop(1,"rgba(255,226,154,0)"); c.fillStyle=gr; c.fillRect(p[0]-280,p[1]-320,560,560);
      rehal(c,p[0],p[1],0.65); });
    [[260,H-260],[W-260,H-260]].forEach(function(p){ c.fillStyle="#2F6B4F"; bintang8(c,p[0],p[1],70); c.fill(); c.fillStyle="#C9A44C"; bintang8(c,p[0],p[1],40); c.fill(); });
    ranting(c,170,H-420,-0.6,260,2,"#2F6B4F","#8FB39B",0.6); ranting(c,W-170,H-420,Math.PI+0.6,260,2,"#2F6B4F","#8FB39B",0.6);
  }};
TEMA.lentera={u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
  hias:function(c){
    var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,"#1E1240"); g.addColorStop(1,"#3B2470"); c.fillStyle=g; c.fillRect(0,0,W,H);
    var r=acak(11); c.fillStyle="#FFF3D6";
    for(var i=0;i<120;i++){ var x=r()*W, y=r()*H; if(x>175&&x<W-175&&y>175&&y<H-175) continue; c.globalAlpha=0.4+r()*0.6; kilau(c,x,y,5+r()*12); }
    c.globalAlpha=1;
    c.fillStyle="#FFFBF3"; rr(c,190,190,W-380,H-380,40); c.fill();
    c.strokeStyle="#C9A44C"; c.lineWidth=6; rr(c,215,215,W-430,H-430,30); c.stroke();
    sabit(c,W/2,98,60,"#FFE29A");
    lentera(c,420,190,120,1.05,0.55); lentera(c,W-420,190,120,1.05,0.55);
  }};

/* ---------- teks kartu casual ---------- */
function namaPgl(){ if(D.mode==="c"){ if(D.sapaC==="tanpa") return "ananda"; if(D.sapaC==="panggilan") return D.panggilan.trim()||"ananda"; return D.nama.trim().split(" ")[0]||D.panggilan.trim()||"ananda"; } return D.panggilan.trim()||D.nama.trim().split(" ")[0]||"Ananda"; }
function namaKartu(){
  var n=D.nama.trim(), p=D.panggilan.trim(), a=D.ayah.trim(), bb=D.jk==="P"?"binti":"bin";
  if(D.sapaC==="lengkap") return {u:n?"Ananda "+n:"Ananda"};
  if(D.sapaC==="ayah") return n?{u:n,s:a?bb+" "+a:""}:{u:"Ananda"};
  if(D.sapaC==="panggilan") return {u:p?"Ananda "+p:"Ananda"};
  if(D.sapaC==="inisial"){ var ini=(n||p).split(/\s+/).filter(Boolean).map(function(x){ return x.charAt(0).toUpperCase()+"."; }).join(""); return {u:ini?"Ananda "+ini:"Ananda"}; }
  return {u:"Ananda"};
}
function sapa(){
  if(D.mode==="c"){ var k=namaKartu(); return k.u+(k.s?" "+k.s:""); }
  var n=namaPgl(); return (D.ananda==="1" && n!=="Ananda")?"Ananda "+n:n; }
function labelKeg(){ if(D.keg==="hasil") return D.ujHasil==="belum"?"TETAP SEMANGAT":"HASIL UJIAN"; return LABEL_KEG[D.keg]||"MUROJAAH"; }
function jenisDoa(){ if(D.keg==="ujian") return "ujian"; if(D.keg==="hasil" && D.ujHasil==="belum") return "semangat"; return "barakah"; }
function subPill(){ if(D.keg==="hasil" && D.ujHasil==="lulus" && D.predikat) return "Predikat "+D.predikat; if(D.keg==="ujian"||D.keg==="hasil") return D.ujJenis; return null; }
function rapi(t){ return t.replace(/\s+/g," ").replace(/\s+([.,])/g,"$1").trim(); }
function lamaJuang(){ if(D.tMulai&&D.tHafal){ var d=selisih(D.tMulai,D.tHafal); if(d>=0) return lama(d); } return "beberapa hari"; }
function varianKal(){
  var P=(D.pembuka||"Alhamdulillah")+",", d=lamaJuang(), jl=(JENIS_UJIAN.filter(function(j){ return j[0]===D.ujJenis; })[0]||JENIS_UJIAN[0])[1];
  var G = D.jenis==="juz" ? (D.juz.length>1?D.juz.length+" juz":"satu juz") : (D.surah.length>1?"beberapa surat baru":"surat baru");
  var K = D.juz.length>1 ? D.juz.length+" juz" : "satu juz";
  function v(pre,isi){ return {pre:pre,isi:rapi(isi)}; }
  function lima(sederhana,inti){ return [v(P,sederhana), v(P,"dengan taufik Allah "+inti+"."), v(P,"dengan kemudahan dari Allah "+inti+"."), v(P,"setelah berjuang "+d+", "+inti+"."), v(P,"atas karunia Allah "+inti+".")]; }
  var w={pagi:"pagi",sore:"sore",petang:"petang",malam:"malam"}[D.keg];
  if(w) return lima("sudah murojaah "+w+" ini.","sudah murojaah "+w+" ini");
  if(D.keg==="setoran") return lima("setoran hafalan hari ini.","setoran hafalan hari ini");
  if(D.keg==="hafal") return lima("telah menghafal "+G+".","selesai menghafal "+G);
  if(D.keg==="khatam") return lima("telah menuntaskan hafalan "+K+".","menuntaskan hafalan "+K);
  if(D.keg==="progres"){ var p=progres().p;
    if(D.tgtStatus==="belum") return [v("Bismillah,","mulai menghafal target baru."), v("Bismillah,","memulai perjalanan menghafal.")];
    if(D.tgtStatus==="hafal") return lima("telah menuntaskan target hafalan.","menuntaskan target hafalan");
    if(D.tgtStatus==="mutqin") return lima("hafalannya kini mutqin.","hafalannya kini mutqin");
    return lima("sudah "+p+"% menuju target hafalan.","sudah "+p+"% menuju target hafalan"); }
  if(D.keg==="ujian") return [v("Bismillah,","hari ini "+jl+"."), v("Bismillah,","hari ini menghadapi "+jl+"."), v("Bismillah,","hari ini maju "+jl+" dengan memohon pertolongan Allah.")];
  if(D.keg==="hasil"){ var pd=D.predikat?" dengan predikat "+D.predikat:"";
    if(D.ujHasil==="belum") return [v("Qadarullah,","belum lulus "+jl+"."), v("Qadarullah,","belum lulus "+jl+" hari ini."), v("Qadarullah,","perlu mengulang "+jl+".")];
    return lima("lulus "+jl+pd+".","lulus "+jl+pd); }
  return [v(P,"sudah murojaah hari ini.")];
}
function daftarDoa(){
  if(D.keg==="ujian") return ["Mohon doanya.","Semoga Allah mudahkan dan lancarkan.","Semoga Allah tenangkan hatinya dan kuatkan hafalannya.",""];
  if(D.keg==="hasil" && D.ujHasil==="belum") return ["Tetap semangat, semoga Allah mudahkan di ujian berikutnya.","Semoga Allah catat usahanya sebagai kebaikan.","Insya Allah mencoba lagi.",""];
  if(D.keg==="progres" && D.tgtStatus==="belum") return ["Semoga Allah mudahkan.","Semoga Allah istiqamahkan.",""];
  return ["Semoga Allah istiqamahkan.","Semoga Allah jaga hafalannya.","Semoga Allah berkahi.","Semoga Allah terima usahanya.","Semoga Al-Qur'an menjadi hujjah baginya, bukan atasnya.","Semoga Allah jadikan ia termasuk ahlul Qur'an.",""];
}
function kalimatParts(){ var vs=varianKal(), i=Math.min(+D.varIdx||0,vs.length-1), dv=vs[i], ds=daftarDoa(), di=Math.min(+D.doaIdx||0,ds.length-1); return {pre:dv.pre, isi:D.kalEdit?D.kalimat:dv.isi, doa:ds[di]}; }
function kalimatAuto(){ var k=kalimatParts(); return rapi(k.pre+" "+sapa()+" "+k.isi+" "+(k.doa||"")); }
function teksC(){
  if(D.jenis==="juz"){ var j=D.juz; if(!j.length) return {t:"",sub:""};
    var p=[]; runs(j).reverse().forEach(function(r){ if(r[1]-r[0]>=2) p.push("Juz "+r[1]+" s.d. "+r[0]); else for(var i=r[1];i>=r[0];i--) p.push("Juz "+i); });
    return {t:p.join(", "),sub:j.length>1?j.length+" juz":""}; }
  var s=D.surah; if(!s.length) return {t:"",sub:""};
  if(s.length===1) return {t:"Surah "+SURAH[s[0]-1].n,sub:SURAH[s[0]-1].a+" ayat"};
  var q=[]; runs(s).reverse().forEach(function(r){ if(r[1]-r[0]>=2) q.push(SURAH[r[1]-1].n+" s.d. "+SURAH[r[0]-1].n); else for(var i=r[1];i>=r[0];i--) q.push(SURAH[i-1].n); });
  return {t:q.join(", "),sub:s.length+" surah"};
}
function tglC(){
  var p=D.tgl.split("-"); if(p.length<3) return ""; var d=new Date(+p[0],+p[1]-1,+p[2]);
  var t=HARI[d.getDay()]+", "+tglM(); var h=adaHijri?tglH():""; if(D.kalC==="m"||!h) return t; if(D.kalC==="h") return h; return t+"  \u00B7  "+h;
}

/* ---------- adegan kartu casual (bergerak, berulang tiap 2 detik) ---------- */
var BINTANG=(function(){ var r=acak(21), a=[]; for(var i=0;i<70;i++) a.push({x:r()*CW,y:r()*780,r:2+r()*4,k:1+(i%2),f:r()}); return a; })();
var KELOPAK=(function(){ var r=acak(5), a=[]; for(var i=0;i<12;i++) a.push({x:r()*CW,y:r()*960,f:r(),c:["#F2A7C3","#D9C6F2","#F5C451","#B79AE0"][i%4]}); return a; })();
var ADEGAN=[
  {nama:"Pagi Cerah",foot:"#E6F2EA",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#C9B3F2"); g.addColorStop(0.36,"#FFD8C2"); g.addColorStop(0.55,"#FFF3E6"); g.addColorStop(1,"#EFE6FD"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.save(); c.translate(540,600); c.rotate(t*TAU/12); c.fillStyle="rgba(255,224,138,.38)";
    for(var i=0;i<12;i++){ c.rotate(TAU/12); c.beginPath(); c.moveTo(-26,-170); c.lineTo(0,-420); c.lineTo(26,-170); c.closePath(); c.fill(); } c.restore();
    var s=c.createRadialGradient(540,600,20,540,600,150); s.addColorStop(0,"#FFF0B0"); s.addColorStop(1,"#FFC24D"); c.fillStyle=s; c.beginPath(); c.arc(540,600,148,0,TAU); c.fill();
    var off=t*600; [[160,1],[330,0.75],[90,0.6]].forEach(function(b,i){ for(var k=-1;k<3;k++) awan(c,((i*230+off)%600)+k*600-120,b[0]+20,b[1]*1.2,"rgba(255,255,255,.92)"); });
    c.fillStyle="#8FC8A6"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,700); c.quadraticCurveTo(300,600,560,690); c.quadraticCurveTo(820,780,1080,680); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#2F6B4F"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,800); c.quadraticCurveTo(380,720,700,800); c.quadraticCurveTo(900,850,1080,780); c.lineTo(1080,CH); c.fill();
  }},
  {nama:"Taman Bunga",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#F3E9FF"); g.addColorStop(0.45,"#FFE6F0"); g.addColorStop(1,"#EFE6FD"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="rgba(255,214,120,.55)"; c.beginPath(); c.arc(860,230,110,0,TAU); c.fill();
    awan(c,120,200,1,"rgba(255,255,255,.85)"); awan(c,560,130,0.8,"rgba(255,255,255,.8)");
    c.fillStyle="#BFE3C9"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,800); c.quadraticCurveTo(540,700,1080,800); c.lineTo(1080,CH); c.fill();
    var bunga2=[[90,330,"#B79AE0"],[230,420,"#F2A7C3"],[380,300,"#F5C451"],[540,450,"#8A66C4"],[700,320,"#F2A7C3"],[850,410,"#B79AE0"],[990,300,"#F5C451"]];
    bunga2.forEach(function(f,i){ var sw=Math.sin(TAU*(t+i*0.13))*22, base=880, tx=f[0]+sw, ty=base-f[1];
      c.strokeStyle="#2F6B4F"; c.lineWidth=10; c.lineCap="round"; c.beginPath(); c.moveTo(f[0],base); c.quadraticCurveTo(f[0]-sw*0.3,base-f[1]*0.5,tx,ty); c.stroke();
      daun(c,f[0]+sw*0.2,base-f[1]*0.42,70,-0.7+(i%2?0:-2.4),"#4E9A6E","rgba(255,255,255,.5)");
      bunga(c,tx,ty,46,f[2]); });
    KELOPAK.forEach(function(p){ for(var k=0;k<2;k++){ var y=((p.y+t*480)%960)+k*960, x=p.x+Math.sin(TAU*(t+p.f))*24;
      c.save(); c.translate(x,y); c.rotate(TAU*(t+p.f)); c.fillStyle=p.c; c.beginPath(); c.ellipse(0,0,16,9,0,0,TAU); c.fill(); c.restore(); } });
  }},
  {nama:"Langit Malam",foot:"#F3E6C2",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#120A2E"); g.addColorStop(0.42,"#2A1858"); g.addColorStop(0.7,"#4B2A7B"); g.addColorStop(1,"#6B46A8"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.forEach(function(s){ c.globalAlpha=0.3+0.7*(0.5+0.5*Math.sin(TAU*(t*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y,s.r,0,TAU); c.fill(); });
    c.globalAlpha=1; c.fillStyle="#FFE9B0";
    [[150,180,30],[930,520,26],[380,90,22],[620,640,20]].forEach(function(p,i){ c.globalAlpha=0.4+0.6*(0.5+0.5*Math.sin(TAU*(t+i*0.25))); kilau(c,p[0],p[1],p[2]); });
    c.globalAlpha=1;
    var gl=c.createRadialGradient(760,330,40,760,330,300); gl.addColorStop(0,"rgba(255,226,154,.35)"); gl.addColorStop(1,"rgba(255,226,154,0)"); c.fillStyle=gl; c.fillRect(400,0,680,700);
    sabit(c,760,330,130,"#FFE29A");
    c.fillStyle="#1E1240"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,820); c.quadraticCurveTo(360,740,700,830); c.quadraticCurveTo(900,880,1080,800); c.lineTo(1080,CH); c.fill();
    masjidSil(c,290,860,0.42,"#1E1240","#FFD98A",0.75+0.25*Math.sin(TAU*t));
  }},
  {nama:"Rehal & Mushaf",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFF4DF"); g.addColorStop(0.5,"#F6EEFF"); g.addColorStop(1,"#EBDDFB"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.save(); c.translate(540,520); c.rotate(t*TAU/16); c.fillStyle="rgba(255,214,120,.22)";
    for(var i=0;i<16;i++){ c.rotate(TAU/16); c.beginPath(); c.moveTo(-30,-60); c.lineTo(0,-700); c.lineTo(30,-60); c.closePath(); c.fill(); } c.restore();
    var gl=c.createRadialGradient(540,500,20,540,500,340); gl.addColorStop(0,"rgba(255,236,180,.95)"); gl.addColorStop(1,"rgba(255,236,180,0)"); c.fillStyle=gl; c.fillRect(140,100,800,800);
    rehal(c,540,560,1.45);
    c.fillStyle="#C9A44C"; [[200,260],[880,240],[160,700],[920,690],[540,150]].forEach(function(p,i){ c.globalAlpha=0.35+0.65*(0.5+0.5*Math.sin(TAU*(t+i*0.2))); kilau(c,p[0],p[1],26); });
    c.globalAlpha=1; [[90,90],[990,90]].forEach(function(p){ c.fillStyle="#C9A44C"; bintang8(c,p[0],p[1],46); c.fill(); c.fillStyle="#6B46A8"; bintang8(c,p[0],p[1],24); c.fill(); });
  }},
  {nama:"Awan Pastel",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#D6E6FF"); g.addColorStop(0.4,"#EBDDFB"); g.addColorStop(1,"#FFE6F0"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    ["#F2A7C3","#F5C451","#8FC8A6","#9FC3F0","#B79AE0"].forEach(function(w,i){ c.strokeStyle=w; c.globalAlpha=0.55; c.lineWidth=34; c.beginPath(); c.arc(540,860,470-i*34,Math.PI,TAU); c.stroke(); });
    c.globalAlpha=1;
    var o1=t*540, o2=-t*540;
    for(var k=-1;k<3;k++){ awan(c,((o1)%540)+k*540-60,210,1.5,"rgba(255,255,255,.95)"); awan(c,((o2%540)+540)%540+k*540-200,470,1.25,"rgba(255,255,255,.9)"); awan(c,((o1*0.5)%270)+k*540+80,700,1.7,"rgba(255,255,255,.97)"); }
    c.fillStyle="#F5C451"; [[140,120],[930,330],[300,560],[820,620]].forEach(function(p,i){ c.globalAlpha=0.4+0.6*(0.5+0.5*Math.sin(TAU*(t+i*0.25))); kilau(c,p[0],p[1],24); });
    c.globalAlpha=1;
  }},
  {nama:"Masjid Senja",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#3B1F6E"); g.addColorStop(0.2,"#8E4FA0"); g.addColorStop(0.36,"#F08A7E"); g.addColorStop(0.46,"#FFC98A"); g.addColorStop(0.6,"#F6EEFF"); g.addColorStop(1,"#EFE6FD"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.slice(0,24).forEach(function(s){ c.globalAlpha=0.25+0.75*(0.5+0.5*Math.sin(TAU*(t*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y*0.4,s.r,0,TAU); c.fill(); });
    c.globalAlpha=1; sabit(c,210,220,72,"#FFE9B0");
    masjidSil(c,540,880,1,"#2B1A4A","#FFD98A",0.75+0.25*Math.sin(TAU*t));
    c.fillStyle="#2B1A4A"; c.fillRect(0,875,CW,60);
  }}
];
var SARAN={pagi:0,sore:5,petang:5,malam:2,setoran:3,hafal:1,khatam:4};

var GAYA_DASAR={
  putih:{panel:"rgba(255,255,255,.96)",garis:"#E3D6F5",rad:56,bayangPanel:1,teks:"#4B2A7B",sub:"#6E6680",chipBg:"#6B46A8",chipTeks:"#FFFFFF",pillBg:"#E6F2EA",pillTeks:"#2F6B4F",pillSub:"#5E8B72",emas:"#C9A44C",durasi:"#B8902E",tgl:"#8A7FA0",kilau:1,nama:"#B07A1E"},
  pita:{panel:"#FFF8EC",garis:"#E7C76A",rad:22,bayangPanel:1,pita:1,teks:"#4B2A7B",sub:"#6E6680",chipBg:"#C9A44C",chipTeks:"#FFFFFF",pillBg:"#F3EAD3",pillTeks:"#6B4A12",pillSub:"#8A6A3A",emas:"#B8902E",durasi:"#B8902E",tgl:"#8A7FA0",kilau:0,nama:"#B07A1E"},
  kaca:{panel:"rgba(255,255,255,.17)",garis:"rgba(255,255,255,.55)",rad:56,teks:"#FFFFFF",sub:"rgba(255,255,255,.88)",chipBg:"rgba(255,255,255,.28)",chipTeks:"#FFFFFF",pillBg:"rgba(255,255,255,.2)",pillTeks:"#FFFFFF",pillSub:"rgba(255,255,255,.85)",emas:"#FFE29A",durasi:"#FFE29A",tgl:"rgba(255,255,255,.8)",bayang:"rgba(20,10,50,.45)",kilau:0,nama:"#FFE29A"},
  gelap:{panel:"rgba(30,18,64,.84)",garis:"rgba(231,199,106,.55)",rad:40,bayangPanel:1,teks:"#FFF6E6",sub:"#D9CCF0",chipBg:"#C9A44C",chipTeks:"#2B1A4A",pillBg:"rgba(255,255,255,.12)",pillTeks:"#FFE29A",pillSub:"#D9CCF0",emas:"#E7C76A",durasi:"#E7C76A",tgl:"#BFB2D8",kilau:1,nama:"#F3D38A"},
  polos:{panel:null,teks:"#4B2A7B",sub:"#5E4C80",chipBg:"#6B46A8",chipTeks:"#FFFFFF",pillBg:"rgba(255,255,255,.55)",pillTeks:"#2F6B4F",pillSub:"#3E6E52",emas:"#B8902E",durasi:"#B8902E",tgl:"#5E4C80",kilau:0,nama:"#9A6A12"}
};
function gayaKartu(A){ var g=A.gaya||{}, d=GAYA_DASAR[g.panel||"putih"], o={pos:g.pos||"bawah"}; for(var k in d) o[k]=d[k]; for(var k2 in g) if(k2!=="panel") o[k2]=g[k2];
  if(g.panel==="polos" && g.teks==="#FFFFFF"){ o.pillBg="rgba(255,255,255,.22)"; o.pillTeks="#FFFFFF"; o.pillSub="rgba(255,255,255,.85)"; o.emas="#FFE29A"; o.durasi="#FFE29A"; o.tgl="rgba(255,255,255,.85)"; o.chipBg="rgba(255,255,255,.3)"; o.nama="#FFE29A"; }
  return o; }
function klem(x){ return x<0?0:x>1?1:x; }
function rentang(tt,a,b){ return klem((tt-a)/(b-a)); }
function eo(x){ return 1-Math.pow(1-x,3); }
function eob(x){ var c1=1.7, c3=c1+1; return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2); }
function gambarC(c,tt,skala){
  var A=ADEGAN[D.tplC]||ADEGAN[0], t=tt, tx=Math.min(tt*2.2,1);
  c.setTransform(skala,0,0,skala,0,0); c.clearRect(0,0,CW,CH); c.textAlign="center"; c.textBaseline="alphabetic"; c.globalAlpha=1;
  A.gbr(c,t);
  var S=gayaKartu(A);
  var X=90, PW=CW-180, IW=PW-130, cx=CW/2, gaya=D.animOn==="0"?"diam":(D.animTeks||"kata");
  var fo = gaya==="diam"?1:(tt>0.95?1-(tt-0.95)/0.05:1);
  function tampak(a,b){ return gaya==="diam"?1:eo(rentang(tx,a,b))*fo; }
  var T=teksC(), lab=labelKeg(), prg=D.keg==="progres"?progres():null;
  var kp=kalimatParts(), nmK=namaKartu(), BL=[], doaT=kp.doa;
  function tambah(teks,w,f,mx,mn,maxL,col,gap){ teks=(teks||"").trim(); if(!teks) return; var r=pasWrap(c,teks,w,f,mx,mn,IW,maxL); BL.push({b:r.b,s:r.s,w:w,f:f,col:col,gap:gap}); }
  tambah(kp.pre,"800",FT,56,36,2,S.teks,30);
  tambah(nmK.u,"800",FT,104,48,1,S.nama,nmK.s?6:30);
  if(nmK.s) tambah(nmK.s,"700",FN,44,28,1,S.sub,30);
  tambah(kp.isi,"800",FT,60,36,5,S.teks,0);
  var tinggiKal=0; BL.forEach(function(B){ tinggiKal+=B.b.length*B.s*1.22+B.gap; });
  var ps=subPill(); if(ps!==null) T.sub=ps;
  var h=null, hlh=0; if(T.t && !prg){ h=pasWrap(c,T.t,"800",FT,60,36,IW-60,3); hlh=h.s*1.2; }
  var tl=timeline(), du=teksDurasi(), tlTeks=tl.map(function(p){ return p.pendek+" "+tglPendek(p.t); }).join("  \u00b7  ");
  var dj=jenisDoa(), doa=D.doa==="1", tg=D.tglTampil==="1"?tglC():"";
  var dtw=doaT?pasWrap(c,doaT,"italic 600",FN,36,26,IW,3):null;
  var tinggi=70+70+50+tinggiKal+(dtw?40+dtw.b.length*dtw.s*1.3:0);
  var pillH=0; if(prg) pillH=255; else if(h) pillH=50+h.b.length*hlh+(T.sub?50:0);
  if(pillH) tinggi+=50+pillH;
  if(tl.length) tinggi+=50+(du.length?52:0)+20;
  if(doa && dj!=="semangat") tinggi+=(dj==="ujian"?60+90+60+45:60+90+60);
  if(tg) tinggi+=70;
  tinggi+=60;
  var pos=S.pos, atas = pos==="atas"?150 : pos==="tengah"?Math.max(120,(CH-tinggi)/2) : Math.max(120,CH-160-tinggi); if(atas+tinggi>CH-130) tinggi=CH-130-atas;
  /* panel masuk dari bawah */
  var pm = gaya==="diam"?1:eo(rentang(tx,0,0.1));
  c.save(); c.translate(0,(1-pm)*80); c.globalAlpha=pm;
  if(S.panel){ c.save(); if(S.bayangPanel){ c.shadowColor="rgba(43,26,74,.22)"; c.shadowBlur=40; c.shadowOffsetY=14; } c.fillStyle=S.panel; rr(c,X,atas,PW,tinggi,S.rad); c.fill(); c.restore();
  c.strokeStyle=S.garis; c.lineWidth=4; rr(c,X+16,atas+16,PW-32,tinggi-32,Math.max(8,S.rad-12)); c.stroke(); }
  if(S.pita){ c.fillStyle=S.chipBg; [-1,1].forEach(function(d){ c.beginPath(); c.moveTo(cx+d*(PW/2-10),atas+60); c.lineTo(cx+d*(PW/2+30),atas+60); c.lineTo(cx+d*(PW/2+10),atas+92); c.lineTo(cx+d*(PW/2+30),atas+124); c.lineTo(cx+d*(PW/2-10),atas+124); c.closePath(); c.fill(); }); }
  /* kilau emas mengelilingi panel */
  var kel=2*(PW-32+tinggi-32); if(S.kilau){ c.save(); c.setLineDash([160,kel]); c.lineDashOffset=-tt*kel; c.lineCap="round"; c.globalAlpha=0.55;
  c.strokeStyle="#E7C76A"; c.lineWidth=6; c.shadowColor="rgba(231,199,106,.7)"; c.shadowBlur=10; rr(c,X+16,atas+16,PW-32,tinggi-32,44); c.stroke();
  c.lineDashOffset=-tt*kel-kel/2; c.stroke(); c.restore(); }
  c.restore();
  c.save(); if(S.bayang){ c.shadowColor=S.bayang; c.shadowBlur=18; }
  var y=atas+70;
  /* label kegiatan */
  var a1=tampak(0.04,0.12); c.save(); c.globalAlpha=a1;
  setF(c,"800",34,FN); var lw=S.pita?PW+20:c.measureText(lab).width+70; var sc=gaya==="diam"?1:0.92+0.08*eo(rentang(tx,0.04,0.14));
  c.translate(cx,y+31); c.scale(sc,sc); c.fillStyle=S.chipBg; rr(c,-lw/2,-31,lw,62,S.pita?6:31); c.fill(); c.fillStyle=S.chipTeks; c.fillText(lab,0,12); c.restore();
  y+=70+50;
  /* kalimat: pembuka, nama (fokus), isi */
  var kata=[], nHuruf=0, yy0=y;
  BL.forEach(function(B){ setF(c,B.w,B.s,B.f); var lh=B.s*1.22, sp=c.measureText(" ").width;
    B.b.forEach(function(baris){ var w=c.measureText(baris).width, x=cx-w/2; yy0+=lh;
      baris.split(" ").forEach(function(wd){ var ww=c.measureText(wd).width; kata.push({t:wd,x:x,y:yy0-lh*0.22,w:ww,s:B.s,wt:B.w,f:B.f,col:B.col,h0:nHuruf}); nHuruf+=wd.length; x+=ww+sp; }); });
    yy0+=B.gap; });
  c.textAlign="left";
  var N=kata.length, mulai=0.1, lebar=0.3;
  var ketikN = Math.floor(rentang(tx,mulai,mulai+lebar)*nHuruf);
  kata.forEach(function(o,i){
    setF(c,o.wt,o.s,o.f); var warna=o.col;
    if(gaya==="diam"){ c.fillStyle=warna; c.fillText(o.t,o.x,o.y); return; }
    if(gaya==="kata"){ var a0=mulai+i*(lebar/N), p=rentang(tx,a0,a0+0.12), e=eo(p);
      if(p<=0) return; c.save(); c.globalAlpha=e*fo; c.translate(o.x+o.w/2,o.y-o.s*0.35+(1-e)*16); var s2=0.94+0.06*e; c.scale(s2,s2);
      c.fillStyle=warna; c.fillText(o.t,-o.w/2,o.s*0.35); c.restore(); return; }
    var xx=o.x;
    for(var j=0;j<o.t.length;j++){ var ch=o.t.charAt(j), idx=o.h0+j;
      if(gaya==="ketik"){ if(idx<ketikN){ c.globalAlpha=fo; c.fillStyle=warna; c.fillText(ch,xx,o.y); } }
      else { var a0b=mulai+idx*(lebar/Math.max(1,nHuruf)), pb=rentang(tx,a0b,a0b+0.08), eb=eo(pb);
        if(pb>0){ c.save(); c.globalAlpha=eb*fo; c.translate(xx,o.y+(1-eb)*14); c.fillStyle=warna; c.fillText(ch,0,0); c.restore(); } }
      xx+=c.measureText(o.t.substring(0,j+1)).width-c.measureText(o.t.substring(0,j)).width; }
  });
  if(gaya==="ketik" && ketikN<nHuruf && tx>mulai){ for(var q=0;q<kata.length;q++){ var o2=kata[q]; if(ketikN<=o2.h0+o2.t.length){ setF(c,o2.wt,o2.s,o2.f); var cxp=o2.x+c.measureText(o2.t.substring(0,Math.max(0,ketikN-o2.h0))).width; if(Math.floor(tt*40)%2===0){ c.fillStyle=S.teks; c.fillRect(cxp+4,o2.y-o2.s*0.8,6,o2.s*0.9); } break; } } }
  c.globalAlpha=1; c.textAlign="center";
  y+=tinggiKal;
  var t2=mulai+lebar+0.04;
  if(prg){ y+=50; var a2=tampak(t2,t2+0.08); c.save(); c.globalAlpha=a2; c.translate(0,(1-a2)*30);
    c.fillStyle=S.pillBg; rr(c,X+45,y,PW-90,pillH,36); c.fill();
    c.fillStyle=S.pillTeks; setF(c,"800",50,FT); c.fillText("Target Juz "+prg.juz,cx,y+72);
    setF(c,"800",30,FN); var st=STATUS_TGT[D.tgtStatus]||"", sw=c.measureText(st).width+50; c.fillStyle=S.pillTeks; rr(c,cx-sw/2,y+92,sw,48,24); c.fill(); c.fillStyle="#fff"; c.fillText(st,cx,y+126);
    var naik=gaya==="diam"?1:eo(rentang(tx,t2+0.04,t2+0.2)), pv=Math.round(prg.p*naik);
    var bx=X+95, bw=PW-190, by2=y+160; c.fillStyle="#fff"; rr(c,bx,by2,bw,32,16); c.fill();
    var pw=Math.max(32,bw*pv/100); var gr=c.createLinearGradient(bx,0,bx+bw,0); gr.addColorStop(0,"#8FC8A6"); gr.addColorStop(1,"#2F6B4F"); c.fillStyle=gr; rr(c,bx,by2,pw,32,16); c.fill();
    c.fillStyle=S.pillSub; setF(c,"700",32,FN); c.fillText(prg.ns+" dari "+prg.n+" surah  \u00b7  "+pv+"%",cx,y+232);
    c.restore(); y+=pillH; }
  else if(h){ y+=50; var a3=tampak(t2,t2+0.08); c.save(); c.globalAlpha=a3; c.translate(0,(1-a3)*30);
    c.fillStyle=S.pillBg; rr(c,X+45,y,PW-90,pillH,36); c.fill();
    var yy=y+25; c.fillStyle=S.pillTeks; h.b.forEach(function(b,i){ setF(c,"800",h.s,FT); c.fillText(b,cx,yy+hlh*0.82+i*hlh); }); yy+=h.b.length*hlh;
    if(T.sub){ c.fillStyle=S.pillSub; setF(c,"700",34,FN); c.fillText(T.sub,cx,yy+40); }
    c.restore(); y+=pillH; }
  var t3=t2+0.06;
  if(dtw){ y+=40; var a6=tampak(t3,t3+0.1); c.save(); c.globalAlpha=a6; c.fillStyle=S.sub; dtw.b.forEach(function(bb,ii){ setF(c,"italic 600",dtw.s,FN); c.fillText(bb,cx,y+dtw.s*0.9+ii*dtw.s*1.3); }); c.restore(); y+=dtw.b.length*dtw.s*1.3; t3+=0.05; }
  if(tl.length){ y+=50; var a4=tampak(t3,t3+0.08); c.save(); c.globalAlpha=a4; c.fillStyle=S.sub; pasSatu(c,tlTeks,"700",FN,34,24,IW); c.fillText(tlTeks,cx,y+10);
    if(du.length){ y+=52; c.fillStyle=S.durasi; var dt=du.join("  \u00b7  "); pasSatu(c,dt,"800",FN,38,26,IW); c.fillText(dt,cx,y+10); } c.restore(); y+=20; t3+=0.05; }
  if(doa && dj!=="semangat"){ var a5=tampak(t3,t3+0.12);
    y+=60; c.save(); c.globalAlpha=a5; c.fillStyle=S.emas; c.direction="rtl"; var ar=dj==="ujian"?DOA_UJIAN_AR:(D.jk==="P"?DOA_AR_P:DOA_AR_L); pasSatu(c,ar,"700",FA,70,40,IW); c.fillText(ar,cx,y+60); c.direction="ltr"; c.restore();
    y+=90; c.save(); c.globalAlpha=a5; c.fillStyle=S.sub; var lt=dj==="ujian"?DOA_UJIAN_LATIN:(D.jk==="P"?"Baarakallaahu fiihaa":"Baarakallaahu fiihi"); pasSatu(c,lt,"italic 600",FN,40,26,IW); c.fillText(lt,cx,y+40); c.restore(); y+=60;
    if(dj==="ujian"){ c.save(); c.globalAlpha=a5; c.fillStyle=S.tgl; pasSatu(c,DOA_UJIAN_ARTI,"600",FN,30,20,IW); c.fillText(DOA_UJIAN_ARTI,cx,y+30); c.restore(); y+=45; }
    t3+=0.06; }
  if(tg){ c.save(); c.globalAlpha=tampak(t3,t3+0.08); c.fillStyle=S.tgl; pasSatu(c,tg,"700",FN,32,24,IW); c.fillText(tg,cx,y+55); c.restore(); }
  c.restore(); c.globalAlpha=1; if(kreditKartu(A)){ c.fillStyle=A.foot; setF(c,"800",36,FN); c.fillText("StatusHafalan  \u00B7  hurufa.com",cx,CH-80); }
  c.setTransform(1,0,0,1,0,0);
}



/* ---------- timeline & progres target ---------- */
function tglPendek(s,th){ var p=(s||"").split("-"); if(p.length<3) return ""; return (+p[2])+" "+BULAN_S[+p[1]-1]+(th?" "+p[0]:""); }
function selisih(a,b){ var pa=a.split("-"),pb=b.split("-"); return Math.round((new Date(+pb[0],+pb[1]-1,+pb[2])-new Date(+pa[0],+pa[1]-1,+pa[2]))/864e5); }
function lama(d){ if(d<=0) return "1 hari"; if(d<=45) return d+" hari"; var m=Math.round(d/30); if(m<24) return m+" bulan"; return (Math.round(d/36.5)/10)+" tahun"; }
function timeline(){ var p=[]; if(D.tMulai) p.push({lab:"Mulai menghafal",pendek:"Mulai",t:D.tMulai}); if(D.tHafal) p.push({lab:"Hafal",pendek:"Hafal",t:D.tHafal}); if(D.tMutqin) p.push({lab:"Mutqin",pendek:"Mutqin",t:D.tMutqin}); return p; }
function teksDurasi(){ var r=[];
  if(D.tMulai&&D.tHafal){ var d=selisih(D.tMulai,D.tHafal); if(d>=0) r.push("Hafal dalam "+lama(d)); }
  if(D.tMutqin){ var a=D.tMulai||D.tHafal; if(a){ var d2=selisih(a,D.tMutqin); if(d2>=0) r.push("Mutqin dalam "+lama(d2)); } }
  return r; }
function tlUrutSalah(){ var t=timeline(); for(var i=1;i<t.length;i++) if(selisih(t[i-1].t,t[i].t)<0) return true; return false; }
function progres(){ var j=+D.tgtJuz||30, daf=SURAH.filter(function(s){ return s.j===j; }), tot=0, dpt=0, ns=0;
  daf.forEach(function(s){ tot+=s.a; if(D.surah.indexOf(s.no)>=0){ dpt+=s.a; ns++; } });
  var p=tot?Math.round(dpt/tot*100):0; if(D.tgtStatus==="hafal"||D.tgtStatus==="mutqin"){ p=100; ns=daf.length; }
  return {juz:j,p:p,ns:ns,n:daf.length}; }

/* ---------- template formal tambahan (v3) ---------- */
TEMA.emerald={u:"#4B2A7B",aks:"#1F5A43",m:"#5F6B66",garis:"#C9A44C",
  hias:function(c){
    c.fillStyle="#F5FAF6"; c.fillRect(0,0,W,H);
    c.strokeStyle="#1F5A43"; c.lineWidth=44; c.strokeRect(70,70,W-140,H-140);
    c.strokeStyle="#C9A44C"; c.lineWidth=8; c.strokeRect(140,140,W-280,H-280); c.lineWidth=3; c.strokeRect(162,162,W-324,H-324);
    [[140,140,0],[W-140,140,Math.PI/2],[W-140,H-140,Math.PI],[140,H-140,Math.PI*1.5]].forEach(function(p){
      c.strokeStyle="#C9A44C"; [120,170,220].forEach(function(r,i){ c.lineWidth=i===1?6:3; c.beginPath(); c.arc(p[0],p[1],r,p[2],p[2]+Math.PI/2); c.stroke(); });
      var a=p[2]+Math.PI/4; c.fillStyle="#1F5A43"; bintang8(c,p[0]+Math.cos(a)*120,p[1]+Math.sin(a)*120,42); c.fill(); });
  }};
TEMA.geometri={u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
  hias:function(c){
    c.fillStyle="#4B2A7B"; c.fillRect(0,0,W,H);
    c.strokeStyle="rgba(201,164,76,.75)"; c.lineWidth=4;
    for(var x=90;x<W;x+=180) for(var y=90;y<H;y+=180){ bintang8(c,x,y,62); c.stroke(); c.beginPath(); c.arc(x,y,20,0,TAU); c.stroke(); }
    c.fillStyle="#FFFDF8"; rr(c,200,200,W-400,H-400,30); c.fill();
    c.strokeStyle="#C9A44C"; c.lineWidth=7; rr(c,228,228,W-456,H-456,22); c.stroke();
  }};
TEMA.pelangi={u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#F5C451",
  hias:function(c){
    var g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,"#FDFBFF"); g.addColorStop(1,"#F3ECFF"); c.fillStyle=g; c.fillRect(0,0,W,H);
    var w=["#F2A7C3","#F5C451","#8FC8A6","#9FC3F0","#B79AE0"];
    w.forEach(function(col,i){ c.strokeStyle=col; c.lineWidth=34; c.beginPath(); c.arc(110,110,420-i*40,0,Math.PI/2); c.stroke(); c.beginPath(); c.arc(W-110,H-110,420-i*40,Math.PI,Math.PI*1.5); c.stroke(); });
    awan(c,300,330,1.6,"#fff"); awan(c,W-470,H-330,1.6,"#fff");
    c.strokeStyle="#B79AE0"; c.lineWidth=14; rr(c,110,110,W-220,H-220,80); c.stroke();
    var r=acak(9), cl=["#F5C451","#F2A7C3","#8FC8A6"]; for(var i=0;i<16;i++){ c.fillStyle=cl[i%3]; var x=r()<0.5?150+r()*300:W-450+r()*300, y=r()<0.5?H-430+r()*280:150+r()*280; kilau(c,x,y,14+r()*14); }
  }};
TEMA.mihrab={u:"#4B2A7B",aks:"#2F6B4F",m:"#6E6680",garis:"#C9A44C",
  hias:function(c){
    c.fillStyle="#4B2A7B"; c.fillRect(0,0,W,H);
    var cx=W/2;
    function busur(o){ c.beginPath(); c.moveTo(220+o,H-140-o); c.lineTo(220+o,430); c.bezierCurveTo(220+o,200+o,cx-520,120+o,cx,100+o); c.bezierCurveTo(cx+520,120+o,W-220-o,200+o,W-220-o,430); c.lineTo(W-220-o,H-140-o); c.closePath(); }
    busur(0); c.fillStyle="#FFFBF3"; c.fill(); c.strokeStyle="#C9A44C"; c.lineWidth=12; c.stroke();
    busur(30); c.lineWidth=4; c.stroke();
    c.fillStyle="#C9A44C"; bintang8(c,cx,52,40); c.fill();
    var r=acak(4); c.fillStyle="rgba(255,233,176,.8)"; for(var i=0;i<40;i++){ var x=r()*W, y=r()*H; if(x>200&&x<W-200&&y>90) continue; kilau(c,x,y,6+r()*10); }
    ranting(c,250,H-170,-0.5,300,2,"#2F6B4F","#8FB39B",0.7); ranting(c,W-250,H-170,Math.PI+0.5,300,2,"#2F6B4F","#8FB39B",0.7);
  }};

/* ---------- adegan kartu tambahan (v3) ---------- */
function kurma(c,x,base,h,lean,t,ph){
  var tx=x+lean, ty=base-h; c.strokeStyle="#7A4E2F"; c.lineWidth=34; c.lineCap="round";
  c.beginPath(); c.moveTo(x,base); c.quadraticCurveTo(x+lean*0.15,base-h*0.55,tx,ty); c.stroke();
  c.strokeStyle="#5E3A22"; c.lineWidth=4; for(var i=1;i<8;i++){ var f=i/8, px=x+(tx-x)*f*f, py=base-h*f; c.beginPath(); c.moveTo(px-15,py); c.lineTo(px+15,py+6); c.stroke(); }
  var sw=0.07*Math.sin(TAU*(t+ph));
  [-3.0,-2.5,-2.0,-1.45,-1.0,-0.55,-0.1].forEach(function(a,i){ daun(c,tx,ty,200+(i%2)*30,a+sw,i%2?"#2F6B4F":"#4E9A6E","rgba(255,255,255,.35)"); });
  c.fillStyle="#8B4A2B"; [[-14,26],[0,34],[14,26],[-6,46],[8,46]].forEach(function(d){ c.beginPath(); c.arc(tx+d[0],ty+d[1],11,0,TAU); c.fill(); });
}
var HUJAN=(function(){ var r=acak(17), a=[]; for(var i=0;i<46;i++) a.push({x:r()*CW,y:r()*480}); return a; })();
ADEGAN.push(
  {nama:"Pantai Pagi",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#BFD9FF"); g.addColorStop(0.28,"#FFE3D0"); g.addColorStop(0.32,"#FFF4E8"); g.addColorStop(1,"#EFE6FD"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFD27A"; c.beginPath(); c.arc(760,470,110,0,TAU); c.fill();
    var off=t*540; for(var k=-1;k<3;k++){ awan(c,(off%540)+k*540-100,180,1.2,"rgba(255,255,255,.95)"); awan(c,((off*0.5)%270)+k*540+150,300,0.8,"rgba(255,255,255,.85)"); }
    var sg=c.createLinearGradient(0,560,0,880); sg.addColorStop(0,"#7CC0E6"); sg.addColorStop(1,"#3E86C2"); c.fillStyle=sg; c.fillRect(0,560,CW,330);
    c.fillStyle="rgba(255,236,170,.55)"; for(var i=0;i<6;i++){ var w=60+40*Math.sin(TAU*(t+i*0.17)); c.fillRect(760-w/2,590+i*36,w,8); }
    c.strokeStyle="rgba(255,255,255,.7)"; c.lineWidth=6;
    for(var r=0;r<4;r++){ var y0=620+r*70; c.beginPath(); for(var x=0;x<=CW;x+=20){ var y=y0+12*Math.sin(TAU*(x/360+t+r*0.2)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
    c.fillStyle="#F6DDB0"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,880); for(var x2=0;x2<=CW;x2+=20) c.lineTo(x2,880+10*Math.sin(TAU*(x2/540+t))); c.lineTo(CW,CH); c.fill();
  }},
  {nama:"Hujan Rahmat",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#8E86B8"); g.addColorStop(0.35,"#B9B2D9"); g.addColorStop(1,"#EEE9F8"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.strokeStyle="rgba(255,255,255,.8)"; c.lineWidth=5; c.lineCap="round";
    HUJAN.forEach(function(d){ for(var k=0;k<2;k++){ var y=((d.y+t*480)%480)+k*480+120; if(y>840) continue; c.beginPath(); c.moveTo(d.x,y); c.lineTo(d.x-8,y+44); c.stroke(); } });
    var off=t*540; for(var k2=-1;k2<3;k2++){ awan(c,(off%540)+k2*540-150,120,1.7,"#E4DFF3"); awan(c,((-off%540)+540)%540+k2*540-40,230,1.3,"#F3F0FA"); }
    c.fillStyle="#8FC8A6"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,840); c.quadraticCurveTo(540,770,1080,840); c.lineTo(1080,CH); c.fill();
    c.strokeStyle="rgba(255,255,255,.8)"; c.lineWidth=4;
    [[200,880,0],[560,860,0.33],[880,885,0.66]].forEach(function(p){ var f=(t+p[2])%1; c.globalAlpha=1-f; c.beginPath(); c.ellipse(p[0],p[1],10+70*f,4+22*f,0,0,TAU); c.stroke(); });
    c.globalAlpha=1;
  }},
  {nama:"Lentera",foot:"#F3E6C2",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#1E1240"); g.addColorStop(0.5,"#3B2470"); g.addColorStop(1,"#5A3C93"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.forEach(function(s){ c.globalAlpha=0.25+0.75*(0.5+0.5*Math.sin(TAU*(t*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y,s.r*0.8,0,TAU); c.fill(); });
    c.globalAlpha=1;
    [[220,170,0],[540,300,0.3],[860,210,0.6]].forEach(function(p){ c.save(); c.translate(p[0],0); c.rotate(0.07*Math.sin(TAU*(t+p[2]))); lentera(c,0,0,p[1],1.35,0.55+0.2*Math.sin(TAU*(t+p[2]))); c.restore(); });
  }},
  {nama:"Kebun Kurma",foot:"#FFF6E6",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#6B3FA0"); g.addColorStop(0.22,"#E58C7A"); g.addColorStop(0.38,"#FFD39A"); g.addColorStop(1,"#FFE9C7"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFE7A3"; c.beginPath(); c.arc(540,720,170,0,TAU); c.fill();
    c.fillStyle="#E8B77E"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,760); c.quadraticCurveTo(300,680,620,770); c.quadraticCurveTo(860,830,1080,740); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#D49A60"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,860); c.quadraticCurveTo(500,790,1080,880); c.lineTo(1080,CH); c.fill();
    kurma(c,200,900,520,60,t,0); kurma(c,880,910,460,-50,t,0.4);
  }},
  {nama:"Geometri",foot:"#F3E6C2",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#2E1858"); g.addColorStop(1,"#6B46A8"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.strokeStyle="rgba(201,164,76,.18)"; c.lineWidth=3; for(var x=0;x<=CW;x+=180) for(var y=0;y<=CH;y+=180){ bintang8(c,x,y,60); c.stroke(); }
    c.save(); c.translate(540,500); c.rotate(t*TAU/8);
    c.strokeStyle="#C9A44C"; [380,300,220].forEach(function(r,i){ c.lineWidth=i===1?10:5; bintang8(c,0,0,r); c.stroke(); });
    c.fillStyle="#C9A44C"; bintang8(c,0,0,130); c.fill(); c.fillStyle="#4B2A7B"; c.beginPath(); c.arc(0,0,76,0,TAU); c.fill(); c.fillStyle="#F3E6C2"; bintang8(c,0,0,44); c.fill();
    c.restore();
    c.fillStyle="#FFE9B0"; [[120,140],[960,180],[140,820],[950,800]].forEach(function(p,i){ c.globalAlpha=0.3+0.7*(0.5+0.5*Math.sin(TAU*(t+i*0.25))); kilau(c,p[0],p[1],26); });
    c.globalAlpha=1;
  }}
);
SARAN.progres=10;

/* ---------- adegan kartu tambahan (v5) ---------- */
var GELEMBUNG=(function(){ var r=acak(31), a=[]; for(var i=0;i<22;i++) a.push({x:r()*CW,r:24+r()*60,k:1+(i%2),f:r(),c:["#F2A7C3","#9FC3F0","#B79AE0","#8FC8A6","#F5C451"][i%5]}); return a; })();
var GUGUR=(function(){ var r=acak(41), a=[]; for(var i=0;i<18;i++) a.push({x:r()*CW,k:1+(i%2),f:r(),s:60+r()*50,m:1+(i%2),c:["#E58C3A","#D9622B","#F5C451","#8FB39B","#C9A44C"][i%5]}); return a; })();
var KONFETI=(function(){ var r=acak(51), a=[]; for(var i=0;i<46;i++) a.push({x:r()*CW,k:1+(i%2),f:r(),w:14+r()*14,c:["#8A66C4","#F5C451","#8FC8A6","#F2A7C3","#9FC3F0"][i%5]}); return a; })();
ADEGAN.push(
  {nama:"Aurora",foot:"#F3E6C2",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#0B0A2A"); g.addColorStop(0.45,"#1D1550"); g.addColorStop(1,"#3B2470"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.forEach(function(s){ c.globalAlpha=0.25+0.75*(0.5+0.5*Math.sin(TAU*(t*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y,s.r*0.7,0,TAU); c.fill(); });
    c.globalAlpha=1; c.save(); c.globalCompositeOperation="lighter";
    [["#38E0B0",260,0],["#8A66C4",360,0.33],["#5FB8FF",460,0.66]].forEach(function(b){
      for(var lap=0;lap<3;lap++){ c.beginPath(); c.moveTo(0,CH);
        for(var x=0;x<=CW;x+=24){ var y=b[1]+lap*26+70*Math.sin(TAU*(x/900+t+b[2]))+30*Math.sin(TAU*(x/340-t*2+b[2])); c.lineTo(x,y); }
        c.lineTo(CW,CH); c.closePath();
        var gg=c.createLinearGradient(0,b[1]-80,0,b[1]+320); gg.addColorStop(0,"rgba(0,0,0,0)"); gg.addColorStop(0.25,b[0]+"40"); gg.addColorStop(1,"rgba(0,0,0,0)"); c.fillStyle=gg; c.fill(); } });
    c.restore();
    c.fillStyle="#0B0A2A"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,860); c.quadraticCurveTo(250,780,520,850); c.quadraticCurveTo(800,910,1080,820); c.lineTo(1080,CH); c.fill();
  }},
  {nama:"Gelembung",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#E3F1FF"); g.addColorStop(0.5,"#F1EAFB"); g.addColorStop(1,"#FFE9F2"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    GELEMBUNG.forEach(function(b){ var p=(t+b.f)%1, y=CH+120-p*(CH+260), x=b.x+Math.sin(TAU*(p*2+b.f))*30;
      var gr=c.createRadialGradient(x-b.r*0.3,y-b.r*0.3,b.r*0.1,x,y,b.r); gr.addColorStop(0,"rgba(255,255,255,.9)"); gr.addColorStop(0.6,b.c+"55"); gr.addColorStop(1,b.c+"AA");
      c.fillStyle=gr; c.beginPath(); c.arc(x,y,b.r,0,TAU); c.fill(); c.strokeStyle="rgba(255,255,255,.9)"; c.lineWidth=3; c.stroke();
      c.fillStyle="rgba(255,255,255,.95)"; c.beginPath(); c.ellipse(x-b.r*0.35,y-b.r*0.4,b.r*0.22,b.r*0.12,-0.6,0,TAU); c.fill(); });
  }},
  {nama:"Daun Gugur",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFE3C2"); g.addColorStop(0.4,"#FFF1DE"); g.addColorStop(1,"#F3E9FF"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.strokeStyle="#7A4E2F"; c.lineCap="round"; c.lineWidth=46; c.beginPath(); c.moveTo(CW+20,40); c.quadraticCurveTo(820,120,700,90); c.stroke();
    c.lineWidth=22; c.beginPath(); c.moveTo(860,100); c.quadraticCurveTo(820,200,760,230); c.stroke();
    [[700,90],[760,230],[900,70],[640,140],[820,180]].forEach(function(p,i){ for(var j=0;j<5;j++) daun(c,p[0],p[1],90,j*1.25+Math.sin(TAU*(t+i*0.2))*0.15,["#E58C3A","#D9622B","#C9A44C"][(i+j)%3],"rgba(255,255,255,.4)"); });
    c.strokeStyle="rgba(201,164,76,.45)"; c.lineWidth=4; for(var w=0;w<3;w++){ var off=((t+w/3)%1)*CW*1.4-200; c.beginPath(); c.moveTo(off,300+w*160); c.quadraticCurveTo(off+120,270+w*160,off+240,300+w*160); c.stroke(); }
    GUGUR.forEach(function(l){ var p=(t+l.f)%1, y=-120+p*1080, x=l.x+Math.sin(TAU*(p+l.f))*55;
      daun(c,x,y,l.s,TAU*p+l.f*6,l.c,"rgba(255,255,255,.5)"); });
  }},
  {nama:"Bintang Jatuh",foot:"#F3E6C2",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#140B33"); g.addColorStop(0.5,"#2D1A5E"); g.addColorStop(1,"#5A3C93"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.forEach(function(s){ c.globalAlpha=0.25+0.75*(0.5+0.5*Math.sin(TAU*(t*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y*1.1,s.r,0,TAU); c.fill(); });
    c.globalAlpha=1;
    [[0,900,40],[0.33,1060,180],[0.66,760,320]].forEach(function(b){ var p=(t+b[0])%1; if(p>0.4) return; var q=p/0.4, x=b[1]-q*700, y=b[2]+q*420;
      var gr=c.createLinearGradient(x,y,x+260,y-156); gr.addColorStop(0,"rgba(255,240,190,"+(1-q)+")"); gr.addColorStop(1,"rgba(255,240,190,0)");
      c.strokeStyle=gr; c.lineWidth=7; c.lineCap="round"; c.beginPath(); c.moveTo(x,y); c.lineTo(x+260,y-156); c.stroke();
      c.fillStyle="rgba(255,250,220,"+(1-q)+")"; kilau(c,x,y,22); });
    c.save(); c.translate(540,470); c.strokeStyle="rgba(231,199,106,.55)"; c.lineWidth=3;
    var pts=[]; for(var i=0;i<8;i++){ var a=TAU*i/8-Math.PI/2; pts.push([Math.cos(a)*220,Math.sin(a)*220]); }
    c.beginPath(); for(var j=0;j<8;j++){ var A1=pts[j], B1=pts[(j+3)%8]; c.moveTo(A1[0],A1[1]); c.lineTo(B1[0],B1[1]); } c.stroke();
    pts.forEach(function(p2,i){ c.globalAlpha=0.5+0.5*Math.sin(TAU*(t+i/8)); c.fillStyle="#FFE9B0"; kilau(c,p2[0],p2[1],18); }); c.restore(); c.globalAlpha=1;
  }},
  {nama:"Konfeti Syukur",foot:"#6B46A8",gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFF4D6"); g.addColorStop(0.45,"#F6EEFF"); g.addColorStop(1,"#EBDDFB"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.save(); c.translate(540,430); c.rotate(t*TAU/12); c.fillStyle="rgba(245,196,81,.28)";
    for(var i=0;i<12;i++){ c.rotate(TAU/12); c.beginPath(); c.moveTo(-40,0); c.lineTo(0,-760); c.lineTo(40,0); c.closePath(); c.fill(); } c.restore();
    c.fillStyle="#C9A44C"; bintang8(c,540,430,150); c.fill(); c.fillStyle="#6B46A8"; c.beginPath(); c.arc(540,430,98,0,TAU); c.fill(); c.fillStyle="#FFF4D6"; bintang8(c,540,430,56); c.fill();
    [[160,"#F2A7C3",0],[900,"#8FC8A6",0.5],[300,"#9FC3F0",0.25],[780,"#F5C451",0.75]].forEach(function(b,i){ var y=330+i%2*120+Math.sin(TAU*(t+b[2]))*22;
      c.strokeStyle="rgba(107,70,168,.5)"; c.lineWidth=3; c.beginPath(); c.moveTo(b[0],y+70); c.quadraticCurveTo(b[0]+20,y+170,b[0]-10,y+260); c.stroke();
      c.fillStyle=b[1]; c.beginPath(); c.ellipse(b[0],y,56,70,0,0,TAU); c.fill(); c.fillStyle="rgba(255,255,255,.5)"; c.beginPath(); c.ellipse(b[0]-18,y-24,12,20,-0.5,0,TAU); c.fill(); });
    KONFETI.forEach(function(k){ var p=(t+k.f)%1, y=-40+p*960, x=k.x+Math.sin(TAU*(p+k.f))*40;
      c.save(); c.translate(x,y); c.rotate(TAU*p); c.scale(1,0.6+0.4*Math.cos(TAU*p)); c.fillStyle=k.c; c.fillRect(-k.w/2,-k.w/4,k.w,k.w/2); c.restore(); });
  }}
);
SARAN.khatam=15; SARAN.hafal=12; SARAN.ujian=0; SARAN.hasil=15;

/* ---------- adegan kartu baru v8 (bertulisan hurufa.com) ---------- */
function balonUdara(c,x,y,s,w1,w2){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.beginPath(); c.moveTo(-32,62); c.bezierCurveTo(-100,10,-104,-70,0,-112); c.bezierCurveTo(104,-70,100,10,32,62); c.closePath();
  c.save(); c.clip(); for(var i=-4;i<4;i++){ c.fillStyle=i%2?w1:w2; c.fillRect(i*28,-120,28,190); }
  var g=c.createRadialGradient(-35,-60,5,-20,-40,110); g.addColorStop(0,"rgba(255,255,255,.55)"); g.addColorStop(1,"rgba(255,255,255,0)"); c.fillStyle=g; c.fillRect(-110,-120,220,190); c.restore();
  c.strokeStyle="#7A4E2F"; c.lineWidth=2.5; c.beginPath(); c.moveTo(-28,62); c.lineTo(-17,96); c.moveTo(28,62); c.lineTo(17,96); c.moveTo(0,64); c.lineTo(0,96); c.stroke();
  c.fillStyle="#8B5E3C"; rr(c,-20,95,40,28,5); c.fill(); c.fillStyle="#A8754C"; c.fillRect(-20,101,40,4);
  c.restore();
}
function pesawat(c,x,y,s,arah){
  c.save(); c.translate(x,y); c.scale(s*arah,s);
  c.fillStyle="#FFFFFF"; c.beginPath(); c.ellipse(0,0,110,20,0,0,TAU); c.fill();
  c.fillStyle="#E3D6F5"; c.beginPath(); c.moveTo(-10,4); c.lineTo(-60,60); c.lineTo(-35,62); c.lineTo(35,6); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-10,-4); c.lineTo(-45,-48); c.lineTo(-28,-50); c.lineTo(28,-6); c.closePath(); c.fill();
  c.fillStyle="#6B46A8"; c.beginPath(); c.moveTo(-88,-8); c.lineTo(-118,-52); c.lineTo(-98,-52); c.lineTo(-68,-10); c.closePath(); c.fill();
  c.fillStyle="#9FC3F0"; for(var i=0;i<6;i++){ c.beginPath(); c.arc(-40+i*18,-4,4.5,0,TAU); c.fill(); }
  c.beginPath(); c.moveTo(86,-6); c.quadraticCurveTo(104,-4,108,2); c.lineTo(86,2); c.closePath(); c.fill();
  c.restore();
}
function pohonBulat(c,x,base,s,t,ph){
  c.fillStyle="#7A4E2F"; c.fillRect(x-10*s,base-90*s,20*s,90*s);
  var sw=Math.sin(TAU*(t+ph))*4*s;
  [["#2F6B4F",0,-120,62],["#4E9A6E",-34,-100,44],["#4E9A6E",34,-104,46],["#8FC8A6",-10,-150,36]].forEach(function(b){ c.fillStyle=b[0]; c.beginPath(); c.arc(x+(b[1]*s)+sw,base+b[2]*s,b[3]*s,0,TAU); c.fill(); });
}
function cemara(c,x,base,s,col){ c.fillStyle=col; c.beginPath(); c.moveTo(x,base-120*s); c.lineTo(x+40*s,base); c.lineTo(x-40*s,base); c.closePath(); c.fill(); c.fillRect(x-5*s,base,10*s,16*s); }
var KILAU_LAUT=(function(){ var r=acak(61), a=[]; for(var i=0;i<26;i++) a.push({x:r()*CW,y:500+r()*380,f:r(),w:14+r()*26}); return a; })();
var BUSUR_AWAN=[[0,160,1.9,"rgba(255,255,255,.95)"],[260,300,1.4,"rgba(255,255,255,.9)"],[120,470,2.2,"rgba(255,250,245,.97)"],[380,640,1.7,"rgba(255,255,255,.95)"]];
ADEGAN.push(
  {nama:"Laut Biru",foot:"#FFFFFF",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#9FD0FF"); g.addColorStop(0.24,"#E3F1FF"); g.addColorStop(0.27,"#FFF1DF"); g.addColorStop(0.28,"#5BB4E5"); g.addColorStop(0.5,"#2A78B8"); g.addColorStop(1,"#1D5D96"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var sg=c.createRadialGradient(820,320,20,820,320,220); sg.addColorStop(0,"rgba(255,236,170,.9)"); sg.addColorStop(1,"rgba(255,236,170,0)"); c.fillStyle=sg; c.fillRect(560,80,520,480);
    c.fillStyle="#FFE08A"; c.beginPath(); c.arc(820,320,86,0,TAU); c.fill();
    var off=t*540; for(var k=-1;k<3;k++){ awan(c,(off%540)+k*540-60,170,1.3,"rgba(255,255,255,.95)"); awan(c,((off*0.5)%270)+k*540+180,300,0.9,"rgba(255,255,255,.85)"); }
    KILAU_LAUT.forEach(function(p){ c.globalAlpha=0.15+0.6*(0.5+0.5*Math.sin(TAU*(t*2+p.f))); c.fillStyle="#FFFFFF"; c.beginPath(); c.ellipse(p.x,p.y,p.w,3,0,0,TAU); c.fill(); });
    c.globalAlpha=1;
    var bx=230+50*Math.sin(TAU*t), by=600+8*Math.sin(TAU*2*t);
    c.save(); c.translate(bx,by); c.rotate(0.04*Math.sin(TAU*2*t));
    c.fillStyle="#7A4E2F"; c.beginPath(); c.moveTo(-70,0); c.lineTo(70,0); c.lineTo(50,26); c.lineTo(-50,26); c.closePath(); c.fill();
    c.fillStyle="#5E3A22"; c.fillRect(-3,-150,6,152);
    c.fillStyle="#FFFFFF"; c.beginPath(); c.moveTo(4,-146); c.lineTo(4,-8); c.lineTo(76,-8); c.closePath(); c.fill();
    c.fillStyle="#F2A7C3"; c.beginPath(); c.moveTo(4,-60); c.lineTo(4,-36); c.lineTo(52,-36); c.closePath(); c.fill();
    c.fillStyle="#FFF6E6"; c.beginPath(); c.moveTo(-4,-120); c.lineTo(-4,-10); c.lineTo(-60,-10); c.closePath(); c.fill();
    c.restore();
    c.strokeStyle="rgba(255,255,255,.55)"; c.lineWidth=5; c.lineCap="round";
    for(var r=0;r<5;r++){ var y0=560+r*70; c.beginPath(); for(var x=0;x<=CW;x+=20){ var y=y0+10*Math.sin(TAU*(x/420+t+r*0.17)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
  }},
  {nama:"Pohon Rindang",foot:"#2F6B4F",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#DDF0FF"); g.addColorStop(0.35,"#F4FBEF"); g.addColorStop(1,"#E6F2EA"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.save(); c.globalCompositeOperation="lighter"; for(var i=0;i<5;i++){ c.globalAlpha=0.06+0.05*(0.5+0.5*Math.sin(TAU*(t+i*0.2))); c.fillStyle="#FFF3C4"; c.beginPath(); c.moveTo(80+i*70,0); c.lineTo(200+i*70,0); c.lineTo(760+i*90,900); c.lineTo(600+i*90,900); c.closePath(); c.fill(); } c.restore(); c.globalAlpha=1;
    c.fillStyle="#BFE3C9"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,780); c.quadraticCurveTo(540,700,1080,790); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#8FC8A6"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,860); c.quadraticCurveTo(540,800,1080,870); c.lineTo(1080,CH); c.fill();
    c.strokeStyle="#6B4428"; c.lineCap="round"; c.lineWidth=70; c.beginPath(); c.moveTo(540,880); c.quadraticCurveTo(520,700,545,520); c.stroke();
    c.lineWidth=30; c.beginPath(); c.moveTo(540,640); c.quadraticCurveTo(430,560,360,470); c.moveTo(545,600); c.quadraticCurveTo(650,540,730,450); c.stroke();
    var daunB=[["#2F6B4F",540,330,210],["#2F6B4F",330,420,150],["#2F6B4F",760,410,160],["#4E9A6E",440,300,150],["#4E9A6E",660,300,150],["#4E9A6E",250,500,110],["#4E9A6E",840,500,115],["#8FC8A6",540,220,120],["#8FC8A6",400,390,90],["#8FC8A6",700,380,95],["#A8D8B6",560,300,70]];
    daunB.forEach(function(b,i){ var sw=Math.sin(TAU*(t+i*0.09))*6; c.fillStyle=b[0]; c.beginPath(); c.arc(b[1]+sw,b[2]+sw*0.3,b[3],0,TAU); c.fill(); });
    c.fillStyle="rgba(255,243,196,.5)"; [[470,260,18],[620,350,14],[360,430,12],[720,470,12],[540,190,16]].forEach(function(p,i){ c.globalAlpha=0.3+0.5*(0.5+0.5*Math.sin(TAU*(t*2+i*0.2))); c.beginPath(); c.arc(p[0],p[1],p[2],0,TAU); c.fill(); });
    c.globalAlpha=1;
    [0.1,0.45,0.75].forEach(function(f,i){ var p=(t+f)%1; daun(c,300+i*230+Math.sin(TAU*(p+f))*40,380+p*520,60,TAU*p+i,i%2?"#4E9A6E":"#8FC8A6","rgba(255,255,255,.4)"); });
  }},
  {nama:"Awan Lembut",foot:"#6B46A8",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFE6D6"); g.addColorStop(0.3,"#EDE3FF"); g.addColorStop(0.6,"#DCEBFF"); g.addColorStop(1,"#F1EAFB"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var sg=c.createRadialGradient(540,400,20,540,400,420); sg.addColorStop(0,"rgba(255,226,170,.9)"); sg.addColorStop(1,"rgba(255,226,170,0)"); c.fillStyle=sg; c.fillRect(0,0,CW,900);
    c.save(); c.translate(540,400); c.rotate(t*TAU/24); c.fillStyle="rgba(255,240,200,.2)"; for(var i=0;i<12;i++){ c.rotate(TAU/12); c.beginPath(); c.moveTo(-20,0); c.lineTo(0,-620); c.lineTo(20,0); c.closePath(); c.fill(); } c.restore();
    BUSUR_AWAN.forEach(function(b,i){ var off=t*540*(i%2?1:-1); for(var k=-1;k<3;k++){ var x=((b[0]+off)%540+540)%540+k*540-200; awan(c,x,b[1],b[2],b[3]); awan(c,x+250,b[1]+30,b[2]*0.8,b[3]); } });
  }},
  {nama:"Balon Udara",foot:"#6B46A8",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#BFE0FF"); g.addColorStop(0.32,"#FFEBDD"); g.addColorStop(1,"#F1EAFB"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var off=t*540; for(var k=-1;k<3;k++){ awan(c,(off%540)+k*540-100,150,1.1,"rgba(255,255,255,.9)"); awan(c,((off*0.5)%270)+k*540+120,420,0.8,"rgba(255,255,255,.8)"); }
    c.fillStyle="#C7E6D2"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,760); c.quadraticCurveTo(300,680,600,760); c.quadraticCurveTo(860,820,1080,740); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#8FC8A6"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,850); c.quadraticCurveTo(500,780,1080,860); c.lineTo(1080,CH); c.fill();
    [[230,360,1.25,"#F2A7C3","#FFFFFF",0],[640,250,1.6,"#8A66C4","#F5C451",0.3],[880,470,0.95,"#8FC8A6","#FFFFFF",0.6],[440,560,0.75,"#F5C451","#E58C7A",0.8]].forEach(function(b){
      balonUdara(c,b[0]+12*Math.sin(TAU*(t+b[5])),b[1]+22*Math.sin(TAU*(t+b[5])),b[2],b[3],b[4]); });
  }},
  {nama:"Pesawat",foot:"#6B46A8",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#7FB8F5"); g.addColorStop(0.3,"#CFE5FF"); g.addColorStop(0.5,"#FFF1E3"); g.addColorStop(1,"#F1EAFB"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var off=t*540; for(var k=-1;k<3;k++){ awan(c,(off%540)+k*540-100,560,1.6,"rgba(255,255,255,.95)"); awan(c,((-off%540)+540)%540+k*540,700,1.3,"rgba(255,255,255,.9)"); }
    function terbang(p,y0,s,arah){ var x=arah>0?-220+p*2100:1300-p*2100, y=y0-p*90;
      var gr=c.createLinearGradient(x,y,x-arah*600,y+30); gr.addColorStop(0,"rgba(255,255,255,.9)"); gr.addColorStop(1,"rgba(255,255,255,0)");
      c.strokeStyle=gr; c.lineCap="round"; c.lineWidth=14*s; c.beginPath(); c.moveTo(x-arah*110*s,y); c.lineTo(x-arah*700*s,y+30*s); c.stroke();
      pesawat(c,x,y,s,arah); }
    terbang(t,330,1.1,1); terbang((t+0.5)%1,170,0.55,-1);
    c.fillStyle="#FFFFFF"; [[140,90],[930,260],[360,440]].forEach(function(p,i){ c.globalAlpha=0.3+0.5*(0.5+0.5*Math.sin(TAU*(t*2+i*0.3))); kilau(c,p[0],p[1],18); }); c.globalAlpha=1;
  }},
  {nama:"Danau Tenang",foot:"#FFFFFF",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,520); g.addColorStop(0,"#B9A7E8"); g.addColorStop(0.6,"#FFD3C0"); g.addColorStop(1,"#FFE9C7"); c.fillStyle=g; c.fillRect(0,0,CW,520);
    c.fillStyle="#FFE59A"; c.beginPath(); c.arc(540,500,90,Math.PI,TAU); c.fill();
    function bukit(sign){ c.fillStyle=sign>0?"#7D6CB4":"rgba(125,108,180,.45)"; c.beginPath(); c.moveTo(0,520); c.lineTo(0,520-sign*120); c.quadraticCurveTo(200,520-sign*230,380,520-sign*110); c.quadraticCurveTo(560,520-sign*40,700,520-sign*160); c.quadraticCurveTo(880,520-sign*250,1080,520-sign*130); c.lineTo(1080,520); c.closePath(); c.fill(); }
    var lg=c.createLinearGradient(0,520,0,CH); lg.addColorStop(0,"#FFDCC6"); lg.addColorStop(0.25,"#C3B3EC"); lg.addColorStop(1,"#8C7BC8"); c.fillStyle=lg; c.fillRect(0,520,CW,CH-520);
    bukit(1); bukit(-1);
    c.fillStyle="rgba(255,229,154,.35)"; c.beginPath(); c.ellipse(540,560,60,30,0,0,TAU); c.fill();
    c.strokeStyle="rgba(255,255,255,.55)"; c.lineWidth=3;
    for(var i=0;i<9;i++){ var y=560+i*38, ph=(t+i*0.11)%1, w=120+80*Math.sin(TAU*(t+i*0.13)); c.globalAlpha=0.5; c.beginPath(); c.moveTo(((ph*CW)+i*130)%CW,y); c.lineTo(((ph*CW)+i*130)%CW+w,y); c.stroke(); }
    c.globalAlpha=1;
    [80,120,150,960,1000].forEach(function(x,i){ var sw=Math.sin(TAU*(t+i*0.2))*8; c.strokeStyle="#3E5E45"; c.lineWidth=6; c.beginPath(); c.moveTo(x,900); c.quadraticCurveTo(x+sw*0.5,820,x+sw,740+i*10); c.stroke(); c.fillStyle="#7A4E2F"; c.beginPath(); c.ellipse(x+sw,760+i*10,7,22,0,0,TAU); c.fill(); });
  }},
  {nama:"Air Terjun",foot:"#FFFFFF",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#D6EEFF"); g.addColorStop(0.4,"#EAF7F0"); g.addColorStop(1,"#5E9C7A"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#3E6E52"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,180); c.quadraticCurveTo(220,140,400,200); c.lineTo(430,900); c.lineTo(0,900); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(1080,CH); c.lineTo(1080,160); c.quadraticCurveTo(860,130,680,200); c.lineTo(650,900); c.lineTo(1080,900); c.closePath(); c.fill();
    pohonBulat(c,140,200,1,t,0); pohonBulat(c,300,215,0.8,t,0.3); pohonBulat(c,820,200,1,t,0.5); pohonBulat(c,960,190,0.85,t,0.7);
    var wg=c.createLinearGradient(400,0,680,0); wg.addColorStop(0,"#9FD3F5"); wg.addColorStop(0.5,"#EAF8FF"); wg.addColorStop(1,"#9FD3F5"); c.fillStyle=wg; c.fillRect(405,200,270,640);
    c.strokeStyle="rgba(255,255,255,.85)"; c.lineWidth=5; c.lineCap="round";
    for(var i=0;i<12;i++){ var x=420+i*21; for(var k=0;k<9;k++){ var y=200+((k*80+t*640+i*23)%720); if(y>830) continue; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+36); c.stroke(); } }
    c.fillStyle="#7CC0E6"; c.beginPath(); c.ellipse(540,880,330,70,0,0,TAU); c.fill();
    for(var m=0;m<7;m++){ var f=(t+m/7)%1; c.globalAlpha=0.55*(1-f); c.fillStyle="#FFFFFF"; c.beginPath(); c.arc(420+m*40,850-f*120,30+f*40,0,TAU); c.fill(); }
    c.globalAlpha=1;
  }},
  {nama:"Gunung Pagi",foot:"#FFF6E6",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFD9B8"); g.addColorStop(0.3,"#FCE9DD"); g.addColorStop(1,"#EDE3FF"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFD27A"; c.beginPath(); c.arc(700,330,80,0,TAU); c.fill();
    [["#B7A6DE",420,1],["#9584C9",560,0.8],["#6E5DA8",700,0.6]].forEach(function(l,i){ c.fillStyle=l[0]; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,l[1]+40);
      for(var x=0;x<=CW;x+=60){ c.lineTo(x,l[1]-Math.abs(Math.sin(x/(260-i*40)+i))*200*l[2]); } c.lineTo(CW,CH); c.closePath(); c.fill();
      if(i===0){ c.fillStyle="#FFFFFF"; } });
    for(var k=0;k<4;k++){ var y=430+k*110, off=((t*CW*(k%2?1:-1))+k*300)%CW; c.fillStyle="rgba(255,255,255,.45)"; for(var r=-1;r<2;r++){ rr(c,off+r*CW-200,y,620,46,23); c.fill(); } }
    for(var p=0;p<11;p++) cemara(c,40+p*100,880+(p%2)*20,0.9+(p%3)*0.15,"#2F5A47");
  }},
  {nama:"Mercusuar",foot:"#FFF6E6",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#3B1F6E"); g.addColorStop(0.2,"#8E4FA0"); g.addColorStop(0.32,"#F08A7E"); g.addColorStop(0.36,"#FFC98A"); g.addColorStop(0.37,"#4E6FB0"); g.addColorStop(1,"#263E78"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.slice(0,30).forEach(function(s){ c.globalAlpha=0.2+0.7*(0.5+0.5*Math.sin(TAU*(t*2+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y*0.45,s.r*0.8,0,TAU); c.fill(); });
    c.globalAlpha=1; c.fillStyle="#FFE3A0"; c.beginPath(); c.arc(300,690,70,Math.PI,TAU); c.fill();
    var lx=800, ly=330, ang=TAU*t;
    c.save(); c.globalCompositeOperation="lighter"; [ang,ang+Math.PI].forEach(function(a){ var dx=Math.cos(a), lebar=0.5+0.5*Math.abs(Math.sin(a));
      var gr=c.createLinearGradient(lx,ly,lx+dx*900,ly); gr.addColorStop(0,"rgba(255,236,170,.55)"); gr.addColorStop(1,"rgba(255,236,170,0)"); c.fillStyle=gr;
      c.beginPath(); c.moveTo(lx,ly); c.lineTo(lx+dx*900,ly-90*lebar); c.lineTo(lx+dx*900,ly+90*lebar); c.closePath(); c.fill(); }); c.restore();
    c.fillStyle="#2B2140"; c.beginPath(); c.moveTo(640,760); c.quadraticCurveTo(700,640,800,630); c.quadraticCurveTo(920,640,1000,760); c.closePath(); c.fill();
    c.fillStyle="#FFFFFF"; c.beginPath(); c.moveTo(760,640); c.lineTo(778,360); c.lineTo(822,360); c.lineTo(840,640); c.closePath(); c.fill();
    c.fillStyle="#6B46A8"; [[600,560],[480,430]].forEach(function(r){ c.beginPath(); c.moveTo(760+(640-r[0])*0.064,r[0]); c.lineTo(840-(640-r[0])*0.064,r[0]); c.lineTo(840-(640-r[1])*0.064,r[1]); c.lineTo(760+(640-r[1])*0.064,r[1]); c.closePath(); c.fill(); });
    c.fillStyle="#FFE08A"; c.fillRect(776,312,48,48); c.fillStyle="#4B2A7B"; c.beginPath(); c.moveTo(768,312); c.lineTo(800,280); c.lineTo(832,312); c.closePath(); c.fill(); c.fillRect(770,358,60,8);
    c.strokeStyle="rgba(255,255,255,.4)"; c.lineWidth=4; for(var r2=0;r2<5;r2++){ var y0=720+r2*45; c.beginPath(); for(var x=0;x<=CW;x+=20){ var y=y0+8*Math.sin(TAU*(x/380+t+r2*0.2)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
  }},
  {nama:"Kebun Teh",foot:"#FFFFFF",kredit:1,gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFEFD0"); g.addColorStop(0.3,"#F3F8E6"); g.addColorStop(1,"#E6F2EA"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFDB86"; c.beginPath(); c.arc(260,260,85,0,TAU); c.fill();
    var lapis=[["#BFE0B0",470,"#A9D39A"],["#93C77F",600,"#7FB56C"],["#6FAE5E",740,"#5C9A4D"],["#4E9445",880,"#3F7E38"]];
    lapis.forEach(function(l,i){ c.fillStyle=l[0]; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,l[1]); c.quadraticCurveTo(300+i*60,l[1]-110,620,l[1]-20); c.quadraticCurveTo(880,l[1]+40,1080,l[1]-60); c.lineTo(1080,CH); c.closePath(); c.fill();
      c.strokeStyle=l[2]; c.lineWidth=7; for(var r=1;r<5;r++){ c.beginPath(); c.moveTo(0,l[1]+r*26); c.quadraticCurveTo(300+i*60,l[1]-110+r*26,620,l[1]-20+r*26); c.quadraticCurveTo(880,l[1]+40+r*26,1080,l[1]-60+r*26); c.stroke(); } });
    for(var k=0;k<3;k++){ var off=((t*CW)+k*380)%CW, y=520+k*120; c.fillStyle="rgba(255,255,255,.4)"; for(var r3=-1;r3<2;r3++){ rr(c,off+r3*CW-150,y,520,40,20); c.fill(); } }
    pohonBulat(c,900,560,0.8,t,0.2);
  }}
);
/* v9: ungu = bertulisan hurufa.com (paling indah), putih = tanpa tulisan */
[0,5,11,14].forEach(function(i){ ADEGAN[i].kredit=1; }); [1,2,3,4,6,7,8,9,10,12,13,15].forEach(function(i){ ADEGAN[i].kredit=0; });
function idxAdegan(n){ for(var i=0;i<ADEGAN.length;i++) if(ADEGAN[i].nama===n) return i; return 0; }
SARAN={pagi:idxAdegan("Pagi Cerah"),sore:idxAdegan("Danau Tenang"),petang:idxAdegan("Mercusuar"),malam:idxAdegan("Mercusuar"),setoran:idxAdegan("Pohon Rindang"),
  hafal:idxAdegan("Balon Udara"),khatam:idxAdegan("Pesawat"),progres:idxAdegan("Kebun Teh"),ujian:idxAdegan("Gunung Pagi"),hasil:idxAdegan("Balon Udara")};
var SARAN_BELUM=idxAdegan("Awan Lembut");
var URUT_C_LAMA=(function(){ var a=[],b=[]; ADEGAN.forEach(function(x,i){ (x.kredit?a:b).push(i); }); var baru=a.filter(function(i){ return i>15; }), lama=a.filter(function(i){ return i<=15; }); return baru.concat(lama,b); })();

/* ---------- adegan v9: kupu-kupu & burung (tanpa kepala), kereta, kendaraan ---------- */
function kupu(c,x,y,s,a,b,t){
  var f=0.35+0.65*Math.abs(Math.cos(TAU*t*3));
  c.save(); c.translate(x,y); c.scale(s,s);
  [-1,1].forEach(function(d){ c.save(); c.scale(d*f,1);
    c.fillStyle=a; c.beginPath(); c.ellipse(16,-12,18,24,-0.5,0,TAU); c.fill();
    c.fillStyle=b; c.beginPath(); c.ellipse(12,14,11,15,0.5,0,TAU); c.fill();
    c.fillStyle="rgba(255,255,255,.55)"; c.beginPath(); c.arc(20,-16,5,0,TAU); c.fill(); c.restore(); });
  c.restore();
}
function burung(c,x,y,s,t,col){
  var f=Math.sin(TAU*t*4)*0.45;
  c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle=col; c.lineWidth=5; c.lineCap="round"; c.lineJoin="round";
  c.beginPath(); c.moveTo(-34,-10-f*22); c.quadraticCurveTo(-16,-16-f*10,0,0); c.quadraticCurveTo(16,-16-f*10,34,-10-f*22); c.stroke(); c.restore();
}
function roda(c,x,y,r,t,warna){ c.fillStyle="#2B2140"; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.fillStyle=warna||"#C9C2D6"; c.beginPath(); c.arc(x,y,r*0.55,0,TAU); c.fill();
  c.strokeStyle="#2B2140"; c.lineWidth=r*0.12; var a=-TAU*t*6; c.beginPath(); for(var i=0;i<4;i++){ var q=a+i*Math.PI/2; c.moveTo(x,y); c.lineTo(x+Math.cos(q)*r*0.55,y+Math.sin(q)*r*0.55); } c.stroke(); }
function keretaX(t,s,g){ return -262*s-30+t*(CW+60+(262+190*g)*s); }
function kereta(c,x,y,s,t,o){ o=o||{};
  c.save(); c.translate(x,y); c.scale(s,s);
  var gerbong=o.gerbong||3, wb=o.warna||["#6B46A8","#F5C451","#2F6B4F"];
  for(var g=0;g<gerbong;g++){ var gx=-(g+1)*190;
    c.fillStyle=wb[(g+1)%wb.length]; rr(c,gx,-90,176,86,18); c.fill();
    c.fillStyle="rgba(255,255,255,.25)"; c.fillRect(gx,-66,176,6);
    for(var w=0;w<3;w++){ c.fillStyle=o.malam?"#FFE08A":"#DFF1FF"; rr(c,gx+16+w*54,-74,40,30,7); c.fill(); }
    roda(c,gx+40,6,18,t); roda(c,gx+136,6,18,t);
    c.fillStyle="#2B2140"; c.fillRect(gx+176,-30,14,8); }
  c.fillStyle=wb[0]; rr(c,0,-110,200,106,20); c.fill(); c.beginPath(); c.moveTo(200,-60); c.quadraticCurveTo(258,-50,262,-4); c.lineTo(200,-4); c.closePath(); c.fill();
  c.fillStyle=o.malam?"#FFE08A":"#DFF1FF"; rr(c,26,-94,70,44,9); c.fill();
  c.fillStyle="#C9A44C"; c.fillRect(0,-26,262,8);
  if(o.uap){ c.fillStyle="#3B2470"; c.fillRect(150,-150,36,44); }
  c.fillStyle="#FFF3B0"; c.beginPath(); c.arc(252,-30,10,0,TAU); c.fill();
  roda(c,50,6,22,t); roda(c,160,6,22,t);
  c.restore();
}
function mobil(c,x,y,s,t,col){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=col; c.beginPath(); c.moveTo(-120,0); c.lineTo(-120,-50); c.quadraticCurveTo(-110,-70,-80,-72); c.lineTo(-50,-110); c.quadraticCurveTo(-40,-120,-20,-120); c.lineTo(50,-120); c.quadraticCurveTo(66,-118,76,-104); c.lineTo(100,-72); c.quadraticCurveTo(128,-68,130,-40); c.lineTo(130,0); c.closePath(); c.fill();
  c.fillStyle="#DFF1FF"; c.beginPath(); c.moveTo(-40,-76); c.lineTo(-18,-108); c.lineTo(8,-108); c.lineTo(8,-76); c.closePath(); c.fill(); c.beginPath(); c.moveTo(20,-76); c.lineTo(20,-108); c.lineTo(48,-108); c.lineTo(70,-76); c.closePath(); c.fill();
  c.fillStyle="#C9A44C"; rr(c,-60,-146,140,22,6); c.fill(); c.fillStyle="#F2A7C3"; rr(c,-40,-170,60,26,6); c.fill();
  c.fillStyle="#FFF3B0"; c.beginPath(); c.arc(124,-36,8,0,TAU); c.fill();
  roda(c,-70,0,26,t); roda(c,80,0,26,t);
  c.restore();
}
function kapal(c,x,y,s,t){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle="#2B2140"; c.beginPath(); c.moveTo(-230,-40); c.lineTo(230,-40); c.lineTo(190,30); c.lineTo(-200,30); c.closePath(); c.fill();
  c.fillStyle="#C9474A"; c.fillRect(-214,-8,416,12);
  c.fillStyle="#FFFFFF"; rr(c,-150,-110,280,72,10); c.fill(); rr(c,-100,-160,170,52,10); c.fill();
  c.fillStyle="#9FC3F0"; for(var i=0;i<7;i++){ c.beginPath(); c.arc(-126+i*38,-74,9,0,TAU); c.fill(); } for(var j=0;j<4;j++){ c.beginPath(); c.arc(-74+j*38,-134,8,0,TAU); c.fill(); }
  c.fillStyle="#F5C451"; c.fillRect(70,-220,40,62); c.fillStyle="#2B2140"; c.fillRect(70,-220,40,12);
  for(var k=0;k<4;k++){ var f=(t*2+k/4)%1; c.globalAlpha=0.7*(1-f); c.fillStyle="#FFFFFF"; c.beginPath(); c.arc(90-f*120,-240-f*160,20+f*36,0,TAU); c.fill(); } c.globalAlpha=1;
  c.restore();
}
function kincir(c,x,base,s,t,col){
  c.save(); c.translate(x,base); c.scale(s,s);
  c.fillStyle=col||"#FFF6E6"; c.beginPath(); c.moveTo(-50,0); c.lineTo(-26,-260); c.lineTo(26,-260); c.lineTo(50,0); c.closePath(); c.fill();
  c.fillStyle="#C9474A"; c.beginPath(); c.moveTo(-34,-260); c.lineTo(0,-300); c.lineTo(34,-260); c.closePath(); c.fill();
  c.fillStyle="#7A4E2F"; rr(c,-14,-60,28,60,8); c.fill();
  c.save(); c.translate(0,-270); c.rotate(TAU*t*1.5);
  for(var i=0;i<4;i++){ c.rotate(Math.PI/2); c.fillStyle="#FFFFFF"; c.fillRect(-10,-190,20,180); c.strokeStyle="#C9A44C"; c.lineWidth=3; c.strokeRect(-10,-190,20,180); c.fillStyle="#E9DDFB"; c.fillRect(10,-180,38,150); }
  c.fillStyle="#4B2A7B"; c.beginPath(); c.arc(0,0,14,0,TAU); c.fill(); c.restore();
  c.restore();
}
var KUPU=(function(){ var r=acak(71), a=[]; for(var i=0;i<9;i++) a.push({x:r()*CW,y:r()*900+150,f:r(),s:0.9+r()*0.9,c:[["#F2A7C3","#F5C451"],["#B79AE0","#F2A7C3"],["#F5C451","#E58C3A"],["#9FC3F0","#B79AE0"],["#8FC8A6","#F5C451"]][i%5]}); return a; })();
var KAWANAN=(function(){ var r=acak(81), a=[]; for(var i=0;i<9;i++) a.push({dx:(r()-0.5)*260,dy:(r()-0.5)*160,f:r(),s:0.7+r()*0.6}); return a; })();
ADEGAN.push(
  {nama:"Kupu-kupu Taman",kredit:1,foot:"#6B46A8",gaya:{pos:"atas",panel:"pita"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#E9F4FF"); g.addColorStop(0.5,"#FDF2F7"); g.addColorStop(1,"#E8F5E4"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#BFE3C9"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1380); c.quadraticCurveTo(540,1290,1080,1390); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#8FC8A6"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1520); c.quadraticCurveTo(540,1440,1080,1530); c.lineTo(1080,CH); c.fill();
    for(var i=0;i<14;i++){ var bx=40+i*76, sw=Math.sin(TAU*(t+i*0.11))*12, by=1560+(i%3)*90; c.strokeStyle="#2F6B4F"; c.lineWidth=7; c.beginPath(); c.moveTo(bx,CH); c.quadraticCurveTo(bx,by+120,bx+sw,by); c.stroke(); bunga(c,bx+sw,by,30+(i%2)*10,["#F2A7C3","#B79AE0","#F5C451","#FFFFFF"][i%4]); }
    KUPU.forEach(function(k,i){ var p=(t+k.f)%1, x=((k.x+p*(CW+240))%(CW+240))-120+Math.sin(TAU*p)*60, y=900+k.y*0.55+Math.sin(TAU*(p*2+k.f))*60; kupu(c,x,y,k.s,k.c[0],k.c[1],t+k.f); });
  }},
  {nama:"Kupu-kupu Senja",kredit:1,foot:"#FFF6E6",gaya:{pos:"tengah",panel:"kaca"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#2E1858"); g.addColorStop(0.45,"#8E4FA0"); g.addColorStop(0.75,"#F08A7E"); g.addColorStop(1,"#FFC98A"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.slice(0,30).forEach(function(s){ c.globalAlpha=0.2+0.6*(0.5+0.5*Math.sin(TAU*(t*2+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y*0.7,s.r*0.7,0,TAU); c.fill(); }); c.globalAlpha=1;
    c.fillStyle="#3B1F5E"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1700); c.quadraticCurveTo(540,1620,1080,1720); c.lineTo(1080,CH); c.fill();
    KUPU.forEach(function(k,i){ var p=(t+k.f)%1, x=((k.x+p*(CW+240))%(CW+240))-120, y=k.y*1.7+Math.sin(TAU*(p*2+k.f))*80;
      c.save(); c.shadowColor="rgba(255,226,154,.9)"; c.shadowBlur=24; kupu(c,x,y,k.s*0.9,"#FFE29A","#F2A7C3",t+k.f); c.restore(); });
  }},
  {nama:"Burung Pagi",kredit:1,foot:"#6B46A8",gaya:{pos:"bawah",panel:"polos",teks:"#3B2470",sub:"#5E4C80",bayang:"rgba(255,255,255,.95)"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#9CCBFF"); g.addColorStop(0.35,"#FFE3CF"); g.addColorStop(0.6,"#FFF3E6"); g.addColorStop(1,"#F6EEFF"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFD27A"; c.beginPath(); c.arc(820,520,110,0,TAU); c.fill();
    var off=t*540; for(var k=-1;k<3;k++){ awan(c,(off%540)+k*540-80,240,1.4,"rgba(255,255,255,.92)"); }
    c.fillStyle="#C7E6D2"; c.beginPath(); c.moveTo(0,1000); c.quadraticCurveTo(300,880,620,980); c.quadraticCurveTo(860,1050,1080,960); c.lineTo(1080,1100); c.lineTo(0,1100); c.fill();
    var p=t, sk=1.4-p*1.1, cx=200+p*700, cy=820-p*520;
    c.globalAlpha=Math.min(1,p/0.12,(1-p)/0.2); KAWANAN.forEach(function(b){ burung(c,cx+b.dx*sk,cy+b.dy*sk,b.s*sk,t+b.f,"#3B2470"); });
    var p2=(t+0.5)%1, sk2=1.4-p2*1.1; c.globalAlpha=Math.min(1,p2/0.12,(1-p2)/0.2); KAWANAN.slice(0,5).forEach(function(b){ burung(c,880-p2*600+b.dx*sk2*0.8,700-p2*420+b.dy*sk2*0.8,b.s*sk2*0.8,t+b.f,"#5E4C80"); }); c.globalAlpha=1;
  }},
  {nama:"Burung Senja",kredit:1,foot:"#FFF6E6",gaya:{pos:"atas",panel:"polos",teks:"#FFFFFF",sub:"#FFE9D6",bayang:"rgba(60,20,60,.55)"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#5A2A7A"); g.addColorStop(0.35,"#C2577E"); g.addColorStop(0.58,"#FFAE73"); g.addColorStop(0.6,"#F59A6A"); g.addColorStop(0.61,"#7A4A8E"); g.addColorStop(1,"#3B2470"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFE3A0"; c.beginPath(); c.arc(540,1160,150,Math.PI,TAU); c.fill();
    c.fillStyle="rgba(255,227,160,.5)"; for(var i=0;i<8;i++){ var w=220-i*22+30*Math.sin(TAU*(t+i*0.1)); c.fillRect(540-w/2,1190+i*40,w,8); }
    var p=t; KAWANAN.forEach(function(b){ burung(c,-150+p*1400+b.dx,1320+b.dy*0.8-p*80,b.s*1.2,t+b.f,"#2B1A4A"); });
    var p2=(t+0.5)%1; KAWANAN.slice(0,4).forEach(function(b){ burung(c,1200-p2*1400+b.dx*0.6,1500+b.dy*0.5,b.s*0.8,t+b.f,"#2B1A4A"); });
    c.strokeStyle="rgba(255,255,255,.25)"; c.lineWidth=4; for(var r=0;r<5;r++){ var y0=1250+r*120; c.beginPath(); for(var x=0;x<=CW;x+=24){ var y=y0+8*Math.sin(TAU*(x/400+t+r*0.2)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
  }},
  {nama:"Kereta Lembah",kredit:1,foot:"#FFFFFF",gaya:{pos:"atas",panel:"putih"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#BFE0FF"); g.addColorStop(0.5,"#F3F8EC"); g.addColorStop(1,"#8FC8A6"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var off=t*540; for(var k=-1;k<3;k++) awan(c,(off%540)+k*540-60,1000,1.1,"rgba(255,255,255,.9)");
    c.fillStyle="#B7DDB0"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1250); c.quadraticCurveTo(300,1120,560,1230); c.quadraticCurveTo(820,1320,1080,1200); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#7FBF7A"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1640); c.quadraticCurveTo(540,1560,1080,1650); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#8B5E3C"; c.fillRect(0,1470,CW,16); c.strokeStyle="#8B5E3C"; c.lineWidth=10; for(var a=0;a<6;a++){ c.beginPath(); c.arc(90+a*180,1600,90,Math.PI,TAU); c.stroke(); c.fillRect(0+a*180+174,1478,12,160); }
    c.fillStyle="#5E3A22"; for(var s2=0;s2<CW;s2+=40) c.fillRect(s2,1484,24,6);
    c.fillStyle="#4E6A55"; c.beginPath(); c.moveTo(930,1490); c.lineTo(930,1330); c.quadraticCurveTo(1010,1260,1090,1330); c.lineTo(1090,1490); c.fill(); c.fillStyle="#2B2140"; c.beginPath(); c.moveTo(950,1490); c.lineTo(950,1360); c.quadraticCurveTo(1010,1300,1080,1360); c.lineTo(1080,1490); c.fill();
    kereta(c,keretaX(t,0.9,3),1466,0.9,t,{gerbong:3});
    c.fillStyle="#4E6A55"; c.fillRect(1000,1330,80,170);
    pohonBulat(c,120,1260,1.1,t,0); pohonBulat(c,760,1300,0.9,t,0.4);
  }},
  {nama:"Kereta Malam",kredit:1,foot:"#FFF6E6",gaya:{pos:"atas",panel:"gelap"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#120A2E"); g.addColorStop(0.6,"#2D1A5E"); g.addColorStop(1,"#4B2A7B"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.forEach(function(s){ c.globalAlpha=0.25+0.75*(0.5+0.5*Math.sin(TAU*(t*2*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,s.y*1.5+300,s.r,0,TAU); c.fill(); }); c.globalAlpha=1;
    sabit(c,820,1000,80,"#FFE29A");
    c.fillStyle="#1E1240"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1350); c.quadraticCurveTo(300,1250,600,1340); c.quadraticCurveTo(850,1400,1080,1320); c.lineTo(1080,CH); c.fill();
    for(var i=0;i<7;i++){ c.fillStyle="#FFD98A"; c.globalAlpha=0.6+0.4*Math.sin(TAU*(t+i*0.13)); c.fillRect(60+i*150,1420+(i%2)*30,14,18); } c.globalAlpha=1;
    c.fillStyle="#2B1A4A"; c.fillRect(0,1600,CW,14);
    c.save(); c.shadowColor="rgba(255,224,138,.8)"; c.shadowBlur=30; kereta(c,keretaX(t,0.95,4),1596,0.95,t,{gerbong:4,malam:1,warna:["#4B2A7B","#6B46A8","#3B2470"]}); c.restore();
    c.fillStyle="#140C30"; c.fillRect(0,1640,CW,280);
  }},
  {nama:"Kereta Uap",kredit:1,foot:"#FFFFFF",gaya:{pos:"atas",panel:"pita"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFE3C7"); g.addColorStop(0.5,"#E9E0FF"); g.addColorStop(1,"#C5DDB8"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    [["#B7A6DE",1150],["#9584C9",1250]].forEach(function(l,i){ c.fillStyle=l[0]; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,l[1]+40); for(var x=0;x<=CW;x+=60) c.lineTo(x,l[1]-Math.abs(Math.sin(x/(240-i*40)+i))*240); c.lineTo(CW,CH); c.closePath(); c.fill(); });
    c.fillStyle="#FFFFFF"; [[300,920],[700,960]].forEach(function(p){ c.beginPath(); c.moveTo(p[0]-60,p[1]+80); c.lineTo(p[0],p[1]); c.lineTo(p[0]+60,p[1]+80); c.closePath(); c.fill(); });
    c.fillStyle="#8FB37A"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1500); c.quadraticCurveTo(540,1430,1080,1510); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#5E3A22"; c.fillRect(0,1560,CW,12);
    var kx=keretaX(t,0.9,3);
    for(var k=0;k<8;k++){ var f=(t*3+k/8)%1; c.globalAlpha=0.75*(1-f); c.fillStyle="#FFFFFF"; c.beginPath(); c.arc(kx+0.9*168-f*260,1560-0.9*150-f*300,24+f*60,0,TAU); c.fill(); } c.globalAlpha=1;
    kereta(c,kx,1556,0.9,t,{gerbong:3,uap:1,warna:["#2F6B4F","#C9474A","#F5C451"]});
    for(var p=0;p<9;p++) cemara(c,40+p*130,1740+(p%2)*30,1,"#2F5A47");
  }},
  {nama:"Mobil Pantai",kredit:1,foot:"#6B46A8",gaya:{pos:"atas",panel:"putih"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#9FD0FF"); g.addColorStop(0.5,"#E3F1FF"); g.addColorStop(0.55,"#5BB4E5"); g.addColorStop(0.68,"#2A78B8"); g.addColorStop(0.7,"#F6DDB0"); g.addColorStop(1,"#EFC98E"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#FFE08A"; c.beginPath(); c.arc(860,880,90,0,TAU); c.fill();
    c.strokeStyle="rgba(255,255,255,.55)"; c.lineWidth=5; for(var r=0;r<4;r++){ var y0=1080+r*60; c.beginPath(); for(var x=0;x<=CW;x+=20){ var y=y0+8*Math.sin(TAU*(x/360+t+r*0.2)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
    c.fillStyle="#8B8197"; c.fillRect(0,1520,CW,110); c.fillStyle="#FFFFFF"; for(var d=0;d<CW+200;d+=200) c.fillRect(((d-t*400)%1200+1200)%1200-100,1570,100,10);
    kurma(c,140,1500,360,40,t,0); kurma(c,960,1520,320,-30,t,0.5);
    mobil(c,-200+t*1500,1610,1.1,t,"#6B46A8");
  }},
  {nama:"Sepeda Taman",kredit:1,foot:"#6B46A8",gaya:{pos:"atas",panel:"pita"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#FFF1DE"); g.addColorStop(0.5,"#F6EEFF"); g.addColorStop(1,"#CFE8D4"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#BFE3C9"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1380); c.quadraticCurveTo(540,1300,1080,1390); c.lineTo(1080,CH); c.fill();
    c.fillStyle="#E8D9C0"; c.beginPath(); c.moveTo(0,1700); c.quadraticCurveTo(540,1600,1080,1680); c.lineTo(1080,1760); c.quadraticCurveTo(540,1690,0,1790); c.fill();
    pohonBulat(c,200,1420,2.2,t,0); pohonBulat(c,900,1430,1.8,t,0.4);
    var bx=600, by=1650;
    c.strokeStyle="#4B2A7B"; c.lineWidth=12; c.lineCap="round"; c.lineJoin="round";
    c.beginPath(); c.moveTo(bx-110,by); c.lineTo(bx-30,by-110); c.lineTo(bx+70,by-110); c.lineTo(bx+110,by); c.moveTo(bx-30,by-110); c.lineTo(bx+10,by); c.lineTo(bx+70,by-110); c.moveTo(bx+70,by-110); c.lineTo(bx+60,by-150); c.lineTo(bx+100,by-160); c.moveTo(bx-30,by-110); c.lineTo(bx-40,by-140); c.stroke();
    c.fillStyle="#2B2140"; rr(c,bx-70,by-152,60,16,8); c.fill();
    c.fillStyle="#F2A7C3"; rr(c,bx+86,by-120,70,46,10); c.fill(); bunga(c,bx+110,by-130,18,"#FFFFFF"); bunga(c,bx+136,by-128,16,"#F5C451");
    [[bx-110,by],[bx+110,by]].forEach(function(w){ c.strokeStyle="#2B2140"; c.lineWidth=10; c.beginPath(); c.arc(w[0],w[1],62,0,TAU); c.stroke(); c.lineWidth=3; for(var i=0;i<8;i++){ var q=i*Math.PI/4; c.beginPath(); c.moveTo(w[0],w[1]); c.lineTo(w[0]+Math.cos(q)*58,w[1]+Math.sin(q)*58); c.stroke(); } });
    [0.1,0.4,0.7].forEach(function(f,i){ var p=(t+f)%1; daun(c,300+i*230+Math.sin(TAU*(p+f))*40,900+p*700,54,TAU*p,["#E58C3A","#F5C451","#8FC8A6"][i],"rgba(255,255,255,.5)"); });
  }},
  {nama:"Kapal Laut",kredit:1,foot:"#FFFFFF",gaya:{pos:"atas",panel:"polos",teks:"#1D3E6E",sub:"#3D5A85",bayang:"rgba(255,255,255,.95)"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#CFE8FF"); g.addColorStop(0.58,"#FFF1E3"); g.addColorStop(0.6,"#5BB4E5"); g.addColorStop(1,"#1D5D96"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var off=t*540; for(var k=-1;k<3;k++) awan(c,(off%540)+k*540-60,1000,1.2,"rgba(255,255,255,.9)");
    c.fillStyle="#9584C9"; c.beginPath(); c.moveTo(0,1152); c.quadraticCurveTo(200,1060,420,1152); c.fill();
    kapal(c,-260+t*1600,1250+6*Math.sin(TAU*2*t),1,t);
    c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=5; for(var r=0;r<7;r++){ var y0=1300+r*80; c.beginPath(); for(var x=0;x<=CW;x+=20){ var y=y0+10*Math.sin(TAU*(x/420+t+r*0.15)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
  }},
  {nama:"Perahu Sungai",kredit:1,foot:"#FFFFFF",gaya:{pos:"atas",panel:"putih"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#E3F4FF"); g.addColorStop(0.55,"#E8F6E8"); g.addColorStop(1,"#6FAE8E"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    c.fillStyle="#6FAE5E"; c.beginPath(); c.moveTo(0,1180); c.quadraticCurveTo(540,1100,1080,1190); c.lineTo(1080,1320); c.lineTo(0,1320); c.fill();
    var rg=c.createLinearGradient(0,1300,0,CH); rg.addColorStop(0,"#7CC0E6"); rg.addColorStop(1,"#4A90C8"); c.fillStyle=rg; c.fillRect(0,1300,CW,620);
    c.fillStyle="#6FAE5E"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1760); c.quadraticCurveTo(540,1700,1080,1780); c.lineTo(1080,CH); c.fill();
    pohonBulat(c,160,1200,1.3,t,0); pohonBulat(c,420,1170,1,t,0.3); pohonBulat(c,900,1210,1.4,t,0.6);
    var px=-150+t*1400, py=1520+6*Math.sin(TAU*2*t);
    c.fillStyle="#8B5E3C"; c.beginPath(); c.moveTo(px-120,py-20); c.quadraticCurveTo(px,py+40,px+120,py-20); c.lineTo(px+90,py-30); c.lineTo(px-90,py-30); c.closePath(); c.fill();
    c.fillStyle="#F5C451"; c.beginPath(); c.moveTo(px-60,py-30); c.quadraticCurveTo(px,py-110,px+60,py-30); c.closePath(); c.fill();
    c.strokeStyle="#5E3A22"; c.lineWidth=6; c.beginPath(); c.moveTo(px+40,py-60); c.lineTo(px+130,py+30); c.stroke();
    c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=4; for(var r=0;r<5;r++){ var y0=1360+r*80; c.beginPath(); for(var x=0;x<=CW;x+=24){ var y=y0+6*Math.sin(TAU*(x/300+t+r*0.2)); if(x===0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke(); }
    for(var w=0;w<3;w++){ var f=(t*2+w/3)%1; c.globalAlpha=0.6*(1-f); c.strokeStyle="#FFFFFF"; c.beginPath(); c.ellipse(px-100-f*200,py,20+f*80,6+f*14,0,0,TAU); c.stroke(); } c.globalAlpha=1;
  }},
  {nama:"Helikopter",kredit:1,foot:"#6B46A8",gaya:{pos:"bawah",panel:"gelap"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#8EC5FF"); g.addColorStop(0.5,"#DDEBFF"); g.addColorStop(1,"#F1EAFB"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var off=t*540; for(var k=-1;k<3;k++){ awan(c,(off%540)+k*540-60,300,1.5,"rgba(255,255,255,.92)"); awan(c,((-off%540)+540)%540+k*540,700,1.2,"rgba(255,255,255,.88)"); }
    var hx=540+200*Math.sin(TAU*t), hy=480+40*Math.sin(TAU*2*t);
    c.save(); c.translate(hx,hy); c.rotate(0.08*Math.cos(TAU*t));
    c.fillStyle="#F5C451"; c.beginPath(); c.ellipse(0,0,110,68,0,0,TAU); c.fill(); c.fillRect(60,-16,170,24); c.beginPath(); c.moveTo(220,-16); c.lineTo(250,-70); c.lineTo(262,-70); c.lineTo(240,8); c.closePath(); c.fill();
    c.fillStyle="#DFF1FF"; c.beginPath(); c.ellipse(-40,-10,52,40,0,0,TAU); c.fill();
    c.fillStyle="#4B2A7B"; c.fillRect(-6,-92,12,26); c.strokeStyle="#4B2A7B"; c.lineWidth=8; c.beginPath(); c.moveTo(-80,90); c.lineTo(80,90); c.moveTo(-50,66); c.lineTo(-50,90); c.moveTo(50,66); c.lineTo(50,90); c.stroke();
    var bl=Math.cos(TAU*t*12); c.fillStyle="rgba(75,42,123,.7)"; c.fillRect(-230*Math.abs(bl)-10,-98,460*Math.abs(bl)+20,8);
    c.save(); c.translate(250,-60); c.rotate(TAU*t*12); c.fillRect(-36,-4,72,8); c.restore();
    c.restore();
  }},
  {nama:"Roket ke Bintang",kredit:1,foot:"#FFF6E6",gaya:{pos:"bawah",panel:"kaca"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#0B0A2A"); g.addColorStop(0.6,"#2D1A5E"); g.addColorStop(1,"#5A3C93"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    BINTANG.forEach(function(s){ var y=(s.y*2.4+t*300)%1920; c.globalAlpha=0.25+0.75*(0.5+0.5*Math.sin(TAU*(t*2*s.k+s.f))); c.fillStyle="#FFF6DA"; c.beginPath(); c.arc(s.x,y,s.r,0,TAU); c.fill(); }); c.globalAlpha=1;
    c.fillStyle="#C9A44C"; c.beginPath(); c.arc(220,260,70,0,TAU); c.fill(); c.strokeStyle="rgba(255,226,154,.6)"; c.lineWidth=8; c.beginPath(); c.ellipse(220,260,120,30,-0.3,0,TAU); c.stroke();
    var rx=700, ry=1050-t*200+0*0; ry=760+30*Math.sin(TAU*t);
    c.save(); c.translate(rx,ry); c.rotate(0.35);
    var fl=0.8+0.2*Math.sin(TAU*t*8); var fg=c.createLinearGradient(0,120,0,120+200*fl); fg.addColorStop(0,"#FFF3B0"); fg.addColorStop(0.5,"#F5A54A"); fg.addColorStop(1,"rgba(229,140,122,0)"); c.fillStyle=fg; c.beginPath(); c.moveTo(-36,120); c.quadraticCurveTo(0,120+260*fl,36,120); c.closePath(); c.fill();
    c.fillStyle="#FFFFFF"; c.beginPath(); c.moveTo(0,-170); c.quadraticCurveTo(70,-90,60,120); c.lineTo(-60,120); c.quadraticCurveTo(-70,-90,0,-170); c.fill();
    c.fillStyle="#6B46A8"; c.beginPath(); c.moveTo(0,-170); c.quadraticCurveTo(40,-130,46,-90); c.lineTo(-46,-90); c.quadraticCurveTo(-40,-130,0,-170); c.fill();
    c.fillStyle="#9FC3F0"; c.beginPath(); c.arc(0,-20,30,0,TAU); c.fill(); c.strokeStyle="#C9A44C"; c.lineWidth=8; c.stroke();
    c.fillStyle="#C9474A"; [-1,1].forEach(function(d){ c.beginPath(); c.moveTo(d*56,60); c.lineTo(d*110,150); c.lineTo(d*56,120); c.closePath(); c.fill(); });
    c.restore();
  }},
  {nama:"Kincir Angin",kredit:1,foot:"#FFFFFF",gaya:{pos:"atas",panel:"putih"},gbr:function(c,t){
    var g=c.createLinearGradient(0,0,0,CH); g.addColorStop(0,"#CFE6FF"); g.addColorStop(0.5,"#FFF1DE"); g.addColorStop(1,"#C7E3A6"); c.fillStyle=g; c.fillRect(0,0,CW,CH);
    var off=t*540; for(var k=-1;k<3;k++) awan(c,(off%540)+k*540-60,980,1.1,"rgba(255,255,255,.9)");
    c.fillStyle="#BFDC9A"; c.beginPath(); c.moveTo(0,CH); c.lineTo(0,1450); c.quadraticCurveTo(540,1380,1080,1460); c.lineTo(1080,CH); c.fill();
    kincir(c,300,1470,1,t); kincir(c,820,1500,0.7,t+0.2,"#F3E6C2");
    for(var r=0;r<7;r++){ var y=1560+r*52; c.fillStyle=r%2?"#9CC977":"#B4D68E"; c.fillRect(0,y,CW,52);
      c.strokeStyle="#6E9F4E"; c.lineWidth=3; for(var x=10;x<CW;x+=36){ var sw=Math.sin(TAU*(t+x/600))*5; c.beginPath(); c.moveTo(x,y+48); c.lineTo(x+sw,y+10); c.stroke(); } }
  }}
);

/* gaya teks untuk template lama */
function setGaya(n,g){ ADEGAN[idxAdegan(n)].gaya=g; }
setGaya("Aurora",{pos:"bawah",panel:"kaca"}); setGaya("Bintang Jatuh",{pos:"tengah",panel:"polos",teks:"#FFFFFF",sub:"#E9DDFB",bayang:"rgba(10,5,40,.65)"});
setGaya("Laut Biru",{pos:"bawah",panel:"kaca"}); setGaya("Mercusuar",{pos:"bawah",panel:"gelap"}); setGaya("Danau Tenang",{pos:"bawah",panel:"gelap"});
setGaya("Gunung Pagi",{pos:"bawah",panel:"pita"}); setGaya("Balon Udara",{pos:"bawah",panel:"pita"}); setGaya("Pohon Rindang",{pos:"bawah",panel:"pita"}); setGaya("Kebun Teh",{pos:"bawah",panel:"pita"});
SARAN={pagi:idxAdegan("Pagi Cerah"),sore:idxAdegan("Danau Tenang"),petang:idxAdegan("Burung Senja"),malam:idxAdegan("Kereta Malam"),setoran:idxAdegan("Pohon Rindang"),
  hafal:idxAdegan("Kupu-kupu Taman"),khatam:idxAdegan("Balon Udara"),progres:idxAdegan("Kereta Lembah"),ujian:idxAdegan("Gunung Pagi"),hasil:idxAdegan("Pesawat")};
SARAN_BELUM=idxAdegan("Awan Lembut");
var URUT_C=(function(){ var u=[],w=[],o=[];
  ADEGAN.forEach(function(x,i){ if(x.kredit && i>=26) u.push(i); }); ADEGAN.forEach(function(x,i){ if(x.kredit && i>=16 && i<26) u.push(i); }); ADEGAN.forEach(function(x,i){ if(x.kredit && i<16) u.push(i); });
  ADEGAN.forEach(function(x,i){ if(!x.kredit) w.push(i); });
  while(w.length||u.length){ if(w.length) o.push(w.shift()); if(w.length) o.push(w.shift()); if(u.length) o.push(u.shift()); }
  return o; })();
function acakPutih(){ var w=[]; ADEGAN.forEach(function(x,i){ if(!x.kredit) w.push(i); }); return w[Math.floor(Math.random()*w.length)]; }



/* ---------- GIF (tanpa pustaka) ---------- */
var LZK=null, LZG=null, lzGen=0;
function buatGIF(onProg){
  var gw=432, gh=768, N=64, delay=12;
  var oc=document.createElement("canvas"); oc.width=gw; oc.height=gh; var ox=oc.getContext("2d");
  function frame(i){ gambarC(ox,i/N,gw/CW); return ox.getImageData(0,0,gw,gh).data; }
  if(!LZK){ LZK=new Int32Array(4096*256); LZG=new Int32Array(4096*256); }
  var cnt=new Uint32Array(32768), sr=new Float64Array(32768), sg=new Float64Array(32768), sb=new Float64Array(32768);
  [20,36,52].forEach(function(i){ var d=frame(i); for(var p=0;p<d.length;p+=8){ var k=(d[p]>>3)<<10|(d[p+1]>>3)<<5|(d[p+2]>>3); cnt[k]++; sr[k]+=d[p]; sg[k]+=d[p+1]; sb[k]+=d[p+2]; } });
  var keys=[]; for(var k=0;k<32768;k++) if(cnt[k]) keys.push(k);
  keys.sort(function(a,b){ return cnt[b]-cnt[a]; }); keys=keys.slice(0,256);
  var np=keys.length, pal=new Uint8Array(768), pr=[], pg=[], pb=[];
  keys.forEach(function(k,i){ pr[i]=pal[i*3]=Math.round(sr[k]/cnt[k]); pg[i]=pal[i*3+1]=Math.round(sg[k]/cnt[k]); pb[i]=pal[i*3+2]=Math.round(sb[k]/cnt[k]); });
  var peta=new Uint8Array(32768);
  for(var q=0;q<32768;q++){ var r=((q>>10)&31)*8+4, g=((q>>5)&31)*8+4, b=(q&31)*8+4, best=0, bd=1e9;
    for(var j=0;j<np;j++){ var dr=r-pr[j], dg=g-pg[j], db=b-pb[j], dd=dr*dr*2+dg*dg*4+db*db*3; if(dd<bd){ bd=dd; best=j; } } peta[q]=best; }
  var buf=new Uint8Array(1<<21), len=0;
  function B(x){ if(len>=buf.length){ var n=new Uint8Array(buf.length*2); n.set(buf); buf=n; } buf[len++]=x; }
  function W16(x){ B(x&255); B((x>>8)&255); }
  "GIF89a".split("").forEach(function(ch){ B(ch.charCodeAt(0)); });
  W16(gw); W16(gh); B(0xF7); B(0); B(0); for(var z=0;z<768;z++) B(pal[z]);
  [0x21,0xFF,0x0B].forEach(B); "NETSCAPE2.0".split("").forEach(function(ch){ B(ch.charCodeAt(0)); }); [3,1,0,0,0].forEach(B);
  function lzw(idx){
    var minC=8, clear=256, eoi=257, size=9, next=258, gen=++lzGen, blk=new Uint8Array(255), bl=0, acc=0, nb=0;
    function outB(x){ blk[bl++]=x; if(bl===255){ B(255); for(var i=0;i<255;i++) B(blk[i]); bl=0; } }
    function emit(code){ acc|=code<<nb; nb+=size; while(nb>=8){ outB(acc&255); acc>>>=8; nb-=8; } }
    B(minC); emit(clear);
    var pre=idx[0];
    for(var i=1;i<idx.length;i++){ var kk=idx[i], key=(pre<<8)|kk;
      if(LZG[key]===gen){ pre=LZK[key]; continue; }
      emit(pre);
      if(next===4096){ emit(clear); next=eoi+1; size=minC+1; gen=++lzGen; }
      else { if(next>=(1<<size)) size++; LZK[key]=next++; LZG[key]=gen; }
      pre=kk; }
    emit(pre); emit(eoi); if(nb>0) outB(acc&255);
    if(bl){ B(bl); for(var x=0;x<bl;x++) B(blk[x]); } B(0);
  }
  return new Promise(function(res){
    var i=0;
    function langkah(){
      if(i>=N){ B(0x3B); res(new Blob([buf.subarray(0,len)],{type:"image/gif"})); return; }
      var d=frame(i), idx=new Uint8Array(gw*gh);
      for(var p=0,o=0;o<idx.length;p+=4,o++) idx[o]=peta[(d[p]>>3)<<10|(d[p+1]>>3)<<5|(d[p+2]>>3)];
      [0x21,0xF9,4,0x04,delay&255,delay>>8,0,0].forEach(B);
      B(0x2C); W16(0); W16(0); W16(gw); W16(gh); B(0);
      lzw(idx); i++; if(onProg) onProg(i/N); setTimeout(langkah,0);
    }
    setTimeout(langkah,0);
  });
}


/* ---------- premium ---------- */
var KODE_PRO = ["SEFGQUxBTkJBUk9LQUg=","QUtISVJBVEtFS0FM"]; /* kode premium (base64). Minta Claude untuk mengganti kode. */
var proMem=false;
function pro(){ if(proMem) return true; try{ return localStorage.getItem(KUNCI+"_pro")==="1"; }catch(e){ return false; } }
function cekKode(k){ try{ var x=k.toUpperCase().replace(/[^A-Z0-9]/g,""); for(var i=0;i<KODE_PRO.length;i++) if(x===atob(KODE_PRO[i])) return true; return false; }catch(e){ return false; } }
function lembagaAktif(){ return pro()?D.lembaga.trim():""; }
function kreditFormal(){ return !(pro() && D.hideKredit); }
function kreditKartu(A){ return !!A.kredit && !(pro() && D.hideKredit); }
var LINK_BELI="https://wa.me/6287702009035?text="+encodeURIComponent("Assalamu'alaikum, saya ingin menghapus tulisan hurufa.com di StatusHafalan (Rp5.000).");

/* ---------- markup ---------- */
function seg(nama,opsi,kls){ return '<div class="sh-seg '+(kls||"")+'" data-seg="'+nama+'">'+opsi.map(function(o){ return '<button type="button" data-v="'+o[0]+'"'+(o[2]?' data-m="'+o[2]+'"':'')+'>'+o[1]+'</button>'; }).join("")+'</div>'; }
function produk(p){ return '<div class="sh-pr"><span class="sh-pi">'+IK[p.ikon]+'</span><b>'+esc(p.nama)+'</b><a href="'+p.url+'" target="_blank" rel="noopener nofollow sponsored">'+esc(p.tombol)+'</a></div>'; }
var IK_F='<svg viewBox="0 0 64 64"><rect x="6" y="12" width="52" height="40" rx="5" fill="#fff" stroke="#C9A44C" stroke-width="3"/><rect x="11" y="17" width="42" height="30" rx="3" fill="none" stroke="#4B2A7B" stroke-width="1.6"/><rect x="20" y="22" width="24" height="4" rx="2" fill="#4B2A7B"/><rect x="16" y="30" width="32" height="5" rx="2.5" fill="#6B46A8"/><circle cx="32" cy="43" r="5" fill="#C9A44C"/></svg>';
var IK_C='<svg viewBox="0 0 64 64"><rect x="17" y="4" width="30" height="56" rx="7" fill="#4B2A7B"/><rect x="20" y="9" width="24" height="44" rx="4" fill="#FFD8C2"/><circle cx="32" cy="20" r="6" fill="#FFC24D"/><path d="M20 30q6-5 12 0t12 0v23H20z" fill="#8FC8A6"/><rect x="23" y="34" width="18" height="15" rx="3" fill="#fff"/><rect x="26" y="38" width="12" height="2.5" rx="1" fill="#6B46A8"/><rect x="27" y="43" width="10" height="2.5" rx="1" fill="#2F6B4F"/></svg>';
var IK_KUNCI='<svg viewBox="0 0 24 24" width="18" height="18"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="#2F6B4F"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="#2F6B4F" stroke-width="2.4"/><circle cx="12" cy="15" r="1.8" fill="#E6F2EA"/></svg>';
var IK_GEMBOK='<svg viewBox="0 0 24 24" width="14" height="14"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="#4B2A7B"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="#4B2A7B" stroke-width="2.6"/></svg>';
var ALAT_HTML='<div class="sh-alat"><h3 class="sh-h3">Alat Hurufa</h3>'+ALAT.map(function(a){ return '<div class="sh-al'+(a[2]?' on':'')+'"><span class="sh-ali">'+a[0].charAt(0)+'</span><b>'+a[0]+'<small>'+a[1]+(a[2]?'':' &middot; Segera hadir')+'</small></b>'+(a[2]?'<span class="sh-tag">Dibuka</span>':'<button class="sh-kab" data-a="kabariAlat">Kabari saya</button>')+'</div>'; }).join('')+'</div>';
function langkah(){ return '<div class="sh-steps"></div>'; }
function navi(tl){ return '<div class="sh-navwrap">'+(tl?'<button class="sh-tlbtn" data-a="tlBuka"></button>':'')+'<div class="sh-nav"><button class="sh-btn sh-2" data-a="mundur">Kembali</button><button class="sh-btn" data-a="maju">Lanjut</button></div></div>'; }
var html =
'<div class="sh-wrap">'+
 '<div class="sh-top"><div class="sh-logo">StatusHafalan<small>by HURUFA</small></div>'+
  '<button class="sh-ic" data-a="suara" aria-label="Suara"></button><button class="sh-ic" data-a="fs" aria-label="Layar penuh">'+IK.fs+'</button><button class="sh-ic sh-hide" data-a="keluar" aria-label="Keluar">'+IK.x+'</button></div>'+
 '<div class="sh-modebar sh-hide">'+seg("modeSw",[["f","Sertifikat Formal"],["c","Kartu Status"]])+'</div>'+
 /* 0 pembuka */
 '<div data-pg="0" class="sh-pg"><div class="sh-hero">'+ILU+'<h1>StatusHafalan</h1><div class="sh-by">by Hurufa</div>'+
  '<p class="sh-slogan"><b>Apresiasi hafalan anak:</b><br>sertifikat siap cetak atau<br>kartu status indah untuk dibagikan.</p>'+
  '<p class="sh-slogan2">Bagikan untuk saling menyemangati, berlomba dalam kebaikan.</p>'+
  '<div class="sh-pilih"><button data-a="modeF">'+IK_F+'<b>Sertifikat Formal</b><small>A4, siap cetak</small></button>'+
  '<button class="sh-utama" data-a="modeC">'+IK_C+'<b>Kartu Status</b><small>Bergerak, bisa GIF</small></button></div>'+
  '<button class="sh-link sh-hide" data-a="lanjut">Lanjutkan data terakhir</button>'+
  '<div class="sh-pasangwrap"><button class="sh-pasang sh-oranye" data-a="pasang">Pasang StatusHafalan<br>di layar utama HP</button><div class="sh-pasang-ket">agar mudah dipakai lagi</div></div>'+
  ALAT_HTML+
  '<p style="font-size:13px">Catat, apresiasi, dan jaga perjalanan hafalan Al-Qur\'an.</p></div></div>'+
 /* 1 identitas */
 '<div data-pg="1" class="sh-hide">'+langkah()+'<div class="sh-card">'+
  '<h2>Identitas Anak</h2><div class="sh-sub"><span data-langkah></span> &middot; <span data-m="f">Sertifikat Formal</span><span data-m="c">Kartu Status</span></div>'+
  '<div class="sh-aman">'+IK_KUNCI+'<span>Data hanya disimpan di perangkat ini. Hurufa tidak menyimpan data pribadi anak.</span></div>'+
  '<div data-m="c"><label class="sh-l">Nama di kartu</label>'+seg("sapaC",[["lengkap","Nama lengkap"],["ayah","Nama + ayah"],["panggilan","Nama panggilan"],["inisial","Inisial"],["tanpa","Tanpa nama"]])+
   '<div data-box="cNama"><label class="sh-l">Nama lengkap anak</label><input data-f="nama" maxlength="60" placeholder="Contoh: Salma Aulia"></div>'+
   '<div data-box="cAyah"><label class="sh-l">Nama ayah</label><input data-f="ayah" maxlength="50" placeholder="Contoh: Ahmad"></div>'+
   '<div data-box="pgl"><label class="sh-l">Nama panggilan anak</label><input data-f="panggilan" maxlength="30" placeholder="Contoh: Salma"></div>'+
   '<div class="sh-sub" data-n="contohSapa" style="margin:8px 0 0"></div>'+
   '<div class="sh-sub" style="margin:4px 0 0">Tidak ada kolom foto.</div></div>'+
  '<div data-m="f"><label class="sh-l">Nama lengkap anak</label><input data-f="nama" maxlength="60" placeholder="Contoh: Salma Aulia"></div>'+
  '<label class="sh-l">Jenis kelamin</label>'+seg("jk",[["L","Laki-laki"],["P","Perempuan"]])+
  '<div data-m="f"><label class="sh-l">Sapaan</label>'+seg("ananda",[["0","Nama saja"],["1","Pakai &ldquo;Ananda&rdquo;"]])+'</div>'+
  '<div data-m="f"><label class="sh-l">Nama ayah/wali <em>(opsional, untuk bin/binti)</em></label><input data-f="ayah" maxlength="50" placeholder="Contoh: Ahmad">'+
  '<label class="sh-l">Nama ibu <em>(opsional)</em></label><input data-f="ibu" maxlength="50">'+
  '<label class="sh-l">Nama lembaga/TPQ <em>(opsional)</em></label><input data-f="lembaga" maxlength="60" placeholder="Contoh: TPQ Al-Hikmah">'+
  '<label class="sh-l">Kota <em>(opsional)</em></label><input data-f="kota" maxlength="40"></div>'+
  '<div class="sh-err" data-err="1"></div></div>'+navi(0)+'</div>'+
 /* 2 kegiatan (kartu) */
 '<div data-pg="2" class="sh-hide">'+langkah()+'<div class="sh-card" data-kartukeg>'+
  '<h2>Kegiatan</h2><div class="sh-sub"><span data-langkah></span>. Kabar apa yang ingin dibagikan?</div>'+
  seg("keg",KEGIATAN.map(function(k){ return [k[0],k[1]]; }))+
  '<div data-box="tgt"><label class="sh-l">Target hafalan</label><select data-f="tgtJuz">'+(function(){ var o=''; for(var j=30;j>=1;j--) o+='<option value="'+j+'">Juz '+j+'</option>'; return o; })()+'</select>'+
  '<label class="sh-l">Status target</label>'+seg("tgtStatus",[["belum","Belum mulai"],["sedang","Sedang menghafal"],["hafal","Sudah hafal"],["mutqin","Mutqin"]])+
  '<div class="sh-sub" data-n="prog" style="margin:8px 0 0"></div></div>'+
  '<div data-box="ujian"><label class="sh-l">Jenis ujian</label>'+seg("ujJenis",JENIS_UJIAN.map(function(j){ return [j[0],j[0]]; }),"sh-3")+
  '<div data-box="hasil"><label class="sh-l">Hasil</label>'+seg("ujHasil",[["lulus","Lulus"],["belum","Belum lulus"]])+
  '<div data-box="pred"><label class="sh-l">Predikat</label>'+seg("predikat",[["Mumtaz","Mumtaz"],["Jayyid Jiddan","Jayyid Jiddan"],["Jayyid","Jayyid"],["","Tanpa predikat"]])+'</div></div></div>'+
  '</div>'+navi(0)+'</div>'+
 /* 3 hafalan */
 '<div data-pg="3" class="sh-hide">'+langkah()+'<div class="sh-card">'+
  '<div class="sh-judulrow"><h2 data-n="judulHafal">Hafalan</h2><button class="sh-ganti" data-a="gantiKeg" data-m="c">Ganti kegiatan</button></div><div class="sh-sub"><span data-langkah></span>. <span data-m="f">Pilih hanya yang sudah benar-benar dihafal.</span><span data-m="c" data-n="ingat"></span></div>'+
  '<div class="sh-stick">'+seg("jenis",[["surah","Hafalan Surah"],["juz","Hafalan Juz"],["target","Target Tercapai","f"],["tahfizh","Pencapaian Tahfizh","f"]])+
   '<div data-box="cari" style="margin-top:8px"><input data-a="cari" placeholder="Cari surah, misal: Mulk"></div>'+
   '<div class="sh-jml" data-box="jml"><span>Dipilih: <b data-n="pil">0</b></span><button data-a="hapusPil">Hapus pilihan</button></div></div>'+
  '<div data-box="surah"><div data-list="surah"></div></div>'+
  '<div data-box="juz" style="margin-top:6px"><div class="sh-juz" data-list="juz"></div></div>'+
  '<div data-box="teks" style="margin-top:6px"><label class="sh-l" data-lbl="teks">Target yang sudah tercapai</label>'+
   '<textarea data-f="target" rows="3" maxlength="140"></textarea><div class="sh-sub" style="margin:6px 0 0">Tuliskan capaian yang sudah selesai, bukan rencana.</div></div>'+
  '<div data-m="f"><label class="sh-l">Predikat <em>(opsional, bila hasil ujian)</em></label>'+seg("predF",[["","Tanpa"],["Mumtaz","Mumtaz"],["Jayyid Jiddan","Jayyid Jiddan"],["Jayyid","Jayyid"]])+'</div>'+
  '<div class="sh-err" data-err="2"></div></div>'+navi(1)+'</div>'+
 /* 4 kalimat (kartu) / penerbit (formal) */
 '<div data-pg="4" class="sh-hide">'+langkah()+
  '<div class="sh-card" data-m="f">'+
  '<h2>Pemberi Apresiasi</h2><div class="sh-sub"><span data-langkah></span></div>'+
  '<label class="sh-l">Nama orang tua/guru/pembimbing</label><input data-f="penerbit" maxlength="50" placeholder="Contoh: Ummu Salma">'+
  '<label class="sh-l">Peran</label><input data-f="peran" maxlength="30" list="sh-peran"><datalist id="sh-peran">'+PERAN.map(function(p){return '<option value="'+p+'">';}).join("")+'</datalist>'+
  '<label class="sh-l">Tanggal pencapaian</label><input type="date" data-f="tgl">'+
  '<div data-box="kal"><label class="sh-l">Tampilkan tanggal</label>'+seg("kal",[["m","Masehi"],["h","Hijriah"],["mh","Keduanya"]],"sh-3")+
  '<div class="sh-geser" data-box="hs"><button data-a="hs-">-</button><b data-n="hijri">-</b><button data-a="hs+">+</button></div>'+
  '<div class="sh-sub" style="margin:4px 0 0" data-box="hs2">Geser 1 hari bila tanggal Hijriah berbeda dengan kalender setempat.</div></div>'+
  '<label class="sh-l">Nomor sertifikat <em>(kosongkan bila tidak perlu)</em></label><div class="sh-row"><input data-f="nomor" maxlength="30"><button class="sh-btn sh-2 sh-kecil" data-a="nomor">Acak</button></div>'+
  '</div>'+
  '<div class="sh-card" data-m="c">'+
  '<h2>Kalimat</h2><div class="sh-sub"><span data-langkah></span></div>'+
  '<label class="sh-l">Pembuka</label>'+seg("pembuka",PEMBUKA.map(function(p){ return [p,p]; }),"sh-3")+
  '<label class="sh-l">Pilihan ungkapan</label><div class="sh-varian" data-varian></div>'+
  '<label class="sh-l">Kalimat setelah nama <em>(boleh diedit)</em></label><textarea data-f="kalimat" rows="4" maxlength="200"></textarea>'+
  '<button class="sh-link" data-a="auto" style="padding:8px">Kembalikan kalimat otomatis</button>'+
  '<label class="sh-l">Pilihan doa <em>(tampil kecil di bawah nama surat)</em></label><div class="sh-varian sh-doalist" data-doalist></div>'+
  '</div>'+navi(0)+'</div>'+
 /* 5 tampilan (kartu) */
 '<div data-pg="5" class="sh-hide">'+langkah()+'<div class="sh-card">'+
  '<h2>Tampilan</h2><div class="sh-sub"><span data-langkah></span></div>'+
  '<label class="sh-l">Tulisan Arab Baarakallaahu</label>'+seg("doa",[["1","Tampilkan"],["0","Sembunyikan"]])+
  '<label class="sh-l">Animasi teks</label>'+seg("animOn",[["1","Animasikan teks"],["0","Teks diam"]])+
  '<div data-box="animgaya" style="margin-top:8px">'+seg("animTeks",[["kata","Per kata"],["huruf","Per huruf"],["ketik","Mengetik"]],"sh-3")+'</div>'+
  '<div class="sh-sub" style="margin:6px 0 0">Animasi dibuat lembut. Latar tetap bergerak walau teks diam.</div>'+
  '<label class="sh-l">Tanggal</label>'+seg("tglTampil",[["1","Tampilkan"],["0","Sembunyikan"]])+
  '<div data-box="kalC"><label class="sh-l">Kalender</label>'+seg("kalC",[["m","Masehi"],["h","Hijriah"],["mh","Keduanya"]],"sh-3")+
  '<div class="sh-geser" data-box="hsC"><button data-a="hs-">-</button><b data-n="hijri">-</b><button data-a="hs+">+</button></div>'+
  '<div style="margin-top:8px"><input type="date" data-f="tgl"></div></div>'+
  '</div>'+navi(0)+'</div>'+
 /* 6 desain */
 '<div data-pg="6" class="sh-hide">'+langkah()+'<div class="sh-card">'+
  '<h2 data-m="c">Pilih Animasi</h2><h2 data-m="f">Pilih Desain</h2><div class="sh-sub"><span data-langkah></span>. <span data-m="c">Ketuk animasi di samping untuk melihatnya di layar besar.</span><span data-m="f">Periksa kembali data sebelum mengunduh.</span></div>'+
  '<div class="sh-legend" data-m="c"><span><i class="sh-lg1"></i>Ada tulisan hurufa.com</span><span><i class="sh-lg2"></i>Tanpa tulisan</span></div>'+
  '<div class="sh-desain" data-m="c"><div class="sh-prev sh-pc"><canvas data-cv="c" width="'+CW+'" height="'+CH+'"></canvas></div><div class="sh-vcar" data-vcar></div></div>'+
  '<div data-m="f"><div class="sh-prev"><canvas data-cv="f" width="'+W+'" height="'+H+'"></canvas><div class="sh-tunggu sh-hide">Menyiapkan...</div></div>'+
   '<div class="sh-tpl" data-tpls style="margin-top:10px"></div><div class="sh-geser-tpl">Geser untuk melihat desain lain</div></div>'+
  '<button class="sh-btn sh-2 sh-krbtn" data-a="kredit"></button>'+
  '<div class="sh-niat">Luruskan niat: bagikan untuk saling menyemangati dalam kebaikan, bukan untuk berbangga.</div>'+
  '<div class="sh-grp"><b><span data-m="c">Simpan ke galeri</span><span data-m="f">Simpan atau cetak</span></b><div class="sh-aksi"><button class="sh-btn sh-2" data-a="png">Unduh PNG</button><button class="sh-btn sh-2" data-a="jpg">Unduh JPEG</button></div></div>'+
  '<div class="sh-grp"><b>Kirim ke keluarga atau grup</b><button class="sh-btn sh-hj" data-a="bagi" style="width:100%">Kirim gambar</button></div>'+
  '<div class="sh-grp" data-m="c"><b>Pasang di status</b><div class="sh-aksi"><button class="sh-btn sh-2" data-a="video">Video (bergerak)</button><button class="sh-btn sh-2" data-a="gif">GIF</button></div></div>'+
  '<div class="sh-aksi" style="margin-top:16px">'+
   '<button class="sh-btn sh-2" data-a="edit">Edit Data</button><button class="sh-btn sh-2" data-a="reset">Reset</button>'+
   '<button class="sh-btn sh-2 sh-lebar" data-a="bagiApp">Bagikan aplikasi ini ke teman</button>'+
   '<button class="sh-btn sh-2 sh-lebar" data-a="masukan">Kirim Masukan</button></div>'+
  '<div class="sh-pasangwrap"><button class="sh-pasang sh-oranye" data-a="pasang">Pasang StatusHafalan<br>di layar utama HP</button><div class="sh-pasang-ket">agar mudah dipakai lagi</div></div>'+
  '<div class="sh-prog"></div>'+
  '<div class="sh-info" data-m="f">PNG paling tajam untuk dicetak A4. JPEG lebih ringan untuk dikirim lewat WhatsApp.</div>'+
  '<div class="sh-info" data-m="c">Untuk status WhatsApp yang bergerak, pakai Video. Status WhatsApp sering mengubah GIF menjadi gambar diam.</div></div>'+
  '<div class="sh-after">'+
   '<div class="sh-ok"><b>Alhamdulillah, siap dibagikan.</b><span style="font-size:14px;color:#6E6680">Barakallahu fiikum untuk ananda.</span></div>'+
   '<div class="sh-card sh-tm"><h3>Ingin membantu anak menjaga hafalannya?</h3><p>Kenalkan Taman Murojaah by Hurufa: latihan murojaah interaktif, materi Juz 30, evaluasi dan rapor hafalan, lewat browser HP.</p>'+
    '<a class="sh-btn sh-hj" href="'+LINK.murojaah+'" target="_blank" rel="noopener">Buka Taman Murojaah</a></div>'+
   '<div class="sh-card sh-af"><h3>Pendamping hafalan di rumah</h3><p class="sh-sub">Buku untuk menemani belajar dan menguatkan hafalan.</p>'+AFF_BUKU.map(produk).join("")+'</div>'+
   '<div class="sh-card sh-af sh-hd"><h3>Hadiah untuk pejuang hafalan</h3><p class="sh-sub">Apresiasi kecil untuk anak yang sudah bersungguh-sungguh menghafal.</p>'+AFF_HADIAH.map(produk).join("")+'</div>'+
   '<div class="sh-ket">Tautan affiliate. Hurufa mendapat komisi kecil tanpa menambah harga untuk Anda.</div>'+
   '<div class="sh-card" style="text-align:center"><h3 class="sh-h3">Gabung Teman Hurufa</h3><p class="sh-sub">Worksheet islami gratis dan kabar aplikasi baru di saluran WhatsApp.</p>'+
    '<a class="sh-btn" href="'+LINK.saluran+'" target="_blank" rel="noopener">Gabung Saluran</a></div>'+
  '</div></div>'+
 '<div class="sh-foot"><button class="sh-fb sh-hide" data-a="masukan">Kirim masukan</button><br class="sh-fbr sh-hide"><b>hurufa.com</b> &middot; t.me/hurufacom<br>Sertifikat ini adalah apresiasi dari orang tua/pembimbing, bukan sertifikat resmi lembaga penguji. Hurufa tidak berafiliasi dengan lembaga yang namanya dicantumkan pengguna.</div>'+
'</div>'+
'<div class="sh-modal sh-sheet sh-hide" data-mkeg><div class="sh-mbox sh-mkeg"><div data-slotkeg></div><button class="sh-btn" data-a="kegTutup" style="width:100%;margin-top:12px">Selesai</button></div></div>'+
'<div class="sh-modal sh-sheet sh-hide" data-mtl><div class="sh-mbox"><h3>Timeline hafalan</h3><p>Opsional. Lama menghafal dihitung otomatis.</p>'+
 '<div class="sh-tl3"><div><small>Mulai menghafal</small><input type="date" data-f="tMulai"></div><div><small>Hafal</small><input type="date" data-f="tHafal"></div><div><small>Mutqin</small><input type="date" data-f="tMutqin"></div></div>'+
 '<div class="sh-tlinfo" data-n="tl"></div>'+
 '<div class="sh-nav" style="margin-top:14px"><button class="sh-btn sh-2" data-a="tlHapus">Kosongkan</button><button class="sh-btn" data-a="tlTutup">Simpan</button></div></div></div>'+
'<div class="sh-modal sh-hide" data-mpro><div class="sh-mbox"><h3>Hapus tulisan hurufa.com</h3>'+
 '<p data-n="proAlasan" style="margin-bottom:6px"></p>'+
 '<div class="sh-harga"><s>Rp10.000</s><b>Rp5.000</b></div><p>Sekali bayar, berlaku selamanya.</p>'+
 '<ul class="sh-ul"><li>Tulisan hurufa.com tidak tampil di kartu dan sertifikat</li><li>Nama lembaga bisa ditulis di sertifikat</li><li>Membantu Hurufa terus membuat alat bermanfaat</li></ul>'+
 '<a class="sh-btn sh-hj" href="'+LINK_BELI+'" target="_blank" rel="noopener">Bayar lewat WhatsApp</a>'+
 '<label class="sh-l" style="text-align:left">Sudah punya kode?</label><input data-kode placeholder="Masukkan kode" autocomplete="off" style="margin-bottom:10px"><button class="sh-btn" data-a="aktifPro" style="width:100%">Aktifkan</button>'+
 '<div class="sh-err" data-err="pro"></div><div class="sh-sub" style="margin:6px 0 0">Kode bisa dimasukkan lagi bila ganti HP atau browser.</div>'+
 '<button class="sh-link" data-a="proTutup">Nanti saja</button></div></div>'+
'<div class="sh-modal sh-mchrome sh-hide" data-mchrome><div class="sh-mbox"><h3 data-ch-judul>Buka di Chrome agar lancar</h3>'+
 '<p data-ch-teks>Halaman ini sedang terbuka di dalam aplikasi. Agar bisa diunduh dan dipasang di layar utama HP, buka di Chrome.</p>'+
 '<button class="sh-btn sh-pasang sh-oranye" data-a="bukaChrome" style="width:100%;animation:none" data-ch-btn>Buka di Chrome</button>'+
 '<div class="sh-cadangan sh-hide" data-ch-cad><p data-ch-cadteks>Kalau tidak berpindah, ketuk <b>titik tiga</b> di pojok kanan atas, lalu pilih <b>Buka di browser</b>. Atau salin link lalu tempel di Chrome.</p>'+
 '<button class="sh-btn sh-2" data-a="salinLink" style="width:100%">Salin link</button></div></div></div>'+
'<div class="sh-modal sh-hide" data-mtawar><div class="sh-mbox"><h3>Pasang StatusHafalan di layar utama HP?</h3><p>agar mudah dipakai lagi</p>'+
 '<button class="sh-btn sh-pasang sh-oranye" data-a="tawarPasang" style="width:100%;animation:none">Pasang</button>'+
 '<button class="sh-link" data-a="tawarNanti">Nanti saja</button></div></div>'+
'<div class="sh-modal sh-hide" data-mpasang><div class="sh-mbox"><h3>Pasang di layar utama HP</h3>'+
 '<div data-pp="inapp"><p>Halaman ini sedang dibuka di dalam aplikasi (WhatsApp, Instagram, atau lainnya). Buka dulu di Chrome atau Safari, lalu ketuk tombol pasang lagi.</p><button class="sh-btn" data-a="salinLink" style="width:100%">Salin link halaman</button></div>'+
 '<div data-pp="ios"><p>Di iPhone (Safari):</p><ol class="sh-ul"><li>Ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas) di bawah layar.</li><li>Gulir lalu pilih <b>Tambahkan ke Layar Utama</b>.</li><li>Ketuk <b>Tambah</b>.</li></ol></div>'+
 '<div data-pp="android"><p>Di Android (Chrome):</p><ol class="sh-ul"><li>Ketuk menu <b>titik tiga</b> di kanan atas.</li><li>Pilih <b>Tambahkan ke layar utama</b> (atau <b>Instal aplikasi</b>).</li><li>Ketuk <b>Tambahkan</b>.</li></ol></div>'+
 '<p style="margin-top:6px">Setelah itu, ikon StatusHafalan muncul di layar HP. Ketuk ikonnya untuk memakai lagi kapan saja.</p>'+
 '<button class="sh-link" data-a="pasangTutup">Tutup</button></div></div>'+
'<div class="sh-modal sh-hide" data-mfb><div class="sh-mbox"><h3>Kirim Masukan</h3><p>Saran dan laporan Anda membantu Hurufa jadi lebih bermanfaat.</p>'+
 seg("fbJenis",[["Saran fitur","Saran fitur"],["Laporkan masalah","Laporkan masalah"],["Template baru","Template baru"],["Lainnya","Lainnya"]])+
 '<textarea data-fb rows="4" maxlength="600" placeholder="Tulis masukan Anda (opsional)"></textarea>'+
 '<a class="sh-btn sh-hj" data-a="fbWA" href="#" target="_blank" rel="noopener">Kirim lewat WhatsApp</a>'+
 '<a class="sh-btn sh-2" data-a="fbEmail" href="#">Kirim lewat Email</a>'+
 '<button class="sh-link" data-a="fbTutup">Tutup</button></div></div>'+
'<div class="sh-modal sh-hide" data-modal><div class="sh-mbox"><h3>Mau dikabari bila Hurufa meluncurkan aplikasi bermanfaat baru?</h3>'+
 '<p>Kami kabari sesekali saja, insya Allah.</p>'+
 '<a class="sh-btn" data-a="kabar" href="'+LINK.waKabar+'" target="_blank" rel="noopener">Ya, lewat WhatsApp</a>'+
 '<a class="sh-btn sh-2" data-a="kabar" href="'+LINK.emailKabar+'">Ya, lewat Email</a>'+
 '<a class="sh-btn sh-hj" data-a="kabar" href="'+LINK.saluran+'" target="_blank" rel="noopener">Gabung Saluran WhatsApp</a>'+
 '<button class="sh-link" data-a="nanti">Nanti saja</button></div></div>';

root.innerHTML=""; root.appendChild(st); var box=document.createElement("div"); box.innerHTML=html; while(box.firstChild) root.appendChild(box.firstChild);
root.className=(root.className+" sh-full").trim();
var cvF=$('[data-cv="f"]'), cvC=$('[data-cv="c"]');

/* ---------- pasang di layar utama ---------- */
var promptPasang=null;
window.addEventListener("beforeinstallprompt",function(e){ try{ e.preventDefault(); }catch(x){} promptPasang=e; });
function sudahTerpasang(){ try{ return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone===true; }catch(e){ return false; } }
if(sudahTerpasang()) $$(".sh-pasangwrap").forEach(function(x){ x.classList.add("sh-hide"); });
(function(){ try{
  var cv=document.createElement("canvas"); cv.width=cv.height=180; var g=cv.getContext("2d");
  var gr=g.createLinearGradient(0,0,180,180); gr.addColorStop(0,"#6B46A8"); gr.addColorStop(1,"#4B2A7B"); g.fillStyle=gr; g.fillRect(0,0,180,180);
  g.fillStyle="#C9A44C"; g.beginPath(); for(var i=0;i<16;i++){ var a=Math.PI/8*i-Math.PI/2, r=i%2?44:62; g.lineTo(90+Math.cos(a)*r,84+Math.sin(a)*r); } g.closePath(); g.fill();
  g.fillStyle="#FFF6E6"; g.beginPath(); g.arc(90,84,26,0,Math.PI*2); g.fill();
  g.fillStyle="#FFFFFF"; g.font="800 26px Nunito, sans-serif"; g.textAlign="center"; g.fillText("Hafalan",90,166);
  var h=document.head; if(!h) return; var url=cv.toDataURL("image/png");
  if(!document.querySelector('link[rel="apple-touch-icon"]')){ var l=document.createElement("link"); l.rel="apple-touch-icon"; l.href=url; h.appendChild(l); }
  if(!document.querySelector('meta[name="apple-mobile-web-app-title"]')){ var m=document.createElement("meta"); m.name="apple-mobile-web-app-title"; m.content="StatusHafalan"; h.appendChild(m); }
}catch(e){} })();
var TW=KUNCI+"_tawar", kembaliLama=false;
try{ var lv=+localStorage.getItem(KUNCI+"_last")||0; if(adaSimpan && lv && Date.now()-lv>3*864e5) kembaliLama=true; localStorage.setItem(KUNCI+"_last",String(Date.now())); }catch(e){}
function tawarPasang(){
  if(sudahTerpasang()) return; try{ var t=+localStorage.getItem(TW)||0; if(Date.now()-t<7*864e5) return; localStorage.setItem(TW,String(Date.now())); }catch(e){}
  setTimeout(function(){ $("[data-mtawar]").classList.remove("sh-hide"); },700);
}
function hitungUnduh(){ var n=0; try{ n=(+localStorage.getItem(KUNCI+"_dl")||0)+1; localStorage.setItem(KUNCI+"_dl",String(n)); }catch(e){ n=(window.__shdl=(window.__shdl||0)+1); } if(n>=2) tawarPasang(); }
function bukaPasang(){
  if(promptPasang){ try{ promptPasang.prompt(); promptPasang.userChoice.then(function(r){ if(r&&r.outcome==="accepted") toast("Alhamdulillah, StatusHafalan sudah dipasang."); promptPasang=null; }); return; }catch(e){} }
  var ua=navigator.userAgent||"", inapp=INAPP_RE.test(ua), ios=/iPhone|iPad|iPod/i.test(ua);
  $('[data-pp="inapp"]').classList.toggle("sh-hide",!inapp); $('[data-pp="ios"]').classList.toggle("sh-hide",inapp||!ios); $('[data-pp="android"]').classList.toggle("sh-hide",inapp||ios);
  $("[data-mpasang]").classList.remove("sh-hide");
}
function salinLink(){ var u=location.href.split("#")[0];
  function ok(){ toast("Link disalin. Tempel di Chrome atau Safari."); }
  try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(u).then(ok,function(){ prompt("Salin link ini:",u); }); return; } }catch(e){}
  try{ var t=document.createElement("textarea"); t.value=u; root.appendChild(t); t.select(); document.execCommand("copy"); root.removeChild(t); ok(); }catch(e){ toast(u); } }

/* ---------- buka di Chrome (browser dalam aplikasi) ---------- */
var UA=navigator.userAgent||"";
var INAPP_RE=/FBAN|FBAV|FB_IAB|Instagram|Barcelona|Threads|WhatsApp|Line\/|TikTok|musical_ly|BytedanceWebview|Twitter/i;
function namaApp(){ if(/Barcelona|Threads/i.test(UA)) return "Threads"; if(/Instagram/i.test(UA)) return "Instagram"; if(/FBAN|FBAV|FB_IAB/i.test(UA)) return "Facebook"; if(/TikTok|musical_ly|Bytedance/i.test(UA)) return "TikTok"; if(/WhatsApp/i.test(UA)) return "WhatsApp"; if(/Line\//i.test(UA)) return "LINE"; return ""; }
var diInapp=INAPP_RE.test(UA) && !sudahTerpasang(), diIOS=/iPhone|iPad|iPod/i.test(UA);
function siapChrome(){
  var app=namaApp(), di=app?("di dalam aplikasi "+app):"di dalam aplikasi";
  if(diIOS){
    $("[data-ch-judul]").textContent="Buka di Safari agar lancar";
    $("[data-ch-teks]").textContent="Halaman ini sedang terbuka "+di+". Agar bisa diunduh dan dipasang di layar utama HP, buka di Safari.";
    $("[data-ch-btn]").textContent="Buka di Safari";
    $("[data-ch-cadteks]").innerHTML="Ketuk <b>titik tiga</b> (atau ikon kompas) di pojok kanan atas, lalu pilih <b>Buka di browser</b> atau <b>Buka di Safari</b>. Atau salin link lalu tempel di Safari.";
  } else {
    $("[data-ch-teks]").textContent="Halaman ini sedang terbuka "+di+". Agar bisa diunduh dan dipasang di layar utama HP, buka di Chrome.";
  }
  $("[data-mchrome]").classList.remove("sh-hide");
}
function bukaChrome(){
  var u=location.href.split("#")[0];
  if(diIOS){ $("[data-ch-cad]").classList.remove("sh-hide"); return; }
  var tanpa=u.replace(/^https?:\/\//,"");
  var pindah=false; function hilang(){ if(document.hidden) pindah=true; }
  document.addEventListener("visibilitychange",hilang);
  try{ location.href="intent://"+tanpa+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(u)+";end"; }catch(e){}
  setTimeout(function(){ document.removeEventListener("visibilitychange",hilang); $("[data-ch-cad]").classList.remove("sh-hide"); },2000);
}
if(diInapp) setTimeout(siapChrome,400);

/* ---------- daun & bunga jatuh ---------- */
function daunJatuh(n){
  var w=document.createElement("div"); w.className="sh-kf"; var warna=["#8FC8A6","#4E9A6E","#B79AE0","#F2A7C3","#D9C6F2","#C9A44C"];
  for(var i=0;i<n;i++){ var d=document.createElement("div"); d.className="sh-dn"; var col=warna[i%warna.length], kel=i%3===2;
    d.style.left=(5+Math.random()*90)+"%"; d.style.setProperty("--d",(4+Math.random()*2.5)+"s"); d.style.setProperty("--x",((Math.random()-0.5)*160)+"px"); d.style.setProperty("--r",((Math.random()-0.5)*540)+"deg"); d.style.animationDelay=(Math.random()*1.2)+"s";
    d.innerHTML='<i style="animation-duration:'+(1.4+Math.random())+'s">'+(kel?'<svg width="16" height="16" viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="9" ry="5.5" fill="'+col+'"/></svg>':'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M2 22C2 10 10 2 22 2 22 14 14 22 2 22Z" fill="'+col+'"/><path d="M4 20 20 4" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/></svg>')+'</i>';
    w.appendChild(d); }
  root.appendChild(w); setTimeout(function(){ if(w.parentNode) w.parentNode.removeChild(w); },8500);
}

/* ---------- daftar surah ---------- */
function bangunSurah(){
  var out="", juzSeb=0;
  for(var i=113;i>=0;i--){ var s=SURAH[i];
    if(s.j!==juzSeb){ if(juzSeb) out+='</div>'; juzSeb=s.j; out+='<div class="sh-grup" data-g="'+s.j+'"><div class="sh-gh"><span>Juz '+s.j+'</span><button data-a="semua" data-j="'+s.j+'">Pilih semua</button></div>'; }
    out+='<button class="sh-sr" data-s="'+s.no+'" data-cari="'+(s.n+" "+s.no).toLowerCase().replace(/[^a-z0-9 ]/g,"")+'"><span class="sh-no">'+s.no+'</span><span class="sh-nm">'+esc(s.n)+'<small>'+s.a+' ayat</small></span><span class="sh-cek">'+IK.cek+'</span></button>';
  }
  out+='</div>'; $('[data-list="surah"]').innerHTML=out;
  var j=""; for(var k=30;k>=1;k--) j+='<button data-juz="'+k+'"><small>Juz</small>'+k+'</button>'; $('[data-list="juz"]').innerHTML=j;
}
bangunSurah();

/* ---------- langkah ---------- */
var LANGKAH={f:[1,3,4,6],c:[1,2,3,4,5,6]};
var hal=0;
function daftarL(){ return LANGKAH[D.mode]||LANGKAH.c; }
function perbaruiLangkah(){
  var L=daftarL(), i=L.indexOf(hal); if(i<0) return;
  $$(".sh-steps").forEach(function(s){ var h=""; for(var k=0;k<L.length;k++) h+='<i'+(k<=i?' class="on"':'')+'></i>'; s.innerHTML=h; });
  $$("[data-langkah]").forEach(function(e){ e.textContent="Langkah "+(i+1)+" dari "+L.length; });
  $$('[data-a="maju"]').forEach(function(b){ b.textContent = L[i+1]===6 ? "Lihat Hasil" : "Lanjut"; });
}

/* ---------- sinkron tampilan ---------- */
function segSet(nama,v){ $$('[data-seg="'+nama+'"] button').forEach(function(b){ b.classList.toggle("on",b.getAttribute("data-v")===String(v)); }); }
function setMode(m){
  D.mode=m; root.classList.toggle("sh-mf",m==="f"); root.classList.toggle("sh-mc",m==="c");
  if(m==="c" && D.jenis!=="surah" && D.jenis!=="juz") D.jenis="surah";
  if(m==="f") $("[data-tpls]").innerHTML=TEMPLATE.map(function(t,i){ return '<button data-tpl="'+i+'"><canvas width="300" height="212"></canvas>'+t.nama+'</button>'; }).join("");
  else bangunVcar();
  tandaTpl(); tampilJenis(); segSet("modeSw",m); perbaruiLangkah(); perbaruiPro(); simpan();
}
function bangunVcar(){
  var p=pro();
  $("[data-vcar]").innerHTML=URUT_C.map(function(i){ var A=ADEGAN[i]; return '<button class="sh-vi'+(A.kredit?' sh-kr':'')+'" data-tpl="'+i+'"><canvas width="180" height="320"></canvas><span>'+A.nama+'</span>'+'</button>'; }).join("");
  pasangPengamat();
}
var thumbTerlihat={}, pengamat=null;
function pasangPengamat(){
  thumbTerlihat={};
  if(pengamat){ try{ pengamat.disconnect(); }catch(e){} }
  if(!window.IntersectionObserver){ $$(".sh-vi").forEach(function(b){ thumbTerlihat[b.getAttribute("data-tpl")]=b; }); return; }
  pengamat=new IntersectionObserver(function(en){ en.forEach(function(x){ var k=x.target.getAttribute("data-tpl"); if(x.isIntersecting) thumbTerlihat[k]=x.target; else delete thumbTerlihat[k]; }); },{root:$("[data-vcar]"),threshold:0.05});
  $$(".sh-vi").forEach(function(b){ pengamat.observe(b); });
}
function gambarLatar(cvt,i,t){ var c=cvt.getContext("2d"), s=cvt.width/CW; c.setTransform(s,0,0,s,0,0); c.globalAlpha=1; ADEGAN[i].gbr(c,t); c.setTransform(1,0,0,1,0,0); }
function gambarThumbF(){
  var simpanTpl=D.tpl;
  $$("[data-tpls] [data-tpl]").forEach(function(btn){ var i=+btn.getAttribute("data-tpl"), cvt=btn.querySelector("canvas"); D.tpl=i; gambar(cvt,cvt.width/W); });
  D.tpl=simpanTpl;
  var on=$(".sh-tpl button.on"); if(on){ var w=$(".sh-tpl"); w.scrollLeft=on.offsetLeft-w.clientWidth/2+on.clientWidth/2; }
}
function tandaTpl(){ var v=D.mode==="f"?D.tpl:D.tplC; $$("[data-tpl]").forEach(function(b){ b.classList.toggle("on",+b.getAttribute("data-tpl")===v); }); }
function gulirVcar(){ var on=$(".sh-vi.on"), w=$("[data-vcar]"); if(on&&w) w.scrollTop=on.offsetTop-w.offsetTop-w.clientHeight/2+on.clientHeight/2; }
function syncKalimat(){ if(!D.kalEdit){ D.kalimat=kalimatParts().isi; var e=$('[data-f="kalimat"]'); if(e) e.value=D.kalimat; } bangunVarian(); }
function bangunVarian(){ var w=$("[data-varian]"); if(!w) return; var vs=varianKal(), i=Math.min(+D.varIdx||0,vs.length-1), nm=namaKartu().u;
  w.innerHTML=vs.map(function(v,k){ return '<button class="sh-vr'+(k===i&&!D.kalEdit?' on':'')+'" data-var="'+k+'"><span>'+esc(v.pre)+' <b>'+esc(nm)+'</b></span>'+esc(v.isi)+'</button>'; }).join("");
  var ds=daftarDoa(), di=Math.min(+D.doaIdx||0,ds.length-1), dl=$("[data-doalist]");
  if(dl) dl.innerHTML=ds.map(function(t,k){ return '<button class="sh-vr'+(k===di?' on':'')+'" data-di="'+k+'">'+(t?esc(t):'<i>Tanpa doa</i>')+'</button>'; }).join(""); }
function isiForm(){
  syncKalimat();
  $$("[data-f]").forEach(function(e){ e.value=D[e.getAttribute("data-f")]; });
  ["jk","jenis","kal","kalC","ananda","sapaC","keg","pembuka","doa","tglTampil","tgtStatus","animTeks","animOn","ujJenis","ujHasil","predikat","predF","modeSw"].forEach(function(n){ segSet(n,n==="modeSw"?D.mode:D[n]); });
  tampilJenis(); tandai(); tampilHijri(); tandaTpl(); tampilTL(); tampilTgt(); tampilUjian(); tampilTampilan(); ingat(); tampilSapa(); perbaruiPro();
}
function tampilJenis(){
  segSet("jenis",D.jenis);
  $('[data-box="surah"]').classList.toggle("sh-hide",D.jenis!=="surah");
  $('[data-box="cari"]').classList.toggle("sh-hide",D.jenis!=="surah");
  $('[data-box="juz"]').classList.toggle("sh-hide",D.jenis!=="juz");
  $('[data-box="jml"]').classList.toggle("sh-hide",D.jenis!=="surah"&&D.jenis!=="juz");
  var tk=D.jenis==="target"||D.jenis==="tahfizh"; $('[data-box="teks"]').classList.toggle("sh-hide",!tk);
  $('[data-lbl="teks"]').textContent = D.jenis==="target"?"Target yang sudah tercapai":"Pencapaian tahfizh";
  $('[data-f="target"]').placeholder = D.jenis==="target"?"Contoh: Menuntaskan hafalan Juz 30 dalam 6 bulan":"Contoh: Lulus tasmi' Juz 30 dalam satu majelis";
  tandai();
}
function tandai(){
  $$(".sh-sr").forEach(function(b){ b.classList.toggle("on",D.surah.indexOf(+b.getAttribute("data-s"))>=0); });
  $$("[data-juz]").forEach(function(b){ b.classList.toggle("on",D.juz.indexOf(+b.getAttribute("data-juz"))>=0); });
  $('[data-n="pil"]').textContent = D.jenis==="juz" ? D.juz.length+" juz" : D.surah.length+" surah";
  $$('[data-a="semua"]').forEach(function(b){ var j=+b.getAttribute("data-j"), semua=SURAH.filter(function(s){return s.j===j;}).every(function(s){return D.surah.indexOf(s.no)>=0;}); b.textContent=semua?"Batal pilih":"Pilih semua"; });
}
function tampilSapa(){ var c1=$('[data-box="cNama"]'); if(!c1) return; var m=D.sapaC;
  c1.classList.toggle("sh-hide",!(m==="lengkap"||m==="ayah"||m==="inisial")); $('[data-box="cAyah"]').classList.toggle("sh-hide",m!=="ayah"); $('[data-box="pgl"]').classList.toggle("sh-hide",m!=="panggilan");
  var c=$('[data-n="contohSapa"]'); if(c) c.textContent="Di kartu tertulis: "+sapa(); }
var JUDUL_HAFAL={pagi:"Murojaah Pagi",sore:"Murojaah Sore",petang:"Murojaah Petang",malam:"Murojaah Malam",setoran:"Setoran Hafalan",hafal:"Hafal Surah Baru",khatam:"Khatam Juz",ujian:"Materi Ujian",hasil:"Materi Ujian"};
function ingat(){ var jh=$('[data-n="judulHafal"]'); if(jh) jh.textContent = D.mode==="f" ? "Hafalan" : (D.keg==="progres" ? "Progres Target Juz "+(D.tgtJuz||30) : (JUDUL_HAFAL[D.keg]||"Hafalan"));
  var e=$('[data-n="ingat"]'); if(!e) return;
  var t={pagi:"Surah yang dimurojaah pagi ini.",sore:"Surah yang dimurojaah sore ini.",petang:"Surah yang dimurojaah petang ini.",malam:"Surah yang dimurojaah malam ini.",
    setoran:"Surah yang disetorkan hari ini.",hafal:"Surah yang baru selesai dihafal.",khatam:"Juz yang dikhatamkan.",progres:"Surah yang sudah dihafal.",
    ujian:"Surah atau juz yang diujikan.",hasil:"Surah atau juz yang diujikan."}[D.keg];
  e.textContent=(t||"Pilih surah atau juz.")+" Boleh dikosongkan."; }
function tampilUjian(){ var u=$('[data-box="ujian"]'); if(!u) return; var uj=D.keg==="ujian"||D.keg==="hasil"; u.classList.toggle("sh-hide",!uj);
  $('[data-box="hasil"]').classList.toggle("sh-hide",D.keg!=="hasil"); $('[data-box="pred"]').classList.toggle("sh-hide",D.ujHasil!=="lulus");
  var pb=$('[data-seg="pembuka"]'); if(pb) pb.classList.toggle("sh-hide",D.keg==="ujian"||(D.keg==="hasil"&&D.ujHasil==="belum")); }
function tampilTampilan(){
  $('[data-box="animgaya"]').classList.toggle("sh-hide",D.animOn==="0");
  $('[data-box="kalC"]').classList.toggle("sh-hide",D.tglTampil==="0");
  $('[data-box="hsC"]').classList.toggle("sh-hide",!adaHijri||D.kalC==="m");
  $$('[data-seg="kalC"]').forEach(function(s){ s.classList.toggle("sh-hide",!adaHijri); });
}
function tampilTL(){ var e=$('[data-n="tl"]'), b=$('[data-a="tlBuka"]');
  var du=teksDurasi(), isi=D.tMulai||D.tHafal||D.tMutqin;
  if(b) b.textContent = isi ? "Timeline: "+(du[0]||"terisi")+"  (ubah)" : "+ Tambahkan timeline hafalan (opsional)";
  if(b) b.classList.toggle("sh-tlisi",!!isi);
  if(!e) return; if(tlUrutSalah()){ e.style.color="#B3261E"; e.textContent="Urutan tanggal belum tepat: mulai, lalu hafal, lalu mutqin."; return; } e.style.color=""; e.textContent=du.join("  \u00b7  "); }
function tampilTgt(){ var b=$('[data-box="tgt"]'); if(!b) return; b.classList.toggle("sh-hide",D.keg!=="progres"); var p=progres(); $('[data-n="prog"]').textContent="Dihitung dari surah yang dipilih di langkah berikutnya (berdasarkan jumlah ayat). Saat ini: "+p.ns+" dari "+p.n+" surah, "+p.p+"%."; }
function gantiMode(m){
  if(m===D.mode) return; if(m==="f" && !D.nama.trim() && D.panggilan.trim()) D.nama=D.panggilan.trim();
  setMode(m); isiForm(); $('[data-err="1"]').textContent=""; $('[data-err="2"]').textContent="";
  if(daftarL().indexOf(hal)<0) ke(hal===2?3:4); else { perbaruiLangkah(); if(hal===6) render(); }
  toast(m==="f"?"Beralih ke Sertifikat Formal.":"Beralih ke Kartu Status.");
}
function perbaruiPro(){
  var p=pro(), A=ADEGAN[D.tplC]||ADEGAN[0];
  var lb=$('[data-f="lembaga"]'); if(lb){ lb.readOnly=!p; lb.placeholder=p?"Contoh: TPQ Al-Hikmah":"Ketuk untuk mengisi"; }
  var kb=$('[data-a="kredit"]');
  if(kb){ var tampak=D.mode==="f"||!!A.kredit; kb.classList.toggle("sh-hide",!tampak); kb.textContent=(p&&D.hideKredit)?"Tampilkan tulisan hurufa.com":"Hapus tulisan hurufa.com"; }
}
function bukaPro(alasan){ $('[data-n="proAlasan"]').textContent=alasan||""; $('[data-err="pro"]').textContent=""; $("[data-mpro]").classList.remove("sh-hide"); }
function bolehUnduh(){ return true; }
var fbJenis="Saran fitur";
function teksMasukan(){
  var nmT = D.mode==="f" ? (TEMPLATE[D.tpl]||{}).nama : (ADEGAN[D.tplC]||{}).nama;
  var isi=($("[data-fb]").value||"").trim();
  return "Assalamu'alaikum, masukan untuk StatusHafalan.\n\nJenis: "+fbJenis+"\nMasukan: "+(isi||"-")+"\n\nVersi: "+VERSI+"\nMode: "+(D.mode==="f"?"Sertifikat Formal":"Kartu Status")+"\nTemplate: "+(nmT||"-");
}
function perbaruiFb(){
  var t=teksMasukan();
  $('[data-a="fbWA"]').href="https://wa.me/6287702009035?text="+encodeURIComponent(t);
  $('[data-a="fbEmail"]').href="mailto:kontak.hurufa@gmail.com?subject="+encodeURIComponent("Masukan StatusHafalan ("+fbJenis+")")+"&body="+encodeURIComponent(t);
}
function bagiApp(){
  var url=location.href.split("#")[0], teks="Buat sertifikat dan kartu status hafalan Al-Qur'an anak, gratis. StatusHafalan by Hurufa:";
  if(navigator.share){ navigator.share({title:"StatusHafalan by Hurufa",text:teks,url:url}).catch(function(){}); }
  else { window.open("https://wa.me/?text="+encodeURIComponent(teks+" "+url),"_blank","noopener"); }
}
function tampilHijri(){
  if(!adaHijri){ $('[data-box="kal"]').classList.add("sh-hide"); D.kal="m"; D.kalC="m"; return; }
  var sh=D.kal!=="m"; $('[data-box="hs"]').classList.toggle("sh-hide",!sh); $('[data-box="hs2"]').classList.toggle("sh-hide",!sh);
  $$('[data-n="hijri"]').forEach(function(x){ x.textContent=(tglH()||"-")+(D.hs?" ("+(D.hs>0?"+":"")+D.hs+")":""); });
  tampilTampilan();
}

/* ---------- animasi pratinjau & carousel ---------- */
var animOn=false, animLast=0, thumbLast=0, animBase=0, sibuk=false;
function putar(ts){
  if(!animOn) return;
  var tt=(((ts-animBase)%PERIODE)+PERIODE)%PERIODE/PERIODE;
  if(ts-animLast>=33){ animLast=ts; gambarC(cvC.getContext("2d"),tt,1); }
  if(ts-thumbLast>=120){ thumbLast=ts; for(var k in thumbTerlihat){ var cvt=thumbTerlihat[k].querySelector("canvas"); if(cvt) gambarLatar(cvt,+k,tt); } }
  requestAnimationFrame(putar);
}
function mulaiAnim(){ if(animOn) return; animOn=true; animBase=performance.now(); requestAnimationFrame(putar); }
function hentiAnim(){ animOn=false; }
function samakanTinggi(){ var p=$(".sh-desain .sh-prev"), v=$("[data-vcar]"); if(p&&v&&p.offsetHeight) v.style.height=p.offsetHeight+"px"; }

function ke(n){
  hal=n; $$("[data-pg]").forEach(function(p){ var on=+p.getAttribute("data-pg")===n; p.classList.toggle("sh-hide",!on); if(on){ p.classList.remove("sh-pg"); void p.offsetWidth; p.classList.add("sh-pg"); } });
  $('[data-a="keluar"]').classList.toggle("sh-hide",n===0); $(".sh-modebar").classList.toggle("sh-hide",n===0); $(".sh-fb").classList.toggle("sh-hide",n===0); $(".sh-fbr").classList.toggle("sh-hide",n===0);
  root.scrollTop=0; perbaruiLangkah();
  if(n===3) ingat(); if(n===4) syncKalimat();
  if(n===6) render(); else hentiAnim();
}
function render(){
  if(D.mode==="c" && !D.tplCman && !D.tplAcak){ D.tplC=acakPutih(); D.tplAcak=true; simpan(); tandaTpl(); }
  perbaruiPro();
  if(D.mode==="c"){ return fontSiap().then(function(){ gambarC(cvC.getContext("2d"),0.8,1); samakanTinggi(); setTimeout(samakanTinggi,60); gulirVcar(); if(hal===6) mulaiAnim(); }); }
  hentiAnim(); var tg=$(".sh-tunggu"); tg.classList.remove("sh-hide");
  return fontSiap().then(function(){ gambar(cvF); gambarThumbF(); tg.classList.add("sh-hide"); });
}
window.addEventListener("resize",function(){ if(hal===6) samakanTinggi(); });
function ikonSuara(){ $('[data-a="suara"]').innerHTML=bunyi?IK.on:IK.off; }
ikonSuara();
if(adaSimpan) $('[data-a="lanjut"]').classList.remove("sh-hide");
setMode(D.mode||"c"); isiForm();

/* ---------- validasi ---------- */
function cek1(){
  var ok = D.mode==="f" ? !!D.nama.trim() : (D.sapaC==="tanpa" ? true : D.sapaC==="panggilan" ? !!D.panggilan.trim() : !!D.nama.trim());
  $('[data-err="1"]').textContent = ok?"":(D.mode==="f"||D.sapaC!=="panggilan"?"Nama lengkap anak wajib diisi, atau pilih Tanpa nama.":"Nama panggilan anak wajib diisi, atau pilih Tanpa nama.");
  return ok;
}
function cek2(){
  if(D.mode==="c") return true;
  var ok = D.jenis==="surah"?D.surah.length>0 : D.jenis==="juz"?D.juz.length>0 : D.target.trim().length>2;
  $('[data-err="2"]').textContent = ok?"":(D.jenis==="surah"?"Pilih minimal satu surah.":D.jenis==="juz"?"Pilih minimal satu juz.":"Tuliskan capaian yang sudah tercapai.");
  return ok;
}
function maju(){
  var L=daftarL(), i=L.indexOf(hal);
  if(hal===1 && !cek1()) return;
  if(hal===3 && !cek2()) return;
  if(L[i+1]===6){ if(!cek1()){ ke(1); return; } if(!cek2()){ ke(3); return; } }
  if(i>=0 && i<L.length-1) ke(L[i+1]);
}
function mundur(){ var L=daftarL(), i=L.indexOf(hal); ke(i>0?L[i-1]:0); }

/* ---------- unduh & bagikan ---------- */
function namaFile(ext){
  var n=(D.mode==="c"?namaPgl():D.nama.trim()).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"hafalan";
  return (D.mode==="c"?"status-hafalan-":"sertifikat-")+n+"."+ext;
}
function prog(t){ $(".sh-prog").textContent=t||""; }
function simpanBlob(b,nama){
  var url=URL.createObjectURL(b), a=document.createElement("a"); a.href=url; a.download=nama; a.rel="noopener"; root.appendChild(a); a.click(); root.removeChild(a);
  setTimeout(function(){ URL.revokeObjectURL(url); },10000);
}
function siapkanDiam(){
  if(D.mode==="c"){ hentiAnim(); return fontSiap().then(function(){ gambarC(cvC.getContext("2d"),0.8,1); return cvC; }); }
  return render().then(function(){ return cvF; });
}
function blob(cv,tipe){ return new Promise(function(res){ if(cv.toBlob) cv.toBlob(function(b){ res(b); },tipe,0.92); else res(null); }); }
function selesai(){ hitungUnduh(); konfeti(22); daunJatuh(14); angin(); var a=$(".sh-after"); if(!a.classList.contains("on")){ a.classList.add("on"); setTimeout(function(){ try{ a.scrollIntoView({behavior:"smooth",block:"start"}); }catch(e){} },500); } }
function lanjutAnim(){ if(D.mode==="c" && hal===6) mulaiAnim(); }
function unduh(ext){
  if(sibuk||!bolehUnduh()) return; sibuk=true;
  var tipe=ext==="png"?"image/png":"image/jpeg";
  siapkanDiam().then(function(cv){ return blob(cv,tipe).then(function(b){ return [cv,b]; }); }).then(function(r){
    if(r[1]) simpanBlob(r[1],namaFile(ext));
    else { var a=document.createElement("a"); a.href=r[0].toDataURL(tipe,0.92); a.download=namaFile(ext); root.appendChild(a); a.click(); root.removeChild(a); }
    sibuk=false; lanjutAnim(); toast("Gambar diunduh. Di iPhone, bila gambar terbuka, tekan lama lalu Simpan."); selesai();
  });
}
function unduhGIF(){
  if(sibuk||!bolehUnduh()) return; sibuk=true; prog("Membuat GIF 0%...");
  fontSiap().then(function(){ return buatGIF(function(p){ prog("Membuat GIF "+Math.round(p*100)+"%..."); }); }).then(function(b){
    simpanBlob(b,namaFile("gif")); prog(""); sibuk=false; toast("GIF animasi diunduh."); selesai();
  }).catch(function(){ prog(""); sibuk=false; toast("GIF gagal dibuat di perangkat ini. Coba Unduh Video."); });
}
function unduhVideo(){
  if(sibuk||!bolehUnduh()) return;
  if(!cvC.captureStream || !window.MediaRecorder){ toast("Browser ini belum mendukung rekam video. Silakan pakai GIF."); return; }
  var tipe="", daf=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"];
  for(var i=0;i<daf.length;i++){ try{ if(MediaRecorder.isTypeSupported(daf[i])){ tipe=daf[i]; break; } }catch(e){} }
  var rec, ch=[];
  try{ rec=new MediaRecorder(cvC.captureStream(30), tipe?{mimeType:tipe,videoBitsPerSecond:6000000}:undefined); }catch(e){ toast("Video tidak bisa direkam di perangkat ini. Silakan pakai GIF."); return; }
  sibuk=true; mulaiAnim();
  rec.ondataavailable=function(e){ if(e.data && e.data.size) ch.push(e.data); };
  rec.onstop=function(){ var t=rec.mimeType||tipe||"video/webm", b=new Blob(ch,{type:t}); simpanBlob(b,namaFile(t.indexOf("mp4")>=0?"mp4":"webm")); prog(""); sibuk=false; toast("Video diunduh."); selesai(); };
  animBase=performance.now(); rec.start(); var s=8; prog("Merekam video "+s+" detik...");
  var iv=setInterval(function(){ s--; if(s>0) prog("Merekam video "+s+" detik..."); else { clearInterval(iv); try{ rec.stop(); }catch(e){ sibuk=false; } } },1000);
}
function bagikan(){
  if(sibuk||!bolehUnduh()) return; sibuk=true;
  siapkanDiam().then(function(cv){ return blob(cv,"image/png"); }).then(function(b){
    sibuk=false; lanjutAnim();
    var f=null; try{ f=new File([b],namaFile("png"),{type:"image/png"}); }catch(e){}
    var teks = D.mode==="c" ? kalimatAuto() : "Sertifikat hafalan "+D.nama.trim()+".";
    if(f && navigator.canShare && navigator.canShare({files:[f]})){
      navigator.share({files:[f],title:"StatusHafalan",text:teks}).then(selesai).catch(function(){});
    } else { toast("Perangkat ini belum mendukung berbagi langsung. Gambar diunduh, silakan kirim dari galeri."); unduh("png"); }
  });
}

/* ---------- layar penuh & keluar ---------- */
function layarPenuh(){
  var fe=document.fullscreenElement||document.webkitFullscreenElement;
  try{ if(fe){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); }
    else { var r=root.requestFullscreen||root.webkitRequestFullscreen; if(r) r.call(root); else toast("Layar penuh tidak didukung di browser ini."); } }catch(e){}
}
function keluarFS(){ var fe=document.fullscreenElement||document.webkitFullscreenElement; try{ if(fe) (document.exitFullscreen||document.webkitExitFullscreen).call(document); }catch(x){} }
var ditanya=false;
function sudahKabar(){ try{ return localStorage.getItem(KUNCI+"_kabar")==="1"; }catch(e){ return false; } }
function tutupModal(){ $("[data-modal]").classList.add("sh-hide"); keluarFS(); ke(0); }

/* ---------- event ---------- */
root.addEventListener("input",function(e){
  var f=e.target.getAttribute&&e.target.getAttribute("data-f");
  if(f){ if(f==="lembaga" && !pro()) return;
    D[f]=e.target.value; if(f==="tgl"){ $$('[data-f="tgl"]').forEach(function(x){ if(x!==e.target) x.value=D.tgl; }); tampilHijri(); }
    if(f==="kalimat"){ D.kalEdit=true; bangunVarian(); }
    if(f==="tMulai"||f==="tHafal"||f==="tMutqin"){ tampilTL(); syncKalimat(); }
    if(f==="tgtJuz"){ syncKalimat(); tampilTgt(); ingat(); }
    if(f==="nama"||f==="panggilan"||f==="ayah"){ syncKalimat(); tampilSapa(); $('[data-err="1"]').textContent=""; }
    simpan(); return; }
  if(e.target.hasAttribute&&e.target.hasAttribute("data-fb")){ perbaruiFb(); return; }
  if(e.target.getAttribute("data-a")==="cari"){
    var q=e.target.value.toLowerCase().replace(/[^a-z0-9 ]/g,"").trim();
    $$(".sh-sr").forEach(function(b){ b.classList.toggle("sh-hide",!!q && b.getAttribute("data-cari").replace(/ /g,"").indexOf(q.replace(/ /g,""))<0); });
    $$(".sh-grup").forEach(function(g){ var ada=g.querySelectorAll(".sh-sr:not(.sh-hide)").length; g.classList.toggle("sh-hide",!ada); });
    $$(".sh-gh").forEach(function(g){ g.classList.toggle("sh-hide",!!q); });
  }
});
root.addEventListener("focusin",function(e){ if(e.target.getAttribute && e.target.getAttribute("data-f")==="lembaga" && !pro()){ e.target.blur(); bukaPro("Nama lembaga di sertifikat tersedia bersama penghapusan tulisan hurufa.com."); } });
var resetSiap=false, resetT;
root.addEventListener("click",function(e){
  var b=e.target.closest?e.target.closest("button,a"):null; if(!b||!root.contains(b)) return;
  siapAudio(); if(b.tagName==="BUTTON") pop();
  var sg=b.parentNode&&b.parentNode.getAttribute&&b.parentNode.getAttribute("data-seg");
  if(sg==="modeSw"){ gantiMode(b.getAttribute("data-v")); return; }
  if(sg==="fbJenis"){ fbJenis=b.getAttribute("data-v"); segSet("fbJenis",fbJenis); perbaruiFb(); return; }
  if(sg){ D[sg]=b.getAttribute("data-v"); segSet(sg,D[sg]);
    if(sg==="jenis"){ tampilJenis(); $('[data-err="2"]').textContent=""; }
    if(sg==="kal") tampilHijri();
    if(sg==="kalC"||sg==="tglTampil"||sg==="animOn") tampilTampilan();
    if(sg==="keg"){ D.varIdx=0; D.doaIdx=0; D.kalEdit=false; }
    if(sg==="ujHasil"||sg==="tgtStatus"){ D.varIdx=0; D.doaIdx=0; D.kalEdit=false; }
    if(sg==="sapaC"){ tampilSapa(); $('[data-err="1"]').textContent=""; }
    if(sg==="keg" && D.keg==="khatam" && D.mode==="c"){ D.jenis="juz"; tampilJenis(); }
    if(sg==="jenis"||sg==="sapaC"||sg==="ananda"||sg==="keg"||sg==="pembuka"||sg==="tgtStatus"||sg==="ujJenis"||sg==="ujHasil"||sg==="predikat") syncKalimat();
    if(sg==="keg"||sg==="ujHasil") tampilUjian();
    if(sg==="keg"){ tampilTgt(); ingat(); }
    simpan(); return; }
  if(b.hasAttribute("data-di")){ D.doaIdx=+b.getAttribute("data-di"); bangunVarian(); simpan(); return; }
  if(b.hasAttribute("data-var")){ D.varIdx=+b.getAttribute("data-var"); D.kalEdit=false; syncKalimat(); simpan(); return; }
  if(b.hasAttribute("data-s")){ var n=+b.getAttribute("data-s"), i=D.surah.indexOf(n); if(i>=0) D.surah.splice(i,1); else D.surah.push(n); tandai(); syncKalimat(); simpan(); return; }
  if(b.hasAttribute("data-juz")){ var jn=+b.getAttribute("data-juz"), ji=D.juz.indexOf(jn); if(ji>=0) D.juz.splice(ji,1); else D.juz.push(jn); tandai(); syncKalimat(); simpan(); return; }
  if(b.hasAttribute("data-tpl")){ var v=+b.getAttribute("data-tpl"); if(D.mode==="f") D.tpl=v; else { D.tplC=v; D.tplCman=true; } tandaTpl(); simpan(); perbaruiPro();
    if(D.mode==="c"){ gambarC(cvC.getContext("2d"),0.8,1); animBase=performance.now(); } else render(); return; }
  var a=b.getAttribute("data-a");
  if(a==="modeF"||a==="modeC"){ angin(); daunJatuh(12); try{ var rq=root.requestFullscreen||root.webkitRequestFullscreen; if(rq) rq.call(root); }catch(x){} setMode(a==="modeF"?"f":"c"); isiForm(); ke(1); }
  else if(a==="lanjut"){ setMode(D.mode||"c"); ke(1); if(kembaliLama){ kembaliLama=false; tawarPasang(); } }
  else if(a==="maju") maju();
  else if(a==="mundur") mundur();
  else if(a==="edit") ke(1);
  else if(a==="semua"){ var j=+b.getAttribute("data-j"), daf=SURAH.filter(function(s){return s.j===j;}).map(function(s){return s.no;});
    var sem=daf.every(function(x){return D.surah.indexOf(x)>=0;});
    if(sem) D.surah=D.surah.filter(function(x){return daf.indexOf(x)<0;}); else daf.forEach(function(x){ if(D.surah.indexOf(x)<0) D.surah.push(x); });
    tandai(); syncKalimat(); simpan(); }
  else if(a==="hapusPil"){ if(D.jenis==="juz") D.juz=[]; else D.surah=[]; tandai(); syncKalimat(); simpan(); }
  else if(a==="hs-"||a==="hs+"){ D.hs=Math.max(-2,Math.min(2,(+D.hs||0)+(a==="hs+"?1:-1))); tampilHijri(); simpan(); }
  else if(a==="nomor"){ D.nomor=nomorBaru(); $('[data-f="nomor"]').value=D.nomor; simpan(); }
  else if(a==="gantiKeg"){ var kk=$("[data-kartukeg]"); $("[data-slotkeg]").appendChild(kk); $("[data-mkeg]").classList.remove("sh-hide"); }
  else if(a==="kegTutup"){ var kk2=$("[data-kartukeg]"), pg2=$('[data-pg="2"]'); pg2.insertBefore(kk2,pg2.querySelector(".sh-navwrap")); $("[data-mkeg]").classList.add("sh-hide"); ingat(); syncKalimat(); tampilJenis(); simpan(); }
  else if(a==="pasang") bukaPasang();
  else if(a==="bukaChrome") bukaChrome();
  else if(a==="tawarPasang"){ $("[data-mtawar]").classList.add("sh-hide"); bukaPasang(); }
  else if(a==="tawarNanti") $("[data-mtawar]").classList.add("sh-hide");
  else if(a==="pasangTutup") $("[data-mpasang]").classList.add("sh-hide");
  else if(a==="salinLink") salinLink();
  else if(a==="tlBuka"){ tampilTL(); $("[data-mtl]").classList.remove("sh-hide"); }
  else if(a==="tlTutup"){ $("[data-mtl]").classList.add("sh-hide"); tampilTL(); syncKalimat(); }
  else if(a==="tlHapus"){ D.tMulai=D.tHafal=D.tMutqin=""; $$('[data-f="tMulai"],[data-f="tHafal"],[data-f="tMutqin"]').forEach(function(x){ x.value=""; }); tampilTL(); simpan(); }
  else if(a==="kabariAlat"){ $("[data-modal]").classList.remove("sh-hide"); }
  else if(a==="bagiApp") bagiApp();
  else if(a==="auto"){ D.kalEdit=false; syncKalimat(); simpan(); }
  else if(a==="kredit"){ if(!pro()){ bukaPro(""); return; } D.hideKredit=!D.hideKredit; simpan(); perbaruiPro(); if(D.mode==="c") gambarC(cvC.getContext("2d"),0.8,1); else render(); }
  else if(a==="proBuka") bukaPro(b.getAttribute("data-alasan")||"");
  else if(a==="proTutup") $("[data-mpro]").classList.add("sh-hide");
  else if(a==="aktifPro"){ var kd=$("[data-kode]").value||"";
    if(cekKode(kd)){ proMem=true; try{ localStorage.setItem(KUNCI+"_pro","1"); }catch(x){} $("[data-mpro]").classList.add("sh-hide"); daunJatuh(14); toast("Alhamdulillah, kode aktif. Jazakumullahu khairan atas dukungannya."); if(D.mode==="c") bangunVcar(); tandaTpl(); perbaruiPro(); if(hal===6) render(); }
    else $('[data-err="pro"]').textContent="Kode belum sesuai. Periksa kembali kode dari WhatsApp."; }
  else if(a==="png") unduh("png");
  else if(a==="jpg") unduh("jpg");
  else if(a==="gif") unduhGIF();
  else if(a==="video") unduhVideo();
  else if(a==="bagi") bagikan();
  else if(a==="reset"){
    if(!resetSiap){ resetSiap=true; b.textContent="Yakin? Ketuk lagi"; clearTimeout(resetT); resetT=setTimeout(function(){ resetSiap=false; b.textContent="Reset"; },3000); return; }
    resetSiap=false; b.textContent="Reset"; var m=D.mode; D=dataBaru(); D.mode=m; simpan(); setMode(m); isiForm(); $(".sh-after").classList.remove("on"); ke(1); toast("Formulir dikosongkan.");
  }
  else if(a==="suara"){ bunyi=!bunyi; try{ localStorage.setItem(KUNCI+"_snd",bunyi?"1":"0"); }catch(x){} ikonSuara(); }
  else if(a==="fs") layarPenuh();
  else if(a==="keluar"){ if(!ditanya && !sudahKabar()){ ditanya=true; $("[data-modal]").classList.remove("sh-hide"); } else { keluarFS(); ke(0); } }
  else if(a==="kabar"){ try{ localStorage.setItem(KUNCI+"_kabar","1"); }catch(x){} setTimeout(tutupModal,300); }
  else if(a==="nanti") tutupModal();
  else if(a==="masukan"){ segSet("fbJenis",fbJenis); perbaruiFb(); $("[data-mfb]").classList.remove("sh-hide"); }
  else if(a==="fbWA"||a==="fbEmail"){ perbaruiFb(); setTimeout(function(){ $("[data-mfb]").classList.add("sh-hide"); toast("Jazakumullahu khairan atas masukannya."); },400); }
  else if(a==="fbTutup") $("[data-mfb]").classList.add("sh-hide");
});
})();
