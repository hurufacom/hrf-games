/* Beranda Hurufa v7 (GitHub / Blogger Loader) - hurufa.com
 * Cara pasang di Blogger (Tampilan HTML):
 * <div id="hb"></div>
 * <script src="https://cdn.jsdelivr.net/gh/USERNAME/REPO@main/beranda-hurufa.js"></script>
 */
(function(){
  if(window.__hbLoaded)return;
  window.__hbLoaded=true;

  function boot(){
    /* 1. Muat Google Fonts sekali saja */
    if(!document.getElementById("hb-fonts")){
      var lf=document.createElement("link");
      lf.id="hb-fonts";
      lf.rel="stylesheet";
      lf.href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap";
      document.head.appendChild(lf);
    }

    /* 2. Suntikkan CSS fullscreen & aman dari tema Blogger */
    if(!document.getElementById("hb-style")){
      var st=document.createElement("style");
      st.id="hb-style";
      st.textContent="/* Beranda Hurufa v7 - hurufa.com. Blogger: tempel di Tampilan HTML. Ubah isi di bagian DATA. */\n:root{\n  --bg:#f6f4fb;\n  --surface:#ffffff;\n  --ink:#21183b;\n  --muted:#675d85;\n  --line:#e7e1f5;\n  --primary:#5b2fc9;\n  --primary-2:#7c4dff;\n  --accent:#e11d74;\n  --emerald:#0d9460;\n  --amber:#f59e0b;\n  --sky:#0284c7;\n  --radius:22px;\n  --shadow-sm:0 2px 10px rgba(45,28,96,.05);\n  --shadow-md:0 10px 28px rgba(45,28,96,.10);\n  --shadow-lg:0 16px 40px rgba(45,28,96,.14);\n}\n#hb{\n  position:fixed;inset:0;z-index:999999;width:100vw;height:100vh;height:100dvh;overflow-y:auto;overflow-x:hidden;\n  background:var(--bg);color:var(--ink);\n  font:500 14.5px/1.48 'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;\n  text-align:left;scroll-behavior:smooth;\n}\n#hb *{box-sizing:border-box;margin:0;padding:0}\n#hb button,#hb input,#hb a{font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;text-decoration:none;-webkit-tap-highlight-color:transparent}\n#hb button{border:0;background:none;color:inherit;cursor:pointer;font-size:14px;box-shadow:none}\n#hb a{color:inherit}\n\n/* Wrapper responsif: ramping di HP, lega & rapi di tablet/desktop */\n#hb .hb-w{width:100%;max-width:960px;margin:0 auto;padding-bottom:136px}\n\n/* ================= HERO HEADER ================= */\n#hb .hb-top{\n  position:relative;overflow:hidden;\n  background:\n    radial-gradient(120% 90% at 95% 5%,rgba(255,214,102,.32) 0%,transparent 52%),\n    radial-gradient(100% 100% at 0% 100%,rgba(167,243,208,.40) 0%,transparent 55%),\n    linear-gradient(145deg,#3d1d8f 0%,#5b2fc9 52%,#7b3fe4 100%);\n  color:#fff;\n  border-radius:0 0 32px 32px;\n  padding:22px 18px 26px;\n  box-shadow:0 12px 32px rgba(61,29,143,.22);\n}\n#hb .hb-geo{position:absolute;pointer-events:none;opacity:.16}\n#hb .hb-geo-1{right:-28px;top:-22px;width:210px;height:210px}\n#hb .hb-geo-2{left:-24px;bottom:-30px;width:140px;height:140px}\n\n#hb .hb-brand-row{\n  position:relative;z-index:2;\n  display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;\n}\n#hb .hb-logo{\n  display:inline-flex;align-items:center;gap:9px;cursor:pointer;\n}\n#hb .hb-logo-mark{\n  width:38px;height:38px;border-radius:12px;\n  background:rgba(255,255,255,.18);backdrop-filter:blur(8px);\n  border:1px solid rgba(255,255,255,.28);\n  display:grid;place-items:center;flex:none;\n}\n#hb .hb-logo-mark svg{width:24px;height:24px}\n#hb .hb-logo-txt{font:800 18px/1 'Baloo 2',sans-serif;letter-spacing:.2px;color:#fff}\n#hb .hb-logo-sub{display:block;font:600 10.5px/1.1 'Plus Jakarta Sans',sans-serif;color:rgba(255,255,255,.78);margin-top:2px}\n#hb .hb-top-act{display:flex;gap:8px}\n#hb .hb-top-btn{\n  display:inline-flex;align-items:center;gap:6px;\n  height:36px;padding:0 12px;border-radius:99px;\n  background:rgba(255,255,255,.16);backdrop-filter:blur(8px);\n  border:1px solid rgba(255,255,255,.24);\n  color:#fff;font-size:12px;font-weight:700;transition:transform .18s,background .18s;\n}\n#hb .hb-top-btn:hover{background:rgba(255,255,255,.26);transform:translateY(-1px)}\n#hb .hb-top-btn svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}\n\n#hb .hb-hero-body{position:relative;z-index:2;max-width:640px}\n#hb h1{font:800 28px/1.15 'Baloo 2',sans-serif;color:#fff;margin-bottom:4px;cursor:pointer}\n#hb .hb-hero-sub{font-size:14px;color:rgba(255,255,255,.88);font-weight:500}\n\n#hb .hb-stats{\n  position:relative;z-index:2;\n  display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;\n}\n#hb .hb-stat{\n  display:inline-flex;align-items:center;gap:6px;\n  padding:5px 11px;border-radius:99px;\n  background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.2);\n  font-size:11.5px;font-weight:700;color:#fff;\n}\n#hb .hb-stat b{color:#fde68a}\n\n/* Search & Level Filter */\n#hb .hb-search-wrap{position:relative;z-index:2;margin:16px 0 12px}\n#hb .hb-s-ic{\n  position:absolute;left:16px;top:50%;transform:translateY(-50%);\n  width:19px;height:19px;stroke:#6d42cf;fill:none;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;\n}\n#hb input#hb-q{\n  display:block;width:100%;height:48px;\n  border:0;border-radius:99px;\n  padding:0 44px 0 46px;background:#fff;\n  font-size:14.5px;font-weight:600;color:var(--ink);\n  box-shadow:0 8px 20px rgba(33,24,59,.14);\n  outline:none;transition:box-shadow .2s;\n}\n#hb input#hb-q:focus{box-shadow:0 0 0 3px rgba(253,230,138,.75),0 10px 24px rgba(33,24,59,.18)}\n#hb input#hb-q::placeholder{color:#8c82a8;font-weight:500}\n#hb .hb-q-clr{\n  display:none;position:absolute;right:10px;top:50%;transform:translateY(-50%);\n  width:30px;height:30px;border-radius:50%;\n  background:#efeafb;color:#5b2fc9;font-size:16px;font-weight:800;\n  place-items:center;\n}\n#hb .hb-q-clr.hb-show{display:grid}\n\n#hb .hb-lv{position:relative;z-index:2;display:flex;gap:8px;flex-wrap:wrap}\n#hb .hb-lv button{\n  flex:1;min-width:68px;height:38px;border-radius:99px;\n  background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22);\n  font-weight:700;font-size:13px;color:#fff;\n  transition:all .18s ease;\n}\n#hb .hb-lv button:hover{background:rgba(255,255,255,.25)}\n#hb .hb-lv button.hb-on{\n  background:#fff;color:var(--primary);\n  box-shadow:0 6px 14px rgba(33,24,59,.18);\n  transform:translateY(-1px);\n}\n\n/* ================= STICKY CATEGORY BAR ================= */\n#hb .hb-cat-bar{\n  position:sticky;top:0;z-index:4;\n  background:rgba(246,244,251,.92);backdrop-filter:blur(12px);\n  border-bottom:1px solid rgba(231,225,245,.8);\n  padding:12px 0 10px;margin-top:4px;\n}\n#hb .hb-cat{\n  display:flex;gap:10px;overflow-x:auto;padding:2px 18px 4px;\n  scrollbar-width:none;-webkit-overflow-scrolling:touch;\n}\n#hb .hb-cat::-webkit-scrollbar{display:none}\n#hb .hb-cat button{\n  flex:none;display:flex;align-items:center;gap:8px;\n  padding:6px 13px 6px 6px;border-radius:99px;\n  background:#fff;border:1px solid var(--line);\n  font-size:12.5px;font-weight:700;color:var(--ink);\n  box-shadow:var(--shadow-sm);\n  transition:all .2s ease;white-space:nowrap;\n}\n#hb .hb-cat button:hover{transform:translateY(-2px);box-shadow:var(--shadow-md)}\n#hb .hb-cat .hb-ci{\n  display:grid;place-items:center;width:34px;height:34px;border-radius:50%;flex:none;\n}\n#hb .hb-cat .hb-ci svg{width:22px;height:22px}\n#hb .hb-cat button.hb-on{\n  background:var(--ink);color:#fff;border-color:var(--ink);\n  box-shadow:0 6px 16px rgba(33,24,59,.22);\n}\n\n/* ================= SECTIONS & HEADINGS ================= */\n#hb .hb-sec{margin-top:26px;padding:0 18px}\n#hb .hb-sec-band{\n  margin:28px 0 0;padding:24px 18px;\n  background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.55));\n  border-top:1px solid rgba(231,225,245,.9);\n  border-bottom:1px solid rgba(231,225,245,.9);\n}\n#hb .hb-sec-band-mint{background:linear-gradient(145deg,#ecfdf5 0%,#f0fdfa 100%);border-color:#d1fae5}\n#hb .hb-sec-band-amber{background:linear-gradient(145deg,#fffbeb 0%,#fef3c7 100%);border-color:#fde68a}\n#hb .hb-sec-band-sky{background:linear-gradient(145deg,#f0f9ff 0%,#e0f2fe 100%);border-color:#bae6fd}\n\n#hb .hb-shd{\n  display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:14px;\n}\n#hb .hb-shd-l{display:flex;align-items:center;gap:10px}\n#hb .hb-shd-dot{\n  width:10px;height:28px;border-radius:99px;flex:none;\n}\n#hb h2{\n  font:800 20px/1.2 'Baloo 2',sans-serif;color:var(--ink);letter-spacing:-.1px;\n}\n#hb .hb-shd-sub{font-size:12.5px;color:var(--muted);font-weight:500;margin-top:1px}\n#hb .hb-pill-cnt{\n  flex:none;padding:4px 10px;border-radius:99px;\n  background:#fff;border:1px solid var(--line);\n  font-size:11.5px;font-weight:800;color:var(--primary);\n  box-shadow:var(--shadow-sm);\n}\n#hb .hb-see-all{\n  flex:none;font-size:12.5px;font-weight:800;color:var(--primary);\n  display:inline-flex;align-items:center;gap:3px;\n}\n#hb .hb-see-all:hover{text-decoration:underline}\n\n/* ================= CAROUSEL (POPULER) ================= */\n#hb .hb-rail{\n  display:flex;gap:14px;overflow-x:auto;padding:6px 18px 16px;\n  margin:0 -18px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;\n  scrollbar-width:none;\n}\n#hb .hb-rail::-webkit-scrollbar{display:none}\n#hb .hb-feat{\n  flex:none;width:236px;scroll-snap-align:start;\n  position:relative;overflow:hidden;\n  border-radius:24px;padding:16px;\n  border:1px solid rgba(255,255,255,.85);\n  box-shadow:var(--shadow-md);\n  display:flex;flex-direction:column;justify-content:space-between;\n  transition:transform .22s ease,box-shadow .22s ease;\n}\n#hb .hb-feat:hover{transform:translateY(-4px);box-shadow:var(--shadow-lg)}\n#hb .hb-feat-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:12px}\n#hb .hb-feat-ic{\n  width:64px;height:64px;border-radius:20px;background:#fff;\n  display:grid;place-items:center;\n  box-shadow:0 8px 18px rgba(33,24,59,.10);\n}\n#hb .hb-feat-ic svg{width:48px;height:48px}\n#hb .hb-badge-hot{\n  padding:4px 9px;border-radius:99px;font-size:10.5px;font-weight:800;\n  background:rgba(255,255,255,.92);color:#be123c;\n  box-shadow:0 2px 8px rgba(0,0,0,.06);\n}\n#hb .hb-feat b{display:block;font:800 16px/1.2 'Baloo 2',sans-serif;color:var(--ink);margin-bottom:3px}\n#hb .hb-feat-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:12px}\n#hb .hb-tag{\n  font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:99px;\n  background:rgba(255,255,255,.78);color:#3f3261;\n}\n#hb .hb-btn-cta{\n  display:inline-flex;align-items:center;justify-content:center;gap:6px;\n  width:100%;height:38px;border-radius:14px;\n  font-size:13px;font-weight:800;color:#fff;\n  background:linear-gradient(135deg,#5b2fc9,#7c4dff);\n  box-shadow:0 6px 14px rgba(91,47,201,.28);\n  transition:transform .16s,filter .16s;\n}\n#hb .hb-btn-cta:hover{filter:brightness(1.06);transform:translateY(-1px)}\n#hb .hb-btn-emerald{background:linear-gradient(135deg,#059669,#10b981);box-shadow:0 6px 14px rgba(5,150,105,.25)}\n#hb .hb-btn-blue{background:linear-gradient(135deg,#0284c7,#38bdf8);box-shadow:0 6px 14px rgba(2,132,199,.25)}\n\n/* ================= GRID CARDS ================= */\n#hb .hb-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#hb .hb-c{\n  position:relative;overflow:hidden;\n  display:flex;flex-direction:column;justify-content:space-between;\n  background:#fff;border:1px solid var(--line);\n  border-radius:22px;padding:13px;\n  box-shadow:var(--shadow-sm);\n  transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease;\n}\n#hb .hb-c:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);border-color:#d2c5f4}\n#hb .hb-c-ready{border-color:#a7f3d0;background:linear-gradient(180deg,#ffffff 0%,#f0fdf9 100%)}\n#hb .hb-c-soon{border-style:dashed;border-color:#d9d0f0}\n#hb .hb-c-ws{border-top:4px solid var(--sky);border-radius:16px 16px 20px 20px}\n#hb .hb-c-more{\n  cursor:pointer;text-align:left;width:100%;\n  border:1.5px dashed #8b5cf6;\n  background:linear-gradient(160deg,#ffffff 0%,#f5f3ff 100%);\n}\n#hb .hb-c-more:hover{border-color:#5b2fc9;background:linear-gradient(160deg,#faf8ff 0%,#ede9fe 100%)}\n\n#hb .hb-c-ic{\n  width:100%;height:78px;border-radius:16px;\n  display:grid;place-items:center;margin-bottom:10px;\n  position:relative;overflow:hidden;\n}\n#hb .hb-c-ic svg{width:54px;height:54px;transition:transform .24s ease}\n#hb .hb-c:hover .hb-c-ic svg{transform:scale(1.09) rotate(-2deg)}\n\n#hb .hb-c-status{\n  position:absolute;top:7px;right:7px;\n  font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:99px;\n  background:rgba(255,255,255,.92);color:var(--emerald);\n  box-shadow:0 2px 6px rgba(0,0,0,.06);\n}\n#hb .hb-c-status-wait{color:#6d5f8d}\n\n#hb .hb-c b{display:block;font:800 14.2px/1.25 'Plus Jakarta Sans',sans-serif;color:var(--ink);margin-bottom:3px}\n#hb .hb-c small{display:block;color:var(--muted);font-size:11.5px;font-weight:600;margin-bottom:9px}\n\n#hb .hb-c-foot{margin-top:auto;display:flex;flex-direction:column;gap:6px}\n#hb .hb-c em{\n  display:flex;align-items:center;justify-content:center;gap:5px;\n  height:34px;border-radius:12px;\n  background:var(--primary);color:#fff;\n  font:800 12px 'Plus Jakarta Sans',sans-serif;font-style:normal;\n}\n#hb .hb-c em.hb-bk{background:linear-gradient(135deg,#059669,#10b981);color:#fff}\n#hb .hb-c em.hb-hj{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff}\n#hb .hb-c em.hb-br{background:linear-gradient(135deg,#0284c7,#0ea5e9);color:#fff}\n#hb .hb-c em.hb-pk{background:linear-gradient(135deg,#e11d74,#f43f5e);color:#fff}\n\n#hb .hb-wait{\n  display:block;text-align:center;font-size:11px;font-weight:700;\n  color:#746894;background:#f3f0fa;padding:4px 8px;border-radius:9px;\n}\n#hb .hb-tell{\n  display:flex;align-items:center;justify-content:center;\n  height:32px;border-radius:11px;\n  background:var(--ink);color:#fff;font-size:11.5px;font-weight:800;\n  transition:background .16s;\n}\n#hb .hb-tell:hover{background:var(--primary)}\n\n/* ================= PROMO BANNERS ================= */\n#hb .hb-ban{\n  position:relative;overflow:hidden;\n  margin:26px 18px 0;padding:20px;border-radius:26px;\n  background:linear-gradient(135deg,#be123c 0%,#d0207a 48%,#6d28d9 100%);\n  color:#fff;box-shadow:0 12px 28px rgba(190,18,60,.22);\n}\n#hb .hb-ban-dec{position:absolute;right:-14px;bottom:-14px;width:130px;height:130px;opacity:.22;pointer-events:none}\n#hb .hb-ban-tag{\n  display:inline-block;padding:3px 10px;border-radius:99px;\n  background:rgba(255,255,255,.2);font-size:10.5px;font-weight:800;letter-spacing:.3px;\n  margin-bottom:8px;\n}\n#hb .hb-ban b{display:block;font:800 20px/1.2 'Baloo 2',sans-serif;margin-bottom:4px}\n#hb .hb-ban p{font-size:13px;color:rgba(255,255,255,.9);max-width:460px;margin-bottom:14px}\n#hb .hb-ban-acts{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:9px}\n#hb .hb-ban a{\n  display:inline-flex;align-items:center;gap:7px;\n  padding:9px 16px;border-radius:99px;\n  background:#fff;color:#9d174d;font-size:12.5px;font-weight:800;\n  box-shadow:0 6px 14px rgba(0,0,0,.12);transition:transform .16s;\n}\n#hb .hb-ban a:hover{transform:translateY(-2px)}\n#hb .hb-ban a.hb-ban-tg{background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.35)}\n\n#hb .hb-quiz-ban{\n  margin:26px 18px 0;padding:18px;border-radius:26px;\n  background:linear-gradient(135deg,#0f172a 0%,#312e81 55%,#4338ca 100%);\n  color:#fff;box-shadow:var(--shadow-md);\n  display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;\n}\n#hb .hb-quiz-ban h3{font:800 18px/1.2 'Baloo 2',sans-serif;margin-bottom:3px}\n#hb .hb-quiz-ban p{font-size:12.5px;color:rgba(255,255,255,.8)}\n#hb .hb-quiz-btn{\n  padding:10px 18px;border-radius:99px;\n  background:linear-gradient(135deg,#fbbf24,#f59e0b);\n  color:#21183b;font-size:13px;font-weight:800;\n  box-shadow:0 6px 16px rgba(245,158,11,.35);\n  transition:transform .16s;\n}\n#hb .hb-quiz-btn:hover{transform:translateY(-2px)}\n\n/* ================= GROUPED TABS / CHIPS ================= */\n#hb .hb-grp-tabs{\n  display:flex;gap:7px;overflow-x:auto;padding-bottom:6px;margin-bottom:12px;\n  scrollbar-width:none;\n}\n#hb .hb-grp-tabs::-webkit-scrollbar{display:none}\n#hb .hb-grp-tabs button{\n  flex:none;padding:6px 12px;border-radius:99px;\n  background:#fff;border:1px solid var(--line);\n  font-size:12px;font-weight:700;color:var(--muted);\n  transition:all .16s;\n}\n#hb .hb-grp-tabs button.hb-on{background:var(--primary);color:#fff;border-color:var(--primary)}\n\n#hb .hb-note{font-size:13px;color:var(--muted);background:#fff;border:1px dashed var(--line);border-radius:16px;padding:14px 16px}\n#hb .hb-empty{text-align:center;padding:30px 18px;background:#fff;border-radius:22px;border:1px dashed var(--line);color:var(--muted)}\n#hb .hb-empty b{display:block;font:800 16px 'Baloo 2',sans-serif;color:var(--ink);margin-bottom:4px}\n\n/* ================= FOOTER ================= */\n#hb .hb-foot{\n  margin:34px 18px 0;padding:22px 18px;border-radius:24px;\n  background:#fff;border:1px solid var(--line);text-align:center;\n}\n#hb .hb-foot b{display:block;font:800 17px 'Baloo 2',sans-serif;color:var(--primary);margin-bottom:4px}\n#hb .hb-foot p{font-size:12.5px;color:var(--muted);margin-bottom:12px}\n#hb .hb-foot-links{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}\n#hb .hb-foot-links a{\n  font-size:12px;font-weight:700;padding:6px 13px;border-radius:99px;\n  background:var(--bg);color:var(--ink);border:1px solid var(--line);\n}\n\n/* ================= BOTTOM DOCK NAV ================= */\n#hb .hb-nav{\n  position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));\n  max-width:500px;margin:auto;\n  display:flex;align-items:flex-end;padding:8px 6px;\n  border-radius:28px;\n  background:rgba(255,255,255,.94);backdrop-filter:blur(16px);\n  border:1px solid rgba(231,225,245,.95);\n  box-shadow:0 12px 32px rgba(45,28,96,.20);\n  z-index:6;\n}\n#hb .hb-nav button{\n  flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;\n  font-size:10.5px;font-weight:700;color:#786f94;padding:3px 0;\n  transition:color .16s,transform .16s;\n}\n#hb .hb-nav button svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#hb .hb-nav button.hb-on{color:var(--primary);font-weight:800}\n#hb .hb-nav .hb-go span{\n  display:grid;place-items:center;width:58px;height:58px;margin-top:-30px;\n  border-radius:50%;\n  background:linear-gradient(135deg,#e11d74,#f43f5e);\n  color:#fff;border:4px solid #fff;\n  box-shadow:0 8px 20px rgba(225,29,116,.40);\n  transition:transform .18s;\n}\n#hb .hb-nav .hb-go:hover span{transform:scale(1.06) translateY(-2px)}\n\n/* ================= FLOATING ACTION PILLS ================= */\n#hb .hb-fl{\n  position:fixed;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));\n  z-index:5;display:flex;flex-direction:column;gap:8px;\n}\n#hb .hb-fl button{\n  display:flex;align-items:center;justify-content:center;\n  width:46px;height:46px;border-radius:50%;color:#fff;\n  box-shadow:0 6px 16px rgba(33,24,59,.22);\n  transition:transform .18s;\n}\n#hb .hb-fl button:hover{transform:scale(1.08)}\n#hb .hb-fl svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}\n#hb #hb-inst{background:linear-gradient(135deg,#059669,#10b981)}\n#hb #hb-share{background:linear-gradient(135deg,#f59e0b,#f97316)}\n\n/* ================= BOTTOM SHEET MODAL ================= */\n#hb .hb-bg{\n  display:none;position:fixed;inset:0;\n  background:rgba(24,14,52,.52);backdrop-filter:blur(4px);\n  z-index:10;align-items:flex-end;justify-content:center;padding:12px;\n}\n#hb .hb-bg.hb-on{display:flex;animation:hbFade .18s ease}\n#hb .hb-sh{\n  width:100%;max-width:520px;max-height:80vh;overflow-y:auto;\n  background:#fff;border-radius:28px;padding:18px 18px 22px;\n  box-shadow:0 20px 50px rgba(0,0,0,.28);\n  animation:hbUp .24s cubic-bezier(.22,1,.36,1);\n}\n#hb .hb-sh-bar{width:42px;height:4px;border-radius:99px;background:#dfd7f4;margin:0 auto 12px}\n#hb .hb-sh h2{margin-bottom:14px;text-align:center}\n#hb .hb-x{\n  display:block;width:100%;margin:16px auto 0;padding:11px 24px;\n  border-radius:14px;background:#f1ecfc;color:var(--primary);\n  font-weight:800;font-size:13.5px;\n}\n\n/* ================= SCROLL REVEAL & PROGRESS ================= */\n#hb .hb-prog{\n  position:fixed;top:0;left:0;height:3px;width:0;z-index:9;\n  background:linear-gradient(90deg,#fbbf24,#e11d74,#7c4dff,#10b981);\n  transition:width .08s linear;\n}\n#hb .hb-rev{opacity:0;transform:translateY(16px);transition:opacity .48s ease,transform .48s cubic-bezier(.22,1,.36,1)}\n#hb .hb-rev.hb-in{opacity:1;transform:translateY(0)}\n\n@keyframes hbFade{from{opacity:0}to{opacity:1}}\n@keyframes hbUp{from{transform:translateY(28px);opacity:.6}to{transform:translateY(0);opacity:1}}\n\n/* ================= RESPONSIVE ================= */\n@media(min-width:640px){\n  #hb .hb-top{padding:28px 28px 32px;border-radius:0 0 36px 36px}\n  #hb h1{font-size:34px}\n  #hb .hb-g{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}\n  #hb .hb-sec,#hb .hb-sec-band{padding-left:24px;padding-right:24px}\n  #hb .hb-ban,#hb .hb-quiz-ban,#hb .hb-foot{margin-left:24px;margin-right:24px}\n  #hb .hb-cat{padding-left:24px;padding-right:24px}\n  #hb .hb-rail{padding-left:24px;padding-right:24px;margin-left:-24px;margin-right:-24px}\n}\n@media(min-width:640px){\n  #hb .hb-fl{display:none}\n}\n@media(min-width:900px){\n  #hb .hb-g{grid-template-columns:repeat(4,minmax(0,1fr))}\n}";
      document.head.appendChild(st);
    }

    /* 3. Siapkan wadah #hb */
    var root=document.getElementById("hb");
    if(!root){
      root=document.createElement("div");
      root.id="hb";
      document.body.appendChild(root);
    }
    root.innerHTML="<div class=\"hb-prog\" id=\"hb-prog\"></div>\n  <div class=\"hb-w\">\n    <div class=\"hb-top\">\n      <!-- Dekorasi bintang & lengkung Islami lembut -->\n      <svg class=\"hb-geo hb-geo-1\" viewBox=\"0 0 200 200\" fill=\"none\">\n        <path d=\"M100 10L120 62L175 50L148 98L190 135L135 142L125 194L88 152L35 170L55 118L10 92L64 78Z\" fill=\"#fff\"/>\n        <circle cx=\"100\" cy=\"100\" r=\"46\" stroke=\"#fde68a\" stroke-width=\"2\" stroke-dasharray=\"6 8\"/>\n      </svg>\n      <svg class=\"hb-geo hb-geo-2\" viewBox=\"0 0 140 140\" fill=\"none\">\n        <circle cx=\"70\" cy=\"70\" r=\"56\" stroke=\"#a7f3d0\" stroke-width=\"10\"/>\n        <circle cx=\"70\" cy=\"70\" r=\"30\" fill=\"#fff\" opacity=\".35\"/>\n      </svg>\n\n      <div class=\"hb-brand-row\">\n        <div class=\"hb-logo\" id=\"hb-logo\">\n          <div class=\"hb-logo-mark\">\n            <svg viewBox=\"0 0 28 28\" fill=\"none\">\n              <path d=\"M14 5C10.5 3.2 6.8 3.2 3.5 4.4V20.2C6.8 19 10.5 19 14 21C17.5 19 21.2 19 24.5 20.2V4.4C21.2 3.2 17.5 3.2 14 5Z\" fill=\"#fde68a\"/>\n              <path d=\"M14 5V21\" stroke=\"#5b2fc9\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n              <circle cx=\"20.5\" cy=\"9.5\" r=\"2.2\" fill=\"#f43f5e\"/>\n              <circle cx=\"8\" cy=\"11\" r=\"1.8\" fill=\"#10b981\"/>\n            </svg>\n          </div>\n          <div>\n            <span class=\"hb-logo-txt\">Hurufa</span>\n            <span class=\"hb-logo-sub\">hurufa.com</span>\n          </div>\n        </div>\n        <div class=\"hb-top-act\">\n          <button class=\"hb-top-btn\" id=\"hb-top-inst\" type=\"button\" title=\"Install aplikasi\">\n            <svg viewBox=\"0 0 24 24\"><path d=\"M12 4v11M8 11l4 4 4-4M5 20h14\"/></svg>\n            Install\n          </button>\n          <button class=\"hb-top-btn\" id=\"hb-top-share\" type=\"button\" title=\"Bagikan Hurufa\">\n            <svg viewBox=\"0 0 24 24\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"M8.6 13.5l6.8 4M15.4 6.5l-6.8 4\"/></svg>\n            Bagikan\n          </button>\n        </div>\n      </div>\n\n      <div class=\"hb-hero-body\">\n        <h1>Assalamu'alaikum</h1>\n        <p class=\"hb-hero-sub\">Mau belajar dan bermain apa hari ini? Pilih aplikasi seru sesuai jenjang si kecil.</p>\n      </div>\n\n      <div class=\"hb-stats\" id=\"hb-stats\"></div>\n\n      <div class=\"hb-search-wrap\">\n        <svg class=\"hb-s-ic\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg>\n        <input id=\"hb-q\" type=\"search\" placeholder=\"Cari aplikasi, surat, atau worksheet...\">\n        <button class=\"hb-q-clr\" id=\"hb-q-clr\" type=\"button\" aria-label=\"Hapus pencarian\">\u00d7</button>\n      </div>\n\n      <div class=\"hb-lv\" id=\"hb-lv\"></div>\n    </div>\n\n    <div class=\"hb-cat-bar\"><div class=\"hb-cat\" id=\"hb-cat\"></div></div>\n    <div id=\"hb-main\"></div>\n\n    <footer class=\"hb-foot\">\n      <b>Hurufa \u2014 Teman Belajar Islami</b>\n      <p>Kumpulan aplikasi edukasi dan worksheet printable untuk PAUD, TK, dan SD.</p>\n      <div class=\"hb-foot-links\">\n        <a target=\"_blank\" rel=\"noopener\" href=\"https://whatsapp.com/channel/0029Vb8tP3C4IBhBoShl7I3z\">Saluran WhatsApp</a>\n        <a target=\"_blank\" rel=\"noopener\" href=\"https://t.me/hurufacom\">Channel Telegram</a>\n      </div>\n    </footer>\n  </div>\n\n  <div class=\"hb-fl\">\n    <button id=\"hb-inst\" type=\"button\" title=\"Install Hurufa\" aria-label=\"Install Hurufa\">\n      <svg viewBox=\"0 0 24 24\"><path d=\"M12 4v11M8 11l4 4 4-4M5 20h14\"/></svg>\n    </button>\n    <button id=\"hb-share\" type=\"button\" title=\"Bagikan Hurufa\" aria-label=\"Bagikan Hurufa\">\n      <svg viewBox=\"0 0 24 24\"><circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"M8.6 13.5l6.8 4M15.4 6.5l-6.8 4\"/></svg>\n    </button>\n  </div>\n\n  <div class=\"hb-nav\" id=\"hb-nav\"></div>\n\n  <div class=\"hb-bg\" id=\"hb-bg\">\n    <div class=\"hb-sh\">\n      <div class=\"hb-sh-bar\"></div>\n      <h2 id=\"hb-st\"></h2>\n      <div class=\"hb-g\" id=\"hb-pick\"></div>\n      <button class=\"hb-x\" id=\"hb-x\" type=\"button\">Tutup</button>\n    </div>\n  </div>";

    /* 4. Kunci scroll halaman Blogger di belakang overlay */
    try{
      document.documentElement.style.overflow="hidden";
      document.body.style.overflow="hidden";
    }catch(e){}

    /* 5. Logika & DATA Hurufa */
    /* ===== DATA ===== */
var WA="https://whatsapp.com/channel/0029Vb8tP3C4IBhBoShl7I3z",TG="https://t.me/hurufacom",P="https://www.hurufa.com/p/";
var CAT=[
  ["mtk","Matematika","#e0f2fe","#0284c7"],
  ["arab","Bahasa Arab","#fce7f3","#db2777"],
  ["seni","Seni","#fef3c7","#d97706"],
  ["quran","Hafalan Qur'an","#d1fae5","#059669"],
  ["ipas","IPAS","#e0e7ff","#4f46e5"],
  ["lain","Lainnya","#f3e8ff","#7c3aed"],
  ["ws","Worksheet","#ffedd5","#ea580c"]
];
/* [judul, kategori, jenjang, halaman, populer]. Halaman kosong = "Menunggu" */
var APP=[
  ["Taman Murojaah","quran","TK SD","taman-murojaah.html",1],
  ["Matematikana","mtk","SD","matematikana.html",1],
  ["Jelajah Matematika","mtk","SD","jelajah-matematika.html",1],
  ["Hijaiyah Playland","arab","PAUD TK SD","hijaiyah-playland.html",1],
  ["TTS Islami","lain","SD","tts-islami-t.html",1],
  ["StatusHafalan","quran","PAUD TK SD","status-hafalan.html",0],
  ["Sambung Ayat","quran","SD","sambung-ayat.html",0],
  ["Kebun Sedekah","lain","TK SD","kebun-sedekah_0487348656.html",0],
  ["Bedah Surat An-Naba","quran","PAUD TK SD","",0],
  ["Tamyiz Studio","quran","PAUD TK SD","",0],
  ["Pra-Tahfidz","quran","PAUD TK SD","",0],
  ["Mutqin","quran","PAUD TK SD","",0],
  ["Kosakata Qur'ani Harian","arab","PAUD TK SD","",0],
  ["Bahasa Arab","arab","PAUD TK SD","",0],
  ["Ayo Ngaji","arab","PAUD TK SD","",0],
  ["Ayo Hitung","mtk","PAUD TK SD","",0],
  ["Ekspedisi Pulau Angka","mtk","PAUD TK SD","",0],
  ["Perkalian Madura","mtk","PAUD TK SD","",0],
  ["Game Supermarket","mtk","PAUD TK SD","",0],
  ["Healing ke Suramadu","mtk","PAUD TK SD","",0],
  ["UcapanHurufa","seni","PAUD TK SD","",0],
  ["SVG Maker","seni","PAUD TK SD","",0],
  ["Hayawan","ipas","PAUD TK SD","",0],
  ["Teropong Waktu","ipas","PAUD TK SD","",0],
  ["Bahasa Inggris","lain","PAUD TK SD","",0],
  ["Kedai Hadiah","lain","PAUD TK SD","",0],
  ["Aktivia","lain","PAUD TK SD","",0],
  ["Zuramadu","lain","PAUD TK SD","",0],
  ["Worksheet Studio","lain","PAUD TK SD","",0]
];
var WS=[
  ["Ayat Mirip Juz 30","quran","SD","kosakata-quran.html"],
  ["Worksheet Perkalian","mtk","SD","worksheet-perkalian.html"],
  ["600 Kosakata Al-Qur'an","arab","SD",""],
  ["TTS Adab #wt001","ws","SD",""],
  ["Teman Libur Kelas 1","ws","SD",""],
  ["Gunting Tempel Kelas 1","ws","SD",""],
  ["Mega Activity Book","ws","TK SD",""],
  ["Kurikulum Liburan Kelas 1","ws","SD",""],
  ["Worksheet Madura","ws","SD",""]
];
var AFF={
  "Buku":[
    ["Latihan Menulis Ayat Juz 29-30","907DzPEqOe"],
    ["Aqidah Tauhid Anak","4qHPaPXltn"],
    ["Fikih Kelas 1-6","8pnYSrc6j1"],
    ["Akhlak Kelas 1-6","60TN5shAaE"]
  ],
  "Hadiah si kecil":[
    ["Kolam Renang Jumbo","7fbuvWbXsp"],
    ["Pasir Ajaib Edukasi","2gDEyZAvMV"],
    ["Tenda Anak","5LE09Wzhp3"]
  ]
};
/* ================ */

/* Palette backdrop lembut per kategori / item */
var TINTS=[
  "linear-gradient(135deg,#ecfdf5,#d1fae5)",
  "linear-gradient(135deg,#eff6ff,#dbeafe)",
  "linear-gradient(135deg,#fdf2f8,#fce7f3)",
  "linear-gradient(135deg,#fffbeb,#fef3c7)",
  "linear-gradient(135deg,#f5f3ff,#ede9fe)",
  "linear-gradient(135deg,#f0fdfa,#ccfbf1)",
  "linear-gradient(135deg,#fff7ed,#ffedd5)"
];

/* Ikon SVG warna-warni multi-elemen untuk SETIAP aplikasi, worksheet & kategori */
var ICONS={
  /* --- KATEGORI --- */
  "cat:mtk":'<rect x="4" y="4" width="16" height="16" rx="4" fill="#38bdf8"/><rect x="12" y="4" width="8" height="8" rx="2" fill="#f59e0b"/><path d="M7.5 9.5h4M9.5 7.5v4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M14.2 8h3.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M7.8 14.2l3.4 3.4M11.2 14.2l-3.4 3.4" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/><path d="M14 15.2h4M14 17.6h4" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>',
  "cat:arab":'<rect x="3" y="4" width="15" height="12" rx="4" fill="#ec4899"/><path d="M7 16l-2.5 3.5L10 16" fill="#ec4899"/><circle cx="17.5" cy="14" r="4.5" fill="#fbbf24"/><path d="M7 9.5c2 0 4.5-.8 6.5-1.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="10.5" cy="12" r="1.1" fill="#fde047"/><circle cx="17.5" cy="14" r="1.5" fill="#fff"/>',
  "cat:seni":'<circle cx="12" cy="12" r="8.5" fill="#fde68a"/><circle cx="9" cy="9" r="2" fill="#f43f5e"/><circle cx="14.5" cy="8.5" r="2" fill="#0ea5e9"/><circle cx="8" cy="14" r="1.8" fill="#10b981"/><path d="M13 13l5-5 2.5 2.5-5 5-3 .5z" fill="#7c3aed"/>',
  "cat:quran":'<path d="M12 6C9.5 4.2 6.5 4.2 3.5 5.4v12.5c3-1.2 6-1.2 8.5.6 2.5-1.8 5.5-1.8 8.5-.6V5.4C17.5 4.2 14.5 4.2 12 6z" fill="#10b981"/><path d="M12 6v12.5" stroke="#fef08a" stroke-width="1.8"/><path d="M6.5 9h3M14.5 9h3" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="4.2" r="1.8" fill="#f59e0b"/>',
  "cat:ipas":'<circle cx="12" cy="12" r="8.5" fill="#38bdf8"/><path d="M6.5 13c1.5-2.5 3.8-2.5 4.8-.5s3.2.5 4.5-1.8c1-1.8 2.2-1 2.7-.2" fill="#22c55e"/><circle cx="16.5" cy="7.5" r="2.2" fill="#fbbf24"/><circle cx="8" cy="8" r="1.3" fill="#fff"/>',
  "cat:lain":'<rect x="4" y="4" width="7" height="7" rx="2.5" fill="#8b5cf6"/><rect x="13" y="4" width="7" height="7" rx="2.5" fill="#ec4899"/><rect x="4" y="13" width="7" height="7" rx="2.5" fill="#14b8a6"/><circle cx="16.5" cy="16.5" r="3.6" fill="#f59e0b"/>',
  "cat:ws":'<rect x="5" y="3" width="14" height="18" rx="3" fill="#fb923c"/><rect x="7.5" y="6" width="9" height="12" rx="1.5" fill="#fff"/><path d="M9.5 9.5h5M9.5 12.5h5M9.5 15.5h3" stroke="#0284c7" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.5" cy="16.5" r="2.4" fill="#10b981"/>',

  /* --- 29 APLIKASI (UNIK & WARNA-WARNI MULTI-ELEMEN) --- */
  "Taman Murojaah":'<rect x="4" y="26" width="40" height="16" rx="8" fill="#86efac"/><ellipse cx="14" cy="30" rx="10" ry="7" fill="#10b981"/><ellipse cx="34" cy="31" rx="11" ry="7" fill="#059669"/><path d="M24 17c-4-3-9-3-13-1v15c4-2 9-2 13 1 4-3 9-3 13-1V16c-4-2-9-2-13 1z" fill="#fff7ed" stroke="#047857" stroke-width="2"/><path d="M24 17v15" stroke="#10b981" stroke-width="2"/><path d="M15 21h5M15 25h5M28 21h5M28 25h5" stroke="#059669" stroke-width="1.8" stroke-linecap="round"/><circle cx="24" cy="9.5" r="4.5" fill="#fbbf24"/><circle cx="26" cy="8.5" r="3.6" fill="#ecfdf5"/><circle cx="10" cy="12" r="3" fill="#f472b6"/><circle cx="10" cy="12" r="1.2" fill="#fde047"/><circle cx="38" cy="14" r="2.5" fill="#38bdf8"/>',
  "Matematikana":'<rect x="6" y="7" width="36" height="34" rx="10" fill="#dbeafe"/><rect x="10" y="11" width="12" height="12" rx="4" fill="#0284c7"/><rect x="26" y="11" width="12" height="12" rx="4" fill="#f43f5e"/><rect x="10" y="26" width="12" height="12" rx="4" fill="#10b981"/><rect x="26" y="26" width="12" height="12" rx="4" fill="#f59e0b"/><path d="M16 14v6M13 17h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M29 17h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M13.5 29.5l5 5M18.5 29.5l-5 5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M29 30.2h6M29 33.8h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="7" r="4" fill="#fde047" stroke="#fff" stroke-width="1.5"/>',
  "Jelajah Matematika":'<ellipse cx="24" cy="36" rx="18" ry="6" fill="#7dd3fc"/><path d="M11 33c0-7 6-12 13-12s13 5 13 12z" fill="#fde68a"/><path d="M14 29c5-4 14-4 20 1" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="3 3" fill="none"/><path d="M24 9c-4.5 0-8 3.4-8 7.6 0 5.4 8 12.4 8 12.4s8-7 8-12.4C32 12.4 28.5 9 24 9z" fill="#ef4444"/><circle cx="24" cy="16.5" r="3.4" fill="#fff"/><circle cx="11" cy="13" r="3" fill="#8b5cf6"/><circle cx="38" cy="15" r="3" fill="#10b981"/>',
  "Hijaiyah Playland":'<rect x="7" y="18" width="16" height="16" rx="4" fill="#ec4899"/><rect x="25" y="18" width="16" height="16" rx="4" fill="#3b82f6"/><rect x="16" y="7" width="16" height="15" rx="4" fill="#fbbf24"/><path d="M24 10v9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="12" r="1.3" fill="#be123c"/><path d="M11 26c2 2 5 2 8 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="15" cy="30" r="1.6" fill="#fde047"/><path d="M29 25c2 3 5 3 8 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="33" cy="22.5" r="1.5" fill="#fde047"/><path d="M10 38h28" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>',
  "TTS Islami":'<rect x="7" y="7" width="32" height="32" rx="7" fill="#ede9fe"/><rect x="10" y="10" width="8" height="8" rx="2" fill="#7c3aed"/><rect x="19" y="10" width="8" height="8" rx="2" fill="#fff"/><rect x="28" y="10" width="8" height="8" rx="2" fill="#ec4899"/><rect x="10" y="19" width="8" height="8" rx="2" fill="#fff"/><rect x="19" y="19" width="8" height="8" rx="2" fill="#10b981"/><rect x="28" y="19" width="8" height="8" rx="2" fill="#fff"/><rect x="10" y="28" width="8" height="8" rx="2" fill="#f59e0b"/><rect x="19" y="28" width="8" height="8" rx="2" fill="#fff"/><rect x="28" y="28" width="8" height="8" rx="2" fill="#0ea5e9"/><path d="M28 29l11-11 4 4-11 11-5 1z" fill="#fbbf24" stroke="#fff" stroke-width="1.4"/>',
  "StatusHafalan":'<rect x="8" y="7" width="32" height="34" rx="7" fill="#e0f2fe"/><rect x="16" y="4" width="16" height="6" rx="3" fill="#0284c7"/><rect x="13" y="26" width="5" height="9" rx="2" fill="#f59e0b"/><rect x="21.5" y="21" width="5" height="14" rx="2" fill="#8b5cf6"/><rect x="30" y="15" width="5" height="20" rx="2" fill="#10b981"/><path d="M12 19l6-5 6 3 9-7" stroke="#e11d74" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="33" cy="10" r="2.6" fill="#fde047" stroke="#e11d74" stroke-width="1.4"/>',
  "Sambung Ayat":'<rect x="6" y="12" width="16" height="24" rx="5" fill="#10b981"/><rect x="26" y="12" width="16" height="24" rx="5" fill="#0ea5e9"/><path d="M10 18h8M10 23h8M10 28h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M30 18h8M30 23h8M30 28h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="6.5" fill="#fbbf24" stroke="#fff" stroke-width="2"/><path d="M21 24h6M24 21v6" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>',
  "Kebun Sedekah":'<path d="M16 32h16l-2 9H18z" fill="#ea580c"/><rect x="14" y="29" width="20" height="4" rx="2" fill="#fb923c"/><path d="M24 29V15" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><path d="M24 21c-6 0-10-4-10-9 6 0 10 4 10 9z" fill="#22c55e"/><path d="M24 19c6 0 10-4 10-9-6 0-10 4-10 9z" fill="#10b981"/><circle cx="24" cy="10" r="5" fill="#fbbf24"/><circle cx="24" cy="10" r="2.5" fill="#fef08a"/><circle cx="13" cy="22" r="2.8" fill="#f43f5e"/><circle cx="35" cy="22" r="2.4" fill="#38bdf8"/>',
  "Bedah Surat An-Naba":'<rect x="7" y="7" width="34" height="34" rx="10" fill="#1e293b"/><circle cx="18" cy="16" r="6" fill="#fde047"/><circle cx="20.5" cy="14.5" r="5" fill="#1e293b"/><circle cx="31" cy="13" r="1.8" fill="#fff"/><circle cx="35" cy="20" r="1.4" fill="#38bdf8"/><circle cx="24" cy="24" r="9" fill="rgba(56,189,248,.35)" stroke="#38bdf8" stroke-width="2.8"/><path d="M30.5 30.5l6.5 6.5" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>',
  "Tamyiz Studio":'<rect x="6" y="10" width="36" height="28" rx="8" fill="#fef3c7"/><rect x="10" y="14" width="12" height="12" rx="4" fill="#10b981"/><rect x="26" y="14" width="12" height="12" rx="4" fill="#ec4899"/><rect x="10" y="29" width="28" height="5" rx="2.5" fill="#6366f1"/><circle cx="16" cy="20" r="2.6" fill="#fff"/><circle cx="32" cy="20" r="2.6" fill="#fde047"/>',
  "Pra-Tahfidz":'<path d="M8 31a16 16 0 0 1 32 0" stroke="#f43f5e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M13 31a11 11 0 0 1 22 0" stroke="#fbbf24" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M18 31a6 6 0 0 1 12 0" stroke="#10b981" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="10" y="31" width="28" height="7" rx="3.5" fill="#38bdf8"/><circle cx="24" cy="10" r="3" fill="#8b5cf6"/>',
  "Mutqin":'<path d="M24 6l14 5v10c0 9-6 16-14 20-8-4-14-11-14-20V11z" fill="#059669"/><path d="M24 10l10 3.6v7.4c0 6.8-4.2 12-10 15-5.8-3-10-8.2-10-15v-7.4z" fill="#10b981"/><path d="M24 14l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z" fill="#fde047"/>',
  "Kosakata Qur'ani Harian":'<rect x="7" y="9" width="34" height="32" rx="7" fill="#fff"/><rect x="7" y="9" width="34" height="11" rx="7" fill="#e11d74"/><rect x="14" y="5" width="4" height="8" rx="2" fill="#fbbf24"/><rect x="30" y="5" width="4" height="8" rx="2" fill="#fbbf24"/><rect x="12" y="24" width="10" height="5" rx="2" fill="#10b981"/><rect x="26" y="24" width="10" height="5" rx="2" fill="#38bdf8"/><rect x="12" y="32" width="24" height="4" rx="2" fill="#ede9fe"/>',
  "Bahasa Arab":'<rect x="5" y="9" width="26" height="20" rx="8" fill="#db2777"/><path d="M10 29l-3 7 8-7" fill="#db2777"/><rect x="19" y="18" width="24" height="17" rx="7" fill="#fbbf24"/><path d="M11 19h14" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="18" cy="14.5" r="2" fill="#fde047"/><path d="M25 26.5h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="31" cy="22.5" r="1.6" fill="#7c3aed"/>',
  "Ayo Ngaji":'<path d="M9 36l15-10 15 10" stroke="#92400e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M24 20c-4-4-10-4-14-2v9c4-2 10-2 14 2 4-4 10-4 14-2v-9c-4-2-10-2-14 2z" fill="#14b8a6"/><path d="M24 20v9" stroke="#fef08a" stroke-width="2"/><circle cx="24" cy="10" r="4.5" fill="#fbbf24"/><circle cx="12" cy="11" r="2.2" fill="#f472b6"/><circle cx="36" cy="11" r="2.2" fill="#38bdf8"/>',
  "Ayo Hitung":'<rect x="6" y="8" width="36" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><path d="M8 17h32M8 25h32M8 33h32" stroke="#92400e" stroke-width="1.8"/><circle cx="14" cy="17" r="3.4" fill="#ef4444"/><circle cx="22" cy="17" r="3.4" fill="#ef4444"/><circle cx="32" cy="17" r="3.4" fill="#3b82f6"/><circle cx="16" cy="25" r="3.4" fill="#10b981"/><circle cx="24" cy="25" r="3.4" fill="#10b981"/><circle cx="34" cy="25" r="3.4" fill="#fbbf24"/><circle cx="18" cy="33" r="3.4" fill="#8b5cf6"/><circle cx="28" cy="33" r="3.4" fill="#ec4899"/>',
  "Ekspedisi Pulau Angka":'<rect x="4" y="29" width="40" height="12" rx="6" fill="#0ea5e9"/><ellipse cx="24" cy="29" rx="14" ry="7" fill="#fde68a"/><path d="M22 25c0-6-3-11-3-11" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M19 14c-4-2-8 1-8 1M19 14c3-4 8-2 8-2M19 14c4 1 6 5 6 5" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><path d="M31 24v-9l6 3-6 3" fill="#e11d74"/><circle cx="10" cy="13" r="4" fill="#fbbf24"/>',
  "Perkalian Madura":'<rect x="6" y="7" width="36" height="34" rx="9" fill="#9f1239"/><rect x="10" y="11" width="12" height="12" rx="3" fill="#fbbf24"/><rect x="26" y="11" width="12" height="12" rx="3" fill="#fde047"/><rect x="10" y="26" width="12" height="12" rx="3" fill="#10b981"/><rect x="26" y="26" width="12" height="12" rx="3" fill="#38bdf8"/><path d="M13 14l6 6M19 14l-6 6" stroke="#9f1239" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="17" r="3.2" fill="#e11d74"/><circle cx="16" cy="32" r="3.2" fill="#fff"/><circle cx="32" cy="32" r="3.2" fill="#1e3a8a"/>',
  "Game Supermarket":'<path d="M7 18h34l-3 20H10z" fill="#e0f2fe"/><path d="M5 13h38l-3 6H8z" fill="#ef4444"/><rect x="12" y="13" width="6" height="6" fill="#fff"/><rect x="24" y="13" width="6" height="6" fill="#fff"/><rect x="36" y="13" width="4" height="6" fill="#fff"/><rect x="13" y="24" width="22" height="10" rx="3" fill="#14b8a6"/><circle cx="18" cy="24" r="3.5" fill="#f43f5e"/><circle cx="25" cy="23" r="3.5" fill="#fbbf24"/><circle cx="31" cy="24" r="3.2" fill="#22c55e"/>',
  "Healing ke Suramadu":'<rect x="5" y="7" width="38" height="25" rx="9" fill="#fed7aa"/><circle cx="34" cy="15" r="5" fill="#f97316"/><rect x="5" y="29" width="38" height="12" rx="6" fill="#0284c7"/><path d="M15 29V15M33 29V15" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><path d="M6 27h36" stroke="#fff" stroke-width="2.4"/><path d="M15 16l-8 11M15 16l8 11M33 16l-8 11M33 16l8 11" stroke="#f59e0b" stroke-width="1.3"/>',
  "UcapanHurufa":'<rect x="6" y="17" width="36" height="23" rx="6" fill="#ec4899"/><path d="M12 10h24v18H12z" fill="#fff" rx="3"/><path d="M6 19l18 12 18-12" stroke="#f9a8d4" stroke-width="2.4" fill="none"/><path d="M24 19c-2-2.5-5-1.5-5 1 0 2.5 5 5 5 5s5-2.5 5-5c0-2.5-3-3.5-5-1z" fill="#f43f5e"/><circle cx="16" cy="14" r="2" fill="#fbbf24"/><circle cx="32" cy="14" r="2" fill="#10b981"/>',
  "SVG Maker":'<rect x="6" y="7" width="36" height="34" rx="9" fill="#312e81"/><path d="M12 31C14 16 32 14 35 28" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="12" cy="31" r="4" fill="#f43f5e"/><circle cx="23" cy="18" r="4" fill="#fbbf24"/><circle cx="35" cy="28" r="4" fill="#10b981"/><path d="M12 14h22" stroke="#a78bfa" stroke-width="1.8" stroke-dasharray="3 3"/>',
  "Hayawan":'<rect x="5" y="7" width="38" height="34" rx="10" fill="#fef9c3"/><ellipse cx="24" cy="36" rx="18" ry="6" fill="#86efac"/><circle cx="36" cy="14" r="4.5" fill="#fbbf24"/><circle cx="16" cy="23" r="6" fill="#ea580c"/><circle cx="24" cy="24" r="8" fill="#f59e0b"/><circle cx="21.5" cy="22" r="1.4" fill="#21183b"/><circle cx="26.5" cy="22" r="1.4" fill="#21183b"/><ellipse cx="24" cy="26" rx="2.8" ry="1.8" fill="#fde68a"/><circle cx="18" cy="17" r="2.6" fill="#ea580c"/><circle cx="30" cy="17" r="2.6" fill="#ea580c"/>',
  "Teropong Waktu":'<rect x="6" y="7" width="36" height="34" rx="10" fill="#1e3a8a"/><circle cx="14" cy="14" r="2" fill="#fde047"/><circle cx="35" cy="12" r="2.4" fill="#38bdf8"/><circle cx="37" cy="26" r="1.6" fill="#f472b6"/><path d="M14 29l17-12 5 6-17 12z" fill="#f59e0b"/><circle cx="33.5" cy="20" r="4.5" fill="#7dd3fc" stroke="#fff" stroke-width="1.8"/><path d="M19 31l-4 7M24 31l4 7" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round"/>',
  "Bahasa Inggris":'<rect x="5" y="8" width="25" height="20" rx="8" fill="#0284c7"/><rect x="18" y="20" width="25" height="19" rx="8" fill="#f43f5e"/><text x="17.5" y="22.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans,sans-serif">ABC</text><circle cx="30.5" cy="29.5" r="5" fill="#fde047"/><path d="M26 29.5h9M30.5 24.5v10" stroke="#f43f5e" stroke-width="1.4"/>',
  "Kedai Hadiah":'<rect x="8" y="20" width="32" height="20" rx="5" fill="#e11d74"/><rect x="6" y="15" width="36" height="8" rx="3" fill="#f43f5e"/><rect x="21" y="15" width="6" height="25" fill="#fde047"/><circle cx="19" cy="11" r="4.2" fill="#fbbf24"/><circle cx="29" cy="11" r="4.2" fill="#fbbf24"/><circle cx="37" cy="9" r="2.2" fill="#38bdf8"/><circle cx="11" cy="9" r="2.2" fill="#10b981"/>',
  "Aktivia":'<circle cx="24" cy="24" r="17" fill="#ede9fe"/><circle cx="24" cy="24" r="12" fill="#10b981"/><path d="M24 11l3 6.5 7 .9-5.2 4.8 1.3 6.8-6.1-3.3-6.1 3.3 1.3-6.8-5.2-4.8 7-.9z" fill="#fbbf24"/><circle cx="38" cy="11" r="3" fill="#e11d74"/><circle cx="10" cy="36" r="2.6" fill="#0ea5e9"/>',
  "Zuramadu":'<rect x="5" y="7" width="38" height="34" rx="10" fill="#e0f2fe"/><circle cx="34" cy="15" r="5" fill="#f43f5e"/><rect x="5" y="31" width="38" height="10" rx="5" fill="#0284c7"/><rect x="19" y="14" width="10" height="19" rx="3" fill="#f59e0b"/><path d="M16 15l8-7 8 7z" fill="#10b981"/><rect x="22" y="21" width="4" height="6" rx="1.5" fill="#fff"/>',
  "Worksheet Studio":'<rect x="12" y="6" width="26" height="30" rx="4" fill="#c4b5fd" transform="rotate(6 25 21)"/><rect x="8" y="9" width="26" height="30" rx="4" fill="#fff" stroke="#0d9460" stroke-width="2"/><path d="M13 16h14M13 22h14M13 28h9" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/><path d="M27 32l10-10 4 4-10 10-5 1z" fill="#f59e0b"/>',

  /* --- WORKSHEET --- */
  "Ayat Mirip Juz 30":'<rect x="8" y="6" width="28" height="36" rx="5" fill="#d1fae5" stroke="#059669" stroke-width="2"/><path d="M13 14h16M13 20h16M13 26h10" stroke="#047857" stroke-width="2.2" stroke-linecap="round"/><circle cx="33" cy="31" r="7" fill="#fbbf24" stroke="#fff" stroke-width="2"/><path d="M30 31h6" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>',
  "Worksheet Perkalian":'<rect x="8" y="6" width="32" height="36" rx="5" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/><rect x="13" y="12" width="9" height="9" rx="2" fill="#f43f5e"/><rect x="26" y="12" width="9" height="9" rx="2" fill="#f59e0b"/><path d="M15 14l5 5M20 14l-5 5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M28 15h5M28 18h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M13 27h22M13 33h14" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>',
  "600 Kosakata Al-Qur'an":'<rect x="7" y="7" width="34" height="34" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="2"/><circle cx="24" cy="20" r="9" fill="#ec4899"/><text x="24" y="24" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans,sans-serif">600</text><path d="M13 34h22" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>',
  "TTS Adab #wt001":'<rect x="8" y="6" width="32" height="36" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><rect x="13" y="12" width="7" height="7" rx="1.5" fill="#8b5cf6"/><rect x="21" y="12" width="7" height="7" rx="1.5" fill="#fff"/><rect x="29" y="12" width="7" height="7" rx="1.5" fill="#10b981"/><rect x="13" y="20" width="7" height="7" rx="1.5" fill="#fff"/><rect x="21" y="20" width="7" height="7" rx="1.5" fill="#f43f5e"/><rect x="29" y="20" width="7" height="7" rx="1.5" fill="#fff"/><path d="M13 33h22" stroke="#ea580c" stroke-width="2.4" stroke-linecap="round"/>',
  "Teman Libur Kelas 1":'<rect x="7" y="7" width="34" height="34" rx="7" fill="#fef3c7"/><circle cx="32" cy="15" r="5" fill="#f59e0b"/><path d="M9 31c5-5 11-5 16 0s11 5 14 0v8H9z" fill="#38bdf8"/><rect x="13" y="13" width="11" height="14" rx="2" fill="#10b981"/>',
  "Gunting Tempel Kelas 1":'<rect x="8" y="7" width="32" height="34" rx="5" fill="#f3e8ff"/><circle cx="17" cy="30" r="4.5" fill="none" stroke="#e11d74" stroke-width="2.5"/><circle cx="29" cy="30" r="4.5" fill="none" stroke="#e11d74" stroke-width="2.5"/><path d="M20 27l10-14M26 27L16 13" stroke="#5b2fc9" stroke-width="2.6" stroke-linecap="round"/><circle cx="23" cy="21" r="2.2" fill="#fbbf24"/>',
  "Mega Activity Book":'<rect x="7" y="6" width="34" height="36" rx="6" fill="#0d9460"/><rect x="11" y="10" width="26" height="28" rx="3" fill="#fff"/><circle cx="19" cy="19" r="4" fill="#f43f5e"/><rect x="25" y="15" width="8" height="8" rx="2" fill="#fbbf24"/><path d="M15 29h18M15 34h12" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>',
  "Kurikulum Liburan Kelas 1":'<rect x="7" y="8" width="34" height="33" rx="6" fill="#e0e7ff"/><rect x="7" y="8" width="34" height="9" rx="6" fill="#4f46e5"/><circle cx="16" cy="25" r="3" fill="#10b981"/><circle cx="24" cy="25" r="3" fill="#f59e0b"/><circle cx="32" cy="25" r="3" fill="#ec4899"/><path d="M14 34h20" stroke="#4f46e5" stroke-width="2.4" stroke-linecap="round"/>',
  "Worksheet Madura":'<rect x="7" y="7" width="34" height="34" rx="6" fill="#ffe4e6"/><path d="M10 30c6-7 12-7 14 0s8 7 14 0" stroke="#0284c7" stroke-width="3" fill="none"/><path d="M15 25V13M33 25V13" stroke="#e11d74" stroke-width="3" stroke-linecap="round"/><path d="M15 15h18" stroke="#fbbf24" stroke-width="2.5"/>',

  /* --- AFFILIATE / DEFAULT --- */
  "aff:buku":'<rect x="8" y="6" width="32" height="36" rx="5" fill="#10b981"/><rect x="13" y="6" width="27" height="36" rx="5" fill="#34d399"/><rect x="17" y="12" width="18" height="10" rx="2" fill="#fef08a"/><path d="M17 28h18M17 33h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
  "aff:hadiah":'<rect x="8" y="19" width="32" height="21" rx="5" fill="#0ea5e9"/><rect x="6" y="14" width="36" height="8" rx="3" fill="#38bdf8"/><rect x="21" y="14" width="6" height="26" fill="#fbbf24"/><circle cx="19" cy="10" r="4" fill="#ec4899"/><circle cx="29" cy="10" r="4" fill="#ec4899"/>'
};

var view="home",lv="",cat="",grp="all";
function $(i){return document.getElementById("hb-"+i)}
function url(f){return P+f+"?utm_source=beranda&utm_medium=hurufa"}
function catMeta(k){for(var i=0;i<CAT.length;i++)if(CAT[i][0]===k)return CAT[i];return CAT[5]}
function tintFor(title,k){
  var h=0;for(var i=0;i<title.length;i++)h=(h*31+title.charCodeAt(i))%TINTS.length;
  return TINTS[h]||TINTS[0];
}
function appSvg(name,k,size){
  var body=ICONS[name]||ICONS["cat:"+k]||ICONS["cat:lain"];
  var vb=(ICONS[name])?"0 0 48 48":"0 0 24 24";
  return '<svg viewBox="'+vb+'" '+(size?'width="'+size+'" height="'+size+'"':'')+' xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
}

function cardHtml(t,sub,k,href,label,opts){
  opts=opts||{};
  var isWs=opts.ws,isReady=Boolean(href)&&!isWs&&!opts.aff,isSoon=!href;
  var cls="hb-c"+(isWs?" hb-c-ws":isReady?" hb-c-ready":isSoon?" hb-c-soon":"");
  var bg=tintFor(t,k);
  var badge=isReady?'<span class="hb-c-status">Aktif</span>':isSoon?'<span class="hb-c-status hb-c-status-wait">Menunggu</span>':"";
  var head='<div class="hb-c-ic" style="background:'+bg+'">'+badge+appSvg(opts.iconKey||t,k)+'</div><b>'+t+'</b><small>'+sub+'</small>';
  if(href){
    var emCls=label==="Buka"?"hb-bk":label==="Lihat"?"hb-hj":label==="Cek di saluran"?"hb-br":label==="Mulai tes"?"hb-pk":"";
    return '<a class="'+cls+' hb-rev" target="_blank" rel="noopener" href="'+href+'">'+head+'<div class="hb-c-foot"><em class="'+emCls+'">'+label+' →</em></div></a>';
  }
  return '<div class="'+cls+' hb-rev">'+head+'<div class="hb-c-foot"><span class="hb-wait">Dalam proses</span><a class="hb-tell" target="_blank" rel="noopener" href="'+WA+'">Kabari saya</a></div></div>';
}

function featCard(x){
  var bg=tintFor(x[0],x[1]),cm=catMeta(x[1]);
  return '<a class="hb-feat" style="background:'+bg+'" target="_blank" rel="noopener" href="'+url(x[3])+'">'+
    '<div><div class="hb-feat-top"><div class="hb-feat-ic">'+appSvg(x[0],x[1])+'</div><span class="hb-badge-hot">Populer</span></div>'+
    '<b>'+x[0]+'</b>'+
    '<div class="hb-feat-meta"><span class="hb-tag">'+cm[1]+'</span><span class="hb-tag">'+x[2]+'</span></div></div>'+
    '<span class="hb-btn-cta">Akses Sekarang →</span></a>';
}

function ok(x){
  var q=$("q").value.trim().toLowerCase();
  return (!lv||x[2].indexOf(lv)>-1)&&(!cat||cat==="ws"||x[1]===cat)&&(!q||x[0].toLowerCase().indexOf(q)>-1);
}
function appsHtml(a){return a.filter(ok).map(function(x){return cardHtml(x[0],x[2],x[1],x[3]?url(x[3]):"","Buka")}).join("")}
function sheetsHtml(){return WS.filter(ok).map(function(x){return cardHtml(x[0],x[2],"ws",x[3]?url(x[3]):WA,x[3]?"Buka":"Cek di saluran",{ws:true})}).join("")}

function shd(title,sub,dotColor,rightHtml){
  return '<div class="hb-shd"><div class="hb-shd-l"><span class="hb-shd-dot" style="background:'+dotColor+'"></span><div><h2>'+title+'</h2>'+(sub?'<div class="hb-shd-sub">'+sub+'</div>':'')+'</div></div>'+(rightHtml||"")+'</div>';
}
function sec(title,sub,dotColor,html,bandCls){
  var inner=shd(title,sub,dotColor)+(html?'<div class="hb-g">'+html+'</div>':'<div class="hb-note">Belum ada untuk pilihan ini, insya Allah segera menyusul.</div>');
  return '<section class="'+(bandCls?"hb-sec-band "+bandCls:"hb-sec")+'">'+inner+'</section>';
}

var BAN='<div class="hb-ban hb-rev">'+
  '<svg class="hb-ban-dec" viewBox="0 0 120 120" fill="none"><rect x="18" y="14" width="66" height="86" rx="10" fill="#fff"/><circle cx="88" cy="28" r="18" fill="#fde047"/><path d="M32 40h38M32 54h38M32 68h26" stroke="#d0207a" stroke-width="5" stroke-linecap="round"/></svg>'+
  '<span class="hb-ban-tag">TERSEDIA GRATIS</span>'+
  '<b>Worksheet Islami Siap Cetak</b>'+
  '<p>Dapatkan update worksheet baru, lembar mewarnai, dan latihan huruf langsung dari saluran resmi Hurufa.</p>'+
  '<div class="hb-ban-acts"><a target="_blank" rel="noopener" href="'+WA+'">Saluran WhatsApp</a><a class="hb-ban-tg" target="_blank" rel="noopener" href="'+TG+'">Channel Telegram</a></div></div>';

var QUIZ_BAN='<div class="hb-quiz-ban hb-rev"><div><h3>Siap Uji Pemahaman Hari Ini?</h3><p>Latihan singkat Hafalan Qur\'an &amp; Matematika seru untuk si kecil.</p></div><button class="hb-quiz-btn" id="hb-open-quiz" type="button">Pilih Tes Cepat →</button></div>';

function draw(){
  var q=$("q").value.trim(),searching=Boolean(q||cat);
  $("q-clr").className="hb-q-clr"+(q?" hb-show":"");

  /* Quick stats */
  var liveCnt=APP.filter(function(x){return Boolean(x[3])}).length;
  $("stats").innerHTML=
    '<span class="hb-stat"><b>'+APP.length+'</b> Aplikasi</span>'+
    '<span class="hb-stat"><b>'+liveCnt+'</b> Siap Dipakai</span>'+
    '<span class="hb-stat"><b>'+WS.length+'</b> Worksheet</span>';

  var h="";
  if(view==="friend"){
    h+='<section class="hb-sec">'+shd("Teman Belajar","Rekomendasi buku & mainan edukatif pilihan","#ec4899")+
       '<p class="hb-note" style="margin-bottom:16px">Tautan di halaman ini adalah affiliate Shopee. Hurufa dapat mendapat komisi dari pembelian tanpa biaya tambahan untuk Anda.</p></section>';
    for(var g in AFF){
      h+=sec(g,g==="Buku"?"Koleksi bacaan & latihan anak":"Mainan edukatif seru",g==="Buku"?"#10b981":"#f59e0b",
        AFF[g].map(function(x){
          return cardHtml(x[0],"Rekomendasi Shopee",g==="Buku"?"quran":"seni","https://s.shopee.co.id/"+x[1],"Lihat",{aff:true,iconKey:g==="Buku"?"aff:buku":"aff:hadiah"});
        }).join(""),g==="Buku"?"hb-sec-band-mint":"hb-sec-band-amber");
    }
  } else if(view==="more"){
    h=sec("Aplikasi Lainnya","Koleksi game & utilitas edukasi","#7c3aed",appsHtml(APP.filter(function(x){return x[1]==="lain"})));
  } else if(view==="ws"||cat==="ws"){
    h=sec("Koleksi Worksheet","Siap diunduh & dicetak di rumah","#0284c7",sheetsHtml(),"hb-sec-band-sky")+BAN;
  } else if(view==="apps"){
    var allApps=appsHtml(APP);
    h=sec("Semua Aplikasi","Total "+APP.filter(ok).length+" aplikasi ditampilkan","#5b2fc9",allApps);
  } else if(searching){
    var af=appsHtml(APP),wf=sheetsHtml();
    if(!af&&!wf){
      h='<section class="hb-sec"><div class="hb-empty"><b>Tidak ditemukan hasil</b>Coba kata kunci lain atau hapus filter jenjang/kategori.</div></section>';
    } else {
      if(af) h+=sec("Aplikasi",APP.filter(ok).length+" cocok dengan filter","#5b2fc9",af);
      if(wf) h+=sec("Worksheet",WS.filter(ok).length+" cocok dengan filter","#0284c7",wf,"hb-sec-band-sky");
    }
  } else {
    /* ===== BERANDA UTAMA: RITME VISUAL VARIATIF ===== */
    var popList=APP.filter(function(x){return x[4]}).filter(ok);
    var readyMore=APP.filter(function(x){return !x[4]&&x[3]}).filter(ok);
    var soonList=APP.filter(function(x){return !x[3]}).filter(ok);

    if(popList.length){
      h+='<section class="hb-sec">'+shd("Paling Populer","Favorit anak & orang tua minggu ini","#e11d74",'<button class="hb-see-all" data-jump="apps" type="button">Semua →</button>')+
         '<div class="hb-rail">'+popList.map(featCard).join("")+'</div></section>';
    }

    if(readyMore.length){
      h+=sec("Siap Dimainkan Sekarang","Langsung bisa dibuka tanpa menunggu","#059669",appsHtml(readyMore),"hb-sec-band-mint");
    }

    h+=BAN;

    /* Menunggu: tampilkan 5 prioritas di atas, sisanya di pop-up kartu "Lainnya" */
    var topOrder=["Aktivia","Zuramadu","Game Supermarket","Bahasa Arab","Bahasa Inggris"];
    var topSoon=[];
    topOrder.forEach(function(nm){
      for(var ti=0;ti<soonList.length;ti++){if(soonList[ti][0]===nm){topSoon.push(soonList[ti]);break;}}
    });
    var hiddenSoon=soonList.filter(function(x){return topOrder.indexOf(x[0])===-1});
    var filteredSoon=grp==="all"?topSoon:soonList.filter(function(x){return x[1]===grp});
    var tabBtns=[["all","Semua ("+soonList.length+")"],["quran","Qur'an"],["mtk","Matematika"],["arab","Bahasa Arab"],["seni","Seni"],["ipas","IPAS"],["lain","Lainnya"]];
    var tabsHtml='<div class="hb-grp-tabs" id="hb-grp-tabs">'+tabBtns.map(function(tb){
      return '<button type="button" data-g="'+tb[0]+'" class="'+(grp===tb[0]?"hb-on":"")+'">'+tb[1]+'</button>';
    }).join("")+'</div>';
    var moreCard='';
    if(grp==="all"&&hiddenSoon.length){
      moreCard='<button type="button" class="hb-c hb-c-more hb-rev" id="hb-soon-more">'+
        '<div class="hb-c-ic" style="background:linear-gradient(135deg,#ede9fe,#fce7f3)">'+
        '<span class="hb-c-status hb-c-status-wait">+'+hiddenSoon.length+' app</span>'+
        '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">'+
        '<rect x="7" y="7" width="15" height="15" rx="5" fill="#7c3aed"/>'+
        '<rect x="26" y="7" width="15" height="15" rx="5" fill="#ec4899"/>'+
        '<rect x="7" y="26" width="15" height="15" rx="5" fill="#10b981"/>'+
        '<circle cx="33.5" cy="33.5" r="7.5" fill="#f59e0b"/>'+
        '<path d="M33.5 30v7M30 33.5h7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg></div>'+
        '<b>Lainnya</b><small>'+hiddenSoon.length+' aplikasi menunggu lainnya</small>'+
        '<div class="hb-c-foot"><em class="hb-pk">Lihat semua →</em></div></button>';
    }
    var soonCount=grp==="all"?soonList.length:filteredSoon.length;
    h+='<section class="hb-sec">'+shd("Menunggu","Dalam tahap pengembangan Hurufa","#7c3aed",'<span class="hb-pill-cnt">'+soonCount+' app</span>')+
       tabsHtml+((filteredSoon.length||moreCard)?'<div class="hb-g">'+appsHtml(filteredSoon)+moreCard+'</div>':'<div class="hb-note">Tidak ada aplikasi di grup ini untuk filter jenjang aktif.</div>')+'</section>';

    h+=QUIZ_BAN;

    var wsList=sheetsHtml();
    h+=sec("Worksheet Terbaru","Lembar aktivitas cetak pilihan","#0284c7",wsList,"hb-sec-band-sky");
  }

  $("main").innerHTML=h;

  /* Bind tombol dinamis di dalam #hb-main */
  var qBtn=$("open-quiz");if(qBtn)qBtn.onclick=openQuiz;
  var jBtn=document.querySelector('[data-jump="apps"]');
  if(jBtn)jBtn.onclick=function(){view="apps";cat="";$("q").value="";draw();hbEl.scrollTop=0};
  var gt=$("grp-tabs");
  if(gt)gt.onclick=function(e){var b=e.target.closest("button");if(!b)return;grp=b.dataset.g;draw()};
  var sm=$("soon-more");
  if(sm)sm.onclick=function(){
    var rest=APP.filter(function(x){return !x[3]}).filter(ok).filter(function(x){
      return ["Aktivia","Zuramadu","Game Supermarket","Bahasa Arab","Bahasa Inggris"].indexOf(x[0])===-1;
    });
    sheet("Aplikasi Menunggu Lainnya",appsHtml(rest));
  };

  /* Level Filter Pills */
  $("lv").innerHTML=[["","Semua"],["PAUD","PAUD"],["TK","TK"],["SD","SD"]].map(function(l){
    return '<button type="button" data-l="'+l[0]+'" class="'+(lv===l[0]?"hb-on":"")+'">'+l[1]+'</button>';
  }).join("");

  /* Category Chips */
  var s=$("cat").scrollLeft;
  $("cat").innerHTML=CAT.map(function(c){
    return '<button type="button" data-k="'+c[0]+'" class="'+(cat===c[0]?"hb-on":"")+'">'+
      '<span class="hb-ci" style="background:'+(cat===c[0]?"#fff":c[2])+'">'+
      '<svg viewBox="0 0 24 24">'+ICONS["cat:"+c[0]]+'</svg></span>'+c[1]+'</button>';
  }).join("");
  $("cat").scrollLeft=s;

  /* Bottom Dock Nav */
  var N=[
    ["apps","Aplikasi","M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
    ["ws","Worksheet","M6 3h9l4 4v14H6zM9 11h7M9 15h7"],
    ["go","Tes/Ujian","M9 4h6v3H9zM7 5H5v16h14V5h-2M8 14l3 3 5-6"],
    ["friend","Teman Belajar","M5 4h14v17l-7-4-7 4z"],
    ["more","Lainnya","M5 12h.01M12 12h.01M19 12h.01"]
  ];
  $("nav").innerHTML=N.map(function(n){
    var go=n[0]==="go";
    var svg='<svg viewBox="0 0 24 24"><path d="'+n[2]+'"/></svg>';
    return '<button type="button" data-v="'+n[0]+'" class="'+(go?"hb-go":view===n[0]?"hb-on":"")+'">'+(go?'<span>'+svg+'</span>':svg)+n[1]+'</button>';
  }).join("");

  observeReveals();
}

function openQuiz(){
  sheet("Pilih Tes Cepat",
    cardHtml("Tes Hafalan","Taman Murojaah","quran",url("taman-murojaah.html"),"Mulai tes")+
    cardHtml("Tes Matematika","Matematikana","mtk",url("matematikana.html"),"Mulai tes")
  );
}

function sheet(t,h){
  $("st").textContent=t;
  $("pick").innerHTML=h;
  var cards=$("pick").querySelectorAll(".hb-rev");
  for(var i=0;i<cards.length;i++)cards[i].classList.add("hb-in");
  $("bg").className="hb-bg hb-on";
}

function doShare(){
  var u="https://www.hurufa.com/";
  if(navigator.share)navigator.share({title:"Hurufa",url:u}).catch(function(){});
  else window.open("https://wa.me/?text="+encodeURIComponent("Belajar di Hurufa: "+u),"_blank","noopener");
}

var ask=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ask=e});
function doInstall(){
  if(ask){ask.prompt();ask=null;return}
  sheet("Install Hurufa",'<p class="hb-note" style="grid-column:1/-1;text-align:left"><b>Android (Chrome):</b> ketuk menu titik tiga di pojok kanan atas, lalu pilih <em>"Tambahkan ke layar utama"</em>.<br><br><b>iPhone (Safari):</b> ketuk tombol <em>Bagikan</em>, lalu pilih <em>"Tambah ke Layar Utama"</em>.</p>');
}

var hbEl=document.getElementById("hb");
var io=null;
function observeReveals(){
  var els=hbEl.querySelectorAll(".hb-rev");
  if(!("IntersectionObserver" in window)){
    for(var i=0;i<els.length;i++)els[i].classList.add("hb-in");
    return;
  }
  if(io)io.disconnect();
  io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add("hb-in");io.unobserve(en.target);}
    });
  },{root:hbEl,threshold:0.06,rootMargin:"0px 0px -24px 0px"});
  for(var j=0;j<els.length;j++){
    var r=els[j].getBoundingClientRect();
    if(r.top<window.innerHeight+40)els[j].classList.add("hb-in");
    else io.observe(els[j]);
  }
}

