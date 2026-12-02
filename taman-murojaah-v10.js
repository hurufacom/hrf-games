/* encoding: utf-8 */
/* THF001 - Taman Murojaah by Hurufa | hurufa.com | t.me/hurufacom
   Pasang di Blogger (Tampilan HTML):
   <div id="thf">Memuat Taman Murojaah...</div>
   <script src="https://cdn.jsdelivr.net/gh/hrfsetengahhari/hrf-games@main/taman-murojaah-v10.js" charset="utf-8"></script>
*/
(function(){
var cs=document.currentScript,host=document.getElementById("thf");
if(!host){host=document.createElement("div");host.id="thf";if(cs&&cs.parentNode)cs.parentNode.insertBefore(host,cs);else document.body.appendChild(host);}
var hd=document.head||host;
var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Baloo+2:wght@600;800&family=Nunito:wght@600;700;800&display=swap";hd.appendChild(l);
var st=document.createElement("style");st.textContent=[
"/* Layout: satu kolom tegak; kepala (HUD) di atas, ayat paling atas di kartu, tanaman kemajuan di bawah. */",
"#thf{--ink:#1f3a2c;--muted:#5b7466;--paper:#ffffff;--line:#d5e8dc;--leaf:#2f8f5b;--leaf-soft:#e3f5e9;--leaf-dark:#1f6e43;--petal:#e2669a;--petal-dark:#b84677;--sun:#f6c445;--hint:#fff4cc;--sky1:#d9effa;--sky2:#f2faf4;",
"--fd:\"Baloo 2\",\"Nunito\",system-ui,sans-serif;--fb:\"Nunito\",system-ui,-apple-system,\"Segoe UI\",sans-serif;--far:\"Amiri\",\"Noto Naskh Arabic\",\"Traditional Arabic\",serif;",
"position:relative;max-width:540px;margin:0 auto;height:100dvh;min-height:600px;overflow:hidden;background:linear-gradient(180deg,var(--sky1),var(--sky2) 70%);color:var(--ink);font-family:var(--fb);font-size:17px;line-height:1.45;text-align:left;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;color-scheme:light}",
"#thf:fullscreen{max-width:none;width:100%;height:100%}",
"#thf.thf-page{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;max-width:none;width:auto;height:auto;min-height:0;margin:0;border-radius:0}",
"#thf.thf-fs{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9990;max-width:none;height:100dvh;overflow:auto}",
"#thf *{box-sizing:border-box}",
"#thf button,#thf input{font:inherit;color:inherit;margin:0;letter-spacing:normal;text-transform:none;text-shadow:none}",
"#thf button{background:none;border:0;padding:0;cursor:pointer;box-shadow:none;border-radius:0;line-height:inherit;touch-action:manipulation}",
"#thf button:focus-visible,#thf input:focus-visible,#thf a:focus-visible,#thf summary:focus-visible{outline:3px solid var(--sun);outline-offset:2px}",
"#thf h1,#thf h2,#thf h3{font-family:var(--fd);margin:0;line-height:1.15;color:var(--ink);text-wrap:balance;font-weight:800;padding:0;border:0;background:none}",
"#thf h1{font-size:2.3rem}",
"#thf h2{font-size:1.45rem}",
"#thf h3{font-size:1.15rem}",
"#thf p{margin:0;padding:0}",
"#thf a{color:var(--leaf-dark);font-weight:800}",
"#thf svg{display:block}",
"#thf .thf-hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:150px;pointer-events:none}",
"#thf .thf-scr{position:absolute;top:0;bottom:0;left:0;right:0;max-width:540px;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding:14px 16px 18px}",
"#thf .thf-main>*{flex-shrink:0}",
"#thf,#thf .thf-main{scrollbar-width:none;-ms-overflow-style:none}",
"#thf::-webkit-scrollbar,#thf .thf-main::-webkit-scrollbar{display:none;width:0;height:0;background:transparent}",
"#thf .thf-main{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:12px;padding:2px 2px 12px;-webkit-overflow-scrolling:touch}",
"#thf .thf-hud{display:flex;align-items:center;gap:8px}",
"#thf .thf-sp{flex:1}",
"#thf .thf-ib{width:48px;height:48px;border-radius:50%;background:var(--paper);box-shadow:0 4px 0 var(--line);display:grid;place-items:center;flex:none;color:var(--ink)}",
"#thf .thf-ib svg{width:24px;height:24px}",
"#thf .thf-ib:active{transform:translateY(2px);box-shadow:0 2px 0 var(--line)}",
"#thf .thf-chip{display:inline-flex;align-items:center;gap:6px;background:var(--paper);border-radius:999px;padding:6px 14px;box-shadow:0 4px 0 var(--line);font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;min-height:44px;overflow:hidden;text-overflow:ellipsis}",
"#thf .thf-chip svg{width:22px;height:22px;flex:none}",
"#thf .thf-pts{font-family:var(--fd);font-size:1.6rem;line-height:1;color:var(--leaf-dark)}",
"#thf .thf-card{background:var(--paper);border-radius:22px;box-shadow:0 6px 0 var(--line);padding:16px;display:flex;flex-direction:column;gap:12px}",
"#thf .thf-ask{font-weight:800;color:var(--muted)}",
"#thf .thf-ar{font-family:var(--far);direction:rtl;font-size:1.75rem;line-height:2.1;font-weight:700}",
"#thf .thf-ayah{background:var(--sky2);border:2px solid var(--line);border-radius:16px;padding:6px 14px;text-align:center}",
"#thf .thf-opts{display:grid;gap:10px}",
"#thf .thf-opt{width:100%;min-height:58px;background:var(--paper);border:2px solid var(--line);box-shadow:0 5px 0 var(--line);border-radius:16px;padding:8px 14px;font-weight:800;display:flex;align-items:center;justify-content:center;text-align:center;transition:background .2s,border-color .2s,box-shadow .2s}",
"#thf .thf-opt.thf-ar{font-weight:700;font-size:1.45rem;line-height:1.9}",
"#thf .thf-opt:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}",
"#thf .thf-opt:disabled{cursor:default;transform:none}",
"#thf .thf-opt.thf-ok{border-color:var(--leaf);background:var(--leaf-soft);box-shadow:0 5px 0 #a9dbbb;color:var(--ink)}",
"#thf .thf-opt.thf-try{border-color:#ecc3d3;background:#fbf3f6;box-shadow:0 5px 0 #f1dbe4;color:var(--muted)}",
"#thf .thf-opt.thf-hint{border-color:var(--sun);background:var(--hint);box-shadow:0 0 0 4px rgba(246,196,69,.45),0 5px 0 #ead48e}",
"#thf .thf-opt.thf-sel{border-color:var(--leaf);box-shadow:0 0 0 4px rgba(47,143,91,.3),0 5px 0 var(--line)}",
"#thf .thf-count{text-align:center;font-size:.85rem;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums}",
"#thf .thf-msg{min-height:1.5em;font-weight:800;text-align:center;color:var(--muted)}",
"#thf .thf-fb{border-radius:16px;padding:12px 14px;background:var(--leaf-soft);display:flex;flex-direction:column;gap:6px}",
"#thf .thf-fb .thf-ar{font-size:1.35rem;line-height:1.9}",
"#thf .thf-ref{display:block;direction:ltr;text-align:left;font-family:var(--fb);font-size:.85rem;font-weight:800;color:var(--muted);line-height:1.3}",
"#thf .thf-sib{list-style:none;margin:0;padding:0;display:grid;gap:6px}",
"#thf .thf-small{font-size:.9rem;font-weight:700;color:var(--muted)}",
"#thf .thf-mid{text-align:center}",
"#thf .thf-go{width:100%;min-height:58px;border-radius:18px;background:var(--leaf);color:#fff;font-family:var(--fd);font-weight:800;font-size:1.25rem;box-shadow:0 5px 0 var(--leaf-dark);display:flex;align-items:center;justify-content:center}",
"#thf .thf-go:active{transform:translateY(3px);box-shadow:0 2px 0 var(--leaf-dark)}",
"#thf .thf-go2{width:100%;min-height:54px;border-radius:16px;background:var(--paper);border:2px solid var(--line);box-shadow:0 5px 0 var(--line);font-weight:800;display:flex;align-items:center;justify-content:center;text-decoration:none;color:var(--ink);padding:6px 12px;text-align:center}",
"#thf .thf-go2:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}",
"#thf .thf-grow{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.9);border-radius:18px;padding:8px 12px;box-shadow:0 4px 0 var(--line);flex:none}",
"#thf .thf-pot{width:34px;height:40px;flex:none}",
"#thf .thf-leaves{display:flex;flex-wrap:wrap;gap:3px;flex:1}",
"#thf .thf-lf{width:22px;height:22px}",
"#thf .thf-lf.thf-new{animation:thfpop .45s}",
"@keyframes thfpop{0%{transform:scale(.3)}70%{transform:scale(1.25)}100%{transform:scale(1)}}",
"#thf .thf-hero{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}",
"#thf .thf-ill{width:100%;max-width:340px;height:auto}",
"#thf .thf-tag{font-weight:800;color:var(--muted);max-width:30ch}",
"#thf .thf-kids{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}",
"#thf .thf-kid{min-height:48px;padding:6px 18px;border-radius:999px;background:var(--paper);box-shadow:0 4px 0 var(--line);font-weight:800;border:2px solid var(--line)}",
"#thf .thf-kid.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"#thf .thf-in{width:100%;min-height:56px;border-radius:16px;border:2px solid var(--line);background:var(--paper);padding:8px 16px;font-weight:800;font-size:1.15rem;text-align:center;-webkit-user-select:text;user-select:text;outline:none;box-shadow:none;color:var(--ink)}",
"#thf .thf-in:focus{border-color:var(--leaf)}",
"#thf .thf-start{width:156px;height:156px;flex:none;border-radius:50%;background:var(--petal);color:#fff;font-family:var(--fd);font-weight:800;font-size:1.25rem;line-height:1.1;box-shadow:0 7px 0 var(--petal-dark);align-self:center;animation:thfpulse 1.6s infinite;padding:10px}",
"@keyframes thfpulse{50%{transform:scale(1.06)}}",
"#thf .thf-brand{text-align:center;font-size:.85rem;font-weight:800;color:var(--leaf-dark)}",
"#thf .thf-row2{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}",
"#thf .thf-bed{display:flex;flex-wrap:wrap;gap:0 2px;justify-content:center;align-items:flex-end;min-height:84px;background:linear-gradient(transparent 72%,#c9e9c4 72%);border-radius:16px;padding:8px}",
"#thf .thf-bed svg{width:30px;height:42px}",
"#thf .thf-bar{height:12px;border-radius:12px;background:var(--line);overflow:hidden}",
"#thf .thf-bar i{display:block;height:100%;background:var(--petal);border-radius:12px}",
"#thf .thf-modes{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
"#thf .thf-lk{display:inline-block;vertical-align:-2px;flex:none}",
"#thf .thf-lvls{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;scrollbar-width:none;-webkit-overflow-scrolling:touch}",
"#thf .thf-lvls::-webkit-scrollbar{display:none}",
"#thf .thf-lvls .thf-lv{flex:0 0 42%;scroll-snap-align:start}",
"#thf .thf-lv em.thf-on{color:var(--leaf-dark)}",
"#thf a.thf-badge,#thf a.thf-go{text-decoration:none}",
"#thf a.thf-go{color:#fff}",
"#thf .thf-pad{padding-bottom:112px}",
"#thf .thf-float{position:absolute;left:16px;right:16px;bottom:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;z-index:5;max-width:508px;margin:0 auto}",
"#thf .thf-fbtn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-align:center;min-width:0;background:var(--paper);border-radius:18px;border:2px solid var(--line);box-shadow:0 5px 0 var(--line),0 10px 22px rgba(31,58,44,.18);padding:6px 4px;min-height:80px}",
"#thf .thf-fbtn:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line),0 6px 14px rgba(31,58,44,.15)}",
"#thf .thf-fbtn>svg{width:22px;height:30px;flex:none}",
"#thf .thf-fbtn strong{display:block;font-family:var(--fd);font-size:.92rem;line-height:1.15}",
"#thf .thf-fbtn>span{min-width:0;max-width:100%}",
"#thf .thf-fbtn small{display:flex;align-items:center;justify-content:center;gap:3px;font-size:.72rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:var(--muted)}",
"#thf .thf-fbtn:disabled{opacity:.65;cursor:default;transform:none}",
"#thf .thf-fbtn.thf-lock{background:#fbf6f8}",
"#thf .thf-scene{position:relative;height:190px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#cdeafa 0%,#e7f5fb 55%,#eef8f1 100%)}",
"#thf .thf-sun{position:absolute;top:14px;right:18px;width:34px;height:34px;border-radius:50%;background:#f6c445;box-shadow:0 0 0 8px rgba(246,196,69,.25)}",
"#thf .thf-cl{position:absolute;left:-90px;width:70px;animation:thfdrift 48s linear infinite}",
"#thf .thf-cl svg{width:100%;height:auto}",
"#thf .thf-c1{top:12px;animation-duration:46s;animation-delay:-14s}",
"#thf .thf-c2{top:46px;width:48px;opacity:.85;animation-duration:64s;animation-delay:-44s}",
"#thf .thf-c3{top:24px;width:58px;opacity:.92;animation-duration:55s;animation-delay:-30s}",
"@keyframes thfdrift{from{left:-90px}to{left:100%}}",
"#thf .thf-shill{position:absolute;left:0;right:0;bottom:0;width:100%;height:84px}",
"#thf .thf-scene .thf-bed{position:absolute;left:8px;right:8px;bottom:6px;display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:0 2px;min-height:0;background:none;padding:0;border-radius:0}",
"#thf .thf-scene .thf-bed svg{width:26px;height:36px}",
"#thf .thf-more{position:absolute;right:10px;bottom:8px;background:rgba(255,255,255,.85);border-radius:999px;padding:2px 10px;font-size:.8rem;font-weight:800;color:var(--leaf-dark)}",
"#thf .thf-empty{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:86%;background:rgba(255,255,255,.88);border-radius:14px;padding:8px 12px;font-size:.85rem;font-weight:800;color:var(--muted);text-align:center;line-height:1.35}",
"#thf .thf-lv{background:var(--paper);border:2px solid var(--line);box-shadow:0 4px 0 var(--line);border-radius:14px;padding:8px 10px;text-align:left;display:flex;flex-direction:column;gap:1px;min-height:68px}",
"#thf .thf-lv strong{font-family:var(--fd);font-size:1rem;line-height:1.2}",
"#thf .thf-lv span{font-size:.78rem;font-weight:700;color:var(--muted);line-height:1.25}",
"#thf .thf-lv em{font-style:normal;font-size:.75rem;font-weight:800;color:var(--petal-dark);display:flex;align-items:center;gap:4px;margin-top:2px}",
"#thf .thf-lv.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"#thf .thf-lv.thf-lock,#thf .thf-day.thf-lock{background:#fbf6f8}",
"#thf .thf-badge{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:4px 12px;font-weight:800;font-size:.85rem;background:#fdeef4;color:var(--petal-dark);min-height:36px}",
"#thf .thf-daily{display:grid;gap:10px}",
"#thf .thf-day{display:flex;align-items:center;gap:12px;background:var(--paper);border-radius:18px;box-shadow:0 5px 0 var(--line);padding:10px 14px;text-align:left;width:100%;min-height:76px}",
"#thf .thf-day:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}",
"#thf .thf-day>svg{width:34px;height:48px;flex:none}",
"#thf .thf-day strong{font-family:var(--fd);font-size:1.1rem;display:flex;align-items:center;gap:6px}",
"#thf .thf-day small{display:block;font-size:.85rem;font-weight:700;color:var(--muted);line-height:1.3}",
"#thf .thf-day:disabled{opacity:.6;cursor:default;transform:none}",
"#thf .thf-sec{margin-top:4px}",
"#thf .thf-list{margin:0;padding-left:18px;display:grid;gap:6px}",
"#thf .thf-okbox{background:var(--leaf-soft);border-radius:14px;padding:12px;font-weight:800}",
"#thf .thf-leaves.thf-sm .thf-lf{width:14px;height:14px}",
"#thf .thf-mode{background:var(--paper);border-radius:18px;box-shadow:0 5px 0 var(--line);padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-height:136px}",
"#thf .thf-mode.thf-wig{position:relative;border:2px solid var(--sun);animation:thfwig 2.6s ease-in-out infinite;transform-origin:50% 90%}",
"@keyframes thfwig{0%,60%,100%{transform:rotate(0)}66%{transform:rotate(-3deg)}72%{transform:rotate(3deg)}78%{transform:rotate(-2deg)}84%{transform:rotate(2deg)}90%{transform:rotate(0)}}",
"#thf .thf-here{position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:var(--sun);color:var(--ink);font-size:.72rem;font-weight:800;border-radius:999px;padding:2px 10px;white-space:nowrap}",
"#thf .thf-mode:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}",
"#thf .thf-mode svg{width:36px;height:50px}",
"#thf .thf-mode strong{font-family:var(--fd);font-size:1.1rem;line-height:1.15}",
"#thf .thf-mode span{font-size:.82rem;font-weight:700;color:var(--muted);line-height:1.3}",
"#thf details{background:rgba(255,255,255,.9);border-radius:16px;padding:10px 14px;font-size:.9rem}",
"#thf summary{font-weight:800;cursor:pointer}",
"#thf details ul{margin:8px 0 0;padding-left:18px;display:grid;gap:4px}",
"#thf .thf-pair{display:grid;grid-template-columns:1.45fr 1fr;gap:10px;align-items:start}",
"#thf .thf-col{display:grid;gap:10px}",
"#thf .thf-pair .thf-opt.thf-ar{font-size:1.2rem;line-height:1.75;padding:6px 8px}",
"#thf .thf-pair .thf-opt{font-size:.92rem;padding:6px 8px}",
"#thf .thf-qbox{background:var(--sky2);border:2px solid var(--line);border-radius:16px;padding:16px 14px;text-align:center;font-family:var(--fd);font-size:1.4rem;font-weight:600;line-height:1.3}",
"#thf .thf-qbox b{font-weight:800;color:var(--leaf-dark)}",
"#thf .thf-grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
"#thf .thf-stars{display:flex;gap:6px;justify-content:center}",
"#thf .thf-stars svg{width:46px;height:46px}",
"#thf .thf-big{font-family:var(--fd);font-size:2.6rem;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;color:var(--leaf-dark)}",
"#thf .thf-newfl{display:flex;gap:4px;justify-content:center}",
"#thf .thf-newfl svg{width:40px;height:56px;animation:thfpop .5s both}",
"#thf .thf-rimg{width:100%;height:auto;border-radius:16px;box-shadow:0 6px 0 var(--line);display:block;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;background:var(--paper);min-height:120px}",
"#thf .thf-btns{display:grid;gap:10px}",
"#thf .thf-pop{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(31,58,44,.45);display:flex;align-items:center;justify-content:center;padding:20px;z-index:12;animation:thffade .25s}",
"@keyframes thffade{from{opacity:0}to{opacity:1}}",
"#thf .thf-popc{background:var(--paper);border-radius:24px;box-shadow:0 8px 0 var(--line);padding:20px 18px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;width:100%;max-width:400px;max-height:100%;overflow:auto}",
"#thf .thf-popc>svg{width:40px;height:56px}",
"#thf .thf-popc p{font-weight:700;color:var(--muted)}",
"#thf .thf-popc .thf-go{font-size:1.05rem;padding:8px 14px;line-height:1.25}",
"#thf .thf-prem{background:var(--petal);box-shadow:0 5px 0 var(--petal-dark)}",
"#thf .thf-link{font-weight:800;color:var(--muted);text-decoration:underline;min-height:40px;padding:4px 10px}",
"#thf .thf-mode.thf-donec{opacity:.7;background:#f4f8f5}",
"#thf .thf-toast{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);background:var(--ink);color:#fff;padding:10px 18px;border-radius:999px;font-weight:800;opacity:0;pointer-events:none;transition:opacity .3s;z-index:20;width:max-content;max-width:90%;text-align:center}",
"#thf .thf-toast.thf-show{opacity:1}",
"#thf .thf-fx{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:15}",
"@media (prefers-reduced-motion:reduce){#thf *{animation:none!important;transition:none!important}#thf .thf-c1{left:8%}#thf .thf-c2{left:42%}#thf .thf-c3{left:62%}}",
"#thf .thf-by{font-family:var(--fd);font-weight:800;color:var(--petal-dark);font-size:1rem;margin-top:-4px}",
"#thf .thf-tzb{display:flex;gap:8px}",
"#thf .thf-tzbtn{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:999px;background:var(--leaf-soft);border:2px solid var(--line);font-weight:800;font-size:.85rem;color:var(--leaf-dark)}",
"#thf .thf-tzbtn svg{width:18px;height:18px;flex:none}",
"#thf .thf-tzbtn:disabled{opacity:.45;cursor:default}",
"#thf .thf-tz0 .thf-bed svg{width:20px;height:28px}",
"#thf .thf-tz1 .thf-bed svg{width:26px;height:36px}",
"#thf .thf-tz2 .thf-bed svg{width:32px;height:44px}",
"#thf .thf-tz3 .thf-bed svg{width:38px;height:53px}",
"#thf .thf-tz0 .thf-empty{font-size:.74rem;top:38%;padding:4px 8px}",
"#thf .thf-tz0 .thf-sun{width:24px;height:24px;top:8px}",
"#thf .thf-tz0 .thf-cl{width:46px}",
"#thf .thf-mode{position:relative}",
"#thf .thf-done{position:absolute;top:8px;right:8px;width:26px;height:26px}",
"#thf .thf-done svg{width:26px;height:26px}",
"#thf .thf-mode.thf-lockc{background:#fbf6f8}",
"#thf .thf-mode strong{display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap}",
"#thf .thf-ck{width:14px;height:14px;flex:none}",
"#thf .thf-blank{display:inline-block;min-width:64px;border-bottom:4px dashed #f29a4a;color:#f29a4a;margin:0 4px;text-align:center}",
"#thf .thf-no{font-family:var(--fb);font-size:.8rem;font-weight:800;color:var(--muted)}",
"#thf .thf-big-ar{font-size:2.4rem;line-height:1.8}",
"#thf mark.thf-mk{background:#fff1a8;color:inherit;border-radius:6px;padding:0 3px}",
"#thf .thf-ans{min-height:64px;background:var(--sky2);border:2px dashed var(--line);border-radius:16px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;align-content:center}",
"#thf .thf-fix{font-size:1.45rem;line-height:1.8;color:var(--muted)}",
"#thf .thf-inw{background:var(--leaf-soft);border-radius:12px;padding:0 10px;font-size:1.35rem;line-height:1.8;color:var(--ink)}",
"#thf .thf-inw.thf-inc{width:100%;text-align:right;font-size:1.2rem}",
"#thf .thf-gap{color:#f29a4a;font-weight:800;direction:ltr}",
"#thf .thf-bank{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}",
"#thf .thf-bank.thf-colb{flex-direction:column;flex-wrap:nowrap}",
"#thf .thf-chipw{min-height:56px;padding:2px 16px;border-radius:16px;background:var(--paper);border:2px solid var(--line);box-shadow:0 5px 0 var(--line);font-size:1.45rem;line-height:1.8;font-weight:700}",
"#thf .thf-bank.thf-colb .thf-chipw{width:100%;text-align:right;font-size:1.2rem}",
"#thf .thf-chipw:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}",
"#thf .thf-chipw.thf-try{border-color:#ecc3d3;background:#fbf3f6;box-shadow:0 5px 0 #f1dbe4}",
"#thf .thf-chipw.thf-hint{border-color:var(--sun);background:var(--hint);box-shadow:0 0 0 4px rgba(246,196,69,.45),0 5px 0 #ead48e}",
"#thf .thf-slist{display:grid;gap:8px}",
"#thf .thf-srow{display:flex;align-items:center;gap:12px;background:var(--paper);border-radius:16px;box-shadow:0 4px 0 var(--line);padding:8px 12px;min-height:60px;text-align:left;width:100%}",
"#thf .thf-srow.thf-lock{background:#fbf6f8}",
"#thf .thf-snum{width:36px;height:36px;border-radius:50%;background:var(--leaf-soft);color:var(--leaf-dark);font-weight:800;display:grid;place-items:center;flex:none;font-size:.85rem;font-variant-numeric:tabular-nums}",
"#thf .thf-sname{flex:1;display:flex;flex-direction:column;line-height:1.25}",
"#thf .thf-sname small{font-size:.8rem;font-weight:700;color:var(--muted)}",
"#thf .thf-ck2{width:24px;height:24px;flex:none}",
"#thf .thf-bas{text-align:center;font-size:1.5rem}",
"#thf .thf-ay{display:flex;align-items:center;gap:10px;background:var(--paper);border-radius:16px;box-shadow:0 4px 0 var(--line);padding:8px 10px;margin-bottom:10px;border:2px solid transparent}",
"#thf .thf-ay>.thf-ar{flex:1;font-size:1.5rem;line-height:2}",
"#thf .thf-ay.thf-hide>.thf-ar{color:#c9d8cf;letter-spacing:2px}",
"#thf .thf-ay.thf-now{border-color:#f29a4a}",
"#thf .thf-ay.thf-ayok{border-color:var(--leaf)}",
"#thf .thf-ay.thf-aybad{border-color:#e9a3a3}",
"#thf .thf-anum{width:32px;height:32px;border-radius:50%;background:#efe9fb;color:#6553c9;font-weight:800;display:grid;place-items:center;flex:none;font-size:.85rem}",
"#thf .thf-plb{width:44px;height:44px;box-shadow:0 3px 0 var(--line);background:var(--leaf-soft)}",
"#thf .thf-okw{color:var(--leaf-dark)}",
"#thf .thf-badw{color:#c0392b;text-decoration:underline}",
"#thf .thf-sfoot{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;flex:none}",
"#thf .thf-sfoot .thf-go,#thf .thf-sfoot .thf-go2{min-height:54px;font-size:.95rem;padding:4px 6px;gap:4px;line-height:1.15}",
"#thf .thf-sfoot .thf-go svg{width:20px;height:20px;flex:none}",
"#thf .thf-sfoot:has(#thf-lancar){grid-template-columns:1fr 1fr}",
"#thf .thf-stop{background:#d9534f;box-shadow:0 5px 0 #a33a37}",
"#thf .thf-left{text-align:left}",
"#thf .thf-popc a.thf-go2{color:var(--ink)}",
"#thf .thf-frow{grid-column:1/-1;display:flex;gap:8px;justify-content:center}",
"#thf .thf-fsm{flex:1;display:flex;align-items:center;justify-content:center;min-height:40px;border-radius:999px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 0 var(--line),0 6px 14px rgba(31,58,44,.14);font-weight:800;font-size:.85rem;color:var(--leaf-dark);text-decoration:none;padding:4px 12px}",
"#thf .thf-fsm:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}",
"#thf .thf-pad{padding-bottom:160px}",
"#thf .thf-toast{bottom:160px}",
"#thf .thf-aleaf{width:36px;height:36px;display:grid;place-items:center;flex:none}",
"#thf .thf-aleaf svg{width:28px;height:28px}",
"#thf .thf-tb{background:var(--hint);border-radius:14px;padding:10px 12px;color:var(--ink)}",
"#thf .thf-popc h3.thf-left{align-self:stretch;font-size:1.05rem}",
"#thf .thf-popc .thf-list{align-self:stretch;font-size:.9rem;font-weight:700;color:var(--muted)}",
"#thf .thf-pad{padding-bottom:150px}",
"#thf .thf-toast{bottom:150px}",
"#thf .thf-dock{position:absolute;left:0;right:0;bottom:0;z-index:5;max-width:540px;margin:0 auto;background:rgba(255,255,255,.95);border-radius:22px 22px 0 0;box-shadow:0 -6px 22px rgba(31,58,44,.12);padding:10px 12px calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}",
"#thf .thf-drow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}",
"#thf .thf-dbtn{display:flex;align-items:center;gap:6px;min-height:56px;border-radius:16px;padding:6px 8px;text-align:left;border:2px solid transparent;min-width:0;color:var(--ink)}",
"#thf .thf-dbtn:active{transform:translateY(2px)}",
"#thf .thf-dbtn>svg{width:22px;height:31px;flex:none}",
"#thf .thf-dbtn>span{min-width:0;display:flex;flex-direction:column}",
"#thf .thf-dbtn strong{font-family:var(--fd);font-size:.88rem;line-height:1.1}",
"#thf .thf-dbtn small{display:flex;align-items:center;gap:3px;font-size:.72rem;font-weight:800;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
"#thf .thf-d1{background:#fff2e6;border-color:#f8dcc4;box-shadow:0 3px 0 #f3d0b2}",
"#thf .thf-d2{background:#f2eefc;border-color:#ddd5f5;box-shadow:0 3px 0 #d0c5ef}",
"#thf .thf-d3{background:#e9f4fb;border-color:#cbe3f2;box-shadow:0 3px 0 #b9d8ec}",
"#thf .thf-drow2{display:flex;gap:8px}",
"#thf .thf-ws{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border-radius:999px;background:#fdeef4;border:2px solid #f5c9db;color:var(--petal-dark);font-weight:800;font-size:.9rem;text-decoration:none;animation:thfnudge 3.4s ease-in-out infinite}",
"#thf .thf-ws svg{width:20px;height:20px;flex:none}",
"@keyframes thfnudge{0%,68%,100%{transform:none}73%{transform:rotate(-1.6deg) scale(1.03)}78%{transform:rotate(1.6deg) scale(1.03)}83%{transform:rotate(-1deg)}88%{transform:none}}",
"#thf .thf-tbn{min-height:44px;padding:0 18px;border-radius:999px;background:#eef6f0;border:2px solid var(--line);font-weight:800;font-size:.85rem;color:var(--leaf-dark)}",
"#thf .thf-juz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-self:stretch}",
"#thf .thf-jz{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:58px;border-radius:14px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 0 var(--line);padding:4px}",
"#thf .thf-jz strong{font-family:var(--fd);font-size:1rem;line-height:1.1}",
"#thf .thf-jz span{display:flex;align-items:center;gap:3px;font-size:.72rem;font-weight:800;color:var(--muted)}",
"#thf .thf-jz.thf-sel{background:var(--leaf-soft);border-color:var(--leaf)}",
"#thf .thf-jz.thf-sel span{color:var(--leaf-dark)}",
"#thf .thf-jz.thf-lock{background:#fbf6f8}",
"#thf .thf-jz.thf-lock span{color:var(--petal-dark)}",
"#thf .thf-jz.thf-soon{background:#f4f6f5;box-shadow:none;border-style:dashed}",
"#thf .thf-jz.thf-soon strong{color:var(--muted)}",
"#thf .thf-stbg{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;overflow:hidden}",
"#thf .thf-stbg svg{width:100%;height:100%}",
"#thf .thf-stm{position:relative;align-items:center;gap:10px;padding-bottom:8px}",
"#thf .thf-sttop{align-self:stretch;display:flex;justify-content:space-between;align-items:center}",
"#thf .thf-logo{display:inline-flex;align-items:center;gap:8px;background:#ffffff;border-radius:999px;padding:6px 16px 6px 10px;box-shadow:0 4px 12px rgba(31,58,44,.12);font-family:var(--fd);font-weight:800;font-size:1.25rem;color:var(--leaf-dark)}",
"#thf .thf-logo svg{width:34px;height:26px}",
"#thf .thf-gear{width:46px;height:46px;border-radius:50%;background:#ffffff;box-shadow:0 4px 12px rgba(31,58,44,.12);display:grid;place-items:center}",
"#thf .thf-gear svg{width:28px;height:28px}",
"#thf .thf-title{position:relative;display:flex;flex-direction:column;align-items:center;margin-top:2px}",
"#thf .thf-title h1{display:flex;flex-direction:column;align-items:center;background:#4caf6e;border-radius:44px;padding:8px 26px 14px;box-shadow:0 6px 0 #2f8f5b,inset 0 -6px 0 rgba(0,0,0,.08);line-height:.95;margin:0}",
"#thf .thf-t1{font-family:var(--fd);font-weight:800;font-size:2.6rem;color:#ffffff;text-shadow:0 3px 0 #2f8f5b}",
"#thf .thf-t2{font-family:var(--fd);font-weight:800;font-size:3rem;color:#ffe066;text-shadow:0 3px 0 #1f6e43,0 -1px 0 #1f6e43,2px 0 0 #1f6e43,-2px 0 0 #1f6e43}",
"#thf .thf-rib{margin-top:-8px;background:#fff6dd;border:2px solid #f3e1b0;border-radius:18px;padding:8px 18px;max-width:300px;text-align:center;font-weight:800;font-size:.88rem;line-height:1.3;color:#3d4a3f;box-shadow:0 4px 10px rgba(31,58,44,.1)}",
"#thf .thf-ray{position:absolute;top:18px;width:30px;height:30px;background:radial-gradient(circle,#f6c445 0 3px,transparent 4px) 0 50%/10px 10px repeat-x;opacity:.9}",
"#thf .thf-ray::before,#thf .thf-ray::after{content:\"\";position:absolute;width:18px;height:7px;border-radius:6px;background:#f6c445}",
"#thf .thf-ray::before{top:2px;left:4px;transform:rotate(-35deg)}",
"#thf .thf-ray::after{top:18px;left:0;transform:rotate(10deg)}",
"#thf .thf-ray{background:none}",
"#thf .thf-rl{left:-42px;transform:scaleX(1)}",
"#thf .thf-rr{right:-42px;transform:scaleX(-1)}",
"#thf .thf-meja{width:100%;max-width:330px;height:auto;margin-top:-2px}",
"#thf .thf-stcard{align-self:stretch;background:rgba(255,255,255,.95);border-radius:26px;box-shadow:0 8px 22px rgba(31,58,44,.12);padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px;margin-top:-14px}",
"#thf .thf-stcard h3{display:flex;align-items:center;justify-content:center;gap:6px;font-size:1.15rem;color:var(--leaf-dark)}",
"#thf .thf-stcard h3 svg{width:28px;height:28px}",
"#thf .thf-kid2{display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:4px 20px 4px 14px;border-radius:999px;border:2px solid;font-family:var(--fd);font-weight:800;font-size:1.2rem}",
"#thf .thf-kid2 svg{width:24px;height:24px;flex:none}",
"#thf .thf-kid2.thf-sel{outline:3px solid var(--leaf);outline-offset:2px}",
"#thf .thf-or{text-align:center;font-weight:800;font-size:.88rem;color:var(--muted)}",
"#thf .thf-inbox{display:flex;align-items:center;gap:10px;min-height:54px;border-radius:999px;border:2px solid #cfe2d6;background:#ffffff;padding:4px 18px}",
"#thf .thf-inbox svg{width:22px;height:22px;flex:none}",
"#thf .thf-inbox input{flex:1;min-width:0;border:0;outline:none;background:none;font-weight:800;font-size:1.05rem;color:var(--ink);-webkit-user-select:text;user-select:text;padding:0;box-shadow:none}",
"#thf .thf-inbox:focus-within{border-color:var(--leaf)}",
"#thf .thf-ctaw{position:relative;display:flex;align-items:center;justify-content:center;width:100%;margin-top:4px}",
"#thf .thf-cta{display:flex;align-items:center;gap:14px;min-height:76px;padding:8px 18px 8px 34px;border-radius:999px;background:linear-gradient(180deg,#f78bb0,#e14d80);color:#ffffff;font-family:var(--fd);font-weight:800;font-size:1.55rem;line-height:1.05;box-shadow:0 7px 0 #b8396a,0 10px 22px rgba(225,77,128,.35);border:4px solid #ffd3e3;animation:thfpulse 1.8s infinite;max-width:280px;text-align:center}",
"#thf .thf-cta i{width:42px;height:42px;border-radius:50%;background:#ffffff;display:grid;place-items:center;flex:none}",
"#thf .thf-cta i svg{width:24px;height:24px}",
"#thf .thf-ray2{position:absolute;top:50%;width:34px;height:40px}",
"#thf .thf-ray2::before,#thf .thf-ray2::after{content:\"\";position:absolute;width:22px;height:9px;border-radius:6px;background:#f6c445}",
"#thf .thf-ray2::before{top:0;transform:rotate(-30deg)}",
"#thf .thf-ray2::after{top:22px;transform:rotate(15deg)}",
"#thf .thf-rl2{left:8px;transform:translateY(-50%)}",
"#thf .thf-rr2{right:8px;transform:translateY(-50%) scaleX(-1)}",
"#thf .thf-site{display:flex;align-items:center;gap:10px;font-weight:800;color:var(--leaf-dark);margin-top:4px}",
"#thf .thf-site span{width:70px;height:2px;background:#8fcf9f;border-radius:2px}",
"#thf .thf-stnav{align-self:stretch;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:rgba(255,253,244,.96);border-radius:24px;box-shadow:0 8px 22px rgba(31,58,44,.12);padding:10px 4px;margin-top:2px}",
"#thf .thf-stnav a,#thf .thf-stnav button{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;color:var(--leaf-dark);padding:4px 2px;min-height:72px;justify-content:center;border-left:2px solid #eee7cf}",
"#thf .thf-stnav>:first-child{border-left:0}",
"#thf .thf-stnav svg{width:38px;height:38px}",
"#thf .thf-stnav b{font-size:.78rem;font-weight:800;line-height:1.15;text-align:center}",
"@media (max-height:700px){#thf .thf-meja{max-width:250px}#thf .thf-t1{font-size:2.2rem}#thf .thf-t2{font-size:2.5rem}}",
"#thf .thf-popc>svg.thf-popic{width:40px;height:52px}",
"#thf .thf-wa{background:#25a35a;box-shadow:0 5px 0 #1b7a43;color:#fff}",
"#thf .thf-tg{background:#3a9fd8;box-shadow:0 5px 0 #2a78a6;color:#fff}",
"#thf a.thf-go.thf-wa,#thf a.thf-go.thf-tg{color:#fff}",
"#thf .thf-pop.thf-up{align-items:flex-end;padding:0;background:rgba(31,58,44,.28)}",
"#thf .thf-pop.thf-up .thf-popc{max-width:540px;border-radius:26px 26px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));animation:thfnaik .55s ease-out;box-shadow:0 -8px 24px rgba(31,58,44,.18)}",
"@keyframes thfnaik{from{transform:translateY(100%)}to{transform:none}}",
"#thf button.thf-ws{cursor:pointer}",
"#thf .thf-stbtns{display:flex;gap:8px}",
"#thf .thf-info svg{width:30px;height:30px}",
"#thf .thf-infonav{margin-top:4px;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;background:none;box-shadow:none;padding:0}",
"#thf .thf-infonav a,#thf .thf-infonav button{border:2px solid var(--line)!important;border-radius:18px;background:#ffffff;box-shadow:0 4px 0 var(--line);min-height:96px}",
"#thf .thf-infonav b{font-size:.9rem}",
"#thf .thf-mode .thf-cnt{display:block;font-style:normal;margin-top:3px;font-weight:800;color:var(--leaf-dark);font-size:.8rem}",
"#thf .thf-mode.thf-lockc .thf-cnt{color:var(--petal-dark)}",
"#thf .thf-soft{background:#e3f5e9;border-color:#a9dbbb;box-shadow:0 5px 0 #a9dbbb;color:var(--leaf-dark)}",
"#thf .thf-mode.thf-wide{grid-column:1/-1;flex-direction:row;justify-content:flex-start;text-align:left;gap:12px;min-height:0;padding:14px 16px;background:linear-gradient(135deg,#fff8e6,#ffffff)}",
"#thf .thf-mode.thf-wide .thf-wtx{display:flex;text-align:left;align-items:flex-start;flex-direction:column;gap:2px}",
"#thf .thf-mode.thf-wide .thf-wtx strong{font-size:1.08rem}",
"#thf .thf-mode.thf-wide svg{flex-shrink:0}",
"#thf .thf-sref{margin:6px 0 2px;text-align:center;font-size:.85rem;font-weight:700;color:#6b7a66}",
"#thf #thf-materi small{display:block;font-size:.68rem;opacity:.8}",
"#thf .thf-atrw{margin-top:14px;padding-top:10px;border-top:1px dashed #cfe0d3;font-size:.78rem;color:#7d8a7a}",
"#thf .thf-atrw h3.thf-atr{font-size:.85rem;color:#7d8a7a;margin:0 0 4px;cursor:default;user-select:none}",
"#thf .thf-atrw .thf-list li{font-size:.78rem;line-height:1.45}",
"#thf .thf-share{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px auto 0}",
"#thf .thf-hpl{display:flex;flex-direction:column;gap:8px;margin:10px 0}",
"#thf .thf-tbl{width:100%;border-collapse:separate;border-spacing:0;margin:8px 0 14px;font-size:.84rem;line-height:1.3}",
"#thf .thf-tbl th,#thf .thf-tbl td{padding:8px 6px;border-bottom:1px solid #e3efe6;text-align:center;vertical-align:middle}",
"#thf .thf-tbl tbody th{text-align:left;font-weight:700;color:#3d5a45;width:30%}",
"#thf .thf-tbl thead th{font-size:.9rem;font-weight:800;color:#3d5a45;border-bottom:2px solid #d5e8dc}",
"#thf .thf-tbl .thf-ti{background:#f3ecfb;color:#4d3a6b;font-weight:700}",
"#thf .thf-tbl thead .thf-ti{border-radius:12px 12px 0 0;color:#6b4fa0}",
"#thf .thf-tbl thead .thf-ti small{display:block;font-size:.66rem;font-weight:700;opacity:.8}",
"#thf .thf-tbl tbody tr:last-child .thf-ti{border-radius:0 0 12px 12px;border-bottom:0}",
"#thf .thf-tbl tbody tr:last-child th,#thf .thf-tbl tbody tr:last-child td{border-bottom:0}",
"#thf .thf-tbl em{display:block;font-size:.72rem;font-weight:600;opacity:.8}",
"#thf .thf-tlock svg{opacity:.45}",
"#thf #thf-ll{width:100%;margin-top:10px}",
"#thf .thf-pad{padding-bottom:300px}",
"#thf .thf-nsoal{display:flex;align-items:center;gap:8px;margin:0 0 12px;flex-wrap:wrap}",
"#thf .thf-nsoal>span{font-weight:800;color:#3d5a45;font-size:.9rem;margin-right:2px}",
"#thf .thf-ns{display:inline-flex;align-items:center;gap:4px;min-width:58px;min-height:44px;justify-content:center;padding:6px 14px;border-radius:14px;border:2px solid #d5e8dc;background:#fff;color:#3d5a45;font:800 1rem Nunito,sans-serif;box-shadow:0 3px 0 #d5e8dc;cursor:pointer}",
"#thf .thf-ns.thf-sel{background:#2f7d4a;border-color:#2f7d4a;color:#fff;box-shadow:0 3px 0 #1e5a33}",
"#thf .thf-ns.thf-nsl{color:#8a9a8c;background:#f6faf7}",
"#thf .thf-ns .thf-lk{width:14px;height:14px}",
"#thf .thf-mode.thf-lk-teman{border-color:#cfe9d6}",
"#thf .thf-mode.thf-lk-intensif{border-color:#e2d6f3}",
"#thf .thf-tbl{font-size:.76rem}",
"#thf .thf-tbl th,#thf .thf-tbl td{padding:7px 4px}",
"#thf .thf-tbl tbody th{width:28%}",
"#thf .thf-tbl .thf-th{background:#eaf7ee;color:#2b6b42;font-weight:700}",
"#thf .thf-tbl thead .thf-th{border-radius:12px 12px 0 0;color:#2f7d4a}",
"#thf .thf-tbl thead .thf-th small{display:block;font-size:.62rem;opacity:.8}",
"#thf .thf-tbl tbody tr:last-child .thf-th{border-radius:0 0 12px 12px}",
"#thf .thf-tbl td svg{width:16px;height:16px;vertical-align:middle}",
"#thf .thf-tkode{margin:12px 0 4px;padding-top:10px;border-top:1px dashed #cfe0d3}",
"#thf .thf-tkode .thf-inw{width:100%;margin:6px 0 8px;text-align:center}",
"#thf .thf-mode.thf-lockc.thf-lk-teman{background:#f4fbf6}",
"#thf .thf-mode.thf-lockc.thf-lk-teman .thf-cnt{color:#2f7d4a}",
"#thf .thf-mode.thf-lockc.thf-lk-intensif{background:#f8f4fd}",
"#thf .thf-mode.thf-lockc.thf-lk-intensif .thf-cnt{color:#6b4fa0}",
"#thf .thf-mode strong .thf-lk{display:inline-block;width:16px;height:16px;margin:0 0 0 4px;vertical-align:-1px}",
"#thf .thf-tbl td svg{display:block;margin:0 auto}",
"#thf .thf-tbl td .thf-tlock{display:block}",
"#thf a.thf-ibtn,#thf button.thf-ibtn{display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:6px 20px 6px 12px;margin:4px 0 12px;border-radius:999px;background:linear-gradient(135deg,#9b7bd4,#7e57c2);color:#fff;font-weight:800;font-size:.95rem;text-decoration:none;box-shadow:0 4px 0 #5e3f9a;animation:thfnudge 3.2s ease-in-out infinite}",
"#thf .thf-ibtn svg{width:22px;height:22px;flex:none}",
"#thf .thf-nsoal{margin-top:4px}",
"#thf .thf-fab{position:absolute;right:14px;bottom:168px;z-index:6;width:64px;height:64px;border-radius:50%;border:0;background:linear-gradient(145deg,#9b7bd4,#7e57c2);box-shadow:0 5px 0 #5e3f9a,0 8px 18px rgba(94,63,154,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;color:#fff;cursor:pointer;animation:thfpulse 3.5s ease-in-out infinite}",
"#thf .thf-fab svg{width:26px;height:26px}",
"#thf .thf-fab span{font:800 .62rem Nunito,sans-serif;line-height:1;margin-top:1px}",
"@keyframes thfpulse{0%,80%,100%{transform:none}88%{transform:scale(1.07)}}",
"#thf .thf-coba{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 14px;border-radius:16px;background:#fff8e6;border:2px solid #f5dc9a;color:#5b4a1f;font-size:.82rem;line-height:1.35}",
"#thf .thf-coba b{display:block;font-size:.9rem}",
"#thf .thf-coba svg{width:22px;height:34px;flex:none}",
"#thf .thf-grp{grid-column:1/-1;margin:8px 2px -2px;font:800 .95rem Nunito,sans-serif;color:#3d5a45}",
"#thf .thf-grpu{color:#6b4fa0;font-weight:700;font-size:.85rem}",
"#thf .thf-akses{margin:4px 0 6px;font-size:.84rem;line-height:1.45;color:#3d5a45}",
"#thf .thf-akses p{margin:0 0 6px}",
"#thf .thf-akses svg{width:16px;height:16px;vertical-align:-3px}",
"#thf .thf-akses p:last-child svg{width:14px;height:20px;vertical-align:-4px}",
"#thf .thf-tcoba{display:inline-block;padding:2px 8px;border-radius:999px;background:#fff3d6;color:#8a6a12;font-weight:800;font-size:.72rem}",
"#thf .thf-akses svg{display:inline-block;margin:0 2px 0 0}",
"#thf .thf-grpg{color:#2f7d4a;font-weight:700;font-size:.85rem}",
"#thf .thf-cnt:empty{display:none}",
"#thf .thf-smat{width:100%;display:flex;align-items:center;gap:10px;justify-content:flex-start;margin:0 0 12px;min-height:56px;padding:8px 14px;border-radius:16px;background:#fff4e6;border:2px solid #f3d2a8;box-shadow:0 4px 0 #f3d2a8;text-align:left;cursor:pointer}",
"#thf .thf-smat svg{width:28px;height:28px;flex:none}",
"#thf .thf-smat span{display:flex;flex-direction:column}",
"#thf .thf-smat small{font-size:.72rem;color:#8a6a3a;font-weight:700}",
"#thf .thf-smat strong{font-size:1rem;color:#4a3315}",
"#thf .thf-tjhl{color:#c2255c;background:#ffe1ec;border-radius:8px;padding:0 4px}",
"#thf .thf-tjbab{display:flex;flex-direction:column;gap:10px;margin:10px 0 14px}",
"#thf .thf-tjb{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:18px;background:#fff;border:2px solid #e3efe6;box-shadow:0 4px 0 #d5e8dc;cursor:pointer;min-height:64px}",
"#thf .thf-tjb svg{width:26px;height:40px;flex:none}",
"#thf .thf-tjb span{display:flex;flex-direction:column;gap:2px}",
"#thf .thf-tjb b{font-size:1rem;color:#2b4a35}",
"#thf .thf-tjb small{font-size:.78rem;color:#6b7a66;line-height:1.3}",
"#thf .thf-tjh{margin:4px 0 10px;color:#2b4a35}",
"#thf .thf-tjc{margin-bottom:12px;text-align:left}",
"#thf .thf-tjc h3{margin:0 0 4px;color:#6b4fa0;font-size:1.1rem}",
"#thf .thf-tjc p{margin:0 0 6px;line-height:1.45}",
"#thf .thf-tjhf span{font-weight:700;color:#6b7a66}",
"#thf .thf-tjhf b{font-size:1.25rem}",
"#thf .thf-tjcara{font-weight:800;color:#2f7d4a}",
"#thf .thf-tjex{background:#f7fbf8;border-radius:14px;padding:8px 12px;margin:6px 0;text-align:right}",
"#thf .thf-tjex .thf-ar{font-size:1.35rem;line-height:2.1}",
"#thf .thf-tjex small{display:block;text-align:left;color:#6b7a66;font-weight:700}",
"#thf button.thf-ibtn{border:0;cursor:pointer;font-family:inherit}",
"#thf .thf-jz.thf-lock{background:#f8f4fd}",
"#thf .thf-jz.thf-lock span{color:#6b4fa0}",
"#thf .thf-infonav button{font:inherit;cursor:pointer}",
"#thf button.thf-intb{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;border:0;cursor:pointer;padding:3px 12px 3px 8px;min-height:30px;border-radius:999px;background:linear-gradient(135deg,#9b7bd4,#7e57c2);color:#fff;font:800 .8rem Nunito,sans-serif;box-shadow:0 3px 0 #5e3f9a;animation:thfnudge 3.2s ease-in-out infinite}",
"#thf .thf-intb svg{width:14px;height:14px}",
""
].join("\n");hd.appendChild(st);
})();
(function(){
/* =================== DATA GAME ===================
   SURAH   : teks ayat Al-Mudatsir s/d An-Nas (Tanzil). JANGAN diubah manual.
   EXTRA   : nama, arti, dan jumlah ayat surat 58-73. Teksnya diunduh dari alquran.cloud
             saat pertama dibuka (butuh internet sekali), lalu disimpan di HP.
   GROUPS  : kelompok ayat mirip Juz 30: [nomor surat, nomor ayat, jumlah kata awal yang sama].
   KOSA    : kosakata [kata persis dari mushaf, arti, surat, ayat].
   SOAL    : soal per latihan. Gratis dibatasi per hari, Intensif tanpa batas.
   HARIAN  : soal Kuis Harian (sekali sehari).  KUIS_INTENSIF: soal Kuis Intensif (sekali sehari).
   SETORAN_GRATIS : surat yang bisa disetor tanpa Paket Intensif.
   KODE_AKSES     : kode yang membuka Paket Intensif (huruf besar/kecil dan spasi diabaikan).
   URL_INTENSIF : WhatsApp Paket Intensif.  URL_SALURAN_WA / URL_TELEGRAM : tombol Gabung Teman Hurufa.
   MURATTAL       : false = murattal dinonaktifkan.
   HALAMAN_PENUH  : true = sembunyikan template Blogger, hanya game yang tampil.
=================================================== */
var SURAH=[
{"n":114,"id":"An-Nas","ar":"الناس","arti":"Manusia","g":6231,"a":[
"قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
"مَلِكِ النَّاسِ",
"إِلَٰهِ النَّاسِ",
"مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
"الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
"مِنَ الْجِنَّةِ وَالنَّاسِ"]},
{"n":113,"id":"Al-Falaq","ar":"الفلق","arti":"Waktu Subuh","g":6226,"a":[
"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
"مِنْ شَرِّ مَا خَلَقَ",
"وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ",
"وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
"وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ"]},
{"n":112,"id":"Al-Ikhlas","ar":"الإخلاص","arti":"Memurnikan Keesaan Allah","g":6222,"a":[
"قُلْ هُوَ اللَّهُ أَحَدٌ",
"اللَّهُ الصَّمَدُ",
"لَمْ يَلِدْ وَلَمْ يُولَدْ",
"وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"]},
{"n":111,"id":"Al-Lahab","ar":"المسد","arti":"Api yang Bergejolak","g":6217,"a":[
"تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ",
"مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ",
"سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ",
"وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ",
"فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ"]},
{"n":110,"id":"An-Nashr","ar":"النصر","arti":"Pertolongan","g":6214,"a":[
"إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ",
"وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا",
"فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا"]},
{"n":109,"id":"Al-Kafirun","ar":"الكافرون","arti":"Orang-orang Kafir","g":6208,"a":[
"قُلْ يَا أَيُّهَا الْكَافِرُونَ",
"لَا أَعْبُدُ مَا تَعْبُدُونَ",
"وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ",
"وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ",
"وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ",
"لَكُمْ دِينُكُمْ وَلِيَ دِينِ"]},
{"n":108,"id":"Al-Kautsar","ar":"الكوثر","arti":"Nikmat yang Banyak","g":6205,"a":[
"إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
"فَصَلِّ لِرَبِّكَ وَانْحَرْ",
"إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ"]},
{"n":107,"id":"Al-Ma'un","ar":"الماعون","arti":"Barang Berguna","g":6198,"a":[
"أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ",
"فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ",
"وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ",
"فَوَيْلٌ لِلْمُصَلِّينَ",
"الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ",
"الَّذِينَ هُمْ يُرَاءُونَ",
"وَيَمْنَعُونَ الْمَاعُونَ"]},
{"n":106,"id":"Quraisy","ar":"قريش","arti":"Suku Quraisy","g":6194,"a":[
"لِإِيلَافِ قُرَيْشٍ",
"إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ",
"فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ",
"الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ"]},
{"n":105,"id":"Al-Fil","ar":"الفيل","arti":"Gajah","g":6189,"a":[
"أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ",
"أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ",
"وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ",
"تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ",
"فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ"]},
{"n":104,"id":"Al-Humazah","ar":"الهمزة","arti":"Pengumpat","g":6180,"a":[
"وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ",
"الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ",
"يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ",
"كَلَّا ۖ لَيُنْبَذَنَّ فِي الْحُطَمَةِ",
"وَمَا أَدْرَاكَ مَا الْحُطَمَةُ",
"نَارُ اللَّهِ الْمُوقَدَةُ",
"الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ",
"إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ",
"فِي عَمَدٍ مُمَدَّدَةٍ"]},
{"n":103,"id":"Al-'Ashr","ar":"العصر","arti":"Masa","g":6177,"a":[
"وَالْعَصْرِ",
"إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
"إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ"]},
{"n":102,"id":"At-Takatsur","ar":"التكاثر","arti":"Bermegah-megahan","g":6169,"a":[
"أَلْهَاكُمُ التَّكَاثُرُ",
"حَتَّىٰ زُرْتُمُ الْمَقَابِرَ",
"كَلَّا سَوْفَ تَعْلَمُونَ",
"ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ",
"كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ",
"لَتَرَوُنَّ الْجَحِيمَ",
"ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ",
"ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ"]},
{"n":101,"id":"Al-Qari'ah","ar":"القارعة","arti":"Hari Kiamat","g":6158,"a":[
"الْقَارِعَةُ",
"مَا الْقَارِعَةُ",
"وَمَا أَدْرَاكَ مَا الْقَارِعَةُ",
"يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ",
"وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ",
"فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ",
"فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ",
"وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ",
"فَأُمُّهُ هَاوِيَةٌ",
"وَمَا أَدْرَاكَ مَا هِيَهْ",
"نَارٌ حَامِيَةٌ"]},
{"n":100,"id":"Al-'Adiyat","ar":"العاديات","arti":"Yang Berlari Kencang","g":6147,"a":[
"وَالْعَادِيَاتِ ضَبْحًا",
"فَالْمُورِيَاتِ قَدْحًا",
"فَالْمُغِيرَاتِ صُبْحًا",
"فَأَثَرْنَ بِهِ نَقْعًا",
"فَوَسَطْنَ بِهِ جَمْعًا",
"إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ",
"وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ",
"وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ",
"أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ",
"وَحُصِّلَ مَا فِي الصُّدُورِ",
"إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ"]},
{"n":99,"id":"Az-Zalzalah","ar":"الزلزلة","arti":"Guncangan","g":6139,"a":[
"إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا",
"وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا",
"وَقَالَ الْإِنْسَانُ مَا لَهَا",
"يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا",
"بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا",
"يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ",
"فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ",
"وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ"]},
{"n":98,"id":"Al-Bayyinah","ar":"البينة","arti":"Bukti Nyata","g":6131,"a":[
"لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ",
"رَسُولٌ مِنَ اللَّهِ يَتْلُو صُحُفًا مُطَهَّرَةً",
"فِيهَا كُتُبٌ قَيِّمَةٌ",
"وَمَا تَفَرَّقَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ",
"وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ",
"إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا ۚ أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ",
"إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ",
"جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۖ رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ"]},
{"n":97,"id":"Al-Qadr","ar":"القدر","arti":"Kemuliaan","g":6126,"a":[
"إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ",
"وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ",
"لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ",
"تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ",
"سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ"]},
{"n":96,"id":"Al-'Alaq","ar":"العلق","arti":"Segumpal Darah","g":6107,"a":[
"اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
"خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ",
"اقْرَأْ وَرَبُّكَ الْأَكْرَمُ",
"الَّذِي عَلَّمَ بِالْقَلَمِ",
"عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ",
"كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغَىٰ",
"أَنْ رَآهُ اسْتَغْنَىٰ",
"إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ",
"أَرَأَيْتَ الَّذِي يَنْهَىٰ",
"عَبْدًا إِذَا صَلَّىٰ",
"أَرَأَيْتَ إِنْ كَانَ عَلَى الْهُدَىٰ",
"أَوْ أَمَرَ بِالتَّقْوَىٰ",
"أَرَأَيْتَ إِنْ كَذَّبَ وَتَوَلَّىٰ",
"أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَىٰ",
"كَلَّا لَئِنْ لَمْ يَنْتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ",
"نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ",
"فَلْيَدْعُ نَادِيَهُ",
"سَنَدْعُ الزَّبَانِيَةَ",
"كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ"]},
{"n":95,"id":"At-Tin","ar":"التين","arti":"Buah Tin","g":6099,"a":[
"وَالتِّينِ وَالزَّيْتُونِ",
"وَطُورِ سِينِينَ",
"وَهَٰذَا الْبَلَدِ الْأَمِينِ",
"لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ",
"ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ",
"إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ",
"فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ",
"أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ"]},
{"n":94,"id":"Al-Insyirah","ar":"الشرح","arti":"Lapang","g":6091,"a":[
"أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ",
"وَوَضَعْنَا عَنْكَ وِزْرَكَ",
"الَّذِي أَنْقَضَ ظَهْرَكَ",
"وَرَفَعْنَا لَكَ ذِكْرَكَ",
"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
"إِنَّ مَعَ الْعُسْرِ يُسْرًا",
"فَإِذَا فَرَغْتَ فَانْصَبْ",
"وَإِلَىٰ رَبِّكَ فَارْغَبْ"]},
{"n":93,"id":"Adh-Dhuha","ar":"الضحى","arti":"Waktu Dhuha","g":6080,"a":[
"وَالضُّحَىٰ",
"وَاللَّيْلِ إِذَا سَجَىٰ",
"مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ",
"وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَىٰ",
"وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
"أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ",
"وَوَجَدَكَ ضَالًّا فَهَدَىٰ",
"وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ",
"فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ",
"وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ",
"وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ"]},
{"n":92,"id":"Al-Lail","ar":"الليل","arti":"Malam","g":6059,"a":[
"وَاللَّيْلِ إِذَا يَغْشَىٰ",
"وَالنَّهَارِ إِذَا تَجَلَّىٰ",
"وَمَا خَلَقَ الذَّكَرَ وَالْأُنْثَىٰ",
"إِنَّ سَعْيَكُمْ لَشَتَّىٰ",
"فَأَمَّا مَنْ أَعْطَىٰ وَاتَّقَىٰ",
"وَصَدَّقَ بِالْحُسْنَىٰ",
"فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ",
"وَأَمَّا مَنْ بَخِلَ وَاسْتَغْنَىٰ",
"وَكَذَّبَ بِالْحُسْنَىٰ",
"فَسَنُيَسِّرُهُ لِلْعُسْرَىٰ",
"وَمَا يُغْنِي عَنْهُ مَالُهُ إِذَا تَرَدَّىٰ",
"إِنَّ عَلَيْنَا لَلْهُدَىٰ",
"وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَىٰ",
"فَأَنْذَرْتُكُمْ نَارًا تَلَظَّىٰ",
"لَا يَصْلَاهَا إِلَّا الْأَشْقَى",
"الَّذِي كَذَّبَ وَتَوَلَّىٰ",
"وَسَيُجَنَّبُهَا الْأَتْقَى",
"الَّذِي يُؤْتِي مَالَهُ يَتَزَكَّىٰ",
"وَمَا لِأَحَدٍ عِنْدَهُ مِنْ نِعْمَةٍ تُجْزَىٰ",
"إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ",
"وَلَسَوْفَ يَرْضَىٰ"]},
{"n":91,"id":"Asy-Syams","ar":"الشمس","arti":"Matahari","g":6044,"a":[
"وَالشَّمْسِ وَضُحَاهَا",
"وَالْقَمَرِ إِذَا تَلَاهَا",
"وَالنَّهَارِ إِذَا جَلَّاهَا",
"وَاللَّيْلِ إِذَا يَغْشَاهَا",
"وَالسَّمَاءِ وَمَا بَنَاهَا",
"وَالْأَرْضِ وَمَا طَحَاهَا",
"وَنَفْسٍ وَمَا سَوَّاهَا",
"فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا",
"قَدْ أَفْلَحَ مَنْ زَكَّاهَا",
"وَقَدْ خَابَ مَنْ دَسَّاهَا",
"كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا",
"إِذِ انْبَعَثَ أَشْقَاهَا",
"فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا",
"فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُمْ بِذَنْبِهِمْ فَسَوَّاهَا",
"وَلَا يَخَافُ عُقْبَاهَا"]},
{"n":90,"id":"Al-Balad","ar":"البلد","arti":"Negeri","g":6024,"a":[
"لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ",
"وَأَنْتَ حِلٌّ بِهَٰذَا الْبَلَدِ",
"وَوَالِدٍ وَمَا وَلَدَ",
"لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي كَبَدٍ",
"أَيَحْسَبُ أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ",
"يَقُولُ أَهْلَكْتُ مَالًا لُبَدًا",
"أَيَحْسَبُ أَنْ لَمْ يَرَهُ أَحَدٌ",
"أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ",
"وَلِسَانًا وَشَفَتَيْنِ",
"وَهَدَيْنَاهُ النَّجْدَيْنِ",
"فَلَا اقْتَحَمَ الْعَقَبَةَ",
"وَمَا أَدْرَاكَ مَا الْعَقَبَةُ",
"فَكُّ رَقَبَةٍ",
"أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ",
"يَتِيمًا ذَا مَقْرَبَةٍ",
"أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ",
"ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ",
"أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ",
"وَالَّذِينَ كَفَرُوا بِآيَاتِنَا هُمْ أَصْحَابُ الْمَشْأَمَةِ",
"عَلَيْهِمْ نَارٌ مُؤْصَدَةٌ"]},
{"n":89,"id":"Al-Fajr","ar":"الفجر","arti":"Fajar","g":5994,"a":[
"وَالْفَجْرِ",
"وَلَيَالٍ عَشْرٍ",
"وَالشَّفْعِ وَالْوَتْرِ",
"وَاللَّيْلِ إِذَا يَسْرِ",
"هَلْ فِي ذَٰلِكَ قَسَمٌ لِذِي حِجْرٍ",
"أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ",
"إِرَمَ ذَاتِ الْعِمَادِ",
"الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ",
"وَثَمُودَ الَّذِينَ جَابُوا الصَّخْرَ بِالْوَادِ",
"وَفِرْعَوْنَ ذِي الْأَوْتَادِ",
"الَّذِينَ طَغَوْا فِي الْبِلَادِ",
"فَأَكْثَرُوا فِيهَا الْفَسَادَ",
"فَصَبَّ عَلَيْهِمْ رَبُّكَ سَوْطَ عَذَابٍ",
"إِنَّ رَبَّكَ لَبِالْمِرْصَادِ",
"فَأَمَّا الْإِنْسَانُ إِذَا مَا ابْتَلَاهُ رَبُّهُ فَأَكْرَمَهُ وَنَعَّمَهُ فَيَقُولُ رَبِّي أَكْرَمَنِ",
"وَأَمَّا إِذَا مَا ابْتَلَاهُ فَقَدَرَ عَلَيْهِ رِزْقَهُ فَيَقُولُ رَبِّي أَهَانَنِ",
"كَلَّا ۖ بَلْ لَا تُكْرِمُونَ الْيَتِيمَ",
"وَلَا تَحَاضُّونَ عَلَىٰ طَعَامِ الْمِسْكِينِ",
"وَتَأْكُلُونَ التُّرَاثَ أَكْلًا لَمًّا",
"وَتُحِبُّونَ الْمَالَ حُبًّا جَمًّا",
"كَلَّا إِذَا دُكَّتِ الْأَرْضُ دَكًّا دَكًّا",
"وَجَاءَ رَبُّكَ وَالْمَلَكُ صَفًّا صَفًّا",
"وَجِيءَ يَوْمَئِذٍ بِجَهَنَّمَ ۚ يَوْمَئِذٍ يَتَذَكَّرُ الْإِنْسَانُ وَأَنَّىٰ لَهُ الذِّكْرَىٰ",
"يَقُولُ يَا لَيْتَنِي قَدَّمْتُ لِحَيَاتِي",
"فَيَوْمَئِذٍ لَا يُعَذِّبُ عَذَابَهُ أَحَدٌ",
"وَلَا يُوثِقُ وَثَاقَهُ أَحَدٌ",
"يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ",
"ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَرْضِيَّةً",
"فَادْخُلِي فِي عِبَادِي",
"وَادْخُلِي جَنَّتِي"]},
{"n":88,"id":"Al-Ghasyiyah","ar":"الغاشية","arti":"Hari Pembalasan","g":5968,"a":[
"هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ",
"وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ",
"عَامِلَةٌ نَاصِبَةٌ",
"تَصْلَىٰ نَارًا حَامِيَةً",
"تُسْقَىٰ مِنْ عَيْنٍ آنِيَةٍ",
"لَيْسَ لَهُمْ طَعَامٌ إِلَّا مِنْ ضَرِيعٍ",
"لَا يُسْمِنُ وَلَا يُغْنِي مِنْ جُوعٍ",
"وُجُوهٌ يَوْمَئِذٍ نَاعِمَةٌ",
"لِسَعْيِهَا رَاضِيَةٌ",
"فِي جَنَّةٍ عَالِيَةٍ",
"لَا تَسْمَعُ فِيهَا لَاغِيَةً",
"فِيهَا عَيْنٌ جَارِيَةٌ",
"فِيهَا سُرُرٌ مَرْفُوعَةٌ",
"وَأَكْوَابٌ مَوْضُوعَةٌ",
"وَنَمَارِقُ مَصْفُوفَةٌ",
"وَزَرَابِيُّ مَبْثُوثَةٌ",
"أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ",
"وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ",
"وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ",
"وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ",
"فَذَكِّرْ إِنَّمَا أَنْتَ مُذَكِّرٌ",
"لَسْتَ عَلَيْهِمْ بِمُصَيْطِرٍ",
"إِلَّا مَنْ تَوَلَّىٰ وَكَفَرَ",
"فَيُعَذِّبُهُ اللَّهُ الْعَذَابَ الْأَكْبَرَ",
"إِنَّ إِلَيْنَا إِيَابَهُمْ",
"ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُمْ"]},
{"n":87,"id":"Al-A'la","ar":"الأعلى","arti":"Yang Mahatinggi","g":5949,"a":[
"سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى",
"الَّذِي خَلَقَ فَسَوَّىٰ",
"وَالَّذِي قَدَّرَ فَهَدَىٰ",
"وَالَّذِي أَخْرَجَ الْمَرْعَىٰ",
"فَجَعَلَهُ غُثَاءً أَحْوَىٰ",
"سَنُقْرِئُكَ فَلَا تَنْسَىٰ",
"إِلَّا مَا شَاءَ اللَّهُ ۚ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ",
"وَنُيَسِّرُكَ لِلْيُسْرَىٰ",
"فَذَكِّرْ إِنْ نَفَعَتِ الذِّكْرَىٰ",
"سَيَذَّكَّرُ مَنْ يَخْشَىٰ",
"وَيَتَجَنَّبُهَا الْأَشْقَى",
"الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ",
"ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ",
"قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ",
"وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ",
"بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا",
"وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ",
"إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ",
"صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ"]},
{"n":86,"id":"Ath-Thariq","ar":"الطارق","arti":"Yang Datang Malam Hari","g":5932,"a":[
"وَالسَّمَاءِ وَالطَّارِقِ",
"وَمَا أَدْرَاكَ مَا الطَّارِقُ",
"النَّجْمُ الثَّاقِبُ",
"إِنْ كُلُّ نَفْسٍ لَمَّا عَلَيْهَا حَافِظٌ",
"فَلْيَنْظُرِ الْإِنْسَانُ مِمَّ خُلِقَ",
"خُلِقَ مِنْ مَاءٍ دَافِقٍ",
"يَخْرُجُ مِنْ بَيْنِ الصُّلْبِ وَالتَّرَائِبِ",
"إِنَّهُ عَلَىٰ رَجْعِهِ لَقَادِرٌ",
"يَوْمَ تُبْلَى السَّرَائِرُ",
"فَمَا لَهُ مِنْ قُوَّةٍ وَلَا نَاصِرٍ",
"وَالسَّمَاءِ ذَاتِ الرَّجْعِ",
"وَالْأَرْضِ ذَاتِ الصَّدْعِ",
"إِنَّهُ لَقَوْلٌ فَصْلٌ",
"وَمَا هُوَ بِالْهَزْلِ",
"إِنَّهُمْ يَكِيدُونَ كَيْدًا",
"وَأَكِيدُ كَيْدًا",
"فَمَهِّلِ الْكَافِرِينَ أَمْهِلْهُمْ رُوَيْدًا"]},
{"n":85,"id":"Al-Buruj","ar":"البروج","arti":"Gugusan Bintang","g":5910,"a":[
"وَالسَّمَاءِ ذَاتِ الْبُرُوجِ",
"وَالْيَوْمِ الْمَوْعُودِ",
"وَشَاهِدٍ وَمَشْهُودٍ",
"قُتِلَ أَصْحَابُ الْأُخْدُودِ",
"النَّارِ ذَاتِ الْوَقُودِ",
"إِذْ هُمْ عَلَيْهَا قُعُودٌ",
"وَهُمْ عَلَىٰ مَا يَفْعَلُونَ بِالْمُؤْمِنِينَ شُهُودٌ",
"وَمَا نَقَمُوا مِنْهُمْ إِلَّا أَنْ يُؤْمِنُوا بِاللَّهِ الْعَزِيزِ الْحَمِيدِ",
"الَّذِي لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ۚ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ",
"إِنَّ الَّذِينَ فَتَنُوا الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ ثُمَّ لَمْ يَتُوبُوا فَلَهُمْ عَذَابُ جَهَنَّمَ وَلَهُمْ عَذَابُ الْحَرِيقِ",
"إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ۚ ذَٰلِكَ الْفَوْزُ الْكَبِيرُ",
"إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌ",
"إِنَّهُ هُوَ يُبْدِئُ وَيُعِيدُ",
"وَهُوَ الْغَفُورُ الْوَدُودُ",
"ذُو الْعَرْشِ الْمَجِيدُ",
"فَعَّالٌ لِمَا يُرِيدُ",
"هَلْ أَتَاكَ حَدِيثُ الْجُنُودِ",
"فِرْعَوْنَ وَثَمُودَ",
"بَلِ الَّذِينَ كَفَرُوا فِي تَكْذِيبٍ",
"وَاللَّهُ مِنْ وَرَائِهِمْ مُحِيطٌ",
"بَلْ هُوَ قُرْآنٌ مَجِيدٌ",
"فِي لَوْحٍ مَحْفُوظٍ"]},
{"n":84,"id":"Al-Insyiqaq","ar":"الانشقاق","arti":"Terbelah","g":5885,"a":[
"إِذَا السَّمَاءُ انْشَقَّتْ",
"وَأَذِنَتْ لِرَبِّهَا وَحُقَّتْ",
"وَإِذَا الْأَرْضُ مُدَّتْ",
"وَأَلْقَتْ مَا فِيهَا وَتَخَلَّتْ",
"وَأَذِنَتْ لِرَبِّهَا وَحُقَّتْ",
"يَا أَيُّهَا الْإِنْسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ",
"فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ",
"فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا",
"وَيَنْقَلِبُ إِلَىٰ أَهْلِهِ مَسْرُورًا",
"وَأَمَّا مَنْ أُوتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ",
"فَسَوْفَ يَدْعُو ثُبُورًا",
"وَيَصْلَىٰ سَعِيرًا",
"إِنَّهُ كَانَ فِي أَهْلِهِ مَسْرُورًا",
"إِنَّهُ ظَنَّ أَنْ لَنْ يَحُورَ",
"بَلَىٰ إِنَّ رَبَّهُ كَانَ بِهِ بَصِيرًا",
"فَلَا أُقْسِمُ بِالشَّفَقِ",
"وَاللَّيْلِ وَمَا وَسَقَ",
"وَالْقَمَرِ إِذَا اتَّسَقَ",
"لَتَرْكَبُنَّ طَبَقًا عَنْ طَبَقٍ",
"فَمَا لَهُمْ لَا يُؤْمِنُونَ",
"وَإِذَا قُرِئَ عَلَيْهِمُ الْقُرْآنُ لَا يَسْجُدُونَ",
"بَلِ الَّذِينَ كَفَرُوا يُكَذِّبُونَ",
"وَاللَّهُ أَعْلَمُ بِمَا يُوعُونَ",
"فَبَشِّرْهُمْ بِعَذَابٍ أَلِيمٍ",
"إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ"]},
{"n":83,"id":"Al-Muthaffifin","ar":"المطففين","arti":"Orang yang Curang","g":5849,"a":[
"وَيْلٌ لِلْمُطَفِّفِينَ",
"الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ",
"وَإِذَا كَالُوهُمْ أَوْ وَزَنُوهُمْ يُخْسِرُونَ",
"أَلَا يَظُنُّ أُولَٰئِكَ أَنَّهُمْ مَبْعُوثُونَ",
"لِيَوْمٍ عَظِيمٍ",
"يَوْمَ يَقُومُ النَّاسُ لِرَبِّ الْعَالَمِينَ",
"كَلَّا إِنَّ كِتَابَ الْفُجَّارِ لَفِي سِجِّينٍ",
"وَمَا أَدْرَاكَ مَا سِجِّينٌ",
"كِتَابٌ مَرْقُومٌ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"الَّذِينَ يُكَذِّبُونَ بِيَوْمِ الدِّينِ",
"وَمَا يُكَذِّبُ بِهِ إِلَّا كُلُّ مُعْتَدٍ أَثِيمٍ",
"إِذَا تُتْلَىٰ عَلَيْهِ آيَاتُنَا قَالَ أَسَاطِيرُ الْأَوَّلِينَ",
"كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِمْ مَا كَانُوا يَكْسِبُونَ",
"كَلَّا إِنَّهُمْ عَنْ رَبِّهِمْ يَوْمَئِذٍ لَمَحْجُوبُونَ",
"ثُمَّ إِنَّهُمْ لَصَالُو الْجَحِيمِ",
"ثُمَّ يُقَالُ هَٰذَا الَّذِي كُنْتُمْ بِهِ تُكَذِّبُونَ",
"كَلَّا إِنَّ كِتَابَ الْأَبْرَارِ لَفِي عِلِّيِّينَ",
"وَمَا أَدْرَاكَ مَا عِلِّيُّونَ",
"كِتَابٌ مَرْقُومٌ",
"يَشْهَدُهُ الْمُقَرَّبُونَ",
"إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ",
"عَلَى الْأَرَائِكِ يَنْظُرُونَ",
"تَعْرِفُ فِي وُجُوهِهِمْ نَضْرَةَ النَّعِيمِ",
"يُسْقَوْنَ مِنْ رَحِيقٍ مَخْتُومٍ",
"خِتَامُهُ مِسْكٌ ۚ وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ",
"وَمِزَاجُهُ مِنْ تَسْنِيمٍ",
"عَيْنًا يَشْرَبُ بِهَا الْمُقَرَّبُونَ",
"إِنَّ الَّذِينَ أَجْرَمُوا كَانُوا مِنَ الَّذِينَ آمَنُوا يَضْحَكُونَ",
"وَإِذَا مَرُّوا بِهِمْ يَتَغَامَزُونَ",
"وَإِذَا انْقَلَبُوا إِلَىٰ أَهْلِهِمُ انْقَلَبُوا فَكِهِينَ",
"وَإِذَا رَأَوْهُمْ قَالُوا إِنَّ هَٰؤُلَاءِ لَضَالُّونَ",
"وَمَا أُرْسِلُوا عَلَيْهِمْ حَافِظِينَ",
"فَالْيَوْمَ الَّذِينَ آمَنُوا مِنَ الْكُفَّارِ يَضْحَكُونَ",
"عَلَى الْأَرَائِكِ يَنْظُرُونَ",
"هَلْ ثُوِّبَ الْكُفَّارُ مَا كَانُوا يَفْعَلُونَ"]},
{"n":82,"id":"Al-Infithar","ar":"الانفطار","arti":"Terbelah","g":5830,"a":[
"إِذَا السَّمَاءُ انْفَطَرَتْ",
"وَإِذَا الْكَوَاكِبُ انْتَثَرَتْ",
"وَإِذَا الْبِحَارُ فُجِّرَتْ",
"وَإِذَا الْقُبُورُ بُعْثِرَتْ",
"عَلِمَتْ نَفْسٌ مَا قَدَّمَتْ وَأَخَّرَتْ",
"يَا أَيُّهَا الْإِنْسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ",
"الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ",
"فِي أَيِّ صُورَةٍ مَا شَاءَ رَكَّبَكَ",
"كَلَّا بَلْ تُكَذِّبُونَ بِالدِّينِ",
"وَإِنَّ عَلَيْكُمْ لَحَافِظِينَ",
"كِرَامًا كَاتِبِينَ",
"يَعْلَمُونَ مَا تَفْعَلُونَ",
"إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ",
"وَإِنَّ الْفُجَّارَ لَفِي جَحِيمٍ",
"يَصْلَوْنَهَا يَوْمَ الدِّينِ",
"وَمَا هُمْ عَنْهَا بِغَائِبِينَ",
"وَمَا أَدْرَاكَ مَا يَوْمُ الدِّينِ",
"ثُمَّ مَا أَدْرَاكَ مَا يَوْمُ الدِّينِ",
"يَوْمَ لَا تَمْلِكُ نَفْسٌ لِنَفْسٍ شَيْئًا ۖ وَالْأَمْرُ يَوْمَئِذٍ لِلَّهِ"]},
{"n":81,"id":"At-Takwir","ar":"التكوير","arti":"Menggulung","g":5801,"a":[
"إِذَا الشَّمْسُ كُوِّرَتْ",
"وَإِذَا النُّجُومُ انْكَدَرَتْ",
"وَإِذَا الْجِبَالُ سُيِّرَتْ",
"وَإِذَا الْعِشَارُ عُطِّلَتْ",
"وَإِذَا الْوُحُوشُ حُشِرَتْ",
"وَإِذَا الْبِحَارُ سُجِّرَتْ",
"وَإِذَا النُّفُوسُ زُوِّجَتْ",
"وَإِذَا الْمَوْءُودَةُ سُئِلَتْ",
"بِأَيِّ ذَنْبٍ قُتِلَتْ",
"وَإِذَا الصُّحُفُ نُشِرَتْ",
"وَإِذَا السَّمَاءُ كُشِطَتْ",
"وَإِذَا الْجَحِيمُ سُعِّرَتْ",
"وَإِذَا الْجَنَّةُ أُزْلِفَتْ",
"عَلِمَتْ نَفْسٌ مَا أَحْضَرَتْ",
"فَلَا أُقْسِمُ بِالْخُنَّسِ",
"الْجَوَارِ الْكُنَّسِ",
"وَاللَّيْلِ إِذَا عَسْعَسَ",
"وَالصُّبْحِ إِذَا تَنَفَّسَ",
"إِنَّهُ لَقَوْلُ رَسُولٍ كَرِيمٍ",
"ذِي قُوَّةٍ عِنْدَ ذِي الْعَرْشِ مَكِينٍ",
"مُطَاعٍ ثَمَّ أَمِينٍ",
"وَمَا صَاحِبُكُمْ بِمَجْنُونٍ",
"وَلَقَدْ رَآهُ بِالْأُفُقِ الْمُبِينِ",
"وَمَا هُوَ عَلَى الْغَيْبِ بِضَنِينٍ",
"وَمَا هُوَ بِقَوْلِ شَيْطَانٍ رَجِيمٍ",
"فَأَيْنَ تَذْهَبُونَ",
"إِنْ هُوَ إِلَّا ذِكْرٌ لِلْعَالَمِينَ",
"لِمَنْ شَاءَ مِنْكُمْ أَنْ يَسْتَقِيمَ",
"وَمَا تَشَاءُونَ إِلَّا أَنْ يَشَاءَ اللَّهُ رَبُّ الْعَالَمِينَ"]},
{"n":80,"id":"'Abasa","ar":"عبس","arti":"Bermuka Masam","g":5759,"a":[
"عَبَسَ وَتَوَلَّىٰ",
"أَنْ جَاءَهُ الْأَعْمَىٰ",
"وَمَا يُدْرِيكَ لَعَلَّهُ يَزَّكَّىٰ",
"أَوْ يَذَّكَّرُ فَتَنْفَعَهُ الذِّكْرَىٰ",
"أَمَّا مَنِ اسْتَغْنَىٰ",
"فَأَنْتَ لَهُ تَصَدَّىٰ",
"وَمَا عَلَيْكَ أَلَّا يَزَّكَّىٰ",
"وَأَمَّا مَنْ جَاءَكَ يَسْعَىٰ",
"وَهُوَ يَخْشَىٰ",
"فَأَنْتَ عَنْهُ تَلَهَّىٰ",
"كَلَّا إِنَّهَا تَذْكِرَةٌ",
"فَمَنْ شَاءَ ذَكَرَهُ",
"فِي صُحُفٍ مُكَرَّمَةٍ",
"مَرْفُوعَةٍ مُطَهَّرَةٍ",
"بِأَيْدِي سَفَرَةٍ",
"كِرَامٍ بَرَرَةٍ",
"قُتِلَ الْإِنْسَانُ مَا أَكْفَرَهُ",
"مِنْ أَيِّ شَيْءٍ خَلَقَهُ",
"مِنْ نُطْفَةٍ خَلَقَهُ فَقَدَّرَهُ",
"ثُمَّ السَّبِيلَ يَسَّرَهُ",
"ثُمَّ أَمَاتَهُ فَأَقْبَرَهُ",
"ثُمَّ إِذَا شَاءَ أَنْشَرَهُ",
"كَلَّا لَمَّا يَقْضِ مَا أَمَرَهُ",
"فَلْيَنْظُرِ الْإِنْسَانُ إِلَىٰ طَعَامِهِ",
"أَنَّا صَبَبْنَا الْمَاءَ صَبًّا",
"ثُمَّ شَقَقْنَا الْأَرْضَ شَقًّا",
"فَأَنْبَتْنَا فِيهَا حَبًّا",
"وَعِنَبًا وَقَضْبًا",
"وَزَيْتُونًا وَنَخْلًا",
"وَحَدَائِقَ غُلْبًا",
"وَفَاكِهَةً وَأَبًّا",
"مَتَاعًا لَكُمْ وَلِأَنْعَامِكُمْ",
"فَإِذَا جَاءَتِ الصَّاخَّةُ",
"يَوْمَ يَفِرُّ الْمَرْءُ مِنْ أَخِيهِ",
"وَأُمِّهِ وَأَبِيهِ",
"وَصَاحِبَتِهِ وَبَنِيهِ",
"لِكُلِّ امْرِئٍ مِنْهُمْ يَوْمَئِذٍ شَأْنٌ يُغْنِيهِ",
"وُجُوهٌ يَوْمَئِذٍ مُسْفِرَةٌ",
"ضَاحِكَةٌ مُسْتَبْشِرَةٌ",
"وَوُجُوهٌ يَوْمَئِذٍ عَلَيْهَا غَبَرَةٌ",
"تَرْهَقُهَا قَتَرَةٌ",
"أُولَٰئِكَ هُمُ الْكَفَرَةُ الْفَجَرَةُ"]},
{"n":79,"id":"An-Nazi'at","ar":"النازعات","arti":"Yang Mencabut","g":5713,"a":[
"وَالنَّازِعَاتِ غَرْقًا",
"وَالنَّاشِطَاتِ نَشْطًا",
"وَالسَّابِحَاتِ سَبْحًا",
"فَالسَّابِقَاتِ سَبْقًا",
"فَالْمُدَبِّرَاتِ أَمْرًا",
"يَوْمَ تَرْجُفُ الرَّاجِفَةُ",
"تَتْبَعُهَا الرَّادِفَةُ",
"قُلُوبٌ يَوْمَئِذٍ وَاجِفَةٌ",
"أَبْصَارُهَا خَاشِعَةٌ",
"يَقُولُونَ أَإِنَّا لَمَرْدُودُونَ فِي الْحَافِرَةِ",
"أَإِذَا كُنَّا عِظَامًا نَخِرَةً",
"قَالُوا تِلْكَ إِذًا كَرَّةٌ خَاسِرَةٌ",
"فَإِنَّمَا هِيَ زَجْرَةٌ وَاحِدَةٌ",
"فَإِذَا هُمْ بِالسَّاهِرَةِ",
"هَلْ أَتَاكَ حَدِيثُ مُوسَىٰ",
"إِذْ نَادَاهُ رَبُّهُ بِالْوَادِ الْمُقَدَّسِ طُوًى",
"اذْهَبْ إِلَىٰ فِرْعَوْنَ إِنَّهُ طَغَىٰ",
"فَقُلْ هَلْ لَكَ إِلَىٰ أَنْ تَزَكَّىٰ",
"وَأَهْدِيَكَ إِلَىٰ رَبِّكَ فَتَخْشَىٰ",
"فَأَرَاهُ الْآيَةَ الْكُبْرَىٰ",
"فَكَذَّبَ وَعَصَىٰ",
"ثُمَّ أَدْبَرَ يَسْعَىٰ",
"فَحَشَرَ فَنَادَىٰ",
"فَقَالَ أَنَا رَبُّكُمُ الْأَعْلَىٰ",
"فَأَخَذَهُ اللَّهُ نَكَالَ الْآخِرَةِ وَالْأُولَىٰ",
"إِنَّ فِي ذَٰلِكَ لَعِبْرَةً لِمَنْ يَخْشَىٰ",
"أَأَنْتُمْ أَشَدُّ خَلْقًا أَمِ السَّمَاءُ ۚ بَنَاهَا",
"رَفَعَ سَمْكَهَا فَسَوَّاهَا",
"وَأَغْطَشَ لَيْلَهَا وَأَخْرَجَ ضُحَاهَا",
"وَالْأَرْضَ بَعْدَ ذَٰلِكَ دَحَاهَا",
"أَخْرَجَ مِنْهَا مَاءَهَا وَمَرْعَاهَا",
"وَالْجِبَالَ أَرْسَاهَا",
"مَتَاعًا لَكُمْ وَلِأَنْعَامِكُمْ",
"فَإِذَا جَاءَتِ الطَّامَّةُ الْكُبْرَىٰ",
"يَوْمَ يَتَذَكَّرُ الْإِنْسَانُ مَا سَعَىٰ",
"وَبُرِّزَتِ الْجَحِيمُ لِمَنْ يَرَىٰ",
"فَأَمَّا مَنْ طَغَىٰ",
"وَآثَرَ الْحَيَاةَ الدُّنْيَا",
"فَإِنَّ الْجَحِيمَ هِيَ الْمَأْوَىٰ",
"وَأَمَّا مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الْهَوَىٰ",
"فَإِنَّ الْجَنَّةَ هِيَ الْمَأْوَىٰ",
"يَسْأَلُونَكَ عَنِ السَّاعَةِ أَيَّانَ مُرْسَاهَا",
"فِيمَ أَنْتَ مِنْ ذِكْرَاهَا",
"إِلَىٰ رَبِّكَ مُنْتَهَاهَا",
"إِنَّمَا أَنْتَ مُنْذِرُ مَنْ يَخْشَاهَا",
"كَأَنَّهُمْ يَوْمَ يَرَوْنَهَا لَمْ يَلْبَثُوا إِلَّا عَشِيَّةً أَوْ ضُحَاهَا"]},
{"n":78,"id":"An-Naba'","ar":"النبأ","arti":"Berita Besar","g":5673,"a":[
"عَمَّ يَتَسَاءَلُونَ",
"عَنِ النَّبَإِ الْعَظِيمِ",
"الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ",
"كَلَّا سَيَعْلَمُونَ",
"ثُمَّ كَلَّا سَيَعْلَمُونَ",
"أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا",
"وَالْجِبَالَ أَوْتَادًا",
"وَخَلَقْنَاكُمْ أَزْوَاجًا",
"وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا",
"وَجَعَلْنَا اللَّيْلَ لِبَاسًا",
"وَجَعَلْنَا النَّهَارَ مَعَاشًا",
"وَبَنَيْنَا فَوْقَكُمْ سَبْعًا شِدَادًا",
"وَجَعَلْنَا سِرَاجًا وَهَّاجًا",
"وَأَنْزَلْنَا مِنَ الْمُعْصِرَاتِ مَاءً ثَجَّاجًا",
"لِنُخْرِجَ بِهِ حَبًّا وَنَبَاتًا",
"وَجَنَّاتٍ أَلْفَافًا",
"إِنَّ يَوْمَ الْفَصْلِ كَانَ مِيقَاتًا",
"يَوْمَ يُنْفَخُ فِي الصُّورِ فَتَأْتُونَ أَفْوَاجًا",
"وَفُتِحَتِ السَّمَاءُ فَكَانَتْ أَبْوَابًا",
"وَسُيِّرَتِ الْجِبَالُ فَكَانَتْ سَرَابًا",
"إِنَّ جَهَنَّمَ كَانَتْ مِرْصَادًا",
"لِلطَّاغِينَ مَآبًا",
"لَابِثِينَ فِيهَا أَحْقَابًا",
"لَا يَذُوقُونَ فِيهَا بَرْدًا وَلَا شَرَابًا",
"إِلَّا حَمِيمًا وَغَسَّاقًا",
"جَزَاءً وِفَاقًا",
"إِنَّهُمْ كَانُوا لَا يَرْجُونَ حِسَابًا",
"وَكَذَّبُوا بِآيَاتِنَا كِذَّابًا",
"وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ كِتَابًا",
"فَذُوقُوا فَلَنْ نَزِيدَكُمْ إِلَّا عَذَابًا",
"إِنَّ لِلْمُتَّقِينَ مَفَازًا",
"حَدَائِقَ وَأَعْنَابًا",
"وَكَوَاعِبَ أَتْرَابًا",
"وَكَأْسًا دِهَاقًا",
"لَا يَسْمَعُونَ فِيهَا لَغْوًا وَلَا كِذَّابًا",
"جَزَاءً مِنْ رَبِّكَ عَطَاءً حِسَابًا",
"رَبِّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا الرَّحْمَٰنِ ۖ لَا يَمْلِكُونَ مِنْهُ خِطَابًا",
"يَوْمَ يَقُومُ الرُّوحُ وَالْمَلَائِكَةُ صَفًّا ۖ لَا يَتَكَلَّمُونَ إِلَّا مَنْ أَذِنَ لَهُ الرَّحْمَٰنُ وَقَالَ صَوَابًا",
"ذَٰلِكَ الْيَوْمُ الْحَقُّ ۖ فَمَنْ شَاءَ اتَّخَذَ إِلَىٰ رَبِّهِ مَآبًا",
"إِنَّا أَنْذَرْنَاكُمْ عَذَابًا قَرِيبًا يَوْمَ يَنْظُرُ الْمَرْءُ مَا قَدَّمَتْ يَدَاهُ وَيَقُولُ الْكَافِرُ يَا لَيْتَنِي كُنْتُ تُرَابًا"]},
{"n":77,"id":"Al-Mursalat","ar":"المرسلات","arti":"Yang Diutus","g":5623,"a":[
"وَالْمُرْسَلَاتِ عُرْفًا",
"فَالْعَاصِفَاتِ عَصْفًا",
"وَالنَّاشِرَاتِ نَشْرًا",
"فَالْفَارِقَاتِ فَرْقًا",
"فَالْمُلْقِيَاتِ ذِكْرًا",
"عُذْرًا أَوْ نُذْرًا",
"إِنَّمَا تُوعَدُونَ لَوَاقِعٌ",
"فَإِذَا النُّجُومُ طُمِسَتْ",
"وَإِذَا السَّمَاءُ فُرِجَتْ",
"وَإِذَا الْجِبَالُ نُسِفَتْ",
"وَإِذَا الرُّسُلُ أُقِّتَتْ",
"لِأَيِّ يَوْمٍ أُجِّلَتْ",
"لِيَوْمِ الْفَصْلِ",
"وَمَا أَدْرَاكَ مَا يَوْمُ الْفَصْلِ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"أَلَمْ نُهْلِكِ الْأَوَّلِينَ",
"ثُمَّ نُتْبِعُهُمُ الْآخِرِينَ",
"كَذَٰلِكَ نَفْعَلُ بِالْمُجْرِمِينَ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"أَلَمْ نَخْلُقْكُمْ مِنْ مَاءٍ مَهِينٍ",
"فَجَعَلْنَاهُ فِي قَرَارٍ مَكِينٍ",
"إِلَىٰ قَدَرٍ مَعْلُومٍ",
"فَقَدَرْنَا فَنِعْمَ الْقَادِرُونَ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"أَلَمْ نَجْعَلِ الْأَرْضَ كِفَاتًا",
"أَحْيَاءً وَأَمْوَاتًا",
"وَجَعَلْنَا فِيهَا رَوَاسِيَ شَامِخَاتٍ وَأَسْقَيْنَاكُمْ مَاءً فُرَاتًا",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"انْطَلِقُوا إِلَىٰ مَا كُنْتُمْ بِهِ تُكَذِّبُونَ",
"انْطَلِقُوا إِلَىٰ ظِلٍّ ذِي ثَلَاثِ شُعَبٍ",
"لَا ظَلِيلٍ وَلَا يُغْنِي مِنَ اللَّهَبِ",
"إِنَّهَا تَرْمِي بِشَرَرٍ كَالْقَصْرِ",
"كَأَنَّهُ جِمَالَتٌ صُفْرٌ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"هَٰذَا يَوْمُ لَا يَنْطِقُونَ",
"وَلَا يُؤْذَنُ لَهُمْ فَيَعْتَذِرُونَ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"هَٰذَا يَوْمُ الْفَصْلِ ۖ جَمَعْنَاكُمْ وَالْأَوَّلِينَ",
"فَإِنْ كَانَ لَكُمْ كَيْدٌ فَكِيدُونِ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"إِنَّ الْمُتَّقِينَ فِي ظِلَالٍ وَعُيُونٍ",
"وَفَوَاكِهَ مِمَّا يَشْتَهُونَ",
"كُلُوا وَاشْرَبُوا هَنِيئًا بِمَا كُنْتُمْ تَعْمَلُونَ",
"إِنَّا كَذَٰلِكَ نَجْزِي الْمُحْسِنِينَ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"كُلُوا وَتَمَتَّعُوا قَلِيلًا إِنَّكُمْ مُجْرِمُونَ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"وَإِذَا قِيلَ لَهُمُ ارْكَعُوا لَا يَرْكَعُونَ",
"وَيْلٌ يَوْمَئِذٍ لِلْمُكَذِّبِينَ",
"فَبِأَيِّ حَدِيثٍ بَعْدَهُ يُؤْمِنُونَ"]},
{"n":76,"id":"Al-Insan","ar":"الإنسان","arti":"Manusia","g":5592,"a":[
"هَلْ أَتَىٰ عَلَى الْإِنْسَانِ حِينٌ مِنَ الدَّهْرِ لَمْ يَكُنْ شَيْئًا مَذْكُورًا",
"إِنَّا خَلَقْنَا الْإِنْسَانَ مِنْ نُطْفَةٍ أَمْشَاجٍ نَبْتَلِيهِ فَجَعَلْنَاهُ سَمِيعًا بَصِيرًا",
"إِنَّا هَدَيْنَاهُ السَّبِيلَ إِمَّا شَاكِرًا وَإِمَّا كَفُورًا",
"إِنَّا أَعْتَدْنَا لِلْكَافِرِينَ سَلَاسِلَ وَأَغْلَالًا وَسَعِيرًا",
"إِنَّ الْأَبْرَارَ يَشْرَبُونَ مِنْ كَأْسٍ كَانَ مِزَاجُهَا كَافُورًا",
"عَيْنًا يَشْرَبُ بِهَا عِبَادُ اللَّهِ يُفَجِّرُونَهَا تَفْجِيرًا",
"يُوفُونَ بِالنَّذْرِ وَيَخَافُونَ يَوْمًا كَانَ شَرُّهُ مُسْتَطِيرًا",
"وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا وَأَسِيرًا",
"إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنْكُمْ جَزَاءً وَلَا شُكُورًا",
"إِنَّا نَخَافُ مِنْ رَبِّنَا يَوْمًا عَبُوسًا قَمْطَرِيرًا",
"فَوَقَاهُمُ اللَّهُ شَرَّ ذَٰلِكَ الْيَوْمِ وَلَقَّاهُمْ نَضْرَةً وَسُرُورًا",
"وَجَزَاهُمْ بِمَا صَبَرُوا جَنَّةً وَحَرِيرًا",
"مُتَّكِئِينَ فِيهَا عَلَى الْأَرَائِكِ ۖ لَا يَرَوْنَ فِيهَا شَمْسًا وَلَا زَمْهَرِيرًا",
"وَدَانِيَةً عَلَيْهِمْ ظِلَالُهَا وَذُلِّلَتْ قُطُوفُهَا تَذْلِيلًا",
"وَيُطَافُ عَلَيْهِمْ بِآنِيَةٍ مِنْ فِضَّةٍ وَأَكْوَابٍ كَانَتْ قَوَارِيرَا",
"قَوَارِيرَ مِنْ فِضَّةٍ قَدَّرُوهَا تَقْدِيرًا",
"وَيُسْقَوْنَ فِيهَا كَأْسًا كَانَ مِزَاجُهَا زَنْجَبِيلًا",
"عَيْنًا فِيهَا تُسَمَّىٰ سَلْسَبِيلًا",
"وَيَطُوفُ عَلَيْهِمْ وِلْدَانٌ مُخَلَّدُونَ إِذَا رَأَيْتَهُمْ حَسِبْتَهُمْ لُؤْلُؤًا مَنْثُورًا",
"وَإِذَا رَأَيْتَ ثَمَّ رَأَيْتَ نَعِيمًا وَمُلْكًا كَبِيرًا",
"عَالِيَهُمْ ثِيَابُ سُنْدُسٍ خُضْرٌ وَإِسْتَبْرَقٌ ۖ وَحُلُّوا أَسَاوِرَ مِنْ فِضَّةٍ وَسَقَاهُمْ رَبُّهُمْ شَرَابًا طَهُورًا",
"إِنَّ هَٰذَا كَانَ لَكُمْ جَزَاءً وَكَانَ سَعْيُكُمْ مَشْكُورًا",
"إِنَّا نَحْنُ نَزَّلْنَا عَلَيْكَ الْقُرْآنَ تَنْزِيلًا",
"فَاصْبِرْ لِحُكْمِ رَبِّكَ وَلَا تُطِعْ مِنْهُمْ آثِمًا أَوْ كَفُورًا",
"وَاذْكُرِ اسْمَ رَبِّكَ بُكْرَةً وَأَصِيلًا",
"وَمِنَ اللَّيْلِ فَاسْجُدْ لَهُ وَسَبِّحْهُ لَيْلًا طَوِيلًا",
"إِنَّ هَٰؤُلَاءِ يُحِبُّونَ الْعَاجِلَةَ وَيَذَرُونَ وَرَاءَهُمْ يَوْمًا ثَقِيلًا",
"نَحْنُ خَلَقْنَاهُمْ وَشَدَدْنَا أَسْرَهُمْ ۖ وَإِذَا شِئْنَا بَدَّلْنَا أَمْثَالَهُمْ تَبْدِيلًا",
"إِنَّ هَٰذِهِ تَذْكِرَةٌ ۖ فَمَنْ شَاءَ اتَّخَذَ إِلَىٰ رَبِّهِ سَبِيلًا",
"وَمَا تَشَاءُونَ إِلَّا أَنْ يَشَاءَ اللَّهُ ۚ إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا",
"يُدْخِلُ مَنْ يَشَاءُ فِي رَحْمَتِهِ ۚ وَالظَّالِمِينَ أَعَدَّ لَهُمْ عَذَابًا أَلِيمًا"]},
{"n":75,"id":"Al-Qiyamah","ar":"القيامة","arti":"Hari Kiamat","g":5552,"a":[
"لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ",
"وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ",
"أَيَحْسَبُ الْإِنْسَانُ أَلَّنْ نَجْمَعَ عِظَامَهُ",
"بَلَىٰ قَادِرِينَ عَلَىٰ أَنْ نُسَوِّيَ بَنَانَهُ",
"بَلْ يُرِيدُ الْإِنْسَانُ لِيَفْجُرَ أَمَامَهُ",
"يَسْأَلُ أَيَّانَ يَوْمُ الْقِيَامَةِ",
"فَإِذَا بَرِقَ الْبَصَرُ",
"وَخَسَفَ الْقَمَرُ",
"وَجُمِعَ الشَّمْسُ وَالْقَمَرُ",
"يَقُولُ الْإِنْسَانُ يَوْمَئِذٍ أَيْنَ الْمَفَرُّ",
"كَلَّا لَا وَزَرَ",
"إِلَىٰ رَبِّكَ يَوْمَئِذٍ الْمُسْتَقَرُّ",
"يُنَبَّأُ الْإِنْسَانُ يَوْمَئِذٍ بِمَا قَدَّمَ وَأَخَّرَ",
"بَلِ الْإِنْسَانُ عَلَىٰ نَفْسِهِ بَصِيرَةٌ",
"وَلَوْ أَلْقَىٰ مَعَاذِيرَهُ",
"لَا تُحَرِّكْ بِهِ لِسَانَكَ لِتَعْجَلَ بِهِ",
"إِنَّ عَلَيْنَا جَمْعَهُ وَقُرْآنَهُ",
"فَإِذَا قَرَأْنَاهُ فَاتَّبِعْ قُرْآنَهُ",
"ثُمَّ إِنَّ عَلَيْنَا بَيَانَهُ",
"كَلَّا بَلْ تُحِبُّونَ الْعَاجِلَةَ",
"وَتَذَرُونَ الْآخِرَةَ",
"وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ",
"إِلَىٰ رَبِّهَا نَاظِرَةٌ",
"وَوُجُوهٌ يَوْمَئِذٍ بَاسِرَةٌ",
"تَظُنُّ أَنْ يُفْعَلَ بِهَا فَاقِرَةٌ",
"كَلَّا إِذَا بَلَغَتِ التَّرَاقِيَ",
"وَقِيلَ مَنْ ۜ رَاقٍ",
"وَظَنَّ أَنَّهُ الْفِرَاقُ",
"وَالْتَفَّتِ السَّاقُ بِالسَّاقِ",
"إِلَىٰ رَبِّكَ يَوْمَئِذٍ الْمَسَاقُ",
"فَلَا صَدَّقَ وَلَا صَلَّىٰ",
"وَلَٰكِنْ كَذَّبَ وَتَوَلَّىٰ",
"ثُمَّ ذَهَبَ إِلَىٰ أَهْلِهِ يَتَمَطَّىٰ",
"أَوْلَىٰ لَكَ فَأَوْلَىٰ",
"ثُمَّ أَوْلَىٰ لَكَ فَأَوْلَىٰ",
"أَيَحْسَبُ الْإِنْسَانُ أَنْ يُتْرَكَ سُدًى",
"أَلَمْ يَكُ نُطْفَةً مِنْ مَنِيٍّ يُمْنَىٰ",
"ثُمَّ كَانَ عَلَقَةً فَخَلَقَ فَسَوَّىٰ",
"فَجَعَلَ مِنْهُ الزَّوْجَيْنِ الذَّكَرَ وَالْأُنْثَىٰ",
"أَلَيْسَ ذَٰلِكَ بِقَادِرٍ عَلَىٰ أَنْ يُحْيِيَ الْمَوْتَىٰ"]},
{"n":74,"id":"Al-Mudatsir","ar":"المدثر","arti":"Orang yang Berselimut","g":5496,"a":[
"يَا أَيُّهَا الْمُدَّثِّرُ",
"قُمْ فَأَنْذِرْ",
"وَرَبَّكَ فَكَبِّرْ",
"وَثِيَابَكَ فَطَهِّرْ",
"وَالرُّجْزَ فَاهْجُرْ",
"وَلَا تَمْنُنْ تَسْتَكْثِرُ",
"وَلِرَبِّكَ فَاصْبِرْ",
"فَإِذَا نُقِرَ فِي النَّاقُورِ",
"فَذَٰلِكَ يَوْمَئِذٍ يَوْمٌ عَسِيرٌ",
"عَلَى الْكَافِرِينَ غَيْرُ يَسِيرٍ",
"ذَرْنِي وَمَنْ خَلَقْتُ وَحِيدًا",
"وَجَعَلْتُ لَهُ مَالًا مَمْدُودًا",
"وَبَنِينَ شُهُودًا",
"وَمَهَّدْتُ لَهُ تَمْهِيدًا",
"ثُمَّ يَطْمَعُ أَنْ أَزِيدَ",
"كَلَّا ۖ إِنَّهُ كَانَ لِآيَاتِنَا عَنِيدًا",
"سَأُرْهِقُهُ صَعُودًا",
"إِنَّهُ فَكَّرَ وَقَدَّرَ",
"فَقُتِلَ كَيْفَ قَدَّرَ",
"ثُمَّ قُتِلَ كَيْفَ قَدَّرَ",
"ثُمَّ نَظَرَ",
"ثُمَّ عَبَسَ وَبَسَرَ",
"ثُمَّ أَدْبَرَ وَاسْتَكْبَرَ",
"فَقَالَ إِنْ هَٰذَا إِلَّا سِحْرٌ يُؤْثَرُ",
"إِنْ هَٰذَا إِلَّا قَوْلُ الْبَشَرِ",
"سَأُصْلِيهِ سَقَرَ",
"وَمَا أَدْرَاكَ مَا سَقَرُ",
"لَا تُبْقِي وَلَا تَذَرُ",
"لَوَّاحَةٌ لِلْبَشَرِ",
"عَلَيْهَا تِسْعَةَ عَشَرَ",
"وَمَا جَعَلْنَا أَصْحَابَ النَّارِ إِلَّا مَلَائِكَةً ۙ وَمَا جَعَلْنَا عِدَّتَهُمْ إِلَّا فِتْنَةً لِلَّذِينَ كَفَرُوا لِيَسْتَيْقِنَ الَّذِينَ أُوتُوا الْكِتَابَ وَيَزْدَادَ الَّذِينَ آمَنُوا إِيمَانًا وَلَا يَرْتَابَ الَّذِينَ أُوتُوا الْكِتَابَ وَالْمُؤْمِنُونَ وَلِيَقُولَ الَّذِينَ فِي قُلُوبِهِمْ مَرَضٌ وَالْكَافِرُونَ مَاذَا أَرَادَ اللَّهُ بِهَٰذَا مَثَلًا كَذَٰلِكَ يُضِلُّ اللَّهُ مَنْ يَشَاءُ وَيَهْدِي مَنْ يَشَاءُ وَمَا يَعْلَمُ جُنُودَ رَبِّكَ إِلَّا هُوَ وَمَا هِيَ إِلَّا ذِكْرَىٰ لِلْبَشَرِ",
"كَلَّا وَالْقَمَرِ",
"وَاللَّيْلِ إِذْ أَدْبَرَ",
"وَالصُّبْحِ إِذَا أَسْفَرَ",
"إِنَّهَا لَإِحْدَى الْكُبَرِ",
"نَذِيرًا لِلْبَشَرِ",
"لِمَنْ شَاءَ مِنْكُمْ أَنْ يَتَقَدَّمَ أَوْ يَتَأَخَّرَ",
"كُلُّ نَفْسٍ بِمَا كَسَبَتْ رَهِينَةٌ",
"إِلَّا أَصْحَابَ الْيَمِينِ",
"فِي جَنَّاتٍ يَتَسَاءَلُونَ",
"عَنِ الْمُجْرِمِينَ",
"مَا سَلَكَكُمْ فِي سَقَرَ",
"قَالُوا لَمْ نَكُ مِنَ الْمُصَلِّينَ",
"وَلَمْ نَكُ نُطْعِمُ الْمِسْكِينَ",
"وَكُنَّا نَخُوضُ مَعَ الْخَائِضِينَ",
"وَكُنَّا نُكَذِّبُ بِيَوْمِ الدِّينِ",
"حَتَّىٰ أَتَانَا الْيَقِينُ",
"فَمَا تَنْفَعُهُمْ شَفَاعَةُ الشَّافِعِينَ",
"فَمَا لَهُمْ عَنِ التَّذْكِرَةِ مُعْرِضِينَ",
"كَأَنَّهُمْ حُمُرٌ مُسْتَنْفِرَةٌ",
"فَرَّتْ مِنْ قَسْوَرَةٍ",
"بَلْ يُرِيدُ كُلُّ امْرِئٍ مِنْهُمْ أَنْ يُؤْتَىٰ صُحُفًا مُنَشَّرَةً",
"كَلَّا ۖ بَلْ لَا يَخَافُونَ الْآخِرَةَ",
"كَلَّا إِنَّهُ تَذْكِرَةٌ",
"فَمَنْ شَاءَ ذَكَرَهُ",
"وَمَا يَذْكُرُونَ إِلَّا أَنْ يَشَاءَ اللَّهُ ۚ هُوَ أَهْلُ التَّقْوَىٰ وَأَهْلُ الْمَغْفِرَةِ"]}
];
var EXTRA={58:["Al-Mujadilah","Wanita yang Mengajukan Gugatan",22],59:["Al-Hasyr","Pengusiran",24],60:["Al-Mumtahanah","Wanita yang Diuji",13],61:["Ash-Shaff","Barisan",14],62:["Al-Jumu'ah","Hari Jumat",11],63:["Al-Munafiqun","Orang-Orang Munafik",11],64:["At-Taghabun","Hari Ditampakkan Kesalahan",18],65:["Ath-Thalaq","Talak",12],66:["At-Tahrim","Mengharamkan",12],67:["Al-Mulk","Kerajaan",30],68:["Al-Qalam","Pena",52],69:["Al-Haqqah","Hari Kiamat",52],70:["Al-Ma'arij","Tempat-Tempat Naik",44],71:["Nuh","Nabi Nuh",28],72:["Al-Jinn","Jin",28],73:["Al-Muzzammil","Orang yang Berselimut",20]};
var GROUPS=[
[[113,1,3],[114,1,3]],
[[86,2,3],[82,17,3],[83,8,3],[83,19,3],[90,12,3],[97,2,3],[101,3,3],[101,10,3],[104,5,3]],
[[82,1,2],[84,1,2]],
[[81,6,2],[82,3,2]],
[[81,14,2],[82,5,2]],
[[85,1,1],[86,1,1],[86,11,1],[91,5,1]],
[[79,15,3],[85,17,3],[88,1,3]],
[[79,34,2],[80,33,2]],
[[81,17,1],[84,17,1],[89,4,1],[91,4,1],[92,1,1],[93,2,1]],
[[80,38,2],[88,2,2],[88,8,2]],
[[78,4,1],[102,3,1],[96,6,1],[96,19,1],[104,4,1]],
[[78,5,2],[102,4,2]],
[[89,6,5],[105,1,5]],
[[84,25,5],[95,6,5],[103,3,5]],
[[85,11,5],[98,7,5]],
[[79,37,2],[92,5,2],[101,6,2]],
[[100,6,2],[103,2,2]],
[[90,4,4],[95,4,4]],
[[90,1,0],[90,2,0],[95,3,0]],
[[83,1,0],[104,1,0],[107,4,0]],
[[93,6,1],[94,1,1],[96,14,1],[105,2,1]],
[[97,1,1],[108,1,1]],
[[109,1,1],[112,1,1]],
[[99,1,1],[110,1,1]],
[[113,2,2],[114,4,2]],
[[96,4,1],[104,2,1],[106,4,1],[114,5,1]],
[[93,10,1],[93,11,1],[101,8,1]],
[[95,5,1],[102,7,1],[102,8,1]],
[[93,1,0],[95,1,0],[100,1,0],[103,1,0]]
];
var KOSA=[
["مِنْ","dari",114,4,48],["مَا","apa / tidak / yang",113,2,44],["إِنَّ","sesungguhnya",108,3,44],["وَمَا","dan apa / dan tidak",111,2,42],["فِي","di dalam",114,5,36],["يَوْمَئِذٍ","pada hari itu",102,8,32],["إِذَا","apabila",113,3,29],["لَا","tidak / jangan",109,2,27],["إِلَّا","kecuali",103,3,27],["ثُمَّ","kemudian",102,4,27],["وَإِذَا","dan apabila",84,3,26],["الَّذِينَ","orang-orang yang",107,5,25],["كَلَّا","sekali-kali tidak",104,4,25],["اللَّهُ","Allah",112,1,24],["الْإِنْسَانُ","manusia",103,2,24],["وَلَا","dan tidak",109,3,22],["يَوْمَ","hari",101,4,22],["فِيهَا","di dalamnya",98,3,19],["إِلَىٰ","kepada",96,8,19],["الَّذِي","yang",114,5,17],
["رَبِّكَ","Tuhanmu",110,3,17],["كَانَ","adalah (dahulu)",110,3,14],["وَيْلٌ","celakalah",104,1,13],["إِنَّهُ","sesungguhnya dia",110,3,12],["أَلَمْ","bukankah / tidakkah",105,1,12],["أَدْرَاكَ","memberitahumu",104,5,12],["بَلْ","bahkan",89,17,12],["لَهُ","baginya",112,4,11],["عَلَىٰ","atas",107,3,11],["عَلَيْهِمْ","atas mereka",105,3,11],["لِلْمُكَذِّبِينَ","bagi orang-orang yang mendustakan",83,10,11],["هُوَ","dia",112,1,10],["لَمْ","tidak (pernah)",112,3,10],["هُمْ","mereka",107,5,10],["ذَٰلِكَ","itu",100,7,10],["النَّاسِ","manusia",114,1,9],["إِنَّا","sesungguhnya Kami",108,1,9],["عَنِ","dari / tentang",107,5,9],["آمَنُوا","mereka beriman",103,3,9],["بِهِ","dengannya",100,4,9],
["أَوْ","atau",96,12,9],["لَهُمْ","bagi mereka",91,13,9],["شَاءَ","menghendaki",87,7,9],["هَٰذَا","ini",106,3,8],["كَيْفَ","bagaimana",105,1,8],["وَأَمَّا","dan adapun",101,8,8],["الْأَرْضُ","bumi",99,1,8],["فَإِذَا","maka apabila",94,7,8],["شَرِّ","kejahatan",114,4,7],["يَا","wahai",109,1,7],["لَفِي","benar-benar dalam",103,2,7],["وَاللَّيْلِ","demi malam",93,2,7],["فَلَا","maka janganlah",93,9,7],["هَلْ","apakah",89,5,7],["السَّمَاءُ","langit",88,18,7],["أَحَدٌ","Maha Esa",112,1,6],["ذَاتِ","yang mempunyai",111,3,6],["فَأَمَّا","maka adapun",101,6,6],["كَفَرُوا","mereka kafir",98,1,6],["الدِّينِ","agama / pembalasan",98,5,6],
["كُلُّ","setiap",97,4,6],["لَكَ","bagimu",94,1,6],["يَشَاءَ","Dia kehendaki",81,29,6],["خَلَقَ","Dia ciptakan",113,2,5],["لَكُمْ","bagi kalian",109,6,5],["وَعَمِلُوا","dan mengerjakan",103,3,5],["الصَّالِحَاتِ","amal saleh",103,3,5],["الْجَحِيمَ","neraka Jahim",102,6,5],["الْجِبَالُ","gunung-gunung",101,5,5],["يَعْلَمُ","dia mengetahui",100,9,5],["فَمَنْ","maka barang siapa",99,7,5],["الْكِتَابَ","kitab",98,1,5],["أُولَٰئِكَ","mereka itu",98,6,5],["لِمَنْ","bagi orang yang",98,8,5],["هِيَ","ia (itu)",97,5,5],["فَمَا","maka apa",95,7,5],["رَبِّهِ","Tuhannya",92,20,5],["وَالْأَرْضِ","dan bumi",91,6,5],["أُقْسِمُ","aku bersumpah",90,1,5],["ذِي","yang memiliki",90,14,5],
["أَصْحَابُ","penghuni / golongan",90,18,5],["نَفْسٌ","jiwa",86,4,5],["بِمَا","terhadap apa",84,23,5],["وَجَعَلْنَا","dan Kami jadikan",78,9,5],["قُلْ","katakanlah",114,1,4],["وَمِنْ","dan dari",113,3,4],["عَنْهُ","darinya",111,2,4],["أَيُّهَا","wahai (orang-orang)",109,1,4],["أَرَأَيْتَ","tahukah kamu",107,1,4],["نَارٌ","api",104,6,4],["إِنَّهَا","sesungguhnya ia",104,8,4],["وَتَوَاصَوْا","dan saling menasihati",103,3,4],["حَتَّىٰ","sampai",102,2,4],["خَيْرٌ","lebih baik",98,7,4],["وَتَوَلَّىٰ","dan berpaling",96,13,4],["فَإِنَّ","maka sesungguhnya",94,5,4],["عَلَيْنَا","kewajiban Kami",92,12,4],["وَالْقَمَرِ","dan bulan",91,2,4],["وَالسَّمَاءِ","demi langit",91,5,4],["إِذْ","ketika",91,12,4],
["أَيَحْسَبُ","apakah dia mengira",90,5,4],["حَدِيثُ","berita",88,1,4],["وُجُوهٌ","wajah-wajah",88,2,4],["إِنَّمَا","sesungguhnya hanyalah",88,21,4],["عَلَيْهَا","atasnya (perempuan)",86,4,4],["مَاءٍ","air",86,6,4],["إِنَّهُمْ","sesungguhnya mereka",86,15,4],["مِنْهُمْ","dari mereka",85,8,4],["كِتَابَ","catatan amal",83,7,4],["كَانُوا","mereka dahulu",83,14,4],["الْأَبْرَارَ","orang-orang yang berbakti",83,18,4],["الْفَصْلِ","keputusan",78,17,4],["جَزَاءً","balasan",78,26,4],["وَلَمْ","dan tidak (pernah)",112,3,3],["يَكُنْ","ada / menjadi",112,4,3],["نَارًا","api (yang menyala)",111,3,3],["دِينِ","agama",110,2,3],["أَعْبُدُ","aku menyembah",109,2,3],["بِالدِّينِ","hari pembalasan",107,1,3],["الْيَتِيمَ","anak yatim",107,2,3],
["طَعَامِ","makanan",107,3,3],["الْمِسْكِينِ","orang miskin",107,3,3],["رَبَّ","Tuhan",106,3,3],["مَالًا","harta",104,2,3],["تَعْلَمُونَ","kalian mengetahui",102,3,3],["الْيَقِينِ","keyakinan",102,5,3],["عَيْنَ","mata air",102,7,3],["الْقَارِعَةُ","hari kiamat",101,1,3],["رَاضِيَةٍ","yang memuaskan",101,7,3],["يَرَهُ","dia akan melihatnya",99,7,3],["أَهْلِ","ahli (pemilik)",98,1,3],["رَسُولٌ","seorang rasul",98,2,3],["أُوتُوا","diberi",98,4,3],["بَعْدِ","sesudah",98,4,3],["جَهَنَّمَ","neraka Jahanam",98,6,3],["رَبِّهِمْ","Tuhan mereka",98,8,3],["جَنَّاتُ","kebun-kebun (surga)",98,8,3],["لَيْلَةُ","malam",97,1,3],["الْقَدْرِ","kemuliaan",97,1,3],["كَذَّبَ","mendustakan",96,13,3],
["الْبَلَدِ","negeri",95,3,3],["خَلَقْنَا","Kami ciptakan",95,4,3],["غَيْرُ","tiada / selain",95,6,3],["مَعَ","bersama",94,5,3],["يُغْنِي","bermanfaat",92,11,3],["وَإِنَّ","dan sesungguhnya",92,13,3],["فَقَالَ","maka berkata",91,13,3],["بِهَٰذَا","dengan (di) ini",90,1,3],["عَلَيْهِ","atasnya",90,5,3],["يَقُولُ","dia berkata",90,6,3],["نَجْعَلِ","Kami jadikan",90,8,3],["عَذَابُ","azab",89,13,3],["صَفًّا","berbaris",89,22,3],["الذِّكْرَىٰ","peringatan",89,23,3],["أَتَاكَ","telah datang kepadamu",88,1,3],["يَنْظُرُونَ","mereka memperhatikan",88,17,3],["وَإِلَى","dan kepada",88,18,3],["أَنْتَ","engkau",88,21,3],["اسْمَ","nama",87,1,3],["قَدَّرَ","menentukan kadar",87,3,3],
["يَخْشَىٰ","takut (kepada Allah)",87,10,3],["النَّارِ","neraka",87,12,3],["الْكُبْرَىٰ","yang besar",87,12,3],["قُتِلَ","binasalah",85,4,3],["وَاللَّهُ","dan Allah",85,9,3],["شَيْءٍ","sesuatu",85,9,3],["يُرِيدُ","Dia kehendaki",85,16,3],["حِسَابًا","hisab (perhitungan)",84,8,3],["أَهْلِهِ","keluarganya",84,9,3],["بِيَوْمِ","pada hari",83,11,3],["كُنْتُمْ","kalian dahulu",83,17,3],["تُكَذِّبُونَ","kalian dustakan",83,17,3],["الْأَرَائِكِ","dipan-dipan",83,23,3],["عَيْنًا","mata air",83,28,3],["بِهَا","darinya",83,28,3],["قَالُوا","mereka berkata",83,32,3],["مِنْكُمْ","di antara kalian",81,28,3],["تَذْكِرَةٌ","peringatan (pelajaran)",80,11,3],["نُطْفَةٍ","setetes air",80,19,3],["أَدْبَرَ","berpaling pergi",79,22,3],
["الْآخِرَةَ","akhirat",79,25,3],["عَذَابًا","siksa",78,30,3],["كَذَٰلِكَ","demikianlah",77,18,3],["يَوْمًا","suatu hari",76,7,3],["فِضَّةٍ","perak",76,15,3],["سَقَرَ","neraka Saqar",74,26,3],["لِلْبَشَرِ","bagi manusia",74,29,3],["أَعُوذُ","aku berlindung",114,1,2],["بِرَبِّ","kepada Tuhan",114,1,2],["لَهَبٍ","gejolak api",111,1,2],["مَالُهُ","hartanya",111,2,2],["أَفْوَاجًا","berbondong-bondong",110,2,2],["أَنْتُمْ","kalian",109,3,2],["عَابِدُونَ","penyembah (kalian)",109,3,2],["يُكَذِّبُ","mendustakan (dia)",107,1,2],["فَذَٰلِكَ","maka itulah",107,2,2],["جُوعٍ","kelaparan",106,4,2],["تَرَ","engkau perhatikan",105,1,2],["فَعَلَ","bertindak",105,1,2],["لِكُلِّ","bagi setiap",104,1,2],
["الْحُطَمَةِ","neraka Huthamah",104,4,2],["الَّتِي","yang (perempuan)",104,7,2],["مُؤْصَدَةٌ","ditutup rapat",104,8,2],["بِالصَّبْرِ","dengan kesabaran",103,3,2],["سَوْفَ","kelak",102,3,2],["النَّعِيمِ","kenikmatan",102,8,2],["مَوَازِينُهُ","timbangannya",101,6,2],["حَامِيَةٌ","sangat panas",101,11,2],["وَإِنَّهُ","dan sesungguhnya dia",100,7,2],["لَشَدِيدٌ","sangat (kuat)",100,8,2],["أَفَلَا","maka apakah tidak",100,9,2],["الْقُبُورِ","kubur",100,9,2],["بِهِمْ","tentang mereka",100,11,2],["وَقَالَ","dan berkata",99,3,2],["لَهَا","kepadanya",99,3,2],["بِأَنَّ","karena sesungguhnya",99,5,2],["يَعْمَلْ","mengerjakan",99,7,2],["مِثْقَالَ","seberat",99,7,2],["ذَرَّةٍ","zarah (debu terkecil)",99,7,2],["وَالْمُشْرِكِينَ","dan orang-orang musyrik",98,1,2],
["الْبَيِّنَةُ","bukti yang nyata",98,1,2],["صُحُفًا","lembaran-lembaran",98,2,2],["مُطَهَّرَةً","yang disucikan",98,2,2],["خَالِدِينَ","kekal",98,6,2],["الْبَرِيَّةِ","makhluk",98,6,2],["عِنْدَ","di sisi",98,8,2],["تَجْرِي","mengalir",98,8,2],["تَحْتِهَا","bawahnya",98,8,2],["الْأَنْهَارُ","sungai-sungai",98,8,2],["اقْرَأْ","bacalah",96,1,2],["عَلَّمَ","mengajarkan",96,4,2],["رَآهُ","melihat dirinya",96,7,2],["اسْتَغْنَىٰ","merasa cukup",96,7,2],["صَلَّىٰ","dia salat",96,10,2],["يَرَىٰ","melihat",96,14,2],["لَقَدْ","sungguh",95,4,2],["فَلَهُمْ","maka bagi mereka",95,6,2],["أَجْرٌ","pahala",95,6,2],["مَمْنُونٍ","terputus",95,6,2],["أَلَيْسَ","bukankah",95,8,2],
["الْعُسْرِ","kesulitan",94,5,2],["يُسْرًا","kemudahan",94,5,2],["الْأُولَىٰ","yang permulaan",93,4,2],["وَلَسَوْفَ","dan kelak",93,5,2],["يَتِيمًا","yatim",93,6,2],["وَوَجَدَكَ","dan Dia mendapatimu",93,7,2],["فَهَدَىٰ","lalu Dia memberi petunjuk",93,7,2],["وَالنَّهَارِ","dan siang",92,2,2],["الذَّكَرَ","laki-laki",92,3,2],["وَالْأُنْثَىٰ","dan perempuan",92,3,2],["بِالْحُسْنَىٰ","(pahala) yang terbaik",92,6,2],["فَسَنُيَسِّرُهُ","maka Kami akan memudahkannya",92,7,2],["لِلْيُسْرَىٰ","menuju kemudahan",92,7,2],["وَالْأُولَىٰ","dan (kehidupan) dunia",92,13,2],["الْأَشْقَى","orang yang paling celaka",92,15,2],["الْأَعْلَىٰ","Yang Mahatinggi",92,20,2],["بَنَاهَا","membangunnya",91,5,2],["قَدْ","sungguh (telah)",91,9,2],["أَفْلَحَ","beruntung",91,9,2],["فَسَوَّاهَا","lalu Dia meratakannya",91,14,2],
["لَنْ","tidak akan",90,5,2],["الْعَقَبَةَ","jalan yang mendaki",90,11,2],["ذَا","yang mempunyai (laki-laki)",90,15,2],["مِسْكِينًا","orang miskin (seorang)",90,16,2],["بِآيَاتِنَا","ayat-ayat Kami",90,19,2],["الْبِلَادِ","negeri-negeri",89,8,2],["وَثَمُودَ","dan kaum Tsamud",89,9,2],["بِالْوَادِ","di lembah",89,9,2],["ابْتَلَاهُ","mengujinya",89,15,2],["فَيَقُولُ","maka dia berkata",89,15,2],["رَبِّي","Tuhanku",89,15,2],["دَكًّا","hancur berkeping-keping",89,21,2],["يَتَذَكَّرُ","ingat",89,23,2],["لَيْتَنِي","alangkah baiknya aku",89,24,2],["النَّفْسُ","jiwa (itu)",89,27,2],["خَاشِعَةٌ","tertunduk",88,2,2],["جَنَّةٍ","surga",88,10,2],["مَرْفُوعَةٌ","ditinggikan",88,13,2],["وَأَكْوَابٌ","dan gelas-gelas",88,14,2],["فَذَكِّرْ","maka berilah peringatan",88,21,2],
["فَسَوَّىٰ","lalu menyempurnakan",87,2,2],["وَالَّذِي","dan yang",87,3,2],["أَخْرَجَ","menumbuhkan",87,4,2],["تَزَكَّىٰ","menyucikan diri",87,14,2],["الْحَيَاةَ","kehidupan",87,16,2],["الدُّنْيَا","dunia",87,16,2],["الصُّحُفِ","kitab-kitab",87,18,2],["صُحُفِ","lembaran",87,19,2],["لَمَّا","melainkan",86,4,2],["فَلْيَنْظُرِ","maka hendaklah memperhatikan",86,5,2],["قُوَّةٍ","kekuatan",86,10,2],["لَقَوْلٌ","benar-benar firman",86,13,2],["كَيْدًا","tipu daya",86,15,2],["الْكَافِرِينَ","orang-orang kafir (itu)",86,17,2],["يَفْعَلُونَ","mereka lakukan",85,7,2],["السَّمَاوَاتِ","langit-langit",85,9,2],["وَهُوَ","dan Dia",85,14,2],["الْعَرْشِ","Arsy",85,15,2],["فِرْعَوْنَ","Firaun",85,18,2],["وَأَذِنَتْ","dan patuh",84,2,2],
["لِرَبِّهَا","kepada Tuhannya",84,2,2],["وَحُقَّتْ","dan sudah semestinya",84,2,2],["أُوتِيَ","diberikan",84,7,2],["كِتَابَهُ","catatan amalnya",84,7,2],["فَسَوْفَ","maka kelak",84,8,2],["مَسْرُورًا","dengan gembira",84,9,2],["بَلَىٰ","tidak demikian",84,15,2],["بَصِيرًا","Maha Melihat",84,15,2],["يُؤْمِنُونَ","mereka beriman (kini)",84,20,2],["الْقُرْآنُ","Al-Qur'an",84,21,2],["يُكَذِّبُونَ","mereka mendustakan",84,22,2],["لِيَوْمٍ","pada suatu hari",83,5,2],["يَقُومُ","berdiri",83,6,2],["الْعَالَمِينَ","seluruh alam",83,6,2],["الْفُجَّارِ","orang-orang durhaka",83,7,2],["سِجِّينٍ","Sijjin",83,7,2],["مَرْقُومٌ","tertulis",83,9,2],["الْأَوَّلِينَ","orang-orang terdahulu",83,13,2],["قُلُوبِهِمْ","hati mereka",83,14,2],["الْمُقَرَّبُونَ","yang didekatkan",83,21,2],
["نَعِيمٍ","kenikmatan (surga)",83,22,2],["نَضْرَةَ","berseri-seri",83,24,2],["يَشْرَبُ","minum",83,28,2],["يَضْحَكُونَ","menertawakan",83,29,2],["انْقَلَبُوا","kembali",83,31,2],["هَٰؤُلَاءِ","mereka ini",83,32,2],["الْكُفَّارِ","orang-orang kafir (mereka)",83,34,2],["الْبِحَارُ","lautan",82,3,2],["عَلِمَتْ","mengetahui",82,5,2],["قَدَّمَتْ","dikerjakan",82,5,2],["أَيِّ","mana / apa saja",82,8,2],["شَيْئًا","sesuatu (pun)",82,19,2],["الشَّمْسُ","matahari",81,1,2],["النُّجُومُ","bintang-bintang",81,2,2],["الْجَنَّةُ","surga",81,13,2],["وَالصُّبْحِ","demi subuh",81,18,2],["مَكِينٍ","berkedudukan tinggi",81,20,2],["تَشَاءُونَ","kalian kehendaki",81,29,2],["عَبَسَ","bermuka masam",80,1,2],["يَزَّكَّىٰ","membersihkan diri",80,3,2],
["فَأَنْتَ","maka engkau",80,6,2],["عَلَيْكَ","atasmu",80,7,2],["يَسْعَىٰ","bersegera",80,8,2],["ذَكَرَهُ","mengingatnya",80,12,2],["خَلَقَهُ","menciptakannya",80,18,2],["السَّبِيلَ","jalan",80,20,2],["حَبًّا","biji-bijian",80,27,2],["مَتَاعًا","kesenangan",80,32,2],["وَلِأَنْعَامِكُمْ","dan untuk hewan ternak kalian",80,32,2],["جَاءَتِ","telah datang (perempuan)",80,33,2],["الْمَرْءُ","seseorang",80,34,2],["امْرِئٍ","setiap orang",80,37,2],["وَوُجُوهٌ","dan wajah-wajah",80,40,2],["طَغَىٰ","melampaui batas",79,17,2],["ضُحَاهَا","waktu dhuha",79,29,2],["وَالْجِبَالَ","dan gunung-gunung",79,32,2],["الْمَأْوَىٰ","tempat tinggal",79,39,2],["أَيَّانَ","kapan",79,42,2],["كَأَنَّهُمْ","seakan-akan mereka",79,46,2],["يَتَسَاءَلُونَ","saling bertanya",78,1,2],
["سَيَعْلَمُونَ","mereka akan mengetahui",78,4,2],["اللَّيْلَ","malam (itu)",78,10,2],["فَكَانَتْ","maka jadilah",78,19,2],["كَانَتْ","adalah (perempuan)",78,21,2],["مَآبًا","tempat kembali",78,22,2],["شَرَابًا","minuman",78,24,2],["كِذَّابًا","sebenar-benarnya",78,28,2],["الرَّحْمَٰنِ","Yang Maha Pengasih",78,37,2],["مِنْهُ","dari-Nya",78,37,2],["الْيَوْمُ","hari (itu)",78,39,2],["اتَّخَذَ","menempuh",78,39,2],["فَجَعَلْنَاهُ","lalu Kami letakkan",77,21,2],["انْطَلِقُوا","pergilah kalian",77,29,2],["كُلُوا","makanlah",77,43,2],["كَفُورًا","sangat kufur",76,3,2],["مِزَاجُهَا","campurannya",76,5,2],["رَأَيْتَ","engkau melihat",76,20,2],["نَحْنُ","Kami",76,23,2],["فَاصْبِرْ","maka bersabarlah",76,24,2],["الْعَاجِلَةَ","kehidupan dunia",76,27,2],
["الْقِيَامَةِ","hari kiamat",75,1,2],["أَوْلَىٰ","celakalah",75,34,2],["فَأَوْلَىٰ","maka celakalah",75,34,2],["جَعَلْنَا","Kami jadikan (itu)",74,31,2],["نَكُ","kami termasuk",74,43,2],["وَكُنَّا","dan kami dahulu",74,45,2],["مَلِكِ","Raja",114,2,1],["إِلَٰهِ","Sembahan",114,3,1],["الْوَسْوَاسِ","pembisik",114,4,1],["الْخَنَّاسِ","yang bersembunyi",114,4,1],["يُوَسْوِسُ","membisikkan",114,5,1],["صُدُورِ","dada",114,5,1],["وَالنَّاسِ","dan manusia",114,6,1],["الْفَلَقِ","waktu subuh",113,1,1],["غَاسِقٍ","malam yang gelap",113,3,1],["وَقَبَ","telah gelap gulita",113,3,1],["النَّفَّاثَاتِ","peniup-peniup",113,4,1],["الْعُقَدِ","buhul-buhul",113,4,1],["حَاسِدٍ","orang yang dengki",113,5,1],["حَسَدَ","dia dengki",113,5,1],
["الصَّمَدُ","tempat bergantung segala sesuatu",112,2,1],["يَلِدْ","beranak",112,3,1],["يُولَدْ","diperanakkan",112,3,1],["كُفُوًا","setara",112,4,1],["تَبَّتْ","binasalah",111,1,1],["يَدَا","kedua tangan",111,1,1],["أَبِي","bapak (Abu)",111,1,1],["وَتَبَّ","dan benar-benar binasa",111,1,1],["أَغْنَىٰ","berguna",111,2,1],["كَسَبَ","dia usahakan",111,2,1],["سَيَصْلَىٰ","kelak dia masuk",111,3,1],["وَامْرَأَتُهُ","dan istrinya",111,4,1],["حَمَّالَةَ","pembawa",111,4,1],["الْحَطَبِ","kayu bakar",111,4,1],["جِيدِهَا","lehernya",111,5,1],["حَبْلٌ","tali",111,5,1],["مَسَدٍ","sabut",111,5,1],["جَاءَ","telah datang",110,1,1],["نَصْرُ","pertolongan",110,1,1],["وَالْفَتْحُ","dan kemenangan",110,1,1],
["وَرَأَيْتَ","dan engkau melihat",110,2,1],["يَدْخُلُونَ","mereka masuk",110,2,1],["فَسَبِّحْ","maka bertasbihlah",110,3,1],["بِحَمْدِ","dengan memuji",110,3,1],["وَاسْتَغْفِرْهُ","dan mohonlah ampun kepada-Nya",110,3,1],["تَوَّابًا","Maha Penerima tobat",110,3,1],["الْكَافِرُونَ","orang-orang kafir",109,1,1],["تَعْبُدُونَ","kalian sembah",109,2,1],["عَابِدٌ","penyembah",109,4,1],["عَبَدْتُمْ","kalian sembah (dahulu)",109,4,1],["دِينُكُمْ","agamamu",109,6,1],["وَلِيَ","dan bagiku",109,6,1],["أَعْطَيْنَاكَ","Kami telah memberimu",108,1,1],["الْكَوْثَرَ","nikmat yang banyak",108,1,1],["فَصَلِّ","maka salatlah",108,2,1],["لِرَبِّكَ","karena Tuhanmu",108,2,1],["وَانْحَرْ","dan berkurbanlah",108,2,1],["شَانِئَكَ","orang yang membencimu",108,3,1],["الْأَبْتَرُ","yang terputus",108,3,1],["يَدُعُّ","menghardik",107,2,1],
["يَحُضُّ","mendorong",107,3,1],["فَوَيْلٌ","maka celakalah",107,4,1],["لِلْمُصَلِّينَ","bagi orang-orang yang salat",107,4,1],["صَلَاتِهِمْ","salat mereka",107,5,1],["سَاهُونَ","lalai",107,5,1],["يُرَاءُونَ","berbuat riya",107,6,1],["وَيَمْنَعُونَ","dan enggan memberi",107,7,1],["الْمَاعُونَ","barang yang berguna",107,7,1],["لِإِيلَافِ","karena kebiasaan",106,1,1],["قُرَيْشٍ","suku Quraisy",106,1,1],["إِيلَافِهِمْ","kebiasaan mereka",106,2,1],["رِحْلَةَ","perjalanan",106,2,1],["الشِّتَاءِ","musim dingin",106,2,1],["وَالصَّيْفِ","dan musim panas",106,2,1],["فَلْيَعْبُدُوا","maka hendaklah mereka menyembah",106,3,1],["الْبَيْتِ","rumah (Ka'bah)",106,3,1],["أَطْعَمَهُمْ","memberi mereka makan",106,4,1],["وَآمَنَهُمْ","dan mengamankan mereka",106,4,1],["خَوْفٍ","ketakutan",106,4,1],["بِأَصْحَابِ","terhadap pasukan",105,1,1],
["الْفِيلِ","gajah",105,1,1],["يَجْعَلْ","menjadikan",105,2,1],["كَيْدَهُمْ","tipu daya mereka",105,2,1],["تَضْلِيلٍ","sia-sia",105,2,1],["وَأَرْسَلَ","dan Dia mengirimkan",105,3,1],["طَيْرًا","burung",105,3,1],["أَبَابِيلَ","berbondong-bondong (kawanan)",105,3,1],["تَرْمِيهِمْ","melempari mereka",105,4,1],["بِحِجَارَةٍ","dengan batu",105,4,1],["سِجِّيلٍ","tanah yang terbakar",105,4,1],["فَجَعَلَهُمْ","lalu Dia menjadikan mereka",105,5,1],["كَعَصْفٍ","seperti daun",105,5,1],["مَأْكُولٍ","yang dimakan",105,5,1],["هُمَزَةٍ","pengumpat",104,1,1],["لُمَزَةٍ","pencela",104,1,1],["جَمَعَ","mengumpulkan",104,2,1],["وَعَدَّدَهُ","dan menghitung-hitungnya",104,2,1],["يَحْسَبُ","mengira",104,3,1],["أَخْلَدَهُ","mengekalkannya",104,3,1],["لَيُنْبَذَنَّ","pasti dilemparkan",104,4,1],
["الْمُوقَدَةُ","yang dinyalakan",104,6,1],["تَطَّلِعُ","naik sampai",104,7,1],["الْأَفْئِدَةِ","hati",104,7,1],["عَمَدٍ","tiang-tiang",104,9,1],["مُمَدَّدَةٍ","yang panjang",104,9,1],["وَالْعَصْرِ","demi masa",103,1,1],["خُسْرٍ","kerugian",103,2,1],["بِالْحَقِّ","dengan kebenaran",103,3,1],["أَلْهَاكُمُ","telah melalaikan kalian",102,1,1],["التَّكَاثُرُ","bermegah-megahan",102,1,1],["زُرْتُمُ","kalian masuk (ke kubur)",102,2,1],["الْمَقَابِرَ","kubur",102,2,1],["لَوْ","seandainya",102,5,1],["لَتَرَوُنَّ","niscaya kalian melihat",102,6,1],["لَتَرَوُنَّهَا","niscaya kalian melihatnya",102,7,1],["لَتُسْأَلُنَّ","pasti kalian ditanya",102,8,1],["يَكُونُ","menjadi",101,4,1],["كَالْفَرَاشِ","seperti laron",101,4,1],["الْمَبْثُوثِ","yang beterbangan",101,4,1],["وَتَكُونُ","dan menjadi",101,5,1],
["كَالْعِهْنِ","seperti bulu",101,5,1],["الْمَنْفُوشِ","yang dihambur-hamburkan",101,5,1],["ثَقُلَتْ","berat",101,6,1],["فَهُوَ","maka dia",101,7,1],["عِيشَةٍ","kehidupan",101,7,1],["خَفَّتْ","ringan",101,8,1],["فَأُمُّهُ","maka tempat kembalinya",101,9,1],["هَاوِيَةٌ","neraka Hawiyah",101,9,1],["هِيَهْ","apakah itu",101,10,1],["خَيْرًا","kebaikan",99,7,1],["شَرًّا","kejahatan",99,8,1],["شَهْرٍ","bulan",97,3,1],["أَلْفِ","seribu",97,3,1],["الْمَلَائِكَةُ","para malaikat",97,4,1],["سَلَامٌ","kesejahteraan",97,5,1],["الْفَجْرِ","fajar",97,5,1],["بِالْقَلَمِ","dengan pena",96,4,1],["وَالتِّينِ","demi buah tin",95,1,1],["وَالزَّيْتُونِ","dan buah zaitun",95,1,1],["الْأَمِينِ","yang aman",95,3,1],
["صَدْرَكَ","dadamu",94,1,1],["وَالضُّحَىٰ","demi waktu dhuha",93,1,1],["ضَالًّا","bingung",93,7,1],["عَائِلًا","kekurangan",93,8,1],["السَّائِلَ","peminta-minta",93,10,1],["وَالشَّمْسِ","demi matahari",91,1,1],["وَالْآخِرَةُ","dan akhirat",87,17,1],["وَأَبْقَىٰ","dan lebih kekal",87,17,1],["الْغَاشِيَةِ","hari pembalasan",88,1,1],["الطَّارِقُ","yang datang di malam hari",86,2,1],["الْبُرُوجِ","gugusan bintang",85,1,1],["الْأَعْمَىٰ","orang buta",80,2,1],["طَعَامِهِ","makanannya",80,24,1],["الْمَاءَ","air",80,25,1],["وَعِنَبًا","dan anggur",80,28,1],["وَفَاكِهَةً","dan buah-buahan",80,31,1],["أَخِيهِ","saudaranya",80,34,1],["النَّبَإِ","berita",78,2,1],["أَزْوَاجًا","berpasang-pasangan",78,8,1],["سِرَاجًا","pelita",78,13,1]
];
var SOAL={gratis:8,intensif:20},HARIAN={gratis:10,intensif:20},KUIS_INTENSIF=40;
/* Masa coba dihitung per perangkat sejak pertama dibuka. LANJUT1 gratis COBA1 hari, LANJUT2 gratis COBA2 hari, lalu khusus Intensif. */
var COBA1=7,COBA2=3,LATIHAN_INTI=["sambung","kenal"],LANJUT1=["surat","pasang"],LANJUT2=["mirip","lAyat","lSurat"];
var SETORAN_GRATIS=[114,113,112,111,110,109,108,107,106,105];
var KODE_AKSES=["akhiratkekal"];
var KODE_SALT="hurufa-thf001-premium";
/* Sidik jari 100 kode TM- (daftar kodenya disimpan pribadi, tidak ditulis di sini) */
var KODE_TM="1317a847,18868bd7,199c3467,1df0cd00,1e6abd3e,2168d169,21d92fce,28834cbc,28b0207a,2a04055,2de631ab,2f2af4e3,309d010e,32ee2f6f,3560922f,36b838f7,3801edf6,3839f1cc,3e039b3,3ff5da76,4007cab8,40a7b088,41e393b6,43663657,44d97365,4750af71,4aad19e8,4dd576c2,4e78b2e0,5469d5a9,56f6c1b7,584d5fdc,58f1fe5a,661970e9,66e15e80,687e5410,6f33bf3e,71cbdafc,72b2083f,760b5425,7a03faa9,7a298cbf,7b0a0a1a,7bb479d,7c2740c2,7ff856c9,80738811,823c2d76,83141573,8607a355,879c5e34,879e41db,87f108ba,88ceed83,8a015bf6,8f8640cb,9663637,96cd7eba,9996c742,9fa6bb74,9fbb06d4,a1e597e0,a23e9617,a414b097,a96b56b9,aae0c08d,ae094e74,b0212861,b0316963,b2a9dcb5,b2ec885d,b523507b,b69cace6,ba0de274,bb5d5a4d,bbb40843,c6382fae,c84ff88c,c94de862,ca9aa465,cd554e25,cde5333f,ce0bbe0d,d0b49593,d193ff70,d798bc36,d9742c52,dab75d86,df3233e0,df5a4afe,e63c31bf,e78633fb,e8933f66,ef0215a2,ef7ab9f5,f0be7d47,f3b61956,f7a67c97,f8b57731,fe7bf598".split(",");
var BATAS_NAMA={gratis:2,intensif:6}; /* jumlah nama anak per perangkat */
var URL_GAME="https://www.hurufa.com/p/taman-murojaah.html";
var TEKS_BAGIKAN="Taman Murojaah, latihan murojaah hafalan Juz 30 untuk anak. Gratis, tanpa musik, tanpa gambar makhluk bernyawa.";
var URL_INTENSIF="https://wa.me/6287702009035?text="+encodeURIComponent("Assalamu'alaikum, saya mau info lebih lanjut tentang paket intensif");
var TEKS_API="https://api.alquran.cloud/v1/juz/";
var LEVELS=[
 {id:"j30",name:"Juz 30",range:"An-Naba' sampai An-Nas",min:78,max:114,free:true},
 {id:"j29",name:"Juz 29",range:"Al-Mulk sampai Al-Mursalat",min:67,max:77,juz:29},
 {id:"j28",name:"Juz 28",range:"Al-Mujadilah sampai At-Tahrim",min:58,max:66,juz:28}
];
var MODES={
 surat:{name:"Dari Surat Mana?",short:"Surat Mana?",sub:"Lihat ayatnya, pilih suratnya",fl:"matahari"},
 sambung:{name:"Sambung Ayat",short:"Sambung Ayat",sub:"Awalnya sama, lanjutannya beda",fl:"mawar"},
 mirip:{name:"Ayat Mirip",short:"Ayat Mirip",sub:"Pilih ayat yang tepat untuk suratnya",fl:"lavender"},
 pasang:{name:"Pasangkan",short:"Pasangkan",sub:"Jodohkan ayat dan suratnya",fl:"lavender"},
 kenal:{name:"Mengenal Surat",short:"Mengenal Surat",sub:"Urutan, jumlah ayat, arti nama",fl:"melati"},
 lAyat:{name:"Lengkapi Ayat",short:"Lengkapi Ayat",sub:"Kata yang hilang dan susun kata",fl:"matahari"},
 lSurat:{name:"Lengkapi Surat",short:"Lengkapi Surat",sub:"Ayat sesudahnya dan urutan ayat",fl:"mawar"},
 tjMateri:{name:"Materi Tajwid",short:"Materi Tajwid",sub:"17 hukum tajwid dengan contoh ayat",fl:"melati"},
 tjLatihan:{name:"Latihan Tajwid",short:"Latihan Tajwid",sub:"Tebak hukum tajwid pada ayat",fl:"tulip"},
 kosa:{name:"Kosakata Al-Qur'an",short:"Kosakata",sub:"Kata yang sering muncul di Al-Qur'an",fl:"melati"},
 setoran:{name:"Setoran Hafalan",short:"Setoran",sub:"Baca dari hafalan, setor suara",fl:"tulip"},
 harian:{name:"Kuis Harian",short:"Kuis Harian",sub:"",fl:"tulip"},
 intensif:{name:"Kuis Intensif",short:"Kuis Intensif",sub:"",fl:"tulip"}
};
var LATIHAN=["sambung","kenal","surat","pasang","mirip","lAyat","lSurat"];
var MULAI_URUT=["sambung","kenal","surat","pasang"]; /* urutan label "Mulai di sini", lalu Kuis Harian */
var MIRIP_MIN=3; /* ayat dianggap mirip kalau minimal 3 kata awalnya sama */
var MODE_KEYS=LATIHAN.concat(["kosa","tjLatihan","tjMateri","setoran","harian","intensif"]);
var FLNAME={matahari:"Bunga Matahari",mawar:"Mawar",lavender:"Lavender",melati:"Melati",tulip:"Tulip"};
var FL_TYPES=["matahari","mawar","lavender","melati","tulip"];
var TAMAN=[{at:0,name:"Lahan Kosong"},{at:1,name:"Tunas Pertama"},{at:6,name:"Taman Kecil"},{at:15,name:"Taman Bunga"},{at:30,name:"Taman Indah"},{at:60,name:"Taman Raya"}];
var TAMAN_TINGGI=[110,160,220,290];
/* Ganti URL_SALURAN_WA dengan link Saluran WhatsApp Hurufa (https://whatsapp.com/channel/...). Sementara: chat WhatsApp. */
var URL_SALURAN_WA="https://wa.me/6287702009035?text="+encodeURIComponent("Assalamu'alaikum, saya mau gabung Teman Hurufa.");
var URL_TELEGRAM="https://t.me/hurufacom";
var POPUP_INTENSIF=false; /* true = lembar Paket Intensif muncul pelan setelah skor (pengguna gratis) */
var MURATTAL=false; /* true = tombol putar murattal per ayat di Setoran tampil lagi */
var HALAMAN_PENUH=true;
/* ================= AKHIR DATA GAME ================= */

var R=document.getElementById("thf");
if(!R)return;
(function(){
 if(!HALAMAN_PENUH)return;
 try{
  var b=document.body;if(!b)return;
  if(R.parentNode!==b)b.appendChild(R);
  R.classList.add("thf-page");
  var sembunyi=function(el){if(el!==R&&el.nodeType===1&&!/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(el.tagName))el.style.setProperty("display","none","important")};
  Array.prototype.slice.call(b.children).forEach(sembunyi);
  b.style.setProperty("overflow","hidden","important");b.style.setProperty("margin","0","important");b.style.setProperty("background","#f2faf4","important");
  var h=document.documentElement;if(h)h.style.setProperty("overflow","hidden","important");
  if(window.MutationObserver)new MutationObserver(function(ms){ms.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){if(n.parentNode===b)sembunyi(n)})})}).observe(b,{childList:true});
  window.scrollTo(0,0);
 }catch(e){}
})();

/* ---------- teks ayat ---------- */
var MARK=/^[ۖ-ۭ]+$/;
function normAr(t){return String(t).replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/[آأإٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[^ء-ي ]/g," ").replace(/\s+/g," ").trim()}
function kata(t){return t.split(" ").filter(function(w){return w&&!MARK.test(w)})}
var SM={};SURAH.forEach(function(s){SM[s.n]=s});
var TKEY="thf001-teks";
try{var tc=JSON.parse(localStorage.getItem(TKEY)||"{}");Object.keys(tc).forEach(function(n){if(!SM[n]&&EXTRA[n])SM[n]={n:+n,id:EXTRA[n][0],arti:EXTRA[n][1],g:tc[n].g,a:tc[n].a}})}catch(e){}
function NAMA(n){return SM[n]?SM[n].id:EXTRA[n]?EXTRA[n][0]:"Surat "+n}
function ARTI(n){return SM[n]?SM[n].arti:EXTRA[n]?EXTRA[n][1]:""}
function JML(n){return SM[n]&&SM[n].a?SM[n].a.length:EXTRA[n]?EXTRA[n][2]:0}
function adaTeks(n){return !!(SM[n]&&SM[n].a)}
function teks(s,a){return adaTeks(s)?SM[s].a[a-1]||"":""}
var CNT={};
function hitungCNT(){CNT={};Object.keys(SM).forEach(function(n){if(SM[n].a)SM[n].a.forEach(function(t){CNT[t]=(CNT[t]||0)+1})})}
var ITEMS=[];
function tokK(toks,k){var c=0;for(var j=0;j<toks.length;j++){if(normAr(toks[j]))c++;if(c===k)return j+1}return toks.length}
function bangunItems(){
 ITEMS=[];hitungCNT();
 GROUPS.forEach(function(g,gi){g.forEach(function(x){var t=teks(x[0],x[1]);if(!t)return;var tk=t.split(" ");ITEMS.push({g:gi,s:x[0],a:x[1],full:t,p:tk.slice(0,x[2]).join(" "),e:tk.slice(x[2]).join(" ")})})});
 /* ayat mirip otomatis untuk Juz 28-29 */
 var list=[],gid=GROUPS.length,used={};
 Object.keys(SM).forEach(function(n){n=+n;if(n>77||!SM[n].a)return;SM[n].a.forEach(function(t,i){var w=normAr(t).split(" ");list.push({s:n,a:i+1,t:t,w:w})})});
 for(var k=4;k>=2;k--){
  var m={};list.forEach(function(x){if(used[x.s+":"+x.a]||x.w.length<=k)return;var key=x.w.slice(0,k).join(" ");(m[key]=m[key]||[]).push(x)});
  Object.keys(m).forEach(function(key){
   var arr=m[key],sr={};arr.forEach(function(x){sr[x.s]=1});if(Object.keys(sr).length<2)return;
   var seen={},grp=[];arr.forEach(function(x){var e=x.w.slice(k).join(" ");if(!seen[e]&&grp.length<6){seen[e]=1;grp.push(x)}});
   if(grp.length<2)return;
   grp.forEach(function(x){used[x.s+":"+x.a]=1;var tk=x.t.split(" "),kk=tokK(tk,k);ITEMS.push({g:gid,s:x.s,a:x.a,full:x.t,p:tk.slice(0,kk).join(" "),e:tk.slice(kk).join(" ")})});
   gid++;
  });
 }
}
bangunItems();
var muatProm={};
function muatJuz(j){
 if(muatProm[j])return muatProm[j];
 muatProm[j]=fetch(TEKS_API+j+"/quran-simple").then(function(r){if(!r.ok)throw new Error("http");return r.json()}).then(function(d){
  var ay=d&&d.data&&d.data.ayahs;if(!ay||!ay.length)throw new Error("kosong");
  var per={};
  ay.forEach(function(x){var n=x.surah&&x.surah.number;if(!n||!EXTRA[n])return;var t=x.text;
   if(x.numberInSurah===1&&normAr(t).indexOf("بسم الله الرحمن الرحيم")===0)t=t.split(" ").slice(4).join(" ");
   if(!per[n])per[n]={g:x.number-x.numberInSurah+1,a:[]};per[n].a[x.numberInSurah-1]=t});
  var tc={};try{tc=JSON.parse(localStorage.getItem(TKEY)||"{}")}catch(e){}
  Object.keys(per).forEach(function(n){SM[n]={n:+n,id:EXTRA[n][0],arti:EXTRA[n][1],g:per[n].g,a:per[n].a};tc[n]=per[n]});
  try{localStorage.setItem(TKEY,JSON.stringify(tc))}catch(e){}
  bangunItems();return true;
 });
 muatProm[j].catch(function(){delete muatProm[j]});
 return muatProm[j];
}

/* ---------- penyimpanan (hanya di perangkat ini) ---------- */
var KEY="thf001-data",D={cur:"",sound:true,kids:{}};
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&o.kids)D=o}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
Object.keys(D.kids||{}).forEach(function(n){var e=D.kids[n].err||{};Object.keys(e).forEach(function(x){if(x.indexOf("v:")===0)delete e[x]})});
function kid(){var k=D.kids[D.cur];if(!k){k=D.kids[D.cur]={fl:{},play:{},right:{},miss:{},best:{},err:{}}}if(!k.day)k.day={};if(!k.siap)k.siap={};return k}
function flCount(k,t){var c=0;MODE_KEYS.forEach(function(m){if(MODES[m].fl===t)c+=k.fl[m]||0});return c}
function totalFl(k){var t=0;MODE_KEYS.forEach(function(m){t+=k.fl[m]||0});return t}
function lvl(n){var l=0;TAMAN.forEach(function(x,i){if(n>=x.at)l=i});return l}
function incErr(key){var k=kid();k.err[key]=(k.err[key]||0)+1;save()}
function decErr(key){var k=kid();if(k.err[key]){k.err[key]--;if(k.err[key]<=0)delete k.err[key];save()}}

/* ---------- alat bantu ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pilih(a){return a[Math.floor(Math.random()*a.length)]}
function q1(s){return R.querySelector(s)}
function qa(s){return Array.prototype.slice.call(R.querySelectorAll(s))}
function keyOf(x){return "i:"+x.s+":"+x.a}
function ringkas(t,k){var w=t.split(" ");return w.length>k?w.slice(0,k).join(" ")+" …":t}
function opsiTeks(arr){var max=0;arr.forEach(function(t){max=Math.max(max,t.split(" ").length)});if(max<=11)return arr.slice();
 for(var k=7;k<40;k++){var r=arr.map(function(t){return ringkas(t,k)}),u={},ok=true;r.forEach(function(x){if(u[x])ok=false;u[x]=1});if(ok)return r}return arr.slice()}
function refOf(key){
 var p=key.split(":");
 if(p[0]==="k")return{ar:"",ref:"Mengenal surat "+NAMA(+p[1])};
 if(p[0]==="w"){var v=KOSA[+p[1]];return v?{ar:v[0],ref:"Kosakata: "+v[1]}:null}
 if(p[0]==="t"){var tt=teks(+p[1],+p[2]);return TJ[p[3]]?{ar:tt||"",ref:"Tajwid: "+TJ[p[3]].n+" · QS. "+NAMA(+p[1])+": "+p[2]}:null}
 if(p[0]==="i"){var t=teks(+p[1],+p[2]);return{ar:t,ref:"QS. "+NAMA(+p[1])+": "+p[2]}}
 return null;
}
function tglPanjang(){try{return new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}catch(e){return new Date().toISOString().slice(0,10)}}
var reduce=false;try{reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}

/* ---------- gambar (tanpa makhluk bernyawa) ---------- */
var IC={
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
 off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
 fs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
 pot:'<svg class="thf-pot" viewBox="0 0 34 40" aria-hidden="true"><path d="M17 24V10" stroke="#4caf6e" stroke-width="3" stroke-linecap="round"/><path d="M17 14C11 14 8 10 8 5c6 0 9 4 9 9zM17 12c0-5 3-8 9-8 0 5-3 8-9 8z" fill="#4caf6e"/><path d="M5 22h24l-3 16H8z" fill="#c9805a"/><rect x="3" y="20" width="28" height="5" rx="2" fill="#b56d48"/></svg>',
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#1f6e43"/></svg>',
 mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#ffffff"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
 rec:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="#d9534f"/></svg>',
 stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="#d9534f"/></svg>',
 check:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2f8f5b"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12" stroke="#1f6e43" stroke-width="3" stroke-linecap="round"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12M12 6v12" stroke="#1f6e43" stroke-width="3" stroke-linecap="round"/></svg>',
 book:'<svg viewBox="0 0 40 56" width="40" height="56" aria-hidden="true"><path d="M20 18C14 13 8 13 4 14v28c4-1 10-1 16 4z" fill="#ffffff" stroke="#2f8f5b" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 18c6-5 12-5 16-4v28c-4-1-10-1-16 4z" fill="#ffffff" stroke="#2f8f5b" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 22h8M8 28h8M24 22h8M24 28h8" stroke="#9ccfb0" stroke-width="2" stroke-linecap="round"/></svg>',
 micbig:'<svg viewBox="0 0 40 56" width="40" height="56" aria-hidden="true"><rect x="13" y="8" width="14" height="24" rx="7" fill="#e2669a"/><path d="M8 26a12 12 0 0 0 24 0M20 38v8M13 46h14" stroke="#b84677" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
};
function leafSvg(on,cls){return '<svg class="thf-lf'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z" fill="'+(on===1?'#4caf6e':on===2?'#f29a4a':on===3?'#e0605a':'#d3e3d9')+'"/><path d="M4 20L14 10" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>'}
function starSvg(fill,cls){return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true"><path fill="'+fill+'" d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z"/></svg>'}
function flInner(t){
 var h='<path d="M20 56V24" stroke="#4caf6e" stroke-width="3" stroke-linecap="round"/><ellipse cx="13" cy="42" rx="6" ry="3" transform="rotate(-30 13 42)" fill="#4caf6e"/><ellipse cx="27" cy="36" rx="6" ry="3" transform="rotate(30 27 36)" fill="#4caf6e"/>',i;
 if(t==="matahari"){for(i=0;i<12;i++)h+='<ellipse cx="20" cy="9" rx="3.2" ry="7" fill="#f6c445" transform="rotate('+(i*30)+' 20 18)"/>';h+='<circle cx="20" cy="18" r="6.5" fill="#8a5a2b"/>'}
 else if(t==="mawar"){for(i=0;i<5;i++)h+='<circle cx="20" cy="12" r="6" fill="#f08ab3" transform="rotate('+(i*72)+' 20 18)"/>';h+='<circle cx="20" cy="18" r="6.5" fill="#e2669a"/><path d="M16 18a4 4 0 0 1 8 0" stroke="#b83b6e" stroke-width="1.6" fill="none"/><circle cx="20" cy="18" r="2" fill="#b83b6e"/>'}
 else if(t==="lavender"){h+='<path d="M20 26V5" stroke="#4caf6e" stroke-width="2" stroke-linecap="round"/>';for(i=0;i<6;i++)h+='<ellipse cx="17" cy="'+(6+i*4)+'" rx="3" ry="3.6" fill="#9a7fd1"/><ellipse cx="23" cy="'+(8+i*4)+'" rx="3" ry="3.6" fill="#b49be3"/>'}
 else{for(i=0;i<5;i++)h+='<circle cx="20" cy="11.5" r="6" fill="#ffffff" stroke="#cfd8d3" stroke-width="1" transform="rotate('+(i*72)+' 20 18)"/>';h+='<circle cx="20" cy="18" r="3.6" fill="#f2c94c"/>'}
 return h;
}
function flower(t,cls){
 if(t==="tulip")return '<svg xmlns="http://www.w3.org/2000/svg" class="'+(cls||"")+'" viewBox="0 0 40 56" width="40" height="56" aria-hidden="true"><path d="M20 56V22" stroke="#4caf6e" stroke-width="3" stroke-linecap="round"/><path d="M20 50C12 46 9 38 10 32c6 2 10 8 10 18z" fill="#4caf6e"/><path d="M20 46c6-3 9-9 9-14-5 1-8 6-9 14z" fill="#5fbf7f"/><path d="M11 8l5 6 4-9 4 9 5-6c1 10-1 16-9 16S10 18 11 8z" fill="#f28b4b"/><path d="M20 5l4 9-4 10-4-10z" fill="#f6a96f"/></svg>';
 return '<svg xmlns="http://www.w3.org/2000/svg" class="'+(cls||"")+'" viewBox="0 0 40 56" width="40" height="56" aria-hidden="true">'+flInner(t)+'</svg>';
}
var CLOUD='<path d="M16 36a10 10 0 0 1 1-20 14 14 0 0 1 27-3 11.5 11.5 0 0 1 4 23z" fill="#ffffff"/>';
var ILL='<svg class="thf-ill" viewBox="0 0 320 150" aria-hidden="true"><circle cx="272" cy="34" r="20" fill="#f6c445"/><g transform="translate(20 8)">'+CLOUD+'</g><g transform="translate(120 22) scale(.7)">'+CLOUD+'</g><path d="M0 120 Q80 92 160 112 T320 106 V150 H0Z" fill="#bfe5b8"/>'+
 ['matahari','mawar','lavender','melati','mawar','matahari'].map(function(t,i){return '<svg x="'+(38+i*42)+'" y="'+(62+(i%2)*10)+'" width="40" height="56" viewBox="0 0 40 56">'+flInner(t)+'</svg>'}).join("")+'</svg>';
var HILLS='<svg class="thf-hills" viewBox="0 0 540 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80 Q120 30 260 70 T540 60 V150 H0Z" fill="#d3eecd"/><path d="M0 112 Q150 72 300 106 T540 96 V150 H0Z" fill="#bfe5b8"/></svg>';
var LOCK_U='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#7e57c2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#7e57c2" stroke-width="2.4" fill="none"/></svg>';
var LOCK_H='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#2f9e5a"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#2f9e5a" stroke-width="2.4" fill="none"/></svg>';
var LOCK='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#b84677"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#b84677" stroke-width="2.4" fill="none"/></svg>';
function modeIcon(m){return m==="kosa"||m==="tjMateri"?IC.book:m==="setoran"?IC.micbig:flower(MODES[m].fl)}

/* ---------- suara dari noise: tanpa nada, tanpa musik ---------- */
var ctx=null;
function siapAudio(){try{if(!ctx){var A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A()}if(ctx&&ctx.state==="suspended")ctx.resume()}catch(e){}}
function desis(dur,tipe,f0,f1,vol,q,delay){
 if(!ctx||!D.sound)return;
 try{
  var n=ctx.sampleRate*dur|0,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
  for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
  var s=ctx.createBufferSource();s.buffer=b;
  var f=ctx.createBiquadFilter();f.type=tipe;f.Q.value=q||0.7;
  var t=ctx.currentTime+(delay||0);f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  var g=ctx.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*0.15);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(ctx.destination);s.start(t);s.stop(t+dur+0.05);
 }catch(e){}
}
var snd={
 daun:function(){desis(0.09,"highpass",2500,4500,0.12)},
 angin:function(){desis(0.8,"bandpass",400,1200,0.25)},
 coba:function(){desis(0.18,"lowpass",600,200,0.22)},
 siram:function(){for(var i=0;i<6;i++)desis(0.12,"bandpass",1800,600,0.3,3,i*0.13+Math.random()*0.05)},
 selesai:function(){desis(1.4,"bandpass",300,1100,0.28);snd.siram();snd.burung(0.6)},
 burung:function(at){var t=at||0,n=2+Math.floor(Math.random()*2);
  for(var j=0;j<n;j++){var k=2+Math.floor(Math.random()*3),f=3200+Math.random()*900;
   for(var i=0;i<k;i++){desis(0.07,"bandpass",f,f*1.35,0.16,4,t);t+=0.09}
   t+=0.35+Math.random()*0.3}}
};
/* murattal Syaikh Mishary Alafasy (butuh internet) */
var aud=null;
function stopAud(){if(aud){try{aud.pause()}catch(e){}aud.onended=null;aud=null}}
function putar(n,i,selesai){
 stopAud();if(!D.sound){toast("Suara sedang dimatikan");return}
 var s=SM[n];if(!s||!s.g){toast("Murattal belum tersedia");return}
 var a=new Audio("https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+(s.g+i)+".mp3");aud=a;
 var gagal=function(){if(aud!==a)return;aud=null;toast("Murattal butuh internet. Di Blogger insya Allah bisa diputar.");if(selesai)selesai(false)};
 a.onended=function(){if(aud===a){aud=null;if(selesai)selesai(true)}};a.onerror=gagal;
 try{var p=a.play();if(p&&p.catch)p.catch(gagal)}catch(e){gagal()}
}

/* ---------- layar penuh ---------- */
function isFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement||R.classList.contains("thf-fs"))}
function enterFs(){var f=R.requestFullscreen||R.webkitRequestFullscreen;if(f){try{var p=f.call(R);if(p&&p.catch)p.catch(function(){})}catch(e){}}else R.classList.add("thf-fs")}
function exitFs(){R.classList.remove("thf-fs");try{if(document.fullscreenElement&&document.exitFullscreen){var p=document.exitFullscreen();if(p&&p.catch)p.catch(function(){})}else if(document.webkitFullscreenElement&&document.webkitExitFullscreen)document.webkitExitFullscreen()}catch(e){}}

/* ---------- kerangka layar ---------- */
R.innerHTML=HILLS+'<div class="thf-scr" id="thf-scr"><p class="thf-mid">Memuat...</p></div><canvas class="thf-fx" id="thf-fx"></canvas><div class="thf-toast" id="thf-toast" role="status" aria-live="polite">-</div>';
function setScreen(html){stopAud();hentiDengar();hentiRekam();var old=q1("#thf-scr"),n=document.createElement("div");n.className="thf-scr";n.id="thf-scr";n.innerHTML=html;R.replaceChild(n,old)}
var toastT;
function toast(m,ms){var t=q1("#thf-toast");t.textContent=m;t.classList.add("thf-show");clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("thf-show")},ms||2600)}
function msg(m){var e=q1("#thf-msg");if(e)e.textContent=m}
function sndBtn(){return '<button class="thf-ib" id="thf-snd" aria-label="'+(D.sound?"Matikan suara":"Nyalakan suara")+'">'+(D.sound?IC.on:IC.off)+'</button>'}
function fsBtn(){return '<button class="thf-ib" id="thf-fsb" aria-label="Layar penuh">'+IC.fs+'</button>'}
function bindHud(onX){
 var x=q1("#thf-x");if(x)x.onclick=function(){snd.daun();onX()};
 var s=q1("#thf-snd");if(s)s.onclick=function(){D.sound=!D.sound;save();siapAudio();if(!D.sound)stopAud();snd.daun();s.outerHTML=sndBtn();bindHud(onX)};
 var f=q1("#thf-fsb");if(f)f.onclick=function(){isFs()?exitFs():enterFs()};
}
function sheet(html){
 var old=q1("#thf-pop");if(old)old.parentNode.removeChild(old);
 var el=document.createElement("div");el.className="thf-pop";el.id="thf-pop";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.innerHTML='<div class="thf-popc">'+html+'</div>';q1("#thf-scr").appendChild(el);
 Array.prototype.forEach.call(el.querySelectorAll("[data-intensif]"),function(b){b.onclick=function(e){if(e)e.preventDefault();snd.daun();intensifScr()}});
 el.addEventListener("click",function(e){if(e.target===el)tutupSheet()});
 return el;
}
function tutupSheet(){var el=q1("#thf-pop");if(el)el.parentNode.removeChild(el)}

/* ---------- daun berjatuhan pelan, tertiup angin ---------- */
var fx=q1("#thf-fx"),fxc=fx.getContext("2d"),parts=[],fxRun=false,COLS=["#4caf6e","#7fcf95","#2f8f5b","#a8d86e","#c9e27a","#5fbf7f"];
function fxSize(){var w=R.clientWidth,h=R.clientHeight,dp=window.devicePixelRatio||1;if(fx.width!==w*dp||fx.height!==h*dp){fx.width=w*dp;fx.height=h*dp;fxc.setTransform(dp,0,0,dp,0,0)}return{w:w,h:h}}
function addP(p){p.ph=Math.random()*6.3;p.amp=0.4+Math.random()*0.6;p.r0=Math.random()*6.3;parts.push(p);if(!fxRun){fxRun=true;requestAnimationFrame(tick)}}
function petals(n){if(reduce)return;var z=fxSize();for(var i=0;i<n;i++)addP({x:-40+Math.random()*(z.w+20),y:-15-Math.random()*z.h*0.5,vx:0.25+Math.random()*0.45,vy:0.7+Math.random()*0.6,g:0,max:1.3,c:COLS[i%COLS.length],s:7+Math.random()*5})}
function burstAt(el,n){
 if(reduce||!el)return;fxSize();
 var a=el.getBoundingClientRect(),b=R.getBoundingClientRect(),x=a.left-b.left+a.width/2,y=a.top-b.top+a.height/2;
 n=Math.min(n,8);for(var i=0;i<n;i++)addP({x:x+(Math.random()-0.5)*a.width*0.6,y:y,vx:(Math.random()-0.5)*1.6,vy:-1.6-Math.random()*1.2,g:0.05,max:1.2,c:COLS[i%COLS.length],s:6+Math.random()*4});
}
function tick(){
 var z=fxSize();fxc.clearRect(0,0,z.w,z.h);
 parts=parts.filter(function(p){return p.y<z.h+30&&p.x<z.w+40});
 parts.forEach(function(p){
  p.vy=Math.min(p.vy+p.g,p.max);p.ph+=0.035;p.x+=p.vx+Math.sin(p.ph)*p.amp;p.y+=p.vy;
  var r=p.r0+Math.sin(p.ph)*0.7,s=p.s;
  fxc.save();fxc.translate(p.x,p.y);fxc.rotate(r);fxc.scale(1,0.6+0.4*Math.abs(Math.cos(p.ph)));
  fxc.fillStyle=p.c;fxc.beginPath();fxc.moveTo(-s,0);fxc.quadraticCurveTo(0,-s*0.65,s,0);fxc.quadraticCurveTo(0,s*0.65,-s,0);fxc.fill();
  fxc.strokeStyle="rgba(255,255,255,.55)";fxc.lineWidth=1;fxc.beginPath();fxc.moveTo(-s*0.8,0);fxc.lineTo(s*0.8,0);fxc.stroke();
  fxc.restore();
 });
 if(parts.length)requestAnimationFrame(tick);else{fxRun=false;fxc.clearRect(0,0,z.w,z.h)}
}

/* =============== LAYAR PEMBUKA =============== */
var ST_BG='<div class="thf-stbg" aria-hidden="true"><svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">'+
 '<defs><linearGradient id="thfsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6fb"/><stop offset=".45" stop-color="#e4f5fb"/><stop offset="1" stop-color="#f3fbe9"/></linearGradient></defs>'+
 '<rect width="390" height="844" fill="url(#thfsky)"/>'+
 '<g transform="translate(18 92) scale(1.1)">'+CLOUD+'</g><g transform="translate(300 40) scale(1.25)">'+CLOUD+'</g><g transform="translate(310 190) scale(.9)">'+CLOUD+'</g>'+
 '<path d="M0 430 Q90 370 200 410 T390 380 V844 H0Z" fill="#cfeec0"/>'+
 '<path d="M0 500 Q120 450 230 485 T390 470 V844 H0Z" fill="#b9e3a4"/>'+
 '<path d="M0 640 Q130 600 260 640 T390 630 V844 H0Z" fill="#e8f6dc"/>'+
 '<path d="M0 780 Q110 730 220 770 T390 750 V844 H0Z" fill="#a9db8f"/>'+
 '<g fill="#7cc66a"><circle cx="8" cy="30" r="40"/><circle cx="52" cy="6" r="34"/><circle cx="382" cy="26" r="40"/><circle cx="350" cy="0" r="30"/><circle cx="20" cy="830" r="42"/><circle cx="70" cy="844" r="36"/><circle cx="370" cy="830" r="44"/><circle cx="325" cy="848" r="34"/></g>'+
 '<g fill="#5fb05a"><circle cx="-6" cy="60" r="26"/><circle cx="396" cy="62" r="26"/><circle cx="-4" cy="800" r="26"/><circle cx="394" cy="800" r="28"/></g>'+
 '<svg x="16" y="478" width="30" height="42" viewBox="0 0 40 56">'+flInner("mawar")+'</svg>'+
 '</svg></div>';
var ST_MEJA='<svg class="thf-meja" viewBox="0 0 340 120" aria-hidden="true">'+
 '<rect x="40" y="88" width="10" height="32" rx="3" fill="#b9763d"/><rect x="290" y="88" width="10" height="32" rx="3" fill="#b9763d"/>'+
 '<rect x="6" y="72" width="328" height="22" rx="8" fill="#d99a55"/><rect x="6" y="70" width="328" height="10" rx="5" fill="#ecb672"/>'+
 '<path d="M170 34 C140 20 102 20 76 26 L72 72 C100 66 140 66 170 78 Z" fill="#fffaf0" stroke="#c98b46" stroke-width="2.5" stroke-linejoin="round"/>'+
 '<path d="M170 34 C200 20 238 20 264 26 L268 72 C240 66 200 66 170 78 Z" fill="#fffaf0" stroke="#c98b46" stroke-width="2.5" stroke-linejoin="round"/>'+
 '<path d="M88 38h64M88 48h64M90 58h60M188 38h64M188 48h64M190 58h60" stroke="#e8d5b5" stroke-width="3" stroke-linecap="round"/>'+
 '<path d="M166 76 v16 l4 -4 l4 4 v-16" fill="#3e9c5a"/>'+
 '<path d="M22 46 h40 l-6 26 h-28z" fill="#ffffff" stroke="#dfe7e2" stroke-width="2"/>'+
 '<path d="M42 46 C40 34 30 28 24 26 C30 36 34 42 42 46 Z M42 46 C44 32 54 26 60 24 C56 34 50 42 42 46 Z" fill="#4caf6e"/>'+
 '<g fill="#ffffff" stroke="#e5ece8" stroke-width="1"><circle cx="34" cy="30" r="5"/><circle cx="48" cy="24" r="5"/><circle cx="54" cy="36" r="5"/></g><g fill="#f6c445"><circle cx="34" cy="30" r="2"/><circle cx="48" cy="24" r="2"/><circle cx="54" cy="36" r="2"/></g>'+
 '<rect x="270" y="56" width="58" height="15" rx="3" fill="#f6c445"/><rect x="270" y="60" width="54" height="7" fill="#fff4cc"/>'+
 '<rect x="274" y="42" width="54" height="15" rx="3" fill="#3e9c5a"/><rect x="278" y="46" width="50" height="7" fill="#e3f5e9"/>'+
 '<g fill="#ffffff"><circle cx="110" cy="80" r="4"/><circle cx="240" cy="80" r="4"/></g><g fill="#f6c445"><circle cx="110" cy="80" r="1.6"/><circle cx="240" cy="80" r="1.6"/></g>'+
 '</svg>';
var ST_LOGO='<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M16 8C12 4 6 4 2 5v14c4-1 10-1 14 3z" fill="#f6c445"/><path d="M16 8c4-4 10-4 14-3v14c-4-1-10-1-14 3z" fill="#4caf6e"/><path d="M16 8v14" stroke="#2f8f5b" stroke-width="1.6"/></svg>';
var ST_ICON={
 ws:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 10C15 6 8 6 4 7v24c4-1 11-1 16 3z" fill="#3e9c5a"/><path d="M20 10c5-4 12-4 16-3v24c-4-1-11-1-16 3z" fill="#4caf6e"/><path d="M9 14h7M9 19h7M24 14h7M24 19h7" stroke="#f6c445" stroke-width="2" stroke-linecap="round"/></svg>',
 star:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l5 10.4 11.4 1.3-8.4 7.8 2.3 11.2L20 29.2 9.7 34.7 12 23.5 3.6 15.7 15 14.4z" fill="#f6c445" stroke="#e0a91f" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 gift:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="16" width="28" height="20" rx="3" fill="#b49be3"/><rect x="4" y="11" width="32" height="8" rx="2.5" fill="#9a7fd1"/><rect x="18" y="11" width="4" height="25" fill="#f08ab3"/><path d="M20 11c-3-6-10-6-9-1 1 3 6 2 9 1zM20 11c3-6 10-6 9-1-1 3-6 2-9 1z" fill="#e2669a"/></svg>',
 sprout:'<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="34" rx="14" ry="4" fill="#8a5a2b"/><path d="M20 33V18" stroke="#3e9c5a" stroke-width="3" stroke-linecap="round"/><path d="M20 21c-8 0-12-5-12-11 8 0 12 5 12 11zM20 19c0-7 4-12 12-12 0 7-4 12-12 12z" fill="#4caf6e"/></svg>',
 gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" fill="#ffffff"/><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4z" fill="#3a8ee6"/><circle cx="12" cy="12" r="3.2" fill="#ffffff"/></svg>',
 pen:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z" fill="#7a8f86"/><path d="M14 7l3 3" stroke="#ffffff" stroke-width="1.5"/></svg>',
 kstar:function(c,s){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" fill="'+c+'" stroke="'+s+'" stroke-width="1.2" stroke-linejoin="round"/></svg>'}
};
var KIDC=[["#fff0bf","#f2c94c","#f6c445","#d9a520","#7a5a00"],["#ddeffd","#9fcdf3","#5fb1f0","#3a8ee6","#1f5f99"],["#fde3ee","#f3b1cb","#f08ab3","#d9608f","#8f2f58"],["#e3f5e9","#a9dbbb","#5fbf7f","#2f8f5b","#1f6e43"]];
function start(){
 var names=Object.keys(D.kids),chosen=D.cur&&D.kids[D.cur]?D.cur:"";
 setScreen(ST_BG+'<div class="thf-main thf-stm">'+
  '<div class="thf-sttop"><span class="thf-logo">'+ST_LOGO+'Hurufa</span><span class="thf-stbtns"><button class="thf-gear thf-info" id="thf-info" aria-label="Info Hurufa"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#4caf6e"/><circle cx="12" cy="7.3" r="1.6" fill="#ffffff"/><rect x="10.6" y="10.3" width="2.8" height="7.6" rx="1.4" fill="#ffffff"/></svg></button><button class="thf-gear" id="thf-gear" aria-label="Pengaturan">'+ST_ICON.gear+'</button></span></div>'+
  '<div class="thf-title"><span class="thf-ray thf-rl"></span><span class="thf-ray thf-rr"></span><h1><span class="thf-t1">Taman</span><span class="thf-t2">Murojaah</span></h1><p class="thf-rib">Murojaah hafalan, bedakan ayat-ayat yang mirip, lalu tanam bunganya.</p></div>'+
  ST_MEJA+
  '<div class="thf-stcard"><h3><svg viewBox="0 0 30 30" aria-hidden="true"><ellipse cx="15" cy="27" rx="10" ry="3" fill="#8a5a2b"/><path d="M15 26V15" stroke="#3e9c5a" stroke-width="2.4" stroke-linecap="round"/><path d="M15 17c-6 0-9-3-9-8 6 0 9 3 9 8zM15 15c0-5 3-8 9-8 0 5-3 8-9 8z" fill="#4caf6e"/></svg>Siapa yang murojaah hari ini?</h3>'+
  (names.length?'<div class="thf-kids">'+names.map(function(n,i){var c=KIDC[i%KIDC.length];return '<button class="thf-kid2'+(n===chosen?' thf-sel':'')+'" data-n="'+esc(n)+'" style="background:'+c[0]+';border-color:'+c[1]+';color:'+c[4]+';box-shadow:0 4px 0 '+c[1]+'">'+ST_ICON.kstar(c[2],c[3])+esc(n)+'</button>'}).join("")+'</div><p class="thf-or">atau tulis nama baru</p>':'')+
  '<label class="thf-inbox">'+ST_ICON.pen+'<input id="thf-name" maxlength="20" autocomplete="off" placeholder="Tulis nama di sini" aria-label="Nama anak"></label></div>'+
  '<div class="thf-ctaw"><span class="thf-ray2 thf-rl2"></span><button class="thf-cta" id="thf-go"><span id="thf-golbl">Mulai Murojaah</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" stroke="#e14d80" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></i></button><span class="thf-ray2 thf-rr2"></span></div>'+
  '<p class="thf-site"><span></span>hurufa.com<span></span></p>'+
  '</div>');
 var inp=q1("#thf-name"),lbl=q1("#thf-golbl");
 function label(){lbl.textContent=(!inp.value.trim()&&chosen)?"Lanjut Murojaah":"Mulai Murojaah"}
 qa(".thf-kid2").forEach(function(b){b.onclick=function(){siapAudio();snd.daun();chosen=b.getAttribute("data-n");inp.value="";qa(".thf-kid2").forEach(function(x){x.classList.toggle("thf-sel",x===b)});label()}});
 inp.oninput=function(){if(inp.value.trim())qa(".thf-kid2").forEach(function(x){x.classList.remove("thf-sel")});label()};
 inp.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();masuk()}};
 q1("#thf-go").onclick=masuk;label();
 q1("#thf-info").onclick=function(){siapAudio();snd.daun();infoHurufa()};
 q1("#thf-gear").onclick=function(){siapAudio();snd.daun();pengaturan()};
 function masuk(){
  var n=inp.value.replace(/\s+/g," ").trim().slice(0,20)||chosen;
  if(!n){toast("Tulis namamu dulu, ya");inp.focus();return}
  if(!D.kids[n]&&jmlNama()>=batasNama()){siapAudio();penuhNama();return}
  D.cur=n;kid();save();siapAudio();snd.angin();snd.burung(0.5);enterFs();petals(10);taman();
 }
}
function batasNama(){return isPrem()?BATAS_NAMA.intensif:BATAS_NAMA.gratis}
function jmlNama(){return Object.keys(D.kids).length+(D.hapusTgl===hariIni()?(D.hapusN||0):0)}
function penuhNama(){
 var pr=isPrem();
 sheet('<h2>Nama anak sudah penuh</h2><p>Perangkat ini bisa dipakai untuk '+batasNama()+' nama anak'+(pr?' dengan Paket Intensif':' pada versi gratis')+'. Pilih nama yang sudah ada, atau hapus satu nama di Pengaturan.</p>'+
  (D.hapusTgl===hariIni()?'<p class="thf-small">Nama yang dihapus hari ini baru bisa diganti nama baru besok.</p>':'')+
  (pr?'':'<p class="thf-small">Paket Intensif bisa dipakai sampai '+BATAS_NAMA.intensif+' nama anak.</p><button class="thf-go2" data-intensif="1">Info Paket Intensif</button>')+
  '<button class="thf-link" id="thf-pl">Tutup</button>');
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}
function hapusNama(){
 var names=Object.keys(D.kids);
 sheet('<h2>Hapus nama anak</h2>'+(names.length?'<p class="thf-small">Progres dan rapor nama itu ikut terhapus. Nama baru pengganti bisa dibuat besok.</p><div class="thf-hpl">'+names.map(function(n){return '<button class="thf-go2 thf-soft" data-n="'+esc(n)+'">Hapus '+esc(n)+'</button>'}).join("")+'</div>':'<p>Belum ada nama anak.</p>')+'<button class="thf-link" id="thf-pl">Tutup</button>');
 qa(".thf-hpl button").forEach(function(b){b.onclick=function(){var n=b.getAttribute("data-n");
  sheet('<h2>Hapus '+esc(n)+'?</h2><p>Progres, bunga, dan rapor '+esc(n)+' akan hilang.</p><div class="thf-grid2"><button class="thf-go2 thf-soft" id="thf-btl">Batal</button><button class="thf-go2" id="thf-ya">Ya, hapus</button></div>');
  q1("#thf-btl").onclick=function(){snd.daun();hapusNama()};
  q1("#thf-ya").onclick=function(){delete D.kids[n];if(D.hapusTgl!==hariIni()){D.hapusTgl=hariIni();D.hapusN=0}D.hapusN++;if(D.cur===n)D.cur="";save();snd.daun();tutupSheet();start();toast("Nama "+n+" dihapus")};
 }});
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}
function bagikan(){
 var teks=TEKS_BAGIKAN+"\n"+URL_GAME;
 function wa(){window.open("https://wa.me/?text="+encodeURIComponent(teks),"_blank")}
 try{if(navigator.share){navigator.share({title:"Taman Murojaah",text:TEKS_BAGIKAN,url:URL_GAME}).catch(function(e){if(!e||e.name!=="AbortError")wa()});return}}catch(e){}
 wa();
}
function resetSemua(){
 sheet('<h2>Reset semua data?</h2><p>Semua nama anak, progres, rapor, setoran, dan Paket Intensif di perangkat ini akan dihapus, seperti aplikasi baru dipakai.</p><div class="thf-grid2"><button class="thf-go2 thf-soft" id="thf-btl">Batal</button><button class="thf-go2" id="thf-ya">Ya, reset</button></div>');
 q1("#thf-btl").onclick=function(){snd.daun();tutupSheet()};
 q1("#thf-ya").onclick=function(){D={cur:"",sound:true,kids:{}};save();tutupSheet();start();toast("Data direset")};
}
function infoHurufa(){
 sheet('<h2>Info Hurufa</h2>'+
  '<nav class="thf-stnav thf-infonav">'+
  '<button id="thf-iws">'+ST_ICON.ws+'<b>Worksheet Gratis</b></button>'+
  '<button data-intensif="1">'+ST_ICON.star+'<b>Paket Intensif</b></button>'+
  '<button id="thf-itb">'+ST_ICON.gift+'<b>Tanbih</b></button>'+
  '<a href="'+URL_TELEGRAM+'" target="_blank" rel="noopener">'+ST_ICON.sprout+'<b>Bersama Hurufa</b></a>'+
  '</nav><button class="thf-go2 thf-soft thf-share" id="thf-ibg">'+IC_SHARE+'Bagikan Taman Murojaah</button><button class="thf-link" id="thf-pl">Tutup</button>');
 q1("#thf-ibg").onclick=function(){snd.daun();bagikan()};
 q1("#thf-iws").onclick=function(){snd.daun();temanSheet()};
 q1("#thf-itb").onclick=function(){snd.daun();tanbih()};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}
function pengaturan(){
 sheet('<h2>Pengaturan</h2>'+
  '<button class="thf-go2" id="thf-psnd">Suara: '+(D.sound?'nyala':'mati')+'</button>'+
  '<button class="thf-go2" id="thf-pfs">Layar penuh</button>'+
  '<button class="thf-go2" id="thf-ptb">Tanbih</button>'+
  '<button class="thf-go2" id="thf-phn">Hapus nama anak</button>'+
  '<button class="thf-link" id="thf-pl">Tutup</button>');
 q1("#thf-phn").onclick=function(){snd.daun();hapusNama()};
 q1("#thf-psnd").onclick=function(){D.sound=!D.sound;save();if(!D.sound)stopAud();snd.daun();q1("#thf-psnd").textContent="Suara: "+(D.sound?"nyala":"mati")};
 q1("#thf-pfs").onclick=function(){isFs()?exitFs():enterFs();tutupSheet()};
 q1("#thf-ptb").onclick=function(){snd.daun();tanbih()};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}

/* =============== MATERI & PAKET INTENSIF =============== */
var AB="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var IC_SHARE='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="#3e9c5a"/><circle cx="6" cy="12" r="3" fill="#3e9c5a"/><circle cx="18" cy="19" r="3" fill="#3e9c5a"/><path d="M8.6 10.7l6.8-4M8.6 13.3l6.8 4" stroke="#3e9c5a" stroke-width="2"/></svg>';
function h32(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h>>>0}
function cekKode(c){
 var low=String(c||"").toLowerCase().replace(/\s+/g,"");
 for(var i=0;i<KODE_AKSES.length;i++)if(low===KODE_AKSES[i].toLowerCase().replace(/\s+/g,""))return true;
 c=String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length===10&&c.slice(0,2)==="TM")return KODE_TM.indexOf(h32(c.slice(2)+KODE_SALT).toString(16))>=0;if(c.slice(0,3)==="THF")c=c.slice(3);if(c.length!==8)return false;
 for(i=0;i<8;i++)if(AB.indexOf(c.charAt(i))<0)return false;
 var h=h32(c.slice(0,6)+KODE_SALT);return c.slice(6)===AB.charAt(h%32)+AB.charAt((h>>>5)%32);
}
function isPrem(){return !!D.premium}
function tier(){return isPrem()?"intensif":"gratis"}
function bolehN(v){return v===SOAL.gratis||(v===SOAL.intensif&&isPrem())}
function tglNo(t){var a=String(t).split("-");return Math.floor(Date.UTC(+a[0],+a[1]-1,+a[2])/864e5)}
function sisaCoba(d){if(!D.mulai){D.mulai=hariIni();save()}return Math.max(0,d-(tglNo(hariIni())-tglNo(D.mulai)))}
var BTN_INT='<button class="thf-intb" data-intb="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.5 6.2 20l1.6-6.6L2.6 8.9l6.8-.6z" fill="#ffe28a"/></svg>Intensif</button>';
function judulGrp(nama,d){var n=sisaCoba(d);return '<h4 class="thf-grp">'+nama+(isPrem()?'':' &middot; '+(n?'<span class="thf-grpg">'+(n>1?'Gratis sampai '+n+' hari lagi':'Gratis sampai hari ini')+'</span>':BTN_INT))+'</h4>'}
function nLatihan(){return bolehN(D.nSoal)?D.nSoal:SOAL[tier()]}
function nHarian(){return HARIAN[tier()]}
function kunci(m){if(isPrem())return "";if(m==="kosa"||m==="tjMateri"||m==="tjLatihan")return "intensif";if(LANJUT1.indexOf(m)>=0&&!sisaCoba(COBA1))return "intensif";if(LANJUT2.indexOf(m)>=0&&!sisaCoba(COBA2))return "intensif";return ""}
function aktifkanKode(v,ok){
 if(cekKode(v)){D.premium=true;D.kode=String(v).trim();save();snd.selesai();petals(12);toast("Alhamdulillah, Paket Intensif aktif");taman();return true}
 return false;
}
function terbuka(L){return !!(L.free||isPrem())}
function lvById(id){for(var i=0;i<LEVELS.length;i++)if(LEVELS[i].id===id)return LEVELS[i];return LEVELS[0]}
function curLv(){var L=lvById(D.level);return terbuka(L)?L:LEVELS[0]}
function inLs(s,Ls){for(var i=0;i<Ls.length;i++)if(s>=Ls[i].min&&s<=Ls[i].max)return true;return false}
function openLs(){return LEVELS.filter(terbuka)}
function numsIn(Ls){var r=[];for(var n=58;n<=114;n++)if(inLs(n,Ls))r.push(n);return r}
function suratIn(Ls){return numsIn(Ls).filter(adaTeks).map(function(n){return SM[n]})}
function itemsIn(Ls){return ITEMS.filter(function(x){return inLs(x.s,Ls)})}
function sambungOK(x,Ls){return !!x.p&&ITEMS.some(function(y){return y.g===x.g&&y.e!==x.e&&inLs(y.s,Ls)})}
function awalSama(a,b){var x=normAr(a).split(/\s+/).filter(Boolean),y=normAr(b).split(/\s+/).filter(Boolean),n=0;while(n<x.length&&n<y.length&&x[n]===y[n])n++;return n}
function miripLain(x,Ls){var nx=normAr(x.full),seen={};seen[nx]=1;return ITEMS.filter(function(y){if(y.g!==x.g||y.s===x.s||!inLs(y.s,Ls)||awalSama(x.full,y.full)<MIRIP_MIN)return false;var ny=normAr(y.full);if(seen[ny])return false;seen[ny]=1;return true})}
function ayatUnik(Ls){var r=[];suratIn(Ls).forEach(function(s){s.a.forEach(function(t,i){if(CNT[t]===1&&kata(t).length>=2)r.push({g:-1,s:s.n,a:i+1,full:t,p:"",e:t})})});return r}
function hariIni(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function sudahHariIni(m){return kid().day[m]===hariIni()}
function terbatas(m){return !isPrem()&&sudahHariIni(m)}
function butuhTeks(Ls,cb){
 var kurang=Ls.filter(function(L){return L.juz&&numsIn([L]).some(function(n){return !adaTeks(n)})});
 if(!kurang.length){cb();return}
 toast("Mengunduh teks "+kurang.map(function(L){return L.name}).join(" dan ")+"...",4000);
 Promise.all(kurang.map(function(L){return muatJuz(L.juz)})).then(function(){toast("Teks siap. Bismillah!");cb()},function(){
  sheet('<h2>Teks belum bisa diunduh</h2><p>Teks '+kurang.map(function(L){return L.name}).join(" dan ")+' perlu internet untuk diunduh sekali. Setelah itu tersimpan di HP ini. Coba lagi saat tersambung internet.</p><button class="thf-go2" id="thf-pl">Mengerti</button>');
  q1("#thf-pl").onclick=tutupSheet;
 });
}

/* =============== TAMAN (menu utama) =============== */
var kicauT=0,tzNow=0;
function taman(){
 if(Date.now()-kicauT>20000){kicauT=Date.now();setTimeout(function(){snd.burung()},400)}
 var k=kid(),tot=totalFl(k),lv=lvl(tot),Kb=TAMAN[lv],N=TAMAN[lv+1],tz=tzNow,H=TAMAN_TINGGI[tz],MAXB=[24,30,40,48][tz];
 var pct=N?Math.round((tot-Kb.at)/(N.at-Kb.at)*100):100;
 var bed=[],c={};MODE_KEYS.forEach(function(m){c[m]=k.fl[m]||0});
 var more=true;while(more&&bed.length<MAXB){more=false;MODE_KEYS.forEach(function(m){if(c[m]>0&&bed.length<MAXB){bed.push(MODES[m].fl);c[m]--;more=true}})}
 var L=curLv(),pr=isPrem(),hDone=sudahHariIni("harian"),iDone=sudahHariIni("intensif");
 var awan='<svg viewBox="0 0 64 40" aria-hidden="true">'+CLOUD+'</svg>';
 var tunas='<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true"><ellipse cx="15" cy="27" rx="12" ry="4" fill="#b98a5e"/><path d="M15 26V16" stroke="#4caf6e" stroke-width="2.4" stroke-linecap="round"/><path d="M15 18c-5 0-7-3-7-7 5 0 7 3 7 7zM15 16c0-4 2-7 7-7 0 4-2 7-7 7z" fill="#5fbf7f"/></svg>';
 var scene='<div class="thf-scene thf-tz'+tz+'" style="height:'+H+'px" role="img" aria-label="Taman '+esc(D.cur)+', '+tot+' bunga">'+
  '<span class="thf-sun"></span><div class="thf-cl thf-c1">'+awan+'</div><div class="thf-cl thf-c2">'+awan+'</div><div class="thf-cl thf-c3">'+awan+'</div>'+
  '<svg class="thf-shill" viewBox="0 0 320 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38 Q80 8 170 32 T320 24 V80 H0Z" fill="#d3eecd"/><path d="M0 56 Q110 30 210 52 T320 46 V80 H0Z" fill="#a9dc9f"/></svg>'+
  (bed.length?'<div class="thf-bed">'+bed.map(function(t){return flower(t)}).join("")+'</div>'+(tot>MAXB?'<span class="thf-more">+'+(tot-MAXB)+' bunga</span>':'')
   :'<div class="thf-bed">'+Array(tz>1?9:7).join(tunas)+'</div><p class="thf-empty">Tamanmu masih kosong. Selesaikan satu murojaah untuk menanam bunga pertama.</p>')+
  '</div>';
 var selesai='Selesai hari ini';
 var mulaiDi=(function(){for(var i=0;i<MULAI_URUT.length;i++)if(!(k.play[MULAI_URUT[i]]>0)&&!kunci(MULAI_URUT[i]))return MULAI_URUT[i];return "harian"})();
 function kartu(m){
  var kc=kunci(m),lock=!!kc,dn=m!=="setoran"&&m!=="kosa"&&m!=="tjMateri"&&sudahHariIni(m),w=(m===mulaiDi);
  var des=m==="harian"?"":MODES[m].sub;
  var cnt=m==="harian"?nHarian()+" soal/hari":m==="setoran"?"":m==="tjMateri"&&!kc?TJ_KEYS.length+" hukum":kc==="intensif"?"Khusus Intensif":m==="kosa"?KOSA.length+" kata":(pr?nLatihan()+" soal, berulang tanpa batasan":nLatihan()+" soal/hari");
  var sub=des+'<em class="thf-cnt">'+cnt+'</em>';
  return '<button class="thf-mode'+(m==="harian"?' thf-wide':'')+(w&&!dn?' thf-wig':'')+(lock?' thf-lockc thf-lk-'+kc:'')+'" data-m="'+m+'">'+(w&&!dn?'<b class="thf-here">Mulai di sini</b>':'')+(dn?'<span class="thf-done" aria-label="Selesai hari ini">'+IC.check+'</span>':'')+(m==="harian"?modeIcon(m)+'<span class="thf-wtx"><strong>'+MODES[m].name+'</strong><span>'+sub+'</span></span>':modeIcon(m)+'<strong>'+MODES[m].name+(lock?' '+LOCK_U:'')+'</strong><span>'+sub+'</span>')+'</button>';
 }
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Ganti pemain">'+IC.x+'</button><span class="thf-chip">'+esc(D.cur)+'</span><span class="thf-sp"></span>'+sndBtn()+fsBtn()+'</div>'+
  '<div class="thf-main thf-pad">'+
  '<div class="thf-card"><div class="thf-row2"><h2>'+esc(Kb.name)+'</h2><span class="thf-chip">'+flower("mawar")+'<span class="thf-pts">'+tot+'</span>&nbsp;bunga</span></div>'+scene+
  '<div class="thf-tzb"><button class="thf-tzbtn" id="thf-tzkecil" aria-label="Perkecil taman"'+(tz===0?' disabled':'')+'>'+IC.minus+'Perkecil taman</button><button class="thf-tzbtn" id="thf-tzbesar" aria-label="Perbesar taman"'+(tz===3?' disabled':'')+'>'+IC.plus+'Perbesar taman</button></div>'+
  '<div class="thf-bar"><i style="width:'+pct+'%"></i></div><p class="thf-small">'+(N?(N.at-tot)+' bunga lagi menuju '+esc(N.name):'Masya Allah, tamanmu sudah paling indah')+'</p></div>'+
  '<div class="thf-nsoal"><span>Pilih jumlah soal:</span>'+[["gratis",""],["intensif",LOCK_U]].map(function(o){var v=SOAL[o[0]],bisa=bolehN(v);return '<button class="thf-ns'+(nLatihan()===v?' thf-sel':'')+(bisa?'':' thf-nsl')+'" data-v="'+v+'" data-t="'+o[0]+'">'+(bisa?'':o[1])+v+'</button>'}).join("")+'</div>'+
  '<div class="thf-modes">'+kartu("harian")+'<h4 class="thf-grp">Latihan Dasar</h4>'+LATIHAN_INTI.map(kartu).join("")+''+judulGrp("Latihan Lanjutan 1",COBA1)+LANJUT1.map(kartu).join("")+judulGrp("Latihan Lanjutan 2",COBA2)+LANJUT2.map(kartu).join("")+'</div>'+
  '<h3 class="thf-sec">Setoran dan kosakata</h3>'+
  '<div class="thf-modes">'+["setoran","kosa"].map(kartu).join("")+'</div>'+
  '<h3 class="thf-sec">Tajwid'+(pr?'':' &middot; '+BTN_INT)+'</h3>'+
  '<div class="thf-modes">'+["tjMateri","tjLatihan"].map(kartu).join("")+'</div>'+
  '<p class="thf-brand">Taman Murojaah by Hurufa &middot; hurufa.com &middot; t.me/hurufacom</p></div>'+
  '<button class="thf-fab" id="thf-fab" aria-label="Setoran hafalan">'+IC.mic+'<span>Setoran</span></button>'+
  '<div class="thf-dock">'+
  '<div class="thf-drow">'+
  '<button class="thf-dbtn thf-d1" id="thf-materi"><svg viewBox="0 0 40 56" aria-hidden="true"><path d="M20 18C14 13 8 13 4 14v28c4-1 10-1 16 4z" fill="#ffffff" stroke="#d9822b" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 18c6-5 12-5 16-4v28c-4-1-10-1-16 4z" fill="#ffffff" stroke="#d9822b" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 22h8M8 28h8M24 22h8M24 28h8" stroke="#f3c08f" stroke-width="2" stroke-linecap="round"/></svg><span><small>Pilih materi:</small><strong>'+L.name+'</strong></span></button>'+
  '<button class="thf-dbtn thf-d2" id="thf-intensif">'+flower("lavender")+'<span><strong>Kuis Intensif</strong><small>'+(pr?(iDone?IC.check.replace("<svg",'<svg class="thf-ck"')+selesai:KUIS_INTENSIF+' soal'):LOCK_U+KUIS_INTENSIF+' soal')+'</small></span></button>'+
  '<button class="thf-dbtn thf-d3" id="thf-rap"><svg viewBox="0 0 30 38" aria-hidden="true"><rect x="3" y="5" width="24" height="31" rx="4" fill="#ffffff" stroke="#4a8fc0" stroke-width="2.5"/><rect x="10" y="2" width="10" height="7" rx="2" fill="#4a8fc0"/><path d="M9 17h12M9 23h12M9 29h8" stroke="#a9cde6" stroke-width="2.5" stroke-linecap="round"/></svg><span><strong>Rapor</strong><small>'+esc(D.cur)+'</small></span></button>'+
  '</div>'+
  '<div class="thf-drow2"><button class="thf-ws" id="thf-ws"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="#ffffff" stroke="#b84677" stroke-width="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" stroke="#e2669a" stroke-width="2" stroke-linecap="round"/></svg>Akses worksheet islami</button><button class="thf-tbn" id="thf-tanbih">Tanbih</button></div>'+
  '</div>');
 bindHud(function(){exitFs();start()});
 q1("#thf-tzkecil").onclick=function(){snd.daun();tzNow=Math.max(0,tz-1);taman()};
 qa(".thf-ns").forEach(function(b){b.onclick=function(){var v=+b.getAttribute("data-v");snd.daun();if(bolehN(v)){D.nSoal=v;save();taman()}else intensifScr()}});
 q1("#thf-tzbesar").onclick=function(){snd.daun();tzNow=Math.min(3,tz+1);taman()};
 q1("#thf-materi").onclick=function(){snd.daun();materiSheet()};
 q1("#thf-fab").onclick=function(){snd.daun();bukaMode("setoran")};
 qa("[data-intb]").forEach(function(b){b.onclick=function(){snd.daun();intensifScr()}});
 q1("#thf-intensif").onclick=function(){snd.daun();pr?startDaily("intensif"):intensifScr()};
 qa(".thf-mode").forEach(function(b){b.onclick=function(){snd.daun();bukaMode(b.getAttribute("data-m"))}});
 q1("#thf-rap").onclick=function(){snd.daun();rapor()};
 q1("#thf-tanbih").onclick=function(){snd.daun();tanbih()};
 q1("#thf-ws").onclick=function(){snd.daun();temanSheet()};
}
function materiSheet(lanjut){
 var L=curLv(),pr=isPrem(),h='';
 for(var j=30;j>=1;j--){
  var x=null;LEVELS.forEach(function(l){if(l.id==="j"+j)x=l});
  if(x){var o=terbuka(x);h+='<button class="thf-jz'+(x.id===L.id?' thf-sel':'')+(o?'':' thf-lock')+'" data-l="'+x.id+'"><strong>Juz '+j+'</strong><span>'+(x.id===L.id?'Sedang dipakai':o?'Tersedia':LOCK_U+'Intensif')+'</span></button>'}
  else h+='<button class="thf-jz thf-soon" data-j="'+j+'"><strong>Juz '+j+'</strong><span>Segera hadir untuk Intensif</span></button>';
 }
 sheet('<h2>Materi hafalan</h2><p>Pilih juz yang ingin dimurojaah.</p>'+(pr?'':'<button class="thf-ibtn" data-intensif="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.5 6.2 20l1.6-6.6L2.6 8.9l6.8-.6z" fill="#ffe28a"/></svg>Info Paket Intensif</button>')+'<div class="thf-juz">'+h+'</div><button class="thf-go2" id="thf-pl">Tutup</button>');
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
 qa(".thf-jz").forEach(function(b){b.onclick=function(){
  snd.daun();var j=b.getAttribute("data-j");
  if(j){toast("Juz "+j+" segera hadir, insya Allah");return}
  var x=lvById(b.getAttribute("data-l"));
  if(!terbuka(x)){intensifScr();return}
  D.level=x.id;save();tutupSheet();butuhTeks([x],lanjut||taman);
 }});
}
function bolehAjak(){var a=D.ajak||{};return !a.gabung&&a.hari!==hariIni()&&!(a.tunda&&Date.now()<a.tunda)}
function temanSheet(ajak,kunciT){
 var a=D.ajak=D.ajak||{};if(ajak){a.hari=hariIni();save()}
 sheet(ST_ICON.sprout.replace("<svg",'<svg class="thf-popic"')+(ajak?'<h2>Dapatkan worksheet islami gratis</h2>'+
  '<p>dan info aplikasi edukasi lain dari Hurufa, mulai dari matematika, adab, dan lainnya.</p>':'<h2>Gabung Teman Hurufa, gratis!</h2>'+
  '<p>Dapatkan worksheet islami pilihan dan aplikasi edukasi Hurufa, mulai dari matematika, adab, dan lainnya.</p>')+
  '<p class="thf-small">Untuk orang tua: pilih salah satu di bawah.</p>'+
  '<a class="thf-go thf-wa" href="'+URL_SALURAN_WA+'" target="_blank" rel="noopener">Gabung Saluran WhatsApp</a>'+
  '<a class="thf-go thf-tg" href="'+URL_TELEGRAM+'" target="_blank" rel="noopener">Gabung Channel Telegram</a>'+
  '<button class="thf-link" id="thf-pl">Nanti saja</button>');
 qa(".thf-wa,.thf-tg").forEach(function(x){x.addEventListener("click",function(){a.gabung=1;save()})});
 q1("#thf-pl").onclick=function(){if(ajak){a.nanti=(a.nanti||0)+1;if(a.nanti>=3){a.nanti=0;a.tunda=Date.now()+7*864e5}save()}snd.daun();tutupSheet()};
}
function tanbih(){
 sheet('<h2>Tanbih</h2>'+
  '<p class="thf-left thf-tb">Murojaah digital ini hanya alat bantu, <b>tidak menggantikan murojaah bersama ustadz/ustadzah dan orang tua</b>. Tetap setorkan hafalan kepada guru.</p>'+
  '<h3 class="thf-left">Untuk orang tua dan guru</h3><ul class="thf-list thf-left">'+
  '<li>Gratis: Juz 30, tiap latihan '+SOAL.gratis+' soal per hari, Kuis Harian '+HARIAN.gratis+' soal, setoran '+SETORAN_GRATIS.length+' surat pendek (An-Nas sampai Al-Fil).</li>'+
  '<li>Paket Intensif: Juz 30, 29, dan 28, latihan tanpa batas ('+SOAL.intensif+' soal per putaran), Kuis Harian '+HARIAN.intensif+' soal, Kuis Intensif '+KUIS_INTENSIF+' soal, kosakata Al-Qur\'an, dan setoran semua surat.</li>'+
  '<li>Salah tidak mengurangi poin. Setelah dua kali keliru, jawaban yang benar diberi cahaya. Ayat yang sering keliru tercatat di rapor.</li>'+
  '<li>Setoran: warna daun tiap ayat menunjukkan hasil setor suara. Hijau langsung benar, oranye benar setelah diulang, merah masih keliru, abu belum disetor.</li>'+
  '<li>Suara di aplikasi ini hanya angin, gemerisik daun, tetes air, dan kicau burung. Tanpa musik. Tanpa gambar makhluk bernyawa.</li>'+
  '<li>Data tersimpan hanya di perangkat ini.</li></ul>'+
  '<div class="thf-atrw"><h3 class="thf-left thf-atr" id="thf-atr">Atribusi</h3><ul class="thf-list thf-left">'+
  '<li>Teks Al-Qur\'an dari Tanzil Project (tanzil.net), lisensi CC BY 3.0. Teks ditampilkan tanpa diubah, hanya dipotong atau dikosongkan untuk kebutuhan soal.</li>'+
  '<li>Teks Juz 28 dan sebagian Juz 29 diunduh melalui alquran.cloud saat pertama dibuka (butuh internet sekali), lalu disimpan di HP ini.</li>'+
  '<li>Arti kosakata, arti nama surat, dan soal disusun oleh Hurufa. Bila menemukan kekeliruan, kabari kami di t.me/hurufacom.</li></ul></div>'+
  '<button class="thf-go2" id="thf-pl">Tutup</button>');
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
 var tk=0,tt=0;q1("#thf-atr").onclick=function(){var now=Date.now();tk=(now-tt<1500)?tk+1:1;tt=now;if(tk>=3){tk=0;resetSemua()}};
}
function bukaMode(m){
 if(m==="harian"){startDaily("harian");return}
 var kc=kunci(m);if(kc==="intensif"){intensifScr();return}if(kc==="teman"){temanSheet(false,true);return}
 if(m==="setoran"){daftarSetoran();return}
 if(m==="tjMateri"){tjMateriScr();return}
 if(terbatas(m)){batasPopup(false);return}
 if(m==="pasang"){startPasang();return}
 startMode(m);
}

/* =============== PAKET INTENSIF =============== */
function intensifScr(){
 var pr=isPrem();
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">Paket Intensif</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main"><div class="thf-card"><h2>Paket Intensif</h2>'+
  '<div class="thf-akses"><p><b>'+IC.check+' Akses Intensif:</b> Bebas mengakses seluruh latihan kapan saja.</p><p><b>'+flower("tulip")+' Akses Gratis:</b> Latihan Lanjutan 1 terbuka '+COBA1+' hari pertama, Latihan Lanjutan 2 terbuka '+COBA2+' hari pertama. Setelah itu, Latihan Dasar dan Kuis Harian tetap gratis.</p></div>'+
  '<table class="thf-tbl"><thead><tr><th></th><th>Gratis</th><th class="thf-ti"><small>Paket</small>Intensif</th></tr></thead><tbody>'+
  [["Materi","Juz 30",'Juz 30, 29, 28<em>+ juz lainnya menyusul</em>'],
   ["Sambung Ayat","ok"],["Mengenal Surat","ok"],["Dari Surat Mana?","coba1"],["Pasangkan","coba1"],["Kuis Harian","ok"],
   ["Ayat Mirip","coba"],["Lengkapi Ayat","coba"],["Lengkapi Surat","coba"],
   ["Kuis Intensif",null,KUIS_INTENSIF+" soal sering keliru"],["Kosakata Al-Qur'an",null,KOSA.length+" kata"],["Tajwid (materi + latihan)",null,TJ_KEYS.length+" hukum"],
   ["Soal per latihan",SOAL.gratis+"/hari",SOAL.intensif+", bisa diulang tanpa batas"],
   ["Setoran hafalan",SETORAN_GRATIS.length+" surat","Semua surat"],
   ["Nama anak",String(BATAS_NAMA.gratis),String(BATAS_NAMA.intensif)]].map(function(r){function c(v){return v===null?'<span class="thf-tlock">'+LOCK_U+'</span>':v==="ok"?IC.check:v==="coba"?'<span class="thf-tcoba">'+COBA2+' hari</span>':v==="coba1"?'<span class="thf-tcoba">'+COBA1+' hari</span>':v}var g=r[1],it=r.length>2?r[2]:"ok";return '<tr><th>'+esc(r[0])+'</th><td>'+c(g)+'</td><td class="thf-ti">'+c(it)+'</td></tr>'}).join("")+
  '</tbody></table>'+
  (pr?'<p class="thf-okbox">Paket Intensif sudah aktif di perangkat ini. Barakallahu fiikum.</p>':
  '<a class="thf-go thf-prem" href="'+URL_INTENSIF+'" target="_blank" rel="noopener">Lihat Paket Intensif</a>'+
  '<label class="thf-small" for="thf-kode">Punya kode akses? Masukkan di sini.</label><input id="thf-kode" class="thf-in" maxlength="30" autocomplete="off" autocapitalize="none" placeholder="Kode akses"><button class="thf-go2" id="thf-aktif">Aktifkan Intensif</button>')+
  '<p class="thf-small thf-mid">Paket Intensif berlaku untuk semua anak di perangkat ini.</p></div></div>');
 bindHud(function(){D.cur?taman():start()});
 var b=q1("#thf-aktif");if(!b)return;var inp=q1("#thf-kode");
 inp.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();b.click()}};
 b.onclick=function(){
  if(aktifkanKode(inp.value)){}
  else{snd.coba();toast("Kode belum cocok. Periksa lagi huruf dan angkanya.")}
 };
}
function batasPopup(selesaiBaru){
 sheet(flower("melati")+
  '<h2>'+(selesaiBaru?'Masya Allah, soal hari ini selesai!':'Soal harian selesai hari ini')+'</h2>'+
  '<p>Kembali lagi besok untuk soal baru, atau akses Intensif untuk soal tanpa batasan.</p>'+
  '<button class="thf-go thf-prem" id="thf-pi">Akses Intensif</button>'+
  '<button class="thf-go2" id="thf-pl">Latihan lain</button>'+
  (selesaiBaru?'<button class="thf-go2" id="thf-ph">Kembali ke halaman depan</button><button class="thf-link" id="thf-pc">Lihat hasil dulu</button>':''));
 q1("#thf-pi").onclick=function(){snd.daun();intensifScr()};
 q1("#thf-pl").onclick=function(){snd.daun();taman()};
 var ph=q1("#thf-ph");if(ph)ph.onclick=function(){snd.daun();exitFs();start()};
 var pc=q1("#thf-pc");if(pc)pc.onclick=function(){snd.daun();tutupSheet()};
}

/* =============== KERANGKA BERMAIN =============== */
var st=null;
function newSt(mode,steps){return{mode:mode,steps:steps,done:0,first:0,score:0,streak:0,wrong:[],grew:false,res:[]}}
function growHtml(){
 var h='';for(var i=0;i<st.steps;i++)h+=leafSvg(i<st.res.length?(st.res[i]?1:2):0,(st.grew&&i===st.done-1)?' thf-new':'');
 st.grew=false;
 return '<div class="thf-grow" id="thf-grow" aria-label="Daun tumbuh '+st.done+' dari '+st.steps+'">'+IC.pot+'<div class="thf-leaves'+(st.steps>20?' thf-sm':'')+'">'+h+'</div><span class="thf-small">'+st.done+'/'+st.steps+'</span></div>';
}
function frame(inner){
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">'+MODES[st.mode].short+'</span><span class="thf-sp"></span><span class="thf-chip" aria-label="Poin">'+starSvg("#f6c445")+'<span class="thf-pts" id="thf-pts">'+st.score+'</span></span>'+sndBtn()+'</div>'+
  '<div class="thf-main" id="thf-main">'+inner+'</div>'+growHtml());
 bindHud(taman);
}
function refreshGrow(){var g=q1("#thf-grow");if(g)g.outerHTML=growHtml();var p=q1("#thf-pts");if(p)p.textContent=st.score}
function solved(first,key,el){
 st.done++;st.grew=true;st.res.push(!!first);var p;
 if(first){st.first++;st.streak++;p=10;decErr(key);if(st.streak%3===0){p+=5;toast(st.streak+" benar berturut-turut! Bonus +5")}}
 else{st.streak=0;p=5}
 st.score+=p;snd.angin();burstAt(el,first?4:2);refreshGrow();
 return p;
}
function missed(key){st.streak=0;incErr(key);if(st.wrong.indexOf(key)<0)st.wrong.push(key)}
function ayatHtml(s,a,extra){return '<div class="thf-ar" lang="ar">'+teks(s,a)+'<span class="thf-ref">QS. '+NAMA(s)+': '+a+(extra||'')+'</span></div>'}
function infoMirip(x,Ls){
 var sib=ITEMS.filter(function(y){return y.g===x.g&&y!==x&&!(y.s===x.s&&y.a===x.a)&&inLs(y.s,Ls)&&awalSama(x.full,y.full)>=MIRIP_MIN}).slice(0,4);
 return ayatHtml(x.s,x.a)+(sib.length?'<p class="thf-small">Ayat yang mirip:</p><ul class="thf-sib">'+sib.map(function(y){return '<li>'+ayatHtml(y.s,y.a)+'</li>'}).join("")+'</ul>':'');
}

/* =============== PEMBUAT SOAL =============== */
function mcq(t,key,head,benar,salah,ar,info,tampil){
 var all=shuffle([benar].concat(salah)),tx=tampil?tampil(all):all;
 return{t:t,key:key,head:head,ar:ar,info:info,opts:all.map(function(v,i){return{h:ar?tx[i]:esc(tx[i]),ok:v===benar}})};
}
function qSurat(x,Ls){
 var benar=NAMA(x.s),seen={},pool=[];
 shuffle(ITEMS.filter(function(y){return y.g===x.g&&y.g>=0&&y.s!==x.s&&inLs(y.s,Ls)})).forEach(function(y){if(!seen[y.s]&&pool.length<3){seen[y.s]=1;pool.push(NAMA(y.s))}});
 var near=shuffle(numsIn(Ls).filter(function(n){return n!==x.s&&Math.abs(n-x.s)<=8}).map(NAMA)),fill=shuffle(numsIn(Ls).map(NAMA));
 near.concat(fill).forEach(function(n){if(n!==benar&&pool.indexOf(n)<0&&pool.length<3)pool.push(n)});
 return mcq("surat",keyOf(x),'<div class="thf-ayah thf-ar" lang="ar">'+x.full+'</div><p class="thf-ask">Ayat ini ada di surat mana?</p>',benar,pool,false,infoMirip(x,Ls));
}
function qSambung(x,Ls){
 var others=[];shuffle(ITEMS.filter(function(y){return y.g===x.g&&y.e!==x.e&&inLs(y.s,Ls)})).forEach(function(y){if(others.indexOf(y.e)<0&&others.length<3)others.push(y.e)});
 return mcq("sambung",keyOf(x),'<div class="thf-ayah thf-ar" lang="ar">'+x.p+' …</div>'+'<p class="thf-sref">('+NAMA(x.s)+' ayat '+(x.a)+')</p>'+'<p class="thf-ask">Lanjutkan ayatnya.</p>',x.e,others,true,infoMirip(x,Ls),opsiTeks);
}
function qMirip(x,Ls){
 var lain=shuffle(miripLain(x,Ls)).slice(0,3).map(function(y){return y.full});
 return mcq("mirip",keyOf(x),'<div class="thf-qbox">Mana ayat yang ada di surat <b>'+NAMA(x.s)+'</b>?</div>',x.full,lain,true,infoMirip(x,Ls),opsiTeks);
}
var KTYPES=["ayat","sesudah","sebelum","arti","ke"];
function nearN(n,nums){var a=shuffle(nums.filter(function(x){return x!==n&&Math.abs(x-n)<=6})).slice(0,3);if(a.length<3)shuffle(nums.filter(function(x){return x!==n&&a.indexOf(x)<0})).forEach(function(x){if(a.length<3)a.push(x)});return a}
function kenalQ(n,t,nums){
 if(t==="sesudah"&&nums.indexOf(n+1)<0)t="ayat";
 if(t==="sebelum"&&nums.indexOf(n-1)<0)t="arti";
 var c=JML(n),nm='<b>'+NAMA(n)+'</b>',ask,benar,salah;
 if(t==="ayat"){ask="Surat "+nm+" ada berapa ayat?";benar=String(c);salah=shuffle([c-3,c-2,c-1,c+1,c+2,c+3].filter(function(x){return x>0})).slice(0,3).map(String)}
 else if(t==="arti"){ask="Apa arti nama surat "+nm+"?";benar=ARTI(n);salah=[];shuffle(nums).forEach(function(x){var a=ARTI(x);if(a&&a!==benar&&salah.indexOf(a)<0&&salah.length<3)salah.push(a)})}
 else{var tgt=t==="sesudah"?n+1:t==="sebelum"?n-1:n;
  ask=t==="sesudah"?"Surat apa yang sesudah "+nm+" di mushaf?":t==="sebelum"?"Surat apa yang sebelum "+nm+" di mushaf?":"Surat ke-"+n+" di mushaf adalah...";
  benar=NAMA(tgt);salah=nearN(tgt,nums).map(NAMA)}
 var info='<p><b>'+NAMA(n)+'</b> adalah surat ke-'+n+', jumlahnya '+c+' ayat, artinya "'+esc(ARTI(n))+'".'+(n>58?' Sebelumnya '+NAMA(n-1)+'.':'')+(n<114?' Sesudahnya '+NAMA(n+1)+'.':'')+'</p>';
 return mcq("kenal","k:"+n,'<div class="thf-qbox">'+ask+'</div>',benar,salah,false,info);
}
function genKenal(cnt,Ls){var nums=numsIn(Ls),types=shuffle(KTYPES),ns=shuffle(nums),out=[];for(var i=0;out.length<cnt&&i<ns.length*3;i++)out.push(kenalQ(ns[i%ns.length],types[out.length%types.length],nums));return out}
/* Lengkapi Ayat */
function qKata(s,i){
 var t=s.a[i],w=t.split(" "),pos=[];w.forEach(function(x,j){if(!MARK.test(x)&&normAr(x).length>2)pos.push(j)});if(!pos.length)return null;
 var p=pilih(pos),ans=w[p],u={},sal=[];u[normAr(ans)]=1;
 [s,SM[s.n+1],SM[s.n-1]].forEach(function(x){if(!x||!x.a)return;shuffle(x.a).forEach(function(tt){kata(tt).forEach(function(ww){var nw=normAr(ww);if(!u[nw]&&nw.length>2&&sal.length<3){u[nw]=1;sal.push(ww)}})})});
 var show=w.slice(),pre="",pp=p;if(show.length>16){var a0=Math.max(0,p-7),a1=Math.min(w.length,p+7);pre=a0>0?"… ":"";show=show.slice(a0,a1);pp=p-a0;if(a1<w.length)show.push("…")}
 show[pp]='<span class="thf-blank">؟</span>';
 return mcq("kata","i:"+s.n+":"+(i+1),'<div class="thf-ayah thf-ar" lang="ar">'+pre+show.join(" ")+'</div>'+'<p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p>'+'<p class="thf-ask">Kata apa yang hilang?</p>',ans,sal,true,ayatHtml(s.n,i+1));
}
function qSusun(s,i){
 var w=kata(s.a[i]);if(w.length<3)return null;var n=Math.min(w.length,w.length<=6?w.length:5),fix=w.slice(0,w.length-n),tgt=w.slice(w.length-n);
 if(fix.length>9)fix=["…"].concat(fix.slice(-6));
 return{t:"susun",key:"i:"+s.n+":"+(i+1),head:'<p class="thf-ask">Ketuk kata sesuai urutan ayat.</p>'+'<p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p>',fix:fix,tgt:tgt,chips:shuffle(tgt.map(function(t,j){return{t:t,k:j}})),info:ayatHtml(s.n,i+1)};
}
/* Lengkapi Surat */
function konteks(s,i){var a=s.a,dup=0,j;for(j=0;j<a.length;j++)if(a[j]===a[i])dup++;if(dup===1)return[i];
 if(i>0){var key=a[i-1]+"|"+a[i],c=0;for(j=1;j<a.length;j++)if(a[j-1]+"|"+a[j]===key)c++;if(c===1)return[i-1,i]}return null}
function qNext(s){
 var cand=[];for(var i=0;i<s.a.length-1;i++){var c=konteks(s,i);if(c)cand.push({i:i,c:c})}if(!cand.length)return null;
 var x=pilih(cand),ans=s.a[x.i+1],u={},sal=[];u[ans]=1;u[s.a[x.i]]=1;
 [s,SM[s.n+1],SM[s.n-1]].forEach(function(z){if(!z||!z.a)return;shuffle(z.a).forEach(function(t){if(!u[t]&&sal.length<2){u[t]=1;sal.push(t)}})});
 var ctxH=x.c.map(function(j){var t=s.a[j],w=t.split(" ");if(w.length>16)t="… "+w.slice(-12).join(" ");return '<div class="thf-ar" lang="ar">'+t+' <span class="thf-no">('+(j+1)+')</span></div>'}).join("");
 return mcq("next","i:"+s.n+":"+(x.i+2),'<div class="thf-ayah">'+ctxH+'</div>'+'<p class="thf-sref">('+NAMA(s.n)+' ayat '+(x.i+2)+')</p>'+'<p class="thf-ask">Ayat sesudahnya apa?</p>',ans,sal,true,ayatHtml(s.n,x.i+2),opsiTeks);
}
function qUrut(s){
 if(s.a.length<3)return null;var k=s.a.length>=8&&Math.random()<0.4?4:3,i=Math.floor(Math.random()*(s.a.length-k+1)),tg=s.a.slice(i,i+k),dsp=opsiTeks(tg);
 return{t:"urut",key:"i:"+s.n+":"+(i+1),col:true,head:'<p class="thf-ask">Ketuk ayat dari yang pertama. <b>'+NAMA(s.n)+' ayat '+(i+1)+' sampai '+(i+k)+'</b></p>',fix:[],tgt:dsp,chips:shuffle(dsp.map(function(t,j){return{t:t,k:j}})),info:tg.map(function(t,j){return ayatHtml(s.n,i+j+1)}).join("")};
}
function qAwal(s,Ls){
 var lain=shuffle(suratIn(Ls).filter(function(x){return x.n!==s.n&&Math.abs(x.n-s.n)<8&&x.a[0]!==s.a[0]})).slice(0,2).map(function(x){return x.a[0]});
 if(lain.length<2)return null;
 return mcq("awal","i:"+s.n+":1",'<div class="thf-qbox">Ayat pertama surat <b>'+NAMA(s.n)+'</b>?</div>',s.a[0],lain,true,ayatHtml(s.n,1),opsiTeks);
}
/* Kosakata */
function qKosa(idx){
 var v=KOSA[idx],ke=Math.random()<0.65,pool=shuffle(KOSA.filter(function(x,j){return j!==idx}));
 if(ke){var sal=[];pool.forEach(function(x){if(x[1]!==v[1]&&sal.indexOf(x[1])<0&&sal.length<3)sal.push(x[1])});
  return mcq("kosa","w:"+idx,'<div class="thf-ayah thf-ar thf-big-ar" lang="ar">'+v[0]+'</div><p class="thf-ask">Apa arti kata ini?</p>',v[1],sal,false,infoKosa(v))}
 var sal2=[];pool.forEach(function(x){if(normAr(x[0])!==normAr(v[0])&&x[1]!==v[1]&&sal2.length<3)sal2.push(x[0])});
 return mcq("kosa","w:"+idx,'<div class="thf-qbox">Kata yang artinya <b>"'+esc(v[1])+'"</b>?</div>',v[0],sal2,true,infoKosa(v));
}
function infoKosa(v){var t=teks(v[2],v[3]).split(" ").map(function(w){return w===v[0]?'<mark class="thf-mk">'+w+'</mark>':w}).join(" ");
 return '<p><b class="thf-ar" lang="ar">'+v[0]+'</b> artinya <b>'+esc(v[1])+'</b>.</p><div class="thf-ar" lang="ar">'+t+'<span class="thf-ref">QS. '+NAMA(v[2])+': '+v[3]+'</span></div>'}

/* ===== TAJWID: deteksi hukum dari teks berharakat (Tanzil simple) ===== */
var TJ_BAB=[
 {id:"nun",name:"Nun Sukun & Tanwin",h:["izhar_halqi","idgham_bi","idgham_bila","iqlab","ikhfa"]},
 {id:"mim",name:"Mim Sukun",h:["izhar_syafawi","idgham_mimi","ikhfa_syafawi"]},
 {id:"ghunnah",name:"Ghunnah",h:["ghunnah"]},
 {id:"qalqalah",name:"Qalqalah",h:["qalqalah_sughra","qalqalah_kubra"]},
 {id:"alif",name:"Alif Lam",h:["qamariyah","syamsiyah"]},
 {id:"mad",name:"Mad",h:["mad_thabii","mad_wajib","mad_jaiz","mad_aridh"]}
];
var TJ={
 izhar_halqi:{n:"Izhar Halqi",s:"Nun sukun atau tanwin bertemu huruf halqi (tenggorokan).",hf:"ء ه ع ح غ خ",c:"Dibaca jelas, tanpa dengung."},
 idgham_bi:{n:"Idgham Bighunnah",s:"Nun sukun atau tanwin bertemu huruf ي ن م و, di dua kata yang berbeda.",hf:"ي ن م و",c:"Dimasukkan ke huruf berikutnya dengan dengung."},
 idgham_bila:{n:"Idgham Bilaghunnah",s:"Nun sukun atau tanwin bertemu huruf ل atau ر.",hf:"ل ر",c:"Dimasukkan ke huruf berikutnya tanpa dengung."},
 iqlab:{n:"Iqlab",s:"Nun sukun atau tanwin bertemu huruf ب.",hf:"ب",c:"Bunyi nun berubah menjadi mim, dibaca dengan dengung."},
 ikhfa:{n:"Ikhfa Haqiqi",s:"Nun sukun atau tanwin bertemu salah satu dari 15 huruf ikhfa.",hf:"ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",c:"Dibaca samar, antara jelas dan masuk, dengan dengung."},
 izhar_syafawi:{n:"Izhar Syafawi",s:"Mim sukun bertemu huruf selain م dan ب.",hf:"selain م dan ب",c:"Mim dibaca jelas, tanpa dengung."},
 idgham_mimi:{n:"Idgham Mimi",s:"Mim sukun bertemu huruf م.",hf:"م",c:"Mim dimasukkan ke mim berikutnya dengan dengung."},
 ikhfa_syafawi:{n:"Ikhfa Syafawi",s:"Mim sukun bertemu huruf ب.",hf:"ب",c:"Mim dibaca samar dengan dengung."},
 ghunnah:{n:"Ghunnah",s:"Huruf nun atau mim yang bertasydid.",hf:"نّ مّ",c:"Dibaca dengan dengung kira-kira 2 harakat."},
 qalqalah_sughra:{n:"Qalqalah Sughra",s:"Huruf qalqalah yang bersukun di tengah bacaan.",hf:"ق ط ب ج د",c:"Dipantulkan ringan."},
 qalqalah_kubra:{n:"Qalqalah Kubra",s:"Huruf qalqalah di akhir bacaan yang diwaqafkan (berhenti).",hf:"ق ط ب ج د",c:"Dipantulkan lebih kuat."},
 qamariyah:{n:"Alif Lam Qamariyah",s:"Alif lam bertemu salah satu huruf qamariyah.",hf:"ا ب غ ح ج ك و خ ف ع ق ي م ه",c:"Lam dibaca jelas."},
 syamsiyah:{n:"Alif Lam Syamsiyah",s:"Alif lam bertemu salah satu huruf syamsiyah, huruf sesudahnya bertasydid.",hf:"ت ث د ذ ر ز س ش ص ض ط ظ ل ن",c:"Lam tidak dibaca, langsung masuk ke huruf sesudahnya."},
 mad_thabii:{n:"Mad Thabi'i",s:"Fathah bertemu alif, kasrah bertemu ya sukun, atau dhammah bertemu wau sukun.",hf:"ا ي و",c:"Dipanjangkan 2 harakat."},
 mad_wajib:{n:"Mad Wajib Muttashil",s:"Huruf mad bertemu hamzah dalam satu kata.",hf:"mad + ء",c:"Dipanjangkan 4 atau 5 harakat."},
 mad_jaiz:{n:"Mad Jaiz Munfashil",s:"Huruf mad di akhir kata bertemu hamzah di awal kata berikutnya.",hf:"mad | ء",c:"Boleh dipanjangkan 2, 4, atau 5 harakat."},
 mad_aridh:{n:"Mad 'Aridh Lissukun",s:"Huruf mad sebelum huruf terakhir ayat yang dibaca waqaf (berhenti).",hf:"mad + huruf akhir",c:"Boleh dipanjangkan 2, 4, atau 6 harakat."}
};
var TJ_KEYS=Object.keys(TJ);
function tjBab(h){for(var i=0;i<TJ_BAB.length;i++)if(TJ_BAB[i].h.indexOf(h)>=0)return TJ_BAB[i];return null}
function tjUnits(w){var u=[];for(var i=0;i<w.length;i++){var c=w[i],o=c.charCodeAt(0);if((o>=0x064B&&o<=0x065F)||o===0x0670){if(u.length)u[u.length-1].m+=c}else if((o>=0x0621&&o<=0x064A)||o===0x0671)u.push({b:c,m:""})}return u}
var TJ_SUK="ْ",TJ_SYD="ّ",TJ_TANWIN=/[ًٌٍ]/,TJ_HAMZA="ءأإؤئآ";
function tjVow(u){return /[ًٌٍَُِّ]/.test(u.m)}
function tjFirst(w){ /* huruf pertama yang dibaca pada kata (lewati alif washal & lam syamsiyah) */
 var u=tjUnits(w),i=0;if(!u.length)return null;
 if((u[0].b==="ا"||u[0].b==="ٱ")&&!u[0].m.replace(/ٰ/g,"")){i=1;if(u[1]&&u[1].b==="ل"&&!u[1].m&&u[2]&&u[2].m.indexOf(TJ_SYD)>=0)i=2}
 return u[i]||null;
}
function tjScan(t){ /* t = teks satu ayat; hasil [{h, w:[i] atau [i,i+1]}] */
 var W=t.split(/\s+/).filter(function(x){return x&&!/^[ۖ-ۭ]+$/.test(x)}),R=[],last=W.length-1;
 W.forEach(function(w,wi){
  var u=tjUnits(w),n=u.length,nx=wi<last?tjFirst(W[wi+1]):null,got={};
  function add(h,two){if(got[h])return;got[h]=1;R.push({h:h,w:two?[wi,wi+1]:[wi]})}
  var nl=normAr(w);if(nl==="الله"||nl==="لله"||nl==="والله"||nl==="بالله"||nl==="اللهم")return;
  for(var i=0;i<n;i++){
   var x=u[i],b=x.b,m=x.m,isLast=i===n-1,nb=isLast?nx:u[i+1];
   // tanwin fathatan: tanda bisa di huruf sebelum alif
   var tanwin=TJ_TANWIN.test(m)&&(isLast||(i===n-2&&(u[n-1].b==="ا"||u[n-1].b==="ى")&&!u[n-1].m));
   var nunSuk=b==="ن"&&m.indexOf(TJ_SUK)>=0;
   if(nunSuk||tanwin){
    var nn=tanwin?nx:nb,cross=tanwin||isLast;
    if(nn&&!(tanwin&&wi===last)){var L=nn.b;
     if(TJ_HAMZA.indexOf(L)>=0||"هعحغخ".indexOf(L)>=0)add("izhar_halqi",cross);
     else if("ينمو".indexOf(L)>=0){if(cross)add("idgham_bi",true)}
     else if("لر".indexOf(L)>=0){if(cross)add("idgham_bila",true)}
     else if(L==="ب")add("iqlab",cross);
     else if("تثجدذزسشصضطظفقك".indexOf(L)>=0)add("ikhfa",cross);
    }
   }
   if(b==="م"&&m.indexOf(TJ_SUK)>=0&&nb){
    if(nb.b==="م")add("idgham_mimi",isLast);else if(nb.b==="ب")add("ikhfa_syafawi",isLast);else if(nb.b!=="ا"||nb.m)add("izhar_syafawi",isLast);
   }
   if((b==="ن"||b==="م")&&m.indexOf(TJ_SYD)>=0)add("ghunnah",false);
   if("قطبجد".indexOf(b)>=0){
    if(wi===last&&isLast)add("qalqalah_kubra",false);
    else if(m.indexOf(TJ_SUK)>=0)add("qalqalah_sughra",false);
   }
   // alif lam
   if(i<=2&&(b==="ا"||b==="ٱ")&&!m&&u[i+1]&&u[i+1].b==="ل"&&(i===0||(i===1&&"وفبك".indexOf(u[0].b)>=0))){
    var lm=u[i+1],af=u[i+2];
    if(lm.m.indexOf(TJ_SUK)>=0&&af)add("qamariyah",false);
    else if(!lm.m&&af&&af.m.indexOf(TJ_SYD)>=0&&af.b!=="ل")add("syamsiyah",false);
   }
  }
  // mad (semua huruf mad dalam kata)
  for(var j=1;j<n;j++){
   var p=u[j-1],q=u[j],mad=false;
   if(q.m)continue;
   if(q.b==="ا"&&/َ/.test(p.m)&&!TJ_TANWIN.test(p.m))mad=true;
   else if(q.b==="ي"&&/ِ/.test(p.m))mad=true;
   else if(q.b==="و"&&/ُ/.test(p.m))mad=true;
   if(!mad)continue;
   if(j===1&&(p.b==="ا"||p.b==="ٱ"))continue;
   var rest=u.slice(j+1),endJ=rest.length===0||(rest.length===1&&rest[0].b==="ا"&&!rest[0].m&&q.b==="و");
   if(rest.length&&TJ_HAMZA.indexOf(rest[0].b)>=0){add("mad_wajib",false);continue}
   if(endJ&&nx&&TJ_HAMZA.indexOf(nx.b)>=0&&TJ_HAMZA.indexOf(tjUnits(W[wi+1])[0].b)>=0){add("mad_jaiz",true);continue}
   if(wi===last&&rest.length===1&&!(rest[0].b==="ا"&&!rest[0].m)){add("mad_aridh",false);continue}
   if(!endJ||wi<last){add("mad_thabii",false);continue}
  }
 });
 return R.map(function(r){return{h:r.h,hl:r.w.map(function(i){return W[i]}).join(" "),wi:r.w}});
}

/* ---- Tajwid: soal & materi ---- */
var TJ_CACHE={};
function tjPool(Ls){var id=Ls.map(function(L){return L.id}).join(",");if(TJ_CACHE[id])return TJ_CACHE[id];var P=[];
 suratIn(Ls).forEach(function(s){s.a.forEach(function(t,i){var sc=tjScan(t);sc.forEach(function(x){P.push({s:s.n,a:i+1,t:t,h:x.h,hl:x.hl,wi:x.wi,all:sc})})})});return TJ_CACHE[id]=P}
function tjWords(t){return t.split(/\s+/).filter(function(x){return x&&!/^[ۖ-ۭ]+$/.test(x)})}
function tjHtml(e){var W=tjWords(e.t);return W.map(function(w,i){return e.wi.indexOf(i)>=0?'<span class="thf-tjhl">'+w+'</span>':w}).join(" ")}
function tjAda(e,wi){var o={};e.all.forEach(function(x){if(x.wi.some(function(i){return wi.indexOf(i)>=0}))o[x.h]=1});return o}
function tjInfo(h,e){var d=TJ[h];return '<p class="thf-small"><b>'+d.n+':</b> '+esc(d.s)+' '+esc(d.c)+'</p>'}
function qTajwid(e,P){
 var ada=tjAda(e,e.wi),bab=tjBab(e.h),key="t:"+e.s+":"+e.a+":"+e.h;
 if(Math.random()<0.62){
  var sal=shuffle(bab.h.filter(function(h){return !ada[h]}));
  shuffle(TJ_KEYS).forEach(function(h){if(!ada[h]&&sal.indexOf(h)<0)sal.push(h)});
  return mcq("tjLatihan",key,'<div class="thf-ayah thf-ar" lang="ar">'+tjHtml(e)+'</div><p class="thf-sref">('+NAMA(e.s)+' ayat '+e.a+')</p><p class="thf-ask">Hukum tajwid pada kata yang ditandai?</p>',TJ[e.h].n,sal.slice(0,3).map(function(h){return TJ[h].n}),false,tjInfo(e.h,e));
 }
 var seen={},sal2=[];seen[normAr(e.hl)]=1;
 shuffle(P).forEach(function(x){if(sal2.length>=3)return;var nk=normAr(x.hl);if(seen[nk])return;if(tjAda(x,x.wi)[e.h])return;seen[nk]=1;sal2.push(x.hl)});
 if(sal2.length<3)return null;
 return mcq("tjLatihan",key,'<div class="thf-qbox">Mana yang termasuk <b>'+TJ[e.h].n+'</b>?</div>',e.hl,sal2,true,tjInfo(e.h,e)+'<p class="thf-small">'+NAMA(e.s)+' ayat '+e.a+'</p>');
}
function genTajwid(n,Ls){
 var P=tjPool(Ls);if(!P.length)return[];
 var by={};P.forEach(function(e){(by[e.h]=by[e.h]||[]).push(e)});
 var ks=shuffle(Object.keys(by)),qs=[],g=0,used={};
 while(qs.length<n&&g++<n*8){var h=ks[g%ks.length],e=pilih(by[h]),sg=e.s+":"+e.a+":"+e.h+":"+e.hl;if(used[sg]&&g<n*6)continue;used[sg]=1;var q=qTajwid(e,P);if(q)qs.push(q)}
 return qs;
}
function tjMateriScr(bi){
 var L=curLv();
 butuhTeks([L],function(){
  var P=tjPool([L]),by={};P.forEach(function(e){(by[e.h]=by[e.h]||[]).push(e)});
  var hud='<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali">'+IC.x+'</button><span class="thf-chip">Materi Tajwid &middot; '+L.name+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>';
  if(bi==null){
   setScreen(hud+'<div class="thf-main"><p class="thf-ask">Pilih bab tajwid yang ingin dipelajari.</p><div class="thf-tjbab">'+
    TJ_BAB.map(function(b,i){return '<button class="thf-tjb" data-i="'+i+'">'+flower(["mawar","tulip","melati","lavender","matahari","mawar"][i%6])+'<span><b>'+b.name+'</b><small>'+b.h.map(function(h){return TJ[h].n}).join(", ")+'</small></span></button>'}).join("")+
    '</div><button class="thf-go" id="thf-tjgo">Mulai Latihan Tajwid</button><p class="thf-small thf-mid">Contoh ayat dipilih otomatis. Tetap belajar tajwid bersama guru, ya.</p></div>');
   bindHud(taman);
   qa(".thf-tjb").forEach(function(b){b.onclick=function(){snd.daun();tjMateriScr(+b.getAttribute("data-i"))}});
   q1("#thf-tjgo").onclick=function(){snd.daun();bukaMode("tjLatihan")};
   return;
  }
  var B=TJ_BAB[bi];
  setScreen(hud+'<div class="thf-main"><h2 class="thf-tjh">'+B.name+'</h2>'+B.h.map(function(h){var d=TJ[h],ex=shuffle((by[h]||[]).slice()).filter(function(e,i,a){return a.findIndex(function(y){return normAr(y.hl)===normAr(e.hl)})===i}).slice(0,3);
    return '<div class="thf-card thf-tjc"><h3>'+d.n+'</h3><p>'+esc(d.s)+'</p><p class="thf-tjhf"><span>Huruf:</span> <b class="thf-ar" lang="ar">'+d.hf+'</b></p><p class="thf-tjcara">'+esc(d.c)+'</p>'+
     (ex.length?'<p class="thf-small">Contoh di '+L.name+':</p>'+ex.map(function(e){return '<div class="thf-tjex"><div class="thf-ar" lang="ar">'+tjHtml(e)+'</div><small>'+NAMA(e.s)+' ayat '+e.a+'</small></div>'}).join(""):'')+'</div>'}).join("")+
   '<div class="thf-grid2"><button class="thf-go2 thf-soft" id="thf-tjbk">Bab lain</button><button class="thf-go2" id="thf-tjgo">Latihan Tajwid</button></div></div>');
  bindHud(function(){tjMateriScr()});
  q1("#thf-tjbk").onclick=function(){snd.daun();tjMateriScr()};
  q1("#thf-tjgo").onclick=function(){snd.daun();bukaMode("tjLatihan")};
 });
}
function buatSoal(m,n,Ls){
 var qs=[],tries=0,its,ss;
 if(m==="surat"){its=shuffle(itemsIn(Ls));if(its.length<n)its=its.concat(shuffle(ayatUnik(Ls)));return its.slice(0,n).map(function(x){return qSurat(x,Ls)})}
 if(m==="sambung")return shuffle(itemsIn(Ls).filter(function(x){return sambungOK(x,Ls)})).slice(0,n).map(function(x){return qSambung(x,Ls)});
 if(m==="mirip")return shuffle(itemsIn(Ls).filter(function(x){return miripLain(x,Ls).length>0})).slice(0,n).map(function(x){return qMirip(x,Ls)});
 if(m==="kenal")return genKenal(n,Ls);
 if(m==="tjLatihan")return genTajwid(n,Ls);
 if(m==="kosa")return shuffle(KOSA.map(function(_,i){return i})).slice(0,n).map(qKosa);
 ss=suratIn(Ls);if(!ss.length)return[];
 var seen={};
 while(qs.length<n&&tries++<300){
  var s=pilih(ss),q=null,ty=qs.length%3;
  if(m==="lAyat"){var idx=[];s.a.forEach(function(t,i){if(kata(t).length>=3)idx.push(i)});if(!idx.length)continue;var i=pilih(idx);q=ty===1?qSusun(s,i):qKata(s,i)}
  else if(m==="lSurat"){q=ty===0?qNext(s):ty===1?qUrut(s):qAwal(s,Ls)}
  if(!q)continue;var sig=q.t+q.key;if(seen[sig]&&tries<250)continue;seen[sig]=1;qs.push(q);
 }
 return qs;
}

/* =============== MULAI LATIHAN =============== */
function startMode(m){
 var Ls=[curLv()];
 var jalan=function(){
  var qs=buatSoal(m,nLatihan(),Ls);
  if(!qs.length){toast("Soal belum tersedia untuk materi ini");return}
  st=newSt(m,qs.length);st.qs=qs;st.i=0;showQ();
 };
 if(m==="kenal"||m==="kosa")jalan();else butuhTeks(Ls,jalan);
}
function startDaily(mode){
 if(sudahHariIni(mode)){batasHarian(mode);return}
 var Ls=openLs().filter(function(L){return !L.juz||numsIn([L]).every(adaTeks)}),n=mode==="intensif"?KUIS_INTENSIF:nHarian(),qs=[],k=kid();
 var its=itemsIn(Ls),sam=its.filter(function(x){return sambungOK(x,Ls)}),nums=numsIn(Ls),ss=suratIn(Ls);
 function rt(){return pilih(KTYPES)}
 if(mode==="intensif"){
  var batas=Math.round(n*0.6);
  Object.keys(k.err).sort(function(a,b){return k.err[b]-k.err[a]}).forEach(function(key){
   if(qs.length>=batas)return;var p=key.split(":");
   if(p[0]==="k"){if(inLs(+p[1],Ls))qs.push(kenalQ(+p[1],rt(),nums));return}
   if(p[0]==="w"){if(isPrem()&&KOSA[+p[1]])qs.push(qKosa(+p[1]));return}
   if(p[0]==="t")return;
   var s=+p[1],a=+p[2];if(!inLs(s,Ls)||!adaTeks(s))return;
   var x=its.filter(function(y){return y.s===s&&y.a===a})[0];
   if(x)qs.push(qSurat(x,Ls));var q=qKata(SM[s],a-1)||qSusun(SM[s],a-1);if(q)qs.push(q);
  });
 }
 var order=["surat","sambung","kenal","lAyat","lSurat"],t=0,guard=0;
 while(qs.length<n&&guard++<600){
  var ty=order[t++%order.length],q2=null;
  if(ty==="surat"&&its.length)q2=qSurat(pilih(its),Ls);
  else if(ty==="sambung"&&sam.length)q2=qSambung(pilih(sam),Ls);
  else if(ty==="kenal")q2=kenalQ(pilih(nums),rt(),nums);
  else if(ss.length){var s2=pilih(ss),idx2=Math.floor(Math.random()*s2.a.length);q2=ty==="lAyat"?qKata(s2,idx2):qNext(s2)}
  if(q2)qs.push(q2);
 }
 qs=shuffle(qs);
 st=newSt(mode,qs.length);st.qs=qs;st.i=0;showQ();
}
function batasHarian(mode){
 sheet(flower("tulip")+'<h2>'+MODES[mode].name+' selesai hari ini</h2><p>Kembali lagi besok untuk soal baru, insya Allah.</p>'+
  (isPrem()?'':'<button class="thf-go thf-prem" id="thf-pi">Akses Intensif</button>')+'<button class="thf-go2" id="thf-pl">Latihan lain</button>');
 var pi=q1("#thf-pi");if(pi)pi.onclick=function(){snd.daun();intensifScr()};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}

/* =============== TAMPILAN SOAL =============== */
function feedback(q,tries,p){
 var N=st.qs.length;
 q1("#thf-fb").innerHTML='<div class="thf-fb"><h3>'+(tries===0?'Benar! +'+p+' poin':'Alhamdulillah, benar. +'+p+' poin')+'</h3>'+q.info+'</div><button class="thf-go" id="thf-next" style="margin-top:12px">'+(st.i<N-1?'Lanjut':'Lihat hasil')+'</button>';
 var nx=q1("#thf-next");nx.onclick=function(){snd.daun();st.i++;st.i<N?showQ():result()};
 try{nx.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"})}catch(e){}
}
function showQ(){
 var q=st.qs[st.i];if(q.tgt){showOrder(q);return}
 var N=st.qs.length,tries=0;
 frame('<div class="thf-card">'+q.head+'<div class="thf-opts">'+q.opts.map(function(o,k){return '<button class="thf-opt'+(q.ar?' thf-ar':'')+'"'+(q.ar?' lang="ar"':'')+' data-k="'+k+'">'+o.h+'</button>'}).join("")+'</div><p class="thf-count">Soal '+(st.i+1)+' dari '+N+'</p><p class="thf-msg" id="thf-msg" aria-live="polite"></p><div id="thf-fb"></div></div>');
 var bs=qa(".thf-opt");
 bs.forEach(function(b){b.onclick=function(){
  var o=q.opts[+b.getAttribute("data-k")];
  if(o.ok){bs.forEach(function(y){y.disabled=true});b.classList.remove("thf-hint");b.classList.add("thf-ok");var p=solved(tries===0,q.key,b);msg("");feedback(q,tries,p)}
  else{tries++;b.classList.add("thf-try");b.disabled=true;snd.coba();if(tries===1)missed(q.key);
   if(tries>=2){msg("Lihat pilihan yang bersinar.");bs.forEach(function(y){if(q.opts[+y.getAttribute("data-k")].ok)y.classList.add("thf-hint")})}else msg("Belum tepat, coba lagi ya.")}
 }});
}
function showOrder(q){
 var N=st.qs.length,pos=0,tries=0,miss=0;
 frame('<div class="thf-card">'+q.head+'<div class="thf-ans" id="thf-ans" dir="rtl"></div><div class="thf-bank'+(q.col?' thf-colb':'')+'" dir="rtl">'+q.chips.map(function(c,i){return '<button class="thf-chipw thf-ar" lang="ar" data-i="'+i+'">'+c.t+'</button>'}).join("")+'</div><p class="thf-count">Soal '+(st.i+1)+' dari '+N+'</p><p class="thf-msg" id="thf-msg" aria-live="polite"></p><div id="thf-fb"></div></div>');
 function isi(){var h=q.fix.map(function(w){return '<span class="thf-fix thf-ar">'+w+'</span>'}).join("");
  for(var i=0;i<pos;i++)h+='<span class="thf-inw thf-ar'+(q.col?' thf-inc':'')+'">'+q.tgt[i]+'</span>';
  if(pos<q.tgt.length)h+='<span class="thf-gap">'+(q.col?'…':Array(q.tgt.length-pos+1).join("_ "))+'</span>';
  q1("#thf-ans").innerHTML=h}
 isi();
 var bs=qa(".thf-chipw");
 bs.forEach(function(b){b.onclick=function(){
  var c=q.chips[+b.getAttribute("data-i")];
  if(c.t===q.tgt[pos]){snd.daun();b.disabled=true;b.style.visibility="hidden";pos++;miss=0;isi();bs.forEach(function(y){y.classList.remove("thf-hint")});
   if(pos>=q.tgt.length){var p=solved(tries===0,q.key,q1("#thf-ans"));msg("");feedback(q,tries,p)}}
  else{tries++;miss++;snd.coba();if(tries===1)missed(q.key);b.classList.add("thf-try");setTimeout(function(){b.classList.remove("thf-try")},700);
   if(miss>=2){msg("Lihat yang bersinar.");bs.forEach(function(y){if(q.chips[+y.getAttribute("data-i")].t===q.tgt[pos]&&!y.disabled)y.classList.add("thf-hint")})}else msg("Belum tepat, coba ingat lagi.")}
 }});
}

/* =============== PASANGKAN =============== */
function pickK(Ls,K){
 var its=itemsIn(Ls),sr={};its.forEach(function(x){sr[x.s]=1});
 if(Object.keys(sr).length<K)its=its.concat(ayatUnik(Ls));
 for(var t=0;t<40;t++){
  var out=[],used={},gs=shuffle(G_ids(its));
  for(var j=0;j<gs.length&&out.length<K;j++){var c=0;shuffle(its.filter(function(y){return y.g===gs[j]})).forEach(function(x){if(c<(x.g<0?K:2)&&out.length<K&&!used[x.s]){out.push(x);used[x.s]=1;c++}})}
  if(out.length===K)return out;
 }
 var o=[],u={};shuffle(its).forEach(function(x){if(o.length<K&&!u[x.s]){o.push(x);u[x.s]=1}});return o;
}
function G_ids(its){var u={},r=[];its.forEach(function(x){if(!u[x.g]){u[x.g]=1;r.push(x.g)}});return r}
function startPasang(){var Ls=[curLv()];butuhTeks(Ls,function(){var n=nLatihan(),K=n%5===0?5:4,r=Math.max(1,Math.round(n/K));st=newSt("pasang",r*K);st.round=0;st.rounds=r;st.K=K;st.Ls=Ls;showPasang()})}
function showPasang(){
 var items=pickK(st.Ls,st.K||5),left=shuffle(items),rc=shuffle(items),sel=null,done=0,tries={};
 frame('<div class="thf-card"><p class="thf-ask">Ketuk ayatnya, lalu ketuk suratnya.</p><div class="thf-pair"><div class="thf-col">'+
  left.map(function(x,k){return '<button class="thf-opt thf-ar" lang="ar" data-a="'+k+'">'+ringkas(x.full,14)+'</button>'}).join("")+'</div><div class="thf-col">'+
  rc.map(function(x,k){return '<button class="thf-opt" data-s="'+k+'">'+NAMA(x.s)+'</button>'}).join("")+'</div></div><p class="thf-count">Babak '+(st.round+1)+' dari '+st.rounds+'</p><p class="thf-msg" id="thf-msg" aria-live="polite"></p></div>');
 function clearHint(){qa("[data-s]").forEach(function(x){x.classList.remove("thf-hint")})}
 function hint(){var a=left[+sel.getAttribute("data-a")];rc.forEach(function(x,i){if(x.s===a.s)q1('[data-s="'+i+'"]').classList.add("thf-hint")})}
 qa("[data-a]").forEach(function(b){b.onclick=function(){qa("[data-a]").forEach(function(x){x.classList.remove("thf-sel")});clearHint();b.classList.add("thf-sel");sel=b;snd.daun();msg("Sekarang ketuk suratnya.");if((tries[b.getAttribute("data-a")]||0)>=2)hint()}});
 qa("[data-s]").forEach(function(b){b.onclick=function(){
  if(!sel){msg("Ketuk ayatnya dulu, ya.");return}
  var ka=sel.getAttribute("data-a"),a=left[+ka],s=rc[+b.getAttribute("data-s")];
  if(a.s===s.s){sel.classList.remove("thf-sel");sel.classList.add("thf-ok");clearHint();b.classList.add("thf-ok");sel.disabled=true;b.disabled=true;
   solved(!tries[ka],keyOf(a),b);sel=null;msg("");done++;
   if(done===items.length)setTimeout(function(){st.round++;st.round<st.rounds?showPasang():result()},900)}
  else{tries[ka]=(tries[ka]||0)+1;if(tries[ka]===1)missed(keyOf(a));snd.coba();b.classList.add("thf-try");setTimeout(function(){b.classList.remove("thf-try")},700);
   if(tries[ka]>=2){msg("Lihat surat yang bersinar.");hint()}else msg("Belum tepat, coba surat lain.")}
 }});
}

/* =============== HASIL =============== */
function result(){
 var k=kid(),m=st.mode,fl=MODES[m].fl,acc=st.first/st.steps,stars=acc>=0.9?3:acc>=0.6?2:1,harian=(m==="harian"||m==="intensif"),pr=isPrem();
 var lvBefore=lvl(totalFl(k)),oldBest=k.best[m]||0;
 k.fl[m]=(k.fl[m]||0)+stars;k.play[m]=(k.play[m]||0)+1;k.right[m]=(k.right[m]||0)+st.first;k.miss[m]=(k.miss[m]||0)+(st.steps-st.first);
 if(st.score>oldBest)k.best[m]=st.score;
 k.day[m]=hariIni();save();
 var lvAfter=lvl(totalFl(k));
 var pesan=stars===3?"Masya Allah, hafalanmu kuat!":stars===2?"Barakallahu fiik. Sedikit lagi!":"Tetap semangat murojaah, ya!";
 var again=m,wrong=st.wrong.slice(),ulang=pr&&!harian;
 st.done=st.steps;
 frame('<div class="thf-card thf-mid">'+
  '<div class="thf-stars" aria-label="'+stars+' dari 3 bintang">'+[1,2,3].map(function(i){return starSvg(i<=stars?"#f6c445":"#d5e8dc")}).join("")+'</div>'+
  '<h2>'+pesan+'</h2><div class="thf-newfl">'+Array(stars+1).join(flower(fl))+'</div>'+
  '<p><b>'+esc(D.cur)+'</b> menanam '+stars+' '+FLNAME[fl]+'.</p>'+
  '<div class="thf-big">+'+st.score+'</div><p class="thf-small">poin. Rekor terbaik: '+Math.max(oldBest,st.score)+(st.score>oldBest&&oldBest>0?' (rekor baru!)':'')+'</p>'+
  '<p>Benar langsung '+st.first+' dari '+st.steps+'.</p>'+(ulang?'':'<p class="thf-small">Soal baru '+MODES[m].name+' besok, insya Allah.</p>')+'</div>'+
  '<div class="thf-grid2"><button class="thf-go2 thf-soft" id="thf-kb">Kembali ke taman</button><button class="thf-go2 thf-soft" id="thf-rp">Rapor</button></div>'+
  '<button class="thf-go2 thf-soft" id="thf-ll">Latihan lain</button>'+
  (ulang?'<button class="thf-go" id="thf-again">Ulangi latihan</button>':'')+
  '<button class="thf-link thf-share" id="thf-bg">'+IC_SHARE+'Bagikan ke orang tua lain</button>'+
  '<p class="thf-brand">hurufa.com &middot; t.me/hurufacom</p>'+
  (wrong.length?'<div class="thf-card"><h3>Perlu diulang</h3><ul class="thf-sib">'+wrong.map(function(key){var r=refOf(key);return !r?'':r.ar?'<li class="thf-ar" lang="ar">'+r.ar+'<span class="thf-ref">'+esc(r.ref)+'</span></li>':'<li><b>'+esc(r.ref)+'</b></li>'}).join("")+'</ul></div>':''));
 snd.selesai();petals(12);
 if(lvAfter>lvBefore)setTimeout(function(){toast("Masya Allah! Tamanmu jadi "+TAMAN[lvAfter].name)},700);
 var ag=q1("#thf-again");if(ag)ag.onclick=function(){snd.daun();bukaMode(again)};
 q1("#thf-kb").onclick=function(){snd.daun();taman()};
 q1("#thf-rp").onclick=function(){snd.daun();rapor()};
 q1("#thf-bg").onclick=function(){snd.daun();bagikan()};
 q1("#thf-ll").onclick=function(){snd.daun();taman()};
 if(bolehAjak()){var scrA=q1("#thf-scr");setTimeout(function(){if(q1("#thf-scr")===scrA&&q1("#thf-ll")&&!q1("#thf-pop"))temanSheet(true)},3000)}
 if(!pr&&POPUP_INTENSIF){
  var main=q1("#thf-main"),scr=q1("#thf-scr"),muncul=false,tm=null;
  var tampil=function(){if(muncul||q1("#thf-scr")!==scr||!q1("#thf-kb"))return;muncul=true;clearTimeout(tm);if(main)main.removeEventListener("scroll",cekGulir);intensifPopup(m)};
  var cekGulir=function(){if(main.scrollTop+main.clientHeight>=main.scrollHeight-24&&main.scrollTop>40)tampil()};
  tm=setTimeout(tampil,10000);
  if(main)main.addEventListener("scroll",cekGulir,{passive:true});
 }
}

function intensifPopup(m){
 var nm=MODES[m].name,judul=(m==="harian"||m==="intensif")?"Masya Allah, "+nm+" hari ini selesai!":"Masya Allah, latihan "+nm+" hari ini selesai!";
 var el=sheet(flower(MODES[m].fl).replace("<svg",'<svg class="thf-popic"')+'<h2>'+esc(judul)+'</h2>'+
  '<p>Kembali lagi besok untuk soal baru, atau buka Paket Intensif untuk latihan tanpa batas, Juz 29 dan 28, serta Kuis Intensif.</p>'+
  '<button class="thf-go thf-prem" data-intensif="1">Info Paket Intensif</button>'+
  '<button class="thf-go2" id="thf-plain">Latihan lain</button>'+
  '<button class="thf-link" id="thf-pl">Nanti saja</button>');
 el.classList.add("thf-up");
 q1("#thf-plain").onclick=function(){snd.daun();taman()};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}

/* =============== SETORAN HAFALAN =============== */
function daftarSetoran(){
 var pr=isPrem(),L=curLv(),k=kid();
 var tampil=function(){
  var ss=suratIn([L]).slice().sort(function(a,b){return b.n-a.n});
  setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">Setoran &middot; '+L.name+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
   '<div class="thf-main"><p class="thf-ask">Pilih surat untuk disetorkan. Baca dari hafalan, ayat terbuka satu per satu.</p>'+
   '<button class="thf-dbtn thf-d1 thf-smat" id="thf-smat">'+IC.book+'<span><small>Pilih materi:</small><strong>'+L.name+'</strong></span></button>'+
   '<div class="thf-slist">'+ss.map(function(s){var bisa=pr||SETORAN_GRATIS.indexOf(s.n)>=0;return '<button class="thf-srow'+(bisa?'':' thf-lock')+'" data-n="'+s.n+'"><span class="thf-snum">'+s.n+'</span><span class="thf-sname"><b>'+esc(s.id)+'</b><small>'+s.a.length+' ayat'+(k.siap[s.n]?' &middot; lancar':'')+'</small></span>'+(k.siap[s.n]?IC.check.replace("<svg",'<svg class="thf-ck2"'):bisa?'':LOCK_U)+'</button>'}).join("")+'</div></div>');
  bindHud(taman);
  q1("#thf-smat").onclick=function(){snd.daun();materiSheet(daftarSetoran)};
  qa(".thf-srow").forEach(function(b){b.onclick=function(){snd.daun();var n=+b.getAttribute("data-n");if(!pr&&SETORAN_GRATIS.indexOf(n)<0){intensifScr();return}bukaSetoran(n)}});
 };
 butuhTeks([L],tampil);
}
var SS=null;
function bukaSetoran(n){
 SS={n:n,s:SM[n],buka:0,semua:false,ok:{},kor:{},ws:{},salahN:0};
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke daftar setoran">'+IC.x+'</button><span class="thf-chip">'+esc(SS.s.id)+'</span><span class="thf-sp"></span><button class="thf-ib" id="thf-rec" aria-label="Rekam bacaan">'+IC.rec+'</button>'+sndBtn()+'</div>'+
  '<div class="thf-main" id="thf-smain"><div class="thf-ar thf-bas" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><div id="thf-alist"></div></div>'+
  '<p class="thf-msg" id="thf-smsg" aria-live="polite"></p><div class="thf-sfoot" id="thf-sfoot"></div>');
 bindHud(daftarSetoran);
 q1("#thf-rec").onclick=rekam;
 renderSetoran();
}
function daunSetor(i){return SS.ok[i]?(SS.ws[i]?2:1):(SS.kor[i]?3:0)}
function warnai(i){var k=SS.kor[i],j=0;return SS.s.a[i].split(" ").map(function(x){if(MARK.test(x))return x;var h=k[j++]?'<span class="thf-okw">'+x+'</span>':'<span class="thf-badw">'+x+'</span>';return h}).join(" ")}
function renderSetoran(){
 var s=SS.s,h="";
 s.a.forEach(function(t,i){
  var hide=!SS.semua&&i>=SS.buka&&!SS.kor[i],isi=hide?kata(t).map(function(){return "▬▬"}).join(" "):(SS.kor[i]&&!SS.ok[i]?warnai(i):t);
  h+='<div class="thf-ay'+(hide?' thf-hide':'')+(i===SS.buka&&!SS.semua?' thf-now':'')+(SS.ok[i]?' thf-ayok':SS.kor[i]?' thf-aybad':'')+'" data-i="'+i+'"><span class="thf-anum">'+(i+1)+'</span><span class="thf-ar" lang="ar">'+isi+'</span>'+(MURATTAL?'<button class="thf-ib thf-plb" data-p="'+i+'" aria-label="Dengar ayat '+(i+1)+'">'+IC.play+'</button>':'<span class="thf-aleaf" role="img" aria-label="'+["Belum disetor","Langsung benar","Benar setelah diulang","Masih keliru"][daunSetor(i)]+'">'+leafSvg(daunSetor(i))+'</span>')+'</div>';
 });
 q1("#thf-alist").innerHTML=h;
 qa(".thf-ay").forEach(function(d){d.onclick=function(e){if(e.target.closest&&e.target.closest("[data-p]"))return;if(+d.getAttribute("data-i")===SS.buka&&!DG){snd.daun();bukaAyat()}}});
 qa("[data-p]").forEach(function(b){b.onclick=function(){siapAudio();if(DG)hentiDengar();putar(SS.n,+b.getAttribute("data-p"))}});
 var f;
 if(SS.buka<s.a.length&&!SS.semua)f='<button class="thf-go'+(DG?' thf-stop':' thf-prem')+'" id="thf-mic">'+(DG?IC.stop+' Berhenti':IC.mic+' Setor suara')+'</button><button class="thf-go2" id="thf-buka">Buka ayat</button><button class="thf-go2" id="thf-semua">Baca semua</button>';
 else f='<button class="thf-go" id="thf-lancar">Lancar</button><button class="thf-go2" id="thf-ulang">Ulang lagi</button>';
 q1("#thf-sfoot").innerHTML=f;
 if(q1("#thf-buka")){q1("#thf-buka").onclick=function(){snd.daun();bukaAyat()};q1("#thf-semua").onclick=function(){snd.daun();hentiDengar();SS.semua=true;renderSetoran()};q1("#thf-mic").onclick=function(){siapAudio();DG?hentiDengar():mulaiDengar()}}
 if(q1("#thf-lancar")){
  q1("#thf-lancar").onclick=function(){var k=kid();var baru=!k.siap[SS.n];k.siap[SS.n]=true;if(baru){k.fl.setoran=(k.fl.setoran||0)+1;k.play.setoran=(k.play.setoran||0)+1}save();snd.selesai();petals(12);toast(baru?"Masya Allah, "+SS.s.id+" lancar! Satu tulip tumbuh di taman":"Masya Allah, "+SS.s.id+" tetap lancar!",3000);setTimeout(daftarSetoran,1500)};
  q1("#thf-ulang").onclick=function(){snd.daun();SS.buka=0;SS.semua=false;SS.ok={};SS.kor={};SS.ws={};SS.salahN=0;q1("#thf-smsg").textContent="";renderSetoran();q1("#thf-smain").scrollTop=0};
 }
 var now=q1(".thf-now");if(now)try{now.scrollIntoView({block:"nearest"})}catch(e){}
}
function bukaAyat(){SS.buka++;snd.angin();renderSetoran();if(SS.buka>=SS.s.a.length)selesaiSetoran()}
function selesaiSetoran(){hentiDengar();petals(8);var n=Object.keys(SS.ok).length;
 q1("#thf-smsg").textContent=n?(SS.salahN?"Benar lewat suara: "+n+" ayat. Perlu diperbaiki: "+SS.salahN+" kali.":"Masya Allah, semua ayat terdengar benar!"):"Selesai. Kalau sudah lancar, ketuk Lancar.";}
/* mendengar bacaan (Chrome Android) */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,DG=null;
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=n;i++)d[i]=i;for(i=1;i<=m;i++){var p=d[0];d[0]=i;for(j=1;j<=n;j++){var t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[n]}
function mirip(a,b){if(a===b)return true;var L=Math.max(a.length,b.length);if(L<=3)return lev(a,b)<=(L===3?1:0)&&a[0]===b[0];return lev(a,b)/L<=0.34}
function jajar(exp,got){
 var n=exp.length,m=got.length,Dm=[],i,j;for(i=0;i<=n;i++){Dm[i]=[];for(j=0;j<=m;j++)Dm[i][j]=0}
 for(i=1;i<=n;i++)for(j=1;j<=m;j++)Dm[i][j]=mirip(exp[i-1],got[j-1])?Dm[i-1][j-1]+1:Math.max(Dm[i-1][j],Dm[i][j-1]);
 var hit=[],last=-1,jm=m;for(i=0;i<n;i++)hit.push(false);while(jm>0&&Dm[n][jm-1]===Dm[n][m])jm--;i=n;j=jm;
 while(i>0&&j>0){if(mirip(exp[i-1],got[j-1])&&Dm[i][j]===Dm[i-1][j-1]+1){hit[i-1]=true;if(last<0)last=j-1;i--;j--}else if(Dm[i-1][j]>=Dm[i][j-1])i--;else j--}
 return{hit:hit,n:Dm[n][jm],last:last};
}
function infoSheet(judul,isi){sheet('<h2>'+judul+'</h2><p class="thf-left">'+isi+'</p><button class="thf-go2" id="thf-pl">Mengerti</button>');q1("#thf-pl").onclick=tutupSheet}
function mulaiDengar(){
 if(!SR){infoSheet("Belum bisa mendengar bacaan","Fitur setor suara bekerja di Chrome pada HP Android. Di HP ini, pakai tombol Buka ayat atau rekam bacaan lalu kirim ke ustadzah.");return}
 if(!window.isSecureContext||(window.top!==window.self&&/claude/.test(location.hostname+document.referrer))){infoSheet("Mikrofon belum bisa dipakai di sini","Buka game dari alamat https, misalnya postingan di hurufa.com. Pratinjau di Claude dan file yang dibuka dari folder HP tidak diizinkan memakai mikrofon.");return}
 stopAud();
 var r=new SR();r.lang="ar-SA";r.continuous=true;r.interimResults=true;r.maxAlternatives=1;
 DG={r:r,acc:"",sesi:"",skip:0,aktif:true,tm:null};
 r.onresult=function(e){var t="";for(var i=0;i<e.results.length;i++)t+=" "+e.results[i][0].transcript;if(!DG)return;DG.sesi=t;periksa(false);if(!DG)return;clearTimeout(DG.tm);DG.tm=setTimeout(function(){if(DG)periksa(true)},2600)};
 r.onerror=function(e){if(!DG)return;if(e.error==="not-allowed"||e.error==="service-not-allowed"){DG.aktif=false;infoSheet("Izinkan mikrofon","1. Ketuk ikon di kiri alamat web.<br>2. Pilih Izin, lalu Mikrofon, lalu Izinkan.<br>3. Muat ulang halaman, lalu tekan Setor suara lagi.")}else if(e.error==="network"){DG.aktif=false;toast("Fitur dengar butuh internet",3000)}};
 r.onend=function(){if(DG&&DG.r===r){DG.acc+=" "+DG.sesi;DG.sesi=""}if(DG&&DG.r===r&&DG.aktif){try{r.start()}catch(x){}}else if(DG&&DG.r===r){DG=null;if(SS&&q1("#thf-alist"))renderSetoran()}};
 try{r.start()}catch(x){toast("Mikrofon tidak bisa dibuka");DG=null;return}
 snd.daun();q1("#thf-smsg").textContent="Silakan mulai membaca ayat "+(SS.buka+1)+"...";renderSetoran();
}
function hentiDengar(){if(!DG)return;var r=DG.r;clearTimeout(DG.tm);DG.aktif=false;DG=null;try{r.stop()}catch(e){}if(SS&&q1("#thf-alist"))renderSetoran()}
function periksa(diam){
 if(!DG||!SS||SS.buka>=SS.s.a.length)return;
 var semua=normAr(DG.acc+" "+DG.sesi).split(" ").filter(Boolean),got=semua.slice(DG.skip),i=SS.buka,exp=normAr(SS.s.a[i]).split(" ").filter(Boolean),hasil=jajar(exp,got),rasio=hasil.n/exp.length;
 q1("#thf-smsg").textContent=got.length?"Terdengar: "+got.slice(-8).join(" "):"Mendengarkan ayat "+(i+1)+"...";
 if(rasio>=0.85&&(diam||hasil.hit[exp.length-1]||rasio===1)){
  SS.ok[i]=true;SS.kor[i]=hasil.hit;DG.skip+=hasil.last+1;SS.buka++;snd.angin();
  q1("#thf-smsg").textContent="Ayat "+(i+1)+" benar"+(SS.buka<SS.s.a.length?", lanjut ayat "+(SS.buka+1):"");
  renderSetoran();if(SS.buka>=SS.s.a.length)selesaiSetoran();else if(DG)periksa(false);
 }else if(got.length&&(diam||got.length>=exp.length*1.6+4)){
  SS.kor[i]=hasil.hit;SS.ok[i]=false;SS.ws[i]=true;SS.salahN++;DG.skip=semua.length;snd.coba();incErr("i:"+SS.n+":"+(i+1));
  q1("#thf-smsg").textContent="Ayat "+(i+1)+": kata yang merah belum terdengar benar. Ingat-ingat lagi lalu ulangi ayat ini.";
  renderSetoran();
 }
}
/* rekam & kirim */
var RK=null;
function hentiRekam(){if(RK&&RK.m&&RK.m.state!=="inactive"){RK.batal=true;try{RK.m.stop()}catch(e){}}}
function rekam(){
 siapAudio();
 if(RK&&RK.m&&RK.m.state==="recording"){RK.m.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){toast("Browser ini belum bisa merekam suara",3000);return}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(stm){
  var m=new MediaRecorder(stm),pot=[],btn=q1("#thf-rec");RK={m:m,batal:false};
  m.ondataavailable=function(e){if(e.data&&e.data.size)pot.push(e.data)};
  m.onstop=function(){stm.getTracks().forEach(function(t){t.stop()});var b=q1("#thf-rec");if(b)b.innerHTML=IC.rec;
   if(RK.batal||!pot.length||!SS)return;var tipe=m.mimeType||"audio/webm",blob=new Blob(pot,{type:tipe}),ext=tipe.indexOf("mp4")>=0?"m4a":tipe.indexOf("ogg")>=0?"ogg":"webm";
   var nama="Setoran "+D.cur+" - "+SS.s.id+"."+ext,url=URL.createObjectURL(blob),file=null;try{file=new File([blob],nama,{type:tipe})}catch(e){}
   sheet('<h2>Rekaman '+esc(SS.s.id)+'</h2><audio controls src="'+url+'" style="width:100%"></audio><button class="thf-go" id="thf-kirim">Kirim (WhatsApp, dll.)</button><a class="thf-go2" href="'+url+'" download="'+esc(nama)+'">Simpan ke HP</a><button class="thf-go2" id="thf-pl">Tutup</button>');
   q1("#thf-kirim").onclick=function(){if(file&&navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file],title:nama,text:"Setoran hafalan QS "+SS.s.id+" - "+D.cur}).catch(function(){});else toast("Pakai tombol Simpan, lalu kirim filenya lewat WhatsApp",3500)};
   q1("#thf-pl").onclick=tutupSheet;
  };
  m.start();if(btn)btn.innerHTML=IC.stop;toast("Merekam... baca dari awal ya. Ketuk tombol merah kalau selesai",3000);
 }).catch(function(){toast("Mikrofon belum diizinkan",3000)});
}

/* =============== RAPOR + BAGIKAN =============== */
function errList(n){var k=kid();return Object.keys(k.err).sort(function(a,b){return k.err[b]-k.err[a]}).map(function(key){var r=refOf(key);return r?{ar:r.ar,ref:r.ref,c:k.err[key]}:null}).filter(Boolean).slice(0,n)}
function raporText(){
 var k=kid(),tot=totalFl(k),t="Rapor Murojaah\nTaman Murojaah by Hurufa\nNama: "+D.cur+"\nTanggal: "+tglPanjang()+"\nTaman: "+TAMAN[lvl(tot)].name+" ("+tot+" bunga)\n";
 t+=FL_TYPES.map(function(f){return FLNAME[f]+" "+flCount(k,f)}).join(", ")+"\n";
 var siap=Object.keys(k.siap||{}).map(function(n){return NAMA(+n)});t+="Setoran lancar: "+(siap.length?siap.join(", "):"belum ada")+"\n\n";
 MODE_KEYS.forEach(function(m){if(m==="setoran"||m==="tjMateri")return;var r=k.right[m]||0,w=k.miss[m]||0;t+=MODES[m].name+": latihan "+(k.play[m]||0)+"x, benar langsung "+r+"/"+(r+w)+(r+w?" ("+Math.round(r/(r+w)*100)+"%)":"")+"\n"});
 var e=errList(5);t+="\nPerlu diulang: "+(e.length?e.map(function(x){return x.ref}).join("; "):"belum ada")+"\n\nMurojaah bersama hurufa.com";
 return t;
}
var rapBlob=null,rapUrl="";
function loadImg(src){return new Promise(function(res){var im=new Image();im.onload=function(){res(im)};im.onerror=function(){res(null)};im.src=src})}
function fontsReady(){if(!document.fonts||!document.fonts.load)return Promise.resolve();var p=Promise.all(['800 60px "Baloo 2"','800 30px Nunito','700 30px Nunito'].map(function(f){return document.fonts.load(f).catch(function(){})}));return Promise.race([p,new Promise(function(r){setTimeout(r,1500)})])}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
function drawRapor(){
 var k=kid(),tot=totalFl(k),rows=MODE_KEYS.filter(function(m){return m!=="setoran"&&m!=="tjMateri"}),RH=52;
 return Promise.all([fontsReady()].concat(FL_TYPES.map(function(t){return loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(flower(t)))}))).then(function(res){
  var imgs=res.slice(1),W=1080,tY=830,eY=tY+66+rows.length*RH+80,H=eY+330,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
  var FD='"Baloo 2", Nunito, sans-serif',FB='Nunito, sans-serif';
  var bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#d9effa");bg.addColorStop(0.7,"#f2faf4");g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle="#d3eecd";g.beginPath();g.moveTo(0,H-120);g.quadraticCurveTo(260,H-210,540,H-140);g.quadraticCurveTo(800,H-80,1080,H-160);g.lineTo(1080,H);g.lineTo(0,H);g.fill();
  g.fillStyle="#d5e8dc";rr(g,60,72,960,H-160,48);g.fill();g.fillStyle="#ffffff";rr(g,60,60,960,H-160,48);g.fill();
  g.fillStyle="#2f8f5b";rr(g,60,60,960,150,48);g.fill();g.fillRect(60,160,960,50);
  g.textAlign="center";g.fillStyle="#ffffff";g.font="800 64px "+FD;g.fillText("RAPOR MUROJAAH",W/2,150);
  g.fillStyle="#5b7466";g.font="700 30px "+FB;g.fillText("Taman Murojaah  ·  by Hurufa",W/2,262);
  var nm=D.cur;g.fillStyle="#1f3a2c";var fs=84;g.font="800 "+fs+"px "+FD;while(g.measureText(nm).width>860&&fs>40){fs-=4;g.font="800 "+fs+"px "+FD}g.fillText(nm,W/2,360);
  g.fillStyle="#5b7466";g.font="700 30px "+FB;g.fillText(tglPanjang(),W/2,408);
  g.fillStyle="#fdeef4";rr(g,110,440,860,320,32);g.fill();
  g.fillStyle="#b84677";g.font="800 40px "+FD;g.fillText(TAMAN[lvl(tot)].name+"  ·  "+tot+" bunga",W/2,500);
  FL_TYPES.forEach(function(t,i){var cx=172+i*184;if(imgs[i])g.drawImage(imgs[i],cx-45,525,90,126);g.fillStyle="#1f3a2c";g.font="800 40px "+FD;g.fillText(String(flCount(k,t)),cx,705);g.fillStyle="#5b7466";g.font="700 24px "+FB;g.fillText(t==="matahari"?"Matahari":FLNAME[t],cx,740)});
  var y=tY;g.textAlign="left";g.fillStyle="#5b7466";g.font="800 26px "+FB;g.fillText("Murojaah",110,y);g.textAlign="right";g.fillText("Latihan",640,y);g.fillText("Benar langsung",870,y);g.fillText("%",970,y);
  g.strokeStyle="#d5e8dc";g.lineWidth=3;g.beginPath();g.moveTo(110,y+18);g.lineTo(970,y+18);g.stroke();
  rows.forEach(function(m,i){var yy=y+62+i*RH,r=k.right[m]||0,w=k.miss[m]||0;g.textAlign="left";g.fillStyle="#1f3a2c";g.font="800 30px "+FB;g.fillText(MODES[m].name,110,yy);g.textAlign="right";g.font="700 30px "+FB;g.fillText((k.play[m]||0)+"x",640,yy);g.fillText(r+"/"+(r+w),870,yy);g.fillText(r+w?Math.round(r/(r+w)*100)+"%":"-",970,yy)});
  y=eY;g.strokeStyle="#d5e8dc";g.beginPath();g.moveTo(110,y-50);g.lineTo(970,y-50);g.stroke();
  var siap=Object.keys(k.siap||{}).length;g.textAlign="left";g.fillStyle="#1f6e43";g.font="800 34px "+FD;g.fillText("Setoran lancar: "+siap+" surat",110,y);
  y+=56;g.fillText("Perlu diulang",110,y);
  var e=errList(4);g.fillStyle="#1f3a2c";g.font="700 28px "+FB;if(!e.length)g.fillText("Belum ada. Terus murojaah, ya!",110,y+48);
  e.forEach(function(x,i){var t=x.ref;if(t.length>26)t=t.slice(0,25)+"…";g.fillText("• "+t+" ("+x.c+"x)",110+(i%2)*440,y+48+Math.floor(i/2)*42)});
  g.textAlign="center";g.fillStyle="#2f8f5b";g.font="800 32px "+FB;g.fillText("hurufa.com  ·  t.me/hurufacom",W/2,H-130);
  rapUrl=c.toDataURL("image/png");
  return new Promise(function(r){try{c.toBlob(function(b){rapBlob=b;r()},"image/png")}catch(err){r()}});
 });
}
function rapor(){
 var e=errList(6),txt=raporText(),fname="rapor-taman-murojaah-"+D.cur.replace(/[^a-z0-9]+/gi,"-").toLowerCase()+".png";
 rapBlob=null;rapUrl="";
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">Rapor</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main"><img class="thf-rimg" id="thf-rimg" alt="Rapor murojaah '+esc(D.cur)+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">'+
  '<div class="thf-btns"><button class="thf-go" id="thf-share">Bagikan gambar rapor</button>'+
  '<a class="thf-go2" href="https://wa.me/?text='+encodeURIComponent(txt)+'" target="_blank" rel="noopener">Kirim teks lewat WhatsApp</a>'+
  '<button class="thf-go2" id="thf-copy">Salin teks rapor</button></div>'+
  '<p class="thf-small">Kalau tombol bagikan tidak bekerja, tekan lama gambar rapor lalu simpan atau bagikan.</p>'+
  '<div class="thf-card"><h3>Ayat yang perlu diulang</h3>'+(e.length?'<ul class="thf-sib">'+e.map(function(x){return x.ar?'<li class="thf-ar" lang="ar">'+x.ar+'<span class="thf-ref">'+esc(x.ref)+' &middot; keliru '+x.c+'x</span></li>':'<li><b>'+esc(x.ref)+'</b><span class="thf-ref">keliru '+x.c+'x</span></li>'}).join("")+'</ul>':'<p class="thf-small">Belum ada. Ayat yang keliru akan muncul di sini, dan hilang lagi setelah dijawab benar.</p>')+'</div>'+
  '<p class="thf-brand">Taman Murojaah by Hurufa &middot; hurufa.com &middot; t.me/hurufacom</p></div>');
 bindHud(taman);
 drawRapor().then(function(){var im=q1("#thf-rimg");if(im&&rapUrl)im.src=rapUrl}).catch(function(){});
 q1("#thf-share").onclick=function(){
  snd.daun();if(!rapBlob){toast("Gambar rapor sedang disiapkan, coba lagi");return}
  var file=null;try{file=new File([rapBlob],fname,{type:"image/png"})}catch(err){}
  if(file&&navigator.canShare&&navigator.share&&navigator.canShare({files:[file]}))navigator.share({files:[file],title:"Rapor Murojaah "+D.cur,text:"Rapor murojaah "+D.cur+" di hurufa.com"}).catch(function(err){if(!err||err.name!=="AbortError")unduh()});
  else unduh();
 };
 function unduh(){try{var a=document.createElement("a");a.href=rapUrl;a.download=fname;a.style.display="none";R.appendChild(a);a.click();R.removeChild(a);toast("Kalau gambar tidak tersimpan, tekan lama gambarnya")}catch(err){toast("Tekan lama gambar rapor untuk menyimpan")}}
 q1("#thf-copy").onclick=function(){
  snd.daun();
  function cadangan(){try{var ta=document.createElement("textarea");ta.value=txt;ta.style.position="absolute";ta.style.left="-9999px";R.appendChild(ta);ta.select();document.execCommand("copy");R.removeChild(ta);toast("Teks rapor tersalin")}catch(err){toast("Maaf, teks belum bisa disalin")}}
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast("Teks rapor tersalin")},cadangan);else cadangan()}catch(err){cadangan()}
 };
}

document.addEventListener("fullscreenchange",function(){if(!document.fullscreenElement)R.classList.remove("thf-fs")});
start();
})();

