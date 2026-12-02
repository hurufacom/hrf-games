/* Matematikana Kelas 1 by hurufa.com
   Pasang di Blogger (Tampilan HTML):
   <div id="ml"></div>
   <script src="https://cdn.jsdelivr.net/gh/hrfsetengahhari/hrf-games@main/matematikana-kelas1.js"></script>
*/
(function(){
 if(!document.getElementById('ml-css')){
  var l=document.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap";document.head.appendChild(l);
  var s=document.createElement('style');s.id='ml-css';s.textContent="#ml{\n  --b:#1584d6;--bd:#0b5fa5;--bl:#e8f5ff;\n  --g:#1b9c68;--gd:#116e48;--gl:#e6f7ef;\n  --o:#f08c2b;--od:#c86a12;--ol:#fff1e2;\n  --y:#f5b427;--yd:#c4880c;\n  --p:#e64f8a;--pd:#b8336a;--pl:#ffeaf2;\n  --ink:#15334d;--mut:#56718a;--line:#cfe5f2;--sh:#c3def0;\n  max-width:540px;margin:0 auto;position:relative;\n  font-family:'Nunito',system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.4;color:var(--ink);text-align:left;\n  background:linear-gradient(180deg,#b8e6ff 0%,#e3f6ff 100%);\n  border-radius:24px;overflow:hidden;\n  -webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;\n}\n#ml *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n#ml button{font-family:inherit!important;cursor:pointer;border:0!important;color:inherit!important;background:none!important;padding:0!important;margin:0;text-transform:none;letter-spacing:normal;line-height:1.2;box-shadow:none!important;outline:none;min-width:0;font-size:inherit!important;font-weight:inherit!important;border-radius:0!important;text-shadow:none;transition:transform .12s ease,box-shadow .12s ease,background-color .15s ease}\n#ml button:focus-visible,#ml a:focus-visible,#ml input:focus-visible{outline:3px solid var(--b);outline-offset:2px}\n#ml input{font-family:inherit;margin:0;-webkit-user-select:text;user-select:text}\n#ml h1,#ml h2,#ml h3,#ml p{margin:0;padding:0;border:0;background:none;color:inherit;font-size:inherit;text-transform:none;letter-spacing:normal;font-weight:inherit}\n#ml a{color:var(--b);text-decoration:none;font-weight:800}\n#ml svg{display:block;max-width:100%}\n#ml.ml-pg{position:fixed;inset:0;z-index:9990;max-width:none;border-radius:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none}\n#ml.ml-pg::-webkit-scrollbar{display:none}\n#ml.ml-fs{position:fixed;inset:0;z-index:9990;max-width:none;border-radius:0;overflow-y:auto;scrollbar-width:none}\n#ml .ml-wrap{max-width:540px;margin:0 auto;min-height:100%;position:relative}\n#ml .ml-scr{display:none}\n#ml .ml-scr.ml-on{display:block;animation:mlfade .25s ease}\n@keyframes mlfade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n#ml .ml-pad{padding:6px 16px 20px}\n\n/* bar atas */\n#ml .ml-top{display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(255,255,255,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1.5px solid var(--line);position:sticky;top:0;z-index:10}\n#ml .ml-logo{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-align:left}\n#ml .ml-logo i{width:40px;height:40px;border-radius:13px;background:linear-gradient(135deg,#e3f4fd,#c8e9fb);border:1.5px solid #9fd3f2;display:flex;align-items:center;justify-content:center;flex:none}\n#ml .ml-logo b{display:block;font-family:'Baloo 2',sans-serif;font-size:20px;line-height:1;color:var(--ink)}\n#ml .ml-logo small{display:block;font-size:11px;color:var(--mut);font-weight:800}\n#ml .ml-ico{width:44px;height:44px;border-radius:14px!important;background:#fff!important;border:1.5px solid var(--line)!important;box-shadow:0 3px 0 var(--sh)!important;display:flex!important;align-items:center;justify-content:center;font-size:19px!important;flex:none}\n#ml .ml-ico:active{transform:translateY(2px);box-shadow:0 1px 0 var(--sh)!important}\n#ml .ml-chipnm{background:var(--bl);border:1.5px solid #b9ddf5;color:var(--bd);font-weight:900;font-size:13px;border-radius:99px;padding:6px 12px;max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* depan */\n#ml .ml-judul{text-align:center;padding:18px 16px 0}\n#ml .ml-judul h1{font-family:'Baloo 2',sans-serif;font-size:44px;line-height:1;color:#0b6fb8;font-weight:800;text-shadow:0 2px 0 #fff,0 0 14px rgba(255,255,255,.9)}\n#ml .ml-lencana{display:inline-block;margin-top:6px;background:var(--b);color:#fff;font-weight:900;font-size:12.5px;border-radius:99px;padding:4px 12px;box-shadow:0 3px 0 var(--bd)}\n#ml .ml-pita{display:block;margin:10px auto 0;max-width:330px;background:rgba(255,255,255,.88);border:1.5px solid #b9ddf5;border-radius:14px;padding:7px 12px;font-size:13.5px;font-weight:800;color:var(--bd)}\n#ml .ml-ilus{margin:10px auto 0;max-width:360px}\n#ml .ml-lbl{font-family:'Baloo 2',sans-serif;font-size:17px;font-weight:800;margin:14px 0 8px;display:flex;align-items:center;gap:8px}\n#ml .ml-names{display:flex;flex-wrap:wrap;gap:8px}\n#ml .ml-nm{min-height:48px;padding:0 14px!important;border-radius:16px!important;color:#fff!important;font-weight:900!important;font-size:15px!important;display:inline-flex!important;align-items:center;gap:6px;box-shadow:0 4px 0 rgba(0,0,0,.18)!important;border:3px solid transparent!important}\n#ml .ml-nm.ml-sel{border-color:#fff!important;box-shadow:0 0 0 3px var(--ink),0 4px 0 rgba(0,0,0,.18)!important}\n#ml .ml-nm i{font-style:normal;color:#ffe27a}\n#ml .ml-inpw{position:relative;margin-top:10px}\n#ml .ml-inpw span{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}\n#ml .ml-inp{width:100%;height:54px;border-radius:16px;border:2px solid var(--line);background:#fff;padding:0 14px 0 44px;font-size:17px;font-weight:800;color:var(--ink);outline:none;box-shadow:0 3px 0 #d9ecf7}\n#ml .ml-inp:focus{border-color:var(--b);box-shadow:0 0 0 4px rgba(21,132,214,.14)}\n#ml .ml-inp::placeholder{color:#8fa9bd;font-weight:700}\n#ml .ml-go{display:flex;justify-content:center;margin:18px 0 6px}\n#ml .ml-mulai{width:100%;max-width:290px;height:64px;border-radius:22px!important;background:linear-gradient(180deg,#3cc3f5 0%,#1584d6 100%)!important;border:2px solid #0b6bb8!important;color:#fff!important;font-family:'Baloo 2',sans-serif!important;font-size:25px!important;font-weight:800!important;box-shadow:0 6px 0 var(--bd),0 10px 20px rgba(21,132,214,.28)!important;animation:mlpulse 2s ease-in-out infinite}\n#ml .ml-mulai:active{transform:translateY(4px);box-shadow:0 2px 0 var(--bd)!important;animation:none}\n@keyframes mlpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}\n#ml .ml-menu4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:16px 0 0}\n#ml .ml-m4{background:rgba(255,255,255,.94)!important;border:1.5px solid var(--line)!important;border-radius:16px!important;padding:9px 4px!important;box-shadow:0 3px 0 var(--sh)!important;text-align:center!important;min-height:70px;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px}\n#ml .ml-m4 b{font-size:20px;line-height:1}\n#ml .ml-m4 small{font-size:11px;font-weight:900;line-height:1.15;color:var(--ink)}\n#ml .ml-m4:active{transform:translateY(2px)}\n#ml .ml-foot{text-align:center;font-size:12.5px;font-weight:800;padding:14px 10px 190px}\n#ml .ml-pill{display:inline-block;background:rgba(255,255,255,.92);border-radius:99px;padding:7px 16px;box-shadow:0 3px 0 rgba(11,95,165,.15)}\n#ml .ml-pill a{margin:0 4px}\n\n/* taman */\n#ml .ml-kebun{margin:12px 16px 0;border-radius:24px;overflow:hidden;border:2px solid #fff;box-shadow:0 6px 0 var(--sh);background:#dff4ff;position:relative}\n#ml .ml-kebun svg{width:100%;transition:height .3s ease}\n#ml .ml-zoom{position:absolute;right:8px;top:8px;display:flex;gap:6px}\n#ml .ml-zb{width:40px;height:40px;border-radius:12px!important;background:rgba(255,255,255,.92)!important;font-weight:900!important;font-size:20px!important;box-shadow:0 2px 0 var(--sh)!important}\n#ml .ml-kcap{position:absolute;left:10px;bottom:8px;background:rgba(255,255,255,.9);border-radius:99px;padding:4px 10px;font-size:12px;font-weight:900;color:var(--gd)}\n#ml .ml-awan{animation:mlawan 22s ease-in-out infinite alternate}\n@keyframes mlawan{from{transform:translateX(-30px)}to{transform:translateX(40px)}}\n#ml .ml-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n#ml .ml-card{position:relative;display:flex!important;align-items:center;gap:10px;text-align:left!important;background:#fff!important;border-radius:18px!important;padding:11px 10px!important;min-height:78px;border:2px solid var(--line)!important;box-shadow:0 4px 0 var(--sh)!important}\n#ml .ml-card:active{transform:translateY(3px);box-shadow:0 1px 0 var(--sh)!important}\n#ml .ml-card.ml-wide{grid-column:1 / -1}\n#ml .ml-card .ml-ci{flex:0 0 44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:21px;box-shadow:inset 0 -3px 0 rgba(0,0,0,.14)}\n#ml .ml-card b{display:block;font-size:14px;font-weight:900;line-height:1.15}\n#ml .ml-card small{display:block;font-size:11px;color:var(--mut);font-weight:700;margin-top:2px;line-height:1.2}\n#ml .ml-card em{display:inline-block;font-style:normal;font-size:10.5px;font-weight:900;margin-top:4px;padding:1px 7px;border-radius:99px;background:var(--bl);color:var(--bd)}\n#ml .ml-card.ml-done{border-color:#8fd6b5!important}\n#ml .ml-cek{position:absolute;right:-6px;top:-8px;width:28px;height:28px;border-radius:50%;background:var(--g);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:15px;border:2px solid #fff;box-shadow:0 2px 0 var(--gd)}\n#ml .ml-card.ml-wig{animation:mlwig 1.8s ease-in-out infinite;border-color:var(--b)!important}\n#ml .ml-sini{position:absolute;right:8px;top:-11px;background:var(--y);color:#3b2700;font-size:11px;font-weight:900;border-radius:99px;padding:2px 9px;box-shadow:0 2px 0 var(--yd)}\n@keyframes mlwig{0%,100%{transform:rotate(0)}20%{transform:rotate(-1.6deg)}40%{transform:rotate(1.6deg)}60%{transform:rotate(0)}}\n#ml .ml-ws{display:block;width:100%;margin-top:16px;min-height:54px;border-radius:18px!important;background:linear-gradient(180deg,#ffd45a,#f5b427)!important;border:2px solid #d99b14!important;color:#3b2700!important;font-weight:900!important;font-size:15.5px!important;box-shadow:0 5px 0 var(--yd)!important}\n#ml .ml-ws.ml-gyg{animation:mlgyg .7s ease-in-out}\n@keyframes mlgyg{0%,100%{transform:rotate(0)}20%{transform:rotate(-3deg) scale(1.03)}40%{transform:rotate(3deg) scale(1.03)}60%{transform:rotate(-2deg)}80%{transform:rotate(1deg)}}\n#ml .ml-kecil{display:block;margin:10px auto 0;font-size:13px!important;font-weight:900!important;color:var(--bd)!important;background:rgba(255,255,255,.9)!important;border-radius:99px!important;padding:9px 16px!important;min-height:40px}\n#ml .ml-bar3{position:sticky;bottom:0;z-index:12;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:10px 14px;padding-bottom:max(12px,env(safe-area-inset-bottom));background:rgba(255,255,255,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-top:1.5px solid var(--line)}\n#ml .ml-b3{min-height:52px;border-radius:16px!important;font-weight:900!important;font-size:13.5px!important;display:flex!important;align-items:center;justify-content:center;gap:5px;border:1.5px solid transparent!important}\n#ml .ml-b3.ml-c1{background:#e3f2fd!important;color:#0b5fa5!important;border-color:#b9ddf5!important;box-shadow:0 3px 0 #b9ddf5!important}\n#ml .ml-b3.ml-c2{background:#ffeaf2!important;color:#b8336a!important;border-color:#f7c3d8!important;box-shadow:0 3px 0 #f7c3d8!important}\n#ml .ml-b3.ml-c3{background:#e6f7ef!important;color:#116e48!important;border-color:#b5e3cc!important;box-shadow:0 3px 0 #b5e3cc!important}\n#ml .ml-b3:active{transform:translateY(2px)}\n\n#ml .ml-mode,#ml .ml-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:#dceffa;border-radius:16px;padding:5px;border:1.5px solid #c6e2f2}\n#ml .ml-tabs{grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:10px}\n#ml .ml-md,#ml .ml-tab{height:42px;border-radius:12px!important;font-weight:900!important;font-size:14px!important;color:var(--mut)!important}\n#ml .ml-md.ml-sel{background:#fff!important;color:var(--gd)!important;box-shadow:0 3px 0 #bcd9ec!important}\n#ml .ml-tab.ml-sel{background:#fff!important;color:var(--b)!important;box-shadow:0 3px 0 #bcd9ec!important}\n#ml .ml-qmode{margin-top:8px}\n#ml .ml-qmode .ml-mode{padding:3px;border-radius:13px}\n#ml .ml-qmode .ml-md{height:32px;font-size:12.5px!important}\n#ml .ml-semh{font-size:11px;font-weight:900;color:var(--mut);letter-spacing:.6px;margin:12px 0 2px;text-transform:uppercase;border-bottom:1px solid var(--line);padding-bottom:3px}\n\n/* kuis */\n#ml .ml-quiz{height:100vh;height:100dvh;display:none;flex-direction:column;padding:10px 14px 0;overflow:hidden}\n#ml .ml-quiz.ml-on{display:flex}\n#ml .ml-hud{display:flex;align-items:center;gap:7px}\n#ml .ml-hc{flex:1;text-align:center;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:18px;line-height:1.05;min-width:0}\n#ml .ml-hc small{display:block;font-family:'Nunito',sans-serif;font-size:11px;color:var(--mut);font-weight:800}\n#ml .ml-stats{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;margin-top:9px}\n#ml .ml-st{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:5px 8px;text-align:center;box-shadow:0 3px 0 #d9ecf7}\n#ml .ml-st small{display:block;font-size:10px;font-weight:900;color:var(--mut);letter-spacing:.5px}\n#ml .ml-st b{font-family:'Baloo 2',sans-serif;font-size:21px;line-height:1.1}\n#ml .ml-st.ml-poin{background:var(--gl);border-color:#b5e3cc}\n#ml .ml-st.ml-poin b{font-size:30px;color:var(--gd)}\n#ml .ml-soal{flex:1;min-height:0;margin-top:9px;background:#fff;border:2px solid var(--line);border-radius:24px;box-shadow:0 6px 0 var(--sh);padding:14px 14px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:auto}\n#ml .ml-chip{position:absolute;top:10px;left:12px;font-size:11px;font-weight:900;color:#fff;border-radius:9px;padding:3px 10px}\n#ml .ml-say{position:absolute;top:7px;right:9px;width:40px;height:40px;border-radius:12px!important;background:var(--bl)!important;border:1.5px solid #b9ddf5!important;font-size:17px!important;display:flex!important;align-items:center;justify-content:center}\n#ml .ml-fig{width:100%;display:flex;justify-content:center;margin:24px 0 6px}\n#ml .ml-fig svg{max-height:25vh;max-height:25dvh;width:auto;max-width:100%;height:auto}\n#ml .ml-q{font-size:19px;font-weight:800;line-height:1.36;margin-top:22px;max-width:440px}\n#ml .ml-fig + .ml-q{margin-top:2px}\n#ml .ml-big{display:block;font-family:'Baloo 2',sans-serif;font-size:34px;font-weight:800;color:var(--bd);line-height:1.15;margin:6px 0}\n#ml .ml-box{display:inline-block;min-width:44px;height:44px;line-height:40px;border:3px dashed var(--b);border-radius:12px;background:var(--bl);color:var(--b);font-size:26px;vertical-align:middle}\n#ml .ml-exp{display:none;margin-top:10px;border-radius:15px;padding:9px 12px;font-size:13.5px;font-weight:800;text-align:left;width:100%}\n#ml .ml-exp.ml-on{display:block;animation:mlfade .2s ease}\n#ml .ml-exp.ml-ok{background:var(--gl);border:2px solid #9fdcbf;color:var(--gd)}\n#ml .ml-exp.ml-lagi{background:#fff8eb;border:2px solid #f7d58b;color:#784b08}\n#ml .ml-toast{position:absolute;left:50%;top:50px;transform:translate(-50%,-10px);background:var(--g);color:#fff;font-weight:900;font-size:15px;padding:7px 16px;border-radius:99px;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;white-space:nowrap;z-index:5;box-shadow:0 4px 0 var(--gd)}\n#ml .ml-toast.ml-on{opacity:1;transform:translate(-50%,0)}\n#ml .ml-toast.ml-gold{background:var(--y);color:#3b2700;box-shadow:0 4px 0 var(--yd)}\n#ml .ml-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:11px}\n#ml .ml-opts.ml-c3{grid-template-columns:repeat(3,minmax(0,1fr))}\n#ml .ml-opts.ml-c1{grid-template-columns:minmax(0,1fr)}\n#ml .ml-op{position:relative;min-height:60px;border-radius:18px!important;background:#fff!important;border:2px solid var(--line)!important;box-shadow:0 5px 0 #bdd9ec!important;font-family:'Baloo 2',sans-serif!important;font-size:25px!important;font-weight:800!important;color:var(--ink)!important;padding:6px 10px!important;display:flex!important;align-items:center;justify-content:center}\n#ml .ml-opts.ml-c1 .ml-op{font-family:'Nunito',sans-serif!important;font-size:16px!important;min-height:52px}\n#ml .ml-op:active{transform:translateY(3px);box-shadow:0 2px 0 #bdd9ec!important}\n#ml .ml-op.ml-ok{background:var(--gl)!important;border-color:var(--g)!important;box-shadow:0 5px 0 var(--gd)!important;color:var(--gd)!important}\n#ml .ml-op.ml-no{background:#fff4e8!important;border-color:#f6c48f!important;box-shadow:0 5px 0 #e9b27a!important;color:#b06418!important;opacity:.75}\n#ml .ml-op.ml-hide{visibility:hidden}\n#ml .ml-op.ml-glow{border-color:var(--g)!important;animation:mlglow 1.1s ease-in-out infinite}\n@keyframes mlglow{0%,100%{box-shadow:0 5px 0 var(--gd),0 0 0 0 rgba(27,156,104,.5)!important}50%{box-shadow:0 5px 0 var(--gd),0 0 0 9px rgba(27,156,104,.18)!important}}\n#ml .ml-op.ml-guide{box-shadow:0 5px 0 #bdd9ec,0 0 0 5px rgba(27,156,104,.35)!important}\n#ml .ml-hand{position:absolute;right:8px;bottom:-22px;width:44px;height:54px;pointer-events:none;animation:mltap 1s ease-in-out infinite;z-index:3}\n@keyframes mltap{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-10px)}}\n#ml .ml-nomor{text-align:center;font-size:12.5px;font-weight:800;color:var(--mut);margin-top:9px}\n#ml .ml-leaves{display:flex;justify-content:center;flex-wrap:wrap;gap:4px;margin:6px 0 0;padding:6px 8px;background:rgba(255,255,255,.85);border:1.5px solid var(--line);border-radius:14px}\n#ml .ml-lf{width:14px;height:14px;border-radius:0 100% 0 100%;background:#cbd5dc;transform:rotate(-10deg);transition:background .3s,transform .3s}\n#ml .ml-lf.ml-ok{background:var(--g);transform:rotate(-10deg) scale(1.15)}\n#ml .ml-lf.ml-or{background:var(--o);transform:rotate(-10deg) scale(1.1)}\n#ml .ml-lf.ml-now{box-shadow:0 0 0 3px rgba(21,132,214,.45)}\n#ml .ml-qbot{display:flex;gap:10px;padding:9px 0 12px;padding-bottom:max(12px,env(safe-area-inset-bottom))}\n#ml .ml-bb{flex:1;height:46px;border-radius:15px!important;background:#fff!important;border:1.5px solid var(--line)!important;font-weight:900!important;font-size:14.5px!important;box-shadow:0 4px 0 #bdd9ec!important}\n\n/* hasil, rapor, umum */\n#ml .ml-res{background:#fff;border:2px solid var(--line);border-radius:26px;padding:20px 16px;box-shadow:0 6px 0 var(--sh);text-align:center;margin-top:12px;position:relative;overflow:hidden}\n#ml .ml-res::before{content:'';position:absolute;top:0;left:0;right:0;height:8px;background:linear-gradient(90deg,var(--b),var(--y),var(--g))}\n#ml .ml-res h2{font-family:'Baloo 2',sans-serif;font-size:22px;color:var(--mut);line-height:1.1}\n#ml .ml-who{font-size:22px;font-weight:900;margin-top:3px}\n#ml .ml-meta{font-size:12px;color:var(--mut);font-weight:800;margin-top:2px}\n#ml .ml-stars{font-size:40px;letter-spacing:6px;color:var(--y);margin:6px 0 0;line-height:1}\n#ml .ml-stars i{font-style:normal;color:#dde7ee}\n#ml .ml-score{font-family:'Baloo 2',sans-serif;font-size:72px;font-weight:800;color:var(--b);line-height:.95;margin-top:4px}\n#ml .ml-sl{font-size:11px;font-weight:900;color:var(--mut);letter-spacing:1.2px}\n#ml .ml-row3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}\n#ml .ml-row3 div{background:#eef7fd;border:1.5px solid var(--line);border-radius:15px;padding:8px 4px}\n#ml .ml-row3 b{display:block;font-family:'Baloo 2',sans-serif;font-size:22px;line-height:1.05}\n#ml .ml-row3 small{font-size:10.5px;font-weight:900;color:var(--mut)}\n#ml .ml-tanam{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:10px;background:var(--gl);border:1.5px solid #b5e3cc;border-radius:16px;padding:6px 10px;font-weight:900;color:var(--gd);font-size:14px}\n#ml .ml-rek{display:inline-block;margin-top:10px;background:var(--bl);border:1.5px solid #b9ddf5;color:var(--bd);padding:4px 12px;border-radius:99px;font-size:12.5px;font-weight:900}\n#ml .ml-btn{display:flex!important;align-items:center;justify-content:center;width:100%;min-height:52px;border-radius:16px!important;background:var(--b)!important;border:2px solid var(--bd)!important;color:#fff!important;font-weight:900!important;font-size:16px!important;box-shadow:0 4px 0 var(--bd)!important;margin-top:10px;text-align:center;padding:6px 12px!important;line-height:1.2}\n#ml .ml-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--bd)!important}\n#ml .ml-btn.ml-g{background:var(--g)!important;border-color:var(--gd)!important;box-shadow:0 4px 0 var(--gd)!important}\n#ml .ml-btn.ml-w{background:#fff!important;color:var(--ink)!important;border:2px solid var(--line)!important;box-shadow:0 4px 0 #bdd9ec!important}\n#ml .ml-btn.ml-wa{background:#22a35a!important;border-color:#16733f!important;box-shadow:0 4px 0 #16733f!important}\n#ml .ml-btn.ml-tg{background:#2b9fd8!important;border-color:#1a73a3!important;box-shadow:0 4px 0 #1a73a3!important}\n#ml .ml-btn.ml-pk{background:var(--p)!important;border-color:var(--pd)!important;box-shadow:0 4px 0 var(--pd)!important}\n#ml .ml-nanti{display:block;width:100%;margin-top:10px;min-height:44px;font-weight:900!important;font-size:14.5px!important;color:var(--mut)!important;text-decoration:underline!important}\n#ml .ml-sec{background:#fff;border:2px solid var(--line);border-radius:22px;padding:15px;box-shadow:0 5px 0 var(--sh);margin-top:14px;text-align:left}\n#ml .ml-sec h3{font-family:'Baloo 2',sans-serif;font-size:18px;margin-bottom:6px}\n#ml .ml-wr{font-size:13.5px;font-weight:700;padding:8px 0;border-bottom:1px dashed var(--line)}\n#ml .ml-wr:last-child{border-bottom:0}\n#ml .ml-wr b{color:var(--gd)}\n#ml .ml-sk{margin:9px 0}\n#ml .ml-sk div{display:flex;justify-content:space-between;font-size:13px;font-weight:800}\n#ml .ml-bar{height:12px;border-radius:99px;background:#e3f0f8;overflow:hidden;margin-top:4px}\n#ml .ml-bar i{display:block;height:100%;border-radius:99px}\n#ml .ml-empty{font-size:13.5px;color:var(--mut);font-weight:700;padding:4px 0}\n#ml .ml-rimg{width:100%;border-radius:18px;border:2px solid var(--line);margin-top:12px;display:block}\n#ml .ml-ortu{display:inline-block;background:#fff4d6;color:#7a5600;border:1.5px solid #f3d57d;border-radius:99px;font-size:11.5px;font-weight:900;padding:2px 10px;margin-bottom:6px}\n\n/* jendela */\n#ml .ml-ov{position:absolute;inset:0;background:rgba(15,45,70,.5);display:none;align-items:center;justify-content:center;z-index:40;padding:18px}\n#ml.ml-pg .ml-ov,#ml.ml-fs .ml-ov{position:fixed}\n#ml .ml-ov.ml-on{display:flex;animation:mlfade .2s ease}\n#ml .ml-mod{background:#fff;border:2px solid var(--line);border-radius:26px;padding:20px 18px;width:100%;max-width:380px;max-height:90vh;overflow:auto;text-align:center;box-shadow:0 10px 0 #bcd9ec,0 20px 40px rgba(0,0,0,.2)}\n#ml .ml-mod h2{font-family:'Baloo 2',sans-serif;font-size:23px;line-height:1.15}\n#ml .ml-mod p{font-size:14.5px;color:var(--mut);font-weight:700;margin:6px 0 4px}\n#ml .ml-mod ul{text-align:left;font-size:14px;font-weight:700;color:var(--ink);padding-left:20px;margin:8px 0}\n#ml .ml-mod li{margin:6px 0}\n#ml .ml-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 4px;border-bottom:1px dashed var(--line);font-weight:800;text-align:left}\n#ml .ml-row:last-child{border-bottom:0}\n#ml .ml-kode{display:flex;gap:8px;margin-top:12px}\n#ml .ml-kode input{flex:1;height:50px;border-radius:14px;border:2px solid var(--line);padding:0 12px;font-size:16px;font-weight:800;text-transform:uppercase;outline:none;min-width:0}\n#ml .ml-kode button{flex:none;width:96px;border-radius:14px!important;background:var(--b)!important;color:#fff!important;font-weight:900!important;box-shadow:0 3px 0 var(--bd)!important}\n#ml .ml-msg{font-size:13px;font-weight:900;margin-top:8px;min-height:18px}\n#ml .ml-kls{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);margin-top:8px;font-weight:900}\n#ml .ml-kls.ml-akt{background:var(--gl);border-color:#9fdcbf;color:var(--gd)}\n#ml .ml-kls small{font-size:12px;color:var(--mut);font-weight:800}\n#ml .ml-sheet{position:fixed;left:50%;bottom:0;transform:translate(-50%,110%);width:100%;max-width:540px;background:#fff;border-radius:26px 26px 0 0;border:2px solid var(--line);border-bottom:0;box-shadow:0 -10px 30px rgba(15,45,70,.2);padding:18px 18px;padding-bottom:max(18px,env(safe-area-inset-bottom));z-index:45;transition:transform .9s cubic-bezier(.2,.8,.2,1);text-align:center}\n#ml .ml-sheet.ml-on{transform:translate(-50%,0)}\n#ml .ml-sheet h2{font-family:'Baloo 2',sans-serif;font-size:21px;line-height:1.15}\n#ml .ml-sheet p{font-size:14px;color:var(--mut);font-weight:700;margin:5px 0}\n#ml .ml-tip{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:var(--ink);color:#fff;font-weight:800;font-size:13.5px;padding:9px 16px;border-radius:99px;opacity:0;transition:opacity .3s;pointer-events:none;z-index:60;white-space:nowrap}\n#ml .ml-tip.ml-on{opacity:1}\n#ml .ml-cf{position:fixed;inset:0;pointer-events:none;z-index:9999;width:100%;height:100%}\n@media (max-height:690px){\n  #ml .ml-q{font-size:17px}\n  #ml .ml-big{font-size:28px}\n  #ml .ml-op{min-height:50px;font-size:22px!important}\n  #ml .ml-st.ml-poin b{font-size:24px}\n  #ml .ml-fig svg{max-height:22vh;max-height:22dvh}\n}\n@media (prefers-reduced-motion:reduce){\n  #ml .ml-awan,#ml .ml-mulai,#ml .ml-card.ml-wig,#ml .ml-op.ml-glow{animation:none}\n}\n/* ===== komponen dari Taman Murojaah ===== */\n#ml .ml-ico svg{width:24px;height:24px}\n#ml .ml-top .ml-ico + .ml-ico{margin-left:-2px}\n#ml .ml-card em.ml-cnt{display:block;background:none;padding:0;margin-top:3px;font-size:11.5px;font-weight:900;color:var(--gd)}\n#ml .ml-dock{position:sticky;bottom:0;z-index:12;background:rgba(255,255,255,.96);border-radius:22px 22px 0 0;box-shadow:0 -6px 22px rgba(15,45,70,.14);padding:10px 12px;padding-bottom:max(10px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}\n#ml .ml-drow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n#ml .ml-db{display:flex!important;align-items:center;gap:6px;min-height:56px;border-radius:16px!important;padding:6px 8px!important;text-align:left!important;border:2px solid transparent!important}\n#ml .ml-db b{font-size:20px;line-height:1;flex:none}\n#ml .ml-db span{display:flex;flex-direction:column;min-width:0}\n#ml .ml-db strong{font-family:'Baloo 2',sans-serif;font-size:14px;line-height:1.05;color:var(--ink)}\n#ml .ml-db small{font-size:10.5px;font-weight:800;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ml .ml-db:active{transform:translateY(2px)}\n#ml .ml-d1{background:#fff2e6!important;border-color:#f8dcc4!important;box-shadow:0 3px 0 #f3d0b2!important}\n#ml .ml-d2{background:#f2eefc!important;border-color:#ddd5f5!important;box-shadow:0 3px 0 #d0c5ef!important}\n#ml .ml-d3{background:#e9f4fb!important;border-color:#cbe3f2!important;box-shadow:0 3px 0 #b9d8ec!important}\n#ml .ml-drow2{display:flex;gap:8px}\n#ml .ml-wsp{flex:1;min-height:44px;border-radius:99px!important;background:#fdeef4!important;border:2px solid #f5c9db!important;color:#b8336a!important;font-weight:900!important;font-size:14px!important;animation:mlnudge 3.4s ease-in-out infinite}\n#ml .ml-tbn{min-height:44px;padding:0 16px!important;border-radius:99px!important;background:#eef6fb!important;border:2px solid var(--line)!important;font-weight:900!important;font-size:13px!important;color:var(--bd)!important}\n@keyframes mlnudge{0%,68%,100%{transform:none}73%{transform:rotate(-1.6deg) scale(1.03)}78%{transform:rotate(1.6deg) scale(1.03)}83%{transform:rotate(-1deg)}88%{transform:none}}\n#ml .ml-foot2{padding-bottom:24px}\n#ml .ml-info4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0 4px}\n#ml .ml-i4{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:96px;border-radius:18px!important;background:#fff!important;border:2px solid var(--line)!important;box-shadow:0 4px 0 var(--sh)!important;color:var(--ink)!important;text-decoration:none!important}\n#ml .ml-i4 b{font-size:30px;line-height:1}\n#ml .ml-i4 span{font-size:13.5px;font-weight:900}\n#ml .ml-btn.ml-soft{background:#e6f7ef!important;border-color:#a9dbbb!important;box-shadow:0 4px 0 #a9dbbb!important;color:var(--gd)!important}\n#ml .ml-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:4px}\n#ml .ml-grid2 .ml-btn{font-size:14.5px!important}\n#ml .ml-nanti.ml-share{display:flex!important;align-items:center;justify-content:center;text-decoration:none!important;color:var(--bd)!important}\n#ml .ml-brand{margin-top:6px;font-size:13px;font-weight:900;color:var(--bd)}\n#ml .ml-tbl{width:100%;border-collapse:separate;border-spacing:0;margin:10px 0 12px;font-size:13px;line-height:1.3;text-align:center}\n#ml .ml-tbl th,#ml .ml-tbl td{padding:7px 5px;border-bottom:1px solid #e3eef5;vertical-align:middle}\n#ml .ml-tbl tbody th{text-align:left;font-weight:800;color:var(--bd);width:30%}\n#ml .ml-tbl thead th{font-weight:900;color:var(--bd);border-bottom:2px solid var(--line)}\n#ml .ml-tbl .ml-ti{background:#f3ecfb;color:#4d3a6b;font-weight:800}\n#ml .ml-tbl thead .ml-ti{border-radius:12px 12px 0 0;color:#6b4fa0}\n#ml .ml-tbl thead .ml-ti small{display:block;font-size:10.5px;opacity:.8}\n#ml .ml-tbl tbody tr:last-child .ml-ti{border-radius:0 0 12px 12px}\n#ml .ml-tbl tbody tr:last-child th,#ml .ml-tbl tbody tr:last-child td{border-bottom:0}\n#ml .ml-tbl em{display:block;font-size:11px;font-weight:700;opacity:.8}\n#ml .ml-gem{opacity:.5}\n#ml .ml-note{font-size:12.5px!important;color:var(--mut)!important;font-weight:700!important;margin:6px 0!important}\n#ml .ml-atrw{margin-top:14px;padding-top:8px;border-top:1px dashed var(--line);text-align:left}\n#ml .ml-atr{font-size:12.5px!important;font-weight:900!important;color:#7d8fa0!important;padding:2px 0!important}\n#ml .ml-atrw ul{margin:2px 0 0;padding-left:18px;font-size:11.5px;color:#7d8fa0;font-weight:700}\n#ml .ml-popic{font-size:34px;line-height:1;margin-bottom:4px}\n@media (prefers-reduced-motion:reduce){#ml .ml-wsp{animation:none}}\n#ml .ml-banding{margin-top:10px;background:#fff8e6;border:1.5px solid #f3d57d;border-radius:14px;padding:7px 10px;font-size:13.5px;font-weight:900;color:#7a5600}\n#ml .ml-wrap{background:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 120 200%22%3E%3Cpath d=%22M62 200 Q56 120 70 52%22 stroke=%22%239a6232%22 stroke-width=%2212%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3Cellipse cx=%2240.5%22 cy=%2244.8%22 rx=%2234%22 ry=%229%22 fill=%22%232f9e44%22 transform=%22rotate%28-170 40.5 44.8%29%22/%3E%3Cellipse cx=%2247.0%22 cy=%2230.7%22 rx=%2234%22 ry=%229%22 fill=%22%233fb34f%22 transform=%22rotate%28-140 47.0 30.7%29%22/%3E%3Cellipse cx=%2262.2%22 cy=%2221.0%22 rx=%2234%22 ry=%229%22 fill=%22%23229954%22 transform=%22rotate%28-105 62.2 21.0%29%22/%3E%3Cellipse cx=%2277.8%22 cy=%2221.0%22 rx=%2234%22 ry=%229%22 fill=%22%232f9e44%22 transform=%22rotate%28-75 77.8 21.0%29%22/%3E%3Cellipse cx=%2293.0%22 cy=%2230.7%22 rx=%2234%22 ry=%229%22 fill=%22%233fb34f%22 transform=%22rotate%28-40 93.0 30.7%29%22/%3E%3Cellipse cx=%2299.7%22 cy=%2245.8%22 rx=%2234%22 ry=%229%22 fill=%22%235cc46a%22 transform=%22rotate%28-8 99.7 45.8%29%22/%3E%3Cellipse cx=%2241.8%22 cy=%2260.3%22 rx=%2234%22 ry=%229%22 fill=%22%23229954%22 transform=%22rotate%28160 41.8 60.3%29%22/%3E%3Cellipse cx=%2298.2%22 cy=%2260.3%22 rx=%2234%22 ry=%229%22 fill=%22%232f9e44%22 transform=%22rotate%2820 98.2 60.3%29%22/%3E%3Ccircle cx=%2264%22 cy=%2258%22 r=%226%22 fill=%22%23c2621c%22/%3E%3Ccircle cx=%2276%22 cy=%2260%22 r=%226%22 fill=%22%23c2621c%22/%3E%3C/svg%3E\") right 4px bottom 34px/96px auto no-repeat,url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 60 60%22%3E%3Cdefs%3E%3CclipPath id=%22b%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%2227%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23b%29%22 transform=%22rotate%28-20 30 30%29%22%3E%3Crect width=%2260%22 height=%2260%22 fill=%22%23fff%22/%3E%3Crect x=%2212%22 width=%2211%22 height=%2260%22 fill=%22%23e5484d%22/%3E%3Crect x=%2230%22 width=%2211%22 height=%2260%22 fill=%22%233bb6e8%22/%3E%3Crect x=%2248%22 width=%2211%22 height=%2260%22 fill=%22%23ffc93c%22/%3E%3C/g%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%2227%22 fill=%22none%22 stroke=%22%23d9c7a0%22 stroke-width=%221.5%22/%3E%3Ccircle cx=%2221%22 cy=%2219%22 r=%225%22 fill=%22%23fff%22 opacity=%22.7%22/%3E%3C/svg%3E\") left 18px bottom 26px/46px auto no-repeat,url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 240%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22s%22 x1=%220%22 y1=%220%22 x2=%220%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%233cc6ea%22/%3E%3Cstop offset=%221%22 stop-color=%22%231aa7dc%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M0 40 Q60 22 130 36 T260 32 T400 38 V240 H0Z%22 fill=%22url%28%23s%29%22/%3E%3Cg stroke=%22%23fff%22 stroke-width=%223%22 fill=%22none%22 stroke-linecap=%22round%22 opacity=%22.7%22%3E%3Cpath d=%22M40 70 q10 -6 20 0 q10 6 20 0%22/%3E%3Cpath d=%22M250 62 q10 -6 20 0 q10 6 20 0%22/%3E%3Cpath d=%22M150 92 q9 -5 18 0%22/%3E%3C/g%3E%3Cpath d=%22M0 128 Q50 104 105 120 T210 116 T310 124 T400 114 V240 H0Z%22 fill=%22%23fff%22/%3E%3Cpath d=%22M0 142 Q55 120 110 135 T215 132 T315 140 T400 130 V240 H0Z%22 fill=%22%23fbdc9c%22/%3E%3Cg fill=%22%23f2c46e%22%3E%3Ccircle cx=%2270%22 cy=%22190%22 r=%223%22/%3E%3Ccircle cx=%22160%22 cy=%22170%22 r=%222.5%22/%3E%3Ccircle cx=%22250%22 cy=%22200%22 r=%223%22/%3E%3Ccircle cx=%22330%22 cy=%22176%22 r=%222.5%22/%3E%3Ccircle cx=%22120%22 cy=%22222%22 r=%222.5%22/%3E%3C/g%3E%3C/svg%3E\") center bottom/100% 230px no-repeat,url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Cg stroke=%22%23f5b427%22 stroke-width=%229%22 stroke-linecap=%22round%22%3E%3Cline x1=%22162.0%22 y1=%2270.0%22 x2=%22182.0%22 y2=%2270.0%22/%3E%3Cline x1=%22153.4%22 y1=%22108.9%22 x2=%22171.5%22 y2=%22117.3%22/%3E%3Cline x1=%22129.1%22 y1=%22140.5%22 x2=%22142.0%22 y2=%22155.8%22/%3E%3Cline x1=%22108.9%22 y1=%22153.4%22 x2=%22117.3%22 y2=%22171.5%22/%3E%3Cline x1=%2270.0%22 y1=%22162.0%22 x2=%2270.0%22 y2=%22182.0%22/%3E%3C/g%3E%3Ccircle cx=%2270%22 cy=%2270%22 r=%2280%22 fill=%22%23ffd966%22 opacity=%22.35%22/%3E%3Ccircle cx=%2270%22 cy=%2270%22 r=%2266%22 fill=%22%23ffc93c%22/%3E%3C/svg%3E\") -46px 18px/170px auto no-repeat,url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 160 170%22%3E%3Crect x=%22140%22 y=%220%22 width=%2216%22 height=%22170%22 rx=%227%22 fill=%22%239a6232%22/%3E%3Cellipse cx=%22106.5%22 cy=%2235.6%22 rx=%2244%22 ry=%2211%22 fill=%22%232f9e44%22 transform=%22rotate%28200 106.5 35.6%29%22/%3E%3Cellipse cx=%22116.3%22 cy=%2220.3%22 rx=%2244%22 ry=%2211%22 fill=%22%233fb34f%22 transform=%22rotate%28225 116.3 20.3%29%22/%3E%3Cellipse cx=%22104.6%22 cy=%2257.3%22 rx=%2244%22 ry=%2211%22 fill=%22%232f9e44%22 transform=%22rotate%28170 104.6 57.3%29%22/%3E%3Cellipse cx=%22131.6%22 cy=%2210.5%22 rx=%2244%22 ry=%2211%22 fill=%22%23229954%22 transform=%22rotate%28250 131.6 10.5%29%22/%3E%3Cellipse cx=%22111.6%22 cy=%2274.1%22 rx=%2244%22 ry=%2211%22 fill=%22%233fb34f%22 transform=%22rotate%28145 111.6 74.1%29%22/%3E%3Cellipse cx=%22105.4%22 cy=%2239.1%22 rx=%2244%22 ry=%2211%22 fill=%22%235cc46a%22 transform=%22rotate%28195 105.4 39.1%29%22/%3E%3Ccircle cx=%22140%22 cy=%2260%22 r=%226%22 fill=%22%23c2621c%22/%3E%3Ccircle cx=%22152%22 cy=%2262%22 r=%226%22 fill=%22%23c2621c%22/%3E%3C/svg%3E\") right -18px top 40px/120px auto no-repeat,url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 110%22%3E%3Cg fill=%22%23fff%22 opacity=%22.95%22%3E%3Cellipse cx=%22250%22 cy=%2240%22 rx=%2234%22 ry=%2212%22/%3E%3Cellipse cx=%22274%22 cy=%2232%22 rx=%2222%22 ry=%2214%22/%3E%3Cellipse cx=%2260%22 cy=%2290%22 rx=%2226%22 ry=%229%22/%3E%3Cellipse cx=%2278%22 cy=%2284%22 rx=%2216%22 ry=%2210%22/%3E%3Cellipse cx=%22340%22 cy=%2296%22 rx=%2222%22 ry=%228%22/%3E%3C/g%3E%3C/svg%3E\") center 120px/100% auto no-repeat,linear-gradient(180deg,#b8e6ff 0%,#dff4ff 35%,#f2fbff 70%,#e3f6ff 100%)}\n";document.head.appendChild(s);
 }
 if(!document.getElementById('ml')){var d=document.createElement('div');d.id='ml';var sc=document.currentScript;if(sc&&sc.parentNode)sc.parentNode.insertBefore(d,sc);else document.body.appendChild(d);}
})();
(function(){
'use strict';
/* =====================================================================
   DATA GAME  (ubah di sini saja)
   - Angka batas: 0 berarti tanpa batas.
   - Kode: huruf besar/kecil dan spasi diabaikan. Ganti berkala (mis. tiap bulan),
     lalu tempel ulang file ini di Blogger. Kode terlihat di sumber halaman.
   ===================================================================== */
var HALAMAN_PENUH=true;          // true = template Blogger disembunyikan
var KUNCI_SIMPAN='mathleaf_k1';  // nama penyimpanan di HP
var SOAL_SESI=10;                // soal per sesi latihan
var SOAL_TES=20;                 // soal Tes Kelas
var SOAL_UJIAN=20;               // soal Persiapan Ujian Semester
/* Jarak hari sebelum boleh diulang (0 = bebas diulang). 7 = sekali sepekan. */
var JEDA_UJI={
 tes:{gratis:7, teman:1, intensif:0},
 uj1:{gratis:3, teman:1, intensif:0},
 uj2:{gratis:3, teman:1, intensif:0}
};
var SOAL_KUIS_INTENSIF=40;       // soal Kuis Intensif (dari soal yang sering keliru)
var POIN_BENAR=10, POIN_BENAR_ULANG=5, BONUS_TIAP=3, POIN_BONUS=5;
var TAWARAN_TUNDA=10;            // detik sebelum lembar tawaran muncul di layar hasil
var BATAS={
 gratis:  {latihan:8,  harian:10},   // soal per latihan per hari, soal Kuis Harian
 teman:   {latihan:15, harian:10},
 intensif:{latihan:0,  harian:10}
};
var KODE_TEMAN=['TEMANHURUFA'];
var KODE_INTENSIF=['INTENSIFMATH'];   // kode tes, tertulis polos
var KODE_SALT='hurufa-matematikana-intensif';
var KODE_ML='1084e272,122d300d,17ad8c65,1ab138a9,21705250,224f975,26a381a5,28e6f9f2,2d9e4b8e,2e22a53,2f359e8,33f247ca,34ef6063,37626dd6,3afdb9ae,3c4ddab2,3d4a7f0f,3e96d586,3f3ac0c3,40409a0d,40648899,4212c0c2,44165255,46a2ab88,474845bd,4753fa0d,48be50ae,5122597c,5ac3c2bb,5e1dc007,5e585965,5e848709,5f3c03da,62ed30b9,664c5455,675f57e9,6ba8ac7f,6beed04e,6c18c634,6dacb479,766303f9,7b8ad9a0,82e65aed,88b7c483,8c404738,8c41f432,9387dbdc,95b0a92b,981038db,98dabe2,a7451c34,a80b93d8,b26f81ee,b2fe48c9,b30721d8,b35eab43,b46aba1b,b9f8d089,bc48552a,bdd1d64f,beef42c,bf479717,c1d2d208,c2764429,c4201107,c69086a7,c9c83b4a,ca56d16e,cd341a43,cd3c406,cf3c77d8,d0496f89,d2665f9c,da10699c,dab13bfb,daf95707,db6f2d09,df52ab0c,e260d3e1,e3c4fcfc,e6fdd99b,e80c04ea,e8df1c86,e98a7646,e9a12d76,ee8f991d,efb1aa35,effba257,f237a83a,f27a4a9e,f3d4118,f452c11c,f7626c67,f9047f2,f9a4cd89,fa12b169,fabdb5a7,fc38a57,fd735786,fe03bd87'.split(',');   // sidik jari 100 kode ML- (daftar kodenya disimpan pribadi)
var BATAS_NAMA={gratis:2,teman:2,intensif:6};   // jumlah nama anak per perangkat
var SOAL_SESI_INTENSIF=20;       // soal per putaran untuk Paket Intensif (berulang tanpa batas)
var POPUP_INTENSIF=false;        // true = lembar Paket Intensif muncul pelan setelah skor (pengguna gratis)
var MULAI_URUT=['b10','j10','k10','bentuk'];   // urutan label "Mulai di sini", lalu berhenti di Kuis Harian
var NAMA_GAME='Matematikana';
var LINK_GAME='https://www.hurufa.com/p/matematikana.html';
var TEKS_BAGIKAN='Matematikana, latihan matematika Kelas 1 untuk anak. Gratis, tanpa musik, tanpa gambar makhluk bernyawa.';
var WA_NOMOR='6287702009035';
var WA_TEKS_TEMAN="Assalamu'alaikum, saya mau akses worksheet matematika seru";
var WA_TEKS_INTENSIF="Assalamu'alaikum, saya mau info lebih lanjut tentang paket intensif";
var WA_TEKS_WORKSHEET="Assalamu'alaikum, saya Teman Hurufa, mau ambil worksheet matematika seru";
var LINK_TELEGRAM='https://t.me/hurufacom';
var LINK_WORKSHEET='';           // kalau diisi, Teman Hurufa langsung dibawa ke link worksheet ini
var KELAS_AKTIF='Kelas 1';
var KELAS=['Kelas 1','Kelas 2','Kelas 3','Kelas 4','Kelas 5','Kelas 6'];
var SEMUA=['b10','j10','k10','bentuk','b20','jk20','pjg','diag'];
/* sem: 0 = tampil di luar tab semester. pool: materi soal yang dipakai. */
var LATIHAN=[
 {k:'harian', sem:0, n:'Kuis Harian', s:'Soal campuran dari semua bab', ic:'\u2600\ufe0f', c:'#ffe7a3', pool:SEMUA, wide:true},
 {k:'b10',    sem:1, n:'Membilang sampai 10', s:'Bab 1 \u00b7 Menghitung dan pasangan', ic:'\ud83d\udd22', c:'#cfe8fb', pool:['b10']},
 {k:'j10',    sem:1, n:'Penjumlahan sampai 10', s:'Bab 2 \u00b7 Cerita dan cara menjumlah', ic:'\u2795', c:'#c9f0dc', pool:['j10']},
 {k:'k10',    sem:1, n:'Pengurangan sampai 10', s:'Bab 3 \u00b7 Sisa dan hubungan tambah', ic:'\u2796', c:'#ffd6e4', pool:['k10']},
 {k:'bentuk', sem:1, n:'Mengenal Bentuk', s:'Bab 4 \u00b7 Segitiga, segi empat, lingkaran', ic:'\ud83d\udd3a', c:'#c8eef3', pool:['bentuk']},
 {k:'uj1',    sem:1, n:'Persiapan Ujian Semester 1', s:'Bab 1 sampai 4 diacak', ic:'\ud83e\udde9', c:'#e3e8f0', pool:['b10','j10','k10','bentuk'], wide:true},
 {k:'b20',    sem:2, n:'Membilang sampai 20', s:'Bab 5 \u00b7 Puluhan dan satuan', ic:'\ud83d\udd1f', c:'#dcd6ff', pool:['b20']},
 {k:'jk20',   sem:2, n:'Tambah Kurang sampai 20', s:'Bab 6 \u00b7 Lebih dari, selisih', ic:'\ud83e\uddee', c:'#d3e3ff', pool:['jk20']},
 {k:'pjg',    sem:2, n:'Mengukur Panjang', s:'Bab 7 \u00b7 Panjang dan tinggi', ic:'\ud83d\udccf', c:'#ffe2c2', pool:['pjg']},
 {k:'diag',   sem:2, n:'Mengenal Diagram', s:'Bab 8 \u00b7 Diagram gambar', ic:'\ud83d\udcca', c:'#d6f5c9', pool:['diag']},
 {k:'uj2',    sem:2, n:'Persiapan Ujian Semester 2', s:'Bab 5 sampai 8 diacak', ic:'\ud83e\udde9', c:'#e3e8f0', pool:['b20','jk20','pjg','diag'], wide:true},
 {k:'tes',    sem:0, n:'Tes Kelas 1', s:'Ukur kemampuan Kelas 1', ic:'\ud83c\udfc5', c:'#fff0b3', pool:SEMUA, wide:true}
];
/* materi soal -> nama kemampuan di rapor */
var KEMAMPUAN={b10:'Membilang sampai 10',j10:'Penjumlahan sampai 10',k10:'Pengurangan sampai 10',bentuk:'Mengenal Bentuk',b20:'Membilang sampai 20',jk20:'Tambah Kurang sampai 20',pjg:'Mengukur Panjang',diag:'Mengenal Diagram'};
var SEM_MATERI={b10:1,j10:1,k10:1,bentuk:1,b20:2,jk20:2,pjg:2,diag:2};
var KAT={b10:'b10',b20:'b20',j10:'j10',k10:'k10',jk20:'jk20',bentuk:'bentuk',pjg:'pjg',diag:'diag'};
var TINGKAT=['Mudah','Sedang','Sulit'];   // mode soal, bisa diganti di taman dan di halaman soal
var BUNGA=[['Matahari','#facc15','#b45309'],['Mawar','#e5484d','#fde047'],['Melati','#ffffff','#facc15'],['Lavender','#a855f7','#fde68a'],['Tulip','#f472b6','#fef08a']];
var WARNA_ANAK=['#1584d6','#1b9c68','#e64f8a','#f08c2b','#7c5cf6','#0e9bb0'];
var TANBIH=[
 'Latihan ini tanpa musik dan tanpa gambar makhluk bernyawa.',
 'Latihan digital hanya alat bantu. Bimbingan orang tua dan guru tetap yang utama.',
 'Ajak anak istirahat setelah sekitar 20 menit, dan berhenti saat azan berkumandang.',
 'Nama dan hasil latihan hanya tersimpan di HP ini. Tidak ada pendaftaran.',
 'Kalau menemukan kekeliruan soal, kabari kami di t.me/hurufacom.'
];
var ATRIBUSI=[
 'Soal dan gambar disusun oleh Hurufa, mengacu pada materi Matematika Kelas 1 Kurikulum Merdeka (Fase A).',
 'Huruf: Baloo 2 dan Nunito dari Google Fonts (SIL Open Font License).'
];

var PUJIAN=['Masya Allah, benar!','Barakallahu fiik!','Hebat, tepat sekali!','Benar, lanjutkan!','Alhamdulillah, benar!'];
var NAMA=['Ali','Umar','Aisyah','Fatimah','Zaid','Khadijah','Hasan','Maryam','Salman','Hafshah','Abdullah','Ruqayyah'];
var SHALAT=[['Subuh',2],['Zuhur',4],['Asar',4],['Magrib',3],['Isya',4]];
var SURAT=[['Al-Fatihah',7],['Al-Ikhlas',4],['Al-Falaq',5],['An-Nas',6],['Al-Kautsar',3],['Al-Ashr',3],['An-Nashr',3],['Al-Lahab',5],['Quraisy',4],['Al-Fil',5],['Al-Kafirun',6],['Al-Maun',7]];
var SURAT20=[['Ad-Dhuha',11],['Al-Qariah',11],['Al-Adiyat',11],['Asy-Syams',15],['Al-Alaq',19],['Al-Ala',19],['Al-Balad',20]];
var ISLAMI10=[
 ['Tuhan yang berhak disembah hanya ada ...',1,'Hanya Allah yang berhak disembah. Allah Maha Esa, artinya satu.'],
 ['Rukun Islam ada ...',5,'Rukun Islam ada 5: syahadat, shalat, zakat, puasa Ramadhan, dan haji.'],
 ['Rukun iman ada ...',6,'Rukun iman ada 6: iman kepada Allah, malaikat, kitab, rasul, hari akhir, dan takdir.'],
 ['Shalat wajib sehari semalam ada ... waktu.',5,'Subuh, Zuhur, Asar, Magrib, dan Isya. Ada 5 waktu.'],
 ['Shalat Subuh ada ... rakaat.',2,'Shalat Subuh 2 rakaat.'],
 ['Shalat Magrib ada ... rakaat.',3,'Shalat Magrib 3 rakaat.'],
 ['Shalat Zuhur ada ... rakaat.',4,'Shalat Zuhur 4 rakaat.'],
 ['Surat Al-Fatihah ada ... ayat.',7,'Surat Al-Fatihah ada 7 ayat.'],
 ['Surat Al-Ikhlas ada ... ayat.',4,'Surat Al-Ikhlas ada 4 ayat.'],
 ['Surat An-Nas ada ... ayat.',6,'Surat An-Nas ada 6 ayat.'],
 ['Surat Al-Kautsar ada ... ayat.',3,'Surat Al-Kautsar ada 3 ayat.'],
 ['Tawaf mengelilingi Ka\'bah sebanyak ... putaran.',7,'Tawaf di Makkah dilakukan 7 putaran mengelilingi Ka\'bah.'],
 ['Satu pekan ada ... hari.',7,'Ahad, Senin, Selasa, Rabu, Kamis, Jumat, Sabtu. Ada 7 hari.'],
 ['Saat berwudhu, Nabi \ufdfa membasuh wajah sebanyak ... kali.',3,'Nabi \ufdfa membasuh wajah 3 kali saat berwudhu (HR. Bukhari dan Muslim).']
];
var ISLAMI20=[
 ['Satu tahun Hijriah ada ... bulan.',12,'Allah menetapkan 12 bulan dalam setahun (QS. At-Taubah: 36).'],
 ['Jumlah rakaat shalat wajib dalam sehari ada ...',17,'Subuh 2 + Zuhur 4 + Asar 4 + Magrib 3 + Isya 4 = 17 rakaat.']
];
var DATA_SET=[
 {t:'Buah kesukaan teman kelas 1', c:['Kurma','Apel','Jeruk','Semangka'], ic:['kurma','apel','jeruk','semangka'], u:'anak'},
 {t:'Bunga di kebun sekolah', c:['Mawar','Melati','Anggrek','Matahari'], ic:['bunga','bunga','bunga','bunga'], w:['#e5484d','#ffffff','#a855f7','#facc15'], u:'bunga'},
 {t:'Kurma yang disedekahkan Ali', c:['Ahad','Senin','Selasa','Rabu'], ic:['kurma','kurma','kurma','kurma'], u:'kurma'},
 {t:'Mushaf yang dirapikan di masjid', c:['Ahad','Senin','Kamis','Jumat'], ic:['mushaf','mushaf','mushaf','mushaf'], u:'mushaf'},
 {t:'Mainan kendaraan di rak', c:['Mobil','Bus','Sepeda','Pesawat'], ic:['mobil','bus','sepeda','pesawat'], u:'mainan'},
 {t:'Layang-layang di lapangan', c:['Merah','Biru','Hijau','Kuning'], ic:['layang','layang','layang','layang'], w:['#e5484d','#3b82f6','#1b9c68','#facc15'], u:'layang-layang'},
 {t:'Perahu di pantai', c:['Ahad','Senin','Selasa','Rabu'], ic:['perahu','perahu','perahu','perahu'], u:'perahu'},
 {t:'Balon di toko', c:['Merah','Biru','Hijau','Kuning'], ic:['balon','balon','balon','balon'], w:['#e5484d','#3b82f6','#1b9c68','#facc15'], u:'balon'}
];
/* ======================= AKHIR DATA GAME ======================= */
function R(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function uniq(a){var r=[];a.forEach(function(x){if(r.indexOf(x)<0)r.push(x);});return r;}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function big(s){return '<span class="ml-big">'+s+'</span>';}
function f1(v){return Math.round(v*10)/10;}
function dua(){var a=pick(NAMA),b;do{b=pick(NAMA);}while(b===a);return [a,b];}
function rentang(a,b){var r=[];for(var i=a;i<=b;i++)r.push(i);return r;}
var BOX='<span class="ml-box">?</span>';
var SAT=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan'];
function tb(n){if(n<10)return SAT[n];if(n===10)return 'sepuluh';if(n===11)return 'sebelas';if(n<20)return SAT[n-10]+' belas';if(n===20)return 'dua puluh';return String(n);}
function distract(a){
 var d=shuffle([1,-1,2,-2,3,-3,10,4]);var r=[];
 for(var i=0;i<d.length&&r.length<3;i++){var v=a+d[i];if(v>=0&&v!==a&&r.indexOf(v)<0&&(a>9||d[i]!==10))r.push(v);}
 return r;
}
function Q(m,q,opts,ans,exp,fig,fix){
 opts=uniq(opts); if(opts.indexOf(ans)<0) opts.unshift(ans);
 if(!fix) opts=shuffle(opts.slice());
 return {m:m,q:q,o:opts,a:opts.indexOf(ans),e:exp,f:fig||''};
}
function numQ(m,q,ans,exp,fig,pre,suf,ds){
 pre=pre||'';suf=suf||'';
 var d=uniq((ds||[]).concat(distract(ans)).filter(function(v){return v!==ans&&v>=0;})).slice(0,3);
 var f=function(v){return pre+fmt(v)+suf;};
 return Q(m,q,[f(ans)].concat(d.map(f)),f(ans),exp,fig);
}

/* ---------- gambar SVG (benda tanpa makhluk bernyawa) ---------- */
var FT='font-family="Nunito,sans-serif" font-weight="900"';
var OBJ={
 kurma:{n:'kurma',f:function(x,y,s){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+f1(s*.33)+'" ry="'+f1(s*.47)+'" fill="#7a3b17"/><ellipse cx="'+f1(x-s*.1)+'" cy="'+f1(y-s*.14)+'" rx="'+f1(s*.07)+'" ry="'+f1(s*.19)+'" fill="#b4693a"/>';}},
 apel:{n:'apel',f:function(x,y,s){return '<circle cx="'+x+'" cy="'+f1(y+s*.06)+'" r="'+f1(s*.4)+'" fill="#e23b3b"/><line x1="'+x+'" y1="'+f1(y-s*.3)+'" x2="'+f1(x+s*.06)+'" y2="'+f1(y-s*.48)+'" stroke="#6b3b12" stroke-width="'+f1(s*.08)+'" stroke-linecap="round"/><ellipse cx="'+f1(x+s*.2)+'" cy="'+f1(y-s*.4)+'" rx="'+f1(s*.15)+'" ry="'+f1(s*.07)+'" fill="#1b9c68"/>';}},
 jeruk:{n:'jeruk',f:function(x,y,s){return '<circle cx="'+x+'" cy="'+f1(y+s*.05)+'" r="'+f1(s*.4)+'" fill="#ff9f1c"/><circle cx="'+f1(x-s*.12)+'" cy="'+f1(y-s*.06)+'" r="'+f1(s*.09)+'" fill="#ffc46b"/><ellipse cx="'+f1(x+s*.12)+'" cy="'+f1(y-s*.38)+'" rx="'+f1(s*.15)+'" ry="'+f1(s*.07)+'" fill="#1b9c68"/>';}},
 semangka:{n:'semangka',f:function(x,y,s){var r=s*.46,r2=s*.36;return '<path d="M'+f1(x-r)+' '+f1(y-s*.12)+' A'+f1(r)+' '+f1(r)+' 0 0 0 '+f1(x+r)+' '+f1(y-s*.12)+' Z" fill="#2f9e44"/><path d="M'+f1(x-r2)+' '+f1(y-s*.12)+' A'+f1(r2)+' '+f1(r2)+' 0 0 0 '+f1(x+r2)+' '+f1(y-s*.12)+' Z" fill="#f0485b"/><circle cx="'+f1(x-s*.12)+'" cy="'+f1(y+s*.02)+'" r="'+f1(s*.04)+'" fill="#15334d"/><circle cx="'+f1(x+s*.12)+'" cy="'+f1(y+s*.02)+'" r="'+f1(s*.04)+'" fill="#15334d"/><circle cx="'+x+'" cy="'+f1(y+s*.12)+'" r="'+f1(s*.04)+'" fill="#15334d"/>';}},
 bintang:{n:'bintang',f:function(x,y,s){var p=[];for(var i=0;i<10;i++){var r=i%2?s*.2:s*.48,a=-Math.PI/2+i*Math.PI/5;p.push(f1(x+r*Math.cos(a))+','+f1(y+r*Math.sin(a)));}return '<polygon points="'+p.join(' ')+'" fill="#f5b427" stroke="#c4880c" stroke-width="1.5" stroke-linejoin="round"/>';}},
 balon:{n:'balon',c:'#e5484d',f:function(x,y,s,c){return '<line x1="'+x+'" y1="'+f1(y+s*.28)+'" x2="'+x+'" y2="'+f1(y+s*.5)+'" stroke="#9a8a7a" stroke-width="1.5"/><ellipse cx="'+x+'" cy="'+f1(y-s*.08)+'" rx="'+f1(s*.31)+'" ry="'+f1(s*.39)+'" fill="'+c+'"/><ellipse cx="'+f1(x-s*.1)+'" cy="'+f1(y-s*.2)+'" rx="'+f1(s*.06)+'" ry="'+f1(s*.11)+'" fill="#fff" opacity=".5"/>';}},
 bunga:{n:'bunga',c:'#e5484d',f:function(x,y,s,c){var o='';for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5;o+='<circle cx="'+f1(x+s*.22*Math.cos(a))+'" cy="'+f1(y+s*.22*Math.sin(a))+'" r="'+f1(s*.18)+'" fill="'+c+'" stroke="#a9c6d9" stroke-width="'+(c==='#ffffff'?1.2:0)+'"/>';}return o+'<circle cx="'+x+'" cy="'+y+'" r="'+f1(s*.13)+'" fill="#ffb020"/>';}},
 mushaf:{n:'mushaf',f:function(x,y,s){return '<rect x="'+f1(x-s*.3)+'" y="'+f1(y-s*.42)+'" width="'+f1(s*.6)+'" height="'+f1(s*.84)+'" rx="3" fill="#116e48"/><rect x="'+f1(x-s*.21)+'" y="'+f1(y-s*.32)+'" width="'+f1(s*.42)+'" height="'+f1(s*.64)+'" rx="2" fill="none" stroke="#f5c842" stroke-width="1.6"/><circle cx="'+x+'" cy="'+y+'" r="'+f1(s*.09)+'" fill="#f5c842"/>';}},
 layang:{n:'layang-layang',c:'#e64f8a',f:function(x,y,s,c){return '<path d="M'+x+' '+f1(y+s*.36)+' q'+f1(s*.1)+' '+f1(s*.08)+' 0 '+f1(s*.14)+' t0 '+f1(s*.12)+'" stroke="#8a7a6a" stroke-width="1.4" fill="none"/><polygon points="'+x+','+f1(y-s*.46)+' '+f1(x+s*.32)+','+f1(y-s*.05)+' '+x+','+f1(y+s*.36)+' '+f1(x-s*.32)+','+f1(y-s*.05)+'" fill="'+c+'" stroke="#15334d" stroke-width="1.3" stroke-linejoin="round"/><path d="M'+x+' '+f1(y-s*.46)+' V'+f1(y+s*.36)+' M'+f1(x-s*.32)+' '+f1(y-s*.05)+' H'+f1(x+s*.32)+'" stroke="#fff" stroke-width="1.3" opacity=".8"/><path d="M'+f1(x-s*.07)+' '+f1(y+s*.47)+' l'+f1(s*.07)+' '+f1(-s*.04)+' l'+f1(s*.07)+' '+f1(s*.04)+'" fill="#f5b427"/>';}},
 mobil:{n:'mobil',c:'#3b82f6',f:function(x,y,s,c){return '<path d="M'+f1(x-s*.27)+' '+f1(y-s*.02)+' L'+f1(x-s*.17)+' '+f1(y-s*.25)+' H'+f1(x+s*.15)+' L'+f1(x+s*.28)+' '+f1(y-s*.02)+' Z" fill="'+c+'"/><rect x="'+f1(x-s*.13)+'" y="'+f1(y-s*.21)+'" width="'+f1(s*.11)+'" height="'+f1(s*.15)+'" rx="1.5" fill="#dff4ff"/><rect x="'+f1(x+s*.02)+'" y="'+f1(y-s*.21)+'" width="'+f1(s*.12)+'" height="'+f1(s*.15)+'" rx="1.5" fill="#dff4ff"/><rect x="'+f1(x-s*.47)+'" y="'+f1(y-s*.04)+'" width="'+f1(s*.94)+'" height="'+f1(s*.26)+'" rx="'+f1(s*.09)+'" fill="'+c+'"/><circle cx="'+f1(x+s*.4)+'" cy="'+f1(y+s*.05)+'" r="'+f1(s*.04)+'" fill="#ffe27a"/><circle cx="'+f1(x-s*.25)+'" cy="'+f1(y+s*.23)+'" r="'+f1(s*.11)+'" fill="#15334d"/><circle cx="'+f1(x+s*.25)+'" cy="'+f1(y+s*.23)+'" r="'+f1(s*.11)+'" fill="#15334d"/><circle cx="'+f1(x-s*.25)+'" cy="'+f1(y+s*.23)+'" r="'+f1(s*.04)+'" fill="#cbd5dc"/><circle cx="'+f1(x+s*.25)+'" cy="'+f1(y+s*.23)+'" r="'+f1(s*.04)+'" fill="#cbd5dc"/>';}},
 bus:{n:'bus',c:'#f5b427',f:function(x,y,s,c){var o='<rect x="'+f1(x-s*.48)+'" y="'+f1(y-s*.28)+'" width="'+f1(s*.96)+'" height="'+f1(s*.48)+'" rx="'+f1(s*.08)+'" fill="'+c+'" stroke="#c4880c" stroke-width="1"/>';for(var i=0;i<3;i++)o+='<rect x="'+f1(x-s*.4+i*s*.22)+'" y="'+f1(y-s*.21)+'" width="'+f1(s*.17)+'" height="'+f1(s*.15)+'" rx="1.5" fill="#dff4ff"/>';return o+'<rect x="'+f1(x+s*.27)+'" y="'+f1(y-s*.21)+'" width="'+f1(s*.13)+'" height="'+f1(s*.33)+'" rx="1.5" fill="#dff4ff"/><rect x="'+f1(x-s*.48)+'" y="'+f1(y+s*.02)+'" width="'+f1(s*.75)+'" height="'+f1(s*.05)+'" fill="#e5484d"/><circle cx="'+f1(x-s*.27)+'" cy="'+f1(y+s*.22)+'" r="'+f1(s*.1)+'" fill="#15334d"/><circle cx="'+f1(x+s*.27)+'" cy="'+f1(y+s*.22)+'" r="'+f1(s*.1)+'" fill="#15334d"/>';}},
 sepeda:{n:'sepeda',c:'#e64f8a',f:function(x,y,s,c){var w=f1(s*.05);return '<circle cx="'+f1(x-s*.27)+'" cy="'+f1(y+s*.12)+'" r="'+f1(s*.18)+'" fill="none" stroke="#15334d" stroke-width="'+w+'"/><circle cx="'+f1(x+s*.27)+'" cy="'+f1(y+s*.12)+'" r="'+f1(s*.18)+'" fill="none" stroke="#15334d" stroke-width="'+w+'"/><path d="M'+f1(x-s*.27)+' '+f1(y+s*.12)+' L'+f1(x-s*.05)+' '+f1(y-s*.14)+' H'+f1(x+s*.17)+' L'+f1(x+s*.27)+' '+f1(y+s*.12)+' M'+f1(x-s*.05)+' '+f1(y-s*.14)+' L'+f1(x+s*.02)+' '+f1(y+s*.12)+' L'+f1(x-s*.27)+' '+f1(y+s*.12)+' M'+f1(x+s*.02)+' '+f1(y+s*.12)+' L'+f1(x+s*.17)+' '+f1(y-s*.14)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round"/><path d="M'+f1(x-s*.12)+' '+f1(y-s*.2)+' h'+f1(s*.13)+' M'+f1(x+s*.17)+' '+f1(y-s*.14)+' l'+f1(s*.02)+' '+f1(-s*.12)+' h'+f1(s*.09)+'" stroke="#15334d" stroke-width="'+w+'" stroke-linecap="round"/>';}},
 perahu:{n:'perahu',c:'#a0612f',f:function(x,y,s,c){return '<path d="M'+f1(x-s*.46)+' '+f1(y+s*.1)+' H'+f1(x+s*.46)+' L'+f1(x+s*.3)+' '+f1(y+s*.3)+' H'+f1(x-s*.3)+' Z" fill="'+c+'"/><line x1="'+f1(x-s*.02)+'" y1="'+f1(y+s*.1)+'" x2="'+f1(x-s*.02)+'" y2="'+f1(y-s*.44)+'" stroke="#15334d" stroke-width="'+f1(s*.05)+'"/><path d="M'+f1(x+s*.02)+' '+f1(y-s*.42)+' L'+f1(x+s*.36)+' '+f1(y+s*.05)+' H'+f1(x+s*.02)+' Z" fill="#fff" stroke="#9cc9e3" stroke-width="1"/><path d="M'+f1(x-s*.06)+' '+f1(y-s*.32)+' L'+f1(x-s*.3)+' '+f1(y+s*.05)+' H'+f1(x-s*.06)+' Z" fill="#ffe27a"/>';}},
 pesawat:{n:'pesawat',c:'#1584d6',f:function(x,y,s,c){var o='<path d="M'+f1(x-s*.05)+' '+y+' L'+f1(x-s*.22)+' '+f1(y+s*.34)+' H'+f1(x-s*.08)+' L'+f1(x+s*.16)+' '+y+' Z M'+f1(x-s*.05)+' '+y+' L'+f1(x-s*.22)+' '+f1(y-s*.34)+' H'+f1(x-s*.08)+' L'+f1(x+s*.16)+' '+y+' Z" fill="'+c+'"/><path d="M'+f1(x-s*.4)+' '+y+' L'+f1(x-s*.48)+' '+f1(y-s*.2)+' H'+f1(x-s*.38)+' L'+f1(x-s*.28)+' '+y+' Z" fill="'+c+'"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+f1(s*.46)+'" ry="'+f1(s*.1)+'" fill="#f2f8fd" stroke="'+c+'" stroke-width="1.3"/>';for(var i=0;i<4;i++)o+='<circle cx="'+f1(x-s*.18+i*s*.11)+'" cy="'+f1(y-s*.01)+'" r="'+f1(s*.025)+'" fill="'+c+'"/>';return o;}}
};
var OBJK=['kurma','apel','jeruk','bintang','balon','bunga','mushaf','layang','mobil','bus','sepeda','perahu','pesawat','semangka'];
function obj(t,x,y,s,c){return OBJ[t].f(x,y,s,c||OBJ[t].c);}
function svgGrid(n,t,o){
 o=o||{};var cell=36,s=30,out='',W,H,pos=[],i;
 if(o.puluhan){
  var fr=Math.ceil(n/10),fw=5*cell+10,fh=2*cell+10;W=fw+8;H=fr*(fh+10);
  for(var f=0;f<fr;f++)out+='<rect x="4" y="'+(4+f*(fh+10))+'" width="'+fw+'" height="'+fh+'" rx="12" fill="#f0f8fe" stroke="#7fbfe6" stroke-width="2" stroke-dasharray="6 4"/>';
  for(i=0;i<n;i++){var ff=Math.floor(i/10),j=i%10;pos.push([9+cell*(j%5)+cell/2,9+ff*(fh+10)+cell*Math.floor(j/5)+cell/2]);}
 }else{
  var cols=Math.min(5,n),rows=Math.ceil(n/5);W=Math.max(100,cols*cell+12);H=rows*cell+12;var ox=(W-cols*cell)/2;
  for(i=0;i<n;i++)pos.push([ox+cell*(i%5)+cell/2,6+cell*Math.floor(i/5)+cell/2]);
 }
 pos.forEach(function(p,k){out+=obj(t,p[0],p[1],s,o.c);if(o.coret&&k>=n-o.coret)out+='<path d="M'+(p[0]-14)+' '+(p[1]-14)+' L'+(p[0]+14)+' '+(p[1]+14)+' M'+(p[0]+14)+' '+(p[1]-14)+' L'+(p[0]-14)+' '+(p[1]+14)+'" stroke="#d63a6e" stroke-width="4" stroke-linecap="round"/>';});
 return '<svg viewBox="0 0 '+W+' '+H+'" width="'+f1(W*1.5)+'" height="'+f1(H*1.5)+'">'+out+'</svg>';
}
function svgDua(a,ta,b,tb2,sign){
 var cell=32,s=27,rows=Math.max(Math.ceil(a/3),Math.ceil(b/3),1),gh=rows*cell+12,W=280,H=gh+8,out='';
 [[a,ta,8],[b,tb2,168]].forEach(function(g){
  out+='<rect x="'+g[2]+'" y="4" width="104" height="'+gh+'" rx="16" fill="#f0f8fe" stroke="#cfe5f2" stroke-width="2"/>';
  for(var i=0;i<g[0];i++)out+=obj(g[1],g[2]+6+cell*(i%3)+cell/2,10+cell*Math.floor(i/3)+cell/2,s);
 });
 if(sign)out+='<text x="140" y="'+(H/2+14)+'" '+FT+' font-size="40" text-anchor="middle" fill="#1584d6">'+sign+'</text>';
 return '<svg viewBox="0 0 '+W+' '+H+'" width="'+f1(W*1.3)+'" height="'+f1(H*1.3)+'">'+out+'</svg>';
}
function svgBond(t,a,b,h){
 function c(x,y,v,hd,top){return '<circle cx="'+x+'" cy="'+y+'" r="30" fill="'+(hd?'#ffe3ee':top?'#fff0e5':'#e6f7ef')+'" stroke="'+(hd?'#d63a6e':top?'#1584d6':'#1b9c68')+'" stroke-width="4"/><text x="'+x+'" y="'+(y+10)+'" '+FT+' font-size="28" text-anchor="middle" fill="'+(hd?'#d63a6e':'#15334d')+'">'+(hd?'?':v)+'</text>';}
 return '<svg viewBox="0 0 230 160" width="230" height="160"><line x1="115" y1="40" x2="55" y2="122" stroke="#a9c6d9" stroke-width="4"/><line x1="115" y1="40" x2="175" y2="122" stroke="#a9c6d9" stroke-width="4"/>'+c(115,38,t,h==='t',true)+c(55,122,a,h==='a')+c(175,122,b,h==='b')+'</svg>';
}
function svgDiag(rows){
 var rh=38,lw=96,sp=28,s=24,mx=Math.max.apply(null,rows.map(function(r){return r.n;})),W=Math.max(260,lw+mx*sp+14),H=rows.length*rh+8,out='';
 rows.forEach(function(r,i){var y=4+i*rh;out+='<rect x="2" y="'+y+'" width="'+(W-4)+'" height="'+(rh-4)+'" rx="12" fill="'+(i%2?'#fff':'#f0f8fe')+'" stroke="#cfe5f2" stroke-width="1.5"/><text x="10" y="'+(y+rh/2+4)+'" '+FT+' font-size="14" fill="#15334d">'+r.l+'</text>';
  for(var k=0;k<r.n;k++)out+=obj(r.ic,lw+k*sp+sp/2,y+rh/2-2,s,r.c);});
 out+='<line x1="'+(lw-6)+'" y1="4" x2="'+(lw-6)+'" y2="'+(H-6)+'" stroke="#8cc4e6" stroke-width="2"/>';
 return '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'">'+out+'</svg>';
}
var BENTUK=['Segitiga','Segi Empat','Lingkaran'];
var WB=['#7dd3fc','#ffb4a2','#a7f3d0','#fde68a','#d8b4fe'];
function bentukSVG(k,x,y,s,col,st){
 st=st||'stroke="#15334d" stroke-width="3" stroke-linejoin="round"';
 if(k==='Segitiga')return '<polygon points="'+x+','+f1(y-s*.5)+' '+f1(x+s*.55)+','+f1(y+s*.42)+' '+f1(x-s*.55)+','+f1(y+s*.42)+'" fill="'+col+'" '+st+'/>';
 if(k==='Segi Empat')return '<rect x="'+f1(x-s*.45)+'" y="'+f1(y-s*.4)+'" width="'+f1(s*.9)+'" height="'+f1(s*.8)+'" rx="2" fill="'+col+'" '+st+'/>';
 return '<circle cx="'+x+'" cy="'+y+'" r="'+f1(s*.45)+'" fill="'+col+'" '+st+'/>';
}
function svgShape(k){
 var col=pick(WB),st='stroke="#15334d" stroke-width="4" stroke-linejoin="round"',sh,v=R(0,2);
 if(k==='Segitiga')sh=v===0?'<polygon points="110,15 200,145 20,145" fill="'+col+'" '+st+'/>':v===1?'<polygon points="40,15 40,145 190,145" fill="'+col+'" '+st+'/>':'<polygon points="110,10 160,145 60,145" fill="'+col+'" '+st+'/>';
 else if(k==='Segi Empat')sh=v===0?'<rect x="50" y="20" width="120" height="120" rx="3" fill="'+col+'" '+st+'/>':v===1?'<rect x="15" y="40" width="190" height="85" rx="3" fill="'+col+'" '+st+'/>':'<rect x="70" y="10" width="80" height="140" rx="3" fill="'+col+'" '+st+'/>';
 else sh='<circle cx="110" cy="80" r="'+(v===0?68:v===1?55:45)+'" fill="'+col+'" '+st+'/>';
 return '<svg viewBox="0 0 220 160" width="220" height="160">'+sh+'</svg>';
}
var BENDA=[['Jam dinding','Lingkaran'],['Roda','Lingkaran'],['Koin','Lingkaran'],['Piring','Lingkaran'],['Sajadah','Segi Empat'],['Pintu','Segi Empat'],['Mushaf','Segi Empat'],['Tenda','Segitiga'],['Rambu jalan','Segitiga']];
function svgBenda(k){
 var s='',st='stroke="#15334d" stroke-width="4" stroke-linejoin="round"';
 if(k==='Jam dinding'){s='<circle cx="100" cy="80" r="66" fill="#fff" '+st+'/>';for(var i=0;i<12;i++){var a=i*Math.PI/6;s+='<line x1="'+f1(100+54*Math.cos(a))+'" y1="'+f1(80+54*Math.sin(a))+'" x2="'+f1(100+62*Math.cos(a))+'" y2="'+f1(80+62*Math.sin(a))+'" stroke="#15334d" stroke-width="3"/>';}s+='<line x1="100" y1="80" x2="100" y2="36" stroke="#15334d" stroke-width="5" stroke-linecap="round"/><line x1="100" y1="80" x2="132" y2="80" stroke="#1584d6" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="80" r="5" fill="#15334d"/>';}
 else if(k==='Roda'){s='<circle cx="100" cy="80" r="66" fill="#3f3f46"/><circle cx="100" cy="80" r="50" fill="#e5e7eb" stroke="#9ca3af" stroke-width="3"/>';for(var j=0;j<8;j++){var b=j*Math.PI/4;s+='<line x1="100" y1="80" x2="'+f1(100+48*Math.cos(b))+'" y2="'+f1(80+48*Math.sin(b))+'" stroke="#6b7280" stroke-width="3"/>';}s+='<circle cx="100" cy="80" r="9" fill="#6b7280"/>';}
 else if(k==='Koin')s='<circle cx="100" cy="80" r="62" fill="#f5c842" stroke="#c9961a" stroke-width="5"/><circle cx="100" cy="80" r="46" fill="none" stroke="#c9961a" stroke-width="3"/><text x="100" y="94" '+FT+' font-size="40" text-anchor="middle" fill="#a77a0a">1</text>';
 else if(k==='Piring')s='<circle cx="100" cy="80" r="68" fill="#fff" stroke="#9fb4c8" stroke-width="5"/><circle cx="100" cy="80" r="44" fill="#f4f8fc" stroke="#cbd8e6" stroke-width="3"/>';
 else if(k==='Sajadah')s='<rect x="45" y="8" width="110" height="146" rx="4" fill="#b91c1c" '+st+'/><rect x="55" y="18" width="90" height="126" rx="3" fill="none" stroke="#f5c842" stroke-width="3"/><path d="M70 136 V60 Q100 26 130 60 V136" fill="#991b1b" stroke="#f5c842" stroke-width="3"/>';
 else if(k==='Pintu')s='<rect x="55" y="6" width="90" height="150" rx="4" fill="#a0612f" '+st+'/><rect x="67" y="20" width="66" height="50" rx="3" fill="#8b5225"/><rect x="67" y="84" width="66" height="58" rx="3" fill="#8b5225"/><circle cx="130" cy="80" r="6" fill="#f5c842"/>';
 else if(k==='Mushaf')s='<rect x="40" y="16" width="120" height="132" rx="6" fill="#116e48" '+st+'/><rect x="54" y="30" width="92" height="104" rx="4" fill="none" stroke="#f5c842" stroke-width="4"/><circle cx="100" cy="82" r="18" fill="none" stroke="#f5c842" stroke-width="4"/>';
 else if(k==='Tenda')s='<polygon points="100,10 185,150 15,150" fill="#f2d3a0" '+st+'/><polygon points="100,70 130,150 70,150" fill="#a8743e" stroke="#15334d" stroke-width="3" stroke-linejoin="round"/>';
 else s='<polygon points="100,10 185,148 15,148" fill="#fff" stroke="#d63a3a" stroke-width="12" stroke-linejoin="round"/><rect x="94" y="55" width="12" height="50" rx="5" fill="#15334d"/><circle cx="100" cy="122" r="7" fill="#15334d"/>';
 return '<svg viewBox="0 0 200 160" width="200" height="160">'+s+'</svg>';
}
function svgCampur(target){
 var pos=shuffle(rentang(0,11)).slice(0,R(8,10)),n=R(2,5),out='',types=[];
 for(var i=0;i<pos.length;i++)types.push(i<n?target:pick(BENTUK.filter(function(x){return x!==target;})));
 shuffle(types);
 pos.forEach(function(p,i){out+=bentukSVG(types[i],38+(p%4)*62,32+Math.floor(p/4)*56,40,pick(WB));});
 var c=types.filter(function(t){return t===target;}).length;
 return {s:'<svg viewBox="0 0 260 172" width="260" height="172">'+out+'</svg>',n:c};
}
var WARNA=[['Merah','#e5484d'],['Biru','#3b82f6'],['Hijau','#1b9c68'],['Kuning','#facc15'],['Ungu','#a855f7']];
function svgPensil(list){
 var rh=40,H=list.length*rh+8,out='';
 list.forEach(function(p,i){var y=8+i*rh,L=p.len*22;out+='<rect x="12" y="'+y+'" width="12" height="24" rx="4" fill="#f9a8c0"/><rect x="24" y="'+y+'" width="'+L+'" height="24" fill="'+p.c+'" stroke="#15334d" stroke-width="2"/><polygon points="'+(24+L)+','+y+' '+(24+L+22)+','+(y+12)+' '+(24+L)+','+(y+24)+'" fill="#f6d7a7" stroke="#15334d" stroke-width="2" stroke-linejoin="round"/><polygon points="'+(24+L+14)+','+(y+8)+' '+(24+L+22)+','+(y+12)+' '+(24+L+14)+','+(y+16)+'" fill="#15334d"/>';});
 return '<svg viewBox="0 0 300 '+H+'" width="300" height="'+H+'"><line x1="12" y1="2" x2="12" y2="'+(H-2)+'" stroke="#a9c6d9" stroke-width="2" stroke-dasharray="4 4"/>'+out+'</svg>';
}
function svgPohon(hs){
 var n=hs.length,W=n*72+16,out='<rect x="0" y="176" width="'+W+'" height="10" rx="5" fill="#e8c48f"/>';
 hs.forEach(function(h,i){var x=44+i*72,y=176-h;
  out+='<rect x="'+(x-5)+'" y="'+y+'" width="10" height="'+h+'" rx="4" fill="#9a6232"/>';
  [-170,-135,-100,-80,-45,-10].forEach(function(a){var r=a*Math.PI/180,cx=f1(x+20*Math.cos(r)),cy=f1(y+6+20*Math.sin(r));out+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="24" ry="7" fill="#2f9e44" transform="rotate('+a+' '+cx+' '+cy+')"/>';});
  out+='<circle cx="'+(x-6)+'" cy="'+(y+10)+'" r="4" fill="#c2621c"/><circle cx="'+(x+6)+'" cy="'+(y+11)+'" r="4" fill="#c2621c"/>';
  out+='<text x="'+x+'" y="206" '+FT+' font-size="18" text-anchor="middle" fill="#15334d">'+String.fromCharCode(65+i)+'</text>';});
 return '<svg viewBox="0 0 '+W+' 212" width="'+W+'" height="212">'+out+'</svg>';
}
var SATUAN=[{n:'kotak',w:28},{n:'klip',w:30},{n:'stik es krim',w:58}];
function svgUkur(len,u,col,benda){
 var x0=14,L=len*u.w,W=Math.max(200,x0*2+L),out='';
 out+='<rect x="'+x0+'" y="16" width="'+L+'" height="18" rx="5" fill="'+col+'"/><text x="'+(x0+L/2)+'" y="30" '+FT+' font-size="12" text-anchor="middle" fill="#fff">'+benda+'</text>';
 out+='<line x1="'+x0+'" y1="8" x2="'+x0+'" y2="84" stroke="#15334d" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="'+(x0+L)+'" y1="8" x2="'+(x0+L)+'" y2="84" stroke="#15334d" stroke-width="1.5" stroke-dasharray="3 3"/>';
 for(var i=0;i<len;i++){var x=x0+i*u.w;
  if(u.n==='kotak')out+='<rect x="'+(x+1)+'" y="48" width="'+(u.w-2)+'" height="26" rx="3" fill="#ffe7a8" stroke="#c99700" stroke-width="2"/>';
  else if(u.n==='klip')out+='<rect x="'+(x+2)+'" y="52" width="'+(u.w-4)+'" height="16" rx="8" fill="none" stroke="#64748b" stroke-width="2.5"/><rect x="'+(x+7)+'" y="56" width="'+(u.w-12)+'" height="8" rx="4" fill="none" stroke="#64748b" stroke-width="2"/>';
  else out+='<rect x="'+(x+2)+'" y="52" width="'+(u.w-4)+'" height="16" rx="8" fill="#f2d3a0" stroke="#b8894a" stroke-width="2"/>';}
 return '<svg viewBox="0 0 '+W+' 90" width="'+W+'" height="90">'+out+'</svg>';
}

/* ---------- pembuat soal per materi ---------- */
var G={};
function islamiQ(m,arr){var s=pick(arr);return numQ(m,s[0],s[1],s[2]);}
/* Bab 1 : Membilang sampai 10 */
G.b10=function(lv){
 var T=[['hitung','hitung','lambang','banyak','islam'],['hitung','maju','mundur','besar','pasang','islam'],['pasang','pasang','urut','banyak3','islam','maju','mundur']][lv];
 var t=pick(T),n,a,b,ob,arr,k;
 if(t==='hitung'){ob=pick(OBJK);n=R(lv?4:1,lv?10:7);return numQ('b10','Ada berapa '+OBJ[ob].n+'?',n,'Hitung satu per satu: '+rentang(1,n).join(', ')+'. Jadi ada '+n+' '+OBJ[ob].n+'.',svgGrid(n,ob),'','',[n+1,n-1]);}
 if(t==='lambang'){n=R(1,10);return numQ('b10','Lambang bilangan <i>"'+tb(n)+'"</i> adalah ...',n,'"'+cap(tb(n))+'" ditulis '+n+'.');}
 if(t==='banyak'){ob=shuffle(['kurma','apel','jeruk','bintang','mushaf','mobil','layang','perahu','sepeda','semangka']);a=R(1,9);do{b=R(1,9);}while(b===a);var lebih=Math.random()<0.6,ans=lebih?(a>b?ob[0]:ob[1]):(a<b?ob[0]:ob[1]);
  return Q('b10','Mana yang lebih <b>'+(lebih?'banyak':'sedikit')+'</b>?',[cap(OBJ[ob[0]].n),cap(OBJ[ob[1]].n)],cap(OBJ[ans].n),'Ada '+a+' '+OBJ[ob[0]].n+' dan '+b+' '+OBJ[ob[1]].n+'. '+cap(OBJ[ans].n)+' lebih '+(lebih?'banyak':'sedikit')+'.',svgDua(a,ob[0],b,ob[1],''),true);}
 if(t==='banyak3'){ob=shuffle(['kurma','apel','jeruk','mushaf','bintang','mobil','bus','sepeda','layang','pesawat']).slice(0,3);arr=shuffle(rentang(2,8)).slice(0,3);var pb=Math.random()<0.5,w=arr.indexOf(pb?Math.max.apply(null,arr):Math.min.apply(null,arr));
  return Q('b10','Benda apa yang paling <b>'+(pb?'banyak':'sedikit')+'</b>?',ob.map(function(x){return cap(OBJ[x].n);}),cap(OBJ[ob[w]].n),cap(OBJ[ob[w]].n)+' ada '+arr[w]+', paling '+(pb?'banyak':'sedikit')+'.',svgDiag(ob.map(function(x,i){return {l:cap(OBJ[x].n),ic:x,n:arr[i]};})));}
 if(t==='maju'||t==='mundur'){var naik=t==='maju',L=4;a=naik?R(1,10-L+1):R(L,10);arr=[];for(k=0;k<L;k++)arr.push(naik?a+k:a-k);var hp=lv<2?L-1:R(1,L-1),jw=arr[hp];var tampil=arr.map(function(v,i){return i===hp?BOX:v;}).join(', ');
  return numQ('b10','Hitung <b>'+(naik?'maju':'mundur')+'</b>. Bilangan yang hilang adalah ...'+big(tampil),jw,'Hitung '+(naik?'maju bertambah':'mundur berkurang')+' satu: '+arr.join(', ')+'.');}
 if(t==='besar'){a=R(1,10);do{b=R(1,10);}while(b===a);var bs=Math.random()<0.6,an=bs?Math.max(a,b):Math.min(a,b);
  return Q('b10','Mana yang lebih <b>'+(bs?'besar':'kecil')+'</b>?'+big(a+' atau '+b),[String(a),String(b)],String(an),an+' lebih '+(bs?'besar':'kecil')+'. Saat menghitung maju, '+Math.min(a,b)+' disebut lebih dulu daripada '+Math.max(a,b)+'.',null,true);}
 if(t==='pasang'){n=R(3,10);a=R(1,n-1);b=n-a;var hd=lv<2?pick(['a','b']):pick(['t','a','b']),jb=hd==='t'?n:hd==='a'?a:b;
  return numQ('b10','Pasangan bilangan. Berapa bilangan yang hilang?',jb,a+' dan '+b+' digabung menjadi '+n+'.',svgBond(n,a,b,hd),'','',[n,jb+1,jb-1]);}
 if(t==='urut'){arr=shuffle(rentang(1,10)).slice(0,4);var nk=Math.random()<0.6,ok=arr.slice().sort(function(x,y){return nk?x-y:y-x;}),o=[ok.join(', ')],g=0;
  while(o.length<4&&g<50){g++;var wr=shuffle(arr.slice()).join(', ');if(o.indexOf(wr)<0)o.push(wr);}
  return Q('b10','Urutkan dari yang <b>'+(nk?'terkecil':'terbesar')+'</b>:'+big(arr.join(', ')),o,ok.join(', '),'Urutannya: '+ok.join(', ')+'.');}
 return islamiQ('b10',ISLAMI10);
};
/* Bab 2 : Penjumlahan sampai 10 */
G.j10=function(lv){
 var a,b,c,ob=pick(['kurma','apel','jeruk','bintang','balon','mushaf','mobil','layang','perahu','sepeda','semangka']),nm=dua(),t;
 if(lv===0){
  a=R(1,5);b=R(1,Math.min(5,10-a));
  if(Math.random()<0.5)return numQ('j10','Ada berapa '+OBJ[ob].n+' semuanya?'+big(a+' + '+b+' = ...'),a+b,a+' '+OBJ[ob].n+' ditambah '+b+' '+OBJ[ob].n+'. Hitung semua: '+(a+b)+'.',svgDua(a,ob,b,ob,'+'));
  return numQ('j10',nm[0]+' punya '+a+' '+OBJ[ob].n+'. Diberi '+nm[1]+' '+b+' lagi. Sekarang ada berapa?',a+b,a+' + '+b+' = '+(a+b)+' '+OBJ[ob].n+'.',svgDua(a,ob,b,ob,'+'));
 }
 if(lv===1){
  t=R(0,3);
  if(t===0){a=R(1,8);b=R(1,10-a);return numQ('j10',big(a+' + '+b+' = ...'),a+b,'Mulai dari '+Math.max(a,b)+', hitung maju '+Math.min(a,b)+' kali: '+rentang(Math.max(a,b)+1,a+b).join(', ')+'. Jadi '+(a+b)+'.');}
  if(t===1){a=R(1,6);c=R(a+1,10);return numQ('j10',big(a+' + '+BOX+' = '+c),c-a,'Dari '+a+' hitung maju sampai '+c+': ada '+(c-a)+' langkah. Jadi '+a+' + '+(c-a)+' = '+c+'.');}
  if(t===2){a=R(2,6);b=R(1,10-a);return numQ('j10','Di rak masjid ada '+a+' mushaf. Datang '+b+' mushaf wakaf. Berapa mushaf sekarang?',a+b,a+' + '+b+' = '+(a+b)+' mushaf.');}
  a=R(1,9);return numQ('j10',big(a+' + 0 = ...'),a,'Bilangan ditambah 0 hasilnya tetap '+a+'.');
 }
 t=R(0,4);if(t<2&&Math.random()<0.6)t=R(2,4);
 if(t===0){var s=shuffle(SHALAT.slice());return numQ('j10','Shalat '+s[0][0]+' '+s[0][1]+' rakaat dan shalat '+s[1][0]+' '+s[1][1]+' rakaat. Jumlahnya berapa rakaat?',s[0][1]+s[1][1],s[0][1]+' + '+s[1][1]+' = '+(s[0][1]+s[1][1])+' rakaat.');}
 if(t===1){var ss;do{ss=shuffle(SURAT.slice()).slice(0,2);}while(ss[0][1]+ss[1][1]>10);return numQ('j10',nm[0]+' membaca Surat '+ss[0][0]+' ('+ss[0][1]+' ayat) lalu Surat '+ss[1][0]+' ('+ss[1][1]+' ayat). Berapa ayat semuanya?',ss[0][1]+ss[1][1],ss[0][1]+' + '+ss[1][1]+' = '+(ss[0][1]+ss[1][1])+' ayat.');}
 if(t===2){a=R(1,4);b=R(1,3);c=R(1,10-a-b);return numQ('j10',big(a+' + '+b+' + '+c+' = ...'),a+b+c,'Kerjakan dari kiri: '+a+' + '+b+' = '+(a+b)+', lalu '+(a+b)+' + '+c+' = '+(a+b+c)+'.');}
 if(t===3){b=R(1,5);c=R(b+1,10);return numQ('j10',big(BOX+' + '+b+' = '+c),c-b,'Berapa ditambah '+b+' jadi '+c+'? '+(c-b)+' + '+b+' = '+c+'.');}
 a=R(3,7);b=R(1,Math.min(a-1,10-a));return Q('j10',nm[0]+' punya '+a+' kurma Ajwa, lalu dibelikan Ayah '+b+' kurma lagi di Madinah. Kalimat matematikanya adalah ...',[a+' + '+b+' = '+(a+b),a+' \u2212 '+b+' = '+(a-b),a+' + '+a+' = '+(a+a),b+' + '+b+' = '+(b+b)],a+' + '+b+' = '+(a+b),'"Dibelikan lagi" artinya bertambah, jadi penjumlahan.');
};
/* Bab 3 : Pengurangan sampai 10 */
G.k10=function(lv){
 var a,b,c,ob=pick(['kurma','apel','jeruk','balon','bintang','mobil','layang','perahu','semangka']),nm=dua(),t;
 if(lv===0){
  a=R(3,10);b=R(1,a-1);
  var kata={kurma:'dimakan',apel:'dimakan',jeruk:'dimakan',semangka:'dimakan',balon:'terbang',bintang:'dihapus',mobil:'pergi',layang:'putus',perahu:'berlayar pergi'}[ob];
  if(Math.random()<0.5)return numQ('k10','Ada '+a+' '+OBJ[ob].n+'. '+cap(kata)+' '+b+'. Sisa berapa?',a-b,'Yang dicoret ada '+b+'. Hitung yang tidak dicoret: '+(a-b)+'. Jadi '+a+' \u2212 '+b+' = '+(a-b)+'.',svgGrid(a,ob,{coret:b}));
  return numQ('k10','Berapa sisanya?'+big(a+' \u2212 '+b+' = ...'),a-b,a+' \u2212 '+b+' = '+(a-b)+'. Hitung yang tidak dicoret.',svgGrid(a,ob,{coret:b}));
 }
 if(lv===1){
  t=R(0,3);
  if(t===0){a=R(3,10);b=R(1,a-1);return numQ('k10',big(a+' \u2212 '+b+' = ...'),a-b,'Mulai dari '+a+', hitung mundur '+b+' kali: '+rentang(a-b,a-1).reverse().join(', ')+'. Jadi '+(a-b)+'.');}
  if(t===1){a=R(1,6);b=R(1,10-a);c=a+b;return numQ('k10','Jika '+a+' + '+b+' = '+c+', maka'+big(c+' \u2212 '+b+' = ...'),a,'Penjumlahan dan pengurangan berhubungan. '+a+' + '+b+' = '+c+', jadi '+c+' \u2212 '+b+' = '+a+'.');}
  if(t===2){a=R(4,10);b=R(1,a-2);return numQ('k10',nm[0]+' punya '+a+' kurma. Ia bersedekah '+b+' kurma kepada '+nm[1]+'. Berapa kurma '+nm[0]+' sekarang?',a-b,a+' \u2212 '+b+' = '+(a-b)+' kurma. Sedekah tidak mengurangi pahala, justru Allah lipatkan.');}
  a=R(1,10);return numQ('k10',big(a+' \u2212 '+a+' = ...'),0,'Bilangan dikurangi dirinya sendiri hasilnya 0.',null,'','',[a,1,2]);
 }
 t=R(0,4);if(t<2&&Math.random()<0.6)t=R(2,4);
 if(t===0){var sh=pick(SHALAT.filter(function(x){return x[1]>2;}));b=R(1,sh[1]-1);return numQ('k10','Shalat '+sh[0]+' ada '+sh[1]+' rakaat. '+nm[0]+' sudah shalat '+b+' rakaat. Berapa rakaat lagi?',sh[1]-b,sh[1]+' \u2212 '+b+' = '+(sh[1]-b)+' rakaat lagi.');}
 if(t===1){var su=pick(SURAT.filter(function(x){return x[1]>3;}));b=R(1,su[1]-1);return numQ('k10','Surat '+su[0]+' ada '+su[1]+' ayat. '+nm[0]+' sudah hafal '+b+' ayat. Berapa ayat lagi yang perlu dihafal?',su[1]-b,su[1]+' \u2212 '+b+' = '+(su[1]-b)+' ayat.');}
 if(t===2){a=R(4,10);c=R(1,a-1);return numQ('k10',big(a+' \u2212 '+BOX+' = '+c),a-c,a+' dikurangi berapa jadi '+c+'? '+a+' \u2212 '+(a-c)+' = '+c+'.');}
 if(t===3){b=R(1,5);c=R(1,10-b);return numQ('k10',big(BOX+' \u2212 '+b+' = '+c),b+c,'Cari dengan penjumlahan: '+c+' + '+b+' = '+(b+c)+'.');}
 a=R(5,10);b=R(1,a-2);return Q('k10','Ada '+a+' balon. '+b+' balon terbang. Kalimat matematikanya adalah ...',[a+' \u2212 '+b+' = '+(a-b),a+' + '+b+' = '+(a+b),b+' + '+b+' = '+(b+b),a+' \u2212 1 = '+(a-1)],a+' \u2212 '+b+' = '+(a-b),'"Terbang" artinya berkurang, jadi pengurangan.');
};
/* Bab 4 : Mengenal Bentuk */
G.bentuk=function(lv){
 var k,bd,t,o;
 if(lv===0){
  t=R(0,1);
  if(t===0){k=pick(BENTUK);return Q('bentuk','Apa nama bentuk ini?',BENTUK.slice(),k,'Bentuk ini bernama '+k+'.',svgShape(k),true);}
  bd=pick(BENDA);return Q('bentuk','Bentuk <b>'+bd[0].toLowerCase()+'</b> seperti ...',BENTUK.slice(),bd[1],cap(bd[0].toLowerCase())+' berbentuk '+bd[1].toLowerCase()+'.',svgBenda(bd[0]),true);
 }
 if(lv===1){
  t=R(0,3);
  if(t===0){bd=pick(BENDA);return Q('bentuk','Bentuk <b>'+bd[0].toLowerCase()+'</b> seperti ...',BENTUK.slice(),bd[1],cap(bd[0].toLowerCase())+' berbentuk '+bd[1].toLowerCase()+'.',svgBenda(bd[0]),true);}
  if(t===1){k=pick(BENTUK);var cp=svgCampur(k);return numQ('bentuk','Ada berapa <b>'+k.toLowerCase()+'</b>?',cp.n,'Hitung bentuk '+k.toLowerCase()+' satu per satu. Ada '+cp.n+'.',cp.s,'','',[cp.n+1,cp.n-1]);}
  if(t===2)return Q('bentuk','Bentuk yang <b>tidak punya sudut</b> adalah ...',BENTUK.slice(),'Lingkaran','Lingkaran adalah bentuk lengkung, tidak punya sudut dan sisi lurus.',null,true);
  k=pick([['Segitiga',3],['Segi Empat',4]]);return numQ('bentuk','Bentuk '+k[0].toLowerCase()+' punya berapa sisi?',k[1],k[0]+' punya '+k[1]+' sisi lurus.',svgShape(k[0]),'','',[3,4,5,0]);
 }
 t=R(0,4);
 if(t===0){k=pick(BENTUK);var c2=svgCampur(k);return numQ('bentuk','Ada berapa <b>'+k.toLowerCase()+'</b>?',c2.n,'Hitung bentuk '+k.toLowerCase()+' satu per satu. Ada '+c2.n+'.',c2.s,'','',[c2.n+1,c2.n-1]);}
 if(t===1){k=pick(BENTUK);var benar=pick(BENDA.filter(function(x){return x[1]===k;})),lain=shuffle(BENDA.filter(function(x){return x[1]!==k;})).slice(0,3);
  return Q('bentuk','Benda yang berbentuk <b>'+k.toLowerCase()+'</b> adalah ...',[benar[0]].concat(lain.map(function(x){return x[0];})),benar[0],cap(benar[0].toLowerCase())+' berbentuk '+k.toLowerCase()+'.');}
 if(t===2)return Q('bentuk','Dua segitiga yang sama disusun bisa membentuk ...',['Segi Empat','Lingkaran','Bentuk lengkung'],'Segi Empat','Dua segitiga siku-siku yang sama bisa disusun menjadi segi empat.','<svg viewBox="0 0 200 130" width="200" height="130"><polygon points="20,15 180,15 20,115" fill="#7dd3fc" stroke="#15334d" stroke-width="4" stroke-linejoin="round"/><polygon points="180,15 180,115 20,115" fill="#ffb4a2" stroke="#15334d" stroke-width="4" stroke-linejoin="round"/></svg>',true);
 if(t===3){var bb=shuffle([['Segitiga',3],['Segi Empat',4]]);return numQ('bentuk','Jumlah sisi '+bb[0][0].toLowerCase()+' dan '+bb[1][0].toLowerCase()+' adalah ...',7,'Segitiga 3 sisi, segi empat 4 sisi. 3 + 4 = 7.','<svg viewBox="0 0 220 100" width="220" height="100">'+bentukSVG('Segitiga',60,52,90,'#fde68a')+bentukSVG('Segi Empat',160,52,90,'#a7f3d0')+'</svg>','','',[6,8,4]);}
 o=shuffle(BENTUK.slice());var beda=o[0],sama=o[1],fig='<svg viewBox="0 0 280 90" width="280" height="90">',ps=shuffle([0,1,2,3]),idb=ps[0];
 for(var i=0;i<4;i++)fig+=bentukSVG(i===idb?beda:sama,38+i*68,45,58,pick(WB))+'<text x="'+(38+i*68)+'" y="88" '+FT+' font-size="13" text-anchor="middle" fill="#56718a">'+'ABCD'[i]+'</text>';
 fig+='</svg>';
 return Q('bentuk','Bentuk mana yang <b>berbeda</b>?',['A','B','C','D'],'ABCD'[idb],'ABCD'[idb]+' adalah '+beda.toLowerCase()+', yang lain '+sama.toLowerCase()+'.',fig,true);
};
/* Bab 5 : Membilang sampai 20 */
G.b20=function(lv){
 var T=[['hitung','hitung','lambang','maju','islam'],['nilai','nilai2','besar','mundur','hitung','islam'],['tanda','urut','loncat','nilai2','mundur','islam']][lv];
 var t=pick(T),n,a,b,arr,k;
 if(t==='hitung'){var ob=pick(['kurma','apel','bintang','jeruk','mushaf','mobil','layang','sepeda','perahu']);n=R(11,20);return numQ('b20','Ada berapa '+OBJ[ob].n+'?',n,'Satu kotak penuh = 10. Lalu hitung sisanya: 10 + '+(n-10)+' = '+n+'.',svgGrid(n,ob,{puluhan:true}),'','',[n+1,n-1,n-10]);}
 if(t==='lambang'){n=R(11,20);return numQ('b20','Lambang bilangan <i>"'+tb(n)+'"</i> adalah ...',n,'"'+cap(tb(n))+'" ditulis '+n+'.','','','',[n-10>0?n-10:n+2,parseInt(String(n).split('').reverse().join(''),10)]);}
 if(t==='maju'||t==='mundur'){var naik=t==='maju',L=4;a=naik?R(10,17):R(13,20);arr=[];for(k=0;k<L;k++)arr.push(naik?a+k:a-k);var hp=lv===0?L-1:R(1,L-1);
  return numQ('b20','Hitung <b>'+(naik?'maju':'mundur')+'</b>. Bilangan yang hilang adalah ...'+big(arr.map(function(v,i){return i===hp?BOX:v;}).join(', ')),arr[hp],'Urutannya: '+arr.join(', ')+'.');}
 if(t==='loncat'){var st=2,nk=Math.random()<0.6;a=nk?R(1,10):R(14,20);arr=[];for(k=0;k<4;k++)arr.push(nk?a+k*st:a-k*st);var hp2=R(1,3);
  return numQ('b20','Lompat <b>'+(nk?'maju':'mundur')+' 2</b>. Bilangan yang hilang adalah ...'+big(arr.map(function(v,i){return i===hp2?BOX:v;}).join(', ')),arr[hp2],'Setiap langkah '+(nk?'bertambah':'berkurang')+' 2: '+arr.join(', ')+'.');}
 if(t==='nilai'){n=R(11,19);var ps=Math.random()<0.5;
  return numQ('b20','Nilai tempat <b>'+n+'</b> = '+(ps?BOX+' puluhan dan '+(n-10)+' satuan':'1 puluhan dan '+BOX+' satuan'),ps?1:n-10,n+' = 1 puluhan dan '+(n-10)+' satuan. 1 puluhan = 10.','','','',ps?[0,2,n-10]:[1,n,10]);}
 if(t==='nilai2'){n=R(11,20);var pu=Math.floor(n/10),sa=n%10;return numQ('b20',big(pu+' puluhan dan '+sa+' satuan = ...'),n,pu+' puluhan = '+(pu*10)+'. '+(pu*10)+' + '+sa+' = '+n+'.','','','',[pu+sa,sa*10+pu,n+10]);}
 if(t==='besar'){a=R(10,20);do{b=R(10,20);}while(b===a);var bs=Math.random()<0.5,an=bs?Math.max(a,b):Math.min(a,b);
  return Q('b20','Mana yang lebih <b>'+(bs?'besar':'kecil')+'</b>?'+big(a+' atau '+b),[String(a),String(b)],String(an),'Puluhannya sama, bandingkan satuannya. '+an+' lebih '+(bs?'besar':'kecil')+'.',null,true);}
 if(t==='tanda'){a=R(10,20);b=Math.random()<0.15?a:R(10,20);var sy=a<b?'&lt;':a>b?'&gt;':'=';
  return Q('b20',big(a+' '+BOX+' '+b)+'Tanda yang tepat adalah ...',['&lt;','=','&gt;'],sy,a===b?'Kedua bilangan sama, tandanya =.':a+' lebih '+(a<b?'kecil':'besar')+' dari '+b+'. Mulut tanda terbuka ke bilangan yang lebih besar.',null,true);}
 if(t==='urut'){arr=shuffle(rentang(10,20)).slice(0,4);var nk2=Math.random()<0.6,ok=arr.slice().sort(function(x,y){return nk2?x-y:y-x;}),o=[ok.join(', ')],g=0;
  while(o.length<4&&g<50){g++;var wr=shuffle(arr.slice()).join(', ');if(o.indexOf(wr)<0)o.push(wr);}
  return Q('b20','Urutkan dari yang <b>'+(nk2?'terkecil':'terbesar')+'</b>:'+big(arr.join(', ')),o,ok.join(', '),'Bandingkan satuannya. Urutannya: '+ok.join(', ')+'.');}
 var s=pick(SURAT20);if(Math.random()<0.25)return islamiQ('b20',[ISLAMI20[0]]);
 return numQ('b20','Surat '+s[0]+' ada ... ayat.',s[1],'Surat '+s[0]+' ada '+s[1]+' ayat.');
};
/* Bab 6 : Penjumlahan & Pengurangan sampai 20 */
G.jk20=function(lv){
 var a,b,c,t,nm=dua();
 if(lv===0){
  t=R(0,2);
  if(t===0){a=R(10,17);b=R(1,Math.min(9-a%10,20-a));if(b<1){a=11;b=R(1,8);}return numQ('jk20',big(a+' + '+b+' = ...'),a+b,'Jumlahkan satuannya: '+(a%10)+' + '+b+' = '+(a%10+b)+'. Jadi '+(a+b)+'.');}
  if(t===1){a=R(12,19);b=R(1,a%10);return numQ('jk20',big(a+' \u2212 '+b+' = ...'),a-b,'Kurangi satuannya: '+(a%10)+' \u2212 '+b+' = '+(a%10-b)+'. Jadi '+(a-b)+'.');}
  b=R(1,9);return numQ('jk20',big('10 + '+b+' = ...'),10+b,'10 + '+b+' = '+(10+b)+' (1 puluhan dan '+b+' satuan).');
 }
 if(lv===1){
  t=R(0,3);
  if(t===0){a=R(5,9);b=R(11-a,9);return numQ('jk20',big(a+' + '+b+' = ...'),a+b,'Genapkan ke 10: '+a+' + '+(10-a)+' = 10, sisa '+(b-(10-a))+'. 10 + '+(b-(10-a))+' = '+(a+b)+'.');}
  if(t===1){a=R(11,18);b=R(a%10+1,9);if(a-b<1)b=a-1;return numQ('jk20',big(a+' \u2212 '+b+' = ...'),a-b,'Kurangi sampai 10 dulu: '+a+' \u2212 '+(a-10)+' = 10. Lalu 10 \u2212 '+(b-(a-10))+' = '+(a-b)+'.');}
  if(t===2){a=R(8,20);do{b=R(5,20);}while(b===a);var lb=a>b;
   if(Math.random()<0.5)return numQ('jk20',nm[0]+' punya '+a+' kurma. '+nm[1]+' punya '+b+' kurma. Berapa <b>selisih</b> kurma mereka?',Math.abs(a-b),Math.max(a,b)+' \u2212 '+Math.min(a,b)+' = '+Math.abs(a-b)+'. Selisih adalah beda banyaknya.','','','',[a+b>20?Math.abs(a-b)+2:a+b]);
   return Q('jk20',nm[0]+' punya '+a+' kurma. '+nm[1]+' punya '+b+' kurma. Kurma siapa yang <b>lebih banyak</b>?',[nm[0],nm[1]],lb?nm[0]:nm[1],(lb?a:b)+' lebih dari '+(lb?b:a)+', jadi kurma '+(lb?nm[0]:nm[1])+' lebih banyak.',null,true);}
  a=R(12,20);b=R(3,9);return numQ('jk20',nm[0]+' membawa '+a+' kurma dari Madinah. '+b+' kurma dibagikan kepada teman. Berapa sisanya?',a-b,a+' \u2212 '+b+' = '+(a-b)+' kurma.');
 }
 t=R(0,5);if((t<2||t===4)&&Math.random()<0.6)t=pick([2,3,5]);
 if(t===0){var s5=SHALAT;if(Math.random()<0.5)return islamiQ('jk20',[ISLAMI20[1]]);var s3=shuffle(s5.slice()).slice(0,3),tot=s3[0][1]+s3[1][1]+s3[2][1];
  return numQ('jk20','Shalat '+s3[0][0]+', '+s3[1][0]+', dan '+s3[2][0]+'. Jumlahnya berapa rakaat?',tot,s3[0][1]+' + '+s3[1][1]+' + '+s3[2][1]+' = '+tot+' rakaat.');}
 if(t===1){var ss;do{ss=shuffle(SURAT.slice()).slice(0,2);}while(ss[0][1]+ss[1][1]<=10);return numQ('jk20','Surat '+ss[0][0]+' ('+ss[0][1]+' ayat) dan Surat '+ss[1][0]+' ('+ss[1][1]+' ayat). Berapa ayat semuanya?',ss[0][1]+ss[1][1],ss[0][1]+' + '+ss[1][1]+' = '+(ss[0][1]+ss[1][1])+' ayat.');}
 if(t===2){b=R(3,9);c=R(b+5,20);return numQ('jk20',big(BOX+' + '+b+' = '+c),c-b,'Cari dengan pengurangan: '+c+' \u2212 '+b+' = '+(c-b)+'.');}
 if(t===3){a=R(12,20);c=R(2,a-3);return numQ('jk20',big(a+' \u2212 '+BOX+' = '+c),a-c,a+' \u2212 '+(a-c)+' = '+c+'.');}
 if(t===4){var su=pick(SURAT20.filter(function(x){return x[1]<20;}));b=R(3,su[1]-2);return numQ('jk20','Surat '+su[0]+' ada '+su[1]+' ayat. '+nm[0]+' sudah hafal '+b+' ayat. Berapa ayat lagi?',su[1]-b,su[1]+' \u2212 '+b+' = '+(su[1]-b)+' ayat.');}
 a=R(5,9);b=R(3,8);c=R(1,Math.min(9,20-a-b));return numQ('jk20',big(a+' + '+b+' + '+c+' = ...'),a+b+c,a+' + '+b+' = '+(a+b)+', lalu '+(a+b)+' + '+c+' = '+(a+b+c)+'.');
};
/* Bab 7 : Mengukur Panjang */
G.pjg=function(lv){
 var t,nm=dua();
 function pensil(n){var w=shuffle(WARNA.slice()).slice(0,n),L=shuffle(rentang(3,10)).slice(0,n);return w.map(function(x,i){return {nm:x[0],c:x[1],len:L[i]};});}
 function pohon(n){return shuffle([60,80,100,120,140,160]).slice(0,n);}
 if(lv===0||(lv===1&&Math.random()<0.4)){
  t=R(0,1);var n=lv===0?3:4;
  if(t===0){var p=pensil(n),mx=Math.random()<0.5,w=p.reduce(function(a,b){return (mx?b.len>a.len:b.len<a.len)?b:a;});
   return Q('pjg','Pensil mana yang paling <b>'+(mx?'panjang':'pendek')+'</b>?',p.map(function(x){return x.nm;}),w.nm,'Bandingkan dari pangkal yang sama. Pensil '+w.nm.toLowerCase()+' paling '+(mx?'panjang':'pendek')+'.',svgPensil(p),true);}
  var h=pohon(n),tg=Math.random()<0.5,wi=h.indexOf(tg?Math.max.apply(null,h):Math.min.apply(null,h)),lbl=h.map(function(x,i){return String.fromCharCode(65+i);});
  return Q('pjg','Pohon kurma mana yang paling <b>'+(tg?'tinggi':'pendek')+'</b>?',lbl,lbl[wi],'Pohon '+lbl[wi]+' paling '+(tg?'tinggi':'pendek')+'.',svgPohon(h),true);
 }
 if(lv===1){
  t=R(0,1);
  if(t===0){var u=pick(SATUAN),len=u.w>40?R(2,4):R(3,8),bd=pick(['Pita','Pensil','Tali','Siwak']);
   return numQ('pjg','Panjang '+bd.toLowerCase()+' adalah ... '+u.n+'.',len,'Hitung '+u.n+' dari ujung ke ujung: ada '+len+'.',svgUkur(len,u,pick(['#1584d6','#1b9c68','#3b82f6','#a855f7']),bd),'','',[len+1,len-1]);}
  var p2=pensil(2),lb=p2[0].len>p2[1].len;
  return Q('pjg','Pensil '+p2[0].nm.toLowerCase()+' ... pensil '+p2[1].nm.toLowerCase()+'.',['lebih panjang dari','lebih pendek dari','sama panjang dengan'],lb?'lebih panjang dari':'lebih pendek dari','Lihat ujungnya. Pensil '+p2[0].nm.toLowerCase()+' '+(lb?'lebih panjang':'lebih pendek')+'.',svgPensil(p2),true);
 }
 t=R(0,4);
 if(t===0){var h2=pohon(4),tg2=Math.random()<0.5,idx=[0,1,2,3].sort(function(a,b){return tg2?h2[b]-h2[a]:h2[a]-h2[b];}),ok=idx.map(function(i){return 'ABCD'[i];}).join(', '),o=[ok],g=0;
  while(o.length<4&&g<50){g++;var wr=shuffle(['A','B','C','D']).join(', ');if(o.indexOf(wr)<0)o.push(wr);}
  return Q('pjg','Urutan pohon dari yang paling <b>'+(tg2?'tinggi':'pendek')+'</b> adalah ...',o,ok,'Mulai dari pohon yang paling '+(tg2?'tinggi':'pendek')+': '+ok+'.',svgPohon(h2));}
 if(t===1){var a=R(6,9),b=R(3,a-2);return Q('pjg','Meja yang sama diukur. '+nm[0]+' mendapat '+a+' jengkal. Ayah mendapat '+b+' jengkal. Jengkal siapa yang lebih panjang?',['Ayah',nm[0],'Sama panjang'],'Ayah','Jengkal Ayah lebih panjang, jadi hanya butuh '+b+' jengkal.',null,true);}
 if(t===2)return Q('pjg','Cara mengukur yang benar adalah ...',['Rapat dan tidak bertumpuk','Diberi jarak','Ditumpuk','Mulai dari tengah benda'],'Rapat dan tidak bertumpuk','Mulai dari ujung benda, alat ukur rapat, tidak bertumpuk, dan tidak miring.');
 if(t===3){var u2=SATUAN[R(0,1)],x=R(5,8),y=R(2,x-1);return numQ('pjg','Pita merah panjangnya '+x+' '+u2.n+'. Pita biru '+y+' '+u2.n+'. Pita merah lebih panjang berapa '+u2.n+'?',x-y,x+' \u2212 '+y+' = '+(x-y)+' '+u2.n+'.');}
 return Q('pjg','Panjang buku diukur dengan klip hasilnya 8. Diukur dengan stik es krim hasilnya 3. Mengapa berbeda?',['Panjang klip dan stik berbeda','Bukunya berubah','Salah menghitung','Klip lebih panjang'],'Panjang klip dan stik berbeda','Stik es krim lebih panjang dari klip, jadi butuh lebih sedikit stik.');
};
/* Bab 8 : Mengenal Diagram */
G.diag=function(lv){
 var ds=pick(DATA_SET),vals,t,i=R(0,3),j;
 var pool=lv===0?rentang(1,6):lv===1?rentang(2,8):rentang(2,7);
 do{vals=shuffle(pool.slice()).slice(0,4);}while(lv===2&&vals.reduce(function(x,y){return x+y;},0)>20);
 var fig=svgDiag(ds.c.map(function(c,k){return {l:c,ic:ds.ic[k],c:ds.w?ds.w[k]:null,n:vals[k]};}));
 var head='<b>'+ds.t+'</b><br>',mx=vals.indexOf(Math.max.apply(null,vals)),mn=vals.indexOf(Math.min.apply(null,vals));
 t=pick(lv===0?['max','min','nilai']:lv===1?['selisih','jumlah','max','min','nilai']:['urut','total','selisih','jumlah']);
 if(t==='max'||t==='min'){var w=t==='max'?mx:mn;return Q('diag',head+'Mana yang paling <b>'+(t==='max'?'banyak':'sedikit')+'</b>?',ds.c.slice(),ds.c[w],ds.c[w]+' gambarnya paling '+(t==='max'?'banyak':'sedikit')+', yaitu '+vals[w]+'.',fig,true);}
 if(t==='nilai')return numQ('diag',head+'Ada berapa pada <b>'+ds.c[i]+'</b>?',vals[i],'Hitung gambar di baris '+ds.c[i]+': ada '+vals[i]+'.',fig,'','',[vals[i]+1,vals[i]-1]);
 if(t==='selisih')return numQ('diag',head+'Berapa selisih <b>'+ds.c[mx]+'</b> dan <b>'+ds.c[mn]+'</b>?',vals[mx]-vals[mn],vals[mx]+' \u2212 '+vals[mn]+' = '+(vals[mx]-vals[mn])+'.',fig,'','',[vals[mx]+vals[mn],vals[mx]-vals[mn]+1]);
 if(t==='jumlah'){do{j=R(0,3);}while(j===i);return numQ('diag',head+'Berapa jumlah <b>'+ds.c[i]+'</b> dan <b>'+ds.c[j]+'</b>?',vals[i]+vals[j],vals[i]+' + '+vals[j]+' = '+(vals[i]+vals[j])+'.',fig,'','',[Math.abs(vals[i]-vals[j]),vals[i]+vals[j]+1]);}
 if(t==='urut'){var nk=Math.random()<0.5,idx=[0,1,2,3].sort(function(x,y){return nk?vals[x]-vals[y]:vals[y]-vals[x];}),ok=idx.map(function(k){return ds.c[k];}).join(', '),o=[ok],g=0;
  while(o.length<4&&g<50){g++;var wr=shuffle(ds.c.slice()).join(', ');if(o.indexOf(wr)<0)o.push(wr);}
  return Q('diag',head+'Urutan dari yang paling <b>'+(nk?'sedikit':'banyak')+'</b> adalah ...',o,ok,'Banyaknya: '+idx.map(function(k){return vals[k];}).join(', ')+'.',fig);}
 var tot=vals.reduce(function(x,y){return x+y;},0);
 return numQ('diag',head+'Berapa '+ds.u+' semuanya?',tot,vals.join(' + ')+' = '+tot+' '+ds.u+'.',fig,'','',[tot+1,tot-1]);
};

/* ======================= MESIN GAME ======================= */
var ROOT=document.getElementById('ml'); if(!ROOT) return;
ROOT.innerHTML='<div class="ml-wrap" id="ml-wrap"></div>';
var WRAP=document.getElementById('ml-wrap');
if(HALAMAN_PENUH)ROOT.classList.add('ml-pg');

function ev(n,p){try{if(typeof window.gtag==='function')window.gtag('event',n,p||{});}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function plain(h){var d=document.createElement('div');d.innerHTML=String(h).replace(/<br\s*\/?>/g,' ').replace(/<span class="ml-big">/g,' <span>');return (d.textContent||'').replace(/\s+/g,' ').trim();}
function hari(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function wa(t){return 'https://wa.me/'+WA_NOMOR+'?text='+encodeURIComponent(t);}
function $(id){return document.getElementById('ml-'+id);}

/* ---------- simpan ---------- */
function muat(){try{var d=JSON.parse(localStorage.getItem(KUNCI_SIMPAN));if(d&&d.anak)return d;}catch(e){}return {akses:'gratis',anak:{},urut:[],last:'',suara:true,guide:0,zoom:0};}
function simpan(){try{localStorage.setItem(KUNCI_SIMPAN,JSON.stringify(DB));}catch(e){}}
var DB=muat();
function kunci(n){return n.trim().toLowerCase().replace(/\s+/g,' ');}
function anak(nama){
 var k=kunci(nama);
 if(!DB.anak[k]){DB.anak[k]={nama:nama.trim(),w:DB.urut.length%WARNA_ANAK.length,bunga:[],skill:{},lv:{},best:{},hari:{t:'',pakai:{},selesai:{}},keliru:{},bank:[],sesi:0,pernah:{},benar:0,mode:0};DB.urut.push(k);}
 return DB.anak[k];
}
function hariIni(mu){var t=hari();if(mu.hari.t!==t)mu.hari={t:t,pakai:{},selesai:{}};return mu.hari;}
function batas(k){var b=BATAS[DB.akses]||BATAS.gratis;if(k==='harian')return b.harian;if(JEDA_UJI[k])return 0;return b.latihan;}
function sisa(mu,k){var bt=batas(k);if(!bt)return 9999;return Math.max(0,bt-(hariIni(mu).pakai[k]||0));}
function lat(k){for(var i=0;i<LATIHAN.length;i++)if(LATIHAN[i].k===k)return LATIHAN[i];return {k:k,n:'Kuis Intensif',s:'',ic:'\ud83c\udf38',c:'#ffd6e4',pool:SEMUA};}

/* ---------- suara (tanpa musik, dari noise) ---------- */
var ctx=null;
function siapAudio(){try{if(!ctx){var A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A();}if(ctx&&ctx.state==='suspended')ctx.resume();}catch(e){}}
function desis(dur,tipe,f0,f1,vol,q,delay){
 if(!ctx||!DB.suara)return;
 try{var n=ctx.sampleRate*dur|0,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
 for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
 var s=ctx.createBufferSource();s.buffer=b;var f=ctx.createBiquadFilter();f.type=tipe;f.Q.value=q||0.7;
 var t=ctx.currentTime+(delay||0);f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
 var g=ctx.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*0.15);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(ctx.destination);s.start(t);}catch(e){}
}
var SFX={
 pop:function(){desis(0.09,'lowpass',2600,300,0.6);},
 daun:function(){desis(0.28,'bandpass',3000,1500,0.18,0.8);},
 salah:function(){desis(0.2,'lowpass',380,120,0.35);},
 angin:function(){desis(0.9,'bandpass',400,1200,0.22);},
 tetes:function(){desis(0.12,'bandpass',1800,600,0.4,6);desis(0.1,'bandpass',1600,700,0.25,6,0.16);},
 kicau:function(){for(var i=0;i<3;i++)desis(0.07,'bandpass',3300,4600,0.1,4,i*0.12);},
 tik:function(){desis(0.04,'highpass',3000,4000,0.15);}
};
function bicara(t){
 if(!DB.suara||!('speechSynthesis' in window))return;
 try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=0.9;
 var vs=speechSynthesis.getVoices().filter(function(v){return /^id/i.test(v.lang);});if(vs.length)u.voice=vs[0];speechSynthesis.speak(u);}catch(e){}
}
function teksBaca(h){
 var d=document.createElement('div');d.innerHTML=h;
 Array.prototype.forEach.call(d.querySelectorAll('.ml-box'),function(f){f.textContent=' berapa ';});
 Array.prototype.forEach.call(d.querySelectorAll('br'),function(f){f.parentNode.replaceChild(document.createTextNode('. '),f);});
 return (d.textContent||'').replace(/\u2212/g,' kurang ').replace(/\+/g,' tambah ').replace(/=/g,' sama dengan ').replace(/\.\.\./g,' titik titik ').replace(/</g,' kurang dari ').replace(/>/g,' lebih dari ').replace(/\ufdfa/g,' shallallahu alaihi wasallam ').replace(/\s+/g,' ');
}

/* ---------- layar penuh ---------- */
function masukFS(){ROOT.classList.add('ml-fs');try{var f=ROOT.requestFullscreen||ROOT.webkitRequestFullscreen;if(f&&!(document.fullscreenElement||document.webkitFullscreenElement)){var p=f.call(ROOT);if(p&&p.catch)p.catch(function(){});}}catch(e){}}
function keluarFS(){ROOT.classList.remove('ml-fs');try{if(document.fullscreenElement||document.webkitFullscreenElement){var f=document.exitFullscreen||document.webkitExitFullscreen;var p=f.call(document);if(p&&p.catch)p.catch(function(){});}}catch(e){}}
function layarPenuhAktif(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}

/* ---------- daun berjatuhan ---------- */
var CF=null,cfx=null,parts=[],cfRun=false;
function konfeti(x,y,n,lebar){
 if(!CF){CF=document.createElement('canvas');CF.className='ml-cf';ROOT.appendChild(CF);cfx=CF.getContext('2d');}
 var W=window.innerWidth,H=window.innerHeight;CF.width=W;CF.height=H;
 var cols=['#1b9c68','#2f9e44','#5cc46a','#f5b427','#f472b6','#3cc3f5'];
 for(var i=0;i<n;i++)parts.push({x:lebar?Math.random()*W:x,y:lebar?-20-Math.random()*H*0.3:y,vx:(Math.random()-0.5)*(lebar?2:8),vy:lebar?1.4+Math.random()*2:-3-Math.random()*5,r:Math.random()*6.28,vr:(Math.random()-0.5)*0.2,s:6+Math.random()*6,c:pick(cols),daun:Math.random()<0.7,life:lebar?320:70});
 if(!cfRun){cfRun=true;requestAnimationFrame(cfLoop);}
}
function cfLoop(){
 cfx.clearRect(0,0,CF.width,CF.height);
 parts=parts.filter(function(p){return p.life>0&&p.y<CF.height+30;});
 parts.forEach(function(p){p.life--;p.x+=p.vx+(p.daun?Math.sin(p.life/12):0);p.y+=p.vy;p.vy=Math.min(p.vy+0.08,3);p.r+=p.vr;cfx.save();cfx.translate(p.x,p.y);cfx.rotate(p.r);cfx.fillStyle=p.c;
  if(p.daun){cfx.beginPath();cfx.ellipse(0,0,p.s,p.s/2.3,0,0,6.283);cfx.fill();}else{cfx.beginPath();cfx.arc(0,0,p.s/2.4,0,6.283);cfx.fill();}cfx.restore();});
 if(parts.length)requestAnimationFrame(cfLoop);else{cfRun=false;cfx.clearRect(0,0,CF.width,CF.height);}
}

/* ---------- gambar ---------- */
var LEAF='<svg viewBox="0 0 48 48" width="26" height="26"><path d="M8 40 C8 18 22 6 42 6 C42 28 30 40 8 40 Z" fill="#1b9c68"/><path d="M8 40 C16 30 26 20 38 10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M8 40 L4 44" stroke="#116e48" stroke-width="4" stroke-linecap="round"/></svg>';
var HAND='<svg viewBox="0 0 46 56" width="44" height="54"><path d="M17 4 a5 5 0 0 1 10 0 V24 l3 -1 a4.5 4.5 0 0 1 6 3 l1 2 a4.5 4.5 0 0 1 6 4 V42 c0 7 -6 12 -13 12 H24 c-6 0 -10 -3 -13 -8 L4 34 a4.5 4.5 0 0 1 7 -5 l6 6 Z" fill="#fff" stroke="#15334d" stroke-width="3" stroke-linejoin="round"/></svg>';
function bungaSVG(x,y,s,b){
 var o='<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+f1(y+s*1.2)+'" stroke="#2f9e44" stroke-width="'+f1(s*.18)+'" stroke-linecap="round"/><ellipse cx="'+f1(x+s*.3)+'" cy="'+f1(y+s*.8)+'" rx="'+f1(s*.3)+'" ry="'+f1(s*.12)+'" fill="#3fb34f" transform="rotate(-30 '+f1(x+s*.3)+' '+f1(y+s*.8)+')"/>';
 for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5;o+='<circle cx="'+f1(x+s*.34*Math.cos(a))+'" cy="'+f1(y+s*.34*Math.sin(a))+'" r="'+f1(s*.27)+'" fill="'+b[1]+'"'+(b[1]==='#ffffff'?' stroke="#d8c9b0" stroke-width="1"':'')+'/>';}
 return o+'<circle cx="'+x+'" cy="'+y+'" r="'+f1(s*.2)+'" fill="'+b[2]+'"/>';
}
function kelapaSVG(x,y,s,bin,k){
 var lean=(k%2?1:-1)*s*0.18,tx=f1(x+lean),ty=f1(y-s*1.55),o='<path d="M'+x+' '+y+' Q'+f1(x-lean*0.4)+' '+f1(y-s*0.8)+' '+tx+' '+ty+'" stroke="#9a6232" stroke-width="'+f1(s*0.2)+'" fill="none" stroke-linecap="round"/>';
 [-165,-130,-95,-60,-20,15,170].forEach(function(a,i){var r=a*Math.PI/180,cx=f1(+tx+s*0.42*Math.cos(r)),cy=f1(+ty+s*0.42*Math.sin(r)+s*0.06);o+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+f1(s*0.5)+'" ry="'+f1(s*0.13)+'" fill="'+(i%2?'#2f9e44':'#3fb34f')+'" transform="rotate('+a+' '+cx+' '+cy+')"/>';});
 for(var j=0;j<bin;j++)o+='<circle cx="'+f1(+tx-s*0.12+j*s*0.13)+'" cy="'+f1(+ty+s*0.12+(j%2)*s*0.05)+'" r="'+f1(s*0.09)+'" fill="#8a5a2b"/>';
 return o;
}
function acak(seed){return function(){seed=(seed*9301+49297)%233280;return seed/233280;};}
function kebunSVG(mu,h){
 var nb=mu.bunga.length,daun=Math.min(70,4+Math.floor(mu.benar/3)),rnd=acak(7),tinggi=46+Math.min(nb,24)*2.6,tx=200,ty=178;
 var o='<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" style="height:'+h+'px">';
 o+='<defs><linearGradient id="ml-lgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcff"/><stop offset="1" stop-color="#e8f7ff"/></linearGradient><linearGradient id="ml-lut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cc6ea"/><stop offset="1" stop-color="#1aa7dc"/></linearGradient></defs>';
 o+='<rect width="400" height="220" fill="url(#ml-lgt)"/><circle cx="52" cy="40" r="20" fill="#ffc93c"/><circle cx="52" cy="40" r="28" fill="#ffd966" opacity=".3"/>';
 o+='<g class="ml-awan" fill="#fff"><ellipse cx="150" cy="36" rx="26" ry="9"/><ellipse cx="168" cy="30" rx="16" ry="10"/><ellipse cx="300" cy="52" rx="22" ry="8"/><ellipse cx="316" cy="47" rx="13" ry="8"/></g>';
 o+='<path d="M104 62 Q96 110 120 142" stroke="#8a7a6a" stroke-width="1" fill="none"/><path d="M332 40 Q350 100 300 150" stroke="#8a7a6a" stroke-width="1" fill="none"/>'+obj('layang',104,50,26,'#e64f8a')+obj('layang',332,30,22,'#f5b427');
 o+='<rect x="0" y="140" width="400" height="80" fill="url(#ml-lut)"/>'+obj('perahu',350,148,26)+'<g stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"><path d="M24 160 q8 -5 16 0 q8 5 16 0"/><path d="M330 166 q8 -5 16 0 q8 5 16 0"/></g>';
 o+='<ellipse cx="200" cy="196" rx="170" ry="30" fill="#fbdc9c"/><ellipse cx="200" cy="188" rx="150" ry="22" fill="#8fd18a"/>';
 /* pohon angka */
 o+='<!--KELAPA-BELAKANG-->';
 o+='<path d="M'+tx+' '+ty+' Q'+(tx-6)+' '+f1(ty-tinggi/2)+' '+tx+' '+f1(ty-tinggi)+'" stroke="#9a6232" stroke-width="11" fill="none" stroke-linecap="round"/>';
 var cy=ty-tinggi-14,R=28+Math.min(nb,24)*0.9;
 o+='<circle cx="'+tx+'" cy="'+f1(cy)+'" r="'+f1(R)+'" fill="#2f9e44"/><circle cx="'+(tx-R*.45)+'" cy="'+f1(cy+6)+'" r="'+f1(R*.7)+'" fill="#3fb34f"/><circle cx="'+(tx+R*.5)+'" cy="'+f1(cy+4)+'" r="'+f1(R*.66)+'" fill="#3fb34f"/>';
 for(var i=0;i<daun;i++){var a=rnd()*6.283,r=R*(0.35+rnd()*0.8),x=f1(tx+r*Math.cos(a)),y=f1(cy+r*Math.sin(a)*0.8);o+='<ellipse cx="'+x+'" cy="'+y+'" rx="6" ry="2.6" fill="'+(i%3?'#5cc46a':'#229954')+'" transform="rotate('+Math.round(rnd()*180)+' '+x+' '+y+')"/>';}
 var buah=Math.min(9,Math.floor(mu.benar/10));for(var j=0;j<buah;j++){var a2=-2.6+j*0.62,x2=f1(tx+R*0.62*Math.cos(a2)),y2=f1(cy+R*0.55*Math.sin(a2)+6);o+='<circle cx="'+x2+'" cy="'+y2+'" r="8" fill="#f5b427" stroke="#c4880c" stroke-width="1.5"/><text x="'+x2+'" y="'+f1(+y2+4)+'" '+FT+' font-size="10" text-anchor="middle" fill="#5a3b00">'+(j+1)+'</text>';}
 /* pohon kelapa yang ditanam (belakang lalu depan) */
 var tampil=mu.bunga.slice(-16);
 var SLOT=[[152,176,20],[248,176,20],[112,174,20],[288,174,20],[74,178,19],[326,178,19],[40,184,18],[360,184,18],[166,202,24],[234,202,24],[126,200,24],[274,200,24],[86,202,23],[314,202,23],[50,206,22],[350,206,22]];
 var bel='',dep='';
 tampil.forEach(function(bin,k){var sl=SLOT[k],t=kelapaSVG(sl[0],sl[1],sl[2],bin||1,k);if(k<8)bel+=t;else dep+=t;});
 o=o.replace('<!--KELAPA-BELAKANG-->',bel);o+=dep;
 if(!nb)o+='<rect x="62" y="104" width="276" height="22" rx="11" fill="#fff" opacity=".92"/><text x="200" y="119" '+FT+' font-size="11" text-anchor="middle" fill="#0b5fa5">Selesaikan latihan untuk menanam pohon kelapa pertama</text>';
 return o+'</svg>';
}
var PAPAN='<svg viewBox="0 0 360 160" width="360" height="160">'+
 '<rect x="18" y="16" width="190" height="118" rx="12" fill="#a0612f"/><rect x="28" y="26" width="170" height="98" rx="8" fill="#1f6f55"/>'+
 '<text x="113" y="70" font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#f4fbf7" text-anchor="middle">1 + 2 = 3</text>'+
 '<text x="113" y="106" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#ffe27a" text-anchor="middle">10 \u2212 4 = 6</text>'+
 '<rect x="60" y="134" width="12" height="20" fill="#7a4520"/><rect x="154" y="134" width="12" height="20" fill="#7a4520"/><rect x="150" y="118" width="26" height="8" rx="3" fill="#f6efe2"/>'+
 '<path d="M276 150 Q271 110 280 82" stroke="#9a6232" stroke-width="10" fill="none" stroke-linecap="round"/>'+
 '<circle cx="280" cy="60" r="44" fill="#2f9e44"/><circle cx="252" cy="70" r="28" fill="#3fb34f"/><circle cx="308" cy="68" r="27" fill="#3fb34f"/>'+
 [[262,44,'1'],[290,40,'2'],[312,64,'3'],[248,74,'4'],[278,80,'5']].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="#f5b427" stroke="#c4880c" stroke-width="2"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" font-family="Baloo 2,sans-serif" font-weight="800" font-size="14" fill="#5a3b00" text-anchor="middle">'+p[2]+'</text>';}).join('')+
 '<path d="M346 22 Q354 70 318 110" stroke="#8a7a6a" stroke-width="1.2" fill="none"/>'+obj('layang',346,18,30,'#e64f8a')+obj('semangka',234,132,50)+'<ellipse cx="226" cy="146" rx="13" ry="5" fill="#5cc46a" transform="rotate(-25 226 146)"/><ellipse cx="336" cy="140" rx="12" ry="5" fill="#5cc46a" transform="rotate(30 336 140)"/>'+
 '</svg>';

/* ---------- state tampilan ---------- */
var S={anak:DB.last||'',layar:'depan',zoom:0,sudahTawar:false,sem:DB.sem||1};
function mu(){return S.anak&&DB.anak[S.anak]?DB.anak[S.anak]:null;}
var IC_INFO='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1584d6"/><circle cx="12" cy="7.3" r="1.6" fill="#fff"/><rect x="10.6" y="10.3" width="2.8" height="7.6" rx="1.4" fill="#fff"/></svg>';
var IC_SHARE='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="#1584d6"/><circle cx="6" cy="12" r="3" fill="#1584d6"/><circle cx="18" cy="19" r="3" fill="#1584d6"/><path d="M8.6 10.7l6.8-4M8.6 13.3l6.8 4" stroke="#1584d6" stroke-width="2"/></svg>';
function topBar(kiri){
 return '<div class="ml-top"><button class="ml-logo" data-a="depan" aria-label="Halaman depan"><i>'+LEAF+'</i><span><b>Hurufa</b><small>hurufa.com</small></span></button>'+(kiri||'')+'<button class="ml-ico" data-a="info" aria-label="Info Hurufa">'+IC_INFO+'</button><button class="ml-ico" data-a="gear" aria-label="Pengaturan">\u2699\ufe0f</button></div>';
}
var BRAND='<a href="https://www.hurufa.com" target="_blank" rel="noopener">hurufa.com</a> \u00b7 <a href="'+LINK_TELEGRAM+'" target="_blank" rel="noopener" data-a="tg">t.me/hurufacom</a>';
function foot(jenis){
 var isi=jenis==='depan'?'<a href="https://www.hurufa.com" target="_blank" rel="noopener">hurufa.com</a>':jenis==='taman'?NAMA_GAME+' by Hurufa \u00b7 '+BRAND:BRAND;
 return '<div class="ml-foot'+(jenis==='taman'?' ml-foot2':'')+'"><span class="ml-pill">'+isi+'</span></div>';
}
function build(){
 WRAP.innerHTML='<div class="ml-scr" id="ml-depan"></div><div class="ml-scr" id="ml-taman"></div><div class="ml-scr ml-quiz" id="ml-kuis"></div><div class="ml-scr" id="ml-hasil"></div><div class="ml-scr" id="ml-rapor"></div>'+
 '<div class="ml-ov" id="ml-ov"><div class="ml-mod" id="ml-mod">-</div></div><div class="ml-sheet" id="ml-sheet">-</div><div class="ml-tip" id="ml-tip">-</div>';
}
function layar(id){
 S.layar=id;tutupSheet();
 Array.prototype.forEach.call(WRAP.querySelectorAll('.ml-scr'),function(e){e.classList.toggle('ml-on',e.id==='ml-'+id);});
 ROOT.scrollTop=0;if(!HALAMAN_PENUH&&!ROOT.classList.contains('ml-fs')){try{var r=ROOT.getBoundingClientRect();if(r.top<0)window.scrollBy(0,r.top);}catch(e){}}
}
var tipT;function tip(t){var e=$('tip');e.textContent=t;e.classList.add('ml-on');clearTimeout(tipT);tipT=setTimeout(function(){e.classList.remove('ml-on');},2000);}

/* ---------- halaman depan ---------- */
function tampilDepan(){
 var nm=DB.urut.filter(function(k){return DB.anak[k];}).map(function(k){var a=DB.anak[k];return '<button class="ml-nm'+(k===S.anak?' ml-sel':'')+'" style="background:'+WARNA_ANAK[a.w]+'" data-a="pilih" data-k="'+esc(k)+'"><i>\u2605</i>'+esc(a.nama)+'</button>';}).join('');
 $('depan').innerHTML=topBar()+
 '<div class="ml-judul"><h1>'+NAMA_GAME+'</h1><span class="ml-lencana">'+KELAS_AKTIF+' \u00b7 Kurikulum Merdeka</span><span class="ml-pita">Latihan matematika harian tanpa musik, rapornya langsung jadi.</span></div>'+
 '<div class="ml-ilus">'+PAPAN+'</div>'+
 '<div class="ml-pad">'+(nm?'<div class="ml-lbl">\u2b50 Pilih nama</div><div class="ml-names">'+nm+'</div>':'<div class="ml-lbl">\u270f\ufe0f Nama anak</div>')+
 '<div class="ml-inpw"><span>\u270f\ufe0f</span><input class="ml-inp" id="ml-nama" maxlength="20" placeholder="'+(nm?'Atau tulis nama baru':'Tulis nama di sini')+'" autocomplete="off"></div>'+
 '<div class="ml-go"><button class="ml-mulai" data-a="mulai" id="ml-mulai">Mulai</button></div>'+
 '</div>'+foot('depan');
 layar('depan');
}

/* ---------- halaman utama (taman) ---------- */
var TINGGI=[150,215,290];
function modeHTML(cur){return '<div class="ml-mode">'+TINGKAT.map(function(t,i){return '<button class="ml-md'+(i===cur?' ml-sel':'')+'" data-a="mode" data-i="'+i+'">'+t+'</button>';}).join('')+'</div>';}
function idxHari(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5);}
var NAMA_HARI=['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
function jedaTes(k){var J=JEDA_UJI[k||'tes'];if(!J)return 0;var j=J[DB.akses];return j===undefined?J.gratis:j;}
function hariUji(m,k){if(m.ujiHari&&m.ujiHari[k]!==undefined)return m.ujiHari[k];return k==='tes'?m.tesHari:undefined;}
function nilaiUji(m,k){if(m.ujiNilai&&m.ujiNilai[k]!==undefined)return m.ujiNilai[k];return k==='tes'?m.tesNilai:undefined;}
function tesBerikut(m,k){k=k||'tes';var j=jedaTes(k),h=m?hariUji(m,k):undefined;if(!j||h===undefined)return 0;var nx=h+j,now=idxHari();return nx>now?nx:0;}
function kapanTes(nx){var sel=nx-idxHari();return sel<=1?'besok':'hari '+NAMA_HARI[new Date(nx*864e5).getUTCDay()];}
function teksJeda(j){return !j?'bebas diulang':j===1?'1 kali/hari':j===7?'1 kali/pekan':'1 kali/'+j+' hari';}
function teksJedaTes(k){return teksJeda(jedaTes(k));}
function mulaiDi(m){for(var i=0;i<MULAI_URUT.length;i++)if(!m.pernah[MULAI_URUT[i]])return MULAI_URUT[i];return 'harian';}
function teksJumlah(L){
 if(L.k==='harian')return batas('harian')+' soal/hari';
 if(JEDA_UJI[L.k]){var nx=tesBerikut(mu(),L.k);return nx?'Bisa lagi '+kapanTes(nx):(L.k==='tes'?SOAL_TES:SOAL_UJIAN)+' soal, '+teksJedaTes(L.k);}
 if(DB.akses==='intensif')return SOAL_SESI_INTENSIF+' soal, berulang tanpa batasan';
 return batas(L.k)+' soal/hari';
}
function tampilTaman(){
 var m=mu();if(!m){tampilDepan();return;}hariIni(m);
 var sem=S.sem||1,md=m.mode||0,di=mulaiDi(m);
 function kartu(L){
  var done=JEDA_UJI[L.k]?!!tesBerikut(m,L.k):m.hari.selesai[L.k],pertama=(L.k===di&&!done);
  return '<button class="ml-card'+(L.wide?' ml-wide':'')+(done?' ml-done':'')+(pertama?' ml-wig':'')+'" data-a="latih" data-k="'+L.k+'">'+(pertama?'<span class="ml-sini">Mulai di sini</span>':'')+(done?'<span class="ml-cek">\u2713</span>':'')+'<span class="ml-ci" style="background:'+L.c+'">'+L.ic+'</span><span><b>'+L.n+'</b><small>'+L.s+'</small><em class="ml-cnt">'+teksJumlah(L)+'</em></span></button>';
 }
 var atas=LATIHAN.filter(function(L){return L.k==='harian';}).map(kartu).join('');
 var isi=LATIHAN.filter(function(L){return L.sem===sem;}).map(kartu).join('');
 var tes=LATIHAN.filter(function(L){return L.k==='tes';}).map(kartu).join('');
 var tabs='<div class="ml-tabs"><button class="ml-tab'+(sem===1?' ml-sel':'')+'" data-a="sem" data-s="1">Semester 1</button><button class="ml-tab'+(sem===2?' ml-sel':'')+'" data-a="sem" data-s="2">Semester 2</button></div>';
 var kunciI=DB.akses!=='intensif';
 $('taman').innerHTML=topBar('<span class="ml-chipnm">\u2605 '+esc(m.nama)+'</span>')+
 '<div class="ml-kebun" id="ml-kebun">'+kebunSVG(m,TINGGI[S.zoom])+'<div class="ml-zoom"><button class="ml-zb" data-a="kecil" aria-label="Perkecil">\u2212</button><button class="ml-zb" data-a="besar" aria-label="Perbesar">+</button></div><span class="ml-kcap">\ud83c\udf34 '+m.bunga.length+' pohon kelapa \u00b7 \ud83c\udf43 '+m.benar+' benar</span></div>'+
 '<div class="ml-pad"><div class="ml-lbl">\u2b50 Mode soal</div>'+modeHTML(md)+'<div class="ml-lbl">\ud83d\udcda Latihan '+KELAS_AKTIF+'</div><div class="ml-grid">'+atas+'</div><div style="height:12px">&nbsp;</div>'+tabs+'<div class="ml-grid">'+isi+'</div><div style="height:12px">&nbsp;</div><div class="ml-grid">'+tes+'</div></div>'+foot('taman')+
 '<div class="ml-dock"><div class="ml-drow">'+
  '<button class="ml-db ml-d1" data-a="materi"><b>\ud83d\udcd6</b><span><small>Pilih materi:</small><strong>'+KELAS_AKTIF+'</strong></span></button>'+
  '<button class="ml-db ml-d2" data-a="kintensif"><b>'+(kunciI?'\ud83d\udd12':'\ud83c\udf38')+'</b><span><strong>Kuis Intensif</strong><small>'+(kunciI?'Terkunci':SOAL_KUIS_INTENSIF+' soal')+'</small></span></button>'+
  '<button class="ml-db ml-d3" data-a="rapor"><b>\ud83d\udcca</b><span><strong>Rapor</strong><small>Kemampuan</small></span></button>'+
 '</div><div class="ml-drow2"><button class="ml-wsp" data-a="worksheet">\ud83d\udcc4 Akses worksheet gratis</button><button class="ml-tbn" data-a="tanbih">\ud83d\udcdc Tanbih</button></div></div>';
 layar('taman');
}

/* ---------- jendela ---------- */
function buka(html){$('mod').innerHTML=html;$('ov').classList.add('ml-on');}
function tutup(){$('ov').classList.remove('ml-on');if(P&&P.jeda&&S.layar==='kuis'){P.jeda=false;}}
var ORTU='<span class="ml-ortu">Untuk orang tua</span>';
function jendelaInfo(){
 buka('<h2>Info Hurufa</h2><div class="ml-info4">'+
 '<button class="ml-i4" data-a="worksheet"><b>\ud83d\udcc4</b><span>Worksheet Gratis</span></button>'+
 '<button class="ml-i4" data-a="intensif"><b>\ud83c\udf1f</b><span>Paket Intensif</span></button>'+
 '<button class="ml-i4" data-a="tanbih"><b>\ud83d\udcdc</b><span>Tanbih</span></button>'+
 '<a class="ml-i4" href="'+LINK_TELEGRAM+'" target="_blank" rel="noopener" data-a="tg"><b>\u2708\ufe0f</b><span>Bersama Hurufa</span></a></div>'+
 '<button class="ml-btn ml-soft" data-a="bagikan_game">'+IC_SHARE+'&nbsp;Bagikan '+NAMA_GAME+'</button><button class="ml-nanti" data-a="tutup">Tutup</button>');
}
function bagikanGame(){
 ev('bagikan_game',{});
 var teks=TEKS_BAGIKAN+'\n'+LINK_GAME,link='https://wa.me/?text='+encodeURIComponent(teks);
 function keWa(){try{var a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';ROOT.appendChild(a);a.click();ROOT.removeChild(a);}catch(e){}}
 try{if(navigator.share){navigator.share({title:NAMA_GAME,text:TEKS_BAGIKAN,url:LINK_GAME}).catch(function(e){if(!e||e.name!=='AbortError')keWa();});return;}}catch(e){}
 keWa();
}
function jendelaTeman(sumber,judulKhusus){
 ev('buka_teman_hurufa',{sumber:sumber});
 if(DB.akses!=='gratis'){
  var href=LINK_WORKSHEET||wa(WA_TEKS_WORKSHEET+' '+KELAS_AKTIF);
  buka('<h2>Worksheet Teman Hurufa</h2><p>Akses Teman Hurufa sudah aktif. Ambil worksheet matematika seru '+KELAS_AKTIF+' di sini.</p>'+ORTU+'<a class="ml-btn ml-g" href="'+esc(href)+'" target="_blank" rel="noopener" data-a="klik_ws">\ud83d\udcc4 Ambil worksheet</a><button class="ml-nanti" data-a="tutup">Nanti saja</button>');return;
 }
 buka('<div class="ml-popic">\ud83c\udf31</div>'+(judulKhusus?'<p style="color:var(--gd);font-weight:900">'+judulKhusus+'</p>':'')+'<h2>Gabung Teman Hurufa, gratis!</h2><p>Dapatkan worksheet matematika seru dan aplikasi edukasi Hurufa, mulai dari matematika, adab, dan lainnya.</p>'+ORTU+'<p style="margin-top:0">Pilih salah satu di bawah.</p>'+
 '<a class="ml-btn ml-wa" href="'+esc(wa(WA_TEKS_TEMAN+' '+KELAS_AKTIF))+'" target="_blank" rel="noopener" data-a="klik_wa_teman">Gabung lewat WhatsApp</a>'+
 '<a class="ml-btn ml-tg" href="'+LINK_TELEGRAM+'" target="_blank" rel="noopener" data-a="tg">Gabung Channel Telegram</a>'+
 kodeHTML('Sudah dapat kode? Masukkan di sini:')+'<button class="ml-nanti" data-a="tutup">Nanti saja</button>');
}
var GEMBOK='<span class="ml-gem">\ud83d\udd12</span>';
function tabelIntensif(){
 var R=[['Materi',KELAS_AKTIF,KELAS_AKTIF+'<em>+ kelas lain menyusul</em>'],
  ['Latihan',BATAS.gratis.latihan+' soal/hari',SOAL_SESI_INTENSIF+' soal, berulang tanpa batas'],
  ['Kuis Harian',BATAS.gratis.harian+' soal',BATAS.intensif.harian+' soal'],
  ['Kuis Intensif',null,SOAL_KUIS_INTENSIF+' soal dari soal yang sering keliru'],
  ['Persiapan Ujian Semester',SOAL_UJIAN+' soal, '+teksJeda(JEDA_UJI.uj1.gratis),SOAL_UJIAN+' soal, bebas diulang'],
  ['Tes Kelas',SOAL_TES+' soal, '+teksJeda(JEDA_UJI.tes.gratis),SOAL_TES+' soal, bebas diulang'],
  ['Nama anak',String(BATAS_NAMA.gratis),String(BATAS_NAMA.intensif)]];
 return '<table class="ml-tbl"><thead><tr><th>&nbsp;</th><th>Gratis</th><th class="ml-ti"><small>Paket</small>Intensif</th></tr></thead><tbody>'+
  R.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+(r[1]===null?GEMBOK:r[1])+'</td><td class="ml-ti">'+r[2]+'</td></tr>';}).join('')+
  '</tbody></table><p class="ml-note">Teman Hurufa (gratis, gabung channel): '+BATAS.teman.latihan+' soal/hari, Persiapan Ujian dan Tes Kelas setiap hari, dan worksheet matematika seru.</p>';
}
function jendelaIntensif(sumber,pesan){
 ev('buka_intensif',{sumber:sumber});
 if(DB.akses==='intensif'){buka('<h2>Paket Intensif aktif</h2><p>Semua latihan '+SOAL_SESI_INTENSIF+' soal berulang tanpa batas, dan Kuis Intensif sudah terbuka. Barakallahu fiikum.</p>'+tabelIntensif()+'<button class="ml-btn" data-a="tutup">Tutup</button>');return;}
 buka((pesan?'<h2>Soal harian selesai</h2><p>'+pesan+'</p>':'<h2>Paket Intensif</h2><p>Lebih banyak latihan, tetap santai.</p>')+tabelIntensif()+ORTU+
 '<a class="ml-btn ml-pk" href="'+esc(wa(WA_TEKS_INTENSIF))+'" target="_blank" rel="noopener" data-a="klik_wa_intensif">Info Paket Intensif (WhatsApp)</a>'+kodeHTML('Sudah punya kode Intensif?')+'<p class="ml-note">Paket Intensif berlaku untuk semua anak di perangkat ini.</p><button class="ml-nanti" data-a="tutup">Nanti saja</button>');
}
function kodeHTML(t){return '<p style="margin-top:14px;font-size:13px">'+t+'</p><div class="ml-kode"><input id="ml-kode" maxlength="30" placeholder="Kode" autocomplete="off"><button data-a="kode">Aktifkan</button></div><div class="ml-msg" id="ml-msg">&nbsp;</div>';}
function h32(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
function cekKode(){
 var i=$('kode'),m=$('msg');if(!i)return;var v=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
 var norm=function(a){return a.map(function(x){return x.toUpperCase().replace(/[^A-Z0-9]/g,'');});};
 if(!v){m.textContent='Tulis kodenya dulu ya.';m.style.color='#b06418';return;}
 var intensif=norm(KODE_INTENSIF).indexOf(v)>=0||(v.length===10&&v.slice(0,2)==='ML'&&KODE_ML.indexOf(h32(v.slice(2)+KODE_SALT).toString(16))>=0);
 if(intensif){DB.akses='intensif';simpan();ev('kode_aktif',{jenis:'intensif'});m.style.color='#116e48';m.textContent='Paket Intensif aktif. Semua latihan '+SOAL_SESI_INTENSIF+' soal, berulang tanpa batas.';konfeti(0,0,30,true);SFX.kicau();setTimeout(segarkan,1400);return;}
 if(norm(KODE_TEMAN).indexOf(v)>=0){if(DB.akses!=='intensif')DB.akses='teman';simpan();ev('kode_aktif',{jenis:'teman'});m.style.color='#116e48';m.textContent='Teman Hurufa aktif: '+BATAS.teman.latihan+' soal per latihan per hari dan worksheet gratis.';konfeti(0,0,25,true);SFX.kicau();setTimeout(function(){jendelaTeman('kode');},1500);segarkanLatar();return;}
 m.style.color='#b8336a';m.textContent='Kode belum cocok. Cek lagi hurufnya ya.';
}
function segarkanLatar(){if(S.layar==='taman')tampilTaman();}
function segarkan(){tutup();segarkanLatar();}
function jendelaTanbih(){
 buka('<h2>\ud83d\udcdc Tanbih</h2><ul>'+TANBIH.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>'+
 '<div class="ml-atrw"><button class="ml-atr" data-a="atr">Atribusi</button><ul>'+ATRIBUSI.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul></div>'+
 '<button class="ml-btn" data-a="tutup">Mengerti</button>');
}
var atrN=0,atrT=0;
function ketukAtribusi(){var now=Date.now();atrN=(now-atrT<1500)?atrN+1:1;atrT=now;if(atrN>=3){atrN=0;buka('<h2>Reset semua data?</h2><p>Semua nama anak, progres, rapor, dan Paket Intensif di perangkat ini akan dihapus, seperti aplikasi baru dipakai.</p><button class="ml-btn ml-w" data-a="tutup">Batal</button><button class="ml-btn ml-pk" data-a="resetya">Ya, reset</button>');}}
function resetSemua(){try{localStorage.removeItem(KUNCI_SIMPAN);}catch(e){}DB=muat();S.anak='';S.sem=1;S.zoom=0;S.sudahTawar=false;tutup();tampilDepan();tip('Data direset');}
function batasNama(){return BATAS_NAMA[DB.akses]||BATAS_NAMA.gratis;}
function jmlNama(){return DB.urut.filter(function(k){return DB.anak[k];}).length+(DB.hapusTgl===hari()?(DB.hapusN||0):0);}
function jendelaTes(nx,k){
 var nm=lat(k||'tes').n;
 buka('<h2>Sudah dikerjakan</h2><p>'+nm+' bisa dikerjakan lagi '+kapanTes(nx)+', insya Allah. Sementara itu, latihan per bab dulu ya.</p>'+
 (DB.akses==='intensif'?'':ORTU+'<p class="ml-note">Dengan Paket Intensif, '+nm+' bebas diulang kapan saja.</p><a class="ml-btn ml-pk" href="'+esc(wa(WA_TEKS_INTENSIF))+'" target="_blank" rel="noopener" data-a="klik_wa_intensif">Info Paket Intensif (WhatsApp)</a>')+
 '<button class="ml-btn ml-soft" data-a="tutup">Latihan per bab</button>');
}
function jendelaPenuh(){
 var pr=DB.akses==='intensif';
 buka('<h2>Nama anak sudah penuh</h2><p>Perangkat ini bisa dipakai untuk '+batasNama()+' nama anak'+(pr?' dengan Paket Intensif':' pada versi gratis')+'. Pilih nama yang sudah ada, atau hapus satu nama di Pengaturan.</p>'+
 (DB.hapusTgl===hari()?'<p class="ml-note">Nama yang dihapus hari ini baru bisa diganti nama baru besok.</p>':'')+
 (pr?'':'<p class="ml-note">Paket Intensif bisa dipakai sampai '+BATAS_NAMA.intensif+' nama anak.</p>'+ORTU+'<a class="ml-btn ml-pk" href="'+esc(wa(WA_TEKS_INTENSIF))+'" target="_blank" rel="noopener" data-a="klik_wa_intensif">Info Paket Intensif</a>')+
 '<button class="ml-nanti" data-a="tutup">Tutup</button>');
}
function jendelaHapus(){
 var ks=DB.urut.filter(function(k){return DB.anak[k];});
 buka('<h2>Hapus nama anak</h2>'+(ks.length?'<p class="ml-note">Progres dan rapor nama itu ikut terhapus. Nama baru pengganti bisa dibuat besok.</p>'+ks.map(function(k){return '<button class="ml-btn ml-w" data-a="hapus1" data-k="'+esc(k)+'">Hapus '+esc(DB.anak[k].nama)+'</button>';}).join(''):'<p>Belum ada nama anak.</p>')+'<button class="ml-nanti" data-a="tutup">Tutup</button>');
}
function konfirmHapus(k){if(!DB.anak[k])return;buka('<h2>Hapus '+esc(DB.anak[k].nama)+'?</h2><p>Progres, pohon kelapa, dan rapor '+esc(DB.anak[k].nama)+' akan hilang.</p><button class="ml-btn ml-w" data-a="hapusnama">Batal</button><button class="ml-btn ml-pk" data-a="hapusya" data-k="'+esc(k)+'">Ya, hapus</button>');}
function hapusAnak(k){
 if(!DB.anak[k])return;var n=DB.anak[k].nama;delete DB.anak[k];DB.urut=DB.urut.filter(function(x){return x!==k;});
 if(DB.hapusTgl!==hari()){DB.hapusTgl=hari();DB.hapusN=0;}DB.hapusN++;
 if(S.anak===k){S.anak='';DB.last='';}simpan();tutup();tampilDepan();tip('Nama '+n+' dihapus');
}
function jendelaGear(){
 buka('<h2>Pengaturan</h2><div class="ml-row"><span>\ud83d\udd0a Suara</span><button class="ml-btn ml-w" style="width:110px;margin:0" data-a="suara">'+(DB.suara?'Nyala':'Mati')+'</button></div>'+
 '<div class="ml-row"><span>\u26f6 Layar penuh</span><button class="ml-btn ml-w" style="width:110px;margin:0" data-a="fs">'+(layarPenuhAktif()||ROOT.classList.contains('ml-fs')?'Keluar':'Masuk')+'</button></div>'+
 '<div class="ml-row"><span>\ud83d\udcdc Tanbih</span><button class="ml-btn ml-w" style="width:110px;margin:0" data-a="tanbih">Buka</button></div>'+
 '<div class="ml-row"><span>\u2715 Nama anak</span><button class="ml-btn ml-w" style="width:110px;margin:0" data-a="hapusnama">Hapus</button></div>'+
 '<div class="ml-row"><span>\ud83c\udf9f\ufe0f Akses</span><b style="color:var(--bd)">'+({gratis:'Gratis',teman:'Teman Hurufa',intensif:'Intensif'})[DB.akses]+'</b></div>'+
 kodeHTML('Kode Teman Hurufa atau Intensif:')+'<button class="ml-nanti" data-a="tutup">Tutup</button>');
}
function jendelaMateri(){
 buka('<h2>\ud83d\udcd6 Pilih materi</h2>'+KELAS.map(function(k){var a=k===KELAS_AKTIF;return '<div class="ml-kls'+(a?' ml-akt':'')+'"><span>'+k+'</span><small>'+(a?'\u2713 Aktif':'Segera hadir')+'</small></div>';}).join('')+'<button class="ml-btn" data-a="tutup">Tutup</button>');
}

/* ---------- membuat soal ---------- */
function buatSoal(k,n){
 var m=mu(),L=lat(k),arr=[],seen={},guard=0;
 if(k==='kintensif'){
  var bank=shuffle(m.bank.slice());
  bank.forEach(function(q){if(arr.length<n){var o=q.o.slice(),jw=o[q.a];shuffle(o);arr.push({m:q.m,q:q.q,o:o,a:o.indexOf(jw),e:q.e,f:q.f});}});
  var lemah=SEMUA.slice().sort(function(x,y){return skor(m,KAT[x])-skor(m,KAT[y]);}).slice(0,3);
  L={pool:lemah};
 }
 while(arr.length<n&&guard<500){
  guard++;
  var g=L.pool[(arr.length+R(0,L.pool.length-1))%L.pool.length],lv=m.mode||0;
  var q=G[g](lv);if(!q||q.a<0||q.o.length<2)continue;
  if(!q.f)q.f=gambarOtomatis(q,lv);
  var key=q.q+'|'+q.o.join(',');if(seen[key]&&guard<400)continue;seen[key]=1;arr.push(q);
 }
 return arr;
}
function skor(m,c){var s=m.skill[c];return s&&s[1]?s[0]/s[1]:0.5;}


/* ---------- gambar tambahan otomatis untuk soal tanpa gambar ---------- */
var OB_HITUNG=['kurma','apel','jeruk','bintang','balon'];
function svgLompat(dari,ke,label,sembunyi){
 var lo=Math.max(0,Math.min(dari,ke)-1),hi=Math.min(20,Math.max(dari,ke)+1),n=hi-lo,W=320,sp=Math.min(44,(W-30)/n),x0=(W-sp*n)/2,y=78,o='';
 function X(v){return f1(x0+(v-lo)*sp);}
 o+='<rect x="2" y="'+(y-8)+'" width="'+(W-4)+'" height="16" rx="8" fill="#e8f5ff"/><line x1="'+X(lo)+'" y1="'+y+'" x2="'+X(hi)+'" y2="'+y+'" stroke="#0b5fa5" stroke-width="3" stroke-linecap="round"/>';
 for(var v=lo;v<=hi;v++){var hid=sembunyi&&v===ke;o+='<line x1="'+X(v)+'" y1="'+(y-7)+'" x2="'+X(v)+'" y2="'+(y+7)+'" stroke="#0b5fa5" stroke-width="2.5"/>';
  o+=hid?'<rect x="'+f1(X(v)-11)+'" y="'+(y+12)+'" width="22" height="22" rx="6" fill="#e8f5ff" stroke="#1584d6" stroke-width="2" stroke-dasharray="4 3"/><text x="'+X(v)+'" y="'+(y+29)+'" '+FT+' font-size="15" text-anchor="middle" fill="#1584d6">?</text>':'<text x="'+X(v)+'" y="'+(y+28)+'" '+FT+' font-size="'+(n>14?12:15)+'" text-anchor="middle" fill="'+(v===dari?'#e64f8a':'#15334d')+'">'+v+'</text>';}
 var xa=+X(dari),xb=+X(ke),mid=(xa+xb)/2,hgt=Math.min(62,18+Math.abs(xb-xa)*0.35);
 o+='<path d="M'+xa+' '+(y-9)+' Q'+mid+' '+f1(y-9-hgt*1.6)+' '+xb+' '+(y-9)+'" fill="none" stroke="#f08c2b" stroke-width="3.5" stroke-dasharray="7 5" stroke-linecap="round"/>';
 o+='<polygon points="'+xb+','+(y-8)+' '+f1(xb+(xb>xa?-9:9))+','+(y-17)+' '+f1(xb+(xb>xa?2:-2))+','+(y-20)+'" fill="#f08c2b"/>';
 o+='<circle cx="'+xa+'" cy="'+y+'" r="8" fill="#e64f8a" stroke="#fff" stroke-width="2"/>';
 o+='<rect x="'+f1(mid-24)+'" y="'+f1(y-9-hgt*0.8-26)+'" width="48" height="24" rx="12" fill="#fff" stroke="#f08c2b" stroke-width="2"/><text x="'+f1(mid)+'" y="'+f1(y-9-hgt*0.8-9)+'" '+FT+' font-size="15" text-anchor="middle" fill="#c86a12">'+label+'</text>';
 return '<svg viewBox="0 0 '+W+' 118" width="'+W+'" height="118">'+o+'</svg>';
}
function svgDeret(items){
 var w=62,W=items.length*w+16,o='<rect x="0" y="40" width="'+W+'" height="40" rx="20" fill="#bfe8fb"/><path d="M10 60 q10 -5 20 0 q10 5 20 0" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>';
 items.forEach(function(t,i){var x=8+i*w+w/2,q=t==='?';o+='<ellipse cx="'+x+'" cy="58" rx="27" ry="21" fill="'+(q?'#fff4e2':'#d9cbb5')+'" stroke="'+(q?'#f08c2b':'#a89272')+'" stroke-width="3"'+(q?' stroke-dasharray="6 4"':'')+'/><text x="'+x+'" y="67" '+FT+' font-size="24" text-anchor="middle" fill="'+(q?'#c86a12':'#15334d')+'">'+t+'</text>';});
 return '<svg viewBox="0 0 '+W+' 100" width="'+W+'" height="100">'+o+'</svg>';
}
function svgHias(ob,n){var o='';for(var i=0;i<n;i++)o+=obj(ob,22+i*40,24,32);return '<svg viewBox="0 0 '+(n*40+4)+' 50" width="'+(n*40+4)+'" height="50">'+o+'</svg>';}
function gambarOtomatis(q,lv){
 var t=plain(q.q),m,ob=pick(OB_HITUNG),jw=plain(q.o[q.a]);
 if((m=t.match(/^(\d+) \+ (\d+) = \.\.\.$/))){var a=+m[1],b=+m[2];if(lv<2&&a<=10&&b<=10)return svgDua(a,ob,b,ob,'+');return svgLompat(a,a+b,'+'+b,true);}
 if((m=t.match(/^(\d+) \u2212 (\d+) = \.\.\.$/))){var a2=+m[1],b2=+m[2];if(lv<2&&a2<=10)return svgGrid(a2,ob,{coret:b2});if(lv<2)return svgGrid(a2,ob,{puluhan:true,coret:b2});return svgLompat(a2,a2-b2,'\u2212'+b2,true);}
 if((m=t.match(/^(\d+) \+ \? = (\d+)$/)))return svgLompat(+m[1],+m[2],'+ ?',false);
 if((m=t.match(/^(\d+) \u2212 \? = (\d+)$/)))return svgLompat(+m[1],+m[2],'\u2212 ?',false);
 if(/Bilangan yang hilang/.test(t)){var d=q.q.split('ml-big">')[1];if(d){var it=plain('<span class="ml-big">'+d).split(',').map(function(x){return x.trim();});if(it.length>=3&&it.length<=5)return svgDeret(it);}}
 if(/^Lambang bilangan/.test(t)&&lv<2&&/^\d+$/.test(jw)){var n=+jw;return svgGrid(n,ob,n>10?{puluhan:true}:{});}
 if((m=t.match(/lebih (besar|kecil)\? (\d+) atau (\d+)$/))&&lv<2&&+m[2]<=10&&+m[3]<=10){var o2=shuffle(OB_HITUNG.slice());return svgDua(+m[2],o2[0],+m[3],o2[1],'');}
 if((m=t.match(/^Nilai tempat (\d+)/)))return svgGrid(+m[1],'bintang',{puluhan:true});
 if((m=t.match(/^(\d+) puluhan dan (\d+) satuan/))&&lv<2)return svgGrid(+m[1]*10+(+m[2]),'bintang',{puluhan:true});
 if(/Surat|ayat/.test(t))return svgHias('mushaf',3);
 if(/[Ss]halat|rakaat/.test(t))return svgBenda('Sajadah').replace('width="200" height="160"','width="120" height="96"');
 if(/kurma/.test(t))return svgHias('kurma',4);
 if(/balon/.test(t))return svgHias('balon',4);
 return '';
}
/* ---------- jalannya latihan ---------- */
var P=null,timer=null,guideOn=false;
function mulaiLatihan(k,ulang){
 var m=mu();if(!m)return;hariIni(m);
 if(k==='kintensif'&&DB.akses!=='intensif'){jendelaIntensif('kuis_intensif');return;}
 var n;
 if(JEDA_UJI[k]){var nx=tesBerikut(m,k);if(nx&&!ulang){ev('batas_harian',{latihan:k});jendelaTes(nx,k);return;}n=k==='tes'?SOAL_TES:SOAL_UJIAN;}else if(k==='kintensif')n=SOAL_KUIS_INTENSIF;
 else if(k==='harian'){if(m.hari.selesai.harian){tip('Kuis Harian sudah selesai. Kembali besok ya');return;}n=batas('harian');}
 else{var s=sisa(m,k);if(s<=0){ev('batas_harian',{latihan:k});jendelaIntensif('batas_harian','Soal harian selesai hari ini. Kembali besok, atau akses Intensif untuk soal tanpa batasan.');return;}n=Math.min(DB.akses==='intensif'?SOAL_SESI_INTENSIF:SOAL_SESI,s);}
 siapAudio();
 P={k:k,soal:buatSoal(k,n),i:0,benar:0,ulang:0,poin:0,beruntun:0,t:0,jeda:false,coba:0,petunjuk:false,kunci:false,salahList:[],perC:{},hasilDaun:[]};
 P.n=P.soal.length;
 bangunKuis();layar('kuis');tampilSoal();
 if(!ulang){konfeti(0,0,14,true);SFX.angin();ev('mulai_sesi',{latihan:k});}else{toast('Mode '+TINGKAT[m.mode||0]+', mulai lagi dari soal 1',true);}
 clearInterval(timer);timer=setInterval(function(){if(P&&!P.jeda&&!P.selesai&&S.layar==='kuis'&&!$('ov').classList.contains('ml-on')){P.t++;var e=$('waktu');if(e)e.textContent=mmss(P.t);}},1000);
}
function mmss(t){var m=Math.floor(t/60),s=t%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s;}
function bangunKuis(){
 var L=lat(P.k),lf='';for(var i=0;i<P.n;i++)lf+='<span class="ml-lf" id="ml-lf'+i+'">&nbsp;</span>';
 $('kuis').innerHTML='<div class="ml-hud"><button class="ml-ico" data-a="jeda" aria-label="Jeda">\u275a\u275a</button><button class="ml-ico" data-a="suara" id="ml-snd" aria-label="Suara">'+(DB.suara?'\ud83d\udd0a':'\ud83d\udd07')+'</button><div class="ml-hc">'+L.n+'<small>'+esc(mu().nama)+'</small></div><button class="ml-ico" data-a="fs" aria-label="Layar penuh">\u26f6</button><button class="ml-ico" data-a="jeda" aria-label="Keluar">\u2715</button></div>'+
 '<div class="ml-stats"><div class="ml-st ml-poin"><small>POIN</small><b id="ml-poin">0</b></div><div class="ml-st"><small>BERUNTUN</small><b id="ml-run">0</b></div><div class="ml-st"><small>WAKTU</small><b id="ml-waktu">00:00</b></div></div>'+(P.k==='kintensif'?'':'<div class="ml-qmode">'+modeHTML(mu().mode||0)+'</div>')+
 '<div class="ml-soal" id="ml-soal">&nbsp;</div><div class="ml-opts" id="ml-opts">&nbsp;</div><div class="ml-nomor" id="ml-nomor">-</div><div class="ml-leaves">'+lf+'</div>'+
 '<div class="ml-qbot"><button class="ml-bb" data-a="petunjuk">\ud83d\udca1 Petunjuk</button><button class="ml-bb" data-a="baca">\ud83d\udd08 Bacakan soal</button></div>';
}
function tampilSoal(){
 var q=P.soal[P.i],c=KAT[q.m],L=lat(P.k);
 P.coba=0;P.petunjuk=false;P.kunci=false;
 $('nomor').textContent='Soal '+(P.i+1)+' dari '+P.n;
 for(var i=0;i<P.n;i++){var l=$('lf'+i);if(l)l.classList.toggle('ml-now',i===P.i);}
 var warna={b10:'#1584d6',j10:'#1b9c68',k10:'#d63a6e',bentuk:'#0e9bb0',b20:'#7c5cf6',jk20:'#2f6fe0',pjg:'#d97706',diag:'#16a34a'}[c]||'#1584d6';
 $('soal').innerHTML='<span class="ml-chip" style="background:'+warna+'">'+KEMAMPUAN[c]+'</span>'+(q.f?'<div class="ml-fig">'+q.f+'</div>':'')+'<div class="ml-q">'+q.q+'</div><div class="ml-exp" id="ml-exp">&nbsp;</div><div class="ml-toast" id="ml-toast">&nbsp;</div>';
 var panjang=q.o.some(function(o){return plain(o).length>11;}),ob=$('opts');
 ob.className='ml-opts'+(panjang?' ml-c1':q.o.length===3?' ml-c3':'');
 ob.innerHTML=q.o.map(function(o,i){return '<button class="ml-op" data-a="jawab" data-i="'+i+'">'+o+'</button>';}).join('');
 if(!DB.guide&&P.i===0){guideOn=true;var b=ob.children[q.a];b.classList.add('ml-guide');var h=document.createElement('span');h.className='ml-hand';h.innerHTML=HAND;b.appendChild(h);}
}
function hapusGuide(){if(!guideOn)return;guideOn=false;DB.guide=1;simpan();Array.prototype.forEach.call(WRAP.querySelectorAll('.ml-hand'),function(h){h.parentNode.removeChild(h);});Array.prototype.forEach.call(WRAP.querySelectorAll('.ml-guide'),function(h){h.classList.remove('ml-guide');});}
function catat(q,ok){var c=KAT[q.m];if(!P.perC[c])P.perC[c]=[0,0];P.perC[c][1]++;if(ok)P.perC[c][0]++;}
function toast(t,gold){var e=$('toast');if(!e)return;e.textContent=t;e.className='ml-toast ml-on'+(gold?' ml-gold':'');setTimeout(function(){if(e)e.classList.remove('ml-on');},1200);}
function pakai(){var m=mu();if(JEDA_UJI[P.k]||P.k==='kintensif')return;var h=hariIni(m);h.pakai[P.k]=(h.pakai[P.k]||0)+1;P.dipakai=(P.dipakai||0)+1;}
function jawab(i,btn){
 if(P.kunci||P.jeda)return;var q=P.soal[P.i];
 if(btn.classList.contains('ml-no'))return;
 var ex=$('exp');
 if(i===q.a){
  P.kunci=true;btn.classList.remove('ml-glow');btn.classList.add('ml-ok');SFX.pop();
  var r=btn.getBoundingClientRect();konfeti(r.left+r.width/2,r.top+r.height/2,3,false);
  var lf=$('lf'+P.i);
  if(P.coba===0){
   P.benar++;P.beruntun++;P.poin+=POIN_BENAR;catat(q,true);lf.className='ml-lf ml-ok';
   if(P.beruntun%BONUS_TIAP===0){P.poin+=POIN_BONUS;toast(P.beruntun+' benar berturut-turut! Bonus +'+POIN_BONUS,true);setTimeout(SFX.kicau,150);}
   else{toast(pick(PUJIAN));SFX.daun();}
  }else{P.ulang++;P.poin+=POIN_BENAR_ULANG;lf.className='ml-lf ml-or';toast('Nah, sekarang benar!');SFX.tetes();}
  ex.className='ml-exp ml-ok ml-on';ex.innerHTML='<b>Benar!</b> '+q.e;
  $('poin').textContent=P.poin;$('run').textContent=P.beruntun;
  pakai();simpan();
  setTimeout(lanjutSoal,P.coba===0?1700:2100);
 }else{
  btn.classList.add('ml-no');SFX.salah();
  if(P.coba===0){P.beruntun=0;catat(q,false);P.salahList.push(q);$('run').textContent=0;}
  P.coba++;
  ex.className='ml-exp ml-lagi ml-on';
  if(P.coba>=2){$('opts').children[q.a].classList.add('ml-glow');ex.innerHTML='<b>Tidak apa-apa.</b> Jawaban yang bersinar hijau adalah yang benar. Ketuk ya.';}
  else ex.innerHTML='<b>Belum tepat, coba lagi ya.</b> Poinmu tidak berkurang.';
 }
}
function petunjuk(){
 if(P.kunci||P.petunjuk)return;var q=P.soal[P.i];P.petunjuk=true;SFX.tik();
 var bs=$('opts').children,idx=[];
 for(var i=0;i<bs.length;i++)if(i!==q.a&&!bs[i].classList.contains('ml-no'))idx.push(i);
 var n=Math.max(0,Math.min(2,idx.length-1));
 shuffle(idx).slice(0,n).forEach(function(i){bs[i].classList.add('ml-hide');});
 toast(n?(n===2?'Dua':'Satu')+' pilihan disembunyikan':'Pilih dengan teliti ya');
}
function lanjutSoal(){if(!P||P.selesai||S.layar!=='kuis')return;P.i++;if(P.i>=P.n)selesai();else tampilSoal();}
function selesai(){
 P.selesai=true;clearInterval(timer);
 var m=mu(),nilai=Math.round(P.benar/P.n*100),bint=nilai>=90?3:nilai>=70?2:1,h=hariIni(m);
 Object.keys(P.perC).forEach(function(c){if(!m.skill[c])m.skill[c]=[0,0];m.skill[c][0]+=P.perC[c][0];m.skill[c][1]+=P.perC[c][1];
});
 P.salahList.forEach(function(q){var t=plain(q.q),key=t.slice(0,90);var k2=m.keliru[key]||{t:t,j:plain(q.o[q.a]),n:0};k2.n++;m.keliru[key]=k2;m.bank.unshift({m:q.m,q:q.q,o:q.o,a:q.a,e:q.e,f:q.f});});
 m.bank=m.bank.slice(0,30);
 var ks=Object.keys(m.keliru);if(ks.length>40){ks.sort(function(a,b){return m.keliru[a].n-m.keliru[b].n;}).slice(0,ks.length-40).forEach(function(k){delete m.keliru[k];});}
 var jenis=bint;m.bunga.push(bint);m.benar+=P.benar;
 var lama=m.best[P.k],rekor=(lama===undefined||nilai>lama);if(rekor)m.best[P.k]=nilai;
 if(P.k==='harian'||sisa(m,P.k)<=0||P.k==='tes')h.selesai[P.k]=1;
 if(P.k!=='tes'&&P.k!=='kintensif'&&P.k!=='harian'&&sisa(m,P.k)<=0)h.selesai[P.k]=1;
 if(JEDA_UJI[P.k]){P.tesLama=nilaiUji(m,P.k);m.ujiNilai=m.ujiNilai||{};m.ujiHari=m.ujiHari||{};m.ujiNilai[P.k]=nilai;m.ujiHari[P.k]=idxHari();}
 m.pernah[P.k]=1;m.sesi++;
 P.nilai=nilai;P.bint=bint;P.rekor=rekor;P.best=m.best[P.k];P.jenis=jenis;
 simpan();ev('selesai_sesi',{latihan:P.k,skor:nilai});
 tampilHasil();
 setTimeout(function(){konfeti(0,0,nilai>=70?40:20,true);SFX.kicau();},200);
 if(nilai>=70)setTimeout(function(){bicara(nilai>=90?'Masya Allah, hebat sekali!':'Alhamdulillah, bagus!');},600);
 aturTawaran(m);
}
function bintang(b){var s='';for(var i=0;i<3;i++)s+=i<b?'\u2605':'<i>\u2605</i>';return s;}
function tglStr(t){var d=new Date(t),B=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];return d.getDate()+' '+B[d.getMonth()]+' '+d.getFullYear();}
function tampilHasil(){
 var m=mu(),L=lat(P.k),nilai=P.nilai;
 var pesan=nilai>=90?'Masya Allah, hasil yang luar biasa!':nilai>=70?'Alhamdulillah, bagus sekali!':nilai>=50?'Sudah baik, ayo ulangi supaya makin lancar.':'Tidak apa-apa, belajar itu bertahap. Coba lagi ya!';
 var ul=P.salahList.slice(0,5).map(function(q){return '<div class="ml-wr">'+esc(plain(q.q))+' \u2192 <b>'+esc(plain(q.o[q.a]))+'</b></div>';}).join('');
 var bisaLagi=(JEDA_UJI[P.k]&&!tesBerikut(m,P.k))||P.k==='kintensif'||(P.k!=='harian'&&!JEDA_UJI[P.k]&&sisa(m,P.k)>0);
 var tesInfo='';
 if(JEDA_UJI[P.k]){tesInfo='<div class="ml-sec"><h3>\ud83c\udfc5 Hasil per kemampuan</h3>'+Object.keys(P.perC).map(function(c){var p=Math.round(P.perC[c][0]/P.perC[c][1]*100);return skBar(KEMAMPUAN[c],p);}).join('')+'</div>';}
 $('hasil').innerHTML=topBar('<span class="ml-chipnm">\u2605 '+esc(m.nama)+'</span>')+'<div class="ml-pad">'+
 '<div class="ml-res"><h2>'+L.n+' selesai</h2><div class="ml-who">'+esc(m.nama)+'</div><div class="ml-meta">'+KELAS_AKTIF+' \u00b7 '+tglStr(Date.now())+'</div>'+
 '<div class="ml-stars">'+bintang(P.bint)+'</div><div class="ml-score">'+nilai+'</div><div class="ml-sl">SKOR</div>'+
 '<div class="ml-tanam"><svg viewBox="0 0 44 48" width="40" height="44">'+kelapaSVG(20,46,26,P.bint,0)+'</svg><span>Satu pohon kelapa ditanam di pulaumu</span></div>'+
 '<div class="ml-row3"><div><b style="color:#116e48">'+P.benar+'</b><small>LANGSUNG BENAR</small></div><div><b style="color:#c86a12">'+P.ulang+'</b><small>BENAR SETELAH COBA</small></div><div><b>'+mmss(P.t)+'</b><small>WAKTU</small></div></div>'+
 (JEDA_UJI[P.k]&&P.tesLama!==undefined?'<div class="ml-banding">'+(P.nilai>P.tesLama?'\ud83d\udcc8 Naik dari '+P.tesLama+' menjadi '+P.nilai+'. Masya Allah!':P.nilai===P.tesLama?'Sama seperti sebelumnya ('+P.tesLama+'). Terus berlatih ya.':'Sebelumnya '+P.tesLama+'. Tidak apa-apa, ayo latihan per bab lagi.')+'</div>':'')+'<div class="ml-rek">'+(P.rekor?'\ud83c\udfc6 Rekor baru! ':'Rekor terbaik: '+P.best+' \u00b7 ')+'Poin '+P.poin+'</div><p class="ml-empty" style="text-align:center;margin-top:8px">'+pesan+'</p>'+
 '<div class="ml-grid2"><button class="ml-btn ml-soft" data-a="taman">\ud83c\udf34 Kembali ke taman</button><button class="ml-btn ml-soft" data-a="rapor">\ud83d\udcca Rapor</button></div>'+
 '<button class="ml-btn ml-soft" data-a="taman">Latihan lain</button>'+
 (bisaLagi?'<button class="ml-btn" data-a="latih" data-k="'+P.k+'">\ud83d\udd04 Ulangi latihan</button>':'')+
 '<button class="ml-nanti ml-share" data-a="bagikan_game">'+IC_SHARE+'&nbsp;Bagikan ke orang tua lain</button>'+
 '<p class="ml-brand">'+BRAND+'</p></div>'+
 tesInfo+(ul?'<div class="ml-sec"><h3>\ud83d\udcdd Perlu diulang</h3>'+ul+'</div>':'<div class="ml-sec"><h3>\u2728 Catatan</h3><p class="ml-empty">Sempurna! Semua soal benar sejak percobaan pertama.</p></div>')+
 '</div><div class="ml-foot"><span class="ml-pill">'+NAMA_GAME+' by Hurufa</span></div>';
 layar('hasil');
}

/* ---------- corong: paling banyak 1 tawaran otomatis per kunjungan ---------- */
/* Setelah skor: ajakan gabung channel (POPUP_INTENSIF=false), atau lembar Intensif lama (POPUP_INTENSIF=true). */
var tawarT=null,tawarFn=null;
function bolehAjak(){var a=DB.ajak||{};return DB.akses==='gratis'&&!a.gabung&&a.hari!==hari()&&!(a.tunda&&Date.now()<a.tunda);}
function aturTawaran(m){
 clearTimeout(tawarT);tawarFn=null;
 if(S.sudahTawar)return;
 var id=P;
 if(!POPUP_INTENSIF){
  if(!bolehAjak())return;
  tawarT=setTimeout(function(){
   if(S.layar!=='hasil'||P!==id||$('ov').classList.contains('ml-on'))return;
   S.sudahTawar=true;var a=DB.ajak=DB.ajak||{};a.hari=hari();simpan();ev('buka_teman_hurufa',{sumber:'ajakan_hasil'});
   sheetHTML('<div class="ml-popic">\ud83c\udf31</div><h2>Dapatkan worksheet matematika seru gratis</h2><p>dan info aplikasi edukasi lain dari Hurufa, mulai dari matematika, adab, dan lainnya.</p>'+ORTU+
   '<a class="ml-btn ml-wa" href="'+esc(wa(WA_TEKS_TEMAN+' '+KELAS_AKTIF))+'" target="_blank" rel="noopener" data-a="ajak_gabung">Gabung WhatsApp</a>'+
   '<a class="ml-btn ml-tg" href="'+LINK_TELEGRAM+'" target="_blank" rel="noopener" data-a="ajak_gabung">Gabung Telegram</a>'+
   '<button class="ml-nanti" data-a="ajak_nanti">Nanti saja</button>');
  },3000);
  return;
 }
 if(DB.akses!=='intensif'){
  tawarFn=function(){ev('buka_intensif',{sumber:'hasil'});sheetHTML('<h2>Mau latihan lebih banyak?</h2><p>Paket Intensif: '+SOAL_SESI_INTENSIF+' soal berulang tanpa batas dan Kuis Intensif dari soal yang sering keliru. Lebih banyak latihan, tetap santai.</p>'+ORTU+'<a class="ml-btn ml-pk" href="'+esc(wa(WA_TEKS_INTENSIF))+'" target="_blank" rel="noopener" data-a="klik_wa_intensif">Info Paket Intensif (WhatsApp)</a><button class="ml-btn ml-soft" data-a="worksheet">Akses worksheet gratis</button><button class="ml-btn ml-g" data-a="tutupsheet_taman">Kembali ke taman</button><button class="ml-nanti" data-a="tutupsheet">Nanti saja</button>');};
  tawarT=setTimeout(function(){picuTawaran(id);},TAWARAN_TUNDA*1000);
 }
}
function picuTawaran(id){if(!tawarFn||S.sudahTawar||S.layar!=='hasil'||P!==id||$('ov').classList.contains('ml-on'))return;S.sudahTawar=true;var f=tawarFn;tawarFn=null;clearTimeout(tawarT);f();}

function sheetHTML(h){var s=$('sheet');s.innerHTML=h;void s.offsetWidth;s.classList.add('ml-on');}
function tutupSheet(){var s=$('sheet');if(s)s.classList.remove('ml-on');}
function cekGulir(){
 if(S.layar!=='hasil'||!tawarFn)return;
 var bawah;
 if(ROOT.classList.contains('ml-pg')||ROOT.classList.contains('ml-fs'))bawah=ROOT.scrollTop+ROOT.clientHeight>=ROOT.scrollHeight-220;
 else{var r=ROOT.getBoundingClientRect();bawah=r.bottom<=window.innerHeight+220;}
 if(bawah)picuTawaran(P);
}
ROOT.addEventListener('scroll',cekGulir,{passive:true});window.addEventListener('scroll',cekGulir,{passive:true});

/* ---------- rapor ---------- */
function skBar(n,p){var c=p>=80?'#1b9c68':p>=60?'#f5b427':'#f08c2b';return '<div class="ml-sk"><div><span>'+n+'</span><span>'+p+'%</span></div><div class="ml-bar"><i style="width:'+Math.max(4,p)+'%;background:'+c+'">&nbsp;</i></div></div>';}
function dataRapor(m){
 var sk=SEMUA.filter(function(c){return m.skill[c]&&m.skill[c][1]>0;}).map(function(c){return [KEMAMPUAN[c],Math.round(m.skill[c][0]/m.skill[c][1]*100),SEM_MATERI[c]];});
 var kl=Object.keys(m.keliru).map(function(k){return m.keliru[k];}).sort(function(a,b){return b.n-a.n;}).slice(0,3);
 return {sk:sk,kl:kl};
}
function teksRapor(m){
 var d=dataRapor(m);
 return 'Rapor '+NAMA_GAME+' '+KELAS_AKTIF+'\n'+m.nama+' \u00b7 '+tglStr(Date.now())+'\nPohon kelapa di pulau: '+m.bunga.length+'\n\n'+(d.sk.length?d.sk.map(function(s){return s[0]+': '+s[1]+'%';}).join('\n'):'Belum ada latihan')+(d.kl.length?'\n\nPerlu diulang:\n'+d.kl.map(function(k){return '- '+k.t+' ('+k.j+')';}).join('\n'):'')+'\n\nLatihan matematika tanpa musik di hurufa.com';
}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function wrapTeks(c,t,x,y,w,lh,max){var ws=t.split(' '),l='',n=0;for(var i=0;i<ws.length;i++){var u=l?l+' '+ws[i]:ws[i];if(c.measureText(u).width>w&&l){c.fillText(l,x,y);y+=lh;l=ws[i];if(++n>=max-1){l+=' \u2026';break;}}else l=u;}c.fillText(l,x,y);return y+lh;}
function gambarRapor(m){
 var d=dataRapor(m),W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#b8e6ff');g.addColorStop(1,'#eaf8ff');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#3cc6ea';c.beginPath();c.moveTo(0,H-170);c.quadraticCurveTo(300,H-220,600,H-170);c.quadraticCurveTo(850,H-130,W,H-180);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 c.fillStyle='#fbdc9c';c.beginPath();c.moveTo(0,H-90);c.quadraticCurveTo(300,H-140,620,H-95);c.quadraticCurveTo(860,H-60,W,H-100);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 c.fillStyle='#ffc93c';c.beginPath();c.arc(70,70,80,0,6.283);c.fill();
 c.fillStyle='#fff';rr(c,60,70,W-120,H-230,48);c.fill();c.strokeStyle='#cfe5f2';c.lineWidth=4;rr(c,60,70,W-120,H-230,48);c.stroke();
 c.textAlign='center';c.fillStyle='#0b6fb8';c.font='800 62px "Baloo 2", sans-serif';c.fillText('Rapor '+NAMA_GAME+' '+KELAS_AKTIF,W/2,170);
 c.fillStyle='#15334d';c.font='900 54px Nunito, sans-serif';c.fillText(m.nama,W/2,250);
 c.fillStyle='#56718a';c.font='800 30px Nunito, sans-serif';c.fillText(tglStr(Date.now()),W/2,298);
 c.fillStyle='#e6f7ef';rr(c,W/2-250,325,500,80,40);c.fill();c.fillStyle='#116e48';c.font='900 38px Nunito, sans-serif';c.fillText(m.bunga.length+' pohon kelapa',W/2+30,378);
 c.strokeStyle='#9a6232';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(W/2-170,398);c.quadraticCurveTo(W/2-176,370,W/2-164,345);c.stroke();c.fillStyle='#2f9e44';[-160,-120,-70,-25,15].forEach(function(a){var r=a*Math.PI/180;c.save();c.translate(W/2-164+16*Math.cos(r),345+16*Math.sin(r));c.rotate(r);c.beginPath();c.ellipse(0,0,20,6,0,0,6.283);c.fill();c.restore();});
 c.textAlign='left';c.fillStyle='#0b5fa5';c.font='800 40px "Baloo 2", sans-serif';c.fillText('Kemampuan per materi',130,460);
 var y=462,gap=d.sk.length>5?60:80;
 if(!d.sk.length){c.fillStyle='#56718a';c.font='800 30px Nunito, sans-serif';c.fillText('Belum ada latihan.',130,y+60);y+=90;}
 d.sk.forEach(function(s){y+=gap;c.fillStyle='#15334d';c.font='800 29px Nunito, sans-serif';c.fillText(s[0],130,y-14);c.textAlign='right';c.fillText(s[1]+'%',W-130,y-14);c.textAlign='left';
  c.fillStyle='#e3f0f8';rr(c,130,y,W-260,22,11);c.fill();c.fillStyle=s[1]>=80?'#1b9c68':s[1]>=60?'#f5b427':'#f08c2b';rr(c,130,y,Math.max(22,(W-260)*s[1]/100),22,11);c.fill();});
 y+=70;
 if(d.kl.length){c.fillStyle='#0b5fa5';c.font='800 36px "Baloo 2", sans-serif';c.fillText('Paling sering keliru',130,y);y+=46;c.font='700 26px Nunito, sans-serif';
  d.kl.forEach(function(k){c.fillStyle='#15334d';y=wrapTeks(c,'\u2022 '+k.t+' \u2192 '+k.j,130,y,W-260,34,1);y+=4;});}
 c.textAlign='center';c.fillStyle='#0b5fa5';c.font='900 36px Nunito, sans-serif';c.fillText('hurufa.com  \u00b7  t.me/hurufacom',W/2,H-40);
 return cv;
}
function tampilRapor(){
 var m=mu();if(!m){tampilDepan();return;}
 var d=dataRapor(m),img='';
 try{img=gambarRapor(m).toDataURL('image/png');}catch(e){}
 $('rapor').innerHTML=topBar('<span class="ml-chipnm">\u2605 '+esc(m.nama)+'</span>')+'<div class="ml-pad">'+
 '<div class="ml-res"><h2>Rapor Kemampuan</h2><div class="ml-who">'+esc(m.nama)+'</div><div class="ml-meta">'+KELAS_AKTIF+' \u00b7 '+m.bunga.length+' pohon kelapa \u00b7 '+m.sesi+' latihan</div>'+
 (img?'<img class="ml-rimg" src="'+img+'" alt="Gambar rapor">':'')+
 '<button class="ml-btn ml-g" data-a="bagikan">\ud83d\udce4 Bagikan gambar</button><a class="ml-btn ml-wa" href="https://wa.me/?text='+encodeURIComponent(teksRapor(m))+'" target="_blank" rel="noopener" data-a="rapor_wa">Kirim teks lewat WhatsApp</a><button class="ml-btn ml-w" data-a="salin">\ud83d\udccb Salin teks</button></div>'+
 '<div class="ml-sec"><h3>\ud83d\udcca Kemampuan per materi</h3>'+(d.sk.length?d.sk.map(function(s,i){return (i===0||d.sk[i-1][2]!==s[2]?'<div class="ml-semh">Semester '+s[2]+'</div>':'')+skBar(s[0],s[1]);}).join(''):'<p class="ml-empty">Belum ada data. Selesaikan satu latihan dulu ya.</p>')+'</div>'+
 '<div class="ml-sec"><h3>\ud83d\udcdd Paling sering keliru</h3>'+(d.kl.length?d.kl.map(function(k){return '<div class="ml-wr">'+esc(k.t)+' \u2192 <b>'+esc(k.j)+'</b> <small style="color:var(--mut)">('+k.n+'x)</small></div>';}).join(''):'<p class="ml-empty">Belum ada. Masya Allah!</p>')+'</div>'+
 '<button class="ml-btn ml-w" data-a="taman">\ud83c\udf34 Kembali ke taman</button></div>'+foot();
 layar('rapor');
}
function bagikan(){
 var m=mu();ev('bagikan_rapor',{cara:'gambar'});
 var go=function(){
  var cv=gambarRapor(m),nmf='rapor-matematikana-'+m.nama.replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'.png';
  cv.toBlob(function(b){
   if(!b){tip('Gagal membuat gambar');return;}
   try{var f=new File([b],nmf,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Rapor '+NAMA_GAME,text:'Rapor latihan matematika '+m.nama+' di hurufa.com'}).catch(function(){});return;}}catch(e){}
   try{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nmf;ROOT.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.parentNode.removeChild(a);},1500);}catch(e){}
   tip('Kalau tidak terbagikan, tekan lama gambar rapor lalu simpan');
  },'image/png');
 };
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else go();
}
function salin(){
 var t=teksRapor(mu());ev('bagikan_rapor',{cara:'salin'});
 var ok=function(){tip('Teks rapor disalin');},gagal=function(){try{var x=document.createElement('textarea');x.value=t;ROOT.appendChild(x);x.select();document.execCommand('copy');ROOT.removeChild(x);ok();}catch(e){tip('Gagal menyalin');}};
 try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,gagal);else gagal();}catch(e){gagal();}
}

/* ---------- tombol ---------- */
function mulaiDariDepan(){
 var inp=$('nama'),baru=inp?inp.value.trim():'';
 if(baru&&!DB.anak[kunci(baru)]&&jmlNama()>=batasNama()){siapAudio();jendelaPenuh();return;}
 if(baru){S.anak=kunci(baru);anak(baru);}
 if(!mu()){tip('Tulis nama anak dulu ya');if(inp)inp.focus();return;}
 DB.last=S.anak;simpan();siapAudio();masukFS();
 tampilTaman();
}
function keTaman(){if(P){P.selesai=true;}clearInterval(timer);tutup();tampilTaman();}
ROOT.addEventListener('pointerdown',function(){hapusGuide();},true);
ROOT.addEventListener('click',function(ev2){
 var b=ev2.target.closest?ev2.target.closest('[data-a]'):null;if(!b||!ROOT.contains(b))return;
 var a=b.getAttribute('data-a');
 if(a!=='jawab'&&a!=='mulai')SFX.tik();
 if(a==='pilih'){S.anak=b.getAttribute('data-k');Array.prototype.forEach.call(WRAP.querySelectorAll('.ml-nm'),function(e){e.classList.toggle('ml-sel',e===b);});var i=$('nama');if(i)i.value='';}
 else if(a==='mulai'){mulaiDariDepan();}
 else if(a==='depan'){if(S.layar==='kuis'){P.jeda=true;jendelaJeda();return;}tampilDepan();}
 else if(a==='taman'){keTaman();}
 else if(a==='latih'){tutup();mulaiLatihan(b.getAttribute('data-k'));}
 else if(a==='kintensif'){mulaiLatihan('kintensif');}
 else if(a==='rapor'){tutup();tampilRapor();}
 else if(a==='materi'){jendelaMateri();}
 else if(a==='worksheet'){tutupSheet();jendelaTeman('tombol_worksheet');}
 else if(a==='intensif'){jendelaIntensif('menu');}
 else if(a==='info'){jendelaInfo();}
 else if(a==='bagikan_game'){bagikanGame();}
 else if(a==='hapusnama'){jendelaHapus();}
 else if(a==='hapus1'){konfirmHapus(b.getAttribute('data-k'));}
 else if(a==='hapusya'){hapusAnak(b.getAttribute('data-k'));}
 else if(a==='atr'){ketukAtribusi();}
 else if(a==='resetya'){resetSemua();}
 else if(a==='ajak_gabung'){var aj=DB.ajak=DB.ajak||{};aj.gabung=1;simpan();tutupSheet();ev(b.getAttribute('href').indexOf('t.me')>=0?'klik_telegram':'klik_saluran_wa',{sumber:'ajakan'});}
 else if(a==='ajak_nanti'){var aj2=DB.ajak=DB.ajak||{};aj2.nanti=(aj2.nanti||0)+1;if(aj2.nanti>=3){aj2.nanti=0;aj2.tunda=Date.now()+7*864e5;}simpan();tutupSheet();}
 else if(a==='tanbih'){jendelaTanbih();}
 else if(a==='gear'){jendelaGear();}
 else if(a==='kode'){cekKode();}
 else if(a==='tutup'){tutup();}
 else if(a==='tutupsheet'){tutupSheet();}
 else if(a==='tutupsheet_taman'){tutupSheet();keTaman();}
 else if(a==='suara'){DB.suara=!DB.suara;simpan();if(!DB.suara&&'speechSynthesis' in window)speechSynthesis.cancel();else siapAudio();var sn=$('snd');if(sn)sn.textContent=DB.suara?'\ud83d\udd0a':'\ud83d\udd07';if(b.id!=='ml-snd')b.textContent=DB.suara?'Nyala':'Mati';}
 else if(a==='fs'){if(layarPenuhAktif()||ROOT.classList.contains('ml-fs'))keluarFS();else masukFS();if(b.closest('.ml-mod'))b.textContent=ROOT.classList.contains('ml-fs')?'Keluar':'Masuk';}
 else if(a==='besar'||a==='kecil'){S.zoom=Math.max(0,Math.min(2,S.zoom+(a==='besar'?1:-1)));DB.zoom=S.zoom;simpan();var sv=WRAP.querySelector('#ml-kebun svg');if(sv)sv.style.height=TINGGI[S.zoom]+'px';}
 else if(a==='mode'){gantiMode(+b.getAttribute('data-i'));}
 else if(a==='sem'){S.sem=+b.getAttribute('data-s');DB.sem=S.sem;simpan();var y=ROOT.scrollTop;tampilTaman();ROOT.scrollTop=y;}
 else if(a==='jawab'){jawab(+b.getAttribute('data-i'),b);}
 else if(a==='petunjuk'){petunjuk();}
 else if(a==='baca'){bicara(teksBaca(P.soal[P.i].q));}
 else if(a==='jeda'){if(P){P.jeda=true;jendelaJeda();}}
 else if(a==='lanjut'){P.jeda=false;$('ov').classList.remove('ml-on');}
 else if(a==='bagikan'){bagikan();}
 else if(a==='salin'){salin();}
 else if(a==='rapor_wa'){ev('bagikan_rapor',{cara:'wa'});}
 else if(a==='klik_wa_teman'){ev('klik_saluran_wa',{});}
 else if(a==='tg'){ev('klik_telegram',{});}
 else if(a==='klik_wa_intensif'){ev('klik_wa_intensif',{});}
});
function gantiMode(i){
 var m=mu();if(!m)return;if((m.mode||0)===i&&S.layar!=='kuis')return;m.mode=i;simpan();
 Array.prototype.forEach.call(WRAP.querySelectorAll('.ml-md'),function(e){e.classList.toggle('ml-sel',+e.getAttribute('data-i')===i);});
 if(S.layar==='kuis'&&P&&!P.selesai){if(P.kunci)return;if(P.dipakai){var h=hariIni(m);h.pakai[P.k]=Math.max(0,(h.pakai[P.k]||0)-P.dipakai);}mulaiLatihan(P.k,true);}
 else tip('Mode '+TINGKAT[i]+' dipilih');
}
function jendelaJeda(){buka('<h2>Istirahat sejenak</h2><p>Waktu berhenti sementara. Kalau keluar, latihan ini tidak dihitung selesai.</p><button class="ml-btn ml-g" data-a="lanjut">Lanjutkan latihan</button><button class="ml-btn ml-w" data-a="taman">Keluar ke taman</button>');}
ROOT.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&e.target.id==='ml-nama')mulaiDariDepan();if(e.key==='Enter'&&e.target&&e.target.id==='ml-kode')cekKode();});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&!HALAMAN_PENUH&&S.layar!=='kuis')ROOT.classList.remove('ml-fs');});
build();tampilDepan();

})();
