(function(){
var root=document.getElementById("um");if(!root)return;
/* ===== DATA GAME: 36 ayat Al-Muthaffifin. Ubah isi AY untuk surat lain; TOTAL=jumlah soal, LULUS=skor minimal ===== */
var AY=[
"\u0648\u064e\u064a\u0652\u0644\u064c \u0644\u0650\u0651\u0644\u0652\u0645\u064f\u0637\u064e\u0641\u0650\u0651\u0641\u0650\u064a\u0646\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0625\u0650\u0630\u064e\u0627 \u0627\u0643\u0652\u062a\u064e\u0627\u0644\u064f\u0648\u0627 \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650 \u064a\u064e\u0633\u0652\u062a\u064e\u0648\u0652\u0641\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0643\u064e\u0627\u0644\u064f\u0648\u0647\u064f\u0645\u0652 \u0623\u064e\u0648 \u0648\u064e\u0651\u0632\u064e\u0646\u064f\u0648\u0647\u064f\u0645\u0652 \u064a\u064f\u062e\u0652\u0633\u0650\u0631\u064f\u0648\u0646\u064e",
"\u0623\u064e\u0644\u064e\u0627 \u064a\u064e\u0638\u064f\u0646\u064f\u0651 \u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e \u0623\u064e\u0646\u064e\u0651\u0647\u064f\u0645 \u0645\u064e\u0651\u0628\u0652\u0639\u064f\u0648\u062b\u064f\u0648\u0646\u064e",
"\u0644\u0650\u064a\u064e\u0648\u0652\u0645\u064d \u0639\u064e\u0638\u0650\u064a\u0645\u064d",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0642\u064f\u0648\u0645\u064f \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u064f \u0644\u0650\u0631\u064e\u0628\u0650\u0651 \u0627\u0644\u0652\u0639\u064e\u0627\u0644\u064e\u0645\u0650\u064a\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651 \u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0627\u0644\u0652\u0641\u064f\u062c\u064e\u0651\u0627\u0631\u0650 \u0644\u064e\u0641\u0650\u064a \u0633\u0650\u062c\u0650\u0651\u064a\u0646\u064d",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0633\u0650\u062c\u0650\u0651\u064a\u0646\u064c",
"\u0643\u0650\u062a\u064e\u0627\u0628\u064c \u0645\u064e\u0651\u0631\u0652\u0642\u064f\u0648\u0645\u064c",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0651\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e \u0628\u0650\u064a\u064e\u0648\u0652\u0645\u0650 \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f \u0628\u0650\u0647\u0650 \u0625\u0650\u0644\u064e\u0651\u0627 \u0643\u064f\u0644\u064f\u0651 \u0645\u064f\u0639\u0652\u062a\u064e\u062f\u064d \u0623\u064e\u062b\u0650\u064a\u0645\u064d",
"\u0625\u0650\u0630\u064e\u0627 \u062a\u064f\u062a\u0652\u0644\u064e\u0649\u0670 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650 \u0622\u064a\u064e\u0627\u062a\u064f\u0646\u064e\u0627 \u0642\u064e\u0627\u0644\u064e \u0623\u064e\u0633\u064e\u0627\u0637\u0650\u064a\u0631\u064f \u0627\u0644\u0652\u0623\u064e\u0648\u064e\u0651\u0644\u0650\u064a\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0628\u064e\u0644\u0652 \u0631\u064e\u0627\u0646\u064e \u0639\u064e\u0644\u064e\u0649\u0670 \u0642\u064f\u0644\u064f\u0648\u0628\u0650\u0647\u0650\u0645 \u0645\u064e\u0651\u0627 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u064a\u064e\u0643\u0652\u0633\u0650\u0628\u064f\u0648\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u0639\u064e\u0646 \u0631\u064e\u0651\u0628\u0650\u0651\u0647\u0650\u0645\u0652 \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u064e\u0651\u0645\u064e\u062d\u0652\u062c\u064f\u0648\u0628\u064f\u0648\u0646\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u0644\u064e\u0635\u064e\u0627\u0644\u064f\u0648 \u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u0650",
"\u062b\u064f\u0645\u064e\u0651 \u064a\u064f\u0642\u064e\u0627\u0644\u064f \u0647\u064e\u0670\u0630\u064e\u0627 \u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0643\u064f\u0646\u062a\u064f\u0645 \u0628\u0650\u0647\u0650 \u062a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651 \u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u0650 \u0644\u064e\u0641\u0650\u064a \u0639\u0650\u0644\u0650\u0651\u064a\u0650\u0651\u064a\u0646\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0639\u0650\u0644\u0650\u0651\u064a\u064f\u0651\u0648\u0646\u064e",
"\u0643\u0650\u062a\u064e\u0627\u0628\u064c \u0645\u064e\u0651\u0631\u0652\u0642\u064f\u0648\u0645\u064c",
"\u064a\u064e\u0634\u0652\u0647\u064e\u062f\u064f\u0647\u064f \u0627\u0644\u0652\u0645\u064f\u0642\u064e\u0631\u064e\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u064e \u0644\u064e\u0641\u0650\u064a \u0646\u064e\u0639\u0650\u064a\u0645\u064d",
"\u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0631\u064e\u0627\u0626\u0650\u0643\u0650 \u064a\u064e\u0646\u0638\u064f\u0631\u064f\u0648\u0646\u064e",
"\u062a\u064e\u0639\u0652\u0631\u0650\u0641\u064f \u0641\u0650\u064a \u0648\u064f\u062c\u064f\u0648\u0647\u0650\u0647\u0650\u0645\u0652 \u0646\u064e\u0636\u0652\u0631\u064e\u0629\u064e \u0627\u0644\u0646\u064e\u0651\u0639\u0650\u064a\u0645\u0650",
"\u064a\u064f\u0633\u0652\u0642\u064e\u0648\u0652\u0646\u064e \u0645\u0650\u0646 \u0631\u064e\u0651\u062d\u0650\u064a\u0642\u064d \u0645\u064e\u0651\u062e\u0652\u062a\u064f\u0648\u0645\u064d",
"\u062e\u0650\u062a\u064e\u0627\u0645\u064f\u0647\u064f \u0645\u0650\u0633\u0652\u0643\u064c \u0648\u064e\u0641\u0650\u064a \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0641\u064e\u0644\u0652\u064a\u064e\u062a\u064e\u0646\u064e\u0627\u0641\u064e\u0633\u0650 \u0627\u0644\u0652\u0645\u064f\u062a\u064e\u0646\u064e\u0627\u0641\u0650\u0633\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0645\u0650\u0632\u064e\u0627\u062c\u064f\u0647\u064f \u0645\u0650\u0646 \u062a\u064e\u0633\u0652\u0646\u0650\u064a\u0645\u064d",
"\u0639\u064e\u064a\u0652\u0646\u064b\u0627 \u064a\u064e\u0634\u0652\u0631\u064e\u0628\u064f \u0628\u0650\u0647\u064e\u0627 \u0627\u0644\u0652\u0645\u064f\u0642\u064e\u0631\u064e\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0623\u064e\u062c\u0652\u0631\u064e\u0645\u064f\u0648\u0627 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u0645\u0650\u0646\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u064a\u064e\u0636\u0652\u062d\u064e\u0643\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0645\u064e\u0631\u064f\u0651\u0648\u0627 \u0628\u0650\u0647\u0650\u0645\u0652 \u064a\u064e\u062a\u064e\u063a\u064e\u0627\u0645\u064e\u0632\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0646\u0642\u064e\u0644\u064e\u0628\u064f\u0648\u0627 \u0625\u0650\u0644\u064e\u0649\u0670 \u0623\u064e\u0647\u0652\u0644\u0650\u0647\u0650\u0645\u064f \u0627\u0646\u0642\u064e\u0644\u064e\u0628\u064f\u0648\u0627 \u0641\u064e\u0643\u0650\u0647\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0631\u064e\u0623\u064e\u0648\u0652\u0647\u064f\u0645\u0652 \u0642\u064e\u0627\u0644\u064f\u0648\u0627 \u0625\u0650\u0646\u064e\u0651 \u0647\u064e\u0670\u0624\u064f\u0644\u064e\u0627\u0621\u0650 \u0644\u064e\u0636\u064e\u0627\u0644\u064f\u0651\u0648\u0646\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064f\u0631\u0652\u0633\u0650\u0644\u064f\u0648\u0627 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u062d\u064e\u0627\u0641\u0650\u0638\u0650\u064a\u0646\u064e",
"\u0641\u064e\u0627\u0644\u0652\u064a\u064e\u0648\u0652\u0645\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0645\u0650\u0646\u064e \u0627\u0644\u0652\u0643\u064f\u0641\u064e\u0651\u0627\u0631\u0650 \u064a\u064e\u0636\u0652\u062d\u064e\u0643\u064f\u0648\u0646\u064e",
"\u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0631\u064e\u0627\u0626\u0650\u0643\u0650 \u064a\u064e\u0646\u0638\u064f\u0631\u064f\u0648\u0646\u064e",
"\u0647\u064e\u0644\u0652 \u062b\u064f\u0648\u0650\u0651\u0628\u064e \u0627\u0644\u0652\u0643\u064f\u0641\u064e\u0651\u0627\u0631\u064f \u0645\u064e\u0627 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u064a\u064e\u0641\u0652\u0639\u064e\u0644\u064f\u0648\u0646\u064e"];
var TOTAL=20,LULUS=80;
var CTA="https://hurufa.com/p/taman-murojaah.html?utm_source=ujian&utm_medium=web&utm_campaign=ujian-almuthaffifin";
/* ===== MESIN ===== */
var CSS=[
"#um,#um *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}",
"#um{max-width:520px;margin:0 auto;min-height:640px;font-family:Nunito,Arial,sans-serif;color:#2d1a5c;background:linear-gradient(#f3ecff,#dccbf8);border-radius:18px;padding:14px 14px 10px;display:flex;flex-direction:column;position:relative;overflow:hidden;line-height:1.35}",
"#um .um-s{display:flex;flex-direction:column;align-items:stretch;text-align:center}",
"#um button{font-family:inherit;cursor:pointer;border:0;color:#fff;background:#6d3fc0;border-radius:16px;font-weight:800;font-size:18px;padding:12px 16px;min-height:56px;box-shadow:0 5px 0 #4a2a8c;margin:8px 0 0;text-transform:none;letter-spacing:0;width:100%;height:auto;line-height:1.2}",
"#um button:active{transform:translateY(3px);box-shadow:0 2px 0 #4a2a8c}",
"#um .um-h{margin:6px 0 4px;font:800 31px/1.15 'Baloo 2',Nunito,Arial,sans-serif;color:#4a2a8c;text-align:center;padding:0}",
"#um .um-h2{margin:6px 0;font:800 26px/1.15 'Baloo 2',Nunito,Arial,sans-serif;color:#4a2a8c}",
"#um .um-p{margin:4px 8px 10px;font-size:15px;font-weight:700}",
"#um svg{display:block;margin:4px auto;max-width:100%}",
"#um .um-in{width:100%;font:800 20px Nunito,Arial,sans-serif;padding:14px;border:3px solid #b79cf0;border-radius:16px;text-align:center;color:#2d1a5c;background:#fff;margin:0;min-height:56px;box-shadow:none}",
"#um .um-err{border-color:#e0575f}",
"#um .um-go{animation:um-pl 1.6s infinite;font-size:22px;background:#6d3fc0}",
"#um .um-top{display:flex;justify-content:space-between;font-weight:800;font-size:17px;margin-bottom:6px}",
"#um .um-pb{height:12px;background:#fff;border-radius:8px;overflow:hidden;margin-bottom:10px}",
"#um .um-pf{height:100%;background:#7bc47f;border-radius:8px;transition:width .3s}",
"#um .um-ins{margin:4px 0 8px;font-weight:800;font-size:16px;color:#4a2a8c}",
"#um .um-ar{font-family:Amiri,'Traditional Arabic',serif;font-weight:700;direction:rtl}",
"#um .um-q{background:#4a2a8c;color:#fff;border-radius:16px;padding:12px 14px;font-size:28px;line-height:2.1;margin-bottom:12px;box-shadow:0 5px 0 #2f1763;direction:rtl;text-align:center}",
"#um .um-bl{display:inline-block;min-width:70px;border-bottom:4px solid #c9b4f7;color:#fff}",
"#um .um-o,#um .um-c{background:#fff;color:#2d1a5c;font-family:Amiri,'Traditional Arabic',serif;font-weight:700;font-size:24px;line-height:1.9;box-shadow:0 4px 0 #cdb8f3;direction:rtl}",
"#um .um-o{padding:8px 14px}",
"#um .um-c{width:auto;margin:0;padding:4px 14px;min-height:50px}",
"#um .um-ok{background:#7bd08f!important;box-shadow:0 4px 0 #3f9b58!important}",
"#um .um-no{background:#f19aa0!important;box-shadow:0 4px 0 #c4545c!important}",
"#um .um-sl{min-height:76px;background:#4a2a8c;border:3px dashed #b79cf0;border-radius:16px;padding:8px;display:flex;flex-wrap:wrap;gap:8px;direction:rtl;margin-bottom:10px}",
"#um .um-pool{background:transparent;border-color:transparent}",
"#um .um-off{opacity:.45}",
"#um .um-fb{margin-top:8px;font-weight:800}",
"#um .um-card{background:#fff;border-radius:20px;padding:14px;margin:6px 0;border:3px solid #b79cf0}",
"#um .um-nm{font:800 22px 'Baloo 2',Nunito,Arial,sans-serif;word-break:break-word}",
"#um .um-sc{font:800 84px/1.05 'Baloo 2',Nunito,Arial,sans-serif;color:#6d3fc0}",
"#um .um-ft{margin-top:auto;padding-top:12px;text-align:center;font-weight:800;font-size:14px;color:#6d3fc0}",
"#um a.um-cta{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:14px;padding:14px;border-radius:16px;background:#3f9b58;color:#fff;font-weight:800;font-size:17px;text-decoration:none;box-shadow:0 5px 0 #2b7440;animation:um-wg 3.5s infinite;line-height:1.2;text-align:left}",
"#um a.um-cta svg{flex:none;margin:0}",
"#um.um-fs{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9990;overflow:auto;max-width:none;margin:0;border-radius:0;min-height:0;padding:14px}","#um.um-fs>*{width:100%;max-width:520px;margin-left:auto;margin-right:auto}","#um.um-fs .um-top{padding-right:52px}","#um .um-x{position:absolute;top:10px;right:10px;width:44px;min-height:44px;height:44px;padding:0;margin:0;border-radius:50%;background:#fff;box-shadow:0 3px 0 #cdb8f3;display:flex;align-items:center;justify-content:center;z-index:2}","#um button svg{display:inline-block;vertical-align:middle;margin:0 6px 0 0}","#um svg.um-cv{width:260px!important;height:auto!important;aspect-ratio:220/170;max-width:100%!important;margin:4px auto!important}","@media(min-width:600px){#um svg.um-cv{width:300px!important}}","#um svg.um-i1{width:26px!important;height:26px!important;flex:none}","#um svg.um-i2{width:34px!important;height:34px!important;flex:none}","#um svg.um-i3{width:22px!important;height:22px!important;flex:none;margin:0}","@keyframes um-pl{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}",
"@keyframes um-wg{0%,55%,100%{transform:rotate(0)}60%{transform:rotate(-4deg) scale(1.04)}66%{transform:rotate(4deg) scale(1.04)}72%{transform:rotate(-3deg)}78%{transform:rotate(3deg)}84%{transform:rotate(0)}}"
].join("");
var SVG='<svg class="um-cv" viewBox="0 0 220 170" width="260" height="200"><path d="M22 150C14 108 40 88 70 90c8 34-14 56-48 60z" fill="#5cb87a"/><path d="M200 78c8-30-12-52-40-54-6 30 12 50 40 54z" fill="#7bc47f"/><circle cx="100" cy="85" r="60" fill="#fff" stroke="#6d3fc0" stroke-width="5"/><circle cx="100" cy="85" r="44" fill="#b79cf0"/><circle cx="100" cy="85" r="28" fill="#fff" stroke="#6d3fc0" stroke-width="4"/><circle cx="100" cy="85" r="12" fill="#6d3fc0"/><line x1="100" y1="85" x2="164" y2="22" stroke="#3b1f7a" stroke-width="6" stroke-linecap="round"/><path d="M164 22l18-4-4 18z" fill="#3b1f7a"/><path d="M150 36l16-4-4 16z" fill="#6d3fc0"/><rect x="146" y="132" width="26" height="30" rx="3" fill="#8a5be0"/><rect x="172" y="132" width="26" height="30" rx="3" fill="#a982ef"/><line x1="172" y1="134" x2="172" y2="160" stroke="#fff" stroke-width="2"/></svg>';
var ICD='<svg class="um-i1" width="26" height="26" viewBox="0 0 24 24"><path d="M12 4v11m-5-5l5 5 5-5M5 20h14" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var ICC='<svg class="um-i2" width="34" height="34" viewBox="0 0 24 24"><path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15z" fill="#c9f5d3"/><path d="M8 16L17 7M11 7h6v6" stroke="#2b7440" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var ICX='<svg class="um-i3" width="22" height="22" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#4a2a8c" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
var st={n:"",i:0,b:0,q:[],t0:0,ms:0,tm:0,lock:false},POOL=[];
(function(){var i,j,w;for(i=0;i<AY.length;i++){w=AY[i].split(" ");for(j=0;j<w.length;j++)if(POOL.indexOf(w[j])<0)POOL.push(w[j]);}})();
(function(){var s=document.createElement("style");s.textContent=CSS;root.parentNode.insertBefore(s,root);
if(!document.getElementById("um-fn")){var l=document.createElement("link");l.id="um-fn";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Baloo+2:wght@700;800&family=Nunito:wght@700;800&display=swap";root.parentNode.insertBefore(l,root);}})();
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t;}return a;}
function mmss(ms){var s=ms/1000|0,m=s/60|0;s=s%60;return(m<10?"0":"")+m+":"+(s<10?"0":"")+s;}
function xb(){return root.className.indexOf("um-fs")>=0?'<button class="um-x" id="um-x" aria-label="Keluar">'+ICX+'</button>':"";}
function bx(){var b=Q("#um-x");if(b)b.onclick=function(){fs(false);cover();};}
function fs(on){
var d=document,f,r;
try{
if(on){root.className="um-fs";root.scrollTop=0;f=root.requestFullscreen||root.webkitRequestFullscreen;if(f){r=f.call(root);if(r&&r.catch)r.catch(function(){});}}
else{root.className="";f=d.exitFullscreen||d.webkitExitFullscreen;if((d.fullscreenElement||d.webkitFullscreenElement)&&f){r=f.call(d);if(r&&r.catch)r.catch(function(){});}}
}catch(e){}
}
function ft(){return'<div class="um-ft">hurufa.com</div>';}
function Q(i){return root.querySelector(i);}
function mk(i,t){
var w=AY[i].split(" "),o,k,a,d,j;
if(w.length<3&&t!=="s")t="s";
if(t==="s"&&i>=AY.length-1)t="l";
if(t==="s"){a=AY[i+1];d=sh(AY);o=[a];for(j=0;j<d.length&&o.length<4;j++)if(d[j]!==AY[i]&&o.indexOf(d[j])<0)o.push(d[j]);return{t:"s",p:AY[i],a:a,o:sh(o)};}
if(t==="l"){k=Math.random()*w.length|0;a=w[k];d=sh(POOL).filter(function(x){return w.indexOf(x)<0;});return{t:"l",w:w,k:k,a:a,o:sh([a].concat(d.slice(0,3)))};}
return{t:"u",w:w,a:AY[i]};
}
function build(){
var el=[],i,q=[],tp;
for(i=0;i<AY.length;i++)if(AY.indexOf(AY[i])===AY.lastIndexOf(AY[i]))el.push(i);
el=sh(el).slice(0,TOTAL);
tp=sh("sssssssuuuuuulllllll".split(""));
for(i=0;i<el.length;i++)q.push(mk(el[i],tp[i%tp.length]));
return q;
}
function tk(){var e=Q("#um-tm");if(e)e.textContent=mmss(Date.now()-st.t0);}
function cover(){
clearInterval(st.tm);
root.innerHTML=xb()+'<div class="um-s">'+SVG+'<h1 class="um-h">Ujian Hafalan<br>Surah Al-Muthaffifin</h1><p class="um-p">'+TOTAL+' soal: sambung ayat, susun ayat, dan lengkapi ayat. Skor '+LULUS+' ke atas dianggap lulus.</p><input class="um-in" id="um-nm" maxlength="30" placeholder="Tulis namamu" autocomplete="off"><button class="um-go" id="um-go">MULAI</button></div>'+ft();
bx();Q("#um-go").onclick=function(){
var v=Q("#um-nm"),n=v.value.replace(/^\s+|\s+$/g,"");
if(!n){v.className="um-in um-err";v.focus();return;}
st.n=n;try{localStorage.setItem("hrf_nama",n);}catch(e){}st.i=0;st.b=0;st.lock=false;st.q=build();st.t0=Date.now();st.tm=setInterval(tk,1000);fs(true);show();
};
}
function pk(j){return function(){
if(st.lock)return;st.lock=true;
var q=st.q[st.i],bs=root.querySelectorAll(".um-o"),m;
for(m=0;m<bs.length;m++)if(q.o[m]===q.a)bs[m].className+=" um-ok";
if(q.o[j]===q.a)st.b++;else bs[j].className+=" um-no";
setTimeout(nx,1000);
};}
function su(q){
var ch=[],pc=[],i,t=0,sl=Q("#um-sl"),pl=Q("#um-pl"),ck=Q("#um-ck"),fb=Q("#um-fb");
function g(o){return o.x;}
function cp(o,f){var b=document.createElement("button");b.className="um-c";b.textContent=o.x;b.onclick=function(){if(!st.lock){f();dr();}};return b;}
function mv(a,b,o){a.splice(a.indexOf(o),1);b.push(o);}
function dr(){
sl.innerHTML="";pl.innerHTML="";
pc.forEach(function(o){sl.appendChild(cp(o,function(){mv(pc,ch,o);}));});
ch.forEach(function(o){pl.appendChild(cp(o,function(){mv(ch,pc,o);}));});
ck.className="um-go"+(ch.length?" um-off":"");
}
for(i=0;i<q.w.length;i++)ch.push({x:q.w[i]});
do{ch=sh(ch);t++;}while(t<9&&ch.map(g).join(" ")===q.a);
ck.onclick=function(){
if(st.lock||ch.length)return;st.lock=true;
var ok=pc.map(g).join(" ")===q.a;
if(ok){st.b++;fb.textContent="Benar";fb.style.color="#2b7440";}
else{fb.innerHTML='Yang benar:<div class="um-q um-ar" dir="rtl"></div>';fb.lastChild.textContent=q.a;fb.style.color="#b03a42";}
setTimeout(nx,ok?900:2600);
};
dr();
}
function show(){
var q=st.q[st.i],h,k,j;
st.lock=false;
h='<div class="um-top"><b>Soal '+(st.i+1)+' / '+TOTAL+'</b><span id="um-tm">'+mmss(Date.now()-st.t0)+'</span></div><div class="um-pb"><div class="um-pf" style="width:'+(st.i*100/TOTAL)+'%"></div></div>';
if(q.t==="s")h+='<p class="um-ins">Sambung ayat: pilih ayat setelah ini</p><div class="um-q um-ar" dir="rtl">'+q.p+'</div>';
if(q.t==="l"){k=q.w.slice();k[q.k]='<span class="um-bl">&nbsp;&nbsp;&nbsp;&nbsp;</span>';h+='<p class="um-ins">Lengkapi ayat: pilih kata yang hilang</p><div class="um-q um-ar" dir="rtl">'+k.join(" ")+'</div>';}
if(q.t==="u")h+='<p class="um-ins">Susun ayat: ketuk kata sesuai urutan ayat</p><div class="um-sl um-ar" id="um-sl" dir="rtl"></div><div class="um-sl um-pool um-ar" id="um-pl" dir="rtl"></div><button class="um-go um-off" id="um-ck">PERIKSA</button><div class="um-fb" id="um-fb"></div>';
else for(j=0;j<q.o.length;j++)h+='<button class="um-o um-ar" dir="rtl">'+q.o[j]+'</button>';
root.innerHTML=xb()+'<div class="um-s">'+h+'</div>'+ft();bx();
if(q.t==="u")su(q);
else{var bs=root.querySelectorAll(".um-o");for(j=0;j<bs.length;j++)bs[j].onclick=pk(j);}
}
function nx(){st.i++;if(st.i>=TOTAL)fin();else show();}
function lf(x,px,py,r,c){x.save();x.translate(px,py);x.rotate(r);x.fillStyle=c;x.beginPath();x.ellipse(0,0,60,24,0,0,6.3);x.fill();x.restore();}
function dl(){
var c=document.createElement("canvas"),x,a;
c.width=720;c.height=900;x=c.getContext("2d");
x.fillStyle="#f3ecff";x.fillRect(0,0,720,900);
x.fillStyle="#6d3fc0";x.fillRect(0,0,720,250);
lf(x,70,250,-0.6,"#7bc47f");lf(x,650,250,0.6,"#5cb87a");lf(x,650,860,0.5,"#7bc47f");lf(x,70,860,-0.5,"#5cb87a");
x.textAlign="center";x.fillStyle="#fff";
x.font="800 56px 'Baloo 2',Arial,sans-serif";x.fillText("Ujian Hafalan",360,110,640);
x.font="800 44px 'Baloo 2',Arial,sans-serif";x.fillText("Surah Al-Muthaffifin",360,175,640);
x.fillStyle="#2d1a5c";x.font="800 46px Nunito,Arial,sans-serif";x.fillText(st.n,360,380,560);
x.fillStyle="#6d3fc0";x.font="800 180px 'Baloo 2',Arial,sans-serif";x.fillText(String(st.b*5),360,580);
x.fillStyle="#2d1a5c";x.font="800 34px Nunito,Arial,sans-serif";x.fillText("Benar "+st.b+" dari "+TOTAL,360,665);x.fillText("Waktu "+mmss(st.ms),360,715);
x.fillStyle="#6d3fc0";x.font="800 34px Nunito,Arial,sans-serif";x.fillText("hurufa.com",360,845);
a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="hasil-ujian-almuthaffifin-"+(st.n.replace(/[^A-Za-z0-9]+/g,"-")||"peserta")+".png";
root.appendChild(a);a.click();root.removeChild(a);
}
function fin(){
clearInterval(st.tm);st.ms=Date.now()-st.t0;
var sc=st.b*100/TOTAL|0;
root.innerHTML=xb()+'<div class="um-s"><h2 class="um-h2">Hasil Ujian</h2><div class="um-card"><div class="um-nm" id="um-rn"></div><div class="um-sc">'+sc+'</div><div>Benar '+st.b+' dari '+TOTAL+' - Waktu '+mmss(st.ms)+'</div><p class="um-p">'+(sc>=LULUS?"Masya Allah, skormu mencapai "+LULUS+" ke atas.":"Semangat, ulangi murojaah lalu coba lagi.")+'</p></div><button id="um-dl">'+ICD+' Unduh Hasil</button><button id="um-re">Ulangi Ujian</button><a class="um-cta" id="um-cta" target="_blank" rel="noopener">'+ICC+'<span>Ujian surat lain di Taman Murojaah</span></a></div>'+ft();
bx();Q("#um-rn").textContent=st.n;
Q("#um-cta").href=CTA+"&nama="+encodeURIComponent(st.n);
Q("#um-dl").onclick=dl;
Q("#um-re").onclick=cover;
}
cover();
})();