hbEl.addEventListener("scroll",function(){
  var max=hbEl.scrollHeight-hbEl.clientHeight;
  var pct=max>0?Math.min(100,Math.max(0,(hbEl.scrollTop/max)*100)):0;
  $("prog").style.width=pct+"%";
},{passive:true});

$("share").onclick=doShare;
$("top-share").onclick=doShare;
$("inst").onclick=doInstall;
$("top-inst").onclick=doInstall;
$("lv").onclick=function(e){var b=e.target.closest("button");if(!b)return;lv=b.dataset.l;draw()};
$("cat").onclick=function(e){var b=e.target.closest("button");if(!b)return;cat=cat===b.dataset.k?"":b.dataset.k;view="home";draw()};
$("q").oninput=function(){view="home";draw()};
$("q-clr").onclick=function(){$("q").value="";view="home";draw();$("q").focus()};
$("nav").onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  var v=b.dataset.v;
  if(v==="go"){openQuiz();return}
  view=v;cat="";$("q").value="";draw();hbEl.scrollTop=0;
};
$("logo").onclick=function(){view="home";cat="";lv="";grp="all";$("q").value="";draw();hbEl.scrollTop=0};
document.querySelector("#hb h1").onclick=function(){view="home";cat="";lv="";grp="all";$("q").value="";draw();hbEl.scrollTop=0};
$("bg").onclick=function(e){if(e.target===$("bg")||e.target===$("x"))$("bg").className="hb-bg"};

draw();
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",boot);
  }else{
    boot();
  }
})();