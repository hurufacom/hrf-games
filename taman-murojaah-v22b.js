/* encoding: utf-8 */
/* Taman Murojaah by Hurufa (v22a) | hurufa.com | t.me/hurufacom
   Pasang di Blogger (Tampilan HTML):
<div id="thf">Memuat Taman Murojaah...</div>
<script src="https://cdn.jsdelivr.net/gh/hrfsetengahhari/hrf-games@main/taman-murojaah-v22a.js" charset="utf-8"><\/script>
*/
(function(){var hd=document.head||document.body;
var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Baloo+2:wght@600;800&family=Nunito:wght@600;700;800&display=swap";hd.appendChild(l);
var st=document.createElement("style");st.textContent=[
"/* Layout: satu kolom tegak; kepala (HUD) di atas, ayat paling atas di kartu, tanaman kemajuan di bawah. */",
"#thf{--ink:#263e34;--muted:#688878;--paper:#ffffff;--line:#daeae0;--leaf:#55b285;--leaf-soft:#e8f5ee;--leaf-dark:#339469;--petal:#6c56b2;--petal-dark:#533d99;--sun:#f0d68e;--hint:#fff4cc;--sky1:#dcd1f5;--sky2:#f2f8f3;",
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
"#thf .thf-ib{width:48px;height:48px;border-radius:50%;background:var(--paper);box-shadow:0 3px 12px rgba(56,43,122,.12);display:grid;place-items:center;flex:none;color:var(--ink)}",
"#thf .thf-ib svg{width:24px;height:24px}",
"#thf .thf-ib:active{transform:translateY(2px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-chip{display:inline-flex;align-items:center;gap:6px;background:var(--paper);border-radius:999px;padding:6px 14px;box-shadow:0 3px 12px rgba(56,43,122,.12);font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;min-height:44px;overflow:hidden;text-overflow:ellipsis}",
"#thf .thf-chip svg{width:22px;height:22px;flex:none}",
"#thf .thf-pts{font-family:var(--fd);font-size:1.6rem;line-height:1;color:var(--leaf-dark)}",
"#thf .thf-card{background:var(--paper);border-radius:22px;box-shadow:0 3px 12px rgba(56,43,122,.12);padding:16px;display:flex;flex-direction:column;gap:12px}",
"#thf .thf-ask{font-weight:800;color:var(--muted)}",
"#thf .thf-ar{font-family:var(--far);direction:rtl;font-size:1.75rem;line-height:2.1;font-weight:700}",
"#thf .thf-ayah{background:var(--sky2);border:2px solid var(--line);border-radius:16px;padding:6px 14px;text-align:center}",
"#thf .thf-opts{display:grid;gap:10px}",
"#thf .thf-opt{width:100%;min-height:58px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12);border-radius:16px;padding:8px 14px;font-weight:800;display:flex;align-items:center;justify-content:center;text-align:center;transition:background .2s,border-color .2s,box-shadow .2s}",
"#thf .thf-opt.thf-ar{font-weight:700;font-size:1.45rem;line-height:1.9}",
"#thf .thf-opt:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-opt:disabled{cursor:default;transform:none}",
"#thf .thf-opt.thf-ok{border-color:var(--leaf);background:var(--leaf-soft);box-shadow:0 3px 12px rgba(56,43,122,.12);color:var(--ink)}",
"#thf .thf-opt.thf-try{border-color:#ccbde3;background:#efeaf5;box-shadow:0 3px 12px rgba(56,43,122,.12);color:var(--muted)}",
"#thf .thf-opt.thf-hint{border-color:var(--sun);background:var(--hint);box-shadow:0 0 0 4px rgba(246,196,69,.45),0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-opt.thf-sel{border-color:var(--leaf);box-shadow:0 0 0 4px rgba(57,148,99,.3),0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-count{text-align:center;font-size:.85rem;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums}",
"#thf .thf-msg{min-height:1.5em;font-weight:800;text-align:center;color:var(--muted)}",
"#thf .thf-fb{border-radius:16px;padding:12px 14px;background:var(--leaf-soft);display:flex;flex-direction:column;gap:6px}",
"#thf .thf-fb .thf-ar{font-size:1.35rem;line-height:1.9}",
"#thf .thf-ref{display:block;direction:ltr;text-align:left;font-family:var(--fb);font-size:.85rem;font-weight:800;color:var(--muted);line-height:1.3}",
"#thf .thf-sib{list-style:none;margin:0;padding:0;display:grid;gap:6px}",
"#thf .thf-small{font-size:.9rem;font-weight:700;color:var(--muted)}",
"#thf .thf-mid{text-align:center}",
"#thf .thf-go{width:100%;min-height:58px;border-radius:18px;background:var(--leaf);color:#ffffff;font-family:var(--fd);font-weight:800;font-size:1.25rem;box-shadow:0 3px 12px rgba(56,43,122,.12);display:flex;align-items:center;justify-content:center}",
"#thf .thf-go:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-go2{width:100%;min-height:54px;border-radius:16px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12);font-weight:800;display:flex;align-items:center;justify-content:center;text-decoration:none;color:var(--ink);padding:6px 12px;text-align:center}",
"#thf .thf-go2:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-grow{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.9);border-radius:18px;padding:8px 12px;box-shadow:0 3px 12px rgba(56,43,122,.12);flex:none}",
"#thf .thf-pot{width:34px;height:40px;flex:none}",
"#thf .thf-leaves{display:flex;flex-wrap:wrap;gap:3px;flex:1}",
"#thf .thf-lf{width:22px;height:22px}",
"#thf .thf-lf.thf-new{animation:thfpop .45s}",
"@keyframes thfpop{0%{transform:scale(.3)}70%{transform:scale(1.25)}100%{transform:scale(1)}}",
"#thf .thf-hero{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}",
"#thf .thf-ill{width:100%;max-width:340px;height:auto}",
"#thf .thf-tag{font-weight:800;color:var(--muted);max-width:30ch}",
"#thf .thf-kids{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}",
"#thf .thf-kid{min-height:48px;padding:6px 18px;border-radius:999px;background:var(--paper);box-shadow:0 3px 12px rgba(56,43,122,.12);font-weight:800;border:2px solid var(--line)}",
"#thf .thf-kid.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"#thf .thf-in{width:100%;min-height:56px;border-radius:16px;border:2px solid var(--line);background:var(--paper);padding:8px 16px;font-weight:800;font-size:1.15rem;text-align:center;-webkit-user-select:text;user-select:text;outline:none;box-shadow:none;color:var(--ink)}",
"#thf .thf-in:focus{border-color:var(--leaf)}",
"#thf .thf-start{width:156px;height:156px;flex:none;border-radius:50%;background:var(--petal);color:#ffffff;font-family:var(--fd);font-weight:800;font-size:1.25rem;line-height:1.1;box-shadow:0 3px 12px rgba(56,43,122,.12);align-self:center;animation:thfpulse 1.6s infinite;padding:10px}",
"@keyframes thfpulse{50%{transform:scale(1.06)}}",
"#thf .thf-brand{text-align:center;font-size:.85rem;font-weight:800;color:var(--leaf-dark)}",
"#thf .thf-row2{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}",
"#thf .thf-bed{display:flex;flex-wrap:wrap;gap:0 2px;justify-content:center;align-items:flex-end;min-height:84px;background:linear-gradient(transparent 72%,#cbe6c7 72%);border-radius:16px;padding:8px}",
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
"#thf a.thf-go{color:#ffffff}",
"#thf .thf-pad{padding-bottom:112px}",
"#thf .thf-float{position:absolute;left:16px;right:16px;bottom:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;z-index:5;max-width:508px;margin:0 auto}",
"#thf .thf-fbtn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-align:center;min-width:0;background:var(--paper);border-radius:18px;border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12),0 10px 22px rgba(33,56,44,.18);padding:6px 4px;min-height:80px}",
"#thf .thf-fbtn:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12),0 6px 14px rgba(33,56,44,.15)}",
"#thf .thf-fbtn>svg{width:22px;height:30px;flex:none}",
"#thf .thf-fbtn strong{display:block;font-family:var(--fd);font-size:.92rem;line-height:1.15}",
"#thf .thf-fbtn>span{min-width:0;max-width:100%}",
"#thf .thf-fbtn small{display:flex;align-items:center;justify-content:center;gap:3px;font-size:.72rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:var(--muted)}",
"#thf .thf-fbtn:disabled{opacity:.65;cursor:default;transform:none}",
"#thf .thf-fbtn.thf-lock{background:#f0edf5}",
"#thf .thf-scene{position:relative;height:190px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#d8c6f2 0%,#e8def5 55%,#eef8f1 100%)}",
"#thf .thf-sun{position:absolute;top:14px;right:18px;width:34px;height:34px;border-radius:50%;background:#f0d68e;box-shadow:0 0 0 8px rgba(246,196,69,.25)}",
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
"#thf .thf-lv{background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12);border-radius:14px;padding:8px 10px;text-align:left;display:flex;flex-direction:column;gap:1px;min-height:68px}",
"#thf .thf-lv strong{font-family:var(--fd);font-size:1rem;line-height:1.2}",
"#thf .thf-lv span{font-size:.78rem;font-weight:700;color:var(--muted);line-height:1.25}",
"#thf .thf-lv em{font-style:normal;font-size:.75rem;font-weight:800;color:var(--petal-dark);display:flex;align-items:center;gap:4px;margin-top:2px}",
"#thf .thf-lv.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"#thf .thf-lv.thf-lock,#thf .thf-day.thf-lock{background:#f0edf5}",
"#thf .thf-badge{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:4px 12px;font-weight:800;font-size:.85rem;background:#ede4f8;color:var(--petal-dark);min-height:36px}",
"#thf .thf-daily{display:grid;gap:10px}",
"#thf .thf-day{display:flex;align-items:center;gap:12px;background:var(--paper);border-radius:18px;box-shadow:0 3px 12px rgba(56,43,122,.12);padding:10px 14px;text-align:left;width:100%;min-height:76px}",
"#thf .thf-day:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-day>svg{width:34px;height:48px;flex:none}",
"#thf .thf-day strong{font-family:var(--fd);font-size:1.1rem;display:flex;align-items:center;gap:6px}",
"#thf .thf-day small{display:block;font-size:.85rem;font-weight:700;color:var(--muted);line-height:1.3}",
"#thf .thf-day:disabled{opacity:.6;cursor:default;transform:none}",
"#thf .thf-sec{margin-top:4px}",
"#thf .thf-list{margin:0;padding-left:18px;display:grid;gap:6px}",
"#thf .thf-okbox{background:var(--leaf-soft);border-radius:14px;padding:12px;font-weight:800}",
"#thf .thf-leaves.thf-sm .thf-lf{width:14px;height:14px}",
"#thf .thf-mode{background:var(--paper);border-radius:18px;box-shadow:0 3px 12px rgba(56,43,122,.12);padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-height:136px}",
"#thf .thf-mode.thf-wig{position:relative;border:2px solid var(--sun);animation:thfwig 2.6s ease-in-out infinite;transform-origin:50% 90%}",
"@keyframes thfwig{0%,60%,100%{transform:rotate(0)}66%{transform:rotate(-3deg)}72%{transform:rotate(3deg)}78%{transform:rotate(-2deg)}84%{transform:rotate(2deg)}90%{transform:rotate(0)}}",
"#thf .thf-here{position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:var(--sun);color:var(--ink);font-size:.72rem;font-weight:800;border-radius:999px;padding:2px 10px;white-space:nowrap}",
"#thf .thf-mode:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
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
"#thf .thf-rimg{width:100%;height:auto;border-radius:16px;box-shadow:0 3px 12px rgba(56,43,122,.12);display:block;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;background:var(--paper);min-height:120px}",
"#thf .thf-btns{display:grid;gap:10px}",
"#thf .thf-pop{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(33,56,44,.45);display:flex;align-items:center;justify-content:center;padding:20px;z-index:12;animation:thffade .25s}",
"@keyframes thffade{from{opacity:0}to{opacity:1}}",
"#thf .thf-popc{background:var(--paper);border-radius:24px;box-shadow:0 3px 12px rgba(56,43,122,.12);padding:20px 18px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;width:100%;max-width:400px;max-height:100%;overflow:auto}",
"#thf .thf-popc>svg{width:40px;height:56px}",
"#thf .thf-popc p{font-weight:700;color:var(--muted)}",
"#thf .thf-popc .thf-go{font-size:1.05rem;padding:8px 14px;line-height:1.25}",
"#thf .thf-prem{background:var(--petal);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-link{font-weight:800;color:var(--muted);text-decoration:underline;min-height:40px;padding:4px 10px}",
"#thf .thf-mode.thf-donec{opacity:.7;background:#f4f8f4}",
"#thf .thf-toast{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);background:var(--ink);color:#ffffff;padding:10px 18px;border-radius:999px;font-weight:800;opacity:0;pointer-events:none;transition:opacity .3s;z-index:20;width:max-content;max-width:90%;text-align:center}",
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
"#thf .thf-mode.thf-lockc{background:#f0edf5}",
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
"#thf .thf-chipw{min-height:56px;padding:2px 16px;border-radius:16px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12);font-size:1.45rem;line-height:1.8;font-weight:700}",
"#thf .thf-bank.thf-colb .thf-chipw{width:100%;text-align:right;font-size:1.2rem}",
"#thf .thf-chipw:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-chipw.thf-try{border-color:#ccbde3;background:#efeaf5;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-chipw.thf-hint{border-color:var(--sun);background:var(--hint);box-shadow:0 0 0 4px rgba(246,196,69,.45),0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-slist{display:grid;gap:8px}",
"#thf .thf-srow{display:flex;align-items:center;gap:12px;background:var(--paper);border-radius:16px;box-shadow:0 3px 12px rgba(56,43,122,.12);padding:8px 12px;min-height:60px;text-align:left;width:100%}",
"#thf .thf-srow.thf-lock{background:#f0edf5}",
"#thf .thf-snum{width:36px;height:36px;border-radius:50%;background:var(--leaf-soft);color:var(--leaf-dark);font-weight:800;display:grid;place-items:center;flex:none;font-size:.85rem;font-variant-numeric:tabular-nums}",
"#thf .thf-sname{flex:1;display:flex;flex-direction:column;line-height:1.25}",
"#thf .thf-sname small{font-size:.8rem;font-weight:700;color:var(--muted)}",
"#thf .thf-ck2{width:24px;height:24px;flex:none}",
"#thf .thf-bas{text-align:center;font-size:1.5rem}",
"#thf .thf-ay{display:flex;align-items:center;gap:10px;background:var(--paper);border-radius:16px;box-shadow:0 3px 12px rgba(56,43,122,.12);padding:8px 10px;margin-bottom:10px;border:2px solid transparent}",
"#thf .thf-ay>.thf-ar{flex:1;font-size:1.5rem;line-height:2}",
"#thf .thf-ay.thf-hide>.thf-ar{color:#cad7d0;letter-spacing:2px}",
"#thf .thf-ay.thf-now{border-color:#f29a4a}",
"#thf .thf-ay.thf-ayok{border-color:var(--leaf)}",
"#thf .thf-ay.thf-aybad{border-color:#e9a3a3}",
"#thf .thf-anum{width:32px;height:32px;border-radius:50%;background:#e7ddf8;color:#5444b4;font-weight:800;display:grid;place-items:center;flex:none;font-size:.85rem}",
"#thf .thf-plb{width:44px;height:44px;box-shadow:0 3px 12px rgba(56,43,122,.12);background:var(--leaf-soft)}",
"#thf .thf-okw{color:var(--leaf-dark)}",
"#thf .thf-badw{color:#c0392b;text-decoration:underline}",
"#thf .thf-sfoot{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;flex:none}",
"#thf .thf-sfoot .thf-go,#thf .thf-sfoot .thf-go2{min-height:54px;font-size:.95rem;padding:4px 6px;gap:4px;line-height:1.15}",
"#thf .thf-sfoot .thf-go svg{width:20px;height:20px;flex:none}",
"#thf .thf-sfoot:has(#thf-lancar){grid-template-columns:1fr 1fr}",
"#thf .thf-stop{background:#d9534f;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-left{text-align:left}",
"#thf .thf-popc a.thf-go2{color:var(--ink)}",
"#thf .thf-frow{grid-column:1/-1;display:flex;gap:8px;justify-content:center}",
"#thf .thf-fsm{flex:1;display:flex;align-items:center;justify-content:center;min-height:40px;border-radius:999px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12),0 6px 14px rgba(33,56,44,.14);font-weight:800;font-size:.85rem;color:var(--leaf-dark);text-decoration:none;padding:4px 12px}",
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
"#thf .thf-dock{position:absolute;left:0;right:0;bottom:0;z-index:5;max-width:540px;margin:0 auto;background:rgba(255,255,255,.95);border-radius:22px 22px 0 0;box-shadow:0 -6px 22px rgba(33,56,44,.12);padding:10px 12px calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}",
"#thf .thf-drow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}",
"#thf .thf-dbtn{display:flex;align-items:center;gap:6px;min-height:56px;border-radius:16px;padding:6px 8px;text-align:left;border:2px solid transparent;min-width:0;color:var(--ink)}",
"#thf .thf-dbtn:active{transform:translateY(2px)}",
"#thf .thf-dbtn>svg{width:22px;height:31px;flex:none}",
"#thf .thf-dbtn>span{min-width:0;display:flex;flex-direction:column}",
"#thf .thf-dbtn strong{font-family:var(--fd);font-size:.88rem;line-height:1.1}",
"#thf .thf-dbtn small{display:flex;align-items:center;gap:3px;font-size:.72rem;font-weight:800;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
"#thf .thf-d1{background:#fff2e6;border-color:#f8dcc4;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-d2{background:#e9e2f8;border-color:#d3c9f1;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-d3{background:#e9e0f4;border-color:#d3c5e9;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-drow2{display:flex;gap:8px}",
"#thf .thf-ws{flex:1;display:flex;align-items:center;justify-content:center;gap:5px;min-height:44px;border-radius:999px;background:#ede4f8;border:2px solid #d5c3ec;color:var(--petal-dark);font-weight:800;font-size:.8rem;line-height:1.1;text-decoration:none;padding:0 8px}",
"#thf .thf-pin{flex:1;display:flex;align-items:center;justify-content:center;gap:5px;min-height:44px;border-radius:999px;background:#e9e2f8;border:2px solid #d3c9f1;color:#563e85;font-weight:800;font-size:.8rem;line-height:1.1;padding:0 8px}",
"#thf .thf-pin svg{width:20px;height:20px;flex:none}",
"#thf .thf-pinw{animation:thfpinw 10s ease-in-out infinite}",
"@keyframes thfpinw{0%,88%,100%{transform:none}90%{transform:rotate(-3deg) scale(1.05)}92%{transform:rotate(3deg) scale(1.05)}94%{transform:rotate(-2deg)}96%{transform:rotate(2deg)}98%{transform:none}}",
"#thf .thf-ws svg{width:20px;height:20px;flex:none}",
"@keyframes thfnudge{0%,68%,100%{transform:none}73%{transform:rotate(-1.6deg) scale(1.03)}78%{transform:rotate(1.6deg) scale(1.03)}83%{transform:rotate(-1deg)}88%{transform:none}}",
"#thf .thf-tbn{min-height:44px;padding:0 12px;border-radius:999px;background:#eff5f0;border:2px solid var(--line);font-weight:800;font-size:.85rem;color:var(--leaf-dark)}",
"#thf .thf-juz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-self:stretch}",
"#thf .thf-jz{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:58px;border-radius:14px;background:var(--paper);border:2px solid var(--line);box-shadow:0 3px 12px rgba(56,43,122,.12);padding:4px}",
"#thf .thf-jz strong{font-family:var(--fd);font-size:1rem;line-height:1.1}",
"#thf .thf-jz span{display:flex;align-items:center;gap:3px;font-size:.72rem;font-weight:800;color:var(--muted)}",
"#thf .thf-jz.thf-sel{background:var(--leaf-soft);border-color:var(--leaf)}",
"#thf .thf-jz.thf-sel span{color:var(--leaf-dark)}",
"#thf .thf-jz.thf-lock{background:#f0edf5}",
"#thf .thf-jz.thf-lock span{color:var(--petal-dark)}",
"#thf .thf-jz.thf-soon{background:#f4f6f5;box-shadow:none;border-style:dashed}",
"#thf .thf-jz.thf-soon strong{color:var(--muted)}",
"#thf .thf-stbg{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;overflow:hidden}",
"#thf .thf-stbg svg{width:100%;height:100%}",
"#thf .thf-stm{position:relative;align-items:center;gap:10px;padding-bottom:8px}",
"#thf .thf-sttop{align-self:stretch;display:flex;justify-content:space-between;align-items:center}",
"#thf .thf-logo{display:inline-flex;align-items:center;gap:8px;background:#ffffff;border-radius:999px;padding:6px 16px 6px 10px;box-shadow:0 4px 12px rgba(33,56,44,.12);font-family:var(--fd);font-weight:800;font-size:1.25rem;color:var(--leaf-dark)}",
"#thf .thf-logo svg{width:34px;height:26px}",
"#thf .thf-gear{width:46px;height:46px;border-radius:50%;background:#ffffff;box-shadow:0 4px 12px rgba(33,56,44,.12);display:grid;place-items:center}",
"#thf .thf-gear svg{width:28px;height:28px}",
"#thf .thf-title{position:relative;display:flex;flex-direction:column;align-items:center;margin-top:2px}",
"#thf .thf-title h1{display:flex;flex-direction:column;align-items:center;background:linear-gradient(180deg,#75c39a,#55b285);border-radius:36px;padding:8px 30px 12px;box-shadow:0 3px 12px rgba(56,43,122,.12);line-height:.95;margin:0}",
"#thf .thf-t1{font-family:var(--fd);font-weight:800;font-size:2.4rem;color:#ffffff}",
"#thf .thf-t2{font-family:var(--fd);font-weight:800;font-size:2.9rem;color:#e4d7fd}",
"#thf .thf-rib{margin-top:10px;max-width:300px;text-align:center;font-weight:700;font-size:.88rem;line-height:1.35;color:var(--muted)}",
"#thf .thf-meja{width:100%;max-width:330px;height:auto;margin-top:-2px}",
"@keyframes thfswa{0%,58%,100%{transform:rotate(0)}14%{transform:rotate(5deg)}28%{transform:rotate(-3deg)}42%{transform:rotate(2deg)}}",
"@keyframes thfswb{0%,58%,100%{transform:rotate(0)}14%{transform:rotate(-5deg)}28%{transform:rotate(3deg)}42%{transform:rotate(-2deg)}}",
"#thf .thf-swa{animation:thfswa 7s ease-in-out infinite}",
"#thf .thf-swb{animation:thfswb 7s ease-in-out infinite}",
"@media (prefers-reduced-motion:reduce){#thf .thf-sw{animation:none}}",
"#thf .thf-stcard{align-self:stretch;background:rgba(255,255,255,.95);border-radius:26px;box-shadow:0 8px 22px rgba(33,56,44,.12);padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px;margin-top:-14px}",
"#thf .thf-stcard h3{display:flex;align-items:center;justify-content:center;gap:6px;font-size:1.15rem;color:var(--leaf-dark)}",
"#thf .thf-stcard h3 svg{width:28px;height:28px}",
"#thf .thf-kid2{display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:4px 20px 4px 14px;border-radius:999px;border:2px solid;font-family:var(--fd);font-weight:800;font-size:1.2rem}",
"#thf .thf-kid2 svg{width:24px;height:24px;flex:none}",
"#thf .thf-kid2.thf-sel{outline:3px solid var(--leaf);outline-offset:2px}",
"#thf .thf-or{text-align:center;font-weight:800;font-size:.88rem;color:var(--muted)}",
"#thf .thf-inbox{display:flex;align-items:center;gap:10px;min-height:54px;border-radius:999px;border:2px solid #d0e1d6;background:#ffffff;padding:4px 18px}",
"#thf .thf-inbox svg{width:22px;height:22px;flex:none}",
"#thf .thf-inbox input{flex:1;min-width:0;border:0;outline:none;background:none;font-weight:800;font-size:1.05rem;color:var(--ink);-webkit-user-select:text;user-select:text;padding:0;box-shadow:none}",
"#thf .thf-inbox:focus-within{border-color:var(--leaf)}",
"#thf .thf-ctaw{position:relative;display:flex;align-items:center;justify-content:center;width:100%;margin-top:4px}",
"#thf .thf-cta{display:flex;align-items:center;gap:14px;min-height:76px;padding:8px 18px 8px 34px;border-radius:999px;background:linear-gradient(180deg,#846bc5,#674db3);color:#ffffff;font-family:var(--fd);font-weight:800;font-size:1.55rem;line-height:1.05;box-shadow:0 3px 12px rgba(56,43,122,.12),0 10px 22px rgba(110,79,189,.35);border:4px solid #d6c9f0;animation:thfpulse 1.8s infinite;max-width:280px;text-align:center}",
"#thf .thf-cta i{width:42px;height:42px;border-radius:50%;background:#ffffff;display:grid;place-items:center;flex:none}",
"#thf .thf-cta i svg{width:24px;height:24px}",
"#thf .thf-site{display:flex;align-items:center;gap:10px;font-weight:800;color:var(--leaf-dark);margin-top:4px}",
"#thf .thf-site span{width:70px;height:2px;background:#9dd0aa;border-radius:2px}",
"#thf .thf-stnav{align-self:stretch;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:rgba(255,253,244,.96);border-radius:24px;box-shadow:0 8px 22px rgba(33,56,44,.12);padding:10px 4px;margin-top:2px}",
"#thf .thf-stnav a,#thf .thf-stnav button{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;color:var(--leaf-dark);padding:4px 2px;min-height:72px;justify-content:center;border-left:2px solid #eee7cf}",
"#thf .thf-stnav>:first-child{border-left:0}",
"#thf .thf-stnav svg{width:38px;height:38px}",
"#thf .thf-stnav b{font-size:.78rem;font-weight:800;line-height:1.15;text-align:center}",
"@media (max-height:700px){#thf .thf-meja{max-width:250px}#thf .thf-t1{font-size:2.2rem}#thf .thf-t2{font-size:2.5rem}}",
"#thf .thf-popc>svg.thf-popic{width:40px;height:52px}",
"#thf .thf-wa{background:#25a35a;box-shadow:0 3px 12px rgba(56,43,122,.12);color:#ffffff}",
"#thf .thf-tg{background:#3a9fd8;box-shadow:0 3px 12px rgba(56,43,122,.12);color:#ffffff}",
"#thf a.thf-go.thf-wa,#thf a.thf-go.thf-tg{color:#ffffff}",
"#thf .thf-pop.thf-up{align-items:flex-end;padding:0;background:rgba(33,56,44,.28)}",
"#thf .thf-pop.thf-up .thf-popc{max-width:540px;border-radius:26px 26px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));animation:thfnaik .55s ease-out;box-shadow:0 -8px 24px rgba(33,56,44,.18)}",
"@keyframes thfnaik{from{transform:translateY(100%)}to{transform:none}}",
"#thf button.thf-ws{cursor:pointer}",
"#thf .thf-stbtns{display:flex;gap:8px}",
"#thf .thf-info svg{width:30px;height:30px}",
"#thf .thf-infonav{margin-top:4px;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;background:none;box-shadow:none;padding:0}",
"#thf .thf-infonav a,#thf .thf-infonav button{border:2px solid var(--line)!important;border-radius:18px;background:#ffffff;box-shadow:0 3px 12px rgba(56,43,122,.12);min-height:96px}",
"#thf .thf-infonav b{font-size:.9rem}",
"#thf .thf-mode .thf-cnt{display:block;font-style:normal;margin-top:3px;font-weight:800;color:var(--leaf-dark);font-size:.8rem}",
"#thf .thf-mode.thf-lockc .thf-cnt{color:var(--petal-dark)}",
"#thf .thf-soft{background:#e8f5ee;border-color:#b5dfc7;box-shadow:0 3px 12px rgba(56,43,122,.12);color:var(--leaf-dark)}",
"#thf .thf-mode.thf-wide{grid-column:1/-1;flex-direction:row;justify-content:flex-start;text-align:left;gap:12px;min-height:0;padding:14px 16px;background:linear-gradient(135deg,#fff8e6,#ffffff)}",
"#thf .thf-mode.thf-wide .thf-wtx{display:flex;text-align:left;align-items:flex-start;flex-direction:column;gap:2px}",
"#thf .thf-mode.thf-wide .thf-wtx strong{font-size:1.08rem}",
"#thf .thf-mode.thf-wide svg{flex-shrink:0}",
"#thf .thf-sref{margin:6px 0 2px;text-align:center;font-size:.85rem;font-weight:700;color:#6d766a}",
"#thf #thf-materi small{display:block;font-size:.68rem;opacity:.8}",
"#thf .thf-atrw{margin-top:14px;padding-top:10px;border-top:1px dashed #d1ded4;font-size:.78rem;color:#7d8a7a}",
"#thf .thf-atrw h3.thf-atr{font-size:.85rem;color:#7d8a7a;margin:0 0 4px;cursor:default;user-select:none}",
"#thf .thf-atrw .thf-list li{font-size:.78rem;line-height:1.45}",
"#thf .thf-share{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px auto 0}",
"#thf .thf-hpl{display:flex;flex-direction:column;gap:8px;margin:10px 0}",
"#thf .thf-tbl{width:100%;border-collapse:separate;border-spacing:0;margin:8px 0 14px;font-size:.84rem;line-height:1.3}",
"#thf .thf-tbl th,#thf .thf-tbl td{padding:8px 6px;border-bottom:1px solid #e5eee6;text-align:center;vertical-align:middle}",
"#thf .thf-tbl tbody th{text-align:left;font-weight:700;color:#45614d;width:30%}",
"#thf .thf-tbl thead th{font-size:.9rem;font-weight:800;color:#45614d;border-bottom:2px solid #daeae0}",
"#thf .thf-tbl .thf-ti{background:#ebe0f7;color:#493862;font-weight:700}",
"#thf .thf-tbl thead .thf-ti{border-radius:12px 12px 0 0;color:#614b89}",
"#thf .thf-tbl thead .thf-ti small{display:block;font-size:.66rem;font-weight:700;opacity:.8}",
"#thf .thf-tbl tbody tr:last-child .thf-ti{border-radius:0 0 12px 12px;border-bottom:0}",
"#thf .thf-tbl tbody tr:last-child th,#thf .thf-tbl tbody tr:last-child td{border-bottom:0}",
"#thf .thf-tbl em{display:block;font-size:.72rem;font-weight:600;opacity:.8}",
"#thf .thf-tlock svg{opacity:.45}",
"#thf #thf-ll{width:100%;margin-top:10px}",
"#thf .thf-pad{padding-bottom:300px}",
"#thf .thf-nsoal{display:flex;align-items:center;gap:8px;margin:0 0 12px;flex-wrap:wrap}",
"#thf .thf-nsoal>span{font-weight:800;color:#45614d;font-size:.9rem;margin-right:2px}",
"#thf .thf-ns{display:inline-flex;align-items:center;gap:4px;min-width:58px;min-height:44px;justify-content:center;padding:6px 14px;border-radius:14px;border:2px solid #daeae0;background:#ffffff;color:#45614d;font:800 1rem Nunito,sans-serif;box-shadow:0 3px 12px rgba(56,43,122,.12);cursor:pointer}",
"#thf .thf-ns.thf-sel{background:#41a473;border-color:#41a473;color:#ffffff;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-ns.thf-nsl{color:#8a9a8c;background:#f6faf6}",
"#thf .thf-ns .thf-lk{width:14px;height:14px}",
"#thf .thf-mode.thf-lk-teman{border-color:#d0e8d8}",
"#thf .thf-mode.thf-lk-intensif{border-color:#dbcaf0}",
"#thf .thf-tbl{font-size:.76rem}",
"#thf .thf-tbl th,#thf .thf-tbl td{padding:7px 4px}",
"#thf .thf-tbl tbody th{width:28%}",
"#thf .thf-tbl .thf-th{background:#ebf6ee;color:#33724a;font-weight:700}",
"#thf .thf-tbl thead .thf-th{border-radius:12px 12px 0 0;color:#41a473}",
"#thf .thf-tbl thead .thf-th small{display:block;font-size:.62rem;opacity:.8}",
"#thf .thf-tbl tbody tr:last-child .thf-th{border-radius:0 0 12px 12px}",
"#thf .thf-tbl td svg{width:16px;height:16px;vertical-align:middle}",
"#thf .thf-tkode{margin:12px 0 4px;padding-top:10px;border-top:1px dashed #d1ded4}",
"#thf .thf-tkode .thf-inw{width:100%;margin:6px 0 8px;text-align:center}",
"#thf .thf-mode.thf-lockc.thf-lk-teman{background:#f4fbf7}",
"#thf .thf-mode.thf-lockc.thf-lk-teman .thf-cnt{color:#41a473}",
"#thf .thf-mode.thf-lockc.thf-lk-intensif{background:#f0e7fb}",
"#thf .thf-mode.thf-lockc.thf-lk-intensif .thf-cnt{color:#614b89}",
"#thf .thf-mode strong .thf-lk{display:inline-block;width:16px;height:16px;margin:0 0 0 4px;vertical-align:-1px}",
"#thf .thf-tbl td svg{display:block;margin:0 auto}",
"#thf .thf-tbl td .thf-tlock{display:block}",
"#thf a.thf-ibtn,#thf button.thf-ibtn{display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:6px 20px 6px 12px;margin:4px 0 12px;border-radius:999px;background:linear-gradient(135deg,#734cba,#6d49ac);color:#ffffff;font-weight:800;font-size:.95rem;text-decoration:none;box-shadow:0 3px 12px rgba(56,43,122,.12);animation:thfnudge 3.2s ease-in-out infinite}",
"#thf .thf-ibtn svg{width:22px;height:22px;flex:none}",
"#thf .thf-nsoal{margin-top:4px}",
"#thf .thf-fab{position:absolute;right:14px;bottom:168px;z-index:6;width:64px;height:64px;border-radius:50%;border:0;background:linear-gradient(145deg,#734cba,#6d49ac);box-shadow:0 3px 12px rgba(56,43,122,.12),0 8px 18px rgba(86,62,133,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;color:#ffffff;cursor:pointer;animation:thfpulse 3.5s ease-in-out infinite}",
"#thf .thf-fab svg{width:26px;height:26px}",
"#thf .thf-fab span{font:800 .62rem Nunito,sans-serif;line-height:1;margin-top:1px}",
"@keyframes thfpulse{0%,80%,100%{transform:none}88%{transform:scale(1.07)}}",
"#thf .thf-coba{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 14px;border-radius:16px;background:#fff8e6;border:2px solid #f5dc9a;color:#5b4a1f;font-size:.82rem;line-height:1.35}",
"#thf .thf-coba b{display:block;font-size:.9rem}",
"#thf .thf-coba svg{width:22px;height:34px;flex:none}",
"#thf .thf-grp{grid-column:1/-1;margin:8px 2px -2px;font:800 .95rem Nunito,sans-serif;color:#45614d}",
"#thf .thf-grpu{color:#614b89;font-weight:700;font-size:.85rem}",
"#thf .thf-akses{margin:4px 0 6px;font-size:.84rem;line-height:1.45;color:#45614d}",
"#thf .thf-akses p{margin:0 0 6px}",
"#thf .thf-akses svg{width:16px;height:16px;vertical-align:-3px}",
"#thf .thf-akses p:last-child svg{width:14px;height:20px;vertical-align:-4px}",
"#thf .thf-tcoba{display:inline-block;padding:2px 8px;border-radius:999px;background:#fff3d6;color:#8a6a12;font-weight:800;font-size:.72rem}",
"#thf .thf-akses svg{display:inline-block;margin:0 2px 0 0}",
"#thf .thf-cnt:empty{display:none}",
"#thf .thf-smat{width:100%;display:flex;align-items:center;gap:10px;justify-content:flex-start;margin:0 0 12px;min-height:56px;padding:8px 14px;border-radius:16px;background:#fff4e6;border:2px solid #f3d2a8;box-shadow:0 3px 12px rgba(56,43,122,.12);text-align:left;cursor:pointer}",
"#thf .thf-smat svg{width:28px;height:28px;flex:none}",
"#thf .thf-smat span{display:flex;flex-direction:column}",
"#thf .thf-smat small{font-size:.72rem;color:#8a6a3a;font-weight:700}",
"#thf .thf-smat strong{font-size:1rem;color:#4a3315}",
"#thf .thf-tjhl{color:#5f3796;background:#e5d7fa;border-radius:8px;padding:0 4px}",
"#thf .thf-tjbab{display:flex;flex-direction:column;gap:10px;margin:10px 0 14px}",
"#thf .thf-tjb{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:18px;background:#ffffff;border:2px solid #e5eee6;box-shadow:0 3px 12px rgba(56,43,122,.12);cursor:pointer;min-height:64px}",
"#thf .thf-tjb svg{width:26px;height:40px;flex:none}",
"#thf .thf-tjb span{display:flex;flex-direction:column;gap:2px}",
"#thf .thf-tjb b{font-size:1rem;color:#2e4735}",
"#thf .thf-tjb small{font-size:.78rem;color:#6d766a;line-height:1.3}",
"#thf .thf-tjh{margin:4px 0 10px;color:#2e4735}",
"#thf .thf-tjc{margin-bottom:12px;text-align:left}",
"#thf .thf-tjc h3{margin:0 0 4px;color:#614b89;font-size:1.1rem}",
"#thf .thf-tjc p{margin:0 0 6px;line-height:1.45}",
"#thf .thf-tjhf span{font-weight:700;color:#6d766a}",
"#thf .thf-tjhf b{font-size:1.25rem}",
"#thf .thf-tjcara{font-weight:800;color:#41a473}",
"#thf .thf-tjex{background:#f7fbf7;border-radius:14px;padding:8px 12px;margin:6px 0;text-align:right}",
"#thf .thf-tjex .thf-ar{font-size:1.35rem;line-height:2.1}",
"#thf .thf-tjex small{display:block;text-align:left;color:#6d766a;font-weight:700}",
"#thf button.thf-ibtn{border:0;cursor:pointer;font-family:inherit}",
"#thf .thf-jz.thf-lock{background:#f0e7fb}",
"#thf .thf-jz.thf-lock span{color:#614b89}",
"#thf .thf-infonav button{font:inherit;cursor:pointer}",
"#thf button.thf-intb{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;border:0;cursor:pointer;padding:3px 12px 3px 8px;min-height:30px;border-radius:999px;background:linear-gradient(135deg,#734cba,#6d49ac);color:#ffffff;font:800 .8rem Nunito,sans-serif;box-shadow:0 3px 12px rgba(56,43,122,.12);animation:thfnudge 3.2s ease-in-out infinite}",
"#thf .thf-intb svg{width:14px;height:14px}",
"/* ===== v11: Murojaah Harian, Peta Hafalan, Pemula, Menghafal Surat, Bedah Ayat, Ustadzah ===== */",
"#thf .thf-today{border:3px solid var(--leaf)}",
"#thf .thf-today.thf-selesai{border-color:var(--sun);background:linear-gradient(180deg,#fffbe9,#ffffff)}",
"#thf .thf-thead{display:flex;align-items:center;gap:12px}",
"#thf .thf-tt{flex:1;min-width:0}",
"#thf .thf-date{font-size:.82rem;font-weight:800;color:var(--muted)}",
"#thf .thf-ring{width:58px;height:58px;flex:none;position:relative}",
"#thf .thf-ring svg{width:58px;height:58px;transform:rotate(-90deg)}",
"#thf .thf-ring b{position:absolute;top:0;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-size:1.05rem;color:var(--leaf-dark)}",
"#thf .thf-tasks{display:grid;gap:8px}",
"#thf button.thf-task{width:100%;display:flex;align-items:center;gap:10px;text-align:left;min-height:58px;padding:8px 12px;border-radius:16px;border:2px solid var(--line);background:#ffffff;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf button.thf-task:active{transform:translateY(2px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-tic{width:40px;height:40px;border-radius:12px;background:var(--sky2);display:flex;align-items:center;justify-content:center;flex:none}",
"#thf .thf-tic svg{width:28px;height:28px}",
"#thf .thf-ttx{flex:1;min-width:0}",
"#thf .thf-ttx strong{display:block;font-weight:800;line-height:1.2}",
"#thf .thf-ttx small{display:block;font-size:.8rem;font-weight:700;color:var(--muted);line-height:1.3}",
"#thf .thf-ttx .thf-fok{color:#9a4a12;font-weight:800}",
"#thf .thf-tck{width:28px;height:28px;border-radius:50%;border:3px solid var(--line);flex:none;display:flex;align-items:center;justify-content:center}",
"#thf .thf-tck svg{width:18px;height:18px}",
"#thf button.thf-task.thf-tdone{background:var(--leaf-soft);border-color:#b5dfc7;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-task.thf-tdone strong{text-decoration:line-through;text-decoration-thickness:2px;color:var(--muted)}",
"#thf .thf-task.thf-tdone .thf-tck{background:var(--leaf);border-color:var(--leaf)}",
"#thf button.thf-task.thf-tnext{border-color:var(--leaf)}",
"#thf .thf-donemsg{text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px}",
"#thf .thf-donemsg h3{color:var(--leaf-dark)}",
"#thf .thf-cd{font-family:var(--fd);font-size:1.7rem;font-variant-numeric:tabular-nums;letter-spacing:.02em}",
"#thf .thf-streak{display:flex;align-items:center;gap:10px}",
"#thf .thf-stnum{font-family:var(--fd);font-size:2.2rem;line-height:1;color:var(--leaf-dark);min-width:40px;text-align:center}",
"#thf .thf-stlbl{font-weight:800;line-height:1.25;font-size:.95rem}",
"#thf .thf-stlbl small{display:block;font-weight:700;color:var(--muted);font-size:.8rem}",
"#thf .thf-week{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}",
"#thf .thf-wd{display:flex;flex-direction:column;align-items:center;gap:1px;font-size:.7rem;font-weight:800;color:var(--muted);padding:3px 0;border-radius:10px}",
"#thf .thf-wd svg{width:24px;height:24px}",
"#thf .thf-wd.thf-now{background:var(--sky2);box-shadow:inset 0 0 0 2px var(--leaf);color:var(--ink)}",
"#thf .thf-haus-t{background:#fff3e3;border-radius:14px;padding:8px 12px;font-weight:800;font-size:.88rem;color:#a2662a}",
"#thf .thf-scene.thf-haus{filter:saturate(.45) sepia(.18)}",
"#thf .thf-rain{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:4}",
"#thf .thf-rcl{position:absolute;left:50%;top:6px;width:120px;margin-left:-60px;animation:thfrin 2.8s ease forwards}",
"#thf .thf-rcl svg{width:120px;height:auto}",
"@keyframes thfrin{0%{opacity:0;transform:translateY(-24px)}15%,80%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-16px)}}",
"#thf .thf-drop{position:absolute;top:44px;width:7px;height:11px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#5bb3e6;opacity:0;animation:thffall 1s linear infinite}",
"@keyframes thffall{0%{opacity:0;transform:translateY(0)}15%{opacity:1}100%{opacity:0;transform:translateY(130px)}}",
"#thf .thf-target{background:#ece2fc;border:2px solid #cbb6ec;border-radius:16px;padding:10px 12px;display:flex;gap:8px;align-items:flex-start;font-weight:700;font-size:.9rem;text-align:left}",
"#thf .thf-target b{font-weight:800}",
"#thf button.thf-lnk{font-weight:800;color:var(--leaf-dark);font-size:.9rem;min-height:36px;padding:0 4px}",
"#thf .thf-tip{background:#fff7d6;border:2px dashed #f0d277;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;text-align:left}",
"#thf .thf-tip p{font-weight:700;font-size:.9rem}",
"/* peta */",
"#thf .thf-pbar{display:flex;height:12px;border-radius:12px;overflow:hidden;background:#eff1ef}",
"#thf .thf-pbar i{display:block;height:100%}",
"#thf .thf-pmini{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}",
"#thf .thf-pm{border-radius:12px;padding:7px 3px;text-align:center;font-weight:800;font-size:.7rem;line-height:1.2;border:2px solid transparent}",
"#thf .thf-pm b{display:block;font-family:var(--fd);font-size:1.4rem;line-height:1.1}",
"#thf .thf-st-belum{background:#eff1ef;color:#6b7d72;border-color:#dfe3e0}",
"#thf .thf-st-sedang{background:#fff4cf;color:#7a5a00;border-color:#f0d277}",
"#thf .thf-st-perlu{background:#ffe6d6;color:#9a4a12;border-color:#f2a36b}",
"#thf .thf-st-kuat{background:#def0e4;color:#339469;border-color:#7cbf95}",
"#thf .thf-popc.thf-popl{max-width:480px;text-align:left;align-items:stretch;max-height:92%}",
"#thf .thf-popl h2{text-align:center}",
"#thf .thf-legend{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}",
"#thf .thf-legend span{font-size:.7rem;font-weight:800;border-radius:999px;padding:2px 9px;border:2px solid}",
"#thf .thf-jtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
"#thf button.thf-jtab{min-height:42px;border-radius:12px;border:2px solid var(--line);background:#ffffff;font-weight:800;font-size:.85rem;display:flex;align-items:center;justify-content:center;gap:4px}",
"#thf button.thf-jtab.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"#thf .thf-hchips{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
"#thf button.thf-hchip{min-height:46px;border-radius:12px;border:2px solid;font-weight:800;font-size:.78rem;line-height:1.15;padding:4px 5px;text-align:center}",
"#thf button.thf-hchip small{display:block;font-size:.62rem;opacity:.8}",
"#thf button.thf-hchip.thf-sel{box-shadow:0 0 0 3px var(--ink)}",
"#thf button.thf-hchip:disabled{cursor:default}",
"#thf .thf-hinfo{background:var(--sky2);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}",
"#thf .thf-hinfo .thf-stp{border-radius:999px;padding:1px 9px;border:2px solid;font-size:.8rem}",
"#thf .thf-marks{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
"#thf .thf-marks button{min-height:44px;border-radius:10px;border:2px solid var(--line);background:#ffffff;font-weight:800;font-size:.76rem;line-height:1.15}",
"#thf .thf-marks button.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"/* pilih materi */",
"#thf .thf-prows{display:flex;flex-direction:column;gap:6px}",
"#thf .thf-prow{display:flex;align-items:center;gap:8px;background:#ffffff;border:2px solid var(--line);border-radius:14px;padding:6px 8px}",
"#thf .thf-prow.thf-on{border-color:var(--leaf);background:#f4faf6}",
"#thf button.thf-pck{width:34px;height:34px;flex:none;border-radius:10px;border:2px solid var(--line);background:#ffffff;display:flex;align-items:center;justify-content:center}",
"#thf .thf-prow.thf-on button.thf-pck{background:var(--leaf);border-color:var(--leaf)}",
"#thf .thf-pck svg{width:20px;height:20px}",
"#thf .thf-pnm{flex:1;min-width:0;line-height:1.2}",
"#thf .thf-pnm b{display:block;font-size:.92rem}",
"#thf .thf-pnm small{font-size:.74rem;font-weight:700;color:var(--muted)}",
"#thf .thf-pst{display:flex;align-items:center;gap:4px;visibility:hidden}",
"#thf .thf-prow.thf-on .thf-pst{visibility:visible}",
"#thf .thf-pst button{width:34px;height:34px;border-radius:10px;border:2px solid var(--line);background:#ffffff;font-weight:800;font-size:1.1rem}",
"#thf .thf-pst em{font-style:normal;font-weight:800;font-size:.74rem;min-width:62px;text-align:center;line-height:1.15}",
"#thf .thf-pfoot{position:sticky;bottom:-20px;background:#ffffff;padding:8px 0 4px;display:flex;flex-direction:column;gap:6px}",
"#thf .thf-quick{display:flex;flex-wrap:wrap;gap:6px}",
"#thf .thf-quick button{min-height:38px;border-radius:999px;border:2px solid var(--line);background:#ffffff;padding:4px 12px;font-weight:800;font-size:.8rem}",
"#thf button.thf-pilihku{width:100%;min-height:58px;border-radius:16px;border:2px dashed var(--leaf);background:#f4faf6;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 12px;line-height:1.2}",
"#thf button.thf-pilihku small{font-weight:700;color:var(--muted);font-size:.78rem}",
"#thf button.thf-pilihku.thf-sel{background:var(--leaf-soft);border-style:solid}",
"/* surat intensif */",
"#thf .thf-steps{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}",
"#thf .thf-steps span{font-size:.72rem;font-weight:800;border-radius:999px;padding:3px 9px;background:#eff1ef;color:#6b7d72}",
"#thf .thf-steps span.thf-on{background:var(--leaf);color:#ffffff}",
"#thf .thf-steps span.thf-ok{background:var(--leaf-soft);color:var(--leaf-dark)}",
"#thf .thf-big-ar{font-size:2rem;line-height:2.3;text-align:center;direction:rtl}",
"#thf .thf-hw{display:inline-block;min-width:2.4em;height:.9em;border-radius:8px;background:#daeae0;vertical-align:middle;margin:0 2px}",
"#thf .thf-big-ar .thf-okw{color:#339469}",
"#thf .thf-big-ar .thf-badw{color:#c2255c;background:#ffe1ec;border-radius:8px}",
"#thf button.thf-ctr{width:130px;height:130px;border-radius:50%;align-self:center;background:var(--leaf);color:#ffffff;font-family:var(--fd);font-weight:800;font-size:1.25rem;line-height:1.15;box-shadow:0 3px 12px rgba(56,43,122,.12);display:flex;flex-direction:column;align-items:center;justify-content:center}",
"#thf button.thf-ctr b{font-size:2rem}",
"#thf button.thf-ctr:active{transform:translateY(3px);box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-sib2{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
"#thf .thf-sitip{font-weight:800;color:var(--muted);text-align:center}",
"#thf .thf-sitip b{color:var(--ink)}",
"#thf .thf-dot{width:12px;height:12px;border-radius:50%;flex:none;display:inline-block}",
"#thf .thf-ayl{display:flex;flex-direction:column;gap:6px}",
"#thf .thf-ayl .thf-ar{font-size:1.4rem;line-height:2}",
"#thf audio{width:100%}",
"/* ===== v15a: tombol melayang Murojaah Hari Ini & Peta Hafalan, absen di taman, hitung mundur, kaki setoran melayang ===== */",
"#thf .thf-fab{bottom:304px}",
"#thf .thf-fab2{position:absolute;right:17px;z-index:6;width:58px;height:58px;border-radius:50%;border:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#ffffff;cursor:pointer;padding:0}",
"#thf .thf-fab2 svg{width:24px;height:24px}",
"#thf .thf-fab2 span{font:800 .56rem Nunito,sans-serif;line-height:1.05;text-align:center}",
"#thf .thf-fabh{bottom:236px;background:linear-gradient(145deg,#6dbf8d,#55b285);box-shadow:0 3px 12px rgba(56,43,122,.12),0 8px 18px rgba(41,116,74,.32)}",
"#thf .thf-fabp{bottom:168px;background:linear-gradient(145deg,#ffb867,#e88a2a);box-shadow:0 3px 12px rgba(56,43,122,.12),0 8px 18px rgba(184,101,26,.32)}",
"#thf .thf-fabh.thf-wig{animation:thfpulse 3.5s ease-in-out infinite}",
"#thf .thf-fbadge{position:absolute;top:-6px;left:-8px;min-width:30px;height:22px;border-radius:999px;background:#ffffff;color:#339469;border:2px solid #55b285;font:800 .72rem Nunito,sans-serif;display:flex;align-items:center;justify-content:center;padding:0 5px}",
"#thf .thf-fabh.thf-full .thf-fbadge{border-color:#e0a91f;color:#8a6410;background:#fff6d6}",
"#thf .thf-pad{padding-bottom:380px}",
"#thf .thf-absen{margin-top:10px;padding-top:10px;border-top:2px dashed var(--line);display:flex;flex-direction:column;gap:6px}",
"#thf .thf-absen h3{margin:0;font-family:var(--fd);font-size:1rem;color:var(--leaf-dark)}",
"#thf .thf-hsheet{width:100%;display:flex;flex-direction:column;gap:10px;text-align:left}",
"#thf .thf-hsheet.thf-selesai{background:linear-gradient(180deg,#fffbe9,#ffffff);border-radius:16px}",
"#thf .thf-cdpop{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(33,56,44,.35);animation:thffade .2s}",
"#thf .thf-cdbox{width:170px;height:170px;border-radius:50%;background:linear-gradient(145deg,#6dbf8d,#55b285);box-shadow:0 3px 12px rgba(56,43,122,.12),0 14px 30px rgba(41,116,74,.4);color:#ffffff;display:flex;flex-direction:column;align-items:center;justify-content:center}",
"#thf .thf-cdbox b{font-family:var(--fd);font-size:5rem;line-height:1;animation:thfcd .9s ease-out}",
"#thf .thf-cdbox small{font-weight:800;font-size:.85rem;margin-top:4px}",
"@keyframes thfcd{0%{transform:scale(1.6);opacity:0}30%{transform:scale(1);opacity:1}}",
"#thf .thf-sfoot{position:absolute;left:14px;right:14px;bottom:calc(34px + env(safe-area-inset-bottom));z-index:4;background:rgba(255,255,255,.94);border-radius:22px;padding:8px;box-shadow:0 6px 20px rgba(33,56,44,.18)}",
"#thf .thf-smsgf{margin-bottom:96px}",
"#thf .thf-sweek{position:absolute;top:6px;left:8px;right:62px;z-index:2;display:flex;justify-content:space-between;gap:2px;background:rgba(255,255,255,.72);border-radius:14px;padding:3px 6px}",
"#thf .thf-swd{display:flex;flex-direction:column;align-items:center;font:800 .58rem Nunito,sans-serif;color:#557262;line-height:1;gap:1px;padding:1px 2px;border-radius:8px}",
"#thf .thf-swd svg{width:16px;height:16px}",
"#thf .thf-swd.thf-now{background:#ffffff;box-shadow:inset 0 0 0 1.5px var(--leaf);color:var(--ink)}",
"#thf .thf-empty{top:60%}",
"#thf .thf-tz0 .thf-empty{top:64%;font-size:.7rem;padding:3px 8px;width:80%}",
"#thf .thf-ujfokus{display:flex;align-items:center;gap:10px;background:linear-gradient(145deg,#7652c4,#5f479d);color:#ffffff;border-radius:18px;padding:10px 16px;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-ujfokus b{font-family:var(--fd);font-size:2.4rem;line-height:1}",
"#thf .thf-ujfokus span{font-weight:800;font-size:1rem;line-height:1.2;text-align:left}",
"#thf .thf-ujinfo{width:100%;text-align:left;background:#e9e2f8;border:2px solid #d3c9f1;border-radius:16px;padding:10px 12px}",
"#thf .thf-ujinfo h3{margin:0 0 4px;font-family:var(--fd);font-size:1rem;color:#563e85}",
"#thf .thf-ujinfo ul{margin:0;padding-left:18px;font-size:.88rem;font-weight:700;line-height:1.45}",
"#thf .thf-buku{display:flex;flex-direction:column;gap:8px;width:100%}",
"#thf .thf-bk{display:flex;align-items:center;gap:10px;background:#ffffff;border:2px solid var(--line);border-radius:16px;padding:8px 10px;text-decoration:none;color:var(--ink);text-align:left;box-shadow:0 3px 12px rgba(56,43,122,.12)}",
"#thf .thf-bki{flex:none;width:46px;height:46px;border-radius:13px;display:flex;align-items:center;justify-content:center}",
"#thf .thf-bki svg{width:34px;height:34px}",
"#thf .thf-bkt{flex:1;min-width:0;display:flex;flex-direction:column}",
"#thf .thf-bkt b{font-size:.92rem;line-height:1.2}",
"#thf .thf-bkt small{font-size:.76rem;color:var(--muted);font-weight:700}",
"#thf .thf-bkgo{flex:none;font-size:.72rem;font-weight:800;color:#ffffff;background:#ee4d2d;padding:5px 8px;border-radius:9px}",
"#thf .thf-bkws{width:100%;background:#eff5f0;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left}",
"#thf .thf-bkws span{font-size:.85rem;font-weight:700;color:var(--muted)}",
"#thf .thf-popc>svg.thf-hp{width:210px;max-width:72%;height:auto;margin:2px auto;flex:none}",
"#thf .thf-ortu{background:#694ab1;box-shadow:0 3px 12px rgba(56,43,122,.12);color:#ffffff}",
"#thf .thf-chr{background:linear-gradient(180deg,#5fae7a,#55b285);text-decoration:none;color:#ffffff;width:100%}",
"#thf .thf-csteps{margin:0;padding-left:20px;font-weight:700;width:100%}",
"#thf .thf-spk{width:100%;margin:2px 0 4px;font-size:1rem}",
"/* bedah ayat */",
"#thf .thf-bedar{font-size:1.85rem;line-height:2.4;text-align:center;direction:rtl;background:linear-gradient(180deg,#ede5f9,#eee6fb);border:2px solid #ded5eb;border-radius:18px;padding:10px 8px}",
"#thf button.thf-bw{font:inherit;font-family:var(--far);font-weight:700;color:var(--ink);padding:0 4px;border-radius:10px;border:2px solid transparent;background:transparent;line-height:inherit}",
"#thf button.thf-bw.thf-bwt{border-bottom:3px solid #6c56b2;border-radius:10px 10px 4px 4px}",
"#thf button.thf-bw.thf-sel{background:#fff1c9;border-color:#f0d277}",
"#thf button.thf-bw.thf-hl{background:#e5d7fa}",
"#thf .thf-wp{background:var(--sky2);border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left}",
"#thf .thf-wp h4{font-family:var(--fd);font-size:1rem;margin:0}",
"#thf .thf-wp .thf-ar{font-size:1.6rem;text-align:center}",
"#thf .thf-tag{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.78rem;font-weight:800;margin:2px 2px 0 0}",
"#thf .thf-tag.thf-tj{background:#e5d7fa;color:#4e2a80}",
"#thf .thf-tag.thf-nh{background:#e8dbfb;color:#4f3674}",
"#thf .thf-tjchips{display:flex;flex-wrap:wrap;gap:6px}",
"#thf .thf-tjchips button{min-height:36px;border-radius:999px;border:2px solid #c7b1e9;background:#f1eafc;padding:3px 12px;font-weight:800;font-size:.8rem;color:#4e2a80}",
"#thf .thf-tjchips button.thf-sel{background:#e5d7fa;border-color:#6c56b2}",
"#thf .thf-wbw{width:100%;border-collapse:collapse;font-size:.85rem}",
"#thf .thf-wbw td{border-top:1px solid var(--line);padding:6px 4px;vertical-align:middle}",
"#thf .thf-wbw td.thf-ar{font-size:1.35rem;text-align:right;width:36%;line-height:1.7}",
"#thf .thf-wbw td i{color:var(--muted);font-style:normal;font-size:.78rem;display:block}",
"#thf .thf-aygrid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}",
"#thf .thf-aygrid button{min-height:46px;border-radius:12px;border:2px solid var(--line);background:#ffffff;font-weight:800}",
"/* laporan ustadzah */",
"#thf .thf-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
"#thf .thf-stats div{background:var(--sky2);border-radius:14px;padding:8px;text-align:center;font-weight:800;font-size:.74rem;color:var(--muted)}",
"#thf .thf-stats b{display:block;font-family:var(--fd);font-size:1.5rem;color:var(--leaf-dark)}",
"#thf .thf-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
"#thf .thf-pick button{min-height:40px;border-radius:999px;border:2px solid var(--line);padding:4px 14px;font-weight:800;font-size:.85rem;background:#ffffff}",
"#thf .thf-pick button.thf-sel{border-color:var(--leaf);background:var(--leaf-soft)}",
"#thf textarea.thf-in{min-height:76px;text-align:left;font-weight:700;font-size:1rem;resize:vertical;-webkit-user-select:text;user-select:text}",
"#thf .thf-urlbox{font-size:.8rem;text-align:left}",
"#thf .thf-tesfoot{display:flex;flex-direction:column;gap:8px;width:100%;grid-column:1/-1}",
"#thf .thf-tesfoot .thf-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
"#thf .thf-tesres{display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:18px;padding:12px;text-align:center}",
"#thf .thf-tesres svg{width:44px;height:44px}",
"#thf .thf-tesres b{font-family:var(--fd);font-size:1.6rem;line-height:1.1}",
"#thf .thf-tesres span{font-weight:800;font-size:.88rem;color:var(--muted)}",
"#thf .thf-tes-mumtaz{background:#def0e4;color:#339469}",
"#thf .thf-tes-kurang{background:#ffe6d6;color:#9a4a12}",
"#thf .thf-teslbl{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;border-radius:999px;padding:3px 12px 3px 6px;font-weight:800;font-size:.85rem}",
"#thf .thf-teslbl svg{width:20px;height:20px}",
"#thf .thf-tesd{display:inline-block;vertical-align:-3px;margin-right:2px}",
"#thf .thf-tesd svg{width:14px;height:14px;display:inline-block}",
"#thf .thf-hchip .thf-tesd{display:block;margin:0 auto 1px}",
"#thf button.thf-tkrg{border-color:#f2a36b;color:#9a4a12}",
"#thf .thf-prapor .thf-plist{font-size:.9rem;line-height:1.45}",
"#thf .thf-prapor .thf-plist b{display:inline-block;border-radius:999px;padding:1px 9px;border:2px solid;font-size:.8rem;margin-right:2px}",
"#thf .thf-prapor .thf-plist i{color:var(--muted)}",
"#thf .thf-ay{position:relative}",
"#thf .thf-dj{position:absolute;top:-4px;height:110px;right:0;width:50px;pointer-events:none;overflow:hidden;z-index:2}",
"#thf .thf-dj i{position:absolute;top:-18px;width:17px;height:17px;opacity:0;animation-name:thfdj;animation-timing-function:ease-in-out;animation-fill-mode:forwards}",
"#thf .thf-dj svg{width:17px;height:17px;display:block}",
"@keyframes thfdj{0%{opacity:0;transform:translate(0,0) rotate(0deg)}15%{opacity:1}35%{transform:translate(7px,34px) rotate(40deg)}65%{transform:translate(-6px,66px) rotate(-20deg)}85%{opacity:1}100%{opacity:0;transform:translate(3px,100px) rotate(30deg)}}",
"",
"#thf{--ink:#1f2433;--muted:#6a7080;--line:#ebe9f4;--sky1:#f3effc;--sky2:#fbfbfe;--petal:#6a56b8;--petal-dark:#463693;--leaf:#4aa57f;--leaf-dark:#2f8a65;--leaf-soft:#e9f7f0}",
"#thf{background:radial-gradient(circle at 10% 6%,rgba(122,99,204,.16),transparent 42%),radial-gradient(circle at 94% 26%,rgba(74,165,127,.14),transparent 44%),radial-gradient(circle at 20% 98%,rgba(122,99,204,.10),transparent 50%),linear-gradient(180deg,#dcd6ee 0%,#dde0ef 45%,#d3e5da 100%)}",
"#thf .thf-hills{opacity:.35}",
"#thf .thf-card,#thf .thf-stcard,#thf .thf-grow,#thf .thf-mode,#thf .thf-fbtn,#thf .thf-day,#thf .thf-lv,#thf .thf-srow,#thf .thf-bk,#thf .thf-jz,#thf .thf-tjb,#thf .thf-sfoot,#thf details,#thf .thf-go2,#thf .thf-ib,#thf .thf-chip,#thf .thf-logo,#thf .thf-gear,#thf .thf-inbox{background:rgba(251,250,255,.90);border:1px solid rgba(111,91,173,.14);box-shadow:0 4px 16px rgba(70,55,140,.10)}",
"#thf .thf-dock{background:rgba(249,248,254,.92);border-top:1px solid rgba(111,91,173,.12);box-shadow:0 -8px 28px rgba(60,45,120,.12)}",
"#thf .thf-popc{background:rgba(251,250,255,.96);border:1px solid rgba(111,91,173,.10);box-shadow:0 18px 50px rgba(60,45,130,.22)}",
"#thf .thf-stnav{background:rgba(251,250,255,.90);border:1px solid rgba(111,91,173,.14)}",
"#thf .thf-opt,#thf .thf-ayah{background:rgba(253,252,255,.96)}",
"#thf .thf-pop{background:rgba(30,24,60,.35);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}",
"@supports ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){#thf .thf-card,#thf .thf-stcard,#thf .thf-grow,#thf .thf-mode,#thf .thf-fbtn,#thf .thf-day,#thf .thf-lv,#thf .thf-srow,#thf .thf-bk,#thf .thf-jz,#thf .thf-tjb,#thf .thf-sfoot,#thf details,#thf .thf-go2,#thf .thf-ib,#thf .thf-chip,#thf .thf-logo,#thf .thf-gear,#thf .thf-inbox,#thf .thf-dock,#thf .thf-popc,#thf .thf-stnav{-webkit-backdrop-filter:blur(10px) saturate(150%);backdrop-filter:blur(10px) saturate(150%)}}",
"@supports not ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){#thf .thf-card,#thf .thf-stcard,#thf .thf-grow,#thf .thf-mode,#thf .thf-fbtn,#thf .thf-day,#thf .thf-lv,#thf .thf-srow,#thf .thf-bk,#thf .thf-jz,#thf .thf-tjb,#thf .thf-sfoot,#thf details,#thf .thf-go2,#thf .thf-ib,#thf .thf-chip,#thf .thf-logo,#thf .thf-gear,#thf .thf-inbox,#thf .thf-dock,#thf .thf-popc,#thf .thf-stnav{background:rgba(255,255,255,.94)}}",
"#thf .thf-title h1{background:none;box-shadow:none;padding:0;gap:2px;line-height:1}",
"#thf .thf-t1{font-size:.95rem;letter-spacing:.42em;text-transform:uppercase;color:var(--leaf-dark);font-weight:800;margin-right:-.42em;text-shadow:none}",
"#thf .thf-t2{font-size:2.1rem;color:var(--petal-dark);letter-spacing:.01em;text-shadow:none}",
"#thf .thf-rib{margin-top:6px;font-size:.78rem;max-width:250px;color:var(--muted);font-weight:600}",
"#thf .thf-meja{max-width:210px;margin-top:2px}",
"#thf .thf-stm{gap:14px;padding-bottom:12px}",
"#thf .thf-stm .thf-title{margin-top:auto}",
"#thf .thf-stm .thf-site{margin-bottom:auto}",
"#thf .thf-stcard{margin-top:0;padding:10px 14px 12px;gap:8px;border-radius:20px;max-width:330px;align-self:center;width:100%}",
"#thf .thf-stcard h3{font-size:.95rem}",
"#thf .thf-stcard h3 svg{width:20px;height:20px}",
"#thf .thf-kid2{min-height:40px;font-size:.98rem;padding:2px 14px 2px 10px}",
"#thf .thf-kid2 svg{width:20px;height:20px}",
"#thf .thf-or{font-size:.78rem}",
"#thf .thf-inbox{min-height:44px;padding:2px 14px}",
"#thf .thf-logo{padding:4px 12px 4px 8px;font-size:1rem}",
"#thf .thf-logo svg{width:28px;height:21px}",
"#thf .thf-gear{width:38px;height:38px}",
"#thf .thf-gear svg{width:22px;height:22px}",
"#thf .thf-cta{min-height:52px;padding:4px 12px 4px 26px;font-size:1.1rem;max-width:230px;gap:10px;border:0;background:linear-gradient(135deg,#7d66d0,#5a46ae);box-shadow:0 10px 24px rgba(90,70,174,.28)}",
"#thf .thf-cta i{width:32px;height:32px}",
"#thf .thf-cta i svg{width:18px;height:18px}",
"#thf .thf-site{font-size:.8rem;gap:8px}",
"#thf .thf-site span{width:44px;height:1px}",
"@keyframes thfbreath{0%,100%{transform:scale(1);box-shadow:0 8px 20px rgba(90,70,174,.20)}50%{transform:scale(1.045);box-shadow:0 12px 28px rgba(90,70,174,.34)}}",
"#thf .thf-cta{animation:thfbreath 2.6s ease-in-out infinite}",
"@media (prefers-reduced-motion:reduce){#thf .thf-cta{animation:none}}",
"#thf .thf-d1{background:#f7f1ea;border-color:#ecd9c6}",
"#thf .thf-d2,#thf .thf-d3,#thf .thf-pin{background:#f1eef9;border-color:#ddd5f0}",
"#thf .thf-ws{background:#f1edf9;border-color:#ddd3f3}",
"#thf .thf-mode.thf-wide{background:linear-gradient(135deg,#fffcf3,#ffffff)}",
"#thf .thf-mode.thf-lockc{background:rgba(245,243,250,.94)}",
"#thf .thf-popl .thf-tbl{font-size:.74rem;margin:6px 0 10px}",
"#thf .thf-popl .thf-tbl th,#thf .thf-popl .thf-tbl td{padding:5px 4px}",
"#thf .thf-popl .thf-tbl tbody th{width:34%}",
"#thf .thf-grprow{grid-column:1/-1;display:flex;align-items:center;justify-content:flex-start;gap:10px}",
"#thf .thf-grprow .thf-grp{margin:0}",
"#thf .thf-pmat{flex:none;border:1px solid rgba(111,91,173,.28);background:rgba(251,250,255,.85);color:var(--petal-dark);border-radius:999px;padding:5px 13px;font-family:inherit;font-weight:800;font-size:.8rem;cursor:pointer}",
"#thf .thf-tes{grid-column:1/-1;display:flex;align-items:stretch;gap:10px}",
"#thf .thf-tes0{flex:0 0 104px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px 8px;border-radius:20px;background:linear-gradient(160deg,#6a56b8,#4a3a98);color:#ffffff;text-align:center;box-shadow:0 6px 18px rgba(74,58,152,.25)}",
"#thf .thf-tes0 strong{font-family:var(--fd);font-size:1.02rem;line-height:1.1;color:#ffffff}",
"#thf .thf-tes0 svg{width:30px;height:40px}",
"#thf .thf-tesc{flex:1;min-width:0;display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;padding:2px 2px 8px;scrollbar-width:none}",
"#thf .thf-tesc::-webkit-scrollbar{display:none}",
"#thf .thf-tcard{position:relative;flex:0 0 120px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:12px;padding:12px;min-height:92px;border-radius:20px;text-align:left;cursor:pointer;color:var(--ink);background:rgba(251,250,255,.90);border:1px solid rgba(111,91,173,.14);box-shadow:0 4px 16px rgba(70,55,140,.10);font-family:inherit}",
"#thf .thf-tcard .thf-tar{width:30px;height:30px;flex:none}",
"#thf .thf-tcard strong{font-family:var(--fd);font-size:.98rem;line-height:1.15}",
"#thf .thf-tdone{background:rgba(240,246,242,.94)}",
"#thf .thf-tmore{border-style:dashed}",
"#thf .thf-stm{gap:30px}",
"#thf .thf-meja{margin:4px 0 6px}",
"#thf .thf-stcard{padding:14px 16px 16px}",
"#thf .thf-tes{position:relative}",
"#thf .thf-gbub{position:absolute;right:8px;top:50%;margin-top:-18px;display:flex;align-items:center;gap:4px;background:#4a3a98;color:#ffffff;font-weight:800;font-size:.85rem;padding:7px 12px;border-radius:999px;box-shadow:0 6px 16px rgba(74,58,152,.35);pointer-events:none;animation:thfgeser 1s ease-in-out infinite;z-index:2}",
"#thf .thf-gbub.thf-gout{opacity:0;transition:opacity .35s}",
"@keyframes thfgeser{0%,100%{transform:translateX(0)}50%{transform:translateX(-8px)}}",
"@media (prefers-reduced-motion:reduce){#thf .thf-gbub{animation:none}}",
"#thf .thf-ttop{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:1.05rem;color:var(--ink);font-variant-numeric:tabular-nums;margin:2px 2px 6px}",
"#thf .thf-tpb{height:6px;background:rgba(111,91,173,.16);border-radius:6px;overflow:hidden;margin:0 0 12px}",
"#thf .thf-tpf{height:100%;background:var(--leaf);border-radius:6px;transition:width .3s}",
"#thf .thf-opt.thf-no{border-color:#d9534f;background:#fbdadb;box-shadow:0 3px 12px rgba(56,43,122,.12);color:var(--ink)}",
"#thf [hidden]{display:none!important}",
"#thf .thf-ujkh{display:flex;align-items:center;justify-content:center;gap:6px;font-weight:800;color:var(--petal-dark);margin:6px 0}",
"#thf .thf-pl{border:0;cursor:pointer;font-family:inherit}",
"#thf .thf-okw{background:#e4f4ea;color:#1f5a3b}",
"#thf .thf-fb.thf-fbsalah{background:#fdf1f1;border-color:#efc2c2}",
"#thf .thf-tgt{width:34px;height:34px;flex:none}",
"#thf .thf-tes0 svg.thf-tgt{width:44px;height:44px}",
"#thf .thf-grprow{flex-wrap:wrap;gap:6px}",
"#thf .thf-grprow .thf-grp{font-size:.82rem;white-space:nowrap}",
"#thf .thf-grprow .thf-pmat{padding:4px 9px;font-size:.76rem;white-space:nowrap}",
"#thf .thf-grprow .thf-nsoal{display:flex;align-items:center;gap:4px;margin:0 0 0 auto;font-size:.74rem;font-weight:800;color:var(--muted)}",
"#thf .thf-grprow .thf-ns{padding:3px 9px;font-size:.8rem;min-width:0;min-height:0;line-height:1.3}",
"#thf .thf-big .thf-bigs{font-size:.5em;font-weight:800;color:var(--muted)}",
].join("\n");hd.appendChild(st);
if(!document.getElementById("thf")){var d=document.createElement("div");d.id="thf";d.textContent="Memuat Taman Murojaah...";var cs=document.currentScript;if(cs&&cs.parentNode)cs.parentNode.insertBefore(d,cs);else document.body.appendChild(d)}})();
(function(){
/* =================== DATA GAME ===================
   SURAH   : teks ayat Al-Mudatsir s/d An-Nas (Tanzil). JANGAN diubah manual.
   EXTRA   : nama, arti, dan jumlah ayat surat 58-73. Teksnya diunduh dari alquran.cloud
             saat pertama dibuka (butuh internet sekali), lalu disimpan di HP.
   GROUPS  : kelompok ayat mirip Juz 30: [nomor surat, nomor ayat, jumlah kata awal yang sama].
   KOSA    : kosakata [kata persis dari mushaf, arti, surat, ayat].
   SOAL    : soal per latihan. Gratis dibatasi per hari, Intensif tanpa batas.
   HARIAN  : soal Tes Hafalan (sekali sehari).  KUIS_INTENSIF: soal Kuis Intensif (sekali sehari).
   SETORAN_GRATIS : surat yang bisa disetor tanpa Paket Intensif.
   KODE_AKSES     : kode yang membuka Paket Intensif (huruf besar/kecil dan spasi diabaikan).
   URL_INTENSIF : WhatsApp Paket Intensif.  URL_SALURAN_WA / URL_TELEGRAM : tombol Gabung Teman Hurufa.
   MURATTAL       : false = murattal dinonaktifkan.
   HALAMAN_PENUH  : true = sembunyikan template Blogger, hanya game yang tampil.
=================================================== */
var SURAH=[
{"n":114,"id":"An-Nas","ar":"\u0627\u0644\u0646\u0627\u0633","arti":"Manusia","g":6231,"a":[
"\u0642\u064f\u0644\u0652 \u0623\u064e\u0639\u064f\u0648\u0630\u064f \u0628\u0650\u0631\u064e\u0628\u0650\u0651 \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650",
"\u0645\u064e\u0644\u0650\u0643\u0650 \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650",
"\u0625\u0650\u0644\u064e\u0670\u0647\u0650 \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650",
"\u0645\u0650\u0646\u0652 \u0634\u064e\u0631\u0650\u0651 \u0627\u0644\u0652\u0648\u064e\u0633\u0652\u0648\u064e\u0627\u0633\u0650 \u0627\u0644\u0652\u062e\u064e\u0646\u064e\u0651\u0627\u0633\u0650",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u064a\u064f\u0648\u064e\u0633\u0652\u0648\u0650\u0633\u064f \u0641\u0650\u064a \u0635\u064f\u062f\u064f\u0648\u0631\u0650 \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650",
"\u0645\u0650\u0646\u064e \u0627\u0644\u0652\u062c\u0650\u0646\u064e\u0651\u0629\u0650 \u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650"]},
{"n":113,"id":"Al-Falaq","ar":"\u0627\u0644\u0641\u0644\u0642","arti":"Waktu Subuh","g":6226,"a":[
"\u0642\u064f\u0644\u0652 \u0623\u064e\u0639\u064f\u0648\u0630\u064f \u0628\u0650\u0631\u064e\u0628\u0650\u0651 \u0627\u0644\u0652\u0641\u064e\u0644\u064e\u0642\u0650",
"\u0645\u0650\u0646\u0652 \u0634\u064e\u0631\u0650\u0651 \u0645\u064e\u0627 \u062e\u064e\u0644\u064e\u0642\u064e",
"\u0648\u064e\u0645\u0650\u0646\u0652 \u0634\u064e\u0631\u0650\u0651 \u063a\u064e\u0627\u0633\u0650\u0642\u064d \u0625\u0650\u0630\u064e\u0627 \u0648\u064e\u0642\u064e\u0628\u064e",
"\u0648\u064e\u0645\u0650\u0646\u0652 \u0634\u064e\u0631\u0650\u0651 \u0627\u0644\u0646\u064e\u0651\u0641\u064e\u0651\u0627\u062b\u064e\u0627\u062a\u0650 \u0641\u0650\u064a \u0627\u0644\u0652\u0639\u064f\u0642\u064e\u062f\u0650",
"\u0648\u064e\u0645\u0650\u0646\u0652 \u0634\u064e\u0631\u0650\u0651 \u062d\u064e\u0627\u0633\u0650\u062f\u064d \u0625\u0650\u0630\u064e\u0627 \u062d\u064e\u0633\u064e\u062f\u064e"]},
{"n":112,"id":"Al-Ikhlas","ar":"\u0627\u0644\u0625\u062e\u0644\u0627\u0635","arti":"Memurnikan Keesaan Allah","g":6222,"a":[
"\u0642\u064f\u0644\u0652 \u0647\u064f\u0648\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0623\u064e\u062d\u064e\u062f\u064c",
"\u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0627\u0644\u0635\u064e\u0651\u0645\u064e\u062f\u064f",
"\u0644\u064e\u0645\u0652 \u064a\u064e\u0644\u0650\u062f\u0652 \u0648\u064e\u0644\u064e\u0645\u0652 \u064a\u064f\u0648\u0644\u064e\u062f\u0652",
"\u0648\u064e\u0644\u064e\u0645\u0652 \u064a\u064e\u0643\u064f\u0646\u0652 \u0644\u064e\u0647\u064f \u0643\u064f\u0641\u064f\u0648\u064b\u0627 \u0623\u064e\u062d\u064e\u062f\u064c"]},
{"n":111,"id":"Al-Lahab","ar":"\u0627\u0644\u0645\u0633\u062f","arti":"Api yang Bergejolak","g":6217,"a":[
"\u062a\u064e\u0628\u064e\u0651\u062a\u0652 \u064a\u064e\u062f\u064e\u0627 \u0623\u064e\u0628\u0650\u064a \u0644\u064e\u0647\u064e\u0628\u064d \u0648\u064e\u062a\u064e\u0628\u064e\u0651",
"\u0645\u064e\u0627 \u0623\u064e\u063a\u0652\u0646\u064e\u0649\u0670 \u0639\u064e\u0646\u0652\u0647\u064f \u0645\u064e\u0627\u0644\u064f\u0647\u064f \u0648\u064e\u0645\u064e\u0627 \u0643\u064e\u0633\u064e\u0628\u064e",
"\u0633\u064e\u064a\u064e\u0635\u0652\u0644\u064e\u0649\u0670 \u0646\u064e\u0627\u0631\u064b\u0627 \u0630\u064e\u0627\u062a\u064e \u0644\u064e\u0647\u064e\u0628\u064d",
"\u0648\u064e\u0627\u0645\u0652\u0631\u064e\u0623\u064e\u062a\u064f\u0647\u064f \u062d\u064e\u0645\u064e\u0651\u0627\u0644\u064e\u0629\u064e \u0627\u0644\u0652\u062d\u064e\u0637\u064e\u0628\u0650",
"\u0641\u0650\u064a \u062c\u0650\u064a\u062f\u0650\u0647\u064e\u0627 \u062d\u064e\u0628\u0652\u0644\u064c \u0645\u0650\u0646\u0652 \u0645\u064e\u0633\u064e\u062f\u064d"]},
{"n":110,"id":"An-Nashr","ar":"\u0627\u0644\u0646\u0635\u0631","arti":"Pertolongan","g":6214,"a":[
"\u0625\u0650\u0630\u064e\u0627 \u062c\u064e\u0627\u0621\u064e \u0646\u064e\u0635\u0652\u0631\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0648\u064e\u0627\u0644\u0652\u0641\u064e\u062a\u0652\u062d\u064f",
"\u0648\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u064e \u064a\u064e\u062f\u0652\u062e\u064f\u0644\u064f\u0648\u0646\u064e \u0641\u0650\u064a \u062f\u0650\u064a\u0646\u0650 \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0623\u064e\u0641\u0652\u0648\u064e\u0627\u062c\u064b\u0627",
"\u0641\u064e\u0633\u064e\u0628\u0650\u0651\u062d\u0652 \u0628\u0650\u062d\u064e\u0645\u0652\u062f\u0650 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0648\u064e\u0627\u0633\u0652\u062a\u064e\u063a\u0652\u0641\u0650\u0631\u0652\u0647\u064f \u06da \u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0643\u064e\u0627\u0646\u064e \u062a\u064e\u0648\u064e\u0651\u0627\u0628\u064b\u0627"]},
{"n":109,"id":"Al-Kafirun","ar":"\u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646","arti":"Orang-orang Kafir","g":6208,"a":[
"\u0642\u064f\u0644\u0652 \u064a\u064e\u0627 \u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627 \u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u064f\u0648\u0646\u064e",
"\u0644\u064e\u0627 \u0623\u064e\u0639\u0652\u0628\u064f\u062f\u064f \u0645\u064e\u0627 \u062a\u064e\u0639\u0652\u0628\u064f\u062f\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0644\u064e\u0627 \u0623\u064e\u0646\u0652\u062a\u064f\u0645\u0652 \u0639\u064e\u0627\u0628\u0650\u062f\u064f\u0648\u0646\u064e \u0645\u064e\u0627 \u0623\u064e\u0639\u0652\u0628\u064f\u062f\u064f",
"\u0648\u064e\u0644\u064e\u0627 \u0623\u064e\u0646\u064e\u0627 \u0639\u064e\u0627\u0628\u0650\u062f\u064c \u0645\u064e\u0627 \u0639\u064e\u0628\u064e\u062f\u0652\u062a\u064f\u0645\u0652",
"\u0648\u064e\u0644\u064e\u0627 \u0623\u064e\u0646\u0652\u062a\u064f\u0645\u0652 \u0639\u064e\u0627\u0628\u0650\u062f\u064f\u0648\u0646\u064e \u0645\u064e\u0627 \u0623\u064e\u0639\u0652\u0628\u064f\u062f\u064f",
"\u0644\u064e\u0643\u064f\u0645\u0652 \u062f\u0650\u064a\u0646\u064f\u0643\u064f\u0645\u0652 \u0648\u064e\u0644\u0650\u064a\u064e \u062f\u0650\u064a\u0646\u0650"]},
{"n":108,"id":"Al-Kautsar","ar":"\u0627\u0644\u0643\u0648\u062b\u0631","arti":"Nikmat yang Banyak","g":6205,"a":[
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0623\u064e\u0639\u0652\u0637\u064e\u064a\u0652\u0646\u064e\u0627\u0643\u064e \u0627\u0644\u0652\u0643\u064e\u0648\u0652\u062b\u064e\u0631\u064e",
"\u0641\u064e\u0635\u064e\u0644\u0650\u0651 \u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0648\u064e\u0627\u0646\u0652\u062d\u064e\u0631\u0652",
"\u0625\u0650\u0646\u064e\u0651 \u0634\u064e\u0627\u0646\u0650\u0626\u064e\u0643\u064e \u0647\u064f\u0648\u064e \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u062a\u064e\u0631\u064f"]},
{"n":107,"id":"Al-Ma'un","ar":"\u0627\u0644\u0645\u0627\u0639\u0648\u0646","arti":"Barang Berguna","g":6198,"a":[
"\u0623\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f \u0628\u0650\u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u0641\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a \u064a\u064e\u062f\u064f\u0639\u064f\u0651 \u0627\u0644\u0652\u064a\u064e\u062a\u0650\u064a\u0645\u064e",
"\u0648\u064e\u0644\u064e\u0627 \u064a\u064e\u062d\u064f\u0636\u064f\u0651 \u0639\u064e\u0644\u064e\u0649\u0670 \u0637\u064e\u0639\u064e\u0627\u0645\u0650 \u0627\u0644\u0652\u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u0650",
"\u0641\u064e\u0648\u064e\u064a\u0652\u0644\u064c \u0644\u0650\u0644\u0652\u0645\u064f\u0635\u064e\u0644\u0650\u0651\u064a\u0646\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0647\u064f\u0645\u0652 \u0639\u064e\u0646\u0652 \u0635\u064e\u0644\u064e\u0627\u062a\u0650\u0647\u0650\u0645\u0652 \u0633\u064e\u0627\u0647\u064f\u0648\u0646\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0647\u064f\u0645\u0652 \u064a\u064f\u0631\u064e\u0627\u0621\u064f\u0648\u0646\u064e",
"\u0648\u064e\u064a\u064e\u0645\u0652\u0646\u064e\u0639\u064f\u0648\u0646\u064e \u0627\u0644\u0652\u0645\u064e\u0627\u0639\u064f\u0648\u0646\u064e"]},
{"n":106,"id":"Quraisy","ar":"\u0642\u0631\u064a\u0634","arti":"Suku Quraisy","g":6194,"a":[
"\u0644\u0650\u0625\u0650\u064a\u0644\u064e\u0627\u0641\u0650 \u0642\u064f\u0631\u064e\u064a\u0652\u0634\u064d",
"\u0625\u0650\u064a\u0644\u064e\u0627\u0641\u0650\u0647\u0650\u0645\u0652 \u0631\u0650\u062d\u0652\u0644\u064e\u0629\u064e \u0627\u0644\u0634\u0650\u0651\u062a\u064e\u0627\u0621\u0650 \u0648\u064e\u0627\u0644\u0635\u064e\u0651\u064a\u0652\u0641\u0650",
"\u0641\u064e\u0644\u0652\u064a\u064e\u0639\u0652\u0628\u064f\u062f\u064f\u0648\u0627 \u0631\u064e\u0628\u064e\u0651 \u0647\u064e\u0670\u0630\u064e\u0627 \u0627\u0644\u0652\u0628\u064e\u064a\u0652\u062a\u0650",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0623\u064e\u0637\u0652\u0639\u064e\u0645\u064e\u0647\u064f\u0645\u0652 \u0645\u0650\u0646\u0652 \u062c\u064f\u0648\u0639\u064d \u0648\u064e\u0622\u0645\u064e\u0646\u064e\u0647\u064f\u0645\u0652 \u0645\u0650\u0646\u0652 \u062e\u064e\u0648\u0652\u0641\u064d"]},
{"n":105,"id":"Al-Fil","ar":"\u0627\u0644\u0641\u064a\u0644","arti":"Gajah","g":6189,"a":[
"\u0623\u064e\u0644\u064e\u0645\u0652 \u062a\u064e\u0631\u064e \u0643\u064e\u064a\u0652\u0641\u064e \u0641\u064e\u0639\u064e\u0644\u064e \u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0628\u0650\u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u0650 \u0627\u0644\u0652\u0641\u0650\u064a\u0644\u0650",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u064a\u064e\u062c\u0652\u0639\u064e\u0644\u0652 \u0643\u064e\u064a\u0652\u062f\u064e\u0647\u064f\u0645\u0652 \u0641\u0650\u064a \u062a\u064e\u0636\u0652\u0644\u0650\u064a\u0644\u064d",
"\u0648\u064e\u0623\u064e\u0631\u0652\u0633\u064e\u0644\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0637\u064e\u064a\u0652\u0631\u064b\u0627 \u0623\u064e\u0628\u064e\u0627\u0628\u0650\u064a\u0644\u064e",
"\u062a\u064e\u0631\u0652\u0645\u0650\u064a\u0647\u0650\u0645\u0652 \u0628\u0650\u062d\u0650\u062c\u064e\u0627\u0631\u064e\u0629\u064d \u0645\u0650\u0646\u0652 \u0633\u0650\u062c\u0650\u0651\u064a\u0644\u064d",
"\u0641\u064e\u062c\u064e\u0639\u064e\u0644\u064e\u0647\u064f\u0645\u0652 \u0643\u064e\u0639\u064e\u0635\u0652\u0641\u064d \u0645\u064e\u0623\u0652\u0643\u064f\u0648\u0644\u064d"]},
{"n":104,"id":"Al-Humazah","ar":"\u0627\u0644\u0647\u0645\u0632\u0629","arti":"Pengumpat","g":6180,"a":[
"\u0648\u064e\u064a\u0652\u0644\u064c \u0644\u0650\u0643\u064f\u0644\u0650\u0651 \u0647\u064f\u0645\u064e\u0632\u064e\u0629\u064d \u0644\u064f\u0645\u064e\u0632\u064e\u0629\u064d",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u062c\u064e\u0645\u064e\u0639\u064e \u0645\u064e\u0627\u0644\u064b\u0627 \u0648\u064e\u0639\u064e\u062f\u064e\u0651\u062f\u064e\u0647\u064f",
"\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f \u0623\u064e\u0646\u064e\u0651 \u0645\u064e\u0627\u0644\u064e\u0647\u064f \u0623\u064e\u062e\u0652\u0644\u064e\u062f\u064e\u0647\u064f",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u06d6 \u0644\u064e\u064a\u064f\u0646\u0652\u0628\u064e\u0630\u064e\u0646\u064e\u0651 \u0641\u0650\u064a \u0627\u0644\u0652\u062d\u064f\u0637\u064e\u0645\u064e\u0629\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0627\u0644\u0652\u062d\u064f\u0637\u064e\u0645\u064e\u0629\u064f",
"\u0646\u064e\u0627\u0631\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0627\u0644\u0652\u0645\u064f\u0648\u0642\u064e\u062f\u064e\u0629\u064f",
"\u0627\u0644\u064e\u0651\u062a\u0650\u064a \u062a\u064e\u0637\u064e\u0651\u0644\u0650\u0639\u064f \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0641\u0652\u0626\u0650\u062f\u064e\u0629\u0650",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064e\u0627 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0645\u064f\u0624\u0652\u0635\u064e\u062f\u064e\u0629\u064c",
"\u0641\u0650\u064a \u0639\u064e\u0645\u064e\u062f\u064d \u0645\u064f\u0645\u064e\u062f\u064e\u0651\u062f\u064e\u0629\u064d"]},
{"n":103,"id":"Al-'Ashr","ar":"\u0627\u0644\u0639\u0635\u0631","arti":"Masa","g":6177,"a":[
"\u0648\u064e\u0627\u0644\u0652\u0639\u064e\u0635\u0652\u0631\u0650",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0644\u064e\u0641\u0650\u064a \u062e\u064f\u0633\u0652\u0631\u064d",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0648\u064e\u0639\u064e\u0645\u0650\u0644\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u0627\u0644\u0650\u062d\u064e\u0627\u062a\u0650 \u0648\u064e\u062a\u064e\u0648\u064e\u0627\u0635\u064e\u0648\u0652\u0627 \u0628\u0650\u0627\u0644\u0652\u062d\u064e\u0642\u0650\u0651 \u0648\u064e\u062a\u064e\u0648\u064e\u0627\u0635\u064e\u0648\u0652\u0627 \u0628\u0650\u0627\u0644\u0635\u064e\u0651\u0628\u0652\u0631\u0650"]},
{"n":102,"id":"At-Takatsur","ar":"\u0627\u0644\u062a\u0643\u0627\u062b\u0631","arti":"Bermegah-megahan","g":6169,"a":[
"\u0623\u064e\u0644\u0652\u0647\u064e\u0627\u0643\u064f\u0645\u064f \u0627\u0644\u062a\u064e\u0651\u0643\u064e\u0627\u062b\u064f\u0631\u064f",
"\u062d\u064e\u062a\u064e\u0651\u0649\u0670 \u0632\u064f\u0631\u0652\u062a\u064f\u0645\u064f \u0627\u0644\u0652\u0645\u064e\u0642\u064e\u0627\u0628\u0650\u0631\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0633\u064e\u0648\u0652\u0641\u064e \u062a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0643\u064e\u0644\u064e\u0651\u0627 \u0633\u064e\u0648\u0652\u0641\u064e \u062a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0644\u064e\u0648\u0652 \u062a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e \u0639\u0650\u0644\u0652\u0645\u064e \u0627\u0644\u0652\u064a\u064e\u0642\u0650\u064a\u0646\u0650",
"\u0644\u064e\u062a\u064e\u0631\u064e\u0648\u064f\u0646\u064e\u0651 \u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0644\u064e\u062a\u064e\u0631\u064e\u0648\u064f\u0646\u064e\u0651\u0647\u064e\u0627 \u0639\u064e\u064a\u0652\u0646\u064e \u0627\u0644\u0652\u064a\u064e\u0642\u0650\u064a\u0646\u0650",
"\u062b\u064f\u0645\u064e\u0651 \u0644\u064e\u062a\u064f\u0633\u0652\u0623\u064e\u0644\u064f\u0646\u064e\u0651 \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0639\u064e\u0646\u0650 \u0627\u0644\u0646\u064e\u0651\u0639\u0650\u064a\u0645\u0650"]},
{"n":101,"id":"Al-Qari'ah","ar":"\u0627\u0644\u0642\u0627\u0631\u0639\u0629","arti":"Hari Kiamat","g":6158,"a":[
"\u0627\u0644\u0652\u0642\u064e\u0627\u0631\u0650\u0639\u064e\u0629\u064f",
"\u0645\u064e\u0627 \u0627\u0644\u0652\u0642\u064e\u0627\u0631\u0650\u0639\u064e\u0629\u064f",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0627\u0644\u0652\u0642\u064e\u0627\u0631\u0650\u0639\u064e\u0629\u064f",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0643\u064f\u0648\u0646\u064f \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u064f \u0643\u064e\u0627\u0644\u0652\u0641\u064e\u0631\u064e\u0627\u0634\u0650 \u0627\u0644\u0652\u0645\u064e\u0628\u0652\u062b\u064f\u0648\u062b\u0650",
"\u0648\u064e\u062a\u064e\u0643\u064f\u0648\u0646\u064f \u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064f \u0643\u064e\u0627\u0644\u0652\u0639\u0650\u0647\u0652\u0646\u0650 \u0627\u0644\u0652\u0645\u064e\u0646\u0652\u0641\u064f\u0648\u0634\u0650",
"\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u062b\u064e\u0642\u064f\u0644\u064e\u062a\u0652 \u0645\u064e\u0648\u064e\u0627\u0632\u0650\u064a\u0646\u064f\u0647\u064f",
"\u0641\u064e\u0647\u064f\u0648\u064e \u0641\u0650\u064a \u0639\u0650\u064a\u0634\u064e\u0629\u064d \u0631\u064e\u0627\u0636\u0650\u064a\u064e\u0629\u064d",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u062e\u064e\u0641\u064e\u0651\u062a\u0652 \u0645\u064e\u0648\u064e\u0627\u0632\u0650\u064a\u0646\u064f\u0647\u064f",
"\u0641\u064e\u0623\u064f\u0645\u064f\u0651\u0647\u064f \u0647\u064e\u0627\u0648\u0650\u064a\u064e\u0629\u064c",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0647\u0650\u064a\u064e\u0647\u0652",
"\u0646\u064e\u0627\u0631\u064c \u062d\u064e\u0627\u0645\u0650\u064a\u064e\u0629\u064c"]},
{"n":100,"id":"Al-'Adiyat","ar":"\u0627\u0644\u0639\u0627\u062f\u064a\u0627\u062a","arti":"Yang Berlari Kencang","g":6147,"a":[
"\u0648\u064e\u0627\u0644\u0652\u0639\u064e\u0627\u062f\u0650\u064a\u064e\u0627\u062a\u0650 \u0636\u064e\u0628\u0652\u062d\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0652\u0645\u064f\u0648\u0631\u0650\u064a\u064e\u0627\u062a\u0650 \u0642\u064e\u062f\u0652\u062d\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0652\u0645\u064f\u063a\u0650\u064a\u0631\u064e\u0627\u062a\u0650 \u0635\u064f\u0628\u0652\u062d\u064b\u0627",
"\u0641\u064e\u0623\u064e\u062b\u064e\u0631\u0652\u0646\u064e \u0628\u0650\u0647\u0650 \u0646\u064e\u0642\u0652\u0639\u064b\u0627",
"\u0641\u064e\u0648\u064e\u0633\u064e\u0637\u0652\u0646\u064e \u0628\u0650\u0647\u0650 \u062c\u064e\u0645\u0652\u0639\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0647\u0650 \u0644\u064e\u0643\u064e\u0646\u064f\u0648\u062f\u064c",
"\u0648\u064e\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0639\u064e\u0644\u064e\u0649\u0670 \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0644\u064e\u0634\u064e\u0647\u0650\u064a\u062f\u064c",
"\u0648\u064e\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0644\u0650\u062d\u064f\u0628\u0650\u0651 \u0627\u0644\u0652\u062e\u064e\u064a\u0652\u0631\u0650 \u0644\u064e\u0634\u064e\u062f\u0650\u064a\u062f\u064c",
"\u0623\u064e\u0641\u064e\u0644\u064e\u0627 \u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f \u0625\u0650\u0630\u064e\u0627 \u0628\u064f\u0639\u0652\u062b\u0650\u0631\u064e \u0645\u064e\u0627 \u0641\u0650\u064a \u0627\u0644\u0652\u0642\u064f\u0628\u064f\u0648\u0631\u0650",
"\u0648\u064e\u062d\u064f\u0635\u0650\u0651\u0644\u064e \u0645\u064e\u0627 \u0641\u0650\u064a \u0627\u0644\u0635\u064f\u0651\u062f\u064f\u0648\u0631\u0650",
"\u0625\u0650\u0646\u064e\u0651 \u0631\u064e\u0628\u064e\u0651\u0647\u064f\u0645\u0652 \u0628\u0650\u0647\u0650\u0645\u0652 \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u064e\u062e\u064e\u0628\u0650\u064a\u0631\u064c"]},
{"n":99,"id":"Az-Zalzalah","ar":"\u0627\u0644\u0632\u0644\u0632\u0644\u0629","arti":"Guncangan","g":6139,"a":[
"\u0625\u0650\u0630\u064e\u0627 \u0632\u064f\u0644\u0652\u0632\u0650\u0644\u064e\u062a\u0650 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064f \u0632\u0650\u0644\u0652\u0632\u064e\u0627\u0644\u064e\u0647\u064e\u0627",
"\u0648\u064e\u0623\u064e\u062e\u0652\u0631\u064e\u062c\u064e\u062a\u0650 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064f \u0623\u064e\u062b\u0652\u0642\u064e\u0627\u0644\u064e\u0647\u064e\u0627",
"\u0648\u064e\u0642\u064e\u0627\u0644\u064e \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0645\u064e\u0627 \u0644\u064e\u0647\u064e\u0627",
"\u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u062a\u064f\u062d\u064e\u062f\u0650\u0651\u062b\u064f \u0623\u064e\u062e\u0652\u0628\u064e\u0627\u0631\u064e\u0647\u064e\u0627",
"\u0628\u0650\u0623\u064e\u0646\u064e\u0651 \u0631\u064e\u0628\u064e\u0651\u0643\u064e \u0623\u064e\u0648\u0652\u062d\u064e\u0649\u0670 \u0644\u064e\u0647\u064e\u0627",
"\u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u064a\u064e\u0635\u0652\u062f\u064f\u0631\u064f \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u064f \u0623\u064e\u0634\u0652\u062a\u064e\u0627\u062a\u064b\u0627 \u0644\u0650\u064a\u064f\u0631\u064e\u0648\u0652\u0627 \u0623\u064e\u0639\u0652\u0645\u064e\u0627\u0644\u064e\u0647\u064f\u0645\u0652",
"\u0641\u064e\u0645\u064e\u0646\u0652 \u064a\u064e\u0639\u0652\u0645\u064e\u0644\u0652 \u0645\u0650\u062b\u0652\u0642\u064e\u0627\u0644\u064e \u0630\u064e\u0631\u064e\u0651\u0629\u064d \u062e\u064e\u064a\u0652\u0631\u064b\u0627 \u064a\u064e\u0631\u064e\u0647\u064f",
"\u0648\u064e\u0645\u064e\u0646\u0652 \u064a\u064e\u0639\u0652\u0645\u064e\u0644\u0652 \u0645\u0650\u062b\u0652\u0642\u064e\u0627\u0644\u064e \u0630\u064e\u0631\u064e\u0651\u0629\u064d \u0634\u064e\u0631\u064b\u0651\u0627 \u064a\u064e\u0631\u064e\u0647\u064f"]},
{"n":98,"id":"Al-Bayyinah","ar":"\u0627\u0644\u0628\u064a\u0646\u0629","arti":"Bukti Nyata","g":6131,"a":[
"\u0644\u064e\u0645\u0652 \u064a\u064e\u0643\u064f\u0646\u0650 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627 \u0645\u0650\u0646\u0652 \u0623\u064e\u0647\u0652\u0644\u0650 \u0627\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u0650 \u0648\u064e\u0627\u0644\u0652\u0645\u064f\u0634\u0652\u0631\u0650\u0643\u0650\u064a\u0646\u064e \u0645\u064f\u0646\u0652\u0641\u064e\u0643\u0650\u0651\u064a\u0646\u064e \u062d\u064e\u062a\u064e\u0651\u0649\u0670 \u062a\u064e\u0623\u0652\u062a\u0650\u064a\u064e\u0647\u064f\u0645\u064f \u0627\u0644\u0652\u0628\u064e\u064a\u0650\u0651\u0646\u064e\u0629\u064f",
"\u0631\u064e\u0633\u064f\u0648\u0644\u064c \u0645\u0650\u0646\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u064a\u064e\u062a\u0652\u0644\u064f\u0648 \u0635\u064f\u062d\u064f\u0641\u064b\u0627 \u0645\u064f\u0637\u064e\u0647\u064e\u0651\u0631\u064e\u0629\u064b",
"\u0641\u0650\u064a\u0647\u064e\u0627 \u0643\u064f\u062a\u064f\u0628\u064c \u0642\u064e\u064a\u0650\u0651\u0645\u064e\u0629\u064c",
"\u0648\u064e\u0645\u064e\u0627 \u062a\u064e\u0641\u064e\u0631\u064e\u0651\u0642\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0623\u064f\u0648\u062a\u064f\u0648\u0627 \u0627\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u0650\u0646\u0652 \u0628\u064e\u0639\u0652\u062f\u0650 \u0645\u064e\u0627 \u062c\u064e\u0627\u0621\u064e\u062a\u0652\u0647\u064f\u0645\u064f \u0627\u0644\u0652\u0628\u064e\u064a\u0650\u0651\u0646\u064e\u0629\u064f",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064f\u0645\u0650\u0631\u064f\u0648\u0627 \u0625\u0650\u0644\u064e\u0651\u0627 \u0644\u0650\u064a\u064e\u0639\u0652\u0628\u064f\u062f\u064f\u0648\u0627 \u0627\u0644\u0644\u064e\u0651\u0647\u064e \u0645\u064f\u062e\u0652\u0644\u0650\u0635\u0650\u064a\u0646\u064e \u0644\u064e\u0647\u064f \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u064e \u062d\u064f\u0646\u064e\u0641\u064e\u0627\u0621\u064e \u0648\u064e\u064a\u064f\u0642\u0650\u064a\u0645\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u0644\u064e\u0627\u0629\u064e \u0648\u064e\u064a\u064f\u0624\u0652\u062a\u064f\u0648\u0627 \u0627\u0644\u0632\u064e\u0651\u0643\u064e\u0627\u0629\u064e \u06da \u0648\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u062f\u0650\u064a\u0646\u064f \u0627\u0644\u0652\u0642\u064e\u064a\u0650\u0651\u0645\u064e\u0629\u0650",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627 \u0645\u0650\u0646\u0652 \u0623\u064e\u0647\u0652\u0644\u0650 \u0627\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u0650 \u0648\u064e\u0627\u0644\u0652\u0645\u064f\u0634\u0652\u0631\u0650\u0643\u0650\u064a\u0646\u064e \u0641\u0650\u064a \u0646\u064e\u0627\u0631\u0650 \u062c\u064e\u0647\u064e\u0646\u064e\u0651\u0645\u064e \u062e\u064e\u0627\u0644\u0650\u062f\u0650\u064a\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u06da \u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e \u0647\u064f\u0645\u0652 \u0634\u064e\u0631\u064f\u0651 \u0627\u0644\u0652\u0628\u064e\u0631\u0650\u064a\u064e\u0651\u0629\u0650",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0648\u064e\u0639\u064e\u0645\u0650\u0644\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u0627\u0644\u0650\u062d\u064e\u0627\u062a\u0650 \u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e \u0647\u064f\u0645\u0652 \u062e\u064e\u064a\u0652\u0631\u064f \u0627\u0644\u0652\u0628\u064e\u0631\u0650\u064a\u064e\u0651\u0629\u0650",
"\u062c\u064e\u0632\u064e\u0627\u0624\u064f\u0647\u064f\u0645\u0652 \u0639\u0650\u0646\u0652\u062f\u064e \u0631\u064e\u0628\u0650\u0651\u0647\u0650\u0645\u0652 \u062c\u064e\u0646\u064e\u0651\u0627\u062a\u064f \u0639\u064e\u062f\u0652\u0646\u064d \u062a\u064e\u062c\u0652\u0631\u0650\u064a \u0645\u0650\u0646\u0652 \u062a\u064e\u062d\u0652\u062a\u0650\u0647\u064e\u0627 \u0627\u0644\u0652\u0623\u064e\u0646\u0652\u0647\u064e\u0627\u0631\u064f \u062e\u064e\u0627\u0644\u0650\u062f\u0650\u064a\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0623\u064e\u0628\u064e\u062f\u064b\u0627 \u06d6 \u0631\u064e\u0636\u0650\u064a\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0639\u064e\u0646\u0652\u0647\u064f\u0645\u0652 \u0648\u064e\u0631\u064e\u0636\u064f\u0648\u0627 \u0639\u064e\u0646\u0652\u0647\u064f \u06da \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0644\u0650\u0645\u064e\u0646\u0652 \u062e\u064e\u0634\u0650\u064a\u064e \u0631\u064e\u0628\u064e\u0651\u0647\u064f"]},
{"n":97,"id":"Al-Qadr","ar":"\u0627\u0644\u0642\u062f\u0631","arti":"Kemuliaan","g":6126,"a":[
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0623\u064e\u0646\u0652\u0632\u064e\u0644\u0652\u0646\u064e\u0627\u0647\u064f \u0641\u0650\u064a \u0644\u064e\u064a\u0652\u0644\u064e\u0629\u0650 \u0627\u0644\u0652\u0642\u064e\u062f\u0652\u0631\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0644\u064e\u064a\u0652\u0644\u064e\u0629\u064f \u0627\u0644\u0652\u0642\u064e\u062f\u0652\u0631\u0650",
"\u0644\u064e\u064a\u0652\u0644\u064e\u0629\u064f \u0627\u0644\u0652\u0642\u064e\u062f\u0652\u0631\u0650 \u062e\u064e\u064a\u0652\u0631\u064c \u0645\u0650\u0646\u0652 \u0623\u064e\u0644\u0652\u0641\u0650 \u0634\u064e\u0647\u0652\u0631\u064d",
"\u062a\u064e\u0646\u064e\u0632\u064e\u0651\u0644\u064f \u0627\u0644\u0652\u0645\u064e\u0644\u064e\u0627\u0626\u0650\u0643\u064e\u0629\u064f \u0648\u064e\u0627\u0644\u0631\u064f\u0651\u0648\u062d\u064f \u0641\u0650\u064a\u0647\u064e\u0627 \u0628\u0650\u0625\u0650\u0630\u0652\u0646\u0650 \u0631\u064e\u0628\u0650\u0651\u0647\u0650\u0645\u0652 \u0645\u0650\u0646\u0652 \u0643\u064f\u0644\u0650\u0651 \u0623\u064e\u0645\u0652\u0631\u064d",
"\u0633\u064e\u0644\u064e\u0627\u0645\u064c \u0647\u0650\u064a\u064e \u062d\u064e\u062a\u064e\u0651\u0649\u0670 \u0645\u064e\u0637\u0652\u0644\u064e\u0639\u0650 \u0627\u0644\u0652\u0641\u064e\u062c\u0652\u0631\u0650"]},
{"n":96,"id":"Al-'Alaq","ar":"\u0627\u0644\u0639\u0644\u0642","arti":"Segumpal Darah","g":6107,"a":[
"\u0627\u0642\u0652\u0631\u064e\u0623\u0652 \u0628\u0650\u0627\u0633\u0652\u0645\u0650 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a \u062e\u064e\u0644\u064e\u0642\u064e",
"\u062e\u064e\u0644\u064e\u0642\u064e \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0645\u0650\u0646\u0652 \u0639\u064e\u0644\u064e\u0642\u064d",
"\u0627\u0642\u0652\u0631\u064e\u0623\u0652 \u0648\u064e\u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0627\u0644\u0652\u0623\u064e\u0643\u0652\u0631\u064e\u0645\u064f",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0639\u064e\u0644\u064e\u0651\u0645\u064e \u0628\u0650\u0627\u0644\u0652\u0642\u064e\u0644\u064e\u0645\u0650",
"\u0639\u064e\u0644\u064e\u0651\u0645\u064e \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0645\u064e\u0627 \u0644\u064e\u0645\u0652 \u064a\u064e\u0639\u0652\u0644\u064e\u0645\u0652",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0644\u064e\u064a\u064e\u0637\u0652\u063a\u064e\u0649\u0670",
"\u0623\u064e\u0646\u0652 \u0631\u064e\u0622\u0647\u064f \u0627\u0633\u0652\u062a\u064e\u063a\u0652\u0646\u064e\u0649\u0670",
"\u0625\u0650\u0646\u064e\u0651 \u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0627\u0644\u0631\u064f\u0651\u062c\u0652\u0639\u064e\u0649\u0670",
"\u0623\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a \u064a\u064e\u0646\u0652\u0647\u064e\u0649\u0670",
"\u0639\u064e\u0628\u0652\u062f\u064b\u0627 \u0625\u0650\u0630\u064e\u0627 \u0635\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0623\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u0625\u0650\u0646\u0652 \u0643\u064e\u0627\u0646\u064e \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0647\u064f\u062f\u064e\u0649\u0670",
"\u0623\u064e\u0648\u0652 \u0623\u064e\u0645\u064e\u0631\u064e \u0628\u0650\u0627\u0644\u062a\u064e\u0651\u0642\u0652\u0648\u064e\u0649\u0670",
"\u0623\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u0625\u0650\u0646\u0652 \u0643\u064e\u0630\u064e\u0651\u0628\u064e \u0648\u064e\u062a\u064e\u0648\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u064a\u064e\u0639\u0652\u0644\u064e\u0645\u0652 \u0628\u0650\u0623\u064e\u0646\u064e\u0651 \u0627\u0644\u0644\u064e\u0651\u0647\u064e \u064a\u064e\u0631\u064e\u0649\u0670",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0644\u064e\u0626\u0650\u0646\u0652 \u0644\u064e\u0645\u0652 \u064a\u064e\u0646\u0652\u062a\u064e\u0647\u0650 \u0644\u064e\u0646\u064e\u0633\u0652\u0641\u064e\u0639\u064b\u0627 \u0628\u0650\u0627\u0644\u0646\u064e\u0651\u0627\u0635\u0650\u064a\u064e\u0629\u0650",
"\u0646\u064e\u0627\u0635\u0650\u064a\u064e\u0629\u064d \u0643\u064e\u0627\u0630\u0650\u0628\u064e\u0629\u064d \u062e\u064e\u0627\u0637\u0650\u0626\u064e\u0629\u064d",
"\u0641\u064e\u0644\u0652\u064a\u064e\u062f\u0652\u0639\u064f \u0646\u064e\u0627\u062f\u0650\u064a\u064e\u0647\u064f",
"\u0633\u064e\u0646\u064e\u062f\u0652\u0639\u064f \u0627\u0644\u0632\u064e\u0651\u0628\u064e\u0627\u0646\u0650\u064a\u064e\u0629\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0644\u064e\u0627 \u062a\u064f\u0637\u0650\u0639\u0652\u0647\u064f \u0648\u064e\u0627\u0633\u0652\u062c\u064f\u062f\u0652 \u0648\u064e\u0627\u0642\u0652\u062a\u064e\u0631\u0650\u0628\u0652"]},
{"n":95,"id":"At-Tin","ar":"\u0627\u0644\u062a\u064a\u0646","arti":"Buah Tin","g":6099,"a":[
"\u0648\u064e\u0627\u0644\u062a\u0650\u0651\u064a\u0646\u0650 \u0648\u064e\u0627\u0644\u0632\u064e\u0651\u064a\u0652\u062a\u064f\u0648\u0646\u0650",
"\u0648\u064e\u0637\u064f\u0648\u0631\u0650 \u0633\u0650\u064a\u0646\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0647\u064e\u0670\u0630\u064e\u0627 \u0627\u0644\u0652\u0628\u064e\u0644\u064e\u062f\u0650 \u0627\u0644\u0652\u0623\u064e\u0645\u0650\u064a\u0646\u0650",
"\u0644\u064e\u0642\u064e\u062f\u0652 \u062e\u064e\u0644\u064e\u0642\u0652\u0646\u064e\u0627 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0641\u0650\u064a \u0623\u064e\u062d\u0652\u0633\u064e\u0646\u0650 \u062a\u064e\u0642\u0652\u0648\u0650\u064a\u0645\u064d",
"\u062b\u064f\u0645\u064e\u0651 \u0631\u064e\u062f\u064e\u062f\u0652\u0646\u064e\u0627\u0647\u064f \u0623\u064e\u0633\u0652\u0641\u064e\u0644\u064e \u0633\u064e\u0627\u0641\u0650\u0644\u0650\u064a\u0646\u064e",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0648\u064e\u0639\u064e\u0645\u0650\u0644\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u0627\u0644\u0650\u062d\u064e\u0627\u062a\u0650 \u0641\u064e\u0644\u064e\u0647\u064f\u0645\u0652 \u0623\u064e\u062c\u0652\u0631\u064c \u063a\u064e\u064a\u0652\u0631\u064f \u0645\u064e\u0645\u0652\u0646\u064f\u0648\u0646\u064d",
"\u0641\u064e\u0645\u064e\u0627 \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0643\u064e \u0628\u064e\u0639\u0652\u062f\u064f \u0628\u0650\u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u0623\u064e\u0644\u064e\u064a\u0652\u0633\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0628\u0650\u0623\u064e\u062d\u0652\u0643\u064e\u0645\u0650 \u0627\u0644\u0652\u062d\u064e\u0627\u0643\u0650\u0645\u0650\u064a\u0646\u064e"]},
{"n":94,"id":"Al-Insyirah","ar":"\u0627\u0644\u0634\u0631\u062d","arti":"Lapang","g":6091,"a":[
"\u0623\u064e\u0644\u064e\u0645\u0652 \u0646\u064e\u0634\u0652\u0631\u064e\u062d\u0652 \u0644\u064e\u0643\u064e \u0635\u064e\u062f\u0652\u0631\u064e\u0643\u064e",
"\u0648\u064e\u0648\u064e\u0636\u064e\u0639\u0652\u0646\u064e\u0627 \u0639\u064e\u0646\u0652\u0643\u064e \u0648\u0650\u0632\u0652\u0631\u064e\u0643\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0623\u064e\u0646\u0652\u0642\u064e\u0636\u064e \u0638\u064e\u0647\u0652\u0631\u064e\u0643\u064e",
"\u0648\u064e\u0631\u064e\u0641\u064e\u0639\u0652\u0646\u064e\u0627 \u0644\u064e\u0643\u064e \u0630\u0650\u0643\u0652\u0631\u064e\u0643\u064e",
"\u0641\u064e\u0625\u0650\u0646\u064e\u0651 \u0645\u064e\u0639\u064e \u0627\u0644\u0652\u0639\u064f\u0633\u0652\u0631\u0650 \u064a\u064f\u0633\u0652\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0645\u064e\u0639\u064e \u0627\u0644\u0652\u0639\u064f\u0633\u0652\u0631\u0650 \u064a\u064f\u0633\u0652\u0631\u064b\u0627",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u0641\u064e\u0631\u064e\u063a\u0652\u062a\u064e \u0641\u064e\u0627\u0646\u0652\u0635\u064e\u0628\u0652",
"\u0648\u064e\u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0641\u064e\u0627\u0631\u0652\u063a\u064e\u0628\u0652"]},
{"n":93,"id":"Adh-Dhuha","ar":"\u0627\u0644\u0636\u062d\u0649","arti":"Waktu Dhuha","g":6080,"a":[
"\u0648\u064e\u0627\u0644\u0636\u064f\u0651\u062d\u064e\u0649\u0670",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0625\u0650\u0630\u064e\u0627 \u0633\u064e\u062c\u064e\u0649\u0670",
"\u0645\u064e\u0627 \u0648\u064e\u062f\u064e\u0651\u0639\u064e\u0643\u064e \u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0648\u064e\u0645\u064e\u0627 \u0642\u064e\u0644\u064e\u0649\u0670",
"\u0648\u064e\u0644\u064e\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064f \u062e\u064e\u064a\u0652\u0631\u064c \u0644\u064e\u0643\u064e \u0645\u0650\u0646\u064e \u0627\u0644\u0652\u0623\u064f\u0648\u0644\u064e\u0649\u0670",
"\u0648\u064e\u0644\u064e\u0633\u064e\u0648\u0652\u0641\u064e \u064a\u064f\u0639\u0652\u0637\u0650\u064a\u0643\u064e \u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0641\u064e\u062a\u064e\u0631\u0652\u0636\u064e\u0649\u0670",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u064a\u064e\u062c\u0650\u062f\u0652\u0643\u064e \u064a\u064e\u062a\u0650\u064a\u0645\u064b\u0627 \u0641\u064e\u0622\u0648\u064e\u0649\u0670",
"\u0648\u064e\u0648\u064e\u062c\u064e\u062f\u064e\u0643\u064e \u0636\u064e\u0627\u0644\u064b\u0651\u0627 \u0641\u064e\u0647\u064e\u062f\u064e\u0649\u0670",
"\u0648\u064e\u0648\u064e\u062c\u064e\u062f\u064e\u0643\u064e \u0639\u064e\u0627\u0626\u0650\u0644\u064b\u0627 \u0641\u064e\u0623\u064e\u063a\u0652\u0646\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0627\u0644\u0652\u064a\u064e\u062a\u0650\u064a\u0645\u064e \u0641\u064e\u0644\u064e\u0627 \u062a\u064e\u0642\u0652\u0647\u064e\u0631\u0652",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0627\u0644\u0633\u064e\u0651\u0627\u0626\u0650\u0644\u064e \u0641\u064e\u0644\u064e\u0627 \u062a\u064e\u0646\u0652\u0647\u064e\u0631\u0652",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0628\u0650\u0646\u0650\u0639\u0652\u0645\u064e\u0629\u0650 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0641\u064e\u062d\u064e\u062f\u0650\u0651\u062b\u0652"]},
{"n":92,"id":"Al-Lail","ar":"\u0627\u0644\u0644\u064a\u0644","arti":"Malam","g":6059,"a":[
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0625\u0650\u0630\u064e\u0627 \u064a\u064e\u063a\u0652\u0634\u064e\u0649\u0670",
"\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0647\u064e\u0627\u0631\u0650 \u0625\u0650\u0630\u064e\u0627 \u062a\u064e\u062c\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0645\u064e\u0627 \u062e\u064e\u0644\u064e\u0642\u064e \u0627\u0644\u0630\u064e\u0651\u0643\u064e\u0631\u064e \u0648\u064e\u0627\u0644\u0652\u0623\u064f\u0646\u0652\u062b\u064e\u0649\u0670",
"\u0625\u0650\u0646\u064e\u0651 \u0633\u064e\u0639\u0652\u064a\u064e\u0643\u064f\u0645\u0652 \u0644\u064e\u0634\u064e\u062a\u064e\u0651\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u0623\u064e\u0639\u0652\u0637\u064e\u0649\u0670 \u0648\u064e\u0627\u062a\u064e\u0651\u0642\u064e\u0649\u0670",
"\u0648\u064e\u0635\u064e\u062f\u064e\u0651\u0642\u064e \u0628\u0650\u0627\u0644\u0652\u062d\u064f\u0633\u0652\u0646\u064e\u0649\u0670",
"\u0641\u064e\u0633\u064e\u0646\u064f\u064a\u064e\u0633\u0650\u0651\u0631\u064f\u0647\u064f \u0644\u0650\u0644\u0652\u064a\u064f\u0633\u0652\u0631\u064e\u0649\u0670",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u0628\u064e\u062e\u0650\u0644\u064e \u0648\u064e\u0627\u0633\u0652\u062a\u064e\u063a\u0652\u0646\u064e\u0649\u0670",
"\u0648\u064e\u0643\u064e\u0630\u064e\u0651\u0628\u064e \u0628\u0650\u0627\u0644\u0652\u062d\u064f\u0633\u0652\u0646\u064e\u0649\u0670",
"\u0641\u064e\u0633\u064e\u0646\u064f\u064a\u064e\u0633\u0650\u0651\u0631\u064f\u0647\u064f \u0644\u0650\u0644\u0652\u0639\u064f\u0633\u0652\u0631\u064e\u0649\u0670",
"\u0648\u064e\u0645\u064e\u0627 \u064a\u064f\u063a\u0652\u0646\u0650\u064a \u0639\u064e\u0646\u0652\u0647\u064f \u0645\u064e\u0627\u0644\u064f\u0647\u064f \u0625\u0650\u0630\u064e\u0627 \u062a\u064e\u0631\u064e\u062f\u064e\u0651\u0649\u0670",
"\u0625\u0650\u0646\u064e\u0651 \u0639\u064e\u0644\u064e\u064a\u0652\u0646\u064e\u0627 \u0644\u064e\u0644\u0652\u0647\u064f\u062f\u064e\u0649\u0670",
"\u0648\u064e\u0625\u0650\u0646\u064e\u0651 \u0644\u064e\u0646\u064e\u0627 \u0644\u064e\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064e \u0648\u064e\u0627\u0644\u0652\u0623\u064f\u0648\u0644\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0646\u0652\u0630\u064e\u0631\u0652\u062a\u064f\u0643\u064f\u0645\u0652 \u0646\u064e\u0627\u0631\u064b\u0627 \u062a\u064e\u0644\u064e\u0638\u064e\u0651\u0649\u0670",
"\u0644\u064e\u0627 \u064a\u064e\u0635\u0652\u0644\u064e\u0627\u0647\u064e\u0627 \u0625\u0650\u0644\u064e\u0651\u0627 \u0627\u0644\u0652\u0623\u064e\u0634\u0652\u0642\u064e\u0649",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0643\u064e\u0630\u064e\u0651\u0628\u064e \u0648\u064e\u062a\u064e\u0648\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0633\u064e\u064a\u064f\u062c\u064e\u0646\u064e\u0651\u0628\u064f\u0647\u064e\u0627 \u0627\u0644\u0652\u0623\u064e\u062a\u0652\u0642\u064e\u0649",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u064a\u064f\u0624\u0652\u062a\u0650\u064a \u0645\u064e\u0627\u0644\u064e\u0647\u064f \u064a\u064e\u062a\u064e\u0632\u064e\u0643\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0645\u064e\u0627 \u0644\u0650\u0623\u064e\u062d\u064e\u062f\u064d \u0639\u0650\u0646\u0652\u062f\u064e\u0647\u064f \u0645\u0650\u0646\u0652 \u0646\u0650\u0639\u0652\u0645\u064e\u0629\u064d \u062a\u064f\u062c\u0652\u0632\u064e\u0649\u0670",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0627\u0628\u0652\u062a\u0650\u063a\u064e\u0627\u0621\u064e \u0648\u064e\u062c\u0652\u0647\u0650 \u0631\u064e\u0628\u0650\u0651\u0647\u0650 \u0627\u0644\u0652\u0623\u064e\u0639\u0652\u0644\u064e\u0649\u0670",
"\u0648\u064e\u0644\u064e\u0633\u064e\u0648\u0652\u0641\u064e \u064a\u064e\u0631\u0652\u0636\u064e\u0649\u0670"]},
{"n":91,"id":"Asy-Syams","ar":"\u0627\u0644\u0634\u0645\u0633","arti":"Matahari","g":6044,"a":[
"\u0648\u064e\u0627\u0644\u0634\u064e\u0651\u0645\u0652\u0633\u0650 \u0648\u064e\u0636\u064f\u062d\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0652\u0642\u064e\u0645\u064e\u0631\u0650 \u0625\u0650\u0630\u064e\u0627 \u062a\u064e\u0644\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0647\u064e\u0627\u0631\u0650 \u0625\u0650\u0630\u064e\u0627 \u062c\u064e\u0644\u064e\u0651\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0625\u0650\u0630\u064e\u0627 \u064a\u064e\u063a\u0652\u0634\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u0650 \u0648\u064e\u0645\u064e\u0627 \u0628\u064e\u0646\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u0650 \u0648\u064e\u0645\u064e\u0627 \u0637\u064e\u062d\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0646\u064e\u0641\u0652\u0633\u064d \u0648\u064e\u0645\u064e\u0627 \u0633\u064e\u0648\u064e\u0651\u0627\u0647\u064e\u0627",
"\u0641\u064e\u0623\u064e\u0644\u0652\u0647\u064e\u0645\u064e\u0647\u064e\u0627 \u0641\u064f\u062c\u064f\u0648\u0631\u064e\u0647\u064e\u0627 \u0648\u064e\u062a\u064e\u0642\u0652\u0648\u064e\u0627\u0647\u064e\u0627",
"\u0642\u064e\u062f\u0652 \u0623\u064e\u0641\u0652\u0644\u064e\u062d\u064e \u0645\u064e\u0646\u0652 \u0632\u064e\u0643\u064e\u0651\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0642\u064e\u062f\u0652 \u062e\u064e\u0627\u0628\u064e \u0645\u064e\u0646\u0652 \u062f\u064e\u0633\u064e\u0651\u0627\u0647\u064e\u0627",
"\u0643\u064e\u0630\u064e\u0651\u0628\u064e\u062a\u0652 \u062b\u064e\u0645\u064f\u0648\u062f\u064f \u0628\u0650\u0637\u064e\u063a\u0652\u0648\u064e\u0627\u0647\u064e\u0627",
"\u0625\u0650\u0630\u0650 \u0627\u0646\u0652\u0628\u064e\u0639\u064e\u062b\u064e \u0623\u064e\u0634\u0652\u0642\u064e\u0627\u0647\u064e\u0627",
"\u0641\u064e\u0642\u064e\u0627\u0644\u064e \u0644\u064e\u0647\u064f\u0645\u0652 \u0631\u064e\u0633\u064f\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0646\u064e\u0627\u0642\u064e\u0629\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0648\u064e\u0633\u064f\u0642\u0652\u064a\u064e\u0627\u0647\u064e\u0627",
"\u0641\u064e\u0643\u064e\u0630\u064e\u0651\u0628\u064f\u0648\u0647\u064f \u0641\u064e\u0639\u064e\u0642\u064e\u0631\u064f\u0648\u0647\u064e\u0627 \u0641\u064e\u062f\u064e\u0645\u0652\u062f\u064e\u0645\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0631\u064e\u0628\u064f\u0651\u0647\u064f\u0645\u0652 \u0628\u0650\u0630\u064e\u0646\u0652\u0628\u0650\u0647\u0650\u0645\u0652 \u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0644\u064e\u0627 \u064a\u064e\u062e\u064e\u0627\u0641\u064f \u0639\u064f\u0642\u0652\u0628\u064e\u0627\u0647\u064e\u0627"]},
{"n":90,"id":"Al-Balad","ar":"\u0627\u0644\u0628\u0644\u062f","arti":"Negeri","g":6024,"a":[
"\u0644\u064e\u0627 \u0623\u064f\u0642\u0652\u0633\u0650\u0645\u064f \u0628\u0650\u0647\u064e\u0670\u0630\u064e\u0627 \u0627\u0644\u0652\u0628\u064e\u0644\u064e\u062f\u0650",
"\u0648\u064e\u0623\u064e\u0646\u0652\u062a\u064e \u062d\u0650\u0644\u064c\u0651 \u0628\u0650\u0647\u064e\u0670\u0630\u064e\u0627 \u0627\u0644\u0652\u0628\u064e\u0644\u064e\u062f\u0650",
"\u0648\u064e\u0648\u064e\u0627\u0644\u0650\u062f\u064d \u0648\u064e\u0645\u064e\u0627 \u0648\u064e\u0644\u064e\u062f\u064e",
"\u0644\u064e\u0642\u064e\u062f\u0652 \u062e\u064e\u0644\u064e\u0642\u0652\u0646\u064e\u0627 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0641\u0650\u064a \u0643\u064e\u0628\u064e\u062f\u064d",
"\u0623\u064e\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f \u0623\u064e\u0646\u0652 \u0644\u064e\u0646\u0652 \u064a\u064e\u0642\u0652\u062f\u0650\u0631\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650 \u0623\u064e\u062d\u064e\u062f\u064c",
"\u064a\u064e\u0642\u064f\u0648\u0644\u064f \u0623\u064e\u0647\u0652\u0644\u064e\u0643\u0652\u062a\u064f \u0645\u064e\u0627\u0644\u064b\u0627 \u0644\u064f\u0628\u064e\u062f\u064b\u0627",
"\u0623\u064e\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f \u0623\u064e\u0646\u0652 \u0644\u064e\u0645\u0652 \u064a\u064e\u0631\u064e\u0647\u064f \u0623\u064e\u062d\u064e\u062f\u064c",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u0646\u064e\u062c\u0652\u0639\u064e\u0644\u0652 \u0644\u064e\u0647\u064f \u0639\u064e\u064a\u0652\u0646\u064e\u064a\u0652\u0646\u0650",
"\u0648\u064e\u0644\u0650\u0633\u064e\u0627\u0646\u064b\u0627 \u0648\u064e\u0634\u064e\u0641\u064e\u062a\u064e\u064a\u0652\u0646\u0650",
"\u0648\u064e\u0647\u064e\u062f\u064e\u064a\u0652\u0646\u064e\u0627\u0647\u064f \u0627\u0644\u0646\u064e\u0651\u062c\u0652\u062f\u064e\u064a\u0652\u0646\u0650",
"\u0641\u064e\u0644\u064e\u0627 \u0627\u0642\u0652\u062a\u064e\u062d\u064e\u0645\u064e \u0627\u0644\u0652\u0639\u064e\u0642\u064e\u0628\u064e\u0629\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0627\u0644\u0652\u0639\u064e\u0642\u064e\u0628\u064e\u0629\u064f",
"\u0641\u064e\u0643\u064f\u0651 \u0631\u064e\u0642\u064e\u0628\u064e\u0629\u064d",
"\u0623\u064e\u0648\u0652 \u0625\u0650\u0637\u0652\u0639\u064e\u0627\u0645\u064c \u0641\u0650\u064a \u064a\u064e\u0648\u0652\u0645\u064d \u0630\u0650\u064a \u0645\u064e\u0633\u0652\u063a\u064e\u0628\u064e\u0629\u064d",
"\u064a\u064e\u062a\u0650\u064a\u0645\u064b\u0627 \u0630\u064e\u0627 \u0645\u064e\u0642\u0652\u0631\u064e\u0628\u064e\u0629\u064d",
"\u0623\u064e\u0648\u0652 \u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u064b\u0627 \u0630\u064e\u0627 \u0645\u064e\u062a\u0652\u0631\u064e\u0628\u064e\u0629\u064d",
"\u062b\u064f\u0645\u064e\u0651 \u0643\u064e\u0627\u0646\u064e \u0645\u0650\u0646\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0648\u064e\u062a\u064e\u0648\u064e\u0627\u0635\u064e\u0648\u0652\u0627 \u0628\u0650\u0627\u0644\u0635\u064e\u0651\u0628\u0652\u0631\u0650 \u0648\u064e\u062a\u064e\u0648\u064e\u0627\u0635\u064e\u0648\u0652\u0627 \u0628\u0650\u0627\u0644\u0652\u0645\u064e\u0631\u0652\u062d\u064e\u0645\u064e\u0629\u0650",
"\u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e \u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u064f \u0627\u0644\u0652\u0645\u064e\u064a\u0652\u0645\u064e\u0646\u064e\u0629\u0650",
"\u0648\u064e\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627 \u0628\u0650\u0622\u064a\u064e\u0627\u062a\u0650\u0646\u064e\u0627 \u0647\u064f\u0645\u0652 \u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u064f \u0627\u0644\u0652\u0645\u064e\u0634\u0652\u0623\u064e\u0645\u064e\u0629\u0650",
"\u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0646\u064e\u0627\u0631\u064c \u0645\u064f\u0624\u0652\u0635\u064e\u062f\u064e\u0629\u064c"]},
{"n":89,"id":"Al-Fajr","ar":"\u0627\u0644\u0641\u062c\u0631","arti":"Fajar","g":5994,"a":[
"\u0648\u064e\u0627\u0644\u0652\u0641\u064e\u062c\u0652\u0631\u0650",
"\u0648\u064e\u0644\u064e\u064a\u064e\u0627\u0644\u064d \u0639\u064e\u0634\u0652\u0631\u064d",
"\u0648\u064e\u0627\u0644\u0634\u064e\u0651\u0641\u0652\u0639\u0650 \u0648\u064e\u0627\u0644\u0652\u0648\u064e\u062a\u0652\u0631\u0650",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0625\u0650\u0630\u064e\u0627 \u064a\u064e\u0633\u0652\u0631\u0650",
"\u0647\u064e\u0644\u0652 \u0641\u0650\u064a \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0642\u064e\u0633\u064e\u0645\u064c \u0644\u0650\u0630\u0650\u064a \u062d\u0650\u062c\u0652\u0631\u064d",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u062a\u064e\u0631\u064e \u0643\u064e\u064a\u0652\u0641\u064e \u0641\u064e\u0639\u064e\u0644\u064e \u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0628\u0650\u0639\u064e\u0627\u062f\u064d",
"\u0625\u0650\u0631\u064e\u0645\u064e \u0630\u064e\u0627\u062a\u0650 \u0627\u0644\u0652\u0639\u0650\u0645\u064e\u0627\u062f\u0650",
"\u0627\u0644\u064e\u0651\u062a\u0650\u064a \u0644\u064e\u0645\u0652 \u064a\u064f\u062e\u0652\u0644\u064e\u0642\u0652 \u0645\u0650\u062b\u0652\u0644\u064f\u0647\u064e\u0627 \u0641\u0650\u064a \u0627\u0644\u0652\u0628\u0650\u0644\u064e\u0627\u062f\u0650",
"\u0648\u064e\u062b\u064e\u0645\u064f\u0648\u062f\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u062c\u064e\u0627\u0628\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u062e\u0652\u0631\u064e \u0628\u0650\u0627\u0644\u0652\u0648\u064e\u0627\u062f\u0650",
"\u0648\u064e\u0641\u0650\u0631\u0652\u0639\u064e\u0648\u0652\u0646\u064e \u0630\u0650\u064a \u0627\u0644\u0652\u0623\u064e\u0648\u0652\u062a\u064e\u0627\u062f\u0650",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0637\u064e\u063a\u064e\u0648\u0652\u0627 \u0641\u0650\u064a \u0627\u0644\u0652\u0628\u0650\u0644\u064e\u0627\u062f\u0650",
"\u0641\u064e\u0623\u064e\u0643\u0652\u062b\u064e\u0631\u064f\u0648\u0627 \u0641\u0650\u064a\u0647\u064e\u0627 \u0627\u0644\u0652\u0641\u064e\u0633\u064e\u0627\u062f\u064e",
"\u0641\u064e\u0635\u064e\u0628\u064e\u0651 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0633\u064e\u0648\u0652\u0637\u064e \u0639\u064e\u0630\u064e\u0627\u0628\u064d",
"\u0625\u0650\u0646\u064e\u0651 \u0631\u064e\u0628\u064e\u0651\u0643\u064e \u0644\u064e\u0628\u0650\u0627\u0644\u0652\u0645\u0650\u0631\u0652\u0635\u064e\u0627\u062f\u0650",
"\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0625\u0650\u0630\u064e\u0627 \u0645\u064e\u0627 \u0627\u0628\u0652\u062a\u064e\u0644\u064e\u0627\u0647\u064f \u0631\u064e\u0628\u064f\u0651\u0647\u064f \u0641\u064e\u0623\u064e\u0643\u0652\u0631\u064e\u0645\u064e\u0647\u064f \u0648\u064e\u0646\u064e\u0639\u064e\u0651\u0645\u064e\u0647\u064f \u0641\u064e\u064a\u064e\u0642\u064f\u0648\u0644\u064f \u0631\u064e\u0628\u0650\u0651\u064a \u0623\u064e\u0643\u0652\u0631\u064e\u0645\u064e\u0646\u0650",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0625\u0650\u0630\u064e\u0627 \u0645\u064e\u0627 \u0627\u0628\u0652\u062a\u064e\u0644\u064e\u0627\u0647\u064f \u0641\u064e\u0642\u064e\u062f\u064e\u0631\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650 \u0631\u0650\u0632\u0652\u0642\u064e\u0647\u064f \u0641\u064e\u064a\u064e\u0642\u064f\u0648\u0644\u064f \u0631\u064e\u0628\u0650\u0651\u064a \u0623\u064e\u0647\u064e\u0627\u0646\u064e\u0646\u0650",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u06d6 \u0628\u064e\u0644\u0652 \u0644\u064e\u0627 \u062a\u064f\u0643\u0652\u0631\u0650\u0645\u064f\u0648\u0646\u064e \u0627\u0644\u0652\u064a\u064e\u062a\u0650\u064a\u0645\u064e",
"\u0648\u064e\u0644\u064e\u0627 \u062a\u064e\u062d\u064e\u0627\u0636\u064f\u0651\u0648\u0646\u064e \u0639\u064e\u0644\u064e\u0649\u0670 \u0637\u064e\u0639\u064e\u0627\u0645\u0650 \u0627\u0644\u0652\u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u0650",
"\u0648\u064e\u062a\u064e\u0623\u0652\u0643\u064f\u0644\u064f\u0648\u0646\u064e \u0627\u0644\u062a\u064f\u0651\u0631\u064e\u0627\u062b\u064e \u0623\u064e\u0643\u0652\u0644\u064b\u0627 \u0644\u064e\u0645\u064b\u0651\u0627",
"\u0648\u064e\u062a\u064f\u062d\u0650\u0628\u064f\u0651\u0648\u0646\u064e \u0627\u0644\u0652\u0645\u064e\u0627\u0644\u064e \u062d\u064f\u0628\u064b\u0651\u0627 \u062c\u064e\u0645\u064b\u0651\u0627",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0630\u064e\u0627 \u062f\u064f\u0643\u064e\u0651\u062a\u0650 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064f \u062f\u064e\u0643\u064b\u0651\u0627 \u062f\u064e\u0643\u064b\u0651\u0627",
"\u0648\u064e\u062c\u064e\u0627\u0621\u064e \u0631\u064e\u0628\u064f\u0651\u0643\u064e \u0648\u064e\u0627\u0644\u0652\u0645\u064e\u0644\u064e\u0643\u064f \u0635\u064e\u0641\u064b\u0651\u0627 \u0635\u064e\u0641\u064b\u0651\u0627",
"\u0648\u064e\u062c\u0650\u064a\u0621\u064e \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0628\u0650\u062c\u064e\u0647\u064e\u0646\u064e\u0651\u0645\u064e \u06da \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u064a\u064e\u062a\u064e\u0630\u064e\u0643\u064e\u0651\u0631\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0648\u064e\u0623\u064e\u0646\u064e\u0651\u0649\u0670 \u0644\u064e\u0647\u064f \u0627\u0644\u0630\u0650\u0651\u0643\u0652\u0631\u064e\u0649\u0670",
"\u064a\u064e\u0642\u064f\u0648\u0644\u064f \u064a\u064e\u0627 \u0644\u064e\u064a\u0652\u062a\u064e\u0646\u0650\u064a \u0642\u064e\u062f\u064e\u0651\u0645\u0652\u062a\u064f \u0644\u0650\u062d\u064e\u064a\u064e\u0627\u062a\u0650\u064a",
"\u0641\u064e\u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u064e\u0627 \u064a\u064f\u0639\u064e\u0630\u0650\u0651\u0628\u064f \u0639\u064e\u0630\u064e\u0627\u0628\u064e\u0647\u064f \u0623\u064e\u062d\u064e\u062f\u064c",
"\u0648\u064e\u0644\u064e\u0627 \u064a\u064f\u0648\u062b\u0650\u0642\u064f \u0648\u064e\u062b\u064e\u0627\u0642\u064e\u0647\u064f \u0623\u064e\u062d\u064e\u062f\u064c",
"\u064a\u064e\u0627 \u0623\u064e\u064a\u064e\u0651\u062a\u064f\u0647\u064e\u0627 \u0627\u0644\u0646\u064e\u0651\u0641\u0652\u0633\u064f \u0627\u0644\u0652\u0645\u064f\u0637\u0652\u0645\u064e\u0626\u0650\u0646\u064e\u0651\u0629\u064f",
"\u0627\u0631\u0652\u062c\u0650\u0639\u0650\u064a \u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u0650 \u0631\u064e\u0627\u0636\u0650\u064a\u064e\u0629\u064b \u0645\u064e\u0631\u0652\u0636\u0650\u064a\u064e\u0651\u0629\u064b",
"\u0641\u064e\u0627\u062f\u0652\u062e\u064f\u0644\u0650\u064a \u0641\u0650\u064a \u0639\u0650\u0628\u064e\u0627\u062f\u0650\u064a",
"\u0648\u064e\u0627\u062f\u0652\u062e\u064f\u0644\u0650\u064a \u062c\u064e\u0646\u064e\u0651\u062a\u0650\u064a"]},
{"n":88,"id":"Al-Ghasyiyah","ar":"\u0627\u0644\u063a\u0627\u0634\u064a\u0629","arti":"Hari Pembalasan","g":5968,"a":[
"\u0647\u064e\u0644\u0652 \u0623\u064e\u062a\u064e\u0627\u0643\u064e \u062d\u064e\u062f\u0650\u064a\u062b\u064f \u0627\u0644\u0652\u063a\u064e\u0627\u0634\u0650\u064a\u064e\u0629\u0650",
"\u0648\u064f\u062c\u064f\u0648\u0647\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u062e\u064e\u0627\u0634\u0650\u0639\u064e\u0629\u064c",
"\u0639\u064e\u0627\u0645\u0650\u0644\u064e\u0629\u064c \u0646\u064e\u0627\u0635\u0650\u0628\u064e\u0629\u064c",
"\u062a\u064e\u0635\u0652\u0644\u064e\u0649\u0670 \u0646\u064e\u0627\u0631\u064b\u0627 \u062d\u064e\u0627\u0645\u0650\u064a\u064e\u0629\u064b",
"\u062a\u064f\u0633\u0652\u0642\u064e\u0649\u0670 \u0645\u0650\u0646\u0652 \u0639\u064e\u064a\u0652\u0646\u064d \u0622\u0646\u0650\u064a\u064e\u0629\u064d",
"\u0644\u064e\u064a\u0652\u0633\u064e \u0644\u064e\u0647\u064f\u0645\u0652 \u0637\u064e\u0639\u064e\u0627\u0645\u064c \u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u0650\u0646\u0652 \u0636\u064e\u0631\u0650\u064a\u0639\u064d",
"\u0644\u064e\u0627 \u064a\u064f\u0633\u0652\u0645\u0650\u0646\u064f \u0648\u064e\u0644\u064e\u0627 \u064a\u064f\u063a\u0652\u0646\u0650\u064a \u0645\u0650\u0646\u0652 \u062c\u064f\u0648\u0639\u064d",
"\u0648\u064f\u062c\u064f\u0648\u0647\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0646\u064e\u0627\u0639\u0650\u0645\u064e\u0629\u064c",
"\u0644\u0650\u0633\u064e\u0639\u0652\u064a\u0650\u0647\u064e\u0627 \u0631\u064e\u0627\u0636\u0650\u064a\u064e\u0629\u064c",
"\u0641\u0650\u064a \u062c\u064e\u0646\u064e\u0651\u0629\u064d \u0639\u064e\u0627\u0644\u0650\u064a\u064e\u0629\u064d",
"\u0644\u064e\u0627 \u062a\u064e\u0633\u0652\u0645\u064e\u0639\u064f \u0641\u0650\u064a\u0647\u064e\u0627 \u0644\u064e\u0627\u063a\u0650\u064a\u064e\u0629\u064b",
"\u0641\u0650\u064a\u0647\u064e\u0627 \u0639\u064e\u064a\u0652\u0646\u064c \u062c\u064e\u0627\u0631\u0650\u064a\u064e\u0629\u064c",
"\u0641\u0650\u064a\u0647\u064e\u0627 \u0633\u064f\u0631\u064f\u0631\u064c \u0645\u064e\u0631\u0652\u0641\u064f\u0648\u0639\u064e\u0629\u064c",
"\u0648\u064e\u0623\u064e\u0643\u0652\u0648\u064e\u0627\u0628\u064c \u0645\u064e\u0648\u0652\u0636\u064f\u0648\u0639\u064e\u0629\u064c",
"\u0648\u064e\u0646\u064e\u0645\u064e\u0627\u0631\u0650\u0642\u064f \u0645\u064e\u0635\u0652\u0641\u064f\u0648\u0641\u064e\u0629\u064c",
"\u0648\u064e\u0632\u064e\u0631\u064e\u0627\u0628\u0650\u064a\u064f\u0651 \u0645\u064e\u0628\u0652\u062b\u064f\u0648\u062b\u064e\u0629\u064c",
"\u0623\u064e\u0641\u064e\u0644\u064e\u0627 \u064a\u064e\u0646\u0652\u0638\u064f\u0631\u064f\u0648\u0646\u064e \u0625\u0650\u0644\u064e\u0649 \u0627\u0644\u0652\u0625\u0650\u0628\u0650\u0644\u0650 \u0643\u064e\u064a\u0652\u0641\u064e \u062e\u064f\u0644\u0650\u0642\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0644\u064e\u0649 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u0650 \u0643\u064e\u064a\u0652\u0641\u064e \u0631\u064f\u0641\u0650\u0639\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0644\u064e\u0649 \u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u0650 \u0643\u064e\u064a\u0652\u0641\u064e \u0646\u064f\u0635\u0650\u0628\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u0650 \u0643\u064e\u064a\u0652\u0641\u064e \u0633\u064f\u0637\u0650\u062d\u064e\u062a\u0652",
"\u0641\u064e\u0630\u064e\u0643\u0650\u0651\u0631\u0652 \u0625\u0650\u0646\u064e\u0651\u0645\u064e\u0627 \u0623\u064e\u0646\u0652\u062a\u064e \u0645\u064f\u0630\u064e\u0643\u0650\u0651\u0631\u064c",
"\u0644\u064e\u0633\u0652\u062a\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0628\u0650\u0645\u064f\u0635\u064e\u064a\u0652\u0637\u0650\u0631\u064d",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u062a\u064e\u0648\u064e\u0644\u064e\u0651\u0649\u0670 \u0648\u064e\u0643\u064e\u0641\u064e\u0631\u064e",
"\u0641\u064e\u064a\u064f\u0639\u064e\u0630\u0650\u0651\u0628\u064f\u0647\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0627\u0644\u0652\u0639\u064e\u0630\u064e\u0627\u0628\u064e \u0627\u0644\u0652\u0623\u064e\u0643\u0652\u0628\u064e\u0631\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0625\u0650\u0644\u064e\u064a\u0652\u0646\u064e\u0627 \u0625\u0650\u064a\u064e\u0627\u0628\u064e\u0647\u064f\u0645\u0652",
"\u062b\u064f\u0645\u064e\u0651 \u0625\u0650\u0646\u064e\u0651 \u0639\u064e\u0644\u064e\u064a\u0652\u0646\u064e\u0627 \u062d\u0650\u0633\u064e\u0627\u0628\u064e\u0647\u064f\u0645\u0652"]},
{"n":87,"id":"Al-A'la","ar":"\u0627\u0644\u0623\u0639\u0644\u0649","arti":"Yang Mahatinggi","g":5949,"a":[
"\u0633\u064e\u0628\u0650\u0651\u062d\u0650 \u0627\u0633\u0652\u0645\u064e \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0627\u0644\u0652\u0623\u064e\u0639\u0652\u0644\u064e\u0649",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u062e\u064e\u0644\u064e\u0642\u064e \u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0642\u064e\u062f\u064e\u0651\u0631\u064e \u0641\u064e\u0647\u064e\u062f\u064e\u0649\u0670",
"\u0648\u064e\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0623\u064e\u062e\u0652\u0631\u064e\u062c\u064e \u0627\u0644\u0652\u0645\u064e\u0631\u0652\u0639\u064e\u0649\u0670",
"\u0641\u064e\u062c\u064e\u0639\u064e\u0644\u064e\u0647\u064f \u063a\u064f\u062b\u064e\u0627\u0621\u064b \u0623\u064e\u062d\u0652\u0648\u064e\u0649\u0670",
"\u0633\u064e\u0646\u064f\u0642\u0652\u0631\u0650\u0626\u064f\u0643\u064e \u0641\u064e\u0644\u064e\u0627 \u062a\u064e\u0646\u0652\u0633\u064e\u0649\u0670",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u064e\u0627 \u0634\u064e\u0627\u0621\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u06da \u0625\u0650\u0646\u064e\u0651\u0647\u064f \u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f \u0627\u0644\u0652\u062c\u064e\u0647\u0652\u0631\u064e \u0648\u064e\u0645\u064e\u0627 \u064a\u064e\u062e\u0652\u0641\u064e\u0649\u0670",
"\u0648\u064e\u0646\u064f\u064a\u064e\u0633\u0650\u0651\u0631\u064f\u0643\u064e \u0644\u0650\u0644\u0652\u064a\u064f\u0633\u0652\u0631\u064e\u0649\u0670",
"\u0641\u064e\u0630\u064e\u0643\u0650\u0651\u0631\u0652 \u0625\u0650\u0646\u0652 \u0646\u064e\u0641\u064e\u0639\u064e\u062a\u0650 \u0627\u0644\u0630\u0650\u0651\u0643\u0652\u0631\u064e\u0649\u0670",
"\u0633\u064e\u064a\u064e\u0630\u064e\u0651\u0643\u064e\u0651\u0631\u064f \u0645\u064e\u0646\u0652 \u064a\u064e\u062e\u0652\u0634\u064e\u0649\u0670",
"\u0648\u064e\u064a\u064e\u062a\u064e\u062c\u064e\u0646\u064e\u0651\u0628\u064f\u0647\u064e\u0627 \u0627\u0644\u0652\u0623\u064e\u0634\u0652\u0642\u064e\u0649",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u064a\u064e\u0635\u0652\u0644\u064e\u0649 \u0627\u0644\u0646\u064e\u0651\u0627\u0631\u064e \u0627\u0644\u0652\u0643\u064f\u0628\u0652\u0631\u064e\u0649\u0670",
"\u062b\u064f\u0645\u064e\u0651 \u0644\u064e\u0627 \u064a\u064e\u0645\u064f\u0648\u062a\u064f \u0641\u0650\u064a\u0647\u064e\u0627 \u0648\u064e\u0644\u064e\u0627 \u064a\u064e\u062d\u0652\u064a\u064e\u0649\u0670",
"\u0642\u064e\u062f\u0652 \u0623\u064e\u0641\u0652\u0644\u064e\u062d\u064e \u0645\u064e\u0646\u0652 \u062a\u064e\u0632\u064e\u0643\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0630\u064e\u0643\u064e\u0631\u064e \u0627\u0633\u0652\u0645\u064e \u0631\u064e\u0628\u0650\u0651\u0647\u0650 \u0641\u064e\u0635\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0628\u064e\u0644\u0652 \u062a\u064f\u0624\u0652\u062b\u0650\u0631\u064f\u0648\u0646\u064e \u0627\u0644\u0652\u062d\u064e\u064a\u064e\u0627\u0629\u064e \u0627\u0644\u062f\u064f\u0651\u0646\u0652\u064a\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064f \u062e\u064e\u064a\u0652\u0631\u064c \u0648\u064e\u0623\u064e\u0628\u0652\u0642\u064e\u0649\u0670",
"\u0625\u0650\u0646\u064e\u0651 \u0647\u064e\u0670\u0630\u064e\u0627 \u0644\u064e\u0641\u0650\u064a \u0627\u0644\u0635\u064f\u0651\u062d\u064f\u0641\u0650 \u0627\u0644\u0652\u0623\u064f\u0648\u0644\u064e\u0649\u0670",
"\u0635\u064f\u062d\u064f\u0641\u0650 \u0625\u0650\u0628\u0652\u0631\u064e\u0627\u0647\u0650\u064a\u0645\u064e \u0648\u064e\u0645\u064f\u0648\u0633\u064e\u0649\u0670"]},
{"n":86,"id":"Ath-Thariq","ar":"\u0627\u0644\u0637\u0627\u0631\u0642","arti":"Yang Datang Malam Hari","g":5932,"a":[
"\u0648\u064e\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u0650 \u0648\u064e\u0627\u0644\u0637\u064e\u0651\u0627\u0631\u0650\u0642\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0627\u0644\u0637\u064e\u0651\u0627\u0631\u0650\u0642\u064f",
"\u0627\u0644\u0646\u064e\u0651\u062c\u0652\u0645\u064f \u0627\u0644\u062b\u064e\u0651\u0627\u0642\u0650\u0628\u064f",
"\u0625\u0650\u0646\u0652 \u0643\u064f\u0644\u064f\u0651 \u0646\u064e\u0641\u0652\u0633\u064d \u0644\u064e\u0645\u064e\u0651\u0627 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u064e\u0627 \u062d\u064e\u0627\u0641\u0650\u0638\u064c",
"\u0641\u064e\u0644\u0652\u064a\u064e\u0646\u0652\u0638\u064f\u0631\u0650 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0645\u0650\u0645\u064e\u0651 \u062e\u064f\u0644\u0650\u0642\u064e",
"\u062e\u064f\u0644\u0650\u0642\u064e \u0645\u0650\u0646\u0652 \u0645\u064e\u0627\u0621\u064d \u062f\u064e\u0627\u0641\u0650\u0642\u064d",
"\u064a\u064e\u062e\u0652\u0631\u064f\u062c\u064f \u0645\u0650\u0646\u0652 \u0628\u064e\u064a\u0652\u0646\u0650 \u0627\u0644\u0635\u064f\u0651\u0644\u0652\u0628\u0650 \u0648\u064e\u0627\u0644\u062a\u064e\u0651\u0631\u064e\u0627\u0626\u0650\u0628\u0650",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0639\u064e\u0644\u064e\u0649\u0670 \u0631\u064e\u062c\u0652\u0639\u0650\u0647\u0650 \u0644\u064e\u0642\u064e\u0627\u062f\u0650\u0631\u064c",
"\u064a\u064e\u0648\u0652\u0645\u064e \u062a\u064f\u0628\u0652\u0644\u064e\u0649 \u0627\u0644\u0633\u064e\u0651\u0631\u064e\u0627\u0626\u0650\u0631\u064f",
"\u0641\u064e\u0645\u064e\u0627 \u0644\u064e\u0647\u064f \u0645\u0650\u0646\u0652 \u0642\u064f\u0648\u064e\u0651\u0629\u064d \u0648\u064e\u0644\u064e\u0627 \u0646\u064e\u0627\u0635\u0650\u0631\u064d",
"\u0648\u064e\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u0650 \u0630\u064e\u0627\u062a\u0650 \u0627\u0644\u0631\u064e\u0651\u062c\u0652\u0639\u0650",
"\u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u0650 \u0630\u064e\u0627\u062a\u0650 \u0627\u0644\u0635\u064e\u0651\u062f\u0652\u0639\u0650",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0644\u064e\u0642\u064e\u0648\u0652\u0644\u064c \u0641\u064e\u0635\u0652\u0644\u064c",
"\u0648\u064e\u0645\u064e\u0627 \u0647\u064f\u0648\u064e \u0628\u0650\u0627\u0644\u0652\u0647\u064e\u0632\u0652\u0644\u0650",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u064a\u064e\u0643\u0650\u064a\u062f\u064f\u0648\u0646\u064e \u0643\u064e\u064a\u0652\u062f\u064b\u0627",
"\u0648\u064e\u0623\u064e\u0643\u0650\u064a\u062f\u064f \u0643\u064e\u064a\u0652\u062f\u064b\u0627",
"\u0641\u064e\u0645\u064e\u0647\u0650\u0651\u0644\u0650 \u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u0650\u064a\u0646\u064e \u0623\u064e\u0645\u0652\u0647\u0650\u0644\u0652\u0647\u064f\u0645\u0652 \u0631\u064f\u0648\u064e\u064a\u0652\u062f\u064b\u0627"]},
{"n":85,"id":"Al-Buruj","ar":"\u0627\u0644\u0628\u0631\u0648\u062c","arti":"Gugusan Bintang","g":5910,"a":[
"\u0648\u064e\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u0650 \u0630\u064e\u0627\u062a\u0650 \u0627\u0644\u0652\u0628\u064f\u0631\u064f\u0648\u062c\u0650",
"\u0648\u064e\u0627\u0644\u0652\u064a\u064e\u0648\u0652\u0645\u0650 \u0627\u0644\u0652\u0645\u064e\u0648\u0652\u0639\u064f\u0648\u062f\u0650",
"\u0648\u064e\u0634\u064e\u0627\u0647\u0650\u062f\u064d \u0648\u064e\u0645\u064e\u0634\u0652\u0647\u064f\u0648\u062f\u064d",
"\u0642\u064f\u062a\u0650\u0644\u064e \u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u064f \u0627\u0644\u0652\u0623\u064f\u062e\u0652\u062f\u064f\u0648\u062f\u0650",
"\u0627\u0644\u0646\u064e\u0651\u0627\u0631\u0650 \u0630\u064e\u0627\u062a\u0650 \u0627\u0644\u0652\u0648\u064e\u0642\u064f\u0648\u062f\u0650",
"\u0625\u0650\u0630\u0652 \u0647\u064f\u0645\u0652 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u064e\u0627 \u0642\u064f\u0639\u064f\u0648\u062f\u064c",
"\u0648\u064e\u0647\u064f\u0645\u0652 \u0639\u064e\u0644\u064e\u0649\u0670 \u0645\u064e\u0627 \u064a\u064e\u0641\u0652\u0639\u064e\u0644\u064f\u0648\u0646\u064e \u0628\u0650\u0627\u0644\u0652\u0645\u064f\u0624\u0652\u0645\u0650\u0646\u0650\u064a\u0646\u064e \u0634\u064f\u0647\u064f\u0648\u062f\u064c",
"\u0648\u064e\u0645\u064e\u0627 \u0646\u064e\u0642\u064e\u0645\u064f\u0648\u0627 \u0645\u0650\u0646\u0652\u0647\u064f\u0645\u0652 \u0625\u0650\u0644\u064e\u0651\u0627 \u0623\u064e\u0646\u0652 \u064a\u064f\u0624\u0652\u0645\u0650\u0646\u064f\u0648\u0627 \u0628\u0650\u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0627\u0644\u0652\u0639\u064e\u0632\u0650\u064a\u0632\u0650 \u0627\u0644\u0652\u062d\u064e\u0645\u0650\u064a\u062f\u0650",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0644\u064e\u0647\u064f \u0645\u064f\u0644\u0652\u0643\u064f \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0648\u064e\u0627\u062a\u0650 \u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u0650 \u06da \u0648\u064e\u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0639\u064e\u0644\u064e\u0649\u0670 \u0643\u064f\u0644\u0650\u0651 \u0634\u064e\u064a\u0652\u0621\u064d \u0634\u064e\u0647\u0650\u064a\u062f\u064c",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0641\u064e\u062a\u064e\u0646\u064f\u0648\u0627 \u0627\u0644\u0652\u0645\u064f\u0624\u0652\u0645\u0650\u0646\u0650\u064a\u0646\u064e \u0648\u064e\u0627\u0644\u0652\u0645\u064f\u0624\u0652\u0645\u0650\u0646\u064e\u0627\u062a\u0650 \u062b\u064f\u0645\u064e\u0651 \u0644\u064e\u0645\u0652 \u064a\u064e\u062a\u064f\u0648\u0628\u064f\u0648\u0627 \u0641\u064e\u0644\u064e\u0647\u064f\u0645\u0652 \u0639\u064e\u0630\u064e\u0627\u0628\u064f \u062c\u064e\u0647\u064e\u0646\u064e\u0651\u0645\u064e \u0648\u064e\u0644\u064e\u0647\u064f\u0645\u0652 \u0639\u064e\u0630\u064e\u0627\u0628\u064f \u0627\u0644\u0652\u062d\u064e\u0631\u0650\u064a\u0642\u0650",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0648\u064e\u0639\u064e\u0645\u0650\u0644\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u0627\u0644\u0650\u062d\u064e\u0627\u062a\u0650 \u0644\u064e\u0647\u064f\u0645\u0652 \u062c\u064e\u0646\u064e\u0651\u0627\u062a\u064c \u062a\u064e\u062c\u0652\u0631\u0650\u064a \u0645\u0650\u0646\u0652 \u062a\u064e\u062d\u0652\u062a\u0650\u0647\u064e\u0627 \u0627\u0644\u0652\u0623\u064e\u0646\u0652\u0647\u064e\u0627\u0631\u064f \u06da \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0627\u0644\u0652\u0641\u064e\u0648\u0652\u0632\u064f \u0627\u0644\u0652\u0643\u064e\u0628\u0650\u064a\u0631\u064f",
"\u0625\u0650\u0646\u064e\u0651 \u0628\u064e\u0637\u0652\u0634\u064e \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0644\u064e\u0634\u064e\u062f\u0650\u064a\u062f\u064c",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0647\u064f\u0648\u064e \u064a\u064f\u0628\u0652\u062f\u0650\u0626\u064f \u0648\u064e\u064a\u064f\u0639\u0650\u064a\u062f\u064f",
"\u0648\u064e\u0647\u064f\u0648\u064e \u0627\u0644\u0652\u063a\u064e\u0641\u064f\u0648\u0631\u064f \u0627\u0644\u0652\u0648\u064e\u062f\u064f\u0648\u062f\u064f",
"\u0630\u064f\u0648 \u0627\u0644\u0652\u0639\u064e\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0645\u064e\u062c\u0650\u064a\u062f\u064f",
"\u0641\u064e\u0639\u064e\u0651\u0627\u0644\u064c \u0644\u0650\u0645\u064e\u0627 \u064a\u064f\u0631\u0650\u064a\u062f\u064f",
"\u0647\u064e\u0644\u0652 \u0623\u064e\u062a\u064e\u0627\u0643\u064e \u062d\u064e\u062f\u0650\u064a\u062b\u064f \u0627\u0644\u0652\u062c\u064f\u0646\u064f\u0648\u062f\u0650",
"\u0641\u0650\u0631\u0652\u0639\u064e\u0648\u0652\u0646\u064e \u0648\u064e\u062b\u064e\u0645\u064f\u0648\u062f\u064e",
"\u0628\u064e\u0644\u0650 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627 \u0641\u0650\u064a \u062a\u064e\u0643\u0652\u0630\u0650\u064a\u0628\u064d",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0645\u0650\u0646\u0652 \u0648\u064e\u0631\u064e\u0627\u0626\u0650\u0647\u0650\u0645\u0652 \u0645\u064f\u062d\u0650\u064a\u0637\u064c",
"\u0628\u064e\u0644\u0652 \u0647\u064f\u0648\u064e \u0642\u064f\u0631\u0652\u0622\u0646\u064c \u0645\u064e\u062c\u0650\u064a\u062f\u064c",
"\u0641\u0650\u064a \u0644\u064e\u0648\u0652\u062d\u064d \u0645\u064e\u062d\u0652\u0641\u064f\u0648\u0638\u064d"]},
{"n":84,"id":"Al-Insyiqaq","ar":"\u0627\u0644\u0627\u0646\u0634\u0642\u0627\u0642","arti":"Terbelah","g":5885,"a":[
"\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f \u0627\u0646\u0652\u0634\u064e\u0642\u064e\u0651\u062a\u0652",
"\u0648\u064e\u0623\u064e\u0630\u0650\u0646\u064e\u062a\u0652 \u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0647\u064e\u0627 \u0648\u064e\u062d\u064f\u0642\u064e\u0651\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064f \u0645\u064f\u062f\u064e\u0651\u062a\u0652",
"\u0648\u064e\u0623\u064e\u0644\u0652\u0642\u064e\u062a\u0652 \u0645\u064e\u0627 \u0641\u0650\u064a\u0647\u064e\u0627 \u0648\u064e\u062a\u064e\u062e\u064e\u0644\u064e\u0651\u062a\u0652",
"\u0648\u064e\u0623\u064e\u0630\u0650\u0646\u064e\u062a\u0652 \u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0647\u064e\u0627 \u0648\u064e\u062d\u064f\u0642\u064e\u0651\u062a\u0652",
"\u064a\u064e\u0627 \u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0625\u0650\u0646\u064e\u0651\u0643\u064e \u0643\u064e\u0627\u062f\u0650\u062d\u064c \u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0643\u064e\u062f\u0652\u062d\u064b\u0627 \u0641\u064e\u0645\u064f\u0644\u064e\u0627\u0642\u0650\u064a\u0647\u0650",
"\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u0623\u064f\u0648\u062a\u0650\u064a\u064e \u0643\u0650\u062a\u064e\u0627\u0628\u064e\u0647\u064f \u0628\u0650\u064a\u064e\u0645\u0650\u064a\u0646\u0650\u0647\u0650",
"\u0641\u064e\u0633\u064e\u0648\u0652\u0641\u064e \u064a\u064f\u062d\u064e\u0627\u0633\u064e\u0628\u064f \u062d\u0650\u0633\u064e\u0627\u0628\u064b\u0627 \u064a\u064e\u0633\u0650\u064a\u0631\u064b\u0627",
"\u0648\u064e\u064a\u064e\u0646\u0652\u0642\u064e\u0644\u0650\u0628\u064f \u0625\u0650\u0644\u064e\u0649\u0670 \u0623\u064e\u0647\u0652\u0644\u0650\u0647\u0650 \u0645\u064e\u0633\u0652\u0631\u064f\u0648\u0631\u064b\u0627",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u0623\u064f\u0648\u062a\u0650\u064a\u064e \u0643\u0650\u062a\u064e\u0627\u0628\u064e\u0647\u064f \u0648\u064e\u0631\u064e\u0627\u0621\u064e \u0638\u064e\u0647\u0652\u0631\u0650\u0647\u0650",
"\u0641\u064e\u0633\u064e\u0648\u0652\u0641\u064e \u064a\u064e\u062f\u0652\u0639\u064f\u0648 \u062b\u064f\u0628\u064f\u0648\u0631\u064b\u0627",
"\u0648\u064e\u064a\u064e\u0635\u0652\u0644\u064e\u0649\u0670 \u0633\u064e\u0639\u0650\u064a\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0643\u064e\u0627\u0646\u064e \u0641\u0650\u064a \u0623\u064e\u0647\u0652\u0644\u0650\u0647\u0650 \u0645\u064e\u0633\u0652\u0631\u064f\u0648\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0638\u064e\u0646\u064e\u0651 \u0623\u064e\u0646\u0652 \u0644\u064e\u0646\u0652 \u064a\u064e\u062d\u064f\u0648\u0631\u064e",
"\u0628\u064e\u0644\u064e\u0649\u0670 \u0625\u0650\u0646\u064e\u0651 \u0631\u064e\u0628\u064e\u0651\u0647\u064f \u0643\u064e\u0627\u0646\u064e \u0628\u0650\u0647\u0650 \u0628\u064e\u0635\u0650\u064a\u0631\u064b\u0627",
"\u0641\u064e\u0644\u064e\u0627 \u0623\u064f\u0642\u0652\u0633\u0650\u0645\u064f \u0628\u0650\u0627\u0644\u0634\u064e\u0651\u0641\u064e\u0642\u0650",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0648\u064e\u0645\u064e\u0627 \u0648\u064e\u0633\u064e\u0642\u064e",
"\u0648\u064e\u0627\u0644\u0652\u0642\u064e\u0645\u064e\u0631\u0650 \u0625\u0650\u0630\u064e\u0627 \u0627\u062a\u064e\u0651\u0633\u064e\u0642\u064e",
"\u0644\u064e\u062a\u064e\u0631\u0652\u0643\u064e\u0628\u064f\u0646\u064e\u0651 \u0637\u064e\u0628\u064e\u0642\u064b\u0627 \u0639\u064e\u0646\u0652 \u0637\u064e\u0628\u064e\u0642\u064d",
"\u0641\u064e\u0645\u064e\u0627 \u0644\u064e\u0647\u064f\u0645\u0652 \u0644\u064e\u0627 \u064a\u064f\u0624\u0652\u0645\u0650\u0646\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0642\u064f\u0631\u0650\u0626\u064e \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u064f \u0627\u0644\u0652\u0642\u064f\u0631\u0652\u0622\u0646\u064f \u0644\u064e\u0627 \u064a\u064e\u0633\u0652\u062c\u064f\u062f\u064f\u0648\u0646\u064e",
"\u0628\u064e\u0644\u0650 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627 \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0623\u064e\u0639\u0652\u0644\u064e\u0645\u064f \u0628\u0650\u0645\u064e\u0627 \u064a\u064f\u0648\u0639\u064f\u0648\u0646\u064e",
"\u0641\u064e\u0628\u064e\u0634\u0650\u0651\u0631\u0652\u0647\u064f\u0645\u0652 \u0628\u0650\u0639\u064e\u0630\u064e\u0627\u0628\u064d \u0623\u064e\u0644\u0650\u064a\u0645\u064d",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0648\u064e\u0639\u064e\u0645\u0650\u0644\u064f\u0648\u0627 \u0627\u0644\u0635\u064e\u0651\u0627\u0644\u0650\u062d\u064e\u0627\u062a\u0650 \u0644\u064e\u0647\u064f\u0645\u0652 \u0623\u064e\u062c\u0652\u0631\u064c \u063a\u064e\u064a\u0652\u0631\u064f \u0645\u064e\u0645\u0652\u0646\u064f\u0648\u0646\u064d"]},
{"n":83,"id":"Al-Muthaffifin","ar":"\u0627\u0644\u0645\u0637\u0641\u0641\u064a\u0646","arti":"Orang yang Curang","g":5849,"a":[
"\u0648\u064e\u064a\u0652\u0644\u064c \u0644\u0650\u0644\u0652\u0645\u064f\u0637\u064e\u0641\u0650\u0651\u0641\u0650\u064a\u0646\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0625\u0650\u0630\u064e\u0627 \u0627\u0643\u0652\u062a\u064e\u0627\u0644\u064f\u0648\u0627 \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650 \u064a\u064e\u0633\u0652\u062a\u064e\u0648\u0652\u0641\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0643\u064e\u0627\u0644\u064f\u0648\u0647\u064f\u0645\u0652 \u0623\u064e\u0648\u0652 \u0648\u064e\u0632\u064e\u0646\u064f\u0648\u0647\u064f\u0645\u0652 \u064a\u064f\u062e\u0652\u0633\u0650\u0631\u064f\u0648\u0646\u064e",
"\u0623\u064e\u0644\u064e\u0627 \u064a\u064e\u0638\u064f\u0646\u064f\u0651 \u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e \u0623\u064e\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u0645\u064e\u0628\u0652\u0639\u064f\u0648\u062b\u064f\u0648\u0646\u064e",
"\u0644\u0650\u064a\u064e\u0648\u0652\u0645\u064d \u0639\u064e\u0638\u0650\u064a\u0645\u064d",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0642\u064f\u0648\u0645\u064f \u0627\u0644\u0646\u064e\u0651\u0627\u0633\u064f \u0644\u0650\u0631\u064e\u0628\u0650\u0651 \u0627\u0644\u0652\u0639\u064e\u0627\u0644\u064e\u0645\u0650\u064a\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651 \u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0627\u0644\u0652\u0641\u064f\u062c\u064e\u0651\u0627\u0631\u0650 \u0644\u064e\u0641\u0650\u064a \u0633\u0650\u062c\u0650\u0651\u064a\u0646\u064d",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0633\u0650\u062c\u0650\u0651\u064a\u0646\u064c",
"\u0643\u0650\u062a\u064e\u0627\u0628\u064c \u0645\u064e\u0631\u0652\u0642\u064f\u0648\u0645\u064c",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e \u0628\u0650\u064a\u064e\u0648\u0652\u0645\u0650 \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f \u0628\u0650\u0647\u0650 \u0625\u0650\u0644\u064e\u0651\u0627 \u0643\u064f\u0644\u064f\u0651 \u0645\u064f\u0639\u0652\u062a\u064e\u062f\u064d \u0623\u064e\u062b\u0650\u064a\u0645\u064d",
"\u0625\u0650\u0630\u064e\u0627 \u062a\u064f\u062a\u0652\u0644\u064e\u0649\u0670 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650 \u0622\u064a\u064e\u0627\u062a\u064f\u0646\u064e\u0627 \u0642\u064e\u0627\u0644\u064e \u0623\u064e\u0633\u064e\u0627\u0637\u0650\u064a\u0631\u064f \u0627\u0644\u0652\u0623\u064e\u0648\u064e\u0651\u0644\u0650\u064a\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u06d6 \u0628\u064e\u0644\u0652 \u06dc \u0631\u064e\u0627\u0646\u064e \u0639\u064e\u0644\u064e\u0649\u0670 \u0642\u064f\u0644\u064f\u0648\u0628\u0650\u0647\u0650\u0645\u0652 \u0645\u064e\u0627 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u064a\u064e\u0643\u0652\u0633\u0650\u0628\u064f\u0648\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u0639\u064e\u0646\u0652 \u0631\u064e\u0628\u0650\u0651\u0647\u0650\u0645\u0652 \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u064e\u0645\u064e\u062d\u0652\u062c\u064f\u0648\u0628\u064f\u0648\u0646\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u0644\u064e\u0635\u064e\u0627\u0644\u064f\u0648 \u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u0650",
"\u062b\u064f\u0645\u064e\u0651 \u064a\u064f\u0642\u064e\u0627\u0644\u064f \u0647\u064e\u0670\u0630\u064e\u0627 \u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0643\u064f\u0646\u0652\u062a\u064f\u0645\u0652 \u0628\u0650\u0647\u0650 \u062a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651 \u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u0650 \u0644\u064e\u0641\u0650\u064a \u0639\u0650\u0644\u0650\u0651\u064a\u0650\u0651\u064a\u0646\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0639\u0650\u0644\u0650\u0651\u064a\u064f\u0651\u0648\u0646\u064e",
"\u0643\u0650\u062a\u064e\u0627\u0628\u064c \u0645\u064e\u0631\u0652\u0642\u064f\u0648\u0645\u064c",
"\u064a\u064e\u0634\u0652\u0647\u064e\u062f\u064f\u0647\u064f \u0627\u0644\u0652\u0645\u064f\u0642\u064e\u0631\u064e\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u064e \u0644\u064e\u0641\u0650\u064a \u0646\u064e\u0639\u0650\u064a\u0645\u064d",
"\u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0631\u064e\u0627\u0626\u0650\u0643\u0650 \u064a\u064e\u0646\u0652\u0638\u064f\u0631\u064f\u0648\u0646\u064e",
"\u062a\u064e\u0639\u0652\u0631\u0650\u0641\u064f \u0641\u0650\u064a \u0648\u064f\u062c\u064f\u0648\u0647\u0650\u0647\u0650\u0645\u0652 \u0646\u064e\u0636\u0652\u0631\u064e\u0629\u064e \u0627\u0644\u0646\u064e\u0651\u0639\u0650\u064a\u0645\u0650",
"\u064a\u064f\u0633\u0652\u0642\u064e\u0648\u0652\u0646\u064e \u0645\u0650\u0646\u0652 \u0631\u064e\u062d\u0650\u064a\u0642\u064d \u0645\u064e\u062e\u0652\u062a\u064f\u0648\u0645\u064d",
"\u062e\u0650\u062a\u064e\u0627\u0645\u064f\u0647\u064f \u0645\u0650\u0633\u0652\u0643\u064c \u06da \u0648\u064e\u0641\u0650\u064a \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0641\u064e\u0644\u0652\u064a\u064e\u062a\u064e\u0646\u064e\u0627\u0641\u064e\u0633\u0650 \u0627\u0644\u0652\u0645\u064f\u062a\u064e\u0646\u064e\u0627\u0641\u0650\u0633\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0645\u0650\u0632\u064e\u0627\u062c\u064f\u0647\u064f \u0645\u0650\u0646\u0652 \u062a\u064e\u0633\u0652\u0646\u0650\u064a\u0645\u064d",
"\u0639\u064e\u064a\u0652\u0646\u064b\u0627 \u064a\u064e\u0634\u0652\u0631\u064e\u0628\u064f \u0628\u0650\u0647\u064e\u0627 \u0627\u0644\u0652\u0645\u064f\u0642\u064e\u0631\u064e\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0623\u064e\u062c\u0652\u0631\u064e\u0645\u064f\u0648\u0627 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u0645\u0650\u0646\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u064a\u064e\u0636\u0652\u062d\u064e\u0643\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0645\u064e\u0631\u064f\u0651\u0648\u0627 \u0628\u0650\u0647\u0650\u0645\u0652 \u064a\u064e\u062a\u064e\u063a\u064e\u0627\u0645\u064e\u0632\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0646\u0652\u0642\u064e\u0644\u064e\u0628\u064f\u0648\u0627 \u0625\u0650\u0644\u064e\u0649\u0670 \u0623\u064e\u0647\u0652\u0644\u0650\u0647\u0650\u0645\u064f \u0627\u0646\u0652\u0642\u064e\u0644\u064e\u0628\u064f\u0648\u0627 \u0641\u064e\u0643\u0650\u0647\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0631\u064e\u0623\u064e\u0648\u0652\u0647\u064f\u0645\u0652 \u0642\u064e\u0627\u0644\u064f\u0648\u0627 \u0625\u0650\u0646\u064e\u0651 \u0647\u064e\u0670\u0624\u064f\u0644\u064e\u0627\u0621\u0650 \u0644\u064e\u0636\u064e\u0627\u0644\u064f\u0651\u0648\u0646\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064f\u0631\u0652\u0633\u0650\u0644\u064f\u0648\u0627 \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u062d\u064e\u0627\u0641\u0650\u0638\u0650\u064a\u0646\u064e",
"\u0641\u064e\u0627\u0644\u0652\u064a\u064e\u0648\u0652\u0645\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0645\u0650\u0646\u064e \u0627\u0644\u0652\u0643\u064f\u0641\u064e\u0651\u0627\u0631\u0650 \u064a\u064e\u0636\u0652\u062d\u064e\u0643\u064f\u0648\u0646\u064e",
"\u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0631\u064e\u0627\u0626\u0650\u0643\u0650 \u064a\u064e\u0646\u0652\u0638\u064f\u0631\u064f\u0648\u0646\u064e",
"\u0647\u064e\u0644\u0652 \u062b\u064f\u0648\u0650\u0651\u0628\u064e \u0627\u0644\u0652\u0643\u064f\u0641\u064e\u0651\u0627\u0631\u064f \u0645\u064e\u0627 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u064a\u064e\u0641\u0652\u0639\u064e\u0644\u064f\u0648\u0646\u064e"]},
{"n":82,"id":"Al-Infithar","ar":"\u0627\u0644\u0627\u0646\u0641\u0637\u0627\u0631","arti":"Terbelah","g":5830,"a":[
"\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f \u0627\u0646\u0652\u0641\u064e\u0637\u064e\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0643\u064e\u0648\u064e\u0627\u0643\u0650\u0628\u064f \u0627\u0646\u0652\u062a\u064e\u062b\u064e\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0628\u0650\u062d\u064e\u0627\u0631\u064f \u0641\u064f\u062c\u0650\u0651\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0642\u064f\u0628\u064f\u0648\u0631\u064f \u0628\u064f\u0639\u0652\u062b\u0650\u0631\u064e\u062a\u0652",
"\u0639\u064e\u0644\u0650\u0645\u064e\u062a\u0652 \u0646\u064e\u0641\u0652\u0633\u064c \u0645\u064e\u0627 \u0642\u064e\u062f\u064e\u0651\u0645\u064e\u062a\u0652 \u0648\u064e\u0623\u064e\u062e\u064e\u0651\u0631\u064e\u062a\u0652",
"\u064a\u064e\u0627 \u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0645\u064e\u0627 \u063a\u064e\u0631\u064e\u0651\u0643\u064e \u0628\u0650\u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0627\u0644\u0652\u0643\u064e\u0631\u0650\u064a\u0645\u0650",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u062e\u064e\u0644\u064e\u0642\u064e\u0643\u064e \u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0627\u0643\u064e \u0641\u064e\u0639\u064e\u062f\u064e\u0644\u064e\u0643\u064e",
"\u0641\u0650\u064a \u0623\u064e\u064a\u0650\u0651 \u0635\u064f\u0648\u0631\u064e\u0629\u064d \u0645\u064e\u0627 \u0634\u064e\u0627\u0621\u064e \u0631\u064e\u0643\u064e\u0651\u0628\u064e\u0643\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0628\u064e\u0644\u0652 \u062a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e \u0628\u0650\u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u0648\u064e\u0625\u0650\u0646\u064e\u0651 \u0639\u064e\u0644\u064e\u064a\u0652\u0643\u064f\u0645\u0652 \u0644\u064e\u062d\u064e\u0627\u0641\u0650\u0638\u0650\u064a\u0646\u064e",
"\u0643\u0650\u0631\u064e\u0627\u0645\u064b\u0627 \u0643\u064e\u0627\u062a\u0650\u0628\u0650\u064a\u0646\u064e",
"\u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e \u0645\u064e\u0627 \u062a\u064e\u0641\u0652\u0639\u064e\u0644\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u064e \u0644\u064e\u0641\u0650\u064a \u0646\u064e\u0639\u0650\u064a\u0645\u064d",
"\u0648\u064e\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0641\u064f\u062c\u064e\u0651\u0627\u0631\u064e \u0644\u064e\u0641\u0650\u064a \u062c\u064e\u062d\u0650\u064a\u0645\u064d",
"\u064a\u064e\u0635\u0652\u0644\u064e\u0648\u0652\u0646\u064e\u0647\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064e \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u0647\u064f\u0645\u0652 \u0639\u064e\u0646\u0652\u0647\u064e\u0627 \u0628\u0650\u063a\u064e\u0627\u0626\u0650\u0628\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u062b\u064f\u0645\u064e\u0651 \u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u064a\u064e\u0648\u0652\u0645\u064e \u0644\u064e\u0627 \u062a\u064e\u0645\u0652\u0644\u0650\u0643\u064f \u0646\u064e\u0641\u0652\u0633\u064c \u0644\u0650\u0646\u064e\u0641\u0652\u0633\u064d \u0634\u064e\u064a\u0652\u0626\u064b\u0627 \u06d6 \u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0645\u0652\u0631\u064f \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u064e\u0651\u0647\u0650"]},
{"n":81,"id":"At-Takwir","ar":"\u0627\u0644\u062a\u0643\u0648\u064a\u0631","arti":"Menggulung","g":5801,"a":[
"\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0634\u064e\u0651\u0645\u0652\u0633\u064f \u0643\u064f\u0648\u0650\u0651\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0646\u064f\u0651\u062c\u064f\u0648\u0645\u064f \u0627\u0646\u0652\u0643\u064e\u062f\u064e\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064f \u0633\u064f\u064a\u0650\u0651\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0639\u0650\u0634\u064e\u0627\u0631\u064f \u0639\u064f\u0637\u0650\u0651\u0644\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0648\u064f\u062d\u064f\u0648\u0634\u064f \u062d\u064f\u0634\u0650\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0628\u0650\u062d\u064e\u0627\u0631\u064f \u0633\u064f\u062c\u0650\u0651\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0646\u064f\u0651\u0641\u064f\u0648\u0633\u064f \u0632\u064f\u0648\u0650\u0651\u062c\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u0645\u064e\u0648\u0652\u0621\u064f\u0648\u062f\u064e\u0629\u064f \u0633\u064f\u0626\u0650\u0644\u064e\u062a\u0652",
"\u0628\u0650\u0623\u064e\u064a\u0650\u0651 \u0630\u064e\u0646\u0652\u0628\u064d \u0642\u064f\u062a\u0650\u0644\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0635\u064f\u0651\u062d\u064f\u0641\u064f \u0646\u064f\u0634\u0650\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f \u0643\u064f\u0634\u0650\u0637\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u064f \u0633\u064f\u0639\u0650\u0651\u0631\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u062c\u064e\u0646\u064e\u0651\u0629\u064f \u0623\u064f\u0632\u0652\u0644\u0650\u0641\u064e\u062a\u0652",
"\u0639\u064e\u0644\u0650\u0645\u064e\u062a\u0652 \u0646\u064e\u0641\u0652\u0633\u064c \u0645\u064e\u0627 \u0623\u064e\u062d\u0652\u0636\u064e\u0631\u064e\u062a\u0652",
"\u0641\u064e\u0644\u064e\u0627 \u0623\u064f\u0642\u0652\u0633\u0650\u0645\u064f \u0628\u0650\u0627\u0644\u0652\u062e\u064f\u0646\u064e\u0651\u0633\u0650",
"\u0627\u0644\u0652\u062c\u064e\u0648\u064e\u0627\u0631\u0650 \u0627\u0644\u0652\u0643\u064f\u0646\u064e\u0651\u0633\u0650",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0625\u0650\u0630\u064e\u0627 \u0639\u064e\u0633\u0652\u0639\u064e\u0633\u064e",
"\u0648\u064e\u0627\u0644\u0635\u064f\u0651\u0628\u0652\u062d\u0650 \u0625\u0650\u0630\u064e\u0627 \u062a\u064e\u0646\u064e\u0641\u064e\u0651\u0633\u064e",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0644\u064e\u0642\u064e\u0648\u0652\u0644\u064f \u0631\u064e\u0633\u064f\u0648\u0644\u064d \u0643\u064e\u0631\u0650\u064a\u0645\u064d",
"\u0630\u0650\u064a \u0642\u064f\u0648\u064e\u0651\u0629\u064d \u0639\u0650\u0646\u0652\u062f\u064e \u0630\u0650\u064a \u0627\u0644\u0652\u0639\u064e\u0631\u0652\u0634\u0650 \u0645\u064e\u0643\u0650\u064a\u0646\u064d",
"\u0645\u064f\u0637\u064e\u0627\u0639\u064d \u062b\u064e\u0645\u064e\u0651 \u0623\u064e\u0645\u0650\u064a\u0646\u064d",
"\u0648\u064e\u0645\u064e\u0627 \u0635\u064e\u0627\u062d\u0650\u0628\u064f\u0643\u064f\u0645\u0652 \u0628\u0650\u0645\u064e\u062c\u0652\u0646\u064f\u0648\u0646\u064d",
"\u0648\u064e\u0644\u064e\u0642\u064e\u062f\u0652 \u0631\u064e\u0622\u0647\u064f \u0628\u0650\u0627\u0644\u0652\u0623\u064f\u0641\u064f\u0642\u0650 \u0627\u0644\u0652\u0645\u064f\u0628\u0650\u064a\u0646\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u0647\u064f\u0648\u064e \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u063a\u064e\u064a\u0652\u0628\u0650 \u0628\u0650\u0636\u064e\u0646\u0650\u064a\u0646\u064d",
"\u0648\u064e\u0645\u064e\u0627 \u0647\u064f\u0648\u064e \u0628\u0650\u0642\u064e\u0648\u0652\u0644\u0650 \u0634\u064e\u064a\u0652\u0637\u064e\u0627\u0646\u064d \u0631\u064e\u062c\u0650\u064a\u0645\u064d",
"\u0641\u064e\u0623\u064e\u064a\u0652\u0646\u064e \u062a\u064e\u0630\u0652\u0647\u064e\u0628\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u0652 \u0647\u064f\u0648\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0630\u0650\u0643\u0652\u0631\u064c \u0644\u0650\u0644\u0652\u0639\u064e\u0627\u0644\u064e\u0645\u0650\u064a\u0646\u064e",
"\u0644\u0650\u0645\u064e\u0646\u0652 \u0634\u064e\u0627\u0621\u064e \u0645\u0650\u0646\u0652\u0643\u064f\u0645\u0652 \u0623\u064e\u0646\u0652 \u064a\u064e\u0633\u0652\u062a\u064e\u0642\u0650\u064a\u0645\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u062a\u064e\u0634\u064e\u0627\u0621\u064f\u0648\u0646\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0623\u064e\u0646\u0652 \u064a\u064e\u0634\u064e\u0627\u0621\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0631\u064e\u0628\u064f\u0651 \u0627\u0644\u0652\u0639\u064e\u0627\u0644\u064e\u0645\u0650\u064a\u0646\u064e"]},
{"n":80,"id":"'Abasa","ar":"\u0639\u0628\u0633","arti":"Bermuka Masam","g":5759,"a":[
"\u0639\u064e\u0628\u064e\u0633\u064e \u0648\u064e\u062a\u064e\u0648\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0623\u064e\u0646\u0652 \u062c\u064e\u0627\u0621\u064e\u0647\u064f \u0627\u0644\u0652\u0623\u064e\u0639\u0652\u0645\u064e\u0649\u0670",
"\u0648\u064e\u0645\u064e\u0627 \u064a\u064f\u062f\u0652\u0631\u0650\u064a\u0643\u064e \u0644\u064e\u0639\u064e\u0644\u064e\u0651\u0647\u064f \u064a\u064e\u0632\u064e\u0651\u0643\u064e\u0651\u0649\u0670",
"\u0623\u064e\u0648\u0652 \u064a\u064e\u0630\u064e\u0651\u0643\u064e\u0651\u0631\u064f \u0641\u064e\u062a\u064e\u0646\u0652\u0641\u064e\u0639\u064e\u0647\u064f \u0627\u0644\u0630\u0650\u0651\u0643\u0652\u0631\u064e\u0649\u0670",
"\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0650 \u0627\u0633\u0652\u062a\u064e\u063a\u0652\u0646\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0646\u0652\u062a\u064e \u0644\u064e\u0647\u064f \u062a\u064e\u0635\u064e\u062f\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0645\u064e\u0627 \u0639\u064e\u0644\u064e\u064a\u0652\u0643\u064e \u0623\u064e\u0644\u064e\u0651\u0627 \u064a\u064e\u0632\u064e\u0651\u0643\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u062c\u064e\u0627\u0621\u064e\u0643\u064e \u064a\u064e\u0633\u0652\u0639\u064e\u0649\u0670",
"\u0648\u064e\u0647\u064f\u0648\u064e \u064a\u064e\u062e\u0652\u0634\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0646\u0652\u062a\u064e \u0639\u064e\u0646\u0652\u0647\u064f \u062a\u064e\u0644\u064e\u0647\u064e\u0651\u0649\u0670",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651\u0647\u064e\u0627 \u062a\u064e\u0630\u0652\u0643\u0650\u0631\u064e\u0629\u064c",
"\u0641\u064e\u0645\u064e\u0646\u0652 \u0634\u064e\u0627\u0621\u064e \u0630\u064e\u0643\u064e\u0631\u064e\u0647\u064f",
"\u0641\u0650\u064a \u0635\u064f\u062d\u064f\u0641\u064d \u0645\u064f\u0643\u064e\u0631\u064e\u0651\u0645\u064e\u0629\u064d",
"\u0645\u064e\u0631\u0652\u0641\u064f\u0648\u0639\u064e\u0629\u064d \u0645\u064f\u0637\u064e\u0647\u064e\u0651\u0631\u064e\u0629\u064d",
"\u0628\u0650\u0623\u064e\u064a\u0652\u062f\u0650\u064a \u0633\u064e\u0641\u064e\u0631\u064e\u0629\u064d",
"\u0643\u0650\u0631\u064e\u0627\u0645\u064d \u0628\u064e\u0631\u064e\u0631\u064e\u0629\u064d",
"\u0642\u064f\u062a\u0650\u0644\u064e \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0645\u064e\u0627 \u0623\u064e\u0643\u0652\u0641\u064e\u0631\u064e\u0647\u064f",
"\u0645\u0650\u0646\u0652 \u0623\u064e\u064a\u0650\u0651 \u0634\u064e\u064a\u0652\u0621\u064d \u062e\u064e\u0644\u064e\u0642\u064e\u0647\u064f",
"\u0645\u0650\u0646\u0652 \u0646\u064f\u0637\u0652\u0641\u064e\u0629\u064d \u062e\u064e\u0644\u064e\u0642\u064e\u0647\u064f \u0641\u064e\u0642\u064e\u062f\u064e\u0651\u0631\u064e\u0647\u064f",
"\u062b\u064f\u0645\u064e\u0651 \u0627\u0644\u0633\u064e\u0651\u0628\u0650\u064a\u0644\u064e \u064a\u064e\u0633\u064e\u0651\u0631\u064e\u0647\u064f",
"\u062b\u064f\u0645\u064e\u0651 \u0623\u064e\u0645\u064e\u0627\u062a\u064e\u0647\u064f \u0641\u064e\u0623\u064e\u0642\u0652\u0628\u064e\u0631\u064e\u0647\u064f",
"\u062b\u064f\u0645\u064e\u0651 \u0625\u0650\u0630\u064e\u0627 \u0634\u064e\u0627\u0621\u064e \u0623\u064e\u0646\u0652\u0634\u064e\u0631\u064e\u0647\u064f",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0644\u064e\u0645\u064e\u0651\u0627 \u064a\u064e\u0642\u0652\u0636\u0650 \u0645\u064e\u0627 \u0623\u064e\u0645\u064e\u0631\u064e\u0647\u064f",
"\u0641\u064e\u0644\u0652\u064a\u064e\u0646\u0652\u0638\u064f\u0631\u0650 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0625\u0650\u0644\u064e\u0649\u0670 \u0637\u064e\u0639\u064e\u0627\u0645\u0650\u0647\u0650",
"\u0623\u064e\u0646\u064e\u0651\u0627 \u0635\u064e\u0628\u064e\u0628\u0652\u0646\u064e\u0627 \u0627\u0644\u0652\u0645\u064e\u0627\u0621\u064e \u0635\u064e\u0628\u064b\u0651\u0627",
"\u062b\u064f\u0645\u064e\u0651 \u0634\u064e\u0642\u064e\u0642\u0652\u0646\u064e\u0627 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064e \u0634\u064e\u0642\u064b\u0651\u0627",
"\u0641\u064e\u0623\u064e\u0646\u0652\u0628\u064e\u062a\u0652\u0646\u064e\u0627 \u0641\u0650\u064a\u0647\u064e\u0627 \u062d\u064e\u0628\u064b\u0651\u0627",
"\u0648\u064e\u0639\u0650\u0646\u064e\u0628\u064b\u0627 \u0648\u064e\u0642\u064e\u0636\u0652\u0628\u064b\u0627",
"\u0648\u064e\u0632\u064e\u064a\u0652\u062a\u064f\u0648\u0646\u064b\u0627 \u0648\u064e\u0646\u064e\u062e\u0652\u0644\u064b\u0627",
"\u0648\u064e\u062d\u064e\u062f\u064e\u0627\u0626\u0650\u0642\u064e \u063a\u064f\u0644\u0652\u0628\u064b\u0627",
"\u0648\u064e\u0641\u064e\u0627\u0643\u0650\u0647\u064e\u0629\u064b \u0648\u064e\u0623\u064e\u0628\u064b\u0651\u0627",
"\u0645\u064e\u062a\u064e\u0627\u0639\u064b\u0627 \u0644\u064e\u0643\u064f\u0645\u0652 \u0648\u064e\u0644\u0650\u0623\u064e\u0646\u0652\u0639\u064e\u0627\u0645\u0650\u0643\u064f\u0645\u0652",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u062c\u064e\u0627\u0621\u064e\u062a\u0650 \u0627\u0644\u0635\u064e\u0651\u0627\u062e\u064e\u0651\u0629\u064f",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0641\u0650\u0631\u064f\u0651 \u0627\u0644\u0652\u0645\u064e\u0631\u0652\u0621\u064f \u0645\u0650\u0646\u0652 \u0623\u064e\u062e\u0650\u064a\u0647\u0650",
"\u0648\u064e\u0623\u064f\u0645\u0650\u0651\u0647\u0650 \u0648\u064e\u0623\u064e\u0628\u0650\u064a\u0647\u0650",
"\u0648\u064e\u0635\u064e\u0627\u062d\u0650\u0628\u064e\u062a\u0650\u0647\u0650 \u0648\u064e\u0628\u064e\u0646\u0650\u064a\u0647\u0650",
"\u0644\u0650\u0643\u064f\u0644\u0650\u0651 \u0627\u0645\u0652\u0631\u0650\u0626\u064d \u0645\u0650\u0646\u0652\u0647\u064f\u0645\u0652 \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0634\u064e\u0623\u0652\u0646\u064c \u064a\u064f\u063a\u0652\u0646\u0650\u064a\u0647\u0650",
"\u0648\u064f\u062c\u064f\u0648\u0647\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0645\u064f\u0633\u0652\u0641\u0650\u0631\u064e\u0629\u064c",
"\u0636\u064e\u0627\u062d\u0650\u0643\u064e\u0629\u064c \u0645\u064f\u0633\u0652\u062a\u064e\u0628\u0652\u0634\u0650\u0631\u064e\u0629\u064c",
"\u0648\u064e\u0648\u064f\u062c\u064f\u0648\u0647\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u064e\u0627 \u063a\u064e\u0628\u064e\u0631\u064e\u0629\u064c",
"\u062a\u064e\u0631\u0652\u0647\u064e\u0642\u064f\u0647\u064e\u0627 \u0642\u064e\u062a\u064e\u0631\u064e\u0629\u064c",
"\u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e \u0647\u064f\u0645\u064f \u0627\u0644\u0652\u0643\u064e\u0641\u064e\u0631\u064e\u0629\u064f \u0627\u0644\u0652\u0641\u064e\u062c\u064e\u0631\u064e\u0629\u064f"]},
{"n":79,"id":"An-Nazi'at","ar":"\u0627\u0644\u0646\u0627\u0632\u0639\u0627\u062a","arti":"Yang Mencabut","g":5713,"a":[
"\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0627\u0632\u0650\u0639\u064e\u0627\u062a\u0650 \u063a\u064e\u0631\u0652\u0642\u064b\u0627",
"\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0627\u0634\u0650\u0637\u064e\u0627\u062a\u0650 \u0646\u064e\u0634\u0652\u0637\u064b\u0627",
"\u0648\u064e\u0627\u0644\u0633\u064e\u0651\u0627\u0628\u0650\u062d\u064e\u0627\u062a\u0650 \u0633\u064e\u0628\u0652\u062d\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0633\u064e\u0651\u0627\u0628\u0650\u0642\u064e\u0627\u062a\u0650 \u0633\u064e\u0628\u0652\u0642\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0652\u0645\u064f\u062f\u064e\u0628\u0650\u0651\u0631\u064e\u0627\u062a\u0650 \u0623\u064e\u0645\u0652\u0631\u064b\u0627",
"\u064a\u064e\u0648\u0652\u0645\u064e \u062a\u064e\u0631\u0652\u062c\u064f\u0641\u064f \u0627\u0644\u0631\u064e\u0651\u0627\u062c\u0650\u0641\u064e\u0629\u064f",
"\u062a\u064e\u062a\u0652\u0628\u064e\u0639\u064f\u0647\u064e\u0627 \u0627\u0644\u0631\u064e\u0651\u0627\u062f\u0650\u0641\u064e\u0629\u064f",
"\u0642\u064f\u0644\u064f\u0648\u0628\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0648\u064e\u0627\u062c\u0650\u0641\u064e\u0629\u064c",
"\u0623\u064e\u0628\u0652\u0635\u064e\u0627\u0631\u064f\u0647\u064e\u0627 \u062e\u064e\u0627\u0634\u0650\u0639\u064e\u0629\u064c",
"\u064a\u064e\u0642\u064f\u0648\u0644\u064f\u0648\u0646\u064e \u0623\u064e\u0625\u0650\u0646\u064e\u0651\u0627 \u0644\u064e\u0645\u064e\u0631\u0652\u062f\u064f\u0648\u062f\u064f\u0648\u0646\u064e \u0641\u0650\u064a \u0627\u0644\u0652\u062d\u064e\u0627\u0641\u0650\u0631\u064e\u0629\u0650",
"\u0623\u064e\u0625\u0650\u0630\u064e\u0627 \u0643\u064f\u0646\u064e\u0651\u0627 \u0639\u0650\u0638\u064e\u0627\u0645\u064b\u0627 \u0646\u064e\u062e\u0650\u0631\u064e\u0629\u064b",
"\u0642\u064e\u0627\u0644\u064f\u0648\u0627 \u062a\u0650\u0644\u0652\u0643\u064e \u0625\u0650\u0630\u064b\u0627 \u0643\u064e\u0631\u064e\u0651\u0629\u064c \u062e\u064e\u0627\u0633\u0650\u0631\u064e\u0629\u064c",
"\u0641\u064e\u0625\u0650\u0646\u064e\u0651\u0645\u064e\u0627 \u0647\u0650\u064a\u064e \u0632\u064e\u062c\u0652\u0631\u064e\u0629\u064c \u0648\u064e\u0627\u062d\u0650\u062f\u064e\u0629\u064c",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u0647\u064f\u0645\u0652 \u0628\u0650\u0627\u0644\u0633\u064e\u0651\u0627\u0647\u0650\u0631\u064e\u0629\u0650",
"\u0647\u064e\u0644\u0652 \u0623\u064e\u062a\u064e\u0627\u0643\u064e \u062d\u064e\u062f\u0650\u064a\u062b\u064f \u0645\u064f\u0648\u0633\u064e\u0649\u0670",
"\u0625\u0650\u0630\u0652 \u0646\u064e\u0627\u062f\u064e\u0627\u0647\u064f \u0631\u064e\u0628\u064f\u0651\u0647\u064f \u0628\u0650\u0627\u0644\u0652\u0648\u064e\u0627\u062f\u0650 \u0627\u0644\u0652\u0645\u064f\u0642\u064e\u062f\u064e\u0651\u0633\u0650 \u0637\u064f\u0648\u064b\u0649",
"\u0627\u0630\u0652\u0647\u064e\u0628\u0652 \u0625\u0650\u0644\u064e\u0649\u0670 \u0641\u0650\u0631\u0652\u0639\u064e\u0648\u0652\u0646\u064e \u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0637\u064e\u063a\u064e\u0649\u0670",
"\u0641\u064e\u0642\u064f\u0644\u0652 \u0647\u064e\u0644\u0652 \u0644\u064e\u0643\u064e \u0625\u0650\u0644\u064e\u0649\u0670 \u0623\u064e\u0646\u0652 \u062a\u064e\u0632\u064e\u0643\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0623\u064e\u0647\u0652\u062f\u0650\u064a\u064e\u0643\u064e \u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0641\u064e\u062a\u064e\u062e\u0652\u0634\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0631\u064e\u0627\u0647\u064f \u0627\u0644\u0652\u0622\u064a\u064e\u0629\u064e \u0627\u0644\u0652\u0643\u064f\u0628\u0652\u0631\u064e\u0649\u0670",
"\u0641\u064e\u0643\u064e\u0630\u064e\u0651\u0628\u064e \u0648\u064e\u0639\u064e\u0635\u064e\u0649\u0670",
"\u062b\u064f\u0645\u064e\u0651 \u0623\u064e\u062f\u0652\u0628\u064e\u0631\u064e \u064a\u064e\u0633\u0652\u0639\u064e\u0649\u0670",
"\u0641\u064e\u062d\u064e\u0634\u064e\u0631\u064e \u0641\u064e\u0646\u064e\u0627\u062f\u064e\u0649\u0670",
"\u0641\u064e\u0642\u064e\u0627\u0644\u064e \u0623\u064e\u0646\u064e\u0627 \u0631\u064e\u0628\u064f\u0651\u0643\u064f\u0645\u064f \u0627\u0644\u0652\u0623\u064e\u0639\u0652\u0644\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u062e\u064e\u0630\u064e\u0647\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0646\u064e\u0643\u064e\u0627\u0644\u064e \u0627\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u0650 \u0648\u064e\u0627\u0644\u0652\u0623\u064f\u0648\u0644\u064e\u0649\u0670",
"\u0625\u0650\u0646\u064e\u0651 \u0641\u0650\u064a \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0644\u064e\u0639\u0650\u0628\u0652\u0631\u064e\u0629\u064b \u0644\u0650\u0645\u064e\u0646\u0652 \u064a\u064e\u062e\u0652\u0634\u064e\u0649\u0670",
"\u0623\u064e\u0623\u064e\u0646\u0652\u062a\u064f\u0645\u0652 \u0623\u064e\u0634\u064e\u062f\u064f\u0651 \u062e\u064e\u0644\u0652\u0642\u064b\u0627 \u0623\u064e\u0645\u0650 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f \u06da \u0628\u064e\u0646\u064e\u0627\u0647\u064e\u0627",
"\u0631\u064e\u0641\u064e\u0639\u064e \u0633\u064e\u0645\u0652\u0643\u064e\u0647\u064e\u0627 \u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0623\u064e\u063a\u0652\u0637\u064e\u0634\u064e \u0644\u064e\u064a\u0652\u0644\u064e\u0647\u064e\u0627 \u0648\u064e\u0623\u064e\u062e\u0652\u0631\u064e\u062c\u064e \u0636\u064f\u062d\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064e \u0628\u064e\u0639\u0652\u062f\u064e \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u062f\u064e\u062d\u064e\u0627\u0647\u064e\u0627",
"\u0623\u064e\u062e\u0652\u0631\u064e\u062c\u064e \u0645\u0650\u0646\u0652\u0647\u064e\u0627 \u0645\u064e\u0627\u0621\u064e\u0647\u064e\u0627 \u0648\u064e\u0645\u064e\u0631\u0652\u0639\u064e\u0627\u0647\u064e\u0627",
"\u0648\u064e\u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064e \u0623\u064e\u0631\u0652\u0633\u064e\u0627\u0647\u064e\u0627",
"\u0645\u064e\u062a\u064e\u0627\u0639\u064b\u0627 \u0644\u064e\u0643\u064f\u0645\u0652 \u0648\u064e\u0644\u0650\u0623\u064e\u0646\u0652\u0639\u064e\u0627\u0645\u0650\u0643\u064f\u0645\u0652",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u062c\u064e\u0627\u0621\u064e\u062a\u0650 \u0627\u0644\u0637\u064e\u0651\u0627\u0645\u064e\u0651\u0629\u064f \u0627\u0644\u0652\u0643\u064f\u0628\u0652\u0631\u064e\u0649\u0670",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u062a\u064e\u0630\u064e\u0643\u064e\u0651\u0631\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0645\u064e\u0627 \u0633\u064e\u0639\u064e\u0649\u0670",
"\u0648\u064e\u0628\u064f\u0631\u0650\u0651\u0632\u064e\u062a\u0650 \u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u064f \u0644\u0650\u0645\u064e\u0646\u0652 \u064a\u064e\u0631\u064e\u0649\u0670",
"\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u0637\u064e\u063a\u064e\u0649\u0670",
"\u0648\u064e\u0622\u062b\u064e\u0631\u064e \u0627\u0644\u0652\u062d\u064e\u064a\u064e\u0627\u0629\u064e \u0627\u0644\u062f\u064f\u0651\u0646\u0652\u064a\u064e\u0627",
"\u0641\u064e\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u064e \u0647\u0650\u064a\u064e \u0627\u0644\u0652\u0645\u064e\u0623\u0652\u0648\u064e\u0649\u0670",
"\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u062e\u064e\u0627\u0641\u064e \u0645\u064e\u0642\u064e\u0627\u0645\u064e \u0631\u064e\u0628\u0650\u0651\u0647\u0650 \u0648\u064e\u0646\u064e\u0647\u064e\u0649 \u0627\u0644\u0646\u064e\u0651\u0641\u0652\u0633\u064e \u0639\u064e\u0646\u0650 \u0627\u0644\u0652\u0647\u064e\u0648\u064e\u0649\u0670",
"\u0641\u064e\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u062c\u064e\u0646\u064e\u0651\u0629\u064e \u0647\u0650\u064a\u064e \u0627\u0644\u0652\u0645\u064e\u0623\u0652\u0648\u064e\u0649\u0670",
"\u064a\u064e\u0633\u0652\u0623\u064e\u0644\u064f\u0648\u0646\u064e\u0643\u064e \u0639\u064e\u0646\u0650 \u0627\u0644\u0633\u064e\u0651\u0627\u0639\u064e\u0629\u0650 \u0623\u064e\u064a\u064e\u0651\u0627\u0646\u064e \u0645\u064f\u0631\u0652\u0633\u064e\u0627\u0647\u064e\u0627",
"\u0641\u0650\u064a\u0645\u064e \u0623\u064e\u0646\u0652\u062a\u064e \u0645\u0650\u0646\u0652 \u0630\u0650\u0643\u0652\u0631\u064e\u0627\u0647\u064e\u0627",
"\u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0645\u064f\u0646\u0652\u062a\u064e\u0647\u064e\u0627\u0647\u064e\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0645\u064e\u0627 \u0623\u064e\u0646\u0652\u062a\u064e \u0645\u064f\u0646\u0652\u0630\u0650\u0631\u064f \u0645\u064e\u0646\u0652 \u064a\u064e\u062e\u0652\u0634\u064e\u0627\u0647\u064e\u0627",
"\u0643\u064e\u0623\u064e\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0631\u064e\u0648\u0652\u0646\u064e\u0647\u064e\u0627 \u0644\u064e\u0645\u0652 \u064a\u064e\u0644\u0652\u0628\u064e\u062b\u064f\u0648\u0627 \u0625\u0650\u0644\u064e\u0651\u0627 \u0639\u064e\u0634\u0650\u064a\u064e\u0651\u0629\u064b \u0623\u064e\u0648\u0652 \u0636\u064f\u062d\u064e\u0627\u0647\u064e\u0627"]},
{"n":78,"id":"An-Naba'","ar":"\u0627\u0644\u0646\u0628\u0623","arti":"Berita Besar","g":5673,"a":[
"\u0639\u064e\u0645\u064e\u0651 \u064a\u064e\u062a\u064e\u0633\u064e\u0627\u0621\u064e\u0644\u064f\u0648\u0646\u064e",
"\u0639\u064e\u0646\u0650 \u0627\u0644\u0646\u064e\u0651\u0628\u064e\u0625\u0650 \u0627\u0644\u0652\u0639\u064e\u0638\u0650\u064a\u0645\u0650",
"\u0627\u0644\u064e\u0651\u0630\u0650\u064a \u0647\u064f\u0645\u0652 \u0641\u0650\u064a\u0647\u0650 \u0645\u064f\u062e\u0652\u062a\u064e\u0644\u0650\u0641\u064f\u0648\u0646\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0633\u064e\u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0643\u064e\u0644\u064e\u0651\u0627 \u0633\u064e\u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u0646\u064e\u062c\u0652\u0639\u064e\u0644\u0650 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064e \u0645\u0650\u0647\u064e\u0627\u062f\u064b\u0627",
"\u0648\u064e\u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064e \u0623\u064e\u0648\u0652\u062a\u064e\u0627\u062f\u064b\u0627",
"\u0648\u064e\u062e\u064e\u0644\u064e\u0642\u0652\u0646\u064e\u0627\u0643\u064f\u0645\u0652 \u0623\u064e\u0632\u0652\u0648\u064e\u0627\u062c\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0646\u064e\u0648\u0652\u0645\u064e\u0643\u064f\u0645\u0652 \u0633\u064f\u0628\u064e\u0627\u062a\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u064e \u0644\u0650\u0628\u064e\u0627\u0633\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0627\u0644\u0646\u064e\u0651\u0647\u064e\u0627\u0631\u064e \u0645\u064e\u0639\u064e\u0627\u0634\u064b\u0627",
"\u0648\u064e\u0628\u064e\u0646\u064e\u064a\u0652\u0646\u064e\u0627 \u0641\u064e\u0648\u0652\u0642\u064e\u0643\u064f\u0645\u0652 \u0633\u064e\u0628\u0652\u0639\u064b\u0627 \u0634\u0650\u062f\u064e\u0627\u062f\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0633\u0650\u0631\u064e\u0627\u062c\u064b\u0627 \u0648\u064e\u0647\u064e\u0651\u0627\u062c\u064b\u0627",
"\u0648\u064e\u0623\u064e\u0646\u0652\u0632\u064e\u0644\u0652\u0646\u064e\u0627 \u0645\u0650\u0646\u064e \u0627\u0644\u0652\u0645\u064f\u0639\u0652\u0635\u0650\u0631\u064e\u0627\u062a\u0650 \u0645\u064e\u0627\u0621\u064b \u062b\u064e\u062c\u064e\u0651\u0627\u062c\u064b\u0627",
"\u0644\u0650\u0646\u064f\u062e\u0652\u0631\u0650\u062c\u064e \u0628\u0650\u0647\u0650 \u062d\u064e\u0628\u064b\u0651\u0627 \u0648\u064e\u0646\u064e\u0628\u064e\u0627\u062a\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0646\u064e\u0651\u0627\u062a\u064d \u0623\u064e\u0644\u0652\u0641\u064e\u0627\u0641\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u064a\u064e\u0648\u0652\u0645\u064e \u0627\u0644\u0652\u0641\u064e\u0635\u0652\u0644\u0650 \u0643\u064e\u0627\u0646\u064e \u0645\u0650\u064a\u0642\u064e\u0627\u062a\u064b\u0627",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064f\u0646\u0652\u0641\u064e\u062e\u064f \u0641\u0650\u064a \u0627\u0644\u0635\u064f\u0651\u0648\u0631\u0650 \u0641\u064e\u062a\u064e\u0623\u0652\u062a\u064f\u0648\u0646\u064e \u0623\u064e\u0641\u0652\u0648\u064e\u0627\u062c\u064b\u0627",
"\u0648\u064e\u0641\u064f\u062a\u0650\u062d\u064e\u062a\u0650 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f \u0641\u064e\u0643\u064e\u0627\u0646\u064e\u062a\u0652 \u0623\u064e\u0628\u0652\u0648\u064e\u0627\u0628\u064b\u0627",
"\u0648\u064e\u0633\u064f\u064a\u0650\u0651\u0631\u064e\u062a\u0650 \u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064f \u0641\u064e\u0643\u064e\u0627\u0646\u064e\u062a\u0652 \u0633\u064e\u0631\u064e\u0627\u0628\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u062c\u064e\u0647\u064e\u0646\u064e\u0651\u0645\u064e \u0643\u064e\u0627\u0646\u064e\u062a\u0652 \u0645\u0650\u0631\u0652\u0635\u064e\u0627\u062f\u064b\u0627",
"\u0644\u0650\u0644\u0637\u064e\u0651\u0627\u063a\u0650\u064a\u0646\u064e \u0645\u064e\u0622\u0628\u064b\u0627",
"\u0644\u064e\u0627\u0628\u0650\u062b\u0650\u064a\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0623\u064e\u062d\u0652\u0642\u064e\u0627\u0628\u064b\u0627",
"\u0644\u064e\u0627 \u064a\u064e\u0630\u064f\u0648\u0642\u064f\u0648\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0628\u064e\u0631\u0652\u062f\u064b\u0627 \u0648\u064e\u0644\u064e\u0627 \u0634\u064e\u0631\u064e\u0627\u0628\u064b\u0627",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u062d\u064e\u0645\u0650\u064a\u0645\u064b\u0627 \u0648\u064e\u063a\u064e\u0633\u064e\u0651\u0627\u0642\u064b\u0627",
"\u062c\u064e\u0632\u064e\u0627\u0621\u064b \u0648\u0650\u0641\u064e\u0627\u0642\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u0643\u064e\u0627\u0646\u064f\u0648\u0627 \u0644\u064e\u0627 \u064a\u064e\u0631\u0652\u062c\u064f\u0648\u0646\u064e \u062d\u0650\u0633\u064e\u0627\u0628\u064b\u0627",
"\u0648\u064e\u0643\u064e\u0630\u064e\u0651\u0628\u064f\u0648\u0627 \u0628\u0650\u0622\u064a\u064e\u0627\u062a\u0650\u0646\u064e\u0627 \u0643\u0650\u0630\u064e\u0651\u0627\u0628\u064b\u0627",
"\u0648\u064e\u0643\u064f\u0644\u064e\u0651 \u0634\u064e\u064a\u0652\u0621\u064d \u0623\u064e\u062d\u0652\u0635\u064e\u064a\u0652\u0646\u064e\u0627\u0647\u064f \u0643\u0650\u062a\u064e\u0627\u0628\u064b\u0627",
"\u0641\u064e\u0630\u064f\u0648\u0642\u064f\u0648\u0627 \u0641\u064e\u0644\u064e\u0646\u0652 \u0646\u064e\u0632\u0650\u064a\u062f\u064e\u0643\u064f\u0645\u0652 \u0625\u0650\u0644\u064e\u0651\u0627 \u0639\u064e\u0630\u064e\u0627\u0628\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0644\u0650\u0644\u0652\u0645\u064f\u062a\u064e\u0651\u0642\u0650\u064a\u0646\u064e \u0645\u064e\u0641\u064e\u0627\u0632\u064b\u0627",
"\u062d\u064e\u062f\u064e\u0627\u0626\u0650\u0642\u064e \u0648\u064e\u0623\u064e\u0639\u0652\u0646\u064e\u0627\u0628\u064b\u0627",
"\u0648\u064e\u0643\u064e\u0648\u064e\u0627\u0639\u0650\u0628\u064e \u0623\u064e\u062a\u0652\u0631\u064e\u0627\u0628\u064b\u0627",
"\u0648\u064e\u0643\u064e\u0623\u0652\u0633\u064b\u0627 \u062f\u0650\u0647\u064e\u0627\u0642\u064b\u0627",
"\u0644\u064e\u0627 \u064a\u064e\u0633\u0652\u0645\u064e\u0639\u064f\u0648\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0644\u064e\u063a\u0652\u0648\u064b\u0627 \u0648\u064e\u0644\u064e\u0627 \u0643\u0650\u0630\u064e\u0651\u0627\u0628\u064b\u0627",
"\u062c\u064e\u0632\u064e\u0627\u0621\u064b \u0645\u0650\u0646\u0652 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0639\u064e\u0637\u064e\u0627\u0621\u064b \u062d\u0650\u0633\u064e\u0627\u0628\u064b\u0627",
"\u0631\u064e\u0628\u0650\u0651 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0648\u064e\u0627\u062a\u0650 \u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u0650 \u0648\u064e\u0645\u064e\u0627 \u0628\u064e\u064a\u0652\u0646\u064e\u0647\u064f\u0645\u064e\u0627 \u0627\u0644\u0631\u064e\u0651\u062d\u0652\u0645\u064e\u0670\u0646\u0650 \u06d6 \u0644\u064e\u0627 \u064a\u064e\u0645\u0652\u0644\u0650\u0643\u064f\u0648\u0646\u064e \u0645\u0650\u0646\u0652\u0647\u064f \u062e\u0650\u0637\u064e\u0627\u0628\u064b\u0627",
"\u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0642\u064f\u0648\u0645\u064f \u0627\u0644\u0631\u064f\u0651\u0648\u062d\u064f \u0648\u064e\u0627\u0644\u0652\u0645\u064e\u0644\u064e\u0627\u0626\u0650\u0643\u064e\u0629\u064f \u0635\u064e\u0641\u064b\u0651\u0627 \u06d6 \u0644\u064e\u0627 \u064a\u064e\u062a\u064e\u0643\u064e\u0644\u064e\u0651\u0645\u064f\u0648\u0646\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u064e\u0646\u0652 \u0623\u064e\u0630\u0650\u0646\u064e \u0644\u064e\u0647\u064f \u0627\u0644\u0631\u064e\u0651\u062d\u0652\u0645\u064e\u0670\u0646\u064f \u0648\u064e\u0642\u064e\u0627\u0644\u064e \u0635\u064e\u0648\u064e\u0627\u0628\u064b\u0627",
"\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0627\u0644\u0652\u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u0652\u062d\u064e\u0642\u064f\u0651 \u06d6 \u0641\u064e\u0645\u064e\u0646\u0652 \u0634\u064e\u0627\u0621\u064e \u0627\u062a\u064e\u0651\u062e\u064e\u0630\u064e \u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0647\u0650 \u0645\u064e\u0622\u0628\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0623\u064e\u0646\u0652\u0630\u064e\u0631\u0652\u0646\u064e\u0627\u0643\u064f\u0645\u0652 \u0639\u064e\u0630\u064e\u0627\u0628\u064b\u0627 \u0642\u064e\u0631\u0650\u064a\u0628\u064b\u0627 \u064a\u064e\u0648\u0652\u0645\u064e \u064a\u064e\u0646\u0652\u0638\u064f\u0631\u064f \u0627\u0644\u0652\u0645\u064e\u0631\u0652\u0621\u064f \u0645\u064e\u0627 \u0642\u064e\u062f\u064e\u0651\u0645\u064e\u062a\u0652 \u064a\u064e\u062f\u064e\u0627\u0647\u064f \u0648\u064e\u064a\u064e\u0642\u064f\u0648\u0644\u064f \u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u064f \u064a\u064e\u0627 \u0644\u064e\u064a\u0652\u062a\u064e\u0646\u0650\u064a \u0643\u064f\u0646\u0652\u062a\u064f \u062a\u064f\u0631\u064e\u0627\u0628\u064b\u0627"]},
{"n":77,"id":"Al-Mursalat","ar":"\u0627\u0644\u0645\u0631\u0633\u0644\u0627\u062a","arti":"Yang Diutus","g":5623,"a":[
"\u0648\u064e\u0627\u0644\u0652\u0645\u064f\u0631\u0652\u0633\u064e\u0644\u064e\u0627\u062a\u0650 \u0639\u064f\u0631\u0652\u0641\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0652\u0639\u064e\u0627\u0635\u0650\u0641\u064e\u0627\u062a\u0650 \u0639\u064e\u0635\u0652\u0641\u064b\u0627",
"\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0627\u0634\u0650\u0631\u064e\u0627\u062a\u0650 \u0646\u064e\u0634\u0652\u0631\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0652\u0641\u064e\u0627\u0631\u0650\u0642\u064e\u0627\u062a\u0650 \u0641\u064e\u0631\u0652\u0642\u064b\u0627",
"\u0641\u064e\u0627\u0644\u0652\u0645\u064f\u0644\u0652\u0642\u0650\u064a\u064e\u0627\u062a\u0650 \u0630\u0650\u0643\u0652\u0631\u064b\u0627",
"\u0639\u064f\u0630\u0652\u0631\u064b\u0627 \u0623\u064e\u0648\u0652 \u0646\u064f\u0630\u0652\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0645\u064e\u0627 \u062a\u064f\u0648\u0639\u064e\u062f\u064f\u0648\u0646\u064e \u0644\u064e\u0648\u064e\u0627\u0642\u0650\u0639\u064c",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0646\u064f\u0651\u062c\u064f\u0648\u0645\u064f \u0637\u064f\u0645\u0650\u0633\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f \u0641\u064f\u0631\u0650\u062c\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064f \u0646\u064f\u0633\u0650\u0641\u064e\u062a\u0652",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0627\u0644\u0631\u064f\u0651\u0633\u064f\u0644\u064f \u0623\u064f\u0642\u0650\u0651\u062a\u064e\u062a\u0652",
"\u0644\u0650\u0623\u064e\u064a\u0650\u0651 \u064a\u064e\u0648\u0652\u0645\u064d \u0623\u064f\u062c\u0650\u0651\u0644\u064e\u062a\u0652",
"\u0644\u0650\u064a\u064e\u0648\u0652\u0645\u0650 \u0627\u0644\u0652\u0641\u064e\u0635\u0652\u0644\u0650",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u0652\u0641\u064e\u0635\u0652\u0644\u0650",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u0646\u064f\u0647\u0652\u0644\u0650\u0643\u0650 \u0627\u0644\u0652\u0623\u064e\u0648\u064e\u0651\u0644\u0650\u064a\u0646\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0646\u064f\u062a\u0652\u0628\u0650\u0639\u064f\u0647\u064f\u0645\u064f \u0627\u0644\u0652\u0622\u062e\u0650\u0631\u0650\u064a\u0646\u064e",
"\u0643\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0646\u064e\u0641\u0652\u0639\u064e\u0644\u064f \u0628\u0650\u0627\u0644\u0652\u0645\u064f\u062c\u0652\u0631\u0650\u0645\u0650\u064a\u0646\u064e",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u0646\u064e\u062e\u0652\u0644\u064f\u0642\u0652\u0643\u064f\u0645\u0652 \u0645\u0650\u0646\u0652 \u0645\u064e\u0627\u0621\u064d \u0645\u064e\u0647\u0650\u064a\u0646\u064d",
"\u0641\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627\u0647\u064f \u0641\u0650\u064a \u0642\u064e\u0631\u064e\u0627\u0631\u064d \u0645\u064e\u0643\u0650\u064a\u0646\u064d",
"\u0625\u0650\u0644\u064e\u0649\u0670 \u0642\u064e\u062f\u064e\u0631\u064d \u0645\u064e\u0639\u0652\u0644\u064f\u0648\u0645\u064d",
"\u0641\u064e\u0642\u064e\u062f\u064e\u0631\u0652\u0646\u064e\u0627 \u0641\u064e\u0646\u0650\u0639\u0652\u0645\u064e \u0627\u0644\u0652\u0642\u064e\u0627\u062f\u0650\u0631\u064f\u0648\u0646\u064e",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u0646\u064e\u062c\u0652\u0639\u064e\u0644\u0650 \u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064e \u0643\u0650\u0641\u064e\u0627\u062a\u064b\u0627",
"\u0623\u064e\u062d\u0652\u064a\u064e\u0627\u0621\u064b \u0648\u064e\u0623\u064e\u0645\u0652\u0648\u064e\u0627\u062a\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0641\u0650\u064a\u0647\u064e\u0627 \u0631\u064e\u0648\u064e\u0627\u0633\u0650\u064a\u064e \u0634\u064e\u0627\u0645\u0650\u062e\u064e\u0627\u062a\u064d \u0648\u064e\u0623\u064e\u0633\u0652\u0642\u064e\u064a\u0652\u0646\u064e\u0627\u0643\u064f\u0645\u0652 \u0645\u064e\u0627\u0621\u064b \u0641\u064f\u0631\u064e\u0627\u062a\u064b\u0627",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0627\u0646\u0652\u0637\u064e\u0644\u0650\u0642\u064f\u0648\u0627 \u0625\u0650\u0644\u064e\u0649\u0670 \u0645\u064e\u0627 \u0643\u064f\u0646\u0652\u062a\u064f\u0645\u0652 \u0628\u0650\u0647\u0650 \u062a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e",
"\u0627\u0646\u0652\u0637\u064e\u0644\u0650\u0642\u064f\u0648\u0627 \u0625\u0650\u0644\u064e\u0649\u0670 \u0638\u0650\u0644\u064d\u0651 \u0630\u0650\u064a \u062b\u064e\u0644\u064e\u0627\u062b\u0650 \u0634\u064f\u0639\u064e\u0628\u064d",
"\u0644\u064e\u0627 \u0638\u064e\u0644\u0650\u064a\u0644\u064d \u0648\u064e\u0644\u064e\u0627 \u064a\u064f\u063a\u0652\u0646\u0650\u064a \u0645\u0650\u0646\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064e\u0628\u0650",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064e\u0627 \u062a\u064e\u0631\u0652\u0645\u0650\u064a \u0628\u0650\u0634\u064e\u0631\u064e\u0631\u064d \u0643\u064e\u0627\u0644\u0652\u0642\u064e\u0635\u0652\u0631\u0650",
"\u0643\u064e\u0623\u064e\u0646\u064e\u0651\u0647\u064f \u062c\u0650\u0645\u064e\u0627\u0644\u064e\u062a\u064c \u0635\u064f\u0641\u0652\u0631\u064c",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0647\u064e\u0670\u0630\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064f \u0644\u064e\u0627 \u064a\u064e\u0646\u0652\u0637\u0650\u0642\u064f\u0648\u0646\u064e",
"\u0648\u064e\u0644\u064e\u0627 \u064a\u064f\u0624\u0652\u0630\u064e\u0646\u064f \u0644\u064e\u0647\u064f\u0645\u0652 \u0641\u064e\u064a\u064e\u0639\u0652\u062a\u064e\u0630\u0650\u0631\u064f\u0648\u0646\u064e",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0647\u064e\u0670\u0630\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u0652\u0641\u064e\u0635\u0652\u0644\u0650 \u06d6 \u062c\u064e\u0645\u064e\u0639\u0652\u0646\u064e\u0627\u0643\u064f\u0645\u0652 \u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0648\u064e\u0651\u0644\u0650\u064a\u0646\u064e",
"\u0641\u064e\u0625\u0650\u0646\u0652 \u0643\u064e\u0627\u0646\u064e \u0644\u064e\u0643\u064f\u0645\u0652 \u0643\u064e\u064a\u0652\u062f\u064c \u0641\u064e\u0643\u0650\u064a\u062f\u064f\u0648\u0646\u0650",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0645\u064f\u062a\u064e\u0651\u0642\u0650\u064a\u0646\u064e \u0641\u0650\u064a \u0638\u0650\u0644\u064e\u0627\u0644\u064d \u0648\u064e\u0639\u064f\u064a\u064f\u0648\u0646\u064d",
"\u0648\u064e\u0641\u064e\u0648\u064e\u0627\u0643\u0650\u0647\u064e \u0645\u0650\u0645\u064e\u0651\u0627 \u064a\u064e\u0634\u0652\u062a\u064e\u0647\u064f\u0648\u0646\u064e",
"\u0643\u064f\u0644\u064f\u0648\u0627 \u0648\u064e\u0627\u0634\u0652\u0631\u064e\u0628\u064f\u0648\u0627 \u0647\u064e\u0646\u0650\u064a\u0626\u064b\u0627 \u0628\u0650\u0645\u064e\u0627 \u0643\u064f\u0646\u0652\u062a\u064f\u0645\u0652 \u062a\u064e\u0639\u0652\u0645\u064e\u0644\u064f\u0648\u0646\u064e",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0643\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0646\u064e\u062c\u0652\u0632\u0650\u064a \u0627\u0644\u0652\u0645\u064f\u062d\u0652\u0633\u0650\u0646\u0650\u064a\u0646\u064e",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0643\u064f\u0644\u064f\u0648\u0627 \u0648\u064e\u062a\u064e\u0645\u064e\u062a\u064e\u0651\u0639\u064f\u0648\u0627 \u0642\u064e\u0644\u0650\u064a\u0644\u064b\u0627 \u0625\u0650\u0646\u064e\u0651\u0643\u064f\u0645\u0652 \u0645\u064f\u062c\u0652\u0631\u0650\u0645\u064f\u0648\u0646\u064e",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0642\u0650\u064a\u0644\u064e \u0644\u064e\u0647\u064f\u0645\u064f \u0627\u0631\u0652\u0643\u064e\u0639\u064f\u0648\u0627 \u0644\u064e\u0627 \u064a\u064e\u0631\u0652\u0643\u064e\u0639\u064f\u0648\u0646\u064e",
"\u0648\u064e\u064a\u0652\u0644\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e",
"\u0641\u064e\u0628\u0650\u0623\u064e\u064a\u0650\u0651 \u062d\u064e\u062f\u0650\u064a\u062b\u064d \u0628\u064e\u0639\u0652\u062f\u064e\u0647\u064f \u064a\u064f\u0624\u0652\u0645\u0650\u0646\u064f\u0648\u0646\u064e"]},
{"n":76,"id":"Al-Insan","ar":"\u0627\u0644\u0625\u0646\u0633\u0627\u0646","arti":"Manusia","g":5592,"a":[
"\u0647\u064e\u0644\u0652 \u0623\u064e\u062a\u064e\u0649\u0670 \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u0650 \u062d\u0650\u064a\u0646\u064c \u0645\u0650\u0646\u064e \u0627\u0644\u062f\u064e\u0651\u0647\u0652\u0631\u0650 \u0644\u064e\u0645\u0652 \u064a\u064e\u0643\u064f\u0646\u0652 \u0634\u064e\u064a\u0652\u0626\u064b\u0627 \u0645\u064e\u0630\u0652\u0643\u064f\u0648\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u062e\u064e\u0644\u064e\u0642\u0652\u0646\u064e\u0627 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064e \u0645\u0650\u0646\u0652 \u0646\u064f\u0637\u0652\u0641\u064e\u0629\u064d \u0623\u064e\u0645\u0652\u0634\u064e\u0627\u062c\u064d \u0646\u064e\u0628\u0652\u062a\u064e\u0644\u0650\u064a\u0647\u0650 \u0641\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627\u0647\u064f \u0633\u064e\u0645\u0650\u064a\u0639\u064b\u0627 \u0628\u064e\u0635\u0650\u064a\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0647\u064e\u062f\u064e\u064a\u0652\u0646\u064e\u0627\u0647\u064f \u0627\u0644\u0633\u064e\u0651\u0628\u0650\u064a\u0644\u064e \u0625\u0650\u0645\u064e\u0651\u0627 \u0634\u064e\u0627\u0643\u0650\u0631\u064b\u0627 \u0648\u064e\u0625\u0650\u0645\u064e\u0651\u0627 \u0643\u064e\u0641\u064f\u0648\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0623\u064e\u0639\u0652\u062a\u064e\u062f\u0652\u0646\u064e\u0627 \u0644\u0650\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u0650\u064a\u0646\u064e \u0633\u064e\u0644\u064e\u0627\u0633\u0650\u0644\u064e \u0648\u064e\u0623\u064e\u063a\u0652\u0644\u064e\u0627\u0644\u064b\u0627 \u0648\u064e\u0633\u064e\u0639\u0650\u064a\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u064e \u064a\u064e\u0634\u0652\u0631\u064e\u0628\u064f\u0648\u0646\u064e \u0645\u0650\u0646\u0652 \u0643\u064e\u0623\u0652\u0633\u064d \u0643\u064e\u0627\u0646\u064e \u0645\u0650\u0632\u064e\u0627\u062c\u064f\u0647\u064e\u0627 \u0643\u064e\u0627\u0641\u064f\u0648\u0631\u064b\u0627",
"\u0639\u064e\u064a\u0652\u0646\u064b\u0627 \u064a\u064e\u0634\u0652\u0631\u064e\u0628\u064f \u0628\u0650\u0647\u064e\u0627 \u0639\u0650\u0628\u064e\u0627\u062f\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u064a\u064f\u0641\u064e\u062c\u0650\u0651\u0631\u064f\u0648\u0646\u064e\u0647\u064e\u0627 \u062a\u064e\u0641\u0652\u062c\u0650\u064a\u0631\u064b\u0627",
"\u064a\u064f\u0648\u0641\u064f\u0648\u0646\u064e \u0628\u0650\u0627\u0644\u0646\u064e\u0651\u0630\u0652\u0631\u0650 \u0648\u064e\u064a\u064e\u062e\u064e\u0627\u0641\u064f\u0648\u0646\u064e \u064a\u064e\u0648\u0652\u0645\u064b\u0627 \u0643\u064e\u0627\u0646\u064e \u0634\u064e\u0631\u064f\u0651\u0647\u064f \u0645\u064f\u0633\u0652\u062a\u064e\u0637\u0650\u064a\u0631\u064b\u0627",
"\u0648\u064e\u064a\u064f\u0637\u0652\u0639\u0650\u0645\u064f\u0648\u0646\u064e \u0627\u0644\u0637\u064e\u0651\u0639\u064e\u0627\u0645\u064e \u0639\u064e\u0644\u064e\u0649\u0670 \u062d\u064f\u0628\u0650\u0651\u0647\u0650 \u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u064b\u0627 \u0648\u064e\u064a\u064e\u062a\u0650\u064a\u0645\u064b\u0627 \u0648\u064e\u0623\u064e\u0633\u0650\u064a\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0645\u064e\u0627 \u0646\u064f\u0637\u0652\u0639\u0650\u0645\u064f\u0643\u064f\u0645\u0652 \u0644\u0650\u0648\u064e\u062c\u0652\u0647\u0650 \u0627\u0644\u0644\u064e\u0651\u0647\u0650 \u0644\u064e\u0627 \u0646\u064f\u0631\u0650\u064a\u062f\u064f \u0645\u0650\u0646\u0652\u0643\u064f\u0645\u0652 \u062c\u064e\u0632\u064e\u0627\u0621\u064b \u0648\u064e\u0644\u064e\u0627 \u0634\u064f\u0643\u064f\u0648\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0646\u064e\u062e\u064e\u0627\u0641\u064f \u0645\u0650\u0646\u0652 \u0631\u064e\u0628\u0650\u0651\u0646\u064e\u0627 \u064a\u064e\u0648\u0652\u0645\u064b\u0627 \u0639\u064e\u0628\u064f\u0648\u0633\u064b\u0627 \u0642\u064e\u0645\u0652\u0637\u064e\u0631\u0650\u064a\u0631\u064b\u0627",
"\u0641\u064e\u0648\u064e\u0642\u064e\u0627\u0647\u064f\u0645\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0634\u064e\u0631\u064e\u0651 \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0627\u0644\u0652\u064a\u064e\u0648\u0652\u0645\u0650 \u0648\u064e\u0644\u064e\u0642\u064e\u0651\u0627\u0647\u064f\u0645\u0652 \u0646\u064e\u0636\u0652\u0631\u064e\u0629\u064b \u0648\u064e\u0633\u064f\u0631\u064f\u0648\u0631\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0632\u064e\u0627\u0647\u064f\u0645\u0652 \u0628\u0650\u0645\u064e\u0627 \u0635\u064e\u0628\u064e\u0631\u064f\u0648\u0627 \u062c\u064e\u0646\u064e\u0651\u0629\u064b \u0648\u064e\u062d\u064e\u0631\u0650\u064a\u0631\u064b\u0627",
"\u0645\u064f\u062a\u064e\u0651\u0643\u0650\u0626\u0650\u064a\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0623\u064e\u0631\u064e\u0627\u0626\u0650\u0643\u0650 \u06d6 \u0644\u064e\u0627 \u064a\u064e\u0631\u064e\u0648\u0652\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0634\u064e\u0645\u0652\u0633\u064b\u0627 \u0648\u064e\u0644\u064e\u0627 \u0632\u064e\u0645\u0652\u0647\u064e\u0631\u0650\u064a\u0631\u064b\u0627",
"\u0648\u064e\u062f\u064e\u0627\u0646\u0650\u064a\u064e\u0629\u064b \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0638\u0650\u0644\u064e\u0627\u0644\u064f\u0647\u064e\u0627 \u0648\u064e\u0630\u064f\u0644\u0650\u0651\u0644\u064e\u062a\u0652 \u0642\u064f\u0637\u064f\u0648\u0641\u064f\u0647\u064e\u0627 \u062a\u064e\u0630\u0652\u0644\u0650\u064a\u0644\u064b\u0627",
"\u0648\u064e\u064a\u064f\u0637\u064e\u0627\u0641\u064f \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0628\u0650\u0622\u0646\u0650\u064a\u064e\u0629\u064d \u0645\u0650\u0646\u0652 \u0641\u0650\u0636\u064e\u0651\u0629\u064d \u0648\u064e\u0623\u064e\u0643\u0652\u0648\u064e\u0627\u0628\u064d \u0643\u064e\u0627\u0646\u064e\u062a\u0652 \u0642\u064e\u0648\u064e\u0627\u0631\u0650\u064a\u0631\u064e\u0627",
"\u0642\u064e\u0648\u064e\u0627\u0631\u0650\u064a\u0631\u064e \u0645\u0650\u0646\u0652 \u0641\u0650\u0636\u064e\u0651\u0629\u064d \u0642\u064e\u062f\u064e\u0651\u0631\u064f\u0648\u0647\u064e\u0627 \u062a\u064e\u0642\u0652\u062f\u0650\u064a\u0631\u064b\u0627",
"\u0648\u064e\u064a\u064f\u0633\u0652\u0642\u064e\u0648\u0652\u0646\u064e \u0641\u0650\u064a\u0647\u064e\u0627 \u0643\u064e\u0623\u0652\u0633\u064b\u0627 \u0643\u064e\u0627\u0646\u064e \u0645\u0650\u0632\u064e\u0627\u062c\u064f\u0647\u064e\u0627 \u0632\u064e\u0646\u0652\u062c\u064e\u0628\u0650\u064a\u0644\u064b\u0627",
"\u0639\u064e\u064a\u0652\u0646\u064b\u0627 \u0641\u0650\u064a\u0647\u064e\u0627 \u062a\u064f\u0633\u064e\u0645\u064e\u0651\u0649\u0670 \u0633\u064e\u0644\u0652\u0633\u064e\u0628\u0650\u064a\u0644\u064b\u0627",
"\u0648\u064e\u064a\u064e\u0637\u064f\u0648\u0641\u064f \u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652 \u0648\u0650\u0644\u0652\u062f\u064e\u0627\u0646\u064c \u0645\u064f\u062e\u064e\u0644\u064e\u0651\u062f\u064f\u0648\u0646\u064e \u0625\u0650\u0630\u064e\u0627 \u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e\u0647\u064f\u0645\u0652 \u062d\u064e\u0633\u0650\u0628\u0652\u062a\u064e\u0647\u064f\u0645\u0652 \u0644\u064f\u0624\u0652\u0644\u064f\u0624\u064b\u0627 \u0645\u064e\u0646\u0652\u062b\u064f\u0648\u0631\u064b\u0627",
"\u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u062b\u064e\u0645\u064e\u0651 \u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e \u0646\u064e\u0639\u0650\u064a\u0645\u064b\u0627 \u0648\u064e\u0645\u064f\u0644\u0652\u0643\u064b\u0627 \u0643\u064e\u0628\u0650\u064a\u0631\u064b\u0627",
"\u0639\u064e\u0627\u0644\u0650\u064a\u064e\u0647\u064f\u0645\u0652 \u062b\u0650\u064a\u064e\u0627\u0628\u064f \u0633\u064f\u0646\u0652\u062f\u064f\u0633\u064d \u062e\u064f\u0636\u0652\u0631\u064c \u0648\u064e\u0625\u0650\u0633\u0652\u062a\u064e\u0628\u0652\u0631\u064e\u0642\u064c \u06d6 \u0648\u064e\u062d\u064f\u0644\u064f\u0651\u0648\u0627 \u0623\u064e\u0633\u064e\u0627\u0648\u0650\u0631\u064e \u0645\u0650\u0646\u0652 \u0641\u0650\u0636\u064e\u0651\u0629\u064d \u0648\u064e\u0633\u064e\u0642\u064e\u0627\u0647\u064f\u0645\u0652 \u0631\u064e\u0628\u064f\u0651\u0647\u064f\u0645\u0652 \u0634\u064e\u0631\u064e\u0627\u0628\u064b\u0627 \u0637\u064e\u0647\u064f\u0648\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0647\u064e\u0670\u0630\u064e\u0627 \u0643\u064e\u0627\u0646\u064e \u0644\u064e\u0643\u064f\u0645\u0652 \u062c\u064e\u0632\u064e\u0627\u0621\u064b \u0648\u064e\u0643\u064e\u0627\u0646\u064e \u0633\u064e\u0639\u0652\u064a\u064f\u0643\u064f\u0645\u0652 \u0645\u064e\u0634\u0652\u0643\u064f\u0648\u0631\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0627 \u0646\u064e\u062d\u0652\u0646\u064f \u0646\u064e\u0632\u064e\u0651\u0644\u0652\u0646\u064e\u0627 \u0639\u064e\u0644\u064e\u064a\u0652\u0643\u064e \u0627\u0644\u0652\u0642\u064f\u0631\u0652\u0622\u0646\u064e \u062a\u064e\u0646\u0652\u0632\u0650\u064a\u0644\u064b\u0627",
"\u0641\u064e\u0627\u0635\u0652\u0628\u0650\u0631\u0652 \u0644\u0650\u062d\u064f\u0643\u0652\u0645\u0650 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0648\u064e\u0644\u064e\u0627 \u062a\u064f\u0637\u0650\u0639\u0652 \u0645\u0650\u0646\u0652\u0647\u064f\u0645\u0652 \u0622\u062b\u0650\u0645\u064b\u0627 \u0623\u064e\u0648\u0652 \u0643\u064e\u0641\u064f\u0648\u0631\u064b\u0627",
"\u0648\u064e\u0627\u0630\u0652\u0643\u064f\u0631\u0650 \u0627\u0633\u0652\u0645\u064e \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0628\u064f\u0643\u0652\u0631\u064e\u0629\u064b \u0648\u064e\u0623\u064e\u0635\u0650\u064a\u0644\u064b\u0627",
"\u0648\u064e\u0645\u0650\u0646\u064e \u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0641\u064e\u0627\u0633\u0652\u062c\u064f\u062f\u0652 \u0644\u064e\u0647\u064f \u0648\u064e\u0633\u064e\u0628\u0650\u0651\u062d\u0652\u0647\u064f \u0644\u064e\u064a\u0652\u0644\u064b\u0627 \u0637\u064e\u0648\u0650\u064a\u0644\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0647\u064e\u0670\u0624\u064f\u0644\u064e\u0627\u0621\u0650 \u064a\u064f\u062d\u0650\u0628\u064f\u0651\u0648\u0646\u064e \u0627\u0644\u0652\u0639\u064e\u0627\u062c\u0650\u0644\u064e\u0629\u064e \u0648\u064e\u064a\u064e\u0630\u064e\u0631\u064f\u0648\u0646\u064e \u0648\u064e\u0631\u064e\u0627\u0621\u064e\u0647\u064f\u0645\u0652 \u064a\u064e\u0648\u0652\u0645\u064b\u0627 \u062b\u064e\u0642\u0650\u064a\u0644\u064b\u0627",
"\u0646\u064e\u062d\u0652\u0646\u064f \u062e\u064e\u0644\u064e\u0642\u0652\u0646\u064e\u0627\u0647\u064f\u0645\u0652 \u0648\u064e\u0634\u064e\u062f\u064e\u062f\u0652\u0646\u064e\u0627 \u0623\u064e\u0633\u0652\u0631\u064e\u0647\u064f\u0645\u0652 \u06d6 \u0648\u064e\u0625\u0650\u0630\u064e\u0627 \u0634\u0650\u0626\u0652\u0646\u064e\u0627 \u0628\u064e\u062f\u064e\u0651\u0644\u0652\u0646\u064e\u0627 \u0623\u064e\u0645\u0652\u062b\u064e\u0627\u0644\u064e\u0647\u064f\u0645\u0652 \u062a\u064e\u0628\u0652\u062f\u0650\u064a\u0644\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651 \u0647\u064e\u0670\u0630\u0650\u0647\u0650 \u062a\u064e\u0630\u0652\u0643\u0650\u0631\u064e\u0629\u064c \u06d6 \u0641\u064e\u0645\u064e\u0646\u0652 \u0634\u064e\u0627\u0621\u064e \u0627\u062a\u064e\u0651\u062e\u064e\u0630\u064e \u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0647\u0650 \u0633\u064e\u0628\u0650\u064a\u0644\u064b\u0627",
"\u0648\u064e\u0645\u064e\u0627 \u062a\u064e\u0634\u064e\u0627\u0621\u064f\u0648\u0646\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0623\u064e\u0646\u0652 \u064a\u064e\u0634\u064e\u0627\u0621\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u06da \u0625\u0650\u0646\u064e\u0651 \u0627\u0644\u0644\u064e\u0651\u0647\u064e \u0643\u064e\u0627\u0646\u064e \u0639\u064e\u0644\u0650\u064a\u0645\u064b\u0627 \u062d\u064e\u0643\u0650\u064a\u0645\u064b\u0627",
"\u064a\u064f\u062f\u0652\u062e\u0650\u0644\u064f \u0645\u064e\u0646\u0652 \u064a\u064e\u0634\u064e\u0627\u0621\u064f \u0641\u0650\u064a \u0631\u064e\u062d\u0652\u0645\u064e\u062a\u0650\u0647\u0650 \u06da \u0648\u064e\u0627\u0644\u0638\u064e\u0651\u0627\u0644\u0650\u0645\u0650\u064a\u0646\u064e \u0623\u064e\u0639\u064e\u062f\u064e\u0651 \u0644\u064e\u0647\u064f\u0645\u0652 \u0639\u064e\u0630\u064e\u0627\u0628\u064b\u0627 \u0623\u064e\u0644\u0650\u064a\u0645\u064b\u0627"]},
{"n":75,"id":"Al-Qiyamah","ar":"\u0627\u0644\u0642\u064a\u0627\u0645\u0629","arti":"Hari Kiamat","g":5552,"a":[
"\u0644\u064e\u0627 \u0623\u064f\u0642\u0652\u0633\u0650\u0645\u064f \u0628\u0650\u064a\u064e\u0648\u0652\u0645\u0650 \u0627\u0644\u0652\u0642\u0650\u064a\u064e\u0627\u0645\u064e\u0629\u0650",
"\u0648\u064e\u0644\u064e\u0627 \u0623\u064f\u0642\u0652\u0633\u0650\u0645\u064f \u0628\u0650\u0627\u0644\u0646\u064e\u0651\u0641\u0652\u0633\u0650 \u0627\u0644\u0644\u064e\u0651\u0648\u064e\u0651\u0627\u0645\u064e\u0629\u0650",
"\u0623\u064e\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0623\u064e\u0644\u064e\u0651\u0646\u0652 \u0646\u064e\u062c\u0652\u0645\u064e\u0639\u064e \u0639\u0650\u0638\u064e\u0627\u0645\u064e\u0647\u064f",
"\u0628\u064e\u0644\u064e\u0649\u0670 \u0642\u064e\u0627\u062f\u0650\u0631\u0650\u064a\u0646\u064e \u0639\u064e\u0644\u064e\u0649\u0670 \u0623\u064e\u0646\u0652 \u0646\u064f\u0633\u064e\u0648\u0650\u0651\u064a\u064e \u0628\u064e\u0646\u064e\u0627\u0646\u064e\u0647\u064f",
"\u0628\u064e\u0644\u0652 \u064a\u064f\u0631\u0650\u064a\u062f\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0644\u0650\u064a\u064e\u0641\u0652\u062c\u064f\u0631\u064e \u0623\u064e\u0645\u064e\u0627\u0645\u064e\u0647\u064f",
"\u064a\u064e\u0633\u0652\u0623\u064e\u0644\u064f \u0623\u064e\u064a\u064e\u0651\u0627\u0646\u064e \u064a\u064e\u0648\u0652\u0645\u064f \u0627\u0644\u0652\u0642\u0650\u064a\u064e\u0627\u0645\u064e\u0629\u0650",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u0628\u064e\u0631\u0650\u0642\u064e \u0627\u0644\u0652\u0628\u064e\u0635\u064e\u0631\u064f",
"\u0648\u064e\u062e\u064e\u0633\u064e\u0641\u064e \u0627\u0644\u0652\u0642\u064e\u0645\u064e\u0631\u064f",
"\u0648\u064e\u062c\u064f\u0645\u0650\u0639\u064e \u0627\u0644\u0634\u064e\u0651\u0645\u0652\u0633\u064f \u0648\u064e\u0627\u0644\u0652\u0642\u064e\u0645\u064e\u0631\u064f",
"\u064a\u064e\u0642\u064f\u0648\u0644\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0623\u064e\u064a\u0652\u0646\u064e \u0627\u0644\u0652\u0645\u064e\u0641\u064e\u0631\u064f\u0651",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0644\u064e\u0627 \u0648\u064e\u0632\u064e\u0631\u064e",
"\u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0627\u0644\u0652\u0645\u064f\u0633\u0652\u062a\u064e\u0642\u064e\u0631\u064f\u0651",
"\u064a\u064f\u0646\u064e\u0628\u064e\u0651\u0623\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0628\u0650\u0645\u064e\u0627 \u0642\u064e\u062f\u064e\u0651\u0645\u064e \u0648\u064e\u0623\u064e\u062e\u064e\u0651\u0631\u064e",
"\u0628\u064e\u0644\u0650 \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0639\u064e\u0644\u064e\u0649\u0670 \u0646\u064e\u0641\u0652\u0633\u0650\u0647\u0650 \u0628\u064e\u0635\u0650\u064a\u0631\u064e\u0629\u064c",
"\u0648\u064e\u0644\u064e\u0648\u0652 \u0623\u064e\u0644\u0652\u0642\u064e\u0649\u0670 \u0645\u064e\u0639\u064e\u0627\u0630\u0650\u064a\u0631\u064e\u0647\u064f",
"\u0644\u064e\u0627 \u062a\u064f\u062d\u064e\u0631\u0650\u0651\u0643\u0652 \u0628\u0650\u0647\u0650 \u0644\u0650\u0633\u064e\u0627\u0646\u064e\u0643\u064e \u0644\u0650\u062a\u064e\u0639\u0652\u062c\u064e\u0644\u064e \u0628\u0650\u0647\u0650",
"\u0625\u0650\u0646\u064e\u0651 \u0639\u064e\u0644\u064e\u064a\u0652\u0646\u064e\u0627 \u062c\u064e\u0645\u0652\u0639\u064e\u0647\u064f \u0648\u064e\u0642\u064f\u0631\u0652\u0622\u0646\u064e\u0647\u064f",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u0642\u064e\u0631\u064e\u0623\u0652\u0646\u064e\u0627\u0647\u064f \u0641\u064e\u0627\u062a\u064e\u0651\u0628\u0650\u0639\u0652 \u0642\u064f\u0631\u0652\u0622\u0646\u064e\u0647\u064f",
"\u062b\u064f\u0645\u064e\u0651 \u0625\u0650\u0646\u064e\u0651 \u0639\u064e\u0644\u064e\u064a\u0652\u0646\u064e\u0627 \u0628\u064e\u064a\u064e\u0627\u0646\u064e\u0647\u064f",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0628\u064e\u0644\u0652 \u062a\u064f\u062d\u0650\u0628\u064f\u0651\u0648\u0646\u064e \u0627\u0644\u0652\u0639\u064e\u0627\u062c\u0650\u0644\u064e\u0629\u064e",
"\u0648\u064e\u062a\u064e\u0630\u064e\u0631\u064f\u0648\u0646\u064e \u0627\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064e",
"\u0648\u064f\u062c\u064f\u0648\u0647\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0646\u064e\u0627\u0636\u0650\u0631\u064e\u0629\u064c",
"\u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0647\u064e\u0627 \u0646\u064e\u0627\u0638\u0650\u0631\u064e\u0629\u064c",
"\u0648\u064e\u0648\u064f\u062c\u064f\u0648\u0647\u064c \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0628\u064e\u0627\u0633\u0650\u0631\u064e\u0629\u064c",
"\u062a\u064e\u0638\u064f\u0646\u064f\u0651 \u0623\u064e\u0646\u0652 \u064a\u064f\u0641\u0652\u0639\u064e\u0644\u064e \u0628\u0650\u0647\u064e\u0627 \u0641\u064e\u0627\u0642\u0650\u0631\u064e\u0629\u064c",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0630\u064e\u0627 \u0628\u064e\u0644\u064e\u063a\u064e\u062a\u0650 \u0627\u0644\u062a\u064e\u0651\u0631\u064e\u0627\u0642\u0650\u064a\u064e",
"\u0648\u064e\u0642\u0650\u064a\u0644\u064e \u0645\u064e\u0646\u0652 \u06dc \u0631\u064e\u0627\u0642\u064d",
"\u0648\u064e\u0638\u064e\u0646\u064e\u0651 \u0623\u064e\u0646\u064e\u0651\u0647\u064f \u0627\u0644\u0652\u0641\u0650\u0631\u064e\u0627\u0642\u064f",
"\u0648\u064e\u0627\u0644\u0652\u062a\u064e\u0641\u064e\u0651\u062a\u0650 \u0627\u0644\u0633\u064e\u0651\u0627\u0642\u064f \u0628\u0650\u0627\u0644\u0633\u064e\u0651\u0627\u0642\u0650",
"\u0625\u0650\u0644\u064e\u0649\u0670 \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u0627\u0644\u0652\u0645\u064e\u0633\u064e\u0627\u0642\u064f",
"\u0641\u064e\u0644\u064e\u0627 \u0635\u064e\u062f\u064e\u0651\u0642\u064e \u0648\u064e\u0644\u064e\u0627 \u0635\u064e\u0644\u064e\u0651\u0649\u0670",
"\u0648\u064e\u0644\u064e\u0670\u0643\u0650\u0646\u0652 \u0643\u064e\u0630\u064e\u0651\u0628\u064e \u0648\u064e\u062a\u064e\u0648\u064e\u0644\u064e\u0651\u0649\u0670",
"\u062b\u064f\u0645\u064e\u0651 \u0630\u064e\u0647\u064e\u0628\u064e \u0625\u0650\u0644\u064e\u0649\u0670 \u0623\u064e\u0647\u0652\u0644\u0650\u0647\u0650 \u064a\u064e\u062a\u064e\u0645\u064e\u0637\u064e\u0651\u0649\u0670",
"\u0623\u064e\u0648\u0652\u0644\u064e\u0649\u0670 \u0644\u064e\u0643\u064e \u0641\u064e\u0623\u064e\u0648\u0652\u0644\u064e\u0649\u0670",
"\u062b\u064f\u0645\u064e\u0651 \u0623\u064e\u0648\u0652\u0644\u064e\u0649\u0670 \u0644\u064e\u0643\u064e \u0641\u064e\u0623\u064e\u0648\u0652\u0644\u064e\u0649\u0670",
"\u0623\u064e\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f \u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f \u0623\u064e\u0646\u0652 \u064a\u064f\u062a\u0652\u0631\u064e\u0643\u064e \u0633\u064f\u062f\u064b\u0649",
"\u0623\u064e\u0644\u064e\u0645\u0652 \u064a\u064e\u0643\u064f \u0646\u064f\u0637\u0652\u0641\u064e\u0629\u064b \u0645\u0650\u0646\u0652 \u0645\u064e\u0646\u0650\u064a\u064d\u0651 \u064a\u064f\u0645\u0652\u0646\u064e\u0649\u0670",
"\u062b\u064f\u0645\u064e\u0651 \u0643\u064e\u0627\u0646\u064e \u0639\u064e\u0644\u064e\u0642\u064e\u0629\u064b \u0641\u064e\u062e\u064e\u0644\u064e\u0642\u064e \u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0649\u0670",
"\u0641\u064e\u062c\u064e\u0639\u064e\u0644\u064e \u0645\u0650\u0646\u0652\u0647\u064f \u0627\u0644\u0632\u064e\u0651\u0648\u0652\u062c\u064e\u064a\u0652\u0646\u0650 \u0627\u0644\u0630\u064e\u0651\u0643\u064e\u0631\u064e \u0648\u064e\u0627\u0644\u0652\u0623\u064f\u0646\u0652\u062b\u064e\u0649\u0670",
"\u0623\u064e\u0644\u064e\u064a\u0652\u0633\u064e \u0630\u064e\u0670\u0644\u0650\u0643\u064e \u0628\u0650\u0642\u064e\u0627\u062f\u0650\u0631\u064d \u0639\u064e\u0644\u064e\u0649\u0670 \u0623\u064e\u0646\u0652 \u064a\u064f\u062d\u0652\u064a\u0650\u064a\u064e \u0627\u0644\u0652\u0645\u064e\u0648\u0652\u062a\u064e\u0649\u0670"]},
{"n":74,"id":"Al-Mudatsir","ar":"\u0627\u0644\u0645\u062f\u062b\u0631","arti":"Orang yang Berselimut","g":5496,"a":[
"\u064a\u064e\u0627 \u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627 \u0627\u0644\u0652\u0645\u064f\u062f\u064e\u0651\u062b\u0650\u0651\u0631\u064f",
"\u0642\u064f\u0645\u0652 \u0641\u064e\u0623\u064e\u0646\u0652\u0630\u0650\u0631\u0652",
"\u0648\u064e\u0631\u064e\u0628\u064e\u0651\u0643\u064e \u0641\u064e\u0643\u064e\u0628\u0650\u0651\u0631\u0652",
"\u0648\u064e\u062b\u0650\u064a\u064e\u0627\u0628\u064e\u0643\u064e \u0641\u064e\u0637\u064e\u0647\u0650\u0651\u0631\u0652",
"\u0648\u064e\u0627\u0644\u0631\u064f\u0651\u062c\u0652\u0632\u064e \u0641\u064e\u0627\u0647\u0652\u062c\u064f\u0631\u0652",
"\u0648\u064e\u0644\u064e\u0627 \u062a\u064e\u0645\u0652\u0646\u064f\u0646\u0652 \u062a\u064e\u0633\u0652\u062a\u064e\u0643\u0652\u062b\u0650\u0631\u064f",
"\u0648\u064e\u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0641\u064e\u0627\u0635\u0652\u0628\u0650\u0631\u0652",
"\u0641\u064e\u0625\u0650\u0630\u064e\u0627 \u0646\u064f\u0642\u0650\u0631\u064e \u0641\u0650\u064a \u0627\u0644\u0646\u064e\u0651\u0627\u0642\u064f\u0648\u0631\u0650",
"\u0641\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d \u064a\u064e\u0648\u0652\u0645\u064c \u0639\u064e\u0633\u0650\u064a\u0631\u064c",
"\u0639\u064e\u0644\u064e\u0649 \u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u0650\u064a\u0646\u064e \u063a\u064e\u064a\u0652\u0631\u064f \u064a\u064e\u0633\u0650\u064a\u0631\u064d",
"\u0630\u064e\u0631\u0652\u0646\u0650\u064a \u0648\u064e\u0645\u064e\u0646\u0652 \u062e\u064e\u0644\u064e\u0642\u0652\u062a\u064f \u0648\u064e\u062d\u0650\u064a\u062f\u064b\u0627",
"\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u062a\u064f \u0644\u064e\u0647\u064f \u0645\u064e\u0627\u0644\u064b\u0627 \u0645\u064e\u0645\u0652\u062f\u064f\u0648\u062f\u064b\u0627",
"\u0648\u064e\u0628\u064e\u0646\u0650\u064a\u0646\u064e \u0634\u064f\u0647\u064f\u0648\u062f\u064b\u0627",
"\u0648\u064e\u0645\u064e\u0647\u064e\u0651\u062f\u0652\u062a\u064f \u0644\u064e\u0647\u064f \u062a\u064e\u0645\u0652\u0647\u0650\u064a\u062f\u064b\u0627",
"\u062b\u064f\u0645\u064e\u0651 \u064a\u064e\u0637\u0652\u0645\u064e\u0639\u064f \u0623\u064e\u0646\u0652 \u0623\u064e\u0632\u0650\u064a\u062f\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u06d6 \u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0643\u064e\u0627\u0646\u064e \u0644\u0650\u0622\u064a\u064e\u0627\u062a\u0650\u0646\u064e\u0627 \u0639\u064e\u0646\u0650\u064a\u062f\u064b\u0627",
"\u0633\u064e\u0623\u064f\u0631\u0652\u0647\u0650\u0642\u064f\u0647\u064f \u0635\u064e\u0639\u064f\u0648\u062f\u064b\u0627",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064f \u0641\u064e\u0643\u064e\u0651\u0631\u064e \u0648\u064e\u0642\u064e\u062f\u064e\u0651\u0631\u064e",
"\u0641\u064e\u0642\u064f\u062a\u0650\u0644\u064e \u0643\u064e\u064a\u0652\u0641\u064e \u0642\u064e\u062f\u064e\u0651\u0631\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0642\u064f\u062a\u0650\u0644\u064e \u0643\u064e\u064a\u0652\u0641\u064e \u0642\u064e\u062f\u064e\u0651\u0631\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0646\u064e\u0638\u064e\u0631\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0639\u064e\u0628\u064e\u0633\u064e \u0648\u064e\u0628\u064e\u0633\u064e\u0631\u064e",
"\u062b\u064f\u0645\u064e\u0651 \u0623\u064e\u062f\u0652\u0628\u064e\u0631\u064e \u0648\u064e\u0627\u0633\u0652\u062a\u064e\u0643\u0652\u0628\u064e\u0631\u064e",
"\u0641\u064e\u0642\u064e\u0627\u0644\u064e \u0625\u0650\u0646\u0652 \u0647\u064e\u0670\u0630\u064e\u0627 \u0625\u0650\u0644\u064e\u0651\u0627 \u0633\u0650\u062d\u0652\u0631\u064c \u064a\u064f\u0624\u0652\u062b\u064e\u0631\u064f",
"\u0625\u0650\u0646\u0652 \u0647\u064e\u0670\u0630\u064e\u0627 \u0625\u0650\u0644\u064e\u0651\u0627 \u0642\u064e\u0648\u0652\u0644\u064f \u0627\u0644\u0652\u0628\u064e\u0634\u064e\u0631\u0650",
"\u0633\u064e\u0623\u064f\u0635\u0652\u0644\u0650\u064a\u0647\u0650 \u0633\u064e\u0642\u064e\u0631\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e \u0645\u064e\u0627 \u0633\u064e\u0642\u064e\u0631\u064f",
"\u0644\u064e\u0627 \u062a\u064f\u0628\u0652\u0642\u0650\u064a \u0648\u064e\u0644\u064e\u0627 \u062a\u064e\u0630\u064e\u0631\u064f",
"\u0644\u064e\u0648\u064e\u0651\u0627\u062d\u064e\u0629\u064c \u0644\u0650\u0644\u0652\u0628\u064e\u0634\u064e\u0631\u0650",
"\u0639\u064e\u0644\u064e\u064a\u0652\u0647\u064e\u0627 \u062a\u0650\u0633\u0652\u0639\u064e\u0629\u064e \u0639\u064e\u0634\u064e\u0631\u064e",
"\u0648\u064e\u0645\u064e\u0627 \u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u064e \u0627\u0644\u0646\u064e\u0651\u0627\u0631\u0650 \u0625\u0650\u0644\u064e\u0651\u0627 \u0645\u064e\u0644\u064e\u0627\u0626\u0650\u0643\u064e\u0629\u064b \u06d9 \u0648\u064e\u0645\u064e\u0627 \u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627 \u0639\u0650\u062f\u064e\u0651\u062a\u064e\u0647\u064f\u0645\u0652 \u0625\u0650\u0644\u064e\u0651\u0627 \u0641\u0650\u062a\u0652\u0646\u064e\u0629\u064b \u0644\u0650\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627 \u0644\u0650\u064a\u064e\u0633\u0652\u062a\u064e\u064a\u0652\u0642\u0650\u0646\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0623\u064f\u0648\u062a\u064f\u0648\u0627 \u0627\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0648\u064e\u064a\u064e\u0632\u0652\u062f\u064e\u0627\u062f\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u0625\u0650\u064a\u0645\u064e\u0627\u0646\u064b\u0627 \u0648\u064e\u0644\u064e\u0627 \u064a\u064e\u0631\u0652\u062a\u064e\u0627\u0628\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0623\u064f\u0648\u062a\u064f\u0648\u0627 \u0627\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u064e \u0648\u064e\u0627\u0644\u0652\u0645\u064f\u0624\u0652\u0645\u0650\u0646\u064f\u0648\u0646\u064e \u0648\u064e\u0644\u0650\u064a\u064e\u0642\u064f\u0648\u0644\u064e \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0641\u0650\u064a \u0642\u064f\u0644\u064f\u0648\u0628\u0650\u0647\u0650\u0645\u0652 \u0645\u064e\u0631\u064e\u0636\u064c \u0648\u064e\u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u064f\u0648\u0646\u064e \u0645\u064e\u0627\u0630\u064e\u0627 \u0623\u064e\u0631\u064e\u0627\u062f\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0628\u0650\u0647\u064e\u0670\u0630\u064e\u0627 \u0645\u064e\u062b\u064e\u0644\u064b\u0627 \u0643\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e \u064a\u064f\u0636\u0650\u0644\u064f\u0651 \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0645\u064e\u0646\u0652 \u064a\u064e\u0634\u064e\u0627\u0621\u064f \u0648\u064e\u064a\u064e\u0647\u0652\u062f\u0650\u064a \u0645\u064e\u0646\u0652 \u064a\u064e\u0634\u064e\u0627\u0621\u064f \u0648\u064e\u0645\u064e\u0627 \u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f \u062c\u064f\u0646\u064f\u0648\u062f\u064e \u0631\u064e\u0628\u0650\u0651\u0643\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0647\u064f\u0648\u064e \u0648\u064e\u0645\u064e\u0627 \u0647\u0650\u064a\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0630\u0650\u0643\u0652\u0631\u064e\u0649\u0670 \u0644\u0650\u0644\u0652\u0628\u064e\u0634\u064e\u0631\u0650",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0648\u064e\u0627\u0644\u0652\u0642\u064e\u0645\u064e\u0631\u0650",
"\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650 \u0625\u0650\u0630\u0652 \u0623\u064e\u062f\u0652\u0628\u064e\u0631\u064e",
"\u0648\u064e\u0627\u0644\u0635\u064f\u0651\u0628\u0652\u062d\u0650 \u0625\u0650\u0630\u064e\u0627 \u0623\u064e\u0633\u0652\u0641\u064e\u0631\u064e",
"\u0625\u0650\u0646\u064e\u0651\u0647\u064e\u0627 \u0644\u064e\u0625\u0650\u062d\u0652\u062f\u064e\u0649 \u0627\u0644\u0652\u0643\u064f\u0628\u064e\u0631\u0650",
"\u0646\u064e\u0630\u0650\u064a\u0631\u064b\u0627 \u0644\u0650\u0644\u0652\u0628\u064e\u0634\u064e\u0631\u0650",
"\u0644\u0650\u0645\u064e\u0646\u0652 \u0634\u064e\u0627\u0621\u064e \u0645\u0650\u0646\u0652\u0643\u064f\u0645\u0652 \u0623\u064e\u0646\u0652 \u064a\u064e\u062a\u064e\u0642\u064e\u062f\u064e\u0651\u0645\u064e \u0623\u064e\u0648\u0652 \u064a\u064e\u062a\u064e\u0623\u064e\u062e\u064e\u0651\u0631\u064e",
"\u0643\u064f\u0644\u064f\u0651 \u0646\u064e\u0641\u0652\u0633\u064d \u0628\u0650\u0645\u064e\u0627 \u0643\u064e\u0633\u064e\u0628\u064e\u062a\u0652 \u0631\u064e\u0647\u0650\u064a\u0646\u064e\u0629\u064c",
"\u0625\u0650\u0644\u064e\u0651\u0627 \u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u064e \u0627\u0644\u0652\u064a\u064e\u0645\u0650\u064a\u0646\u0650",
"\u0641\u0650\u064a \u062c\u064e\u0646\u064e\u0651\u0627\u062a\u064d \u064a\u064e\u062a\u064e\u0633\u064e\u0627\u0621\u064e\u0644\u064f\u0648\u0646\u064e",
"\u0639\u064e\u0646\u0650 \u0627\u0644\u0652\u0645\u064f\u062c\u0652\u0631\u0650\u0645\u0650\u064a\u0646\u064e",
"\u0645\u064e\u0627 \u0633\u064e\u0644\u064e\u0643\u064e\u0643\u064f\u0645\u0652 \u0641\u0650\u064a \u0633\u064e\u0642\u064e\u0631\u064e",
"\u0642\u064e\u0627\u0644\u064f\u0648\u0627 \u0644\u064e\u0645\u0652 \u0646\u064e\u0643\u064f \u0645\u0650\u0646\u064e \u0627\u0644\u0652\u0645\u064f\u0635\u064e\u0644\u0650\u0651\u064a\u0646\u064e",
"\u0648\u064e\u0644\u064e\u0645\u0652 \u0646\u064e\u0643\u064f \u0646\u064f\u0637\u0652\u0639\u0650\u0645\u064f \u0627\u0644\u0652\u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0643\u064f\u0646\u064e\u0651\u0627 \u0646\u064e\u062e\u064f\u0648\u0636\u064f \u0645\u064e\u0639\u064e \u0627\u0644\u0652\u062e\u064e\u0627\u0626\u0650\u0636\u0650\u064a\u0646\u064e",
"\u0648\u064e\u0643\u064f\u0646\u064e\u0651\u0627 \u0646\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f \u0628\u0650\u064a\u064e\u0648\u0652\u0645\u0650 \u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650",
"\u062d\u064e\u062a\u064e\u0651\u0649\u0670 \u0623\u064e\u062a\u064e\u0627\u0646\u064e\u0627 \u0627\u0644\u0652\u064a\u064e\u0642\u0650\u064a\u0646\u064f",
"\u0641\u064e\u0645\u064e\u0627 \u062a\u064e\u0646\u0652\u0641\u064e\u0639\u064f\u0647\u064f\u0645\u0652 \u0634\u064e\u0641\u064e\u0627\u0639\u064e\u0629\u064f \u0627\u0644\u0634\u064e\u0651\u0627\u0641\u0650\u0639\u0650\u064a\u0646\u064e",
"\u0641\u064e\u0645\u064e\u0627 \u0644\u064e\u0647\u064f\u0645\u0652 \u0639\u064e\u0646\u0650 \u0627\u0644\u062a\u064e\u0651\u0630\u0652\u0643\u0650\u0631\u064e\u0629\u0650 \u0645\u064f\u0639\u0652\u0631\u0650\u0636\u0650\u064a\u0646\u064e",
"\u0643\u064e\u0623\u064e\u0646\u064e\u0651\u0647\u064f\u0645\u0652 \u062d\u064f\u0645\u064f\u0631\u064c \u0645\u064f\u0633\u0652\u062a\u064e\u0646\u0652\u0641\u0650\u0631\u064e\u0629\u064c",
"\u0641\u064e\u0631\u064e\u0651\u062a\u0652 \u0645\u0650\u0646\u0652 \u0642\u064e\u0633\u0652\u0648\u064e\u0631\u064e\u0629\u064d",
"\u0628\u064e\u0644\u0652 \u064a\u064f\u0631\u0650\u064a\u062f\u064f \u0643\u064f\u0644\u064f\u0651 \u0627\u0645\u0652\u0631\u0650\u0626\u064d \u0645\u0650\u0646\u0652\u0647\u064f\u0645\u0652 \u0623\u064e\u0646\u0652 \u064a\u064f\u0624\u0652\u062a\u064e\u0649\u0670 \u0635\u064f\u062d\u064f\u0641\u064b\u0627 \u0645\u064f\u0646\u064e\u0634\u064e\u0651\u0631\u064e\u0629\u064b",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u06d6 \u0628\u064e\u0644\u0652 \u0644\u064e\u0627 \u064a\u064e\u062e\u064e\u0627\u0641\u064f\u0648\u0646\u064e \u0627\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064e",
"\u0643\u064e\u0644\u064e\u0651\u0627 \u0625\u0650\u0646\u064e\u0651\u0647\u064f \u062a\u064e\u0630\u0652\u0643\u0650\u0631\u064e\u0629\u064c",
"\u0641\u064e\u0645\u064e\u0646\u0652 \u0634\u064e\u0627\u0621\u064e \u0630\u064e\u0643\u064e\u0631\u064e\u0647\u064f",
"\u0648\u064e\u0645\u064e\u0627 \u064a\u064e\u0630\u0652\u0643\u064f\u0631\u064f\u0648\u0646\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0623\u064e\u0646\u0652 \u064a\u064e\u0634\u064e\u0627\u0621\u064e \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u06da \u0647\u064f\u0648\u064e \u0623\u064e\u0647\u0652\u0644\u064f \u0627\u0644\u062a\u064e\u0651\u0642\u0652\u0648\u064e\u0649\u0670 \u0648\u064e\u0623\u064e\u0647\u0652\u0644\u064f \u0627\u0644\u0652\u0645\u064e\u063a\u0652\u0641\u0650\u0631\u064e\u0629\u0650"]}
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
["\u0645\u0650\u0646\u0652","dari",114,4,48],["\u0645\u064e\u0627","apa / tidak / yang",113,2,44],["\u0625\u0650\u0646\u064e\u0651","sesungguhnya",108,3,44],["\u0648\u064e\u0645\u064e\u0627","dan apa / dan tidak",111,2,42],["\u0641\u0650\u064a","di dalam",114,5,36],["\u064a\u064e\u0648\u0652\u0645\u064e\u0626\u0650\u0630\u064d","pada hari itu",102,8,32],["\u0625\u0650\u0630\u064e\u0627","apabila",113,3,29],["\u0644\u064e\u0627","tidak / jangan",109,2,27],["\u0625\u0650\u0644\u064e\u0651\u0627","kecuali",103,3,27],["\u062b\u064f\u0645\u064e\u0651","kemudian",102,4,27],["\u0648\u064e\u0625\u0650\u0630\u064e\u0627","dan apabila",84,3,26],["\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e","orang-orang yang",107,5,25],["\u0643\u064e\u0644\u064e\u0651\u0627","sekali-kali tidak",104,4,25],["\u0627\u0644\u0644\u064e\u0651\u0647\u064f","Allah",112,1,24],["\u0627\u0644\u0652\u0625\u0650\u0646\u0652\u0633\u064e\u0627\u0646\u064f","manusia",103,2,24],["\u0648\u064e\u0644\u064e\u0627","dan tidak",109,3,22],["\u064a\u064e\u0648\u0652\u0645\u064e","hari",101,4,22],["\u0641\u0650\u064a\u0647\u064e\u0627","di dalamnya",98,3,19],["\u0625\u0650\u0644\u064e\u0649\u0670","kepada",96,8,19],["\u0627\u0644\u064e\u0651\u0630\u0650\u064a","yang",114,5,17],
["\u0631\u064e\u0628\u0650\u0651\u0643\u064e","Tuhanmu",110,3,17],["\u0643\u064e\u0627\u0646\u064e","adalah (dahulu)",110,3,14],["\u0648\u064e\u064a\u0652\u0644\u064c","celakalah",104,1,13],["\u0625\u0650\u0646\u064e\u0651\u0647\u064f","sesungguhnya dia",110,3,12],["\u0623\u064e\u0644\u064e\u0645\u0652","bukankah / tidakkah",105,1,12],["\u0623\u064e\u062f\u0652\u0631\u064e\u0627\u0643\u064e","memberitahumu",104,5,12],["\u0628\u064e\u0644\u0652","bahkan",89,17,12],["\u0644\u064e\u0647\u064f","baginya",112,4,11],["\u0639\u064e\u0644\u064e\u0649\u0670","atas",107,3,11],["\u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650\u0645\u0652","atas mereka",105,3,11],["\u0644\u0650\u0644\u0652\u0645\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u0650\u064a\u0646\u064e","bagi orang-orang yang mendustakan",83,10,11],["\u0647\u064f\u0648\u064e","dia",112,1,10],["\u0644\u064e\u0645\u0652","tidak (pernah)",112,3,10],["\u0647\u064f\u0645\u0652","mereka",107,5,10],["\u0630\u064e\u0670\u0644\u0650\u0643\u064e","itu",100,7,10],["\u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650","manusia",114,1,9],["\u0625\u0650\u0646\u064e\u0651\u0627","sesungguhnya Kami",108,1,9],["\u0639\u064e\u0646\u0650","dari / tentang",107,5,9],["\u0622\u0645\u064e\u0646\u064f\u0648\u0627","mereka beriman",103,3,9],["\u0628\u0650\u0647\u0650","dengannya",100,4,9],
["\u0623\u064e\u0648\u0652","atau",96,12,9],["\u0644\u064e\u0647\u064f\u0645\u0652","bagi mereka",91,13,9],["\u0634\u064e\u0627\u0621\u064e","menghendaki",87,7,9],["\u0647\u064e\u0670\u0630\u064e\u0627","ini",106,3,8],["\u0643\u064e\u064a\u0652\u0641\u064e","bagaimana",105,1,8],["\u0648\u064e\u0623\u064e\u0645\u064e\u0651\u0627","dan adapun",101,8,8],["\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u064f","bumi",99,1,8],["\u0641\u064e\u0625\u0650\u0630\u064e\u0627","maka apabila",94,7,8],["\u0634\u064e\u0631\u0650\u0651","kejahatan",114,4,7],["\u064a\u064e\u0627","wahai",109,1,7],["\u0644\u064e\u0641\u0650\u064a","benar-benar dalam",103,2,7],["\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u0650","demi malam",93,2,7],["\u0641\u064e\u0644\u064e\u0627","maka janganlah",93,9,7],["\u0647\u064e\u0644\u0652","apakah",89,5,7],["\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u064f","langit",88,18,7],["\u0623\u064e\u062d\u064e\u062f\u064c","Maha Esa",112,1,6],["\u0630\u064e\u0627\u062a\u0650","yang mempunyai",111,3,6],["\u0641\u064e\u0623\u064e\u0645\u064e\u0651\u0627","maka adapun",101,6,6],["\u0643\u064e\u0641\u064e\u0631\u064f\u0648\u0627","mereka kafir",98,1,6],["\u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650","agama / pembalasan",98,5,6],
["\u0643\u064f\u0644\u064f\u0651","setiap",97,4,6],["\u0644\u064e\u0643\u064e","bagimu",94,1,6],["\u064a\u064e\u0634\u064e\u0627\u0621\u064e","Dia kehendaki",81,29,6],["\u062e\u064e\u0644\u064e\u0642\u064e","Dia ciptakan",113,2,5],["\u0644\u064e\u0643\u064f\u0645\u0652","bagi kalian",109,6,5],["\u0648\u064e\u0639\u064e\u0645\u0650\u0644\u064f\u0648\u0627","dan mengerjakan",103,3,5],["\u0627\u0644\u0635\u064e\u0651\u0627\u0644\u0650\u062d\u064e\u0627\u062a\u0650","amal saleh",103,3,5],["\u0627\u0644\u0652\u062c\u064e\u062d\u0650\u064a\u0645\u064e","neraka Jahim",102,6,5],["\u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064f","gunung-gunung",101,5,5],["\u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f","dia mengetahui",100,9,5],["\u0641\u064e\u0645\u064e\u0646\u0652","maka barang siapa",99,7,5],["\u0627\u0644\u0652\u0643\u0650\u062a\u064e\u0627\u0628\u064e","kitab",98,1,5],["\u0623\u064f\u0648\u0644\u064e\u0670\u0626\u0650\u0643\u064e","mereka itu",98,6,5],["\u0644\u0650\u0645\u064e\u0646\u0652","bagi orang yang",98,8,5],["\u0647\u0650\u064a\u064e","ia (itu)",97,5,5],["\u0641\u064e\u0645\u064e\u0627","maka apa",95,7,5],["\u0631\u064e\u0628\u0650\u0651\u0647\u0650","Tuhannya",92,20,5],["\u0648\u064e\u0627\u0644\u0652\u0623\u064e\u0631\u0652\u0636\u0650","dan bumi",91,6,5],["\u0623\u064f\u0642\u0652\u0633\u0650\u0645\u064f","aku bersumpah",90,1,5],["\u0630\u0650\u064a","yang memiliki",90,14,5],
["\u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u064f","penghuni / golongan",90,18,5],["\u0646\u064e\u0641\u0652\u0633\u064c","jiwa",86,4,5],["\u0628\u0650\u0645\u064e\u0627","terhadap apa",84,23,5],["\u0648\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627","dan Kami jadikan",78,9,5],["\u0642\u064f\u0644\u0652","katakanlah",114,1,4],["\u0648\u064e\u0645\u0650\u0646\u0652","dan dari",113,3,4],["\u0639\u064e\u0646\u0652\u0647\u064f","darinya",111,2,4],["\u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627","wahai (orang-orang)",109,1,4],["\u0623\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e","tahukah kamu",107,1,4],["\u0646\u064e\u0627\u0631\u064c","api",104,6,4],["\u0625\u0650\u0646\u064e\u0651\u0647\u064e\u0627","sesungguhnya ia",104,8,4],["\u0648\u064e\u062a\u064e\u0648\u064e\u0627\u0635\u064e\u0648\u0652\u0627","dan saling menasihati",103,3,4],["\u062d\u064e\u062a\u064e\u0651\u0649\u0670","sampai",102,2,4],["\u062e\u064e\u064a\u0652\u0631\u064c","lebih baik",98,7,4],["\u0648\u064e\u062a\u064e\u0648\u064e\u0644\u064e\u0651\u0649\u0670","dan berpaling",96,13,4],["\u0641\u064e\u0625\u0650\u0646\u064e\u0651","maka sesungguhnya",94,5,4],["\u0639\u064e\u0644\u064e\u064a\u0652\u0646\u064e\u0627","kewajiban Kami",92,12,4],["\u0648\u064e\u0627\u0644\u0652\u0642\u064e\u0645\u064e\u0631\u0650","dan bulan",91,2,4],["\u0648\u064e\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0621\u0650","demi langit",91,5,4],["\u0625\u0650\u0630\u0652","ketika",91,12,4],
["\u0623\u064e\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f","apakah dia mengira",90,5,4],["\u062d\u064e\u062f\u0650\u064a\u062b\u064f","berita",88,1,4],["\u0648\u064f\u062c\u064f\u0648\u0647\u064c","wajah-wajah",88,2,4],["\u0625\u0650\u0646\u064e\u0651\u0645\u064e\u0627","sesungguhnya hanyalah",88,21,4],["\u0639\u064e\u0644\u064e\u064a\u0652\u0647\u064e\u0627","atasnya (perempuan)",86,4,4],["\u0645\u064e\u0627\u0621\u064d","air",86,6,4],["\u0625\u0650\u0646\u064e\u0651\u0647\u064f\u0645\u0652","sesungguhnya mereka",86,15,4],["\u0645\u0650\u0646\u0652\u0647\u064f\u0645\u0652","dari mereka",85,8,4],["\u0643\u0650\u062a\u064e\u0627\u0628\u064e","catatan amal",83,7,4],["\u0643\u064e\u0627\u0646\u064f\u0648\u0627","mereka dahulu",83,14,4],["\u0627\u0644\u0652\u0623\u064e\u0628\u0652\u0631\u064e\u0627\u0631\u064e","orang-orang yang berbakti",83,18,4],["\u0627\u0644\u0652\u0641\u064e\u0635\u0652\u0644\u0650","keputusan",78,17,4],["\u062c\u064e\u0632\u064e\u0627\u0621\u064b","balasan",78,26,4],["\u0648\u064e\u0644\u064e\u0645\u0652","dan tidak (pernah)",112,3,3],["\u064a\u064e\u0643\u064f\u0646\u0652","ada / menjadi",112,4,3],["\u0646\u064e\u0627\u0631\u064b\u0627","api (yang menyala)",111,3,3],["\u062f\u0650\u064a\u0646\u0650","agama",110,2,3],["\u0623\u064e\u0639\u0652\u0628\u064f\u062f\u064f","aku menyembah",109,2,3],["\u0628\u0650\u0627\u0644\u062f\u0650\u0651\u064a\u0646\u0650","hari pembalasan",107,1,3],["\u0627\u0644\u0652\u064a\u064e\u062a\u0650\u064a\u0645\u064e","anak yatim",107,2,3],
["\u0637\u064e\u0639\u064e\u0627\u0645\u0650","makanan",107,3,3],["\u0627\u0644\u0652\u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u0650","orang miskin",107,3,3],["\u0631\u064e\u0628\u064e\u0651","Tuhan",106,3,3],["\u0645\u064e\u0627\u0644\u064b\u0627","harta",104,2,3],["\u062a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e","kalian mengetahui",102,3,3],["\u0627\u0644\u0652\u064a\u064e\u0642\u0650\u064a\u0646\u0650","keyakinan",102,5,3],["\u0639\u064e\u064a\u0652\u0646\u064e","mata air",102,7,3],["\u0627\u0644\u0652\u0642\u064e\u0627\u0631\u0650\u0639\u064e\u0629\u064f","hari kiamat",101,1,3],["\u0631\u064e\u0627\u0636\u0650\u064a\u064e\u0629\u064d","yang memuaskan",101,7,3],["\u064a\u064e\u0631\u064e\u0647\u064f","dia akan melihatnya",99,7,3],["\u0623\u064e\u0647\u0652\u0644\u0650","ahli (pemilik)",98,1,3],["\u0631\u064e\u0633\u064f\u0648\u0644\u064c","seorang rasul",98,2,3],["\u0623\u064f\u0648\u062a\u064f\u0648\u0627","diberi",98,4,3],["\u0628\u064e\u0639\u0652\u062f\u0650","sesudah",98,4,3],["\u062c\u064e\u0647\u064e\u0646\u064e\u0651\u0645\u064e","neraka Jahanam",98,6,3],["\u0631\u064e\u0628\u0650\u0651\u0647\u0650\u0645\u0652","Tuhan mereka",98,8,3],["\u062c\u064e\u0646\u064e\u0651\u0627\u062a\u064f","kebun-kebun (surga)",98,8,3],["\u0644\u064e\u064a\u0652\u0644\u064e\u0629\u064f","malam",97,1,3],["\u0627\u0644\u0652\u0642\u064e\u062f\u0652\u0631\u0650","kemuliaan",97,1,3],["\u0643\u064e\u0630\u064e\u0651\u0628\u064e","mendustakan",96,13,3],
["\u0627\u0644\u0652\u0628\u064e\u0644\u064e\u062f\u0650","negeri",95,3,3],["\u062e\u064e\u0644\u064e\u0642\u0652\u0646\u064e\u0627","Kami ciptakan",95,4,3],["\u063a\u064e\u064a\u0652\u0631\u064f","tiada / selain",95,6,3],["\u0645\u064e\u0639\u064e","bersama",94,5,3],["\u064a\u064f\u063a\u0652\u0646\u0650\u064a","bermanfaat",92,11,3],["\u0648\u064e\u0625\u0650\u0646\u064e\u0651","dan sesungguhnya",92,13,3],["\u0641\u064e\u0642\u064e\u0627\u0644\u064e","maka berkata",91,13,3],["\u0628\u0650\u0647\u064e\u0670\u0630\u064e\u0627","dengan (di) ini",90,1,3],["\u0639\u064e\u0644\u064e\u064a\u0652\u0647\u0650","atasnya",90,5,3],["\u064a\u064e\u0642\u064f\u0648\u0644\u064f","dia berkata",90,6,3],["\u0646\u064e\u062c\u0652\u0639\u064e\u0644\u0650","Kami jadikan",90,8,3],["\u0639\u064e\u0630\u064e\u0627\u0628\u064f","azab",89,13,3],["\u0635\u064e\u0641\u064b\u0651\u0627","berbaris",89,22,3],["\u0627\u0644\u0630\u0650\u0651\u0643\u0652\u0631\u064e\u0649\u0670","peringatan",89,23,3],["\u0623\u064e\u062a\u064e\u0627\u0643\u064e","telah datang kepadamu",88,1,3],["\u064a\u064e\u0646\u0652\u0638\u064f\u0631\u064f\u0648\u0646\u064e","mereka memperhatikan",88,17,3],["\u0648\u064e\u0625\u0650\u0644\u064e\u0649","dan kepada",88,18,3],["\u0623\u064e\u0646\u0652\u062a\u064e","engkau",88,21,3],["\u0627\u0633\u0652\u0645\u064e","nama",87,1,3],["\u0642\u064e\u062f\u064e\u0651\u0631\u064e","menentukan kadar",87,3,3],
["\u064a\u064e\u062e\u0652\u0634\u064e\u0649\u0670","takut (kepada Allah)",87,10,3],["\u0627\u0644\u0646\u064e\u0651\u0627\u0631\u0650","neraka",87,12,3],["\u0627\u0644\u0652\u0643\u064f\u0628\u0652\u0631\u064e\u0649\u0670","yang besar",87,12,3],["\u0642\u064f\u062a\u0650\u0644\u064e","binasalah",85,4,3],["\u0648\u064e\u0627\u0644\u0644\u064e\u0651\u0647\u064f","dan Allah",85,9,3],["\u0634\u064e\u064a\u0652\u0621\u064d","sesuatu",85,9,3],["\u064a\u064f\u0631\u0650\u064a\u062f\u064f","Dia kehendaki",85,16,3],["\u062d\u0650\u0633\u064e\u0627\u0628\u064b\u0627","hisab (perhitungan)",84,8,3],["\u0623\u064e\u0647\u0652\u0644\u0650\u0647\u0650","keluarganya",84,9,3],["\u0628\u0650\u064a\u064e\u0648\u0652\u0645\u0650","pada hari",83,11,3],["\u0643\u064f\u0646\u0652\u062a\u064f\u0645\u0652","kalian dahulu",83,17,3],["\u062a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e","kalian dustakan",83,17,3],["\u0627\u0644\u0652\u0623\u064e\u0631\u064e\u0627\u0626\u0650\u0643\u0650","dipan-dipan",83,23,3],["\u0639\u064e\u064a\u0652\u0646\u064b\u0627","mata air",83,28,3],["\u0628\u0650\u0647\u064e\u0627","darinya",83,28,3],["\u0642\u064e\u0627\u0644\u064f\u0648\u0627","mereka berkata",83,32,3],["\u0645\u0650\u0646\u0652\u0643\u064f\u0645\u0652","di antara kalian",81,28,3],["\u062a\u064e\u0630\u0652\u0643\u0650\u0631\u064e\u0629\u064c","peringatan (pelajaran)",80,11,3],["\u0646\u064f\u0637\u0652\u0641\u064e\u0629\u064d","setetes air",80,19,3],["\u0623\u064e\u062f\u0652\u0628\u064e\u0631\u064e","berpaling pergi",79,22,3],
["\u0627\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064e","akhirat",79,25,3],["\u0639\u064e\u0630\u064e\u0627\u0628\u064b\u0627","siksa",78,30,3],["\u0643\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e","demikianlah",77,18,3],["\u064a\u064e\u0648\u0652\u0645\u064b\u0627","suatu hari",76,7,3],["\u0641\u0650\u0636\u064e\u0651\u0629\u064d","perak",76,15,3],["\u0633\u064e\u0642\u064e\u0631\u064e","neraka Saqar",74,26,3],["\u0644\u0650\u0644\u0652\u0628\u064e\u0634\u064e\u0631\u0650","bagi manusia",74,29,3],["\u0623\u064e\u0639\u064f\u0648\u0630\u064f","aku berlindung",114,1,2],["\u0628\u0650\u0631\u064e\u0628\u0650\u0651","kepada Tuhan",114,1,2],["\u0644\u064e\u0647\u064e\u0628\u064d","gejolak api",111,1,2],["\u0645\u064e\u0627\u0644\u064f\u0647\u064f","hartanya",111,2,2],["\u0623\u064e\u0641\u0652\u0648\u064e\u0627\u062c\u064b\u0627","berbondong-bondong",110,2,2],["\u0623\u064e\u0646\u0652\u062a\u064f\u0645\u0652","kalian",109,3,2],["\u0639\u064e\u0627\u0628\u0650\u062f\u064f\u0648\u0646\u064e","penyembah (kalian)",109,3,2],["\u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f","mendustakan (dia)",107,1,2],["\u0641\u064e\u0630\u064e\u0670\u0644\u0650\u0643\u064e","maka itulah",107,2,2],["\u062c\u064f\u0648\u0639\u064d","kelaparan",106,4,2],["\u062a\u064e\u0631\u064e","engkau perhatikan",105,1,2],["\u0641\u064e\u0639\u064e\u0644\u064e","bertindak",105,1,2],["\u0644\u0650\u0643\u064f\u0644\u0650\u0651","bagi setiap",104,1,2],
["\u0627\u0644\u0652\u062d\u064f\u0637\u064e\u0645\u064e\u0629\u0650","neraka Huthamah",104,4,2],["\u0627\u0644\u064e\u0651\u062a\u0650\u064a","yang (perempuan)",104,7,2],["\u0645\u064f\u0624\u0652\u0635\u064e\u062f\u064e\u0629\u064c","ditutup rapat",104,8,2],["\u0628\u0650\u0627\u0644\u0635\u064e\u0651\u0628\u0652\u0631\u0650","dengan kesabaran",103,3,2],["\u0633\u064e\u0648\u0652\u0641\u064e","kelak",102,3,2],["\u0627\u0644\u0646\u064e\u0651\u0639\u0650\u064a\u0645\u0650","kenikmatan",102,8,2],["\u0645\u064e\u0648\u064e\u0627\u0632\u0650\u064a\u0646\u064f\u0647\u064f","timbangannya",101,6,2],["\u062d\u064e\u0627\u0645\u0650\u064a\u064e\u0629\u064c","sangat panas",101,11,2],["\u0648\u064e\u0625\u0650\u0646\u064e\u0651\u0647\u064f","dan sesungguhnya dia",100,7,2],["\u0644\u064e\u0634\u064e\u062f\u0650\u064a\u062f\u064c","sangat (kuat)",100,8,2],["\u0623\u064e\u0641\u064e\u0644\u064e\u0627","maka apakah tidak",100,9,2],["\u0627\u0644\u0652\u0642\u064f\u0628\u064f\u0648\u0631\u0650","kubur",100,9,2],["\u0628\u0650\u0647\u0650\u0645\u0652","tentang mereka",100,11,2],["\u0648\u064e\u0642\u064e\u0627\u0644\u064e","dan berkata",99,3,2],["\u0644\u064e\u0647\u064e\u0627","kepadanya",99,3,2],["\u0628\u0650\u0623\u064e\u0646\u064e\u0651","karena sesungguhnya",99,5,2],["\u064a\u064e\u0639\u0652\u0645\u064e\u0644\u0652","mengerjakan",99,7,2],["\u0645\u0650\u062b\u0652\u0642\u064e\u0627\u0644\u064e","seberat",99,7,2],["\u0630\u064e\u0631\u064e\u0651\u0629\u064d","zarah (debu terkecil)",99,7,2],["\u0648\u064e\u0627\u0644\u0652\u0645\u064f\u0634\u0652\u0631\u0650\u0643\u0650\u064a\u0646\u064e","dan orang-orang musyrik",98,1,2],
["\u0627\u0644\u0652\u0628\u064e\u064a\u0650\u0651\u0646\u064e\u0629\u064f","bukti yang nyata",98,1,2],["\u0635\u064f\u062d\u064f\u0641\u064b\u0627","lembaran-lembaran",98,2,2],["\u0645\u064f\u0637\u064e\u0647\u064e\u0651\u0631\u064e\u0629\u064b","yang disucikan",98,2,2],["\u062e\u064e\u0627\u0644\u0650\u062f\u0650\u064a\u0646\u064e","kekal",98,6,2],["\u0627\u0644\u0652\u0628\u064e\u0631\u0650\u064a\u064e\u0651\u0629\u0650","makhluk",98,6,2],["\u0639\u0650\u0646\u0652\u062f\u064e","di sisi",98,8,2],["\u062a\u064e\u062c\u0652\u0631\u0650\u064a","mengalir",98,8,2],["\u062a\u064e\u062d\u0652\u062a\u0650\u0647\u064e\u0627","bawahnya",98,8,2],["\u0627\u0644\u0652\u0623\u064e\u0646\u0652\u0647\u064e\u0627\u0631\u064f","sungai-sungai",98,8,2],["\u0627\u0642\u0652\u0631\u064e\u0623\u0652","bacalah",96,1,2],["\u0639\u064e\u0644\u064e\u0651\u0645\u064e","mengajarkan",96,4,2],["\u0631\u064e\u0622\u0647\u064f","melihat dirinya",96,7,2],["\u0627\u0633\u0652\u062a\u064e\u063a\u0652\u0646\u064e\u0649\u0670","merasa cukup",96,7,2],["\u0635\u064e\u0644\u064e\u0651\u0649\u0670","dia salat",96,10,2],["\u064a\u064e\u0631\u064e\u0649\u0670","melihat",96,14,2],["\u0644\u064e\u0642\u064e\u062f\u0652","sungguh",95,4,2],["\u0641\u064e\u0644\u064e\u0647\u064f\u0645\u0652","maka bagi mereka",95,6,2],["\u0623\u064e\u062c\u0652\u0631\u064c","pahala",95,6,2],["\u0645\u064e\u0645\u0652\u0646\u064f\u0648\u0646\u064d","terputus",95,6,2],["\u0623\u064e\u0644\u064e\u064a\u0652\u0633\u064e","bukankah",95,8,2],
["\u0627\u0644\u0652\u0639\u064f\u0633\u0652\u0631\u0650","kesulitan",94,5,2],["\u064a\u064f\u0633\u0652\u0631\u064b\u0627","kemudahan",94,5,2],["\u0627\u0644\u0652\u0623\u064f\u0648\u0644\u064e\u0649\u0670","yang permulaan",93,4,2],["\u0648\u064e\u0644\u064e\u0633\u064e\u0648\u0652\u0641\u064e","dan kelak",93,5,2],["\u064a\u064e\u062a\u0650\u064a\u0645\u064b\u0627","yatim",93,6,2],["\u0648\u064e\u0648\u064e\u062c\u064e\u062f\u064e\u0643\u064e","dan Dia mendapatimu",93,7,2],["\u0641\u064e\u0647\u064e\u062f\u064e\u0649\u0670","lalu Dia memberi petunjuk",93,7,2],["\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0647\u064e\u0627\u0631\u0650","dan siang",92,2,2],["\u0627\u0644\u0630\u064e\u0651\u0643\u064e\u0631\u064e","laki-laki",92,3,2],["\u0648\u064e\u0627\u0644\u0652\u0623\u064f\u0646\u0652\u062b\u064e\u0649\u0670","dan perempuan",92,3,2],["\u0628\u0650\u0627\u0644\u0652\u062d\u064f\u0633\u0652\u0646\u064e\u0649\u0670","(pahala) yang terbaik",92,6,2],["\u0641\u064e\u0633\u064e\u0646\u064f\u064a\u064e\u0633\u0650\u0651\u0631\u064f\u0647\u064f","maka Kami akan memudahkannya",92,7,2],["\u0644\u0650\u0644\u0652\u064a\u064f\u0633\u0652\u0631\u064e\u0649\u0670","menuju kemudahan",92,7,2],["\u0648\u064e\u0627\u0644\u0652\u0623\u064f\u0648\u0644\u064e\u0649\u0670","dan (kehidupan) dunia",92,13,2],["\u0627\u0644\u0652\u0623\u064e\u0634\u0652\u0642\u064e\u0649","orang yang paling celaka",92,15,2],["\u0627\u0644\u0652\u0623\u064e\u0639\u0652\u0644\u064e\u0649\u0670","Yang Mahatinggi",92,20,2],["\u0628\u064e\u0646\u064e\u0627\u0647\u064e\u0627","membangunnya",91,5,2],["\u0642\u064e\u062f\u0652","sungguh (telah)",91,9,2],["\u0623\u064e\u0641\u0652\u0644\u064e\u062d\u064e","beruntung",91,9,2],["\u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0627\u0647\u064e\u0627","lalu Dia meratakannya",91,14,2],
["\u0644\u064e\u0646\u0652","tidak akan",90,5,2],["\u0627\u0644\u0652\u0639\u064e\u0642\u064e\u0628\u064e\u0629\u064e","jalan yang mendaki",90,11,2],["\u0630\u064e\u0627","yang mempunyai (laki-laki)",90,15,2],["\u0645\u0650\u0633\u0652\u0643\u0650\u064a\u0646\u064b\u0627","orang miskin (seorang)",90,16,2],["\u0628\u0650\u0622\u064a\u064e\u0627\u062a\u0650\u0646\u064e\u0627","ayat-ayat Kami",90,19,2],["\u0627\u0644\u0652\u0628\u0650\u0644\u064e\u0627\u062f\u0650","negeri-negeri",89,8,2],["\u0648\u064e\u062b\u064e\u0645\u064f\u0648\u062f\u064e","dan kaum Tsamud",89,9,2],["\u0628\u0650\u0627\u0644\u0652\u0648\u064e\u0627\u062f\u0650","di lembah",89,9,2],["\u0627\u0628\u0652\u062a\u064e\u0644\u064e\u0627\u0647\u064f","mengujinya",89,15,2],["\u0641\u064e\u064a\u064e\u0642\u064f\u0648\u0644\u064f","maka dia berkata",89,15,2],["\u0631\u064e\u0628\u0650\u0651\u064a","Tuhanku",89,15,2],["\u062f\u064e\u0643\u064b\u0651\u0627","hancur berkeping-keping",89,21,2],["\u064a\u064e\u062a\u064e\u0630\u064e\u0643\u064e\u0651\u0631\u064f","ingat",89,23,2],["\u0644\u064e\u064a\u0652\u062a\u064e\u0646\u0650\u064a","alangkah baiknya aku",89,24,2],["\u0627\u0644\u0646\u064e\u0651\u0641\u0652\u0633\u064f","jiwa (itu)",89,27,2],["\u062e\u064e\u0627\u0634\u0650\u0639\u064e\u0629\u064c","tertunduk",88,2,2],["\u062c\u064e\u0646\u064e\u0651\u0629\u064d","surga",88,10,2],["\u0645\u064e\u0631\u0652\u0641\u064f\u0648\u0639\u064e\u0629\u064c","ditinggikan",88,13,2],["\u0648\u064e\u0623\u064e\u0643\u0652\u0648\u064e\u0627\u0628\u064c","dan gelas-gelas",88,14,2],["\u0641\u064e\u0630\u064e\u0643\u0650\u0651\u0631\u0652","maka berilah peringatan",88,21,2],
["\u0641\u064e\u0633\u064e\u0648\u064e\u0651\u0649\u0670","lalu menyempurnakan",87,2,2],["\u0648\u064e\u0627\u0644\u064e\u0651\u0630\u0650\u064a","dan yang",87,3,2],["\u0623\u064e\u062e\u0652\u0631\u064e\u062c\u064e","menumbuhkan",87,4,2],["\u062a\u064e\u0632\u064e\u0643\u064e\u0651\u0649\u0670","menyucikan diri",87,14,2],["\u0627\u0644\u0652\u062d\u064e\u064a\u064e\u0627\u0629\u064e","kehidupan",87,16,2],["\u0627\u0644\u062f\u064f\u0651\u0646\u0652\u064a\u064e\u0627","dunia",87,16,2],["\u0627\u0644\u0635\u064f\u0651\u062d\u064f\u0641\u0650","kitab-kitab",87,18,2],["\u0635\u064f\u062d\u064f\u0641\u0650","lembaran",87,19,2],["\u0644\u064e\u0645\u064e\u0651\u0627","melainkan",86,4,2],["\u0641\u064e\u0644\u0652\u064a\u064e\u0646\u0652\u0638\u064f\u0631\u0650","maka hendaklah memperhatikan",86,5,2],["\u0642\u064f\u0648\u064e\u0651\u0629\u064d","kekuatan",86,10,2],["\u0644\u064e\u0642\u064e\u0648\u0652\u0644\u064c","benar-benar firman",86,13,2],["\u0643\u064e\u064a\u0652\u062f\u064b\u0627","tipu daya",86,15,2],["\u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u0650\u064a\u0646\u064e","orang-orang kafir (itu)",86,17,2],["\u064a\u064e\u0641\u0652\u0639\u064e\u0644\u064f\u0648\u0646\u064e","mereka lakukan",85,7,2],["\u0627\u0644\u0633\u064e\u0651\u0645\u064e\u0627\u0648\u064e\u0627\u062a\u0650","langit-langit",85,9,2],["\u0648\u064e\u0647\u064f\u0648\u064e","dan Dia",85,14,2],["\u0627\u0644\u0652\u0639\u064e\u0631\u0652\u0634\u0650","Arsy",85,15,2],["\u0641\u0650\u0631\u0652\u0639\u064e\u0648\u0652\u0646\u064e","Firaun",85,18,2],["\u0648\u064e\u0623\u064e\u0630\u0650\u0646\u064e\u062a\u0652","dan patuh",84,2,2],
["\u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0647\u064e\u0627","kepada Tuhannya",84,2,2],["\u0648\u064e\u062d\u064f\u0642\u064e\u0651\u062a\u0652","dan sudah semestinya",84,2,2],["\u0623\u064f\u0648\u062a\u0650\u064a\u064e","diberikan",84,7,2],["\u0643\u0650\u062a\u064e\u0627\u0628\u064e\u0647\u064f","catatan amalnya",84,7,2],["\u0641\u064e\u0633\u064e\u0648\u0652\u0641\u064e","maka kelak",84,8,2],["\u0645\u064e\u0633\u0652\u0631\u064f\u0648\u0631\u064b\u0627","dengan gembira",84,9,2],["\u0628\u064e\u0644\u064e\u0649\u0670","tidak demikian",84,15,2],["\u0628\u064e\u0635\u0650\u064a\u0631\u064b\u0627","Maha Melihat",84,15,2],["\u064a\u064f\u0624\u0652\u0645\u0650\u0646\u064f\u0648\u0646\u064e","mereka beriman (kini)",84,20,2],["\u0627\u0644\u0652\u0642\u064f\u0631\u0652\u0622\u0646\u064f","Al-Qur'an",84,21,2],["\u064a\u064f\u0643\u064e\u0630\u0650\u0651\u0628\u064f\u0648\u0646\u064e","mereka mendustakan",84,22,2],["\u0644\u0650\u064a\u064e\u0648\u0652\u0645\u064d","pada suatu hari",83,5,2],["\u064a\u064e\u0642\u064f\u0648\u0645\u064f","berdiri",83,6,2],["\u0627\u0644\u0652\u0639\u064e\u0627\u0644\u064e\u0645\u0650\u064a\u0646\u064e","seluruh alam",83,6,2],["\u0627\u0644\u0652\u0641\u064f\u062c\u064e\u0651\u0627\u0631\u0650","orang-orang durhaka",83,7,2],["\u0633\u0650\u062c\u0650\u0651\u064a\u0646\u064d","Sijjin",83,7,2],["\u0645\u064e\u0631\u0652\u0642\u064f\u0648\u0645\u064c","tertulis",83,9,2],["\u0627\u0644\u0652\u0623\u064e\u0648\u064e\u0651\u0644\u0650\u064a\u0646\u064e","orang-orang terdahulu",83,13,2],["\u0642\u064f\u0644\u064f\u0648\u0628\u0650\u0647\u0650\u0645\u0652","hati mereka",83,14,2],["\u0627\u0644\u0652\u0645\u064f\u0642\u064e\u0631\u064e\u0651\u0628\u064f\u0648\u0646\u064e","yang didekatkan",83,21,2],
["\u0646\u064e\u0639\u0650\u064a\u0645\u064d","kenikmatan (surga)",83,22,2],["\u0646\u064e\u0636\u0652\u0631\u064e\u0629\u064e","berseri-seri",83,24,2],["\u064a\u064e\u0634\u0652\u0631\u064e\u0628\u064f","minum",83,28,2],["\u064a\u064e\u0636\u0652\u062d\u064e\u0643\u064f\u0648\u0646\u064e","menertawakan",83,29,2],["\u0627\u0646\u0652\u0642\u064e\u0644\u064e\u0628\u064f\u0648\u0627","kembali",83,31,2],["\u0647\u064e\u0670\u0624\u064f\u0644\u064e\u0627\u0621\u0650","mereka ini",83,32,2],["\u0627\u0644\u0652\u0643\u064f\u0641\u064e\u0651\u0627\u0631\u0650","orang-orang kafir (mereka)",83,34,2],["\u0627\u0644\u0652\u0628\u0650\u062d\u064e\u0627\u0631\u064f","lautan",82,3,2],["\u0639\u064e\u0644\u0650\u0645\u064e\u062a\u0652","mengetahui",82,5,2],["\u0642\u064e\u062f\u064e\u0651\u0645\u064e\u062a\u0652","dikerjakan",82,5,2],["\u0623\u064e\u064a\u0650\u0651","mana / apa saja",82,8,2],["\u0634\u064e\u064a\u0652\u0626\u064b\u0627","sesuatu (pun)",82,19,2],["\u0627\u0644\u0634\u064e\u0651\u0645\u0652\u0633\u064f","matahari",81,1,2],["\u0627\u0644\u0646\u064f\u0651\u062c\u064f\u0648\u0645\u064f","bintang-bintang",81,2,2],["\u0627\u0644\u0652\u062c\u064e\u0646\u064e\u0651\u0629\u064f","surga",81,13,2],["\u0648\u064e\u0627\u0644\u0635\u064f\u0651\u0628\u0652\u062d\u0650","demi subuh",81,18,2],["\u0645\u064e\u0643\u0650\u064a\u0646\u064d","berkedudukan tinggi",81,20,2],["\u062a\u064e\u0634\u064e\u0627\u0621\u064f\u0648\u0646\u064e","kalian kehendaki",81,29,2],["\u0639\u064e\u0628\u064e\u0633\u064e","bermuka masam",80,1,2],["\u064a\u064e\u0632\u064e\u0651\u0643\u064e\u0651\u0649\u0670","membersihkan diri",80,3,2],
["\u0641\u064e\u0623\u064e\u0646\u0652\u062a\u064e","maka engkau",80,6,2],["\u0639\u064e\u0644\u064e\u064a\u0652\u0643\u064e","atasmu",80,7,2],["\u064a\u064e\u0633\u0652\u0639\u064e\u0649\u0670","bersegera",80,8,2],["\u0630\u064e\u0643\u064e\u0631\u064e\u0647\u064f","mengingatnya",80,12,2],["\u062e\u064e\u0644\u064e\u0642\u064e\u0647\u064f","menciptakannya",80,18,2],["\u0627\u0644\u0633\u064e\u0651\u0628\u0650\u064a\u0644\u064e","jalan",80,20,2],["\u062d\u064e\u0628\u064b\u0651\u0627","biji-bijian",80,27,2],["\u0645\u064e\u062a\u064e\u0627\u0639\u064b\u0627","kesenangan",80,32,2],["\u0648\u064e\u0644\u0650\u0623\u064e\u0646\u0652\u0639\u064e\u0627\u0645\u0650\u0643\u064f\u0645\u0652","dan untuk hewan ternak kalian",80,32,2],["\u062c\u064e\u0627\u0621\u064e\u062a\u0650","telah datang (perempuan)",80,33,2],["\u0627\u0644\u0652\u0645\u064e\u0631\u0652\u0621\u064f","seseorang",80,34,2],["\u0627\u0645\u0652\u0631\u0650\u0626\u064d","setiap orang",80,37,2],["\u0648\u064e\u0648\u064f\u062c\u064f\u0648\u0647\u064c","dan wajah-wajah",80,40,2],["\u0637\u064e\u063a\u064e\u0649\u0670","melampaui batas",79,17,2],["\u0636\u064f\u062d\u064e\u0627\u0647\u064e\u0627","waktu dhuha",79,29,2],["\u0648\u064e\u0627\u0644\u0652\u062c\u0650\u0628\u064e\u0627\u0644\u064e","dan gunung-gunung",79,32,2],["\u0627\u0644\u0652\u0645\u064e\u0623\u0652\u0648\u064e\u0649\u0670","tempat tinggal",79,39,2],["\u0623\u064e\u064a\u064e\u0651\u0627\u0646\u064e","kapan",79,42,2],["\u0643\u064e\u0623\u064e\u0646\u064e\u0651\u0647\u064f\u0645\u0652","seakan-akan mereka",79,46,2],["\u064a\u064e\u062a\u064e\u0633\u064e\u0627\u0621\u064e\u0644\u064f\u0648\u0646\u064e","saling bertanya",78,1,2],
["\u0633\u064e\u064a\u064e\u0639\u0652\u0644\u064e\u0645\u064f\u0648\u0646\u064e","mereka akan mengetahui",78,4,2],["\u0627\u0644\u0644\u064e\u0651\u064a\u0652\u0644\u064e","malam (itu)",78,10,2],["\u0641\u064e\u0643\u064e\u0627\u0646\u064e\u062a\u0652","maka jadilah",78,19,2],["\u0643\u064e\u0627\u0646\u064e\u062a\u0652","adalah (perempuan)",78,21,2],["\u0645\u064e\u0622\u0628\u064b\u0627","tempat kembali",78,22,2],["\u0634\u064e\u0631\u064e\u0627\u0628\u064b\u0627","minuman",78,24,2],["\u0643\u0650\u0630\u064e\u0651\u0627\u0628\u064b\u0627","sebenar-benarnya",78,28,2],["\u0627\u0644\u0631\u064e\u0651\u062d\u0652\u0645\u064e\u0670\u0646\u0650","Yang Maha Pengasih",78,37,2],["\u0645\u0650\u0646\u0652\u0647\u064f","dari-Nya",78,37,2],["\u0627\u0644\u0652\u064a\u064e\u0648\u0652\u0645\u064f","hari (itu)",78,39,2],["\u0627\u062a\u064e\u0651\u062e\u064e\u0630\u064e","menempuh",78,39,2],["\u0641\u064e\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627\u0647\u064f","lalu Kami letakkan",77,21,2],["\u0627\u0646\u0652\u0637\u064e\u0644\u0650\u0642\u064f\u0648\u0627","pergilah kalian",77,29,2],["\u0643\u064f\u0644\u064f\u0648\u0627","makanlah",77,43,2],["\u0643\u064e\u0641\u064f\u0648\u0631\u064b\u0627","sangat kufur",76,3,2],["\u0645\u0650\u0632\u064e\u0627\u062c\u064f\u0647\u064e\u0627","campurannya",76,5,2],["\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e","engkau melihat",76,20,2],["\u0646\u064e\u062d\u0652\u0646\u064f","Kami",76,23,2],["\u0641\u064e\u0627\u0635\u0652\u0628\u0650\u0631\u0652","maka bersabarlah",76,24,2],["\u0627\u0644\u0652\u0639\u064e\u0627\u062c\u0650\u0644\u064e\u0629\u064e","kehidupan dunia",76,27,2],
["\u0627\u0644\u0652\u0642\u0650\u064a\u064e\u0627\u0645\u064e\u0629\u0650","hari kiamat",75,1,2],["\u0623\u064e\u0648\u0652\u0644\u064e\u0649\u0670","celakalah",75,34,2],["\u0641\u064e\u0623\u064e\u0648\u0652\u0644\u064e\u0649\u0670","maka celakalah",75,34,2],["\u062c\u064e\u0639\u064e\u0644\u0652\u0646\u064e\u0627","Kami jadikan (itu)",74,31,2],["\u0646\u064e\u0643\u064f","kami termasuk",74,43,2],["\u0648\u064e\u0643\u064f\u0646\u064e\u0651\u0627","dan kami dahulu",74,45,2],["\u0645\u064e\u0644\u0650\u0643\u0650","Raja",114,2,1],["\u0625\u0650\u0644\u064e\u0670\u0647\u0650","Sembahan",114,3,1],["\u0627\u0644\u0652\u0648\u064e\u0633\u0652\u0648\u064e\u0627\u0633\u0650","pembisik",114,4,1],["\u0627\u0644\u0652\u062e\u064e\u0646\u064e\u0651\u0627\u0633\u0650","yang bersembunyi",114,4,1],["\u064a\u064f\u0648\u064e\u0633\u0652\u0648\u0650\u0633\u064f","membisikkan",114,5,1],["\u0635\u064f\u062f\u064f\u0648\u0631\u0650","dada",114,5,1],["\u0648\u064e\u0627\u0644\u0646\u064e\u0651\u0627\u0633\u0650","dan manusia",114,6,1],["\u0627\u0644\u0652\u0641\u064e\u0644\u064e\u0642\u0650","waktu subuh",113,1,1],["\u063a\u064e\u0627\u0633\u0650\u0642\u064d","malam yang gelap",113,3,1],["\u0648\u064e\u0642\u064e\u0628\u064e","telah gelap gulita",113,3,1],["\u0627\u0644\u0646\u064e\u0651\u0641\u064e\u0651\u0627\u062b\u064e\u0627\u062a\u0650","peniup-peniup",113,4,1],["\u0627\u0644\u0652\u0639\u064f\u0642\u064e\u062f\u0650","buhul-buhul",113,4,1],["\u062d\u064e\u0627\u0633\u0650\u062f\u064d","orang yang dengki",113,5,1],["\u062d\u064e\u0633\u064e\u062f\u064e","dia dengki",113,5,1],
["\u0627\u0644\u0635\u064e\u0651\u0645\u064e\u062f\u064f","tempat bergantung segala sesuatu",112,2,1],["\u064a\u064e\u0644\u0650\u062f\u0652","beranak",112,3,1],["\u064a\u064f\u0648\u0644\u064e\u062f\u0652","diperanakkan",112,3,1],["\u0643\u064f\u0641\u064f\u0648\u064b\u0627","setara",112,4,1],["\u062a\u064e\u0628\u064e\u0651\u062a\u0652","binasalah",111,1,1],["\u064a\u064e\u062f\u064e\u0627","kedua tangan",111,1,1],["\u0623\u064e\u0628\u0650\u064a","bapak (Abu)",111,1,1],["\u0648\u064e\u062a\u064e\u0628\u064e\u0651","dan benar-benar binasa",111,1,1],["\u0623\u064e\u063a\u0652\u0646\u064e\u0649\u0670","berguna",111,2,1],["\u0643\u064e\u0633\u064e\u0628\u064e","dia usahakan",111,2,1],["\u0633\u064e\u064a\u064e\u0635\u0652\u0644\u064e\u0649\u0670","kelak dia masuk",111,3,1],["\u0648\u064e\u0627\u0645\u0652\u0631\u064e\u0623\u064e\u062a\u064f\u0647\u064f","dan istrinya",111,4,1],["\u062d\u064e\u0645\u064e\u0651\u0627\u0644\u064e\u0629\u064e","pembawa",111,4,1],["\u0627\u0644\u0652\u062d\u064e\u0637\u064e\u0628\u0650","kayu bakar",111,4,1],["\u062c\u0650\u064a\u062f\u0650\u0647\u064e\u0627","lehernya",111,5,1],["\u062d\u064e\u0628\u0652\u0644\u064c","tali",111,5,1],["\u0645\u064e\u0633\u064e\u062f\u064d","sabut",111,5,1],["\u062c\u064e\u0627\u0621\u064e","telah datang",110,1,1],["\u0646\u064e\u0635\u0652\u0631\u064f","pertolongan",110,1,1],["\u0648\u064e\u0627\u0644\u0652\u0641\u064e\u062a\u0652\u062d\u064f","dan kemenangan",110,1,1],
["\u0648\u064e\u0631\u064e\u0623\u064e\u064a\u0652\u062a\u064e","dan engkau melihat",110,2,1],["\u064a\u064e\u062f\u0652\u062e\u064f\u0644\u064f\u0648\u0646\u064e","mereka masuk",110,2,1],["\u0641\u064e\u0633\u064e\u0628\u0650\u0651\u062d\u0652","maka bertasbihlah",110,3,1],["\u0628\u0650\u062d\u064e\u0645\u0652\u062f\u0650","dengan memuji",110,3,1],["\u0648\u064e\u0627\u0633\u0652\u062a\u064e\u063a\u0652\u0641\u0650\u0631\u0652\u0647\u064f","dan mohonlah ampun kepada-Nya",110,3,1],["\u062a\u064e\u0648\u064e\u0651\u0627\u0628\u064b\u0627","Maha Penerima tobat",110,3,1],["\u0627\u0644\u0652\u0643\u064e\u0627\u0641\u0650\u0631\u064f\u0648\u0646\u064e","orang-orang kafir",109,1,1],["\u062a\u064e\u0639\u0652\u0628\u064f\u062f\u064f\u0648\u0646\u064e","kalian sembah",109,2,1],["\u0639\u064e\u0627\u0628\u0650\u062f\u064c","penyembah",109,4,1],["\u0639\u064e\u0628\u064e\u062f\u0652\u062a\u064f\u0645\u0652","kalian sembah (dahulu)",109,4,1],["\u062f\u0650\u064a\u0646\u064f\u0643\u064f\u0645\u0652","agamamu",109,6,1],["\u0648\u064e\u0644\u0650\u064a\u064e","dan bagiku",109,6,1],["\u0623\u064e\u0639\u0652\u0637\u064e\u064a\u0652\u0646\u064e\u0627\u0643\u064e","Kami telah memberimu",108,1,1],["\u0627\u0644\u0652\u0643\u064e\u0648\u0652\u062b\u064e\u0631\u064e","nikmat yang banyak",108,1,1],["\u0641\u064e\u0635\u064e\u0644\u0650\u0651","maka salatlah",108,2,1],["\u0644\u0650\u0631\u064e\u0628\u0650\u0651\u0643\u064e","karena Tuhanmu",108,2,1],["\u0648\u064e\u0627\u0646\u0652\u062d\u064e\u0631\u0652","dan berkurbanlah",108,2,1],["\u0634\u064e\u0627\u0646\u0650\u0626\u064e\u0643\u064e","orang yang membencimu",108,3,1],["\u0627\u0644\u0652\u0623\u064e\u0628\u0652\u062a\u064e\u0631\u064f","yang terputus",108,3,1],["\u064a\u064e\u062f\u064f\u0639\u064f\u0651","menghardik",107,2,1],
["\u064a\u064e\u062d\u064f\u0636\u064f\u0651","mendorong",107,3,1],["\u0641\u064e\u0648\u064e\u064a\u0652\u0644\u064c","maka celakalah",107,4,1],["\u0644\u0650\u0644\u0652\u0645\u064f\u0635\u064e\u0644\u0650\u0651\u064a\u0646\u064e","bagi orang-orang yang salat",107,4,1],["\u0635\u064e\u0644\u064e\u0627\u062a\u0650\u0647\u0650\u0645\u0652","salat mereka",107,5,1],["\u0633\u064e\u0627\u0647\u064f\u0648\u0646\u064e","lalai",107,5,1],["\u064a\u064f\u0631\u064e\u0627\u0621\u064f\u0648\u0646\u064e","berbuat riya",107,6,1],["\u0648\u064e\u064a\u064e\u0645\u0652\u0646\u064e\u0639\u064f\u0648\u0646\u064e","dan enggan memberi",107,7,1],["\u0627\u0644\u0652\u0645\u064e\u0627\u0639\u064f\u0648\u0646\u064e","barang yang berguna",107,7,1],["\u0644\u0650\u0625\u0650\u064a\u0644\u064e\u0627\u0641\u0650","karena kebiasaan",106,1,1],["\u0642\u064f\u0631\u064e\u064a\u0652\u0634\u064d","suku Quraisy",106,1,1],["\u0625\u0650\u064a\u0644\u064e\u0627\u0641\u0650\u0647\u0650\u0645\u0652","kebiasaan mereka",106,2,1],["\u0631\u0650\u062d\u0652\u0644\u064e\u0629\u064e","perjalanan",106,2,1],["\u0627\u0644\u0634\u0650\u0651\u062a\u064e\u0627\u0621\u0650","musim dingin",106,2,1],["\u0648\u064e\u0627\u0644\u0635\u064e\u0651\u064a\u0652\u0641\u0650","dan musim panas",106,2,1],["\u0641\u064e\u0644\u0652\u064a\u064e\u0639\u0652\u0628\u064f\u062f\u064f\u0648\u0627","maka hendaklah mereka menyembah",106,3,1],["\u0627\u0644\u0652\u0628\u064e\u064a\u0652\u062a\u0650","rumah (Ka'bah)",106,3,1],["\u0623\u064e\u0637\u0652\u0639\u064e\u0645\u064e\u0647\u064f\u0645\u0652","memberi mereka makan",106,4,1],["\u0648\u064e\u0622\u0645\u064e\u0646\u064e\u0647\u064f\u0645\u0652","dan mengamankan mereka",106,4,1],["\u062e\u064e\u0648\u0652\u0641\u064d","ketakutan",106,4,1],["\u0628\u0650\u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u0650","terhadap pasukan",105,1,1],
["\u0627\u0644\u0652\u0641\u0650\u064a\u0644\u0650","gajah",105,1,1],["\u064a\u064e\u062c\u0652\u0639\u064e\u0644\u0652","menjadikan",105,2,1],["\u0643\u064e\u064a\u0652\u062f\u064e\u0647\u064f\u0645\u0652","tipu daya mereka",105,2,1],["\u062a\u064e\u0636\u0652\u0644\u0650\u064a\u0644\u064d","sia-sia",105,2,1],["\u0648\u064e\u0623\u064e\u0631\u0652\u0633\u064e\u0644\u064e","dan Dia mengirimkan",105,3,1],["\u0637\u064e\u064a\u0652\u0631\u064b\u0627","burung",105,3,1],["\u0623\u064e\u0628\u064e\u0627\u0628\u0650\u064a\u0644\u064e","berbondong-bondong (kawanan)",105,3,1],["\u062a\u064e\u0631\u0652\u0645\u0650\u064a\u0647\u0650\u0645\u0652","melempari mereka",105,4,1],["\u0628\u0650\u062d\u0650\u062c\u064e\u0627\u0631\u064e\u0629\u064d","dengan batu",105,4,1],["\u0633\u0650\u062c\u0650\u0651\u064a\u0644\u064d","tanah yang terbakar",105,4,1],["\u0641\u064e\u062c\u064e\u0639\u064e\u0644\u064e\u0647\u064f\u0645\u0652","lalu Dia menjadikan mereka",105,5,1],["\u0643\u064e\u0639\u064e\u0635\u0652\u0641\u064d","seperti daun",105,5,1],["\u0645\u064e\u0623\u0652\u0643\u064f\u0648\u0644\u064d","yang dimakan",105,5,1],["\u0647\u064f\u0645\u064e\u0632\u064e\u0629\u064d","pengumpat",104,1,1],["\u0644\u064f\u0645\u064e\u0632\u064e\u0629\u064d","pencela",104,1,1],["\u062c\u064e\u0645\u064e\u0639\u064e","mengumpulkan",104,2,1],["\u0648\u064e\u0639\u064e\u062f\u064e\u0651\u062f\u064e\u0647\u064f","dan menghitung-hitungnya",104,2,1],["\u064a\u064e\u062d\u0652\u0633\u064e\u0628\u064f","mengira",104,3,1],["\u0623\u064e\u062e\u0652\u0644\u064e\u062f\u064e\u0647\u064f","mengekalkannya",104,3,1],["\u0644\u064e\u064a\u064f\u0646\u0652\u0628\u064e\u0630\u064e\u0646\u064e\u0651","pasti dilemparkan",104,4,1],
["\u0627\u0644\u0652\u0645\u064f\u0648\u0642\u064e\u062f\u064e\u0629\u064f","yang dinyalakan",104,6,1],["\u062a\u064e\u0637\u064e\u0651\u0644\u0650\u0639\u064f","naik sampai",104,7,1],["\u0627\u0644\u0652\u0623\u064e\u0641\u0652\u0626\u0650\u062f\u064e\u0629\u0650","hati",104,7,1],["\u0639\u064e\u0645\u064e\u062f\u064d","tiang-tiang",104,9,1],["\u0645\u064f\u0645\u064e\u062f\u064e\u0651\u062f\u064e\u0629\u064d","yang panjang",104,9,1],["\u0648\u064e\u0627\u0644\u0652\u0639\u064e\u0635\u0652\u0631\u0650","demi masa",103,1,1],["\u062e\u064f\u0633\u0652\u0631\u064d","kerugian",103,2,1],["\u0628\u0650\u0627\u0644\u0652\u062d\u064e\u0642\u0650\u0651","dengan kebenaran",103,3,1],["\u0623\u064e\u0644\u0652\u0647\u064e\u0627\u0643\u064f\u0645\u064f","telah melalaikan kalian",102,1,1],["\u0627\u0644\u062a\u064e\u0651\u0643\u064e\u0627\u062b\u064f\u0631\u064f","bermegah-megahan",102,1,1],["\u0632\u064f\u0631\u0652\u062a\u064f\u0645\u064f","kalian masuk (ke kubur)",102,2,1],["\u0627\u0644\u0652\u0645\u064e\u0642\u064e\u0627\u0628\u0650\u0631\u064e","kubur",102,2,1],["\u0644\u064e\u0648\u0652","seandainya",102,5,1],["\u0644\u064e\u062a\u064e\u0631\u064e\u0648\u064f\u0646\u064e\u0651","niscaya kalian melihat",102,6,1],["\u0644\u064e\u062a\u064e\u0631\u064e\u0648\u064f\u0646\u064e\u0651\u0647\u064e\u0627","niscaya kalian melihatnya",102,7,1],["\u0644\u064e\u062a\u064f\u0633\u0652\u0623\u064e\u0644\u064f\u0646\u064e\u0651","pasti kalian ditanya",102,8,1],["\u064a\u064e\u0643\u064f\u0648\u0646\u064f","menjadi",101,4,1],["\u0643\u064e\u0627\u0644\u0652\u0641\u064e\u0631\u064e\u0627\u0634\u0650","seperti laron",101,4,1],["\u0627\u0644\u0652\u0645\u064e\u0628\u0652\u062b\u064f\u0648\u062b\u0650","yang beterbangan",101,4,1],["\u0648\u064e\u062a\u064e\u0643\u064f\u0648\u0646\u064f","dan menjadi",101,5,1],
["\u0643\u064e\u0627\u0644\u0652\u0639\u0650\u0647\u0652\u0646\u0650","seperti bulu",101,5,1],["\u0627\u0644\u0652\u0645\u064e\u0646\u0652\u0641\u064f\u0648\u0634\u0650","yang dihambur-hamburkan",101,5,1],["\u062b\u064e\u0642\u064f\u0644\u064e\u062a\u0652","berat",101,6,1],["\u0641\u064e\u0647\u064f\u0648\u064e","maka dia",101,7,1],["\u0639\u0650\u064a\u0634\u064e\u0629\u064d","kehidupan",101,7,1],["\u062e\u064e\u0641\u064e\u0651\u062a\u0652","ringan",101,8,1],["\u0641\u064e\u0623\u064f\u0645\u064f\u0651\u0647\u064f","maka tempat kembalinya",101,9,1],["\u0647\u064e\u0627\u0648\u0650\u064a\u064e\u0629\u064c","neraka Hawiyah",101,9,1],["\u0647\u0650\u064a\u064e\u0647\u0652","apakah itu",101,10,1],["\u062e\u064e\u064a\u0652\u0631\u064b\u0627","kebaikan",99,7,1],["\u0634\u064e\u0631\u064b\u0651\u0627","kejahatan",99,8,1],["\u0634\u064e\u0647\u0652\u0631\u064d","bulan",97,3,1],["\u0623\u064e\u0644\u0652\u0641\u0650","seribu",97,3,1],["\u0627\u0644\u0652\u0645\u064e\u0644\u064e\u0627\u0626\u0650\u0643\u064e\u0629\u064f","para malaikat",97,4,1],["\u0633\u064e\u0644\u064e\u0627\u0645\u064c","kesejahteraan",97,5,1],["\u0627\u0644\u0652\u0641\u064e\u062c\u0652\u0631\u0650","fajar",97,5,1],["\u0628\u0650\u0627\u0644\u0652\u0642\u064e\u0644\u064e\u0645\u0650","dengan pena",96,4,1],["\u0648\u064e\u0627\u0644\u062a\u0650\u0651\u064a\u0646\u0650","demi buah tin",95,1,1],["\u0648\u064e\u0627\u0644\u0632\u064e\u0651\u064a\u0652\u062a\u064f\u0648\u0646\u0650","dan buah zaitun",95,1,1],["\u0627\u0644\u0652\u0623\u064e\u0645\u0650\u064a\u0646\u0650","yang aman",95,3,1],
["\u0635\u064e\u062f\u0652\u0631\u064e\u0643\u064e","dadamu",94,1,1],["\u0648\u064e\u0627\u0644\u0636\u064f\u0651\u062d\u064e\u0649\u0670","demi waktu dhuha",93,1,1],["\u0636\u064e\u0627\u0644\u064b\u0651\u0627","bingung",93,7,1],["\u0639\u064e\u0627\u0626\u0650\u0644\u064b\u0627","kekurangan",93,8,1],["\u0627\u0644\u0633\u064e\u0651\u0627\u0626\u0650\u0644\u064e","peminta-minta",93,10,1],["\u0648\u064e\u0627\u0644\u0634\u064e\u0651\u0645\u0652\u0633\u0650","demi matahari",91,1,1],["\u0648\u064e\u0627\u0644\u0652\u0622\u062e\u0650\u0631\u064e\u0629\u064f","dan akhirat",87,17,1],["\u0648\u064e\u0623\u064e\u0628\u0652\u0642\u064e\u0649\u0670","dan lebih kekal",87,17,1],["\u0627\u0644\u0652\u063a\u064e\u0627\u0634\u0650\u064a\u064e\u0629\u0650","hari pembalasan",88,1,1],["\u0627\u0644\u0637\u064e\u0651\u0627\u0631\u0650\u0642\u064f","yang datang di malam hari",86,2,1],["\u0627\u0644\u0652\u0628\u064f\u0631\u064f\u0648\u062c\u0650","gugusan bintang",85,1,1],["\u0627\u0644\u0652\u0623\u064e\u0639\u0652\u0645\u064e\u0649\u0670","orang buta",80,2,1],["\u0637\u064e\u0639\u064e\u0627\u0645\u0650\u0647\u0650","makanannya",80,24,1],["\u0627\u0644\u0652\u0645\u064e\u0627\u0621\u064e","air",80,25,1],["\u0648\u064e\u0639\u0650\u0646\u064e\u0628\u064b\u0627","dan anggur",80,28,1],["\u0648\u064e\u0641\u064e\u0627\u0643\u0650\u0647\u064e\u0629\u064b","dan buah-buahan",80,31,1],["\u0623\u064e\u062e\u0650\u064a\u0647\u0650","saudaranya",80,34,1],["\u0627\u0644\u0646\u064e\u0651\u0628\u064e\u0625\u0650","berita",78,2,1],["\u0623\u064e\u0632\u0652\u0648\u064e\u0627\u062c\u064b\u0627","berpasang-pasangan",78,8,1],["\u0633\u0650\u0631\u064e\u0627\u062c\u064b\u0627","pelita",78,13,1]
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
/* Teman Belajar: buku affiliate (ubah judul/link di sini) */
var BUKU=[
 {j:"Aqidah Tauhid Anak",d:"Mengenalkan Allah dan tauhid sejak dini",u:"https://s.shopee.co.id/4qHPaPXltn",c:"#0d9488",b:"#dff3ef"},
 {j:"Fikih Kelas 1\u20136 (Attuqa)",d:"Bersuci, shalat, dan ibadah harian",u:"https://s.shopee.co.id/8pnYSrc6j1",c:"#2563eb",b:"#e3ecfd"},
 {j:"Akhlak Kelas 1\u20136",d:"Menanamkan adab dan akhlak terpuji",u:"https://s.shopee.co.id/60TN5shAaE",c:"#e11d48",b:"#fde4ea"},
 {j:"Latihan Menulis Ayat Juz 29\u201330",d:"Melatih menulis ayat sambil murojaah",u:"https://s.shopee.co.id/907DzPEqOe",c:"#d4a017",b:"#fdf6dc"}];
var TEKS_ORTU="Assalamu'alaikum, ini aplikasi murojaah hafalan anak yang kami pakai: Taman Murojaah by Hurufa. Ada latihan harian, setoran suara, dan rapor hafalan. Bisa dicoba gratis:";
var JEDA_PINTAS=3; /* hari antar pop up Simpan Aplikasi */
var TEKS_BAGIKAN="Taman Murojaah, latihan murojaah hafalan Juz 30 untuk anak. Gratis, tanpa musik, tanpa gambar makhluk bernyawa.";
/* Pesan WA Paket Intensif: "... Taman Murojaah versi VERSI_INFO.KODE". KODE = tombol asal:
   1 Taman: jumlah soal Intensif | 2 Taman: tombol Intensif di Latihan Lanjutan 1 | 3 Taman: tombol Intensif di Latihan Lanjutan 2
   4 Taman: tombol Intensif di judul Tajwid | 5 Taman: kartu latihan/fitur terkunci | 6 Taman: tombol Ujian (bawah)
   7 Info Hurufa: menu Paket Intensif | 8 Batas nama anak | 9 Pilih materi: Info Paket Intensif | 10 Pilih materi: juz terkunci
   11 Popup batas latihan gratis | 12 Popup latihan selesai hari ini (Akses Intensif) | 13 Popup latihan hari ini selesai (Info Paket Intensif)
   14 Setoran: tombol Paket Intensif di atas surat Intensif pertama | 15 Setoran: surat terkunci
   16 Peta Hafalan: juz terkunci | 17 Pilih surat & ayat: juz terkunci | 18 Menghafal Surat: surat terkunci | 19 Bedah Ayat: daftar surat terkunci
   20 Menghafal Surat: tombol Bedah ayat terkunci | 21 Bedah Ayat: surat terkunci | 22 Tes murojaah (Peta): surat terkunci */
var VERSI_INFO="15";
function urlIntensif(k){return "https://wa.me/6287702009035?text="+encodeURIComponent("Assalamu'alaikum, saya mau info lebih lanjut tentang paket intensif Taman Murojaah versi "+VERSI_INFO+"."+(k||"0"))}
var URL_INTENSIF=urlIntensif("0");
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
 harian:{name:"Tes Hafalan",short:"Tes Hafalan",sub:"",fl:"tulip"},
 hafal:{name:"Menghafal Surat",short:"Menghafal Surat",sub:"Hafal per ayat: baca, ulang, tutup, setor",fl:"melati"},
 bedah:{name:"Bedah Ayat",short:"Bedah Ayat",sub:"Tajwid, tata bahasa, arti per kata",fl:"melati"},
 intensif:{name:"Ujian Intensif",short:"Ujian",sub:"",fl:"tulip"}
};
var LATIHAN=["sambung","kenal","surat","pasang","mirip","lAyat","lSurat"];
var MULAI_URUT=["sambung","kenal","surat","pasang"]; /* urutan label "Mulai di sini", lalu Tes Hafalan */
var MIRIP_MIN=3; /* ayat dianggap mirip kalau minimal 3 kata awalnya sama */
var MODE_KEYS=LATIHAN.concat(["kosa","tjLatihan","tjMateri","setoran","harian","intensif","hafal"]);
var FLNAME={matahari:"Bunga Matahari",mawar:"Mawar",lavender:"Lavender",melati:"Melati",tulip:"Tulip"};
var FL_TYPES=["matahari","mawar","lavender","melati","tulip"];
var TAMAN=[{at:0,name:"Taman Kosong"},{at:1,name:"Tunas Pertama"},{at:6,name:"Taman Kecil"},{at:15,name:"Taman Bunga"},{at:30,name:"Taman Indah"},{at:60,name:"Taman Raya"}];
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
var MARK=/^[\u06d6-\u06ed]+$/;
function normAr(t){return String(t).replace(/[\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,"").replace(/[\u0622\u0623\u0625\u0671]/g,"\u0627").replace(/\u0649/g,"\u064a").replace(/\u0629/g,"\u0647").replace(/\u0624/g,"\u0648").replace(/\u0626/g,"\u064a").replace(/[^\u0621-\u064a ]/g," ").replace(/\s+/g," ").trim()}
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
   if(x.numberInSurah===1&&normAr(t).indexOf("\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645")===0)t=t.split(" ").slice(4).join(" ");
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
function ringkas(t,k){var w=t.split(" ");return w.length>k?w.slice(0,k).join(" ")+" \u2026":t}
function opsiTeks(arr){var max=0;arr.forEach(function(t){max=Math.max(max,t.split(" ").length)});if(max<=11)return arr.slice();
 for(var k=7;k<40;k++){var r=arr.map(function(t){return ringkas(t,k)}),u={},ok=true;r.forEach(function(x){if(u[x])ok=false;u[x]=1});if(ok)return r}return arr.slice()}
function refOf(key){
 var p=key.split(":");
 if(p[0]==="k")return{ar:"",ref:"Mengenal surat "+NAMA(+p[1])};
 if(p[0]==="w"){var v=KOSA[+p[1]];return v?{ar:v[0],ref:"Kosakata: "+v[1]}:null}
 if(p[0]==="t"){var tt=teks(+p[1],+p[2]);return TJ[p[3]]?{ar:tt||"",ref:"Tajwid: "+TJ[p[3]].n+" \u00b7 QS. "+NAMA(+p[1])+": "+p[2]}:null}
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
 pot:'<svg class="thf-pot" viewBox="0 0 34 40" aria-hidden="true"><path d="M17 24V10" stroke="#6aa588" stroke-width="3" stroke-linecap="round"/><path d="M17 14C11 14 8 10 8 5c6 0 9 4 9 9zM17 12c0-5 3-8 9-8 0 5-3 8-9 8z" fill="#52b08a"/><path d="M5 22h24l-3 16H8z" fill="#c9805a"/><rect x="3" y="20" width="28" height="5" rx="2" fill="#b56d48"/></svg>',
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#3e7a5f"/></svg>',
 mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#ffffff"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
 rec:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="#d9534f"/></svg>',
 stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="#d9534f"/></svg>',
 check:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#5d9b7d"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12" stroke="#3e7a5f" stroke-width="3" stroke-linecap="round"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12M12 6v12" stroke="#3e7a5f" stroke-width="3" stroke-linecap="round"/></svg>',
 book:'<svg viewBox="0 0 40 56" width="40" height="56" aria-hidden="true"><path d="M20 18C14 13 8 13 4 14v28c4-1 10-1 16 4z" fill="#ffffff" stroke="#3f9a74" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 18c6-5 12-5 16-4v28c-4-1-10-1-16 4z" fill="#ffffff" stroke="#3f9a74" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 22h8M8 28h8M24 22h8M24 28h8" stroke="#a7c4b2" stroke-width="2" stroke-linecap="round"/></svg>',
 micbig:'<svg viewBox="0 0 40 56" width="40" height="56" aria-hidden="true"><rect x="13" y="8" width="14" height="24" rx="7" fill="#9b86cc"/><path d="M8 26a12 12 0 0 0 24 0M20 38v8M13 46h14" stroke="#6c58a6" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
};
function leafSvg(on,cls){return '<svg class="thf-lf'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z" fill="'+(on===1?'#6aa588':on===2?'#f29a4a':on===3?'#e0605a':'#d6e0da')+'"/><path d="M4 20L14 10" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>'}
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
var ILL='<svg class="thf-ill" viewBox="0 0 320 150" aria-hidden="true"><circle cx="272" cy="34" r="20" fill="#f0d68e"/><g transform="translate(20 8)">'+CLOUD+'</g><g transform="translate(120 22) scale(.7)">'+CLOUD+'</g><path d="M0 120 Q80 92 160 112 T320 106 V150 H0Z" fill="#c6dcc1"/>'+
 ['matahari','mawar','lavender','melati','mawar','matahari'].map(function(t,i){return '<svg x="'+(38+i*42)+'" y="'+(62+(i%2)*10)+'" width="40" height="56" viewBox="0 0 40 56">'+flInner(t)+'</svg>'}).join("")+'</svg>';
var HILLS='<svg class="thf-hills" viewBox="0 0 540 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 80 Q120 30 260 70 T540 60 V150 H0Z" fill="#d7e7d4"/><path d="M0 112 Q150 72 300 106 T540 96 V150 H0Z" fill="#c6dcc1"/></svg>';
var STAR_U='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#6a56b8"/></svg>';
var LOCK_U='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#8163b6"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#8163b6" stroke-width="2.4" fill="none"/></svg>';
var LOCK_H='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#46875f"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#46875f" stroke-width="2.4" fill="none"/></svg>';
var LOCK='<svg class="thf-lk" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#6c58a6"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#6c58a6" stroke-width="2.4" fill="none"/></svg>';
function modeIcon(m){return m==="harian"?targetSvg(false):m==="kosa"||m==="tjMateri"||m==="bedah"?IC.book:m==="setoran"?IC.micbig:flower(MODES[m].fl)}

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
var SI_KEEP=false;
function setScreen(html){stopAud();hentiDengar();hentiRekam();if(!SI_KEEP){siStop();siHentiRekam()}var old=q1("#thf-scr"),n=document.createElement("div");n.className="thf-scr";n.id="thf-scr";n.innerHTML=html;R.replaceChild(n,old)}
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
 Array.prototype.forEach.call(el.querySelectorAll("[data-intensif]"),function(b){b.onclick=function(e){if(e)e.preventDefault();snd.daun();intensifScr(b.getAttribute("data-intensif"))}});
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
  p.vy=Math.min(p.vy+p.g,p.max);p.ph+=0.035;p.x+=p.vx+Math.sin(p.ph)*p.amp;p.y+=p.vy;if(p.xmin!=null){if(p.x<p.xmin){p.x=p.xmin;p.vx=Math.abs(p.vx)}if(p.x>p.xmax){p.x=p.xmax;p.vx=-Math.abs(p.vx)}}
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
 '<defs><radialGradient id="thfg1"><stop offset="0" stop-color="#7a63cc" stop-opacity=".14"/><stop offset="1" stop-color="#6f5bad" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="thfg2"><stop offset="0" stop-color="#4aa57f" stop-opacity=".14"/><stop offset="1" stop-color="#5d9b7d" stop-opacity="0"/></radialGradient></defs>'+
 '<circle cx="40" cy="110" r="270" fill="url(#thfg1)"/><circle cx="360" cy="720" r="310" fill="url(#thfg2)"/>'+
 '</svg></div>';
var ST_MEJA='<svg class="thf-meja" viewBox="0 0 340 124" aria-hidden="true">'+
 '<rect x="130" y="12" width="94" height="96" rx="5" fill="#f4effa" stroke="#cfc4e6" stroke-width="2"/><path d="M136 20h84M136 28h84M136 36h84" stroke="#e3dcf1" stroke-width="2"/><rect x="122" y="8" width="94" height="100" rx="6" fill="#5b4aa8"/><rect x="116" y="8" width="14" height="100" rx="5" fill="#43358a"/><path d="M135 8v100" stroke="#7a68c0" stroke-width="2"/><rect x="142" y="16" width="68" height="84" rx="3" fill="none" stroke="#8d7fc4" stroke-width="1" opacity=".6"/><rect x="150" y="38" width="52" height="5" rx="2.5" fill="#cdbfe9"/><rect x="158" y="49" width="36" height="4" rx="2" fill="#a999d3"/><path d="M196 108v13l5-5 5 5v-13z" fill="#52b08a"/><g class="thf-sw thf-swa" style="transform-origin:262px 116px;animation-delay:0s"><g transform="translate(262 116) rotate(16)"><path d="M0 0C0-6 0-11 1-16" stroke="#3f9a74" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M1-16C-9-30-9-54 1-74C11-54 11-30 1-16Z" fill="#52b08a"/><path d="M1-16V-66" stroke="#cfe5d8" stroke-width="1.2" stroke-linecap="round"/></g></g>'+
 '</svg>';
var ST_LOGO='<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M16 8C12 4 6 4 2 5v14c4-1 10-1 14 3z" fill="#8670c0"/><path d="M16 8c4-4 10-4 14-3v14c-4-1-10-1-14 3z" fill="#52b08a"/><path d="M16 8v14" stroke="#4c8a6b" stroke-width="1.6"/></svg>';
var ST_ICON={
 ws:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 10C15 6 8 6 4 7v24c4-1 11-1 16 3z" fill="#5d9b7d"/><path d="M20 10c5-4 12-4 16-3v24c-4-1-11-1-16 3z" fill="#52b08a"/><path d="M9 14h7M9 19h7M24 14h7M24 19h7" stroke="#f0d68e" stroke-width="2" stroke-linecap="round"/></svg>',
 star:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4l5 10.4 11.4 1.3-8.4 7.8 2.3 11.2L20 29.2 9.7 34.7 12 23.5 3.6 15.7 15 14.4z" fill="#f0d68e" stroke="#e0a91f" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 gift:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="16" width="28" height="20" rx="3" fill="#8667c3"/><rect x="4" y="11" width="32" height="8" rx="2.5" fill="#7355b1"/><rect x="18" y="11" width="4" height="25" fill="#8b61c6"/><path d="M20 11c-3-6-10-6-9-1 1 3 6 2 9 1zM20 11c3-6 10-6 9-1-1 3-6 2-9 1z" fill="#6f5bad"/></svg>',
 sprout:'<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="34" rx="14" ry="4" fill="#8a5a2b"/><path d="M20 33V18" stroke="#5d9b7d" stroke-width="3" stroke-linecap="round"/><path d="M20 21c-8 0-12-5-12-11 8 0 12 5 12 11zM20 19c0-7 4-12 12-12 0 7-4 12-12 12z" fill="#52b08a"/></svg>',
 gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" fill="#ffffff"/><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4z" fill="#663ca5"/><circle cx="12" cy="12" r="3.2" fill="#ffffff"/></svg>',
 pen:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z" fill="#7e8b85"/><path d="M14 7l3 3" stroke="#ffffff" stroke-width="1.5"/></svg>',
 kstar:function(c,s){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" fill="'+c+'" stroke="'+s+'" stroke-width="1.2" stroke-linejoin="round"/></svg>'}
};
var KIDC=[["#eaf3ee","#a9cdb9","#6aa588","#4c8a6b","#2f5a45"],["#ece5f8","#b9a8de","#7a64b3","#5a4797","#3d2f6e"],["#e6f1f0","#a9cdc9","#6fa8a2","#4f8a84","#2f5c58"],["#f1ebf8","#c9b9e2","#8f74c0","#6a52a2","#43336f"]];
function start(){
 var names=Object.keys(D.kids),chosen=D.cur&&D.kids[D.cur]?D.cur:"";
 setScreen(ST_BG+'<div class="thf-main thf-stm">'+
  '<div class="thf-sttop"><span class="thf-logo">'+ST_LOGO+'Hurufa</span><span class="thf-stbtns"><button class="thf-gear thf-info" id="thf-info" aria-label="Info Hurufa"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#4caf6e"/><circle cx="12" cy="7.3" r="1.6" fill="#ffffff"/><rect x="10.6" y="10.3" width="2.8" height="7.6" rx="1.4" fill="#ffffff"/></svg></button><button class="thf-gear" id="thf-gear" aria-label="Pengaturan">'+ST_ICON.gear+'</button></span></div>'+
  '<div class="thf-title"><h1><span class="thf-t1">Taman</span><span class="thf-t2">Murojaah</span></h1></div>'+
  ST_MEJA+
  '<div class="thf-stcard">'+
  (names.length?'<div class="thf-kids">'+names.map(function(n,i){var c=KIDC[i%KIDC.length];return '<button class="thf-kid2'+(n===chosen?' thf-sel':'')+'" data-n="'+esc(n)+'" style="background:'+c[0]+';border-color:'+c[1]+';color:'+c[4]+';box-shadow:0 4px 0 '+c[1]+'">'+ST_ICON.kstar(c[2],c[3])+esc(n)+'</button>'}).join("")+'</div><p class="thf-or">atau tulis nama baru</p>':'')+
  '<label class="thf-inbox">'+ST_ICON.pen+'<input id="thf-name" maxlength="20" autocomplete="off" placeholder="Masukkan namamu" aria-label="Nama anak"></label></div>'+
  '<div class="thf-ctaw"><button class="thf-cta" id="thf-go"><span id="thf-golbl">Mulai Murojaah</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" stroke="#8a73c4" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></i></button></div>'+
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
  (pr?'':'<p class="thf-small">Paket Intensif bisa dipakai sampai '+BATAS_NAMA.intensif+' nama anak.</p><button class="thf-go2" data-intensif="8">Info Paket Intensif</button>')+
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
  '<button data-intensif="7">'+ST_ICON.star+'<b>Paket Intensif</b></button>'+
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
var IC_SHARE='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="#5d9b7d"/><circle cx="6" cy="12" r="3" fill="#5d9b7d"/><circle cx="18" cy="19" r="3" fill="#5d9b7d"/><path d="M8.6 10.7l6.8-4M8.6 13.3l6.8 4" stroke="#5d9b7d" stroke-width="2"/></svg>';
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
function btnInt(k){return BTN_INT.replace('data-intb="1"','data-intb="'+k+'"')}
var BTN_INT='<button class="thf-intb" data-intb="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.5 6.2 20l1.6-6.6L2.6 8.9l6.8-.6z" fill="#ffe28a"/></svg>Intensif</button>';
function judulGrp(nama,d){var BTN_INT=btnInt(nama==="Latihan Lanjutan 1"?"2":"3");var n=sisaCoba(d);return '<h4 class="thf-grp">'+nama+(isPrem()||n?'':' &middot; '+BTN_INT)+'</h4>'}
function nLatihan(){return bolehN(D.nSoal)?D.nSoal:SOAL[tier()]}
function nHarian(){return HARIAN[tier()]}
function kunci(m){if(isPrem())return "";if(m==="kosa"||m==="tjMateri"||m==="tjLatihan")return "intensif";if(LANJUT1.indexOf(m)>=0&&!sisaCoba(COBA1))return "intensif";if(LANJUT2.indexOf(m)>=0&&!sisaCoba(COBA2))return "intensif";return ""}
function aktifkanKode(v,ok){
 if(cekKode(v)){D.premium=true;D.kode=String(v).trim();save();snd.selesai();petals(12);toast("Alhamdulillah, Paket Intensif aktif");taman();return true}
 return false;
}
function terbuka(L){return !!(L.free||isPrem())}
function lvById(id){for(var i=0;i<LEVELS.length;i++)if(LEVELS[i].id===id)return LEVELS[i];return LEVELS[0]}
function curLv(){if(D.level==="pilih"&&D.cur){var P=lvPilih();if(P)return P}var L=lvById(D.level);return terbuka(L)?L:LEVELS[0]}
function inLs(s,Ls){for(var i=0;i<Ls.length;i++){var L=Ls[i];if(L.set){if(L.set[s])return true}else if(s>=L.min&&s<=L.max)return true}return false}
function openLs(){return LEVELS.filter(terbuka)}
function numsIn(Ls){var r=[];for(var n=58;n<=114;n++)if(inLs(n,Ls))r.push(n);return r}
function suratIn(Ls){return numsIn(Ls).filter(adaTeks).map(function(n){var s=SM[n],b=batasAyat(n,Ls);return b<s.a.length?{n:s.n,id:s.id,ar:s.ar,arti:s.arti,g:s.g,a:s.a.slice(0,b)}:s})}
function itemsIn(Ls){return ITEMS.filter(function(x){return inLs(x.s,Ls)&&x.a<=batasAyat(x.s,Ls)})}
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
/* ---------- v15c: ajak buka di Chrome (browser dalam aplikasi / bukan Chrome) ---------- */
var JEDA_CHROME=4000; /* milidetik sebelum pop up muncul di halaman taman */
var UA=navigator.userAgent||"";
var DI_APLIKASI=/Instagram|Barcelona|Threads|FBAN|FBAV|FB_IAB|FBIOS|TikTok|musical_ly|Bytedance|Line\/|; wv\)/i.test(UA);
var ANDROID=/Android/i.test(UA),IOS=/iPhone|iPad|iPod/i.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var CHROME_ASLI=ANDROID&&/Chrome\/\d+/.test(UA)&&!DI_APLIKASI&&!/SamsungBrowser|EdgA|OPR|Opera|YaBrowser|UCBrowser|MiuiBrowser|HeyTap|VivoBrowser|Firefox|Version\/\d/i.test(UA);
var PERLU_CHROME=DI_APLIKASI||(ANDROID&&!CHROME_ASLI);
var chromeDitanya=false;
function urlHalaman(){return location.href.split("#")[0]}
function urlChrome(){var u=urlHalaman();return "intent://"+u.replace(/^https?:\/\//,"")+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(u)+";end"}
function salinLink(){var u=urlHalaman();function ok(){toast("Link disalin. Tempel di Chrome.",3000)}
 try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(u).then(ok,cadang);return}}catch(e){}cadang();
 function cadang(){var t=document.createElement("textarea");t.value=u;t.setAttribute("readonly","");t.style.cssText="position:absolute;left:-9999px";R.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(e){toast("Salin link ini: "+u,5000)}R.removeChild(t)}}
function chromeSheet(dariSetor){
 var judul=dariSetor?"Setor suara perlu Chrome":"Buka di Chrome, yuk";
 var isi=IOS?'<p>Supaya progres tersimpan dengan baik, buka halaman ini di Safari:</p><ol class="thf-left thf-csteps"><li>Ketuk tombol titik tiga (\u22ef) di pojok layar.</li><li>Pilih <b>Buka di browser</b> atau <b>Buka di Safari</b>.</li></ol><p class="thf-small">Setor suara saat ini baru bisa di Chrome pada HP Android.</p>'
  :'<p>'+(DI_APLIKASI?'Halaman ini terbuka di dalam aplikasi.':'Halaman ini terbuka di browser selain Chrome.')+' Supaya setor suara berjalan dan progres tersimpan, buka di Chrome.</p>'+
   '<a class="thf-go thf-chr" id="thf-chrgo" href="'+urlChrome()+'">Buka di Chrome</a><p class="thf-small">Kalau tidak terbuka: ketuk titik tiga (\u22ee) di pojok, lalu pilih Buka di Chrome atau Buka di browser.</p>';
 sheet('<h2>'+judul+'</h2>'+isi+'<button class="thf-go2" id="thf-chrsalin">Salin link</button><button class="thf-link" id="thf-chrnanti">Nanti saja</button>');
 q1("#thf-chrsalin").onclick=function(){snd.daun();salinLink()};
 q1("#thf-chrnanti").onclick=function(){snd.daun();tutupSheet()};
 var g=q1("#thf-chrgo");if(g)g.onclick=function(){snd.daun()};
 try{localStorage.setItem("thf_chrome",hariIni())}catch(e){}
}
function tanyaChrome(){
 if(!PERLU_CHROME||chromeDitanya)return;chromeDitanya=true;
 try{if(localStorage.getItem("thf_chrome")===hariIni())return}catch(e){}
 setTimeout(function(){if(q1("#thf-fabh")&&!q1("#thf-pop"))chromeSheet(false)},JEDA_CHROME);
}
/* ---------- v15f: Teman Belajar, Simpan Aplikasi, bagikan ke orang tua ---------- */
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function pinSudah(){return lsGet("thf_pin_ok")==="1"}
function temanBelajar(){
 var h='<h2>Teman Belajar</h2><p>Buku pilihan untuk menemani belajar anak di rumah.</p><div class="thf-buku">';
 BUKU.forEach(function(b){h+='<a class="thf-bk" href="'+b.u+'" target="_blank" rel="noopener"><span class="thf-bki" style="background:'+b.b+'"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="6" width="22" height="28" rx="3" fill="'+b.c+'"/><rect x="12" y="6" width="3" height="28" fill="#000000" opacity=".15"/><path d="M19 15h8M19 20h8M19 25h5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg></span><span class="thf-bkt"><b>'+esc(b.j)+'</b><small>'+esc(b.d)+'</small></span><span class="thf-bkgo">Shopee</span></a>'});
 h+='</div><p class="thf-small">Pembelian lewat tautan ini ikut mendukung Hurufa. Harga dan stok mengikuti Shopee.</p>'+
  '<div class="thf-bkws"><b>Worksheet islami gratis</b><span>Gabung Teman Hurufa di saluran WhatsApp atau Telegram.</span><button class="thf-go2" id="thf-bkgab">Gabung Teman Hurufa</button></div>'+
  '<button class="thf-link" id="thf-pl2">Tutup</button>';
 lebar(sheet(h));
 q1("#thf-bkgab").onclick=function(){snd.daun();temanSheet()};
 q1("#thf-pl2").onclick=function(){snd.daun();tutupSheet()};
}
function ilustrasiHP(){
 var apps=[["Kalender","#e9eef7","#4a6fc0",'<rect x="11" y="13" width="18" height="16" rx="3" fill="none" stroke="#4a6fc0" stroke-width="2.4"/><path d="M11 18h18" stroke="#4a6fc0" stroke-width="2.4"/>'],
  ["Galeri","#fdf0e3","#e0913f",'<path d="M10 28l7-9 5 6 3-4 5 7z" fill="#e0913f"/><circle cx="26" cy="14" r="3" fill="#f2c14e"/>'],
  ["Pesan","#e3f4ea","#2f9e66",'<path d="M10 13h20v11H18l-5 4v-4h-3z" fill="#2f9e66"/>'],
  ["Kamera","#eceff3","#5b6675",'<rect x="10" y="15" width="20" height="14" rx="3" fill="#5b6675"/><circle cx="20" cy="22" r="4" fill="#eceff3"/><rect x="16" y="12" width="8" height="4" rx="1" fill="#5b6675"/>'],
  ["Jam","#fdeef4","#c4527c",'<circle cx="20" cy="20" r="9" fill="none" stroke="#c4527c" stroke-width="2.4"/><path d="M20 15v5l4 2" stroke="#c4527c" stroke-width="2.4" fill="none" stroke-linecap="round"/>'],
  ["Catatan","#fdf6dc","#c79a17",'<rect x="12" y="10" width="16" height="20" rx="2" fill="#c79a17"/><path d="M15 16h10M15 20h10M15 24h6" stroke="#fdf6dc" stroke-width="2"/>'],
  ["Kalkulator","#eef1f5","#4b5563",'<rect x="12" y="10" width="16" height="20" rx="3" fill="#4b5563"/><rect x="15" y="13" width="10" height="4" fill="#eef1f5"/>'],
  ["Cuaca","#e6f2fb","#4a8fc0",'<circle cx="16" cy="16" r="5" fill="#f2c14e"/><ellipse cx="22" cy="24" rx="9" ry="5" fill="#4a8fc0"/>'],
  ["Peta","#e7f4ea","#3e9c5a",'<path d="M10 13l6-2 8 3 6-2v15l-6 2-8-3-6 2z" fill="#3e9c5a"/><path d="M16 11v15M24 14v15" stroke="#e7f4ea" stroke-width="1.6"/>'],
  ["Berkas","#fdf0e3","#e0913f",'<path d="M10 14h8l2 3h10v11H10z" fill="#e0913f"/>'],
  ["Senter","#eceff3","#5b6675",'<rect x="17" y="17" width="6" height="13" rx="2" fill="#5b6675"/><path d="M14 11h12l-3 6h-6z" fill="#5b6675"/>']];
 var g='';var pos=0;
 for(var r=0;r<3;r++)for(var c=0;c<4;c++){var x=22+c*49,y=60+r*66;
  if(r===1&&c===1){g+='<rect x="'+(x-4)+'" y="'+(y-4)+'" width="48" height="48" rx="14" fill="none" stroke="#7b5cc4" stroke-width="2.5" stroke-dasharray="4 3"/><rect x="'+x+'" y="'+y+'" width="40" height="40" rx="11" fill="#e7f4ea"/><g transform="translate('+(x+20)+','+(y+33)+') scale(.27)"><path d="M0 0 V-58" stroke="#3e9c5a" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-80" rx="26" ry="28" fill="#8f6fd6"/><circle cx="0" cy="-80" r="10" fill="#ffd978"/><path d="M0 -24 C -18 -38 -34 -34 -38 -22 C -26 -14 -12 -14 0 -24Z" fill="#5aa274"/></g><text x="'+(x+20)+'" y="'+(y+53)+'" text-anchor="middle" font-size="8" font-weight="800" fill="#4b3590" font-family="Nunito,sans-serif">Taman</text><text x="'+(x+20)+'" y="'+(y+62)+'" text-anchor="middle" font-size="8" font-weight="800" fill="#4b3590" font-family="Nunito,sans-serif">Murojaah</text>';continue}
  var a=apps[pos++%apps.length];
  g+='<rect x="'+x+'" y="'+y+'" width="40" height="40" rx="11" fill="'+a[1]+'"/><g transform="translate('+x+','+y+')">'+a[3]+'</g><text x="'+(x+20)+'" y="'+(y+54)+'" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5b6675" font-family="Nunito,sans-serif">'+a[0]+'</text>'}
 return '<svg class="thf-hp" viewBox="0 0 240 300" role="img" aria-label="Contoh ikon Taman Murojaah di layar HP"><rect x="6" y="4" width="228" height="292" rx="30" fill="#2b2340"/><rect x="14" y="12" width="212" height="276" rx="23" fill="#f3eefc"/><rect x="96" y="20" width="48" height="8" rx="4" fill="#2b2340"/><text x="30" y="44" font-size="11" font-weight="800" fill="#6e6585" font-family="Nunito,sans-serif">09.00</text>'+g+'<rect x="80" y="272" width="80" height="5" rx="2.5" fill="#6e6585" opacity=".5"/></svg>';
}
function pintasSheet(otomatis){
 if(isFs())exitFs();
 if(PERLU_CHROME&&!IOS){chromeSheet(false);return}
 var langkah=IOS?'<ol class="thf-left thf-csteps"><li>Ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas) di Safari.</li><li>Pilih <b>Tambahkan ke Layar Utama</b>.</li><li>Ketuk <b>Tambah</b>.</li></ol>'
  :'<ol class="thf-left thf-csteps"><li>Ketuk titik tiga (\u22ee) di pojok kanan atas Chrome.</li><li>Pilih <b>Install dan buat pintasan</b>.</li><li>Lalu pilih <b>Buat pintasan</b>.</li></ol>';
 sheet('<h2>Simpan Aplikasi</h2><p>Simpan aplikasi sebagai pintasan di beranda HP, supaya mudah dipakai lagi.</p>'+ilustrasiHP()+langkah+
  '<button class="thf-go" id="thf-pinok">Sudah saya simpan</button><button class="thf-link" id="thf-pinlt">Nanti saja</button>');
 lsSet("thf_pin_t",hariIni());
 q1("#thf-pinok").onclick=function(){snd.daun();lsSet("thf_pin_ok","1");var b=q1("#thf-pin");if(b)b.classList.remove("thf-pinw");tutupSheet();toast("Alhamdulillah, sampai jumpa besok",2600)};
 q1("#thf-pinlt").onclick=function(){snd.daun();tutupSheet()};
}
function tglObj(t){var p=String(t).split("-");return new Date(+p[0],(+p[1]||1)-1,+p[2]||1)}
function hariKe(t){var n=Math.round((tglObj(hariIni())-tglObj(t))/864e5);return isNaN(n)?999:n}
var pintasDitanya=false;
function tanyaPintas(){
 /* hanya di Chrome Android asli, mulai hari pemakaian kedua, tiap JEDA_PINTAS hari, setelah ada tugas selesai hari ini */
 if(pintasDitanya||!CHROME_ASLI||pinSudah())return;
 var hari=lsGet("thf_hari1");if(!hari){lsSet("thf_hari1",hariIni());return}
 if(hari===hariIni())return;
 if(lsGet("thf_chrome")===hariIni())return;
 var t=lsGet("thf_pin_t");if(t&&hariKe(t)<JEDA_PINTAS)return;
 if(!tugasHari().some(function(x){return x.done}))return;
 pintasDitanya=true;
 setTimeout(function(){if(q1("#thf-fabh")&&!q1("#thf-pop"))pintasSheet(true)},2500);
}
function bagikanOrtu(){
 var teks=TEKS_ORTU+" "+URL_GAME;
 function wa(){window.open("https://wa.me/?text="+encodeURIComponent(teks),"_blank")}
 try{if(navigator.share){navigator.share({title:"Taman Murojaah",text:TEKS_ORTU,url:URL_GAME}).catch(function(e){if(!e||e.name!=="AbortError")wa()});return}}catch(e){}
 wa();
}
function taman(){
 tanyaChrome();tanyaPintas();
 cekHarian();
 if(Date.now()-kicauT>20000){kicauT=Date.now();setTimeout(function(){snd.burung()},400)}
 var k=kid(),tot=totalFl(k),lv=lvl(tot),Kb=TAMAN[lv],N=TAMAN[lv+1],tz=tzNow,H=TAMAN_TINGGI[tz],MAXB=[24,30,40,48][tz];
 var pct=N?Math.round((tot-Kb.at)/(N.at-Kb.at)*100):100;
 var bed=[],c={};MODE_KEYS.forEach(function(m){c[m]=k.fl[m]||0});
 var more=true;while(more&&bed.length<MAXB){more=false;MODE_KEYS.forEach(function(m){if(c[m]>0&&bed.length<MAXB){bed.push(MODES[m].fl);c[m]--;more=true}})}
 var L=curLv(),pr=isPrem(),hDone=sudahHariIni("harian"),iDone=sudahHariIni("intensif");
 var awan='<svg viewBox="0 0 64 40" aria-hidden="true">'+CLOUD+'</svg>';
 var tunas='<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true"><ellipse cx="15" cy="27" rx="12" ry="4" fill="#b98a5e"/><path d="M15 26V16" stroke="#4caf6e" stroke-width="2.4" stroke-linecap="round"/><path d="M15 18c-5 0-7-3-7-7 5 0 7 3 7 7zM15 16c0-4 2-7 7-7 0 4-2 7-7 7z" fill="#5fbf7f"/></svg>';
 var scene='<div class="thf-scene thf-tz'+tz+'" style="height:'+H+'px" role="img" aria-label="Taman '+esc(D.cur)+', '+tot+' bunga">'+
  sceneWeek()+'<span class="thf-sun"></span><div class="thf-cl thf-c1">'+awan+'</div><div class="thf-cl thf-c2">'+awan+'</div><div class="thf-cl thf-c3">'+awan+'</div>'+
  '<svg class="thf-shill" viewBox="0 0 320 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38 Q80 8 170 32 T320 24 V80 H0Z" fill="#d3eecd"/><path d="M0 56 Q110 30 210 52 T320 46 V80 H0Z" fill="#a9dc9f"/></svg>'+
  (bed.length?'<div class="thf-bed">'+bed.map(function(t){return flower(t)}).join("")+'</div>'+(tot>MAXB?'<span class="thf-more">+'+(tot-MAXB)+' bunga</span>':'')
   :'<div class="thf-bed">'+Array(tz>1?9:7).join(tunas)+'</div><p class="thf-empty">Tamanmu masih kosong. Selesaikan satu murojaah untuk menanam bunga pertama.</p>')+
  '</div>';
 var selesai='Selesai hari ini';
 var mulaiDi=(function(){for(var i=0;i<MULAI_URUT.length;i++)if(!(k.play[MULAI_URUT[i]] >0)&&!kunci(MULAI_URUT[i]))return MULAI_URUT[i];return "harian"})();
 function kartu(m){
  var kc=kunci(m),lock=!!kc,dn=m!=="setoran"&&m!=="kosa"&&m!=="tjMateri"&&m!=="hafal"&&m!=="bedah"&&sudahHariIni(m),w=(m===mulaiDi);
  var des=m==="harian"?"":MODES[m].sub;
  var cnt="";
  var sub=des+'<em class="thf-cnt">'+cnt+'</em>';
  return '<button class="thf-mode'+(m==="harian"?' thf-wide':'')+(w&&!dn?' thf-wig':'')+(lock?' thf-lockc thf-lk-'+kc:'')+'" data-m="'+m+'">'+(w&&!dn?'<b class="thf-here">Mulai di sini</b>':'')+(dn?'<span class="thf-done" aria-label="Selesai hari ini">'+IC.check+'</span>':'')+(m==="harian"?modeIcon(m)+'<span class="thf-wtx"><strong>'+MODES[m].name+'</strong><span>'+sub+'</span></span>':modeIcon(m)+'<strong>'+MODES[m].name+(lock?' '+STAR_U:'')+'</strong><span>'+sub+'</span>')+'</button>';
 }
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Ganti pemain">'+IC.x+'</button><span class="thf-chip">'+esc(D.cur)+'</span><span class="thf-sp"></span>'+sndBtn()+fsBtn()+'</div>'+
  '<div class="thf-main thf-pad">'+
  '<div class="thf-card"><div class="thf-row2"><h2>'+esc(Kb.name)+'</h2><span class="thf-chip">'+flower("mawar")+'<span class="thf-pts">'+tot+'</span>&nbsp;bunga</span></div>'+scene+
  '<div class="thf-tzb"><button class="thf-tzbtn" id="thf-tzkecil" aria-label="Perkecil taman"'+(tz===0?' disabled':'')+'>'+IC.minus+'Perkecil taman</button><button class="thf-tzbtn" id="thf-tzbesar" aria-label="Perbesar taman"'+(tz===3?' disabled':'')+'>'+IC.plus+'Perbesar taman</button></div>'+
  '<div class="thf-bar"><i style="width:'+pct+'%"></i></div><p class="thf-small">'+(N?(N.at-tot)+' bunga lagi menuju '+esc(N.name):'Masya Allah, tamanmu sudah paling indah')+'</p></div>'+
    targetHtml()+
  '<div class="thf-modes">'+tesHtml()+'<div class="thf-grprow"><h4 class="thf-grp">Latihan Dasar</h4><button class="thf-pmat" id="thf-pmat">Pilih materi</button>'+'<div class="thf-nsoal"><span>Soal:</span>'+[["gratis",""],["intensif",STAR_U]].map(function(o){var v=SOAL[o[0]],bisa=bolehN(v);return '<button class="thf-ns'+(nLatihan()===v?' thf-sel':'')+(bisa?'':' thf-nsl')+'" data-v="'+v+'" data-t="'+o[0]+'">'+(bisa?'':o[1])+v+'</button>'}).join("")+'</div>'+'</div>'+LATIHAN_INTI.map(kartu).join("")+''+judulGrp("Latihan Lanjutan 1",COBA1)+LANJUT1.map(kartu).join("")+judulGrp("Latihan Lanjutan 2",COBA2)+LANJUT2.map(kartu).join("")+'</div>'+
  '<h3 class="thf-sec">Hafalan, setoran, dan kosakata</h3>'+
  '<div class="thf-modes">'+["hafal","setoran","bedah","kosa"].map(kartu).join("")+'</div>'+
  '<h3 class="thf-sec">Tajwid'+(pr?'':' &middot; '+btnInt("4"))+'</h3>'+
  '<div class="thf-modes">'+["tjMateri","tjLatihan"].map(kartu).join("")+'</div>'+
  '<p class="thf-brand">Taman Murojaah by Hurufa &middot; hurufa.com &middot; t.me/hurufacom</p></div>'+
  '<button class="thf-fab" id="thf-fab" aria-label="Setoran hafalan">'+IC.mic+'<span>Setoran</span></button>'+fabHarianHtml()+
  '<button class="thf-fab2 thf-fabp" id="thf-fabpeta" aria-label="Peta Hafalan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#ffffff" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="#e88a2a" stroke-width="1.6"/></svg><span>Peta<br>Hafalan</span></button>'+
  '<div class="thf-dock">'+
  '<div class="thf-drow">'+
  '<button class="thf-dbtn thf-d1" id="thf-materi"><svg viewBox="0 0 40 56" aria-hidden="true"><path d="M20 18C14 13 8 13 4 14v28c4-1 10-1 16 4z" fill="#ffffff" stroke="#d9822b" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 18c6-5 12-5 16-4v28c-4-1-10-1-16 4z" fill="#ffffff" stroke="#d9822b" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 22h8M8 28h8M24 22h8M24 28h8" stroke="#f3c08f" stroke-width="2" stroke-linecap="round"/></svg><span><small>Pilih materi:</small><strong>'+L.name+'</strong></span></button>'+
  '<button class="thf-dbtn thf-d2" id="thf-intensif">'+flower("lavender")+'<span><strong>UJIAN</strong>'+(pr&&iDone?'<small>'+IC.check.replace("<svg",'<svg class="thf-ck"')+selesai+'</small>':'')+'</span></button>'+
  '<button class="thf-dbtn thf-d3" id="thf-rap"><svg viewBox="0 0 30 38" aria-hidden="true"><rect x="3" y="5" width="24" height="31" rx="4" fill="#ffffff" stroke="#4a8fc0" stroke-width="2.5"/><rect x="10" y="2" width="10" height="7" rx="2" fill="#4a8fc0"/><path d="M9 17h12M9 23h12M9 29h8" stroke="#a9cde6" stroke-width="2.5" stroke-linecap="round"/></svg><span><strong>Rapor</strong><small>'+esc(D.cur)+'</small></span></button>'+
  '</div>'+
  '<div class="thf-drow2"><button class="thf-ws" id="thf-ws"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C7 4 10 4.3 12 6c2-1.7 5-2 8-.5V19c-3-1.5-6-1.2-8 .5-2-1.7-5-2-8-.5z" fill="#ffffff" stroke="#b84677" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v13.5" stroke="#e2669a" stroke-width="2"/></svg>Teman Belajar</button><button class="thf-pin'+(pinSudah()?'':' thf-pinw')+'" id="thf-pin"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3" fill="#ffffff" stroke="#6a4cb8" stroke-width="2"/><rect x="9" y="6" width="6" height="6" rx="1.6" fill="#8f6fd6"/><path d="M10.5 18h3" stroke="#6a4cb8" stroke-width="2" stroke-linecap="round"/></svg>Simpan Aplikasi</button><button class="thf-tbn" id="thf-tanbih">Tanbih</button></div>'+
  '</div>');
 bindHud(function(){exitFs();start()});
 q1("#thf-tzkecil").onclick=function(){snd.daun();tzNow=Math.max(0,tz-1);taman()};
 qa(".thf-ns").forEach(function(b){b.onclick=function(){var v=+b.getAttribute("data-v");snd.daun();if(bolehN(v)){D.nSoal=v;save();taman()}else intensifScr("1")}});
 q1("#thf-tzbesar").onclick=function(){snd.daun();tzNow=Math.min(3,tz+1);taman()};
 q1("#thf-materi").onclick=function(){snd.daun();materiSheet()};
 bindTesKuis();setTimeout(tesBubble,700);
 q1("#thf-fab").onclick=function(){snd.daun();bukaMode("setoran")};
 q1("#thf-fabh").onclick=function(){snd.daun();harianSheet()};
 q1("#thf-fabpeta").onclick=function(){snd.daun();petaMiniSheet()};
 qa("[data-intb]").forEach(function(b){b.onclick=function(){snd.daun();intensifScr(b.getAttribute("data-intb"))}});
 q1("#thf-intensif").onclick=function(){snd.daun();pr?startDaily("intensif"):ujianSheet()};
 qa(".thf-mode").forEach(function(b){b.onclick=function(){snd.daun();bukaMode(b.getAttribute("data-m"))}});
 q1("#thf-rap").onclick=function(){snd.daun();rapor()};
 q1("#thf-tanbih").onclick=function(){snd.daun();tanbih()};
 q1("#thf-ws").onclick=function(){snd.daun();temanBelajar()};
 q1("#thf-pin").onclick=function(){snd.daun();pintasSheet()};
 bindHarian();
}
function materiSheet(lanjut){
 var L=curLv(),pr=isPrem(),h='';
 for(var j=30;j>=1;j--){
  var x=null;LEVELS.forEach(function(l){if(l.id==="j"+j)x=l});
  if(x){var o=terbuka(x);h+='<button class="thf-jz'+(x.id===L.id?' thf-sel':'')+(o?'':' thf-lock')+'" data-l="'+x.id+'"><strong>Juz '+j+'</strong><span>'+(x.id===L.id?'Sedang dipakai':o?'Tersedia':STAR_U+'Intensif')+'</span></button>'}
  else h+='<button class="thf-jz thf-soon" data-j="'+j+'"><strong>Juz '+j+'</strong><span>Segera hadir untuk Intensif</span></button>';
 }
 sheet('<h2>Materi hafalan</h2><button class="thf-pilihku'+(L.id==="pilih"?' thf-sel':'')+'" id="thf-pilihku">'+(L.id==="pilih"?'Pilihan saya ('+L.range+') &middot; ubah':'Pilih surat & ayat sendiri')+'<small>untuk yang baru mulai menghafal</small></button><p>Atau pilih satu juz penuh.</p>'+(pr?'':'<button class="thf-ibtn" data-intensif="9"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.5 6.2 20l1.6-6.6L2.6 8.9l6.8-.6z" fill="#ffe28a"/></svg>Info Paket Intensif</button>')+'<div class="thf-juz">'+h+'</div><button class="thf-go2" id="thf-pl">Tutup</button>');
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
 q1("#thf-pilihku").onclick=function(){snd.daun();pilihSheet(30)};
 qa(".thf-jz").forEach(function(b){b.onclick=function(){
  snd.daun();var j=b.getAttribute("data-j");
  if(j){toast("Juz "+j+" segera hadir, insya Allah");return}
  var x=lvById(b.getAttribute("data-l"));
  if(!terbuka(x)){intensifScr("10");return}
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
  '<li>Gratis: Juz 30, tiap latihan '+SOAL.gratis+' soal per hari, Tes Hafalan tiga surat pilihan developer yang berganti setiap hari, setoran '+SETORAN_GRATIS.length+' surat pendek (An-Nas sampai Al-Fil).</li>'+
  '<li>Paket Intensif: Juz 30, 29, dan 28, latihan tanpa batas ('+SOAL.intensif+' soal per putaran), Tes Hafalan pilih surat bebas, Ujian Intensif '+KUIS_INTENSIF+' soal, kosakata Al-Qur\'an, dan setoran semua surat.</li>'+
  '<li>Salah tidak mengurangi poin. Setelah dua kali keliru, jawaban yang benar diberi cahaya. Ayat yang sering keliru tercatat di rapor.</li>'+
  '<li>Setoran: warna daun tiap ayat menunjukkan hasil setor suara. Hijau langsung benar, oranye benar setelah diulang, merah masih keliru, abu belum disetor.</li>'+
  '<li>Suara di aplikasi ini hanya angin, gemerisik daun, tetes air, dan kicau burung. Tanpa musik. Tanpa gambar makhluk bernyawa.</li>'+
  '<li>Data tersimpan hanya di perangkat ini.</li></ul>'+
  '<div class="thf-atrw"><h3 class="thf-left thf-atr" id="thf-atr">Atribusi</h3><ul class="thf-list thf-left">'+
  '<li>Teks Al-Qur\'an dari Tanzil Project (tanzil.net), lisensi CC BY 3.0. Teks ditampilkan tanpa diubah, hanya dipotong atau dikosongkan untuk kebutuhan soal.</li>'+
  '<li>Teks Juz 28 dan sebagian Juz 29 diunduh melalui alquran.cloud saat pertama dibuka (butuh internet sekali), lalu disimpan di HP ini.</li>'+
  '<li>Arti per kata di Bedah Ayat dimuat dari Quran.com (bahasa Indonesia) saat dibuka, butuh internet.</li>'+
  '<li>Tajwid dan tata bahasa di Bedah Ayat dideteksi otomatis dari teks berharakat. Hanya alat bantu belajar, tetap belajar bersama guru.</li>'+
  '<li>Arti kosakata, arti nama surat, dan soal disusun oleh Hurufa. Bila menemukan kekeliruan, kabari kami di t.me/hurufacom.</li></ul></div>'+
  '<h3 class="thf-left">Ketentuan penggunaan</h3><ul class="thf-list thf-left">'+
  '<li>Tim Hurufa berhak mengubah, mengurangi, atau menghentikan fitur untuk pengguna gratis sewaktu-waktu, termasuk jumlah soal, latihan, dan materi yang tersedia.</li>'+
  '<li>Dengan menggunakan Paket Intensif, pengguna memahami bahwa developer Hurufa berhak memperbarui dan memodifikasi fitur Intensif, tanpa mengurangi masa akses yang sudah dibeli.</li>'+
  '<li>Boleh membagikan tangkapan layar rapor, soal, dan tampilan aplikasi ke media sosial, tetapi tidak boleh membagikannya ke AI mana pun.</li>'+
  '<li>Developer lain dilarang membuat aplikasi tiruan atau turunan dari Taman Murojaah tanpa izin. Hubungi <a href="mailto:kontak.hurufa@gmail.com">kontak.hurufa@gmail.com</a>.</li></ul>'+
  '<button class="thf-go2" id="thf-pl">Tutup</button>');
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
 var tk=0,tt=0;q1("#thf-atr").onclick=function(){var now=Date.now();tk=(now-tt<1500)?tk+1:1;tt=now;if(tk>=3){tk=0;resetSemua()}};
}
/* =============== TES HAFALAN (v22a: meniru ujian-almuthaffifin-v3) =============== */
var TES_SOAL=20,TES_MIN_AYAT=20,TES_MUMTAZ=100,TES_PESAN=80;
function rngSeed(a){return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function tesHariIni(){
 var kh=TES_KHUSUS[hariIni()];if(kh)return kh.slice();
 var c=[];for(var n=78;n<=114;n++)if(JML(n)>=TES_MIN_AYAT)c.push(n);
 var r=rngSeed(tglNo(hariIni())*7919+13),a=c.slice();
 for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}
 return a.slice(0,3);
}
function tesSudah(n){var k=kid();return !!(k.tsh&&k.tsh.d===hariIni()&&k.tsh.s.indexOf(n)>=0)}
function tesCatat(n){var k=kid();if(!k.tsh||k.tsh.d!==hariIni())k.tsh={d:hariIni(),s:[]};if(k.tsh.s.indexOf(n)<0)k.tsh.s.push(n)}
function tesSimpan(n,p,w){
 var k=hk(),mz=p>=TES_MUMTAZ;
 k.tes[n]={h:mz?"mumtaz":"kurang",d:hariIni(),p:p,c:"kuis",w:w||0};
 if(mz)tandai(n,"hafal");
 tesCatat(n);save();
 return mz;
}
function tesHtml(){
 var ns=tesHariIni(),pr=isPrem();
 var arrow='<svg class="thf-tar" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#6a56b8"/><path d="M9.5 7l5 5-5 5" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 var kartu=ns.map(function(n){var dn=tesSudah(n);return '<button class="thf-tcard'+(dn?' thf-tdone':'')+'" data-tn="'+n+'">'+(dn?'<span class="thf-done" aria-label="Selesai hari ini">'+IC.check+'</span>':'')+arrow+'<strong>'+esc(NAMA(n))+'</strong></button>'}).join('');
 var more='<button class="thf-tcard thf-tmore" data-tn="0">'+arrow+'<strong>Surat lain'+(pr?'':' '+STAR_U)+'</strong></button>';
 return '<div class="thf-tes"><div class="thf-tes0">'+targetSvg(true)+'<strong>Tes Hafalan:</strong></div><div class="thf-tesc">'+kartu+more+'</div></div>';
}
function bindTesKuis(){
 qa(".thf-tcard").forEach(function(b){b.onclick=function(){snd.daun();var n=+b.getAttribute("data-tn");if(n)mulaiTesKuis(n);else tesLain()}});
 var pm=q1("#thf-pmat");if(pm)pm.onclick=function(){snd.daun();materiCepat()};
}
function tesMulaiHariIni(){
 var ns=tesHariIni(),n=0;
 for(var i=0;i<ns.length;i++)if(!tesSudah(ns[i])){n=ns[i];break}
 if(!n){if(isPrem()){tesLain();return}toast("Tes hafalan hari ini selesai. Tiga surat baru besok, insya Allah.",3200);return}
 mulaiTesKuis(n);
}
function mulaiTesKuis(n){
 if(!isPrem()&&tesSudah(n)){tesBatas(n);return}
 var go=function(){
  var qs=buatTes(n);
  if(qs.length<6){toast("Surat ini belum cukup ayat untuk dites");return}
  st=newSt("harian",qs.length);st.qs=qs;st.tn=n;st.i=0;st.t0=Date.now();
  var s0=st;s0.iv=setInterval(function(){if(st!==s0||s0.fin){clearInterval(s0.iv);return}var e=q1("#thf-tmr");if(e)e.textContent=fmtJam((Date.now()-s0.t0)/1000)},500);
  showQ();
 };
 if(adaTeks(n))go();else butuhTeks([lvById("j"+juzDari(n))],go);
}
function tesBatas(n){
 sheet(targetSvg(false,'thf-popic')+'<h2>Tes '+esc(NAMA(n))+' sudah selesai hari ini</h2><p>Kembali lagi besok untuk tes hafalan lagi dengan surat yang baru. Atau buka Akses Intensif untuk bebas memilih surat dan mengulang tes tanpa batas.</p>'+
  '<button class="thf-go thf-prem" data-intensif="21">Akses Intensif</button><button class="thf-go2" id="thf-hpl">Tutup</button>');
 q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};
}
function tesLain(){
 if(!isPrem()){
  var el=lebar(sheet(flower("lavender").replace("<svg",'<svg class="thf-popic"')+'<h2>Pilih Surat Bebas: Khusus Paket Intensif</h2>'+
   '<p>Pengguna gratis mendapat tiga surat tes hafalan yang berganti setiap hari. Untuk memilih surat mana pun, buka Paket Intensif, atau buka lagi besok untuk tes hafalan surat yang lain.</p>'+
   tabelPaketHtml()+
   '<button class="thf-go thf-prem" data-intensif="23">Beli Paket Intensif</button><button class="thf-link" id="thf-hpl">Tutup</button>'));
  q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};
  return;
 }
 var nums=[];openLs().forEach(function(L){if(L.juz)numsIn([L]).forEach(function(n){if(nums.indexOf(n)<0&&JML(n)>=5)nums.push(n)})});
 nums.sort(function(a,b){return b-a});
 lebar(sheet('<h2>Pilih surat untuk tes hafalan</h2><div class="thf-slist">'+nums.map(function(n){return '<button class="thf-srow" data-n="'+n+'"><span class="thf-snum">'+n+'</span><span class="thf-sname"><b>'+esc(NAMA(n))+'</b><small>'+JML(n)+' ayat</small></span>'+(tesSudah(n)?IC.check.replace("<svg",'<svg class="thf-ck2"'):'')+'</button>'}).join('')+'</div><button class="thf-link" id="thf-hpl">Tutup</button>'));
 q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};
 qa(".thf-srow").forEach(function(b){b.onclick=function(){snd.daun();var n=+b.getAttribute("data-n");tutupSheet();mulaiTesKuis(n)}});
}
function materiCepat(jz){
 var L=curLv(),cur=/^j\d+$/.test(L.id)?+L.id.slice(1):30;jz=jz||cur;
 var x=lvById("j"+jz),open=terbuka(x);
 var tabs='<div class="thf-jtabs">'+LEVELS.map(function(l){var j=+l.id.slice(1);return '<button class="thf-jtab'+(j===jz?' thf-sel':'')+'" data-j="'+j+'">'+l.name+(terbuka(l)?'':STAR_U)+'</button>'}).join('')+'</div>';
 var isi=open?'<button class="thf-go" id="thf-msemua">Semua surat di Juz '+jz+'</button><button class="thf-go2" id="thf-msebagian">Pilih sebagian surat</button>':
  '<p>Juz '+jz+' khusus Paket Intensif.</p><button class="thf-go thf-prem" data-intensif="22">Beli Paket Intensif</button>';
 lebar(sheet('<h2>Pilih materi</h2><p class="thf-small">Sekarang: <b>'+esc(L.id==="pilih"?"Pilihan saya ("+L.range+")":L.name)+'</b></p>'+tabs+isi+'<button class="thf-link" id="thf-hpl">Tutup</button>'));
 q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};
 qa(".thf-jtab").forEach(function(b){b.onclick=function(){snd.daun();tutupSheet();materiCepat(+b.getAttribute("data-j"))}});
 var a=q1("#thf-msemua");if(a)a.onclick=function(){snd.daun();D.level=x.id;save();tutupSheet();butuhTeks([x],taman)};
 var b2=q1("#thf-msebagian");if(b2)b2.onclick=function(){snd.daun();tutupSheet();pilihSheet(jz)};
}
function fmtJam(s){s=Math.max(0,Math.floor(s));var m=Math.floor(s/60),d=s%60;return (m<10?"0":"")+m+":"+(d<10?"0":"")+d}
function fmtWaktu(s){s=Math.max(0,Math.round(s));var m=Math.floor(s/60),d=s%60;return m?(m+" menit "+d+" detik"):(d+" detik")}
var TES_KHUSUS={"2026-12-15":[81,83,89]};
function targetSvg(dark,cls){
 var a=dark?"#ffffff":"#6a56b8",b=dark?"#cdbfe9":"#ffffff",c=dark?"#ffffff":"#8f7bd8",d=dark?"#cdbfe9":"#ffffff";
 return '<svg class="thf-tgt'+(cls?' '+cls:'')+'" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="'+a+'"/><circle cx="24" cy="24" r="16" fill="'+b+'"/><circle cx="24" cy="24" r="11" fill="'+c+'"/><circle cx="24" cy="24" r="6" fill="'+d+'"/><circle cx="24" cy="24" r="2.8" fill="#ff7a59"/><path d="M24 24L41 7" stroke="'+(dark?"#ffd27a":"#3b2d7c")+'" stroke-width="2.6" stroke-linecap="round"/><path d="M41 7l-.8-5.6M41 7l5.6.8" stroke="#ff7a59" stroke-width="2.6" stroke-linecap="round"/></svg>';
}
function tmrHtml(){
 var N=(st.qs&&st.qs.length)||TES_SOAL;
 return '<div class="thf-ttop"><b>Soal '+(st.i+1)+' / '+N+'</b><span id="thf-tmr">'+fmtJam((Date.now()-st.t0)/1000)+'</span></div><div class="thf-tpb" role="progressbar" aria-valuemin="0" aria-valuemax="'+N+'" aria-valuenow="'+st.i+'"><div class="thf-tpf" style="width:'+(st.i*100/N)+'%"></div></div>';
}
var tesBub=false;
function tesBubble(){
 if(tesBub)return;var w=q1(".thf-tesc");if(!w||!w.parentNode)return;tesBub=true;
 var p=w.parentNode,b=document.createElement("div");b.className="thf-gbub";
 b.innerHTML='Geser <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 p.appendChild(b);
 if(!reduce)setTimeout(function(){try{w.scrollTo({left:70,behavior:"smooth"});setTimeout(function(){try{w.scrollTo({left:0,behavior:"smooth"})}catch(e){}},700)}catch(e){}},500);
 setTimeout(function(){b.classList.add("thf-gout");setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},400)},3200);
}
function tesTeksPendek(t){var w=t.split(" ");return w.length>16?"\u2026 "+w.slice(-12).join(" "):t}
function dupAyat(s,i){var d=0;for(var j=0;j<s.a.length;j++)if(s.a[j]===s.a[i])d++;return d}
function bukanKunci(s,i){return dupAyat(s,i)===1}
function distrakAyat(s,skip,jml){
 var u={},sal=[];skip.forEach(function(t){u[t]=1});
 [s,SM[s.n+1],SM[s.n-1]].forEach(function(z){if(!z||!z.a)return;shuffle(z.a).forEach(function(t){if(!u[t]&&sal.length<jml){u[t]=1;sal.push(t)}})});
 return sal.length<jml?null:sal;
}
function distrakSurat(s,skip,jml){
 var u={},sal=[];skip.forEach(function(t){u[t]=1});
 shuffle(s.a).forEach(function(t){if(!u[t]&&sal.length<jml){u[t]=1;sal.push(t)}});
 return sal.length<jml?null:sal;
}
/* Sambung ayat: pilih ayat setelah ini dari 4 ayat utuh (3 pengecoh dari surat yang sama) */
function qSambungT(s,i){
 var A=s.a.length;if(i>=A-1||!bukanKunci(s,i)||s.a[i]===s.a[i+1])return null;
 var ans=s.a[i+1],sal=distrakSurat(s,[ans,s.a[i]],3);if(!sal)return null;
 return mcq("sambung","i:"+s.n+":"+(i+2),'<p class="thf-ask">Sambung ayat: pilih ayat setelah ini.</p><div class="thf-ayah"><div class="thf-ar" lang="ar">'+tesTeksPendek(s.a[i])+' <span class="thf-no">('+(i+1)+')</span></div></div><p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p>',ans,sal,true,ayatHtml(s.n,i+2));
}
/* Pengecoh mirip: dibuat dari kata jawaban (kata fungsi mirip, awalan ya/ta/na, huruf serupa, harakat) */
var DIAK=/[\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/;
function unitsAr(w){var u=[],i,c;for(i=0;i<w.length;i++){c=w.charAt(i);if(DIAK.test(c)&&u.length)u[u.length-1].d+=c;else u.push({c:c,d:""})}return u}
function joinAr(u){return u.map(function(x){return x.c+x.d}).join("")}
var KT_FUNC=[["\u0625\u0650\u0644\u064e\u0649","\u0625\u0650\u0630\u064e\u0627","\u0625\u0650\u0646\u064e\u0651","\u0625\u0650\u0646\u0652","\u0623\u064e\u0646\u0652","\u0623\u064e\u0646\u064e\u0651","\u0625\u0650\u0630\u0652"],
["\u0639\u064e\u0644\u064e\u0649","\u0639\u064e\u0646\u0652","\u0641\u0650\u064a","\u0645\u0650\u0646\u0652","\u0625\u0650\u0644\u064e\u0649"],
["\u0644\u064e\u0627","\u0644\u064e\u0645\u0652","\u0644\u064e\u0646\u0652","\u0645\u064e\u0627","\u0644\u064e\u0645\u064e\u0651\u0627"],
["\u0647\u064f\u0645\u0652","\u0647\u064f\u0648\u064e","\u0647\u0650\u064a\u064e","\u0647\u064f\u0646\u064e\u0651"],
["\u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e","\u0627\u0644\u064e\u0651\u0630\u0650\u064a","\u0627\u0644\u064e\u0651\u062a\u0650\u064a"],
["\u062b\u064f\u0645\u064e\u0651","\u0628\u064e\u0644\u0652","\u0623\u064e\u0645\u0652","\u0623\u064e\u0648\u0652","\u0643\u064e\u0644\u064e\u0651\u0627"]];
var KT_LET=[["\u062b","\u0633","\u0634","\u0635"],["\u062d","\u062e","\u062c"],["\u062f","\u0630","\u0636"],["\u0642","\u0643"],["\u0639","\u063a"],["\u0631","\u0632"],["\u0638","\u0630"],["\u0641","\u0642"]];
function kvFunc(w){
 var u=unitsAr(w),res=[];
 function tryM(pre,rest){var n=normAr(rest);KT_FUNC.forEach(function(g){var hit=g.some(function(e){return normAr(e)===n});if(hit)g.forEach(function(e){if(normAr(e)!==n)res.push(pre+e)})})}
 tryM("",w);
 if(u.length>2&&(u[0].c==="\u0648"||u[0].c==="\u0641"))tryM(u[0].c+u[0].d,joinAr(u.slice(1)));
 return res;
}
function kvAwal(w){
 var u=unitsAr(w),P=["\u064a","\u062a","\u0646","\u0623"],res=[],n=normAr(w);
 if(u.length<4||P.indexOf(u[0].c)<0||!/[\u064e\u064f]/.test(u[0].d))return res;
 if(!(/\u064f/.test(u[u.length-1].d)||n.slice(-2)==="\u0648\u0646"))return res;
 P.forEach(function(p){if(p!==u[0].c){var v=u.map(function(x){return{c:x.c,d:x.d}});v[0].c=p;res.push(joinAr(v))}});
 return res;
}
function kvHuruf(w){
 var u=unitsAr(w),res=[];if(u.length<3)return res;
 u.forEach(function(x,i){KT_LET.forEach(function(g){if(g.indexOf(x.c)<0)return;g.forEach(function(y){if(y!==x.c){var v=u.map(function(z){return{c:z.c,d:z.d}});v[i].c=y;res.push(joinAr(v))}})})});
 return res;
}
function kvHarakat(w){
 var u=unitsAr(w),res=[],S=["\u064e","\u0650","\u064f"],T=["\u064b","\u064d","\u064c"];
 function swap(i,set){if("\u0627\u0623\u0625\u0621\u0624\u0626\u0622".indexOf(u[i].c)>=0)return;var d=u[i].d,k,h=-1;for(k=0;k<set.length;k++)if(d.indexOf(set[k])>=0)h=k;if(h<0)return;set.forEach(function(y,k2){if(k2!==h){var v=u.map(function(z){return{c:z.c,d:z.d}});v[i].d=d.replace(set[h],y);res.push(joinAr(v))}})}
 if(u.length<2)return res;
 swap(u.length-1,S);swap(u.length-1,T);
 u.forEach(function(x,i){if(i===0||i>=u.length-1)return;var nx=u[i+1];if(nx.d===""&&"\u0627\u0648\u064a\u0649".indexOf(nx.c)>=0)return;swap(i,S)});
 return res;
}
function variasiKata(w){
 var seen={},out=[],k,mv,x,pri=[kvFunc(w),kvAwal(w)].map(shuffle),rest;
 seen[w]=1;
 pri.forEach(function(a){a.forEach(function(y){if(out.length<3&&!seen[y]){seen[y]=1;out.push(y)}})});
 rest=shuffle([kvHuruf(w),kvHarakat(w)].filter(function(a){return a.length}).map(shuffle));
 do{mv=false;for(k=0;k<rest.length&&out.length<3;k++){while(rest[k].length){x=rest[k].shift();if(!seen[x]){seen[x]=1;out.push(x);mv=true;break}}}}while(mv&&out.length<3);
 return out;
}
/* Lengkapi ayat: pilih kata yang hilang; pengecoh = kata mirip jawabannya (sulit); sisa kekurangan diisi kata acak surat itu yang tidak ada di ayat */
function qLengkapiT(s,i){
 var t=s.a[i],w=t.split(" "),pos=[],inAyat={},pool=[],seen={};
 w.forEach(function(x,j){if(!MARK.test(x)&&normAr(x).length>1){pos.push(j)}inAyat[normAr(x)]=1});
 if(!pos.length||!bukanKunci(s,i))return null;
 var p=-1,sal=null,best=-1,bp=-1,bs=null;
 shuffle(pos).forEach(function(j){if(p>=0)return;var v=variasiKata(w[j]);if(v.length>=3){p=j;sal=v}else if(v.length>best){best=v.length;bp=j;bs=v}});
 if(p<0){p=bp;sal=bs||[]}
 if(sal.length<3){
  s.a.forEach(function(tt){kata(tt).forEach(function(x){var nx=normAr(x);if(nx.length>1&&!inAyat[nx]&&!seen[nx]){seen[nx]=1;pool.push(x)}})});
  shuffle(pool).forEach(function(x){if(sal.length<3&&sal.indexOf(x)<0)sal.push(x)});
 }
 if(sal.length<3)return null;
 var ans=w[p],show=w.slice(),pre="",pp=p;
 if(show.length>16){var a0=Math.max(0,p-7),a1=Math.min(w.length,p+7);pre=a0>0?"\u2026 ":"";show=show.slice(a0,a1);pp=p-a0;if(a1<w.length)show.push("\u2026")}
 show[pp]='<span class="thf-blank">\u061f</span>';
 return mcq("kata","i:"+s.n+":"+(i+1),'<p class="thf-ask">Lengkapi ayat: pilih kata yang hilang.</p><div class="thf-ayah thf-ar" lang="ar">'+pre+show.join(" ")+'</div><p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p>',ans,sal,true,ayatHtml(s.n,i+1));
}
/* Soal mirip: ayat dari surat ini dengan pengecoh ayat mirip dari surat lain */
function qMiripT(n){
 var Ls=openLs(),c=[];
 ITEMS.forEach(function(x){if(x.s!==n||x.g<0||CNT[x.full]!==1)return;var m=miripLain(x,Ls).length;if(m>=1)c.push({x:x,m:m})});
 if(!c.length)return null;
 var full=c.filter(function(z){return z.m>=3});
 var x=pilih(full.length?full:c).x;
 return qMirip(x,Ls);
}
function qPrevT(s,i){
 if(i<1||!bukanKunci(s,i)||s.a[i-1]===s.a[i])return null;
 var ans=s.a[i-1],sal=distrakAyat(s,[ans,s.a[i]],2);if(!sal)return null;
 return mcq("prev","i:"+s.n+":"+i,'<div class="thf-ayah"><div class="thf-ar" lang="ar">'+tesTeksPendek(s.a[i])+' <span class="thf-no">('+(i+1)+')</span></div></div><p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p><p class="thf-ask">Ayat sebelumnya apa?</p>',ans,sal,true,ayatHtml(s.n,i),opsiTeks);
}
function qNomorT(s,i){
 var A=s.a.length;if(A<5||!bukanKunci(s,i))return null;
 var no=i+1,u={},sal=[];u[no]=1;
 shuffle([no-3,no-2,no-1,no+1,no+2,no+3]).forEach(function(x){if(x>=1&&x<=A&&!u[x]&&sal.length<3){u[x]=1;sal.push(x)}});
 if(sal.length<3)return null;
 return mcq("nomor","i:"+s.n+":"+no,'<div class="thf-ayah thf-ar" lang="ar">'+tesTeksPendek(s.a[i])+'</div><p class="thf-ask">Ini ayat ke berapa di surat <b>'+esc(NAMA(s.n))+'</b>?</p>',String(no),sal.map(String),false,ayatHtml(s.n,no));
}
function buatTes(n){
 var s=SM[n];if(!s||!s.a)return [];
 var A=s.a.length,cnt={sambung:6,kata:5,susun:5,prev:1,nomor:1,urut:1,mirip:1};
 var seq=[],tl=[],tt,kk,tr,ok0,z;for(tt in cnt)for(kk=0;kk<cnt[tt];kk++)tl.push(tt);
 for(tr=0;tr<300;tr++){seq=shuffle(tl);ok0=true;for(z=1;z<seq.length;z++)if(seq[z]===seq[z-1]){ok0=false;break}if(ok0)break}
 var qs=[],keys={},used={},order=shuffle(s.a.map(function(_,j){return j}));
 function gen(ty,i){
  if(ty==="sambung")return qSambungT(s,i);
  if(ty==="kata")return qLengkapiT(s,i);
  if(ty==="susun")return qSusun(s,i);
  if(ty==="prev")return qPrevT(s,i);
  if(ty==="nomor")return qNomorT(s,i);
  return null;
 }
 function ambil(ty){
  var tries=0,q=null,i,idx;
  if(ty==="urut"){for(tries=0;tries<10&&!q;tries++){var u0=qUrut(s);if(u0&&!keys["urut|"+u0.key]){q=u0}}return q}
  if(ty==="mirip"){for(tries=0;tries<6&&!q;tries++){var m0=qMiripT(n);if(m0&&!keys["mirip|"+m0.key]){q=m0}}return q}
  for(idx=0;idx<order.length;idx++){
   i=order[idx];if(used[i])continue;
   q=gen(ty,i);
   if(q&&!keys[q.t+"|"+q.key]){used[i]=1;return q}
   q=null;
  }
  return null;
 }
 seq.forEach(function(ty){
  var q=ambil(ty);
  if(!q){var alt=shuffle(["sambung","kata","susun"]);for(var a=0;a<alt.length&&!q;a++){if(alt[a]!==ty)q=ambil(alt[a])}}
  if(!q){used={};q=ambil("sambung")||ambil("kata")||ambil("susun")}
  if(q){keys[q.t+"|"+q.key]=1;qs.push(q)}
 });
 return qs.slice(0,TES_SOAL);
}
function salahTes(key){catatHaf(sDariKey(key),false);st.done++;st.grew=true;st.res.push(false);missed(key);snd.coba();refreshGrow()}
function feedbackTes(q,ok,p){
 var N=st.qs.length;
 q1("#thf-fb").innerHTML='<div class="thf-fb'+(ok?'':' thf-fbsalah')+'"><h3>'+(ok?'Benar! +'+p+' nilai':'Salah. Yang benar ditandai hijau.')+'</h3>'+q.info+'</div><button class="thf-go" id="thf-next" style="margin-top:12px">'+(st.i<N-1?'Lanjut':'Lihat hasil')+'</button>';
 var nx=q1("#thf-next");nx.onclick=function(){snd.daun();st.i++;st.i<N?showQ():result()};
 try{nx.scrollIntoView({block:"nearest",behavior:reduce?"auto":"smooth"})}catch(e){}
}
function jawabTes(q,b,bs,o){
 bs.forEach(function(y){y.disabled=true});
 if(o.ok){b.classList.add("thf-ok");var p=solved(true,q.key,b);msg("");feedbackTes(q,true,p)}
 else{b.classList.add("thf-no");bs.forEach(function(y){if(q.opts[+y.getAttribute("data-k")].ok)y.classList.add("thf-ok")});salahTes(q.key);msg("");feedbackTes(q,false,0)}
}
function showOrderTes(q){
 var N=st.qs.length,ans=[],selesai=false;
 frame('<div class="thf-card">'+q.head+'<div class="thf-ans" id="thf-ans" dir="rtl"></div><div class="thf-bank'+(q.col?' thf-colb':'')+'" dir="rtl">'+q.chips.map(function(c,i){return '<button class="thf-chipw thf-ar" lang="ar" data-i="'+i+'">'+c.t+'</button>'}).join("")+'</div><button class="thf-go" id="thf-cek" disabled style="margin-top:10px">PERIKSA</button><p class="thf-msg" id="thf-msg" aria-live="polite"></p><div id="thf-fb"></div></div>');
 var bs=qa(".thf-chipw"),cek=q1("#thf-cek");
 function isi(){
  var h=q.fix.map(function(w){return '<span class="thf-fix thf-ar">'+w+'</span>'}).join("");
  ans.forEach(function(ci){h+='<button class="thf-inw thf-pl thf-ar'+(q.col?' thf-inc':'')+'" lang="ar" data-p="'+ci+'">'+q.chips[ci].t+'</button>'});
  if(!ans.length)h+='<span class="thf-gap">'+(q.col?'\u2026':Array(q.tgt.length+1).join("_ "))+'</span>';
  q1("#thf-ans").innerHTML=h;
  qa(".thf-pl").forEach(function(pb){pb.onclick=function(){if(selesai)return;snd.daun();var ci=+pb.getAttribute("data-p");ans.splice(ans.indexOf(ci),1);bs[ci].style.visibility="visible";bs[ci].disabled=false;isi()}});
  cek.disabled=ans.length<q.tgt.length;
 }
 isi();
 bs.forEach(function(b){b.onclick=function(){
  if(selesai||ans.length>=q.tgt.length)return;
  snd.daun();var ci=+b.getAttribute("data-i");ans.push(ci);b.style.visibility="hidden";b.disabled=true;isi();
 }});
 cek.onclick=function(){
  if(selesai||ans.length<q.tgt.length)return;selesai=true;
  var ok=ans.every(function(ci,i){return q.chips[ci].t===q.tgt[i]});
  bs.forEach(function(y){y.disabled=true});cek.style.display="none";
  var hb=qa(".thf-pl");hb.forEach(function(y){y.disabled=true});
  if(ok){var p=solved(true,q.key,q1("#thf-ans"));msg("");feedbackTes(q,true,p)}
  else{
   q1("#thf-ans").innerHTML=q.fix.map(function(w){return '<span class="thf-fix thf-ar">'+w+'</span>'}).join("")+q.tgt.map(function(t){return '<span class="thf-inw thf-ar thf-okw'+(q.col?' thf-inc':'')+'">'+t+'</span>'}).join("");
   salahTes(q.key);msg("");feedbackTes(q,false,0);
  }
 };
}
function tesRapor(n){
 var k=hk(),L=[];
 Object.keys(k.tes||{}).forEach(function(s){var t=k.tes[s];if(t&&t.c==="kuis")L.push({s:NAMA(+s),p:t.p,w:t.w||0,d:t.d,tg:tglPendek(t.d),mz:t.h==="mumtaz"})});
 L.sort(function(a,b){return tglNo(b.d)-tglNo(a.d)});
 return L.slice(0,n);
}
function tesRaporHtml(){
 var L=tesRapor(5);if(!L.length)return "";
 return '<div class="thf-card"><h3>Tes Hafalan</h3><ul class="thf-sib">'+L.map(function(x){return '<li><b>'+esc(x.s)+'</b><span class="thf-ref">Nilai '+x.p+' dari 100'+(x.w?' &middot; waktu '+fmtWaktu(x.w):'')+' &middot; '+x.tg+' &middot; '+(x.mz?'Mumtaz':'Kurang')+'</span></li>'}).join("")+'</ul></div>';
}
function lfTes(x,px,py,r,c){x.save();x.translate(px,py);x.rotate(r);x.fillStyle=c;x.beginPath();x.ellipse(0,0,60,24,0,0,6.3);x.fill();x.restore()}
function drawTes(n,p,w,b,tot){
 return fontsReady().then(function(){
  var c=document.createElement("canvas");c.width=720;c.height=900;var x=c.getContext("2d");
  x.fillStyle="#f3ecff";x.fillRect(0,0,720,900);
  x.fillStyle="#6d3fc0";x.fillRect(0,0,720,250);
  lfTes(x,70,250,-0.6,"#7bc47f");lfTes(x,650,250,0.6,"#5cb87a");lfTes(x,650,860,0.5,"#7bc47f");lfTes(x,70,860,-0.5,"#5cb87a");
  x.textAlign="center";x.fillStyle="#ffffff";
  x.font="800 56px 'Baloo 2',Arial,sans-serif";x.fillText("Tes Hafalan",360,110,640);
  x.font="800 44px 'Baloo 2',Arial,sans-serif";x.fillText("Surat "+NAMA(n),360,175,640);
  x.fillStyle="#2d1a5c";x.font="800 46px Nunito,Arial,sans-serif";x.fillText(D.cur,360,380,560);
  x.fillStyle="#6d3fc0";x.font="800 180px 'Baloo 2',Arial,sans-serif";x.fillText(String(p),360,580);
  x.fillStyle="#2d1a5c";x.font="800 34px Nunito,Arial,sans-serif";x.fillText("Benar "+b+" dari "+tot,360,665);x.fillText("Waktu "+fmtJam(w),360,715);
  x.fillStyle="#6d3fc0";x.font="800 34px Nunito,Arial,sans-serif";x.fillText("hurufa.com",360,845);
  return new Promise(function(r){var url=c.toDataURL("image/png");try{c.toBlob(function(bl){r({url:url,blob:bl})},"image/png")}catch(e){r({url:url,blob:null})}});
 });
}
function tesUnduh(n,p,w,b,tot){
 var fname="tes-hafalan-"+NAMA(n).replace(/[^a-z0-9]+/gi,"-").toLowerCase()+".png";
 toast("Menyiapkan gambar...",1800);
 drawTes(n,p,w,b,tot).then(function(o){
  lebar(sheet('<h2>Hasil Tes Hafalan</h2><img class="thf-rimg" alt="Hasil tes hafalan '+esc(NAMA(n))+'" src="'+o.url+'"><div class="thf-btns"><button class="thf-go" id="thf-tdl2">Unduh gambar</button><button class="thf-go2" id="thf-tsh">Bagikan</button></div><p class="thf-small">Kalau unduhan tidak berhasil, tekan lama gambar lalu simpan.</p><button class="thf-link" id="thf-hpl">Tutup</button>'));
  q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};
  q1("#thf-tdl2").onclick=function(){snd.daun();try{var a=document.createElement("a");a.href=o.url;a.download=fname;a.style.display="none";document.body.appendChild(a);a.click();document.body.removeChild(a);toast("Kalau gambar tidak tersimpan, tekan lama gambar lalu simpan.",4200)}catch(e){toast("Tekan lama gambar lalu simpan.",4000)}};
  q1("#thf-tsh").onclick=function(){snd.daun();try{if(o.blob&&navigator.canShare){var f=new File([o.blob],fname,{type:"image/png"});if(navigator.canShare({files:[f]})){navigator.share({files:[f],title:"Hasil Tes Hafalan "+D.cur,text:"Tes hafalan "+NAMA(n)+": nilai "+p+" dari 100"}).catch(function(){});return}}}catch(e){}toast("Perangkat ini belum mendukung bagikan. Pakai Unduh gambar.",3800)};
 });
}

function bukaMode(m){
 if(m==="harian"){tesMulaiHariIni();return}
 var kc=kunci(m);if(kc==="intensif"){intensifScr("5");return}if(kc==="teman"){temanSheet(false,true);return}
 if(m==="setoran"){daftarSetoran();return}
 if(m==="hafal"){hafalList();return}
 if(m==="bedah"){bedahList();return}
 if(m==="tjMateri"){tjMateriScr();return}
 if(terbatas(m)){batasPopup(false);return}
 if(m==="pasang"){startPasang();return}
 startMode(m);
}

function tabelPaketHtml(){
 return '<table class="thf-tbl"><thead><tr><th></th><th>Gratis</th><th class="thf-ti"><small>Paket</small>Intensif</th></tr></thead><tbody>'+
  [["Materi","Juz 30",'Juz 30, 29, 28<em>+ juz lainnya menyusul</em>'],
   ["Sambung Ayat","ok"],["Mengenal Surat","ok"],["Dari Surat Mana?","coba1"],["Pasangkan","coba1"],["Tes Hafalan","ok"],
   ["Ayat Mirip","coba"],["Lengkapi Ayat","coba"],["Lengkapi Surat","coba"],
   ["Ujian Intensif",null,KUIS_INTENSIF+" soal sering keliru"],["Kosakata Al-Qur'an",null,KOSA.length+" kata"],["Tajwid (materi + latihan)",null,TJ_KEYS.length+" hukum"],
   ["Soal per latihan",SOAL.gratis+"/hari",SOAL.intensif+", bisa diulang tanpa batas"],
   ["Setoran hafalan",SETORAN_GRATIS.length+" surat","Semua surat"],
   ["Menghafal Surat & Bedah Ayat",SETORAN_GRATIS.length+" surat pendek","Semua surat"],
   ["Nama anak",String(BATAS_NAMA.gratis),String(BATAS_NAMA.intensif)]].map(function(r){function c(v){return v===null?'<span class="thf-tlock">'+LOCK_U+'</span>':v==="ok"?IC.check:v==="coba"?'<span class="thf-tcoba">'+COBA2+' hari</span>':v==="coba1"?'<span class="thf-tcoba">'+COBA1+' hari</span>':v}var g=r[1],it=r.length>2?r[2]:"ok";return '<tr><th>'+esc(r[0])+'</th><td>'+c(g)+'</td><td class="thf-ti">'+c(it)+'</td></tr>'}).join("")+
  '</tbody></table>';
}
/* =============== PAKET INTENSIF =============== */
function intensifScr(asal){
 asal=asal||"0";
 var pr=isPrem();
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">Paket Intensif</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main"><div class="thf-card"><h2>Paket Intensif</h2>'+
  '<div class="thf-akses"><p><b>'+IC.check+' Akses Intensif:</b> Fitur lengkap. Bebas mengakses seluruh latihan kapan saja.</p><p><b>'+flower("tulip")+' Akses Gratis:</b> Akses fitur terbatas.</p></div>'+
  tabelPaketHtml()+
  (pr?'<p class="thf-okbox">Paket Intensif sudah aktif di perangkat ini. Barakallahu fiikum.</p>':
  '<a class="thf-go thf-prem" href="'+urlIntensif(asal)+'" target="_blank" rel="noopener">Beli Paket Intensif</a>'+
  '<label class="thf-small" for="thf-kode">Punya kode akses? Masukkan di sini.</label><input id="thf-kode" class="thf-in" maxlength="30" autocomplete="off" autocapitalize="none" placeholder="Kode akses"><button class="thf-go2" id="thf-aktif">Aktifkan Intensif</button>')+
  '<p class="thf-small thf-mid">Paket Intensif berlaku untuk semua anak di perangkat ini.</p><p class="thf-small thf-left">Tim Hurufa berhak mengubah, mengurangi, atau menghentikan fitur untuk pengguna gratis sewaktu-waktu, termasuk jumlah soal, latihan, dan materi yang tersedia. Dengan menggunakan Paket Intensif, pengguna memahami bahwa developer Hurufa berhak memperbarui dan memodifikasi fitur Intensif, tanpa mengurangi masa akses yang sudah dibeli.</p></div></div>');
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
 q1("#thf-pi").onclick=function(){snd.daun();intensifScr("11")};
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
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">'+(st.tn?'Tes '+esc(NAMA(st.tn)):MODES[st.mode].short)+'</span><span class="thf-sp"></span><span class="thf-chip" aria-label="Poin">'+starSvg("#f6c445")+'<span class="thf-pts" id="thf-pts">'+st.score+'</span></span>'+sndBtn()+'</div>'+
  '<div class="thf-main" id="thf-main">'+(st.tn&&st.t0&&!st.fin?tmrHtml():'')+inner+'</div>'+growHtml());
 bindHud(taman);
}
function refreshGrow(){var g=q1("#thf-grow");if(g)g.outerHTML=growHtml();var p=q1("#thf-pts");if(p)p.textContent=st.score}
function solved(first,key,el){
 catatHaf(sDariKey(key),!!first);
 st.done++;st.grew=true;st.res.push(!!first);var p;
 if(first){st.first++;st.streak++;p=st.tn?5:10;decErr(key);if(!st.tn&&st.streak%3===0){p+=5;toast(st.streak+" benar berturut-turut! Bonus +5")}}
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
 return mcq("sambung",keyOf(x),'<div class="thf-ayah thf-ar" lang="ar">'+x.p+' \u2026</div>'+'<p class="thf-sref">('+NAMA(x.s)+' ayat '+(x.a)+')</p>'+'<p class="thf-ask">Lanjutkan ayatnya.</p>',x.e,others,true,infoMirip(x,Ls),opsiTeks);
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
 var show=w.slice(),pre="",pp=p;if(show.length>16){var a0=Math.max(0,p-7),a1=Math.min(w.length,p+7);pre=a0>0?"\u2026 ":"";show=show.slice(a0,a1);pp=p-a0;if(a1<w.length)show.push("\u2026")}
 show[pp]='<span class="thf-blank">\u061f</span>';
 return mcq("kata","i:"+s.n+":"+(i+1),'<div class="thf-ayah thf-ar" lang="ar">'+pre+show.join(" ")+'</div>'+'<p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p>'+'<p class="thf-ask">Kata apa yang hilang?</p>',ans,sal,true,ayatHtml(s.n,i+1));
}
function qSusun(s,i){
 var w=kata(s.a[i]);if(w.length<3)return null;var n=Math.min(w.length,w.length<=6?w.length:5),fix=w.slice(0,w.length-n),tgt=w.slice(w.length-n);
 if(fix.length>9)fix=["\u2026"].concat(fix.slice(-6));
 return{t:"susun",key:"i:"+s.n+":"+(i+1),head:'<p class="thf-ask">Ketuk kata sesuai urutan ayat.</p>'+'<p class="thf-sref">('+NAMA(s.n)+' ayat '+(i+1)+')</p>',fix:fix,tgt:tgt,chips:shuffle(tgt.map(function(t,j){return{t:t,k:j}})),info:ayatHtml(s.n,i+1)};
}
/* Lengkapi Surat */
function konteks(s,i){var a=s.a,dup=0,j;for(j=0;j<a.length;j++)if(a[j]===a[i])dup++;if(dup===1)return[i];
 if(i>0){var key=a[i-1]+"|"+a[i],c=0;for(j=1;j<a.length;j++)if(a[j-1]+"|"+a[j]===key)c++;if(c===1)return[i-1,i]}return null}
function qNext(s){
 var cand=[];for(var i=0;i<s.a.length-1;i++){var c=konteks(s,i);if(c)cand.push({i:i,c:c})}if(!cand.length)return null;
 var x=pilih(cand),ans=s.a[x.i+1],u={},sal=[];u[ans]=1;u[s.a[x.i]]=1;
 [s,SM[s.n+1],SM[s.n-1]].forEach(function(z){if(!z||!z.a)return;shuffle(z.a).forEach(function(t){if(!u[t]&&sal.length<2){u[t]=1;sal.push(t)}})});
 var ctxH=x.c.map(function(j){var t=s.a[j],w=t.split(" ");if(w.length>16)t="\u2026 "+w.slice(-12).join(" ");return '<div class="thf-ar" lang="ar">'+t+' <span class="thf-no">('+(j+1)+')</span></div>'}).join("");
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
 izhar_halqi:{n:"Izhar Halqi",s:"Nun sukun atau tanwin bertemu huruf halqi (tenggorokan).",hf:"\u0621 \u0647 \u0639 \u062d \u063a \u062e",c:"Dibaca jelas, tanpa dengung."},
 idgham_bi:{n:"Idgham Bighunnah",s:"Nun sukun atau tanwin bertemu huruf \u064a \u0646 \u0645 \u0648, di dua kata yang berbeda.",hf:"\u064a \u0646 \u0645 \u0648",c:"Dimasukkan ke huruf berikutnya dengan dengung."},
 idgham_bila:{n:"Idgham Bilaghunnah",s:"Nun sukun atau tanwin bertemu huruf \u0644 atau \u0631.",hf:"\u0644 \u0631",c:"Dimasukkan ke huruf berikutnya tanpa dengung."},
 iqlab:{n:"Iqlab",s:"Nun sukun atau tanwin bertemu huruf \u0628.",hf:"\u0628",c:"Bunyi nun berubah menjadi mim, dibaca dengan dengung."},
 ikhfa:{n:"Ikhfa Haqiqi",s:"Nun sukun atau tanwin bertemu salah satu dari 15 huruf ikhfa.",hf:"\u062a \u062b \u062c \u062f \u0630 \u0632 \u0633 \u0634 \u0635 \u0636 \u0637 \u0638 \u0641 \u0642 \u0643",c:"Dibaca samar, antara jelas dan masuk, dengan dengung."},
 izhar_syafawi:{n:"Izhar Syafawi",s:"Mim sukun bertemu huruf selain \u0645 dan \u0628.",hf:"selain \u0645 dan \u0628",c:"Mim dibaca jelas, tanpa dengung."},
 idgham_mimi:{n:"Idgham Mimi",s:"Mim sukun bertemu huruf \u0645.",hf:"\u0645",c:"Mim dimasukkan ke mim berikutnya dengan dengung."},
 ikhfa_syafawi:{n:"Ikhfa Syafawi",s:"Mim sukun bertemu huruf \u0628.",hf:"\u0628",c:"Mim dibaca samar dengan dengung."},
 ghunnah:{n:"Ghunnah",s:"Huruf nun atau mim yang bertasydid.",hf:"\u0646\u0651 \u0645\u0651",c:"Dibaca dengan dengung kira-kira 2 harakat."},
 qalqalah_sughra:{n:"Qalqalah Sughra",s:"Huruf qalqalah yang bersukun di tengah bacaan.",hf:"\u0642 \u0637 \u0628 \u062c \u062f",c:"Dipantulkan ringan."},
 qalqalah_kubra:{n:"Qalqalah Kubra",s:"Huruf qalqalah di akhir bacaan yang diwaqafkan (berhenti).",hf:"\u0642 \u0637 \u0628 \u062c \u062f",c:"Dipantulkan lebih kuat."},
 qamariyah:{n:"Alif Lam Qamariyah",s:"Alif lam bertemu salah satu huruf qamariyah.",hf:"\u0627 \u0628 \u063a \u062d \u062c \u0643 \u0648 \u062e \u0641 \u0639 \u0642 \u064a \u0645 \u0647",c:"Lam dibaca jelas."},
 syamsiyah:{n:"Alif Lam Syamsiyah",s:"Alif lam bertemu salah satu huruf syamsiyah, huruf sesudahnya bertasydid.",hf:"\u062a \u062b \u062f \u0630 \u0631 \u0632 \u0633 \u0634 \u0635 \u0636 \u0637 \u0638 \u0644 \u0646",c:"Lam tidak dibaca, langsung masuk ke huruf sesudahnya."},
 mad_thabii:{n:"Mad Thabi'i",s:"Fathah bertemu alif, kasrah bertemu ya sukun, atau dhammah bertemu wau sukun.",hf:"\u0627 \u064a \u0648",c:"Dipanjangkan 2 harakat."},
 mad_wajib:{n:"Mad Wajib Muttashil",s:"Huruf mad bertemu hamzah dalam satu kata.",hf:"mad + \u0621",c:"Dipanjangkan 4 atau 5 harakat."},
 mad_jaiz:{n:"Mad Jaiz Munfashil",s:"Huruf mad di akhir kata bertemu hamzah di awal kata berikutnya.",hf:"mad | \u0621",c:"Boleh dipanjangkan 2, 4, atau 5 harakat."},
 mad_aridh:{n:"Mad 'Aridh Lissukun",s:"Huruf mad sebelum huruf terakhir ayat yang dibaca waqaf (berhenti).",hf:"mad + huruf akhir",c:"Boleh dipanjangkan 2, 4, atau 6 harakat."}
};
var TJ_KEYS=Object.keys(TJ);
function tjBab(h){for(var i=0;i<TJ_BAB.length;i++)if(TJ_BAB[i].h.indexOf(h)>=0)return TJ_BAB[i];return null}
function tjUnits(w){var u=[];for(var i=0;i<w.length;i++){var c=w[i],o=c.charCodeAt(0);if((o>=0x064B&&o<=0x065F)||o===0x0670){if(u.length)u[u.length-1].m+=c}else if((o>=0x0621&&o<=0x064A)||o===0x0671)u.push({b:c,m:""})}return u}
var TJ_SUK="\u0652",TJ_SYD="\u0651",TJ_TANWIN=/[\u064b\u064c\u064d]/,TJ_HAMZA="\u0621\u0623\u0625\u0624\u0626\u0622";
function tjVow(u){return /[\u064e\u064f\u0650\u064b\u064c\u064d\u0651]/.test(u.m)}
function tjFirst(w){ /* huruf pertama yang dibaca pada kata (lewati alif washal & lam syamsiyah) */
 var u=tjUnits(w),i=0;if(!u.length)return null;
 if((u[0].b==="\u0627"||u[0].b==="\u0671")&&!u[0].m.replace(/\u0670/g,"")){i=1;if(u[1]&&u[1].b==="\u0644"&&!u[1].m&&u[2]&&u[2].m.indexOf(TJ_SYD)>=0)i=2}
 return u[i]||null;
}
function tjScan(t){ /* t = teks satu ayat; hasil [{h, w:[i] atau [i,i+1]}] */
 var W=t.split(/\s+/).filter(function(x){return x&&!/^[\u06d6-\u06ed]+$/.test(x)}),R=[],last=W.length-1;
 W.forEach(function(w,wi){
  var u=tjUnits(w),n=u.length,nx=wi<last?tjFirst(W[wi+1]):null,got={};
  function add(h,two){if(got[h])return;got[h]=1;R.push({h:h,w:two?[wi,wi+1]:[wi]})}
  var nl=normAr(w);if(nl==="\u0627\u0644\u0644\u0647"||nl==="\u0644\u0644\u0647"||nl==="\u0648\u0627\u0644\u0644\u0647"||nl==="\u0628\u0627\u0644\u0644\u0647"||nl==="\u0627\u0644\u0644\u0647\u0645")return;
  for(var i=0;i<n;i++){
   var x=u[i],b=x.b,m=x.m,isLast=i===n-1,nb=isLast?nx:u[i+1];
   // tanwin fathatan: tanda bisa di huruf sebelum alif
   var tanwin=TJ_TANWIN.test(m)&&(isLast||(i===n-2&&(u[n-1].b==="\u0627"||u[n-1].b==="\u0649")&&!u[n-1].m));
   var nunSuk=b==="\u0646"&&m.indexOf(TJ_SUK)>=0;
   if(nunSuk||tanwin){
    var nn=tanwin?nx:nb,cross=tanwin||isLast;
    if(nn&&!(tanwin&&wi===last)){var L=nn.b;
     if(TJ_HAMZA.indexOf(L)>=0||"\u0647\u0639\u062d\u063a\u062e".indexOf(L)>=0)add("izhar_halqi",cross);
     else if("\u064a\u0646\u0645\u0648".indexOf(L)>=0){if(cross)add("idgham_bi",true)}
     else if("\u0644\u0631".indexOf(L)>=0){if(cross)add("idgham_bila",true)}
     else if(L==="\u0628")add("iqlab",cross);
     else if("\u062a\u062b\u062c\u062f\u0630\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0641\u0642\u0643".indexOf(L)>=0)add("ikhfa",cross);
    }
   }
   if(b==="\u0645"&&m.indexOf(TJ_SUK)>=0&&nb){
    if(nb.b==="\u0645")add("idgham_mimi",isLast);else if(nb.b==="\u0628")add("ikhfa_syafawi",isLast);else if(nb.b!=="\u0627"||nb.m)add("izhar_syafawi",isLast);
   }
   if((b==="\u0646"||b==="\u0645")&&m.indexOf(TJ_SYD)>=0)add("ghunnah",false);
   if("\u0642\u0637\u0628\u062c\u062f".indexOf(b)>=0){
    if(wi===last&&isLast)add("qalqalah_kubra",false);
    else if(m.indexOf(TJ_SUK)>=0)add("qalqalah_sughra",false);
   }
   // alif lam
   if(i<=2&&(b==="\u0627"||b==="\u0671")&&!m&&u[i+1]&&u[i+1].b==="\u0644"&&(i===0||(i===1&&"\u0648\u0641\u0628\u0643".indexOf(u[0].b)>=0))){
    var lm=u[i+1],af=u[i+2];
    if(lm.m.indexOf(TJ_SUK)>=0&&af)add("qamariyah",false);
    else if(!lm.m&&af&&af.m.indexOf(TJ_SYD)>=0&&af.b!=="\u0644")add("syamsiyah",false);
   }
  }
  // mad (semua huruf mad dalam kata)
  for(var j=1;j<n;j++){
   var p=u[j-1],q=u[j],mad=false;
   if(q.m)continue;
   if(q.b==="\u0627"&&/\u064e/.test(p.m)&&!TJ_TANWIN.test(p.m))mad=true;
   else if(q.b==="\u064a"&&/\u0650/.test(p.m))mad=true;
   else if(q.b==="\u0648"&&/\u064f/.test(p.m))mad=true;
   if(!mad)continue;
   if(j===1&&(p.b==="\u0627"||p.b==="\u0671"))continue;
   var rest=u.slice(j+1),endJ=rest.length===0||(rest.length===1&&rest[0].b==="\u0627"&&!rest[0].m&&q.b==="\u0648");
   if(rest.length&&TJ_HAMZA.indexOf(rest[0].b)>=0){add("mad_wajib",false);continue}
   if(endJ&&nx&&TJ_HAMZA.indexOf(nx.b)>=0&&TJ_HAMZA.indexOf(tjUnits(W[wi+1])[0].b)>=0){add("mad_jaiz",true);continue}
   if(wi===last&&rest.length===1&&!(rest[0].b==="\u0627"&&!rest[0].m)){add("mad_aridh",false);continue}
   if(!endJ||wi<last){add("mad_thabii",false);continue}
  }
 });
 return R.map(function(r){return{h:r.h,hl:r.w.map(function(i){return W[i]}).join(" "),wi:r.w}});
}

/* ---- Tajwid: soal & materi ---- */
var TJ_CACHE={};
function tjPool(Ls){var id=Ls.map(function(L){return L.id}).join(",");if(TJ_CACHE[id])return TJ_CACHE[id];var P=[];
 suratIn(Ls).forEach(function(s){s.a.forEach(function(t,i){var sc=tjScan(t);sc.forEach(function(x){P.push({s:s.n,a:i+1,t:t,h:x.h,hl:x.hl,wi:x.wi,all:sc})})})});return TJ_CACHE[id]=P}
function tjWords(t){return t.split(/\s+/).filter(function(x){return x&&!/^[\u06d6-\u06ed]+$/.test(x)})}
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
function startMode(m,LsX){
 var Ls=LsX||[curLv()];
 var jalan=function(){
  var qs=buatSoal(m,nLatihan(),Ls);
  if(qs.length<3&&LsX){Ls=[curLv()];qs=buatSoal(m,nLatihan(),Ls)}
  if(!qs.length){toast("Soal belum tersedia untuk materi ini");return}
  st=newSt(m,qs.length);st.qs=qs;st.i=0;showQ();
 };
 if(m==="kenal"||m==="kosa")jalan();else butuhTeks(Ls,jalan);
}
function startDaily(mode){
 if(sudahHariIni(mode)){batasHarian(mode);return}
 var Ls=curLv().set?[curLv()]:openLs().filter(function(L){return !L.juz||numsIn([L]).every(adaTeks)}),n=mode==="intensif"?KUIS_INTENSIF:nHarian(),qs=[],k=kid();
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
 var pi=q1("#thf-pi");if(pi)pi.onclick=function(){snd.daun();intensifScr("12")};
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
 var q=st.qs[st.i];if(q.tgt){(st.tn?showOrderTes:showOrder)(q);return}
 var N=st.qs.length,tries=0;
 frame('<div class="thf-card">'+q.head+'<div class="thf-opts">'+q.opts.map(function(o,k){return '<button class="thf-opt'+(q.ar?' thf-ar':'')+'"'+(q.ar?' lang="ar"':'')+' data-k="'+k+'">'+o.h+'</button>'}).join("")+'</div>'+(st.tn?'':'<p class="thf-count">Soal '+(st.i+1)+' dari '+N+'</p>')+'<p class="thf-msg" id="thf-msg" aria-live="polite"></p><div id="thf-fb"></div></div>');
 var bs=qa(".thf-opt");
 bs.forEach(function(b){b.onclick=function(){
  var o=q.opts[+b.getAttribute("data-k")];
  if(st.tn){jawabTes(q,b,bs,o);return}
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
  if(pos<q.tgt.length)h+='<span class="thf-gap">'+(q.col?'\u2026':Array(q.tgt.length-pos+1).join("_ "))+'</span>';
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
 var k=kid(),m=st.mode,fl=MODES[m].fl,acc=st.first/st.steps,stars=acc>=0.9?3:acc>=0.6?2:1,harian=(m==="harian"||m==="intensif"),pr=isPrem(),tnS=(m==="harian"&&st.tn)?st.tn:0,tesInfo="",tesUlang=false;
 var lvBefore=lvl(totalFl(k)),oldBest=k.best[m]||0,pTes=0,waktuS=0,mzT=false;
 if(tnS&&st.t0&&!st.fin)st.fin=Date.now();
 if(tnS)waktuS=Math.max(1,Math.round(((st.fin||Date.now())-st.t0)/1000));
 k.fl[m]=(k.fl[m]||0)+stars;k.play[m]=(k.play[m]||0)+1;k.right[m]=(k.right[m]||0)+st.first;k.miss[m]=(k.miss[m]||0)+(st.steps-st.first);
 if(st.score>oldBest)k.best[m]=st.score;
 k.day[m]=hariIni();save();
 if(tnS){pTes=st.steps===TES_SOAL?Math.min(100,st.first*5):Math.round(100*st.first/st.steps);mzT=tesSimpan(tnS,pTes,waktuS);var stP=hafSt(tnS);tesUlang=pr;
  tesInfo='<div class="thf-tesres thf-tes-'+(mzT?"mumtaz":"kurang")+'">'+leafSvg(mzT?1:2)+'<b>'+(mzT?"Mumtaz":"Kurang")+' &middot; '+pTes+' dari 100</b><span>Tes '+esc(NAMA(tnS))+' masuk ke Rapor. Di Peta Hafalan: '+HSL[stP]+'.</span></div>'}
 var lvAfter=lvl(totalFl(k));
 var pesan=tnS?(pTes>=TES_PESAN?"Masya Allah, skormu mencapai "+TES_PESAN+" ke atas.":"Semangat, ulangi murojaah lalu coba lagi."):(stars===3?"Masya Allah, hafalanmu kuat!":stars===2?"Barakallahu fiik. Sedikit lagi!":"Tetap semangat murojaah, ya!");
 var again=m,wrong=st.wrong.slice(),ulang=pr&&!harian;
 st.done=st.steps;
 frame('<div class="thf-card thf-mid">'+
  '<div class="thf-stars" aria-label="'+stars+' dari 3 bintang">'+[1,2,3].map(function(i){return starSvg(i<=stars?"#f6c445":"#d5e8dc")}).join("")+'</div>'+
  '<h2>'+pesan+'</h2><div class="thf-newfl">'+Array(stars+1).join(flower(fl))+'</div>'+
  '<p><b>'+esc(D.cur)+'</b> menanam '+stars+' '+FLNAME[fl]+'.</p>'+
  (tnS?'<div class="thf-big">'+pTes+'<span class="thf-bigs"> / 100</span></div><p class="thf-small">Benar '+st.first+' dari '+st.steps+' - Waktu '+fmtJam(waktuS)+'</p>':'<div class="thf-big">+'+st.score+'</div><p class="thf-small">poin. Rekor terbaik: '+Math.max(oldBest,st.score)+(st.score>oldBest&&oldBest>0?' (rekor baru!)':'')+'</p>')+
  (tnS?'':'<p>Benar langsung '+st.first+' dari '+st.steps+'.</p>')+tesInfo+(ulang?'':'<p class="thf-small">'+(tnS?'Tiga surat tes hafalan baru besok, insya Allah.':'Soal baru '+MODES[m].name+' besok, insya Allah.')+'</p>')+'</div>'+
  '<div class="thf-grid2"><button class="thf-go2 thf-soft" id="thf-kb">Kembali ke taman</button><button class="thf-go2 thf-soft" id="thf-rp">Rapor</button></div>'+
  (tnS?'<button class="thf-go" id="thf-tdl">Unduh hasil (gambar)</button><button class="thf-go2 thf-soft" id="thf-tpt">Lihat Peta Hafalan</button>':'')+'<button class="thf-go2 thf-soft" id="thf-ll">Latihan lain</button>'+
  (tesUlang?'<button class="thf-go" id="thf-tul">Ulangi tes surat ini</button>':'')+
  (ulang?'<button class="thf-go" id="thf-again">Ulangi latihan</button>':'')+
  '<button class="thf-link thf-share" id="thf-bg">'+IC_SHARE+'Bagikan ke orang tua lain</button>'+
  '<p class="thf-brand">hurufa.com &middot; t.me/hurufacom</p>'+
  (wrong.length?'<div class="thf-card"><h3>Perlu diulang</h3><ul class="thf-sib">'+wrong.map(function(key){var r=refOf(key);return !r?'':r.ar?'<li class="thf-ar" lang="ar">'+r.ar+'<span class="thf-ref">'+esc(r.ref)+'</span></li>':'<li><b>'+esc(r.ref)+'</b></li>'}).join("")+'</ul></div>':''));
 snd.selesai();petals(12);
 if(lvAfter>lvBefore)setTimeout(function(){toast("Masya Allah! Tamanmu jadi "+TAMAN[lvAfter].name)},700);
 var tdl=q1("#thf-tdl");if(tdl)tdl.onclick=function(){snd.daun();tesUnduh(tnS,pTes,waktuS,st.first,st.steps)};
 var tpt=q1("#thf-tpt");if(tpt)tpt.onclick=function(){snd.daun();taman();petaSheet(juzDari(tnS),tnS)};
 var tul=q1("#thf-tul");if(tul)tul.onclick=function(){snd.daun();mulaiTesKuis(tnS)};
 var ag=q1("#thf-again");if(ag)ag.onclick=function(){snd.daun();bukaMode(again)};
 q1("#thf-kb").onclick=function(){snd.daun();taman()};
 q1("#thf-rp").onclick=function(){snd.daun();rapor()};
 q1("#thf-bg").onclick=function(){snd.daun();bagikan()};
 q1("#thf-ll").onclick=function(){snd.daun();taman()};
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
  '<p>Kembali lagi besok untuk soal baru, atau buka Paket Intensif untuk latihan tanpa batas, Juz 29 dan 28, serta Ujian Intensif.</p>'+
  '<button class="thf-go thf-prem" data-intensif="13">Info Paket Intensif</button>'+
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
  var ss=suratIn([L]).slice().sort(function(a,b){return b.n-a.n}),pkSudah=false;
  setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">Setoran &middot; '+L.name+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
   '<div class="thf-main"><p class="thf-ask">Pilih surat untuk disetorkan. Baca dari hafalan, ayat terbuka satu per satu.</p>'+
   '<button class="thf-dbtn thf-d1 thf-smat" id="thf-smat">'+IC.book+'<span><small>Pilih materi:</small><strong>'+L.name+'</strong></span></button>'+
   '<div class="thf-slist">'+ss.map(function(s){var bisa=pr||SETORAN_GRATIS.indexOf(s.n)>=0,pk='';if(!bisa&&!pkSudah){pkSudah=true;pk='<button class="thf-go thf-prem thf-spk" data-spk="14"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" fill="#ffe28a"/></svg> Paket Intensif: setor semua surat</button>'}return pk+'<button class="thf-srow'+(bisa?'':' thf-lock')+'" data-n="'+s.n+'"><span class="thf-snum">'+s.n+'</span><span class="thf-sname"><b>'+esc(s.id)+'</b><small>'+s.a.length+' ayat'+(k.siap[s.n]?' &middot; lancar':'')+'</small></span>'+(k.siap[s.n]?IC.check.replace("<svg",'<svg class="thf-ck2"'):bisa?'':STAR_U)+'</button>'}).join("")+'</div></div>');
  bindHud(taman);
  q1("#thf-smat").onclick=function(){snd.daun();materiSheet(daftarSetoran)};
  var spk=q1("[data-spk]");if(spk)spk.onclick=function(){snd.daun();intensifScr("14")};
  qa(".thf-srow").forEach(function(b){b.onclick=function(){snd.daun();var n=+b.getAttribute("data-n");if(!pr&&SETORAN_GRATIS.indexOf(n)<0){intensifScr("15");return}bukaSetoran(n)}});
 };
 butuhTeks([L],tampil);
}
var SS=null;
function bukaSetoran(n,tes){
 SS={n:n,s:SM[n],buka:0,semua:false,ok:{},kor:{},ws:{},salahN:0,tes:!!tes};
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke daftar setoran">'+IC.x+'</button><span class="thf-chip">'+(SS.tes?'Tes ':'')+esc(SS.s.id)+'</span><span class="thf-sp"></span><button class="thf-ib" id="thf-rec" aria-label="Rekam bacaan">'+IC.rec+'</button>'+sndBtn()+'</div>'+
  '<div class="thf-main" id="thf-smain"><div class="thf-ar thf-bas" lang="ar">\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0627\u0644\u0631\u0651\u064e\u062d\u0652\u0645\u064e\u0670\u0646\u0650 \u0627\u0644\u0631\u0651\u064e\u062d\u0650\u064a\u0645\u0650</div><div id="thf-alist"></div></div>'+
  '<p class="thf-msg thf-smsgf" id="thf-smsg" aria-live="polite"></p><div class="thf-sfoot" id="thf-sfoot"></div>');
 bindHud(SS.tes?function(){taman();petaSheet(juzDari(n),n)}:daftarSetoran);
 q1("#thf-rec").onclick=rekam;
 if(SS.tes)q1("#thf-smsg").textContent=srBisa()?"Tes murojaah: ketuk Setor suara, lalu baca dari hafalan.":"Tes murojaah: simak bacaan anak, lalu pilih hasilnya di akhir.";
 renderSetoran();
}
function daunSetor(i){return SS.ok[i]?(SS.ws[i]?2:1):(SS.kor[i]?3:0)}
function warnai(i){var k=SS.kor[i],j=0;return SS.s.a[i].split(" ").map(function(x){if(MARK.test(x))return x;var h=k[j++]?'<span class="thf-okw">'+x+'</span>':'<span class="thf-badw">'+x+'</span>';return h}).join(" ")}
function renderSetoran(){
 var s=SS.s,h="";
 s.a.forEach(function(t,i){
  var hide=!SS.semua&&i>=SS.buka&&!SS.kor[i],isi=hide?kata(t).map(function(){return "\u25ac\u25ac"}).join(" "):(SS.kor[i]&&!SS.ok[i]?warnai(i):t);
  h+='<div class="thf-ay'+(hide?' thf-hide':'')+(i===SS.buka&&!SS.semua?' thf-now':'')+(SS.ok[i]?' thf-ayok':SS.kor[i]?' thf-aybad':'')+'" data-i="'+i+'"><span class="thf-anum">'+(i+1)+'</span><span class="thf-ar" lang="ar">'+isi+'</span>'+(MURATTAL?'<button class="thf-ib thf-plb" data-p="'+i+'" aria-label="Dengar ayat '+(i+1)+'">'+IC.play+'</button>':'<span class="thf-aleaf" role="img" aria-label="'+["Belum disetor","Langsung benar","Benar setelah diulang","Masih keliru"][daunSetor(i)]+'">'+leafSvg(daunSetor(i))+'</span>')+'</div>';
 });
 q1("#thf-alist").innerHTML=h;
 qa(".thf-ay").forEach(function(d){d.onclick=function(e){if(e.target.closest&&e.target.closest("[data-p]"))return;if(+d.getAttribute("data-i")===SS.buka&&!DG){snd.daun();bukaAyat()}}});
 qa("[data-p]").forEach(function(b){b.onclick=function(){siapAudio();if(DG)hentiDengar();putar(SS.n,+b.getAttribute("data-p"))}});
 var f;
 if(SS.buka<s.a.length&&!SS.semua)f='<button class="thf-go'+(DG?' thf-stop':' thf-prem')+'" id="thf-mic">'+(DG?IC.stop+' Berhenti':IC.mic+' Setor suara')+'</button><button class="thf-go2" id="thf-buka">Buka ayat</button>'+(SS.tes?'':'<button class="thf-go2" id="thf-semua">Baca semua</button>');
 else if(SS.tes)f=tesFoot();
 else f='<button class="thf-go" id="thf-lancar">Lancar</button><button class="thf-go2" id="thf-ulang">Ulang lagi</button>';
 q1("#thf-sfoot").innerHTML=f;
 bindTes();
 if(q1("#thf-buka")){q1("#thf-buka").onclick=function(){snd.daun();bukaAyat()};if(q1("#thf-semua"))q1("#thf-semua").onclick=function(){snd.daun();hentiDengar();SS.semua=true;renderSetoran()};q1("#thf-mic").onclick=function(){siapAudio();DG?hentiDengar():mulaiDengar()}}
 if(q1("#thf-lancar")){
  q1("#thf-lancar").onclick=function(){var k=kid();var baru=!k.siap[SS.n];k.siap[SS.n]=true;tandai(SS.n,"hafal");k.day.setoran=hariIni();if(baru){k.fl.setoran=(k.fl.setoran||0)+1;k.play.setoran=(k.play.setoran||0)+1}save();snd.selesai();petals(12);toast(baru?"Masya Allah, "+SS.s.id+" lancar! Satu tulip tumbuh di taman":"Masya Allah, "+SS.s.id+" tetap lancar!",3000);setTimeout(daftarSetoran,1500)};
  q1("#thf-ulang").onclick=function(){snd.daun();SS.buka=0;SS.semua=false;SS.ok={};SS.kor={};SS.ws={};SS.salahN=0;q1("#thf-smsg").textContent="";renderSetoran();q1("#thf-smain").scrollTop=0};
 }
 var now=q1(".thf-now");if(now)try{now.scrollIntoView({block:"nearest"})}catch(e){}
}
function daunKanan(y0,n,sebar){
 if(reduce)return;var z=fxSize(),xmax=z.w-14,xmin=z.w-66;
 for(var k=0;k<n;k++)addP({x:xmin+Math.random()*(xmax-xmin),y:y0-Math.random()*(sebar||24),vx:(Math.random()-0.5)*0.35,vy:0.55+Math.random()*0.5,g:0.004,max:1.25,c:COLS[k%COLS.length],s:7+Math.random()*5,xmin:xmin,xmax:xmax});
}
function daunJatuh(i){
 var row=R.querySelector('.thf-ay[data-i="'+i+'"]');if(!row)return;
 var a=row.getBoundingClientRect(),b=R.getBoundingClientRect();daunKanan(a.top-b.top+6,8,30);
 snd.daun();if(DG)SS.anginTunda=true;
}
function bukaAyat(){SS.buka++;snd.angin();renderSetoran();if(SS.buka>=SS.s.a.length)selesaiSetoran()}
function selesaiSetoran(){if(SS)SS.anginTunda=false;hentiDengar();setTimeout(function(){desis(1.9,"bandpass",380,1150,0.3);daunKanan(0,14,fxSize().h*0.5)},300);kid().day.setoran=hariIni();save();if(SS.tes){var th=tesHasil();if(th.suara){simpanTes(th.p===100?"mumtaz":"kurang","suara",th.p);renderSetoran()}}var n=Object.keys(SS.ok).length;
 q1("#thf-smsg").textContent=SS.tes?(tesHasil().suara?"Tes selesai.":"Tes selesai. Pilih hasilnya di bawah."):n?(SS.salahN?"Benar lewat suara: "+n+" ayat. Perlu diperbaiki: "+SS.salahN+" kali.":"Masya Allah, semua ayat terdengar benar!"):"Selesai. Kalau sudah lancar, ketuk Lancar.";}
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
var CD=null;
function hitungMundur(selesai,own){
 batalMundur();
 var el=document.createElement("div");el.className="thf-cdpop";el.setAttribute("role","alert");
 var c={el:el,n:3,t:null,own:own};CD=c;
 function tampil(){el.innerHTML='<div class="thf-cdbox"><b>'+c.n+'</b><small>Bersiap membaca</small></div>';snd.daun()}
 tampil();R.appendChild(el);
 c.t=setInterval(function(){if(CD!==c){clearInterval(c.t);return}c.n--;if(c.n>0){tampil();return}clearInterval(c.t);CD=null;if(el.parentNode)el.parentNode.removeChild(el);selesai()},900);
}
function batalMundur(own){if(!CD||(own&&CD.own!==own))return;clearInterval(CD.t);if(CD.el.parentNode)CD.el.parentNode.removeChild(CD.el);CD=null}
function infoSheet(judul,isi){sheet('<h2>'+judul+'</h2><p class="thf-left">'+isi+'</p><button class="thf-go2" id="thf-pl">Mengerti</button>');q1("#thf-pl").onclick=tutupSheet}
function mulaiDengar(){
 if(PERLU_CHROME&&!IOS){chromeSheet(true);return}
 if(!SR){infoSheet("Belum bisa mendengar bacaan","Fitur setor suara bekerja di Chrome pada HP Android. Di HP ini, pakai tombol Buka ayat atau rekam bacaan lalu kirim ke pengajar.");return}
 if(!window.isSecureContext||(window.top!==window.self&&/claude/.test(location.hostname+document.referrer))){infoSheet("Mikrofon belum bisa dipakai di sini","Buka game dari alamat https, misalnya postingan di hurufa.com. Pratinjau di Claude dan file yang dibuka dari folder HP tidak diizinkan memakai mikrofon.");return}
 stopAud();
 var r=new SR();r.lang="ar-SA";r.continuous=true;r.interimResults=true;r.maxAlternatives=1;
 DG={r:r,acc:"",sesi:"",skip:0,aktif:true,tm:null,cd:true,ign:0};
 r.onresult=function(e){if(!DG)return;if(DG.cd){DG.ign=e.results.length;return}var t="";for(var i=DG.ign||0;i<e.results.length;i++)t+=" "+e.results[i][0].transcript;DG.sesi=t;periksa(false);if(!DG)return;clearTimeout(DG.tm);DG.tm=setTimeout(function(){if(DG)periksa(true)},2600)};
 r.onerror=function(e){if(!DG)return;if(e.error==="not-allowed"||e.error==="service-not-allowed"){DG.aktif=false;infoSheet("Izinkan mikrofon","1. Ketuk ikon di kiri alamat web.<br>2. Pilih Izin, lalu Mikrofon, lalu Izinkan.<br>3. Muat ulang halaman, lalu tekan Setor suara lagi.")}else if(e.error==="network"){DG.aktif=false;toast("Fitur dengar butuh internet",3000)}};
 r.onend=function(){if(DG&&DG.r===r){if(!DG.cd)DG.acc+=" "+DG.sesi;DG.sesi="";DG.ign=0}if(DG&&DG.r===r&&DG.aktif){try{r.start()}catch(x){}}else if(DG&&DG.r===r){DG=null;if(SS&&q1("#thf-alist"))renderSetoran()}};
 try{r.start()}catch(x){toast("Mikrofon tidak bisa dibuka");DG=null;return}
 renderSetoran();var dg=DG;
 hitungMundur(function(){if(DG!==dg)return;DG.cd=false;DG.acc="";DG.sesi="";var m=q1("#thf-smsg");if(m)m.textContent="Silakan mulai membaca ayat "+(SS.buka+1)+"..."},"dg");
}
function hentiDengar(){if(!DG)return;batalMundur("dg");var r=DG.r;clearTimeout(DG.tm);DG.aktif=false;DG=null;if(SS&&SS.anginTunda){SS.anginTunda=false;setTimeout(function(){snd.angin()},350)}try{r.stop()}catch(e){}if(SS&&q1("#thf-alist"))renderSetoran()}
function periksa(diam){
 if(!DG||!SS||SS.buka>=SS.s.a.length)return;
 var semua=normAr(DG.acc+" "+DG.sesi).split(" ").filter(Boolean),got=semua.slice(DG.skip),i=SS.buka,exp=normAr(SS.s.a[i]).split(" ").filter(Boolean),hasil=jajar(exp,got),rasio=hasil.n/exp.length;
 q1("#thf-smsg").textContent=got.length?"Terdengar: "+got.slice(-8).join(" "):"Mendengarkan ayat "+(i+1)+"...";
 if(rasio>=0.85&&(diam||hasil.hit[exp.length-1]||rasio===1)){
  SS.ok[i]=true;catatHaf(SS.n,true);SS.kor[i]=hasil.hit;DG.skip+=hasil.last+1;SS.buka++;snd.angin();
  q1("#thf-smsg").textContent="Ayat "+(i+1)+" benar"+(SS.buka<SS.s.a.length?", lanjut ayat "+(SS.buka+1):"");
  renderSetoran();daunJatuh(i);if(SS.buka>=SS.s.a.length)selesaiSetoran();else if(DG)periksa(false);
 }else if(got.length&&(diam||got.length>=exp.length*1.6+4)){
  SS.kor[i]=hasil.hit;SS.ok[i]=false;catatHaf(SS.n,false);SS.ws[i]=true;SS.salahN++;DG.skip=semua.length;snd.coba();incErr("i:"+SS.n+":"+(i+1));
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
 t+=petaRaporText()+"\n";
 MODE_KEYS.forEach(function(m){if(m==="setoran"||m==="tjMateri"||m==="hafal")return;var r=k.right[m]||0,w=k.miss[m]||0;t+=MODES[m].name+": latihan "+(k.play[m]||0)+"x, benar langsung "+r+"/"+(r+w)+(r+w?" ("+Math.round(r/(r+w)*100)+"%)":"")+"\n"});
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
  var imgs=res.slice(1),W=1080,PH=petaKanvas(null,0),tY=830,eY=tY+66+rows.length*RH+80,tr=tesRapor(3),TH=tr.length?(80+tr.length*44):0,H=eY+330+PH+TH,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
  var FD='"Baloo 2", Nunito, sans-serif',FB='Nunito, sans-serif';
  var bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#d9effa");bg.addColorStop(0.7,"#f2faf4");g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle="#d3eecd";g.beginPath();g.moveTo(0,H-120);g.quadraticCurveTo(260,H-210,540,H-140);g.quadraticCurveTo(800,H-80,1080,H-160);g.lineTo(1080,H);g.lineTo(0,H);g.fill();
  g.fillStyle="#d5e8dc";rr(g,60,72,960,H-160,48);g.fill();g.fillStyle="#ffffff";rr(g,60,60,960,H-160,48);g.fill();
  g.fillStyle="#2f8f5b";rr(g,60,60,960,150,48);g.fill();g.fillRect(60,160,960,50);
  g.textAlign="center";g.fillStyle="#ffffff";g.font="800 64px "+FD;g.fillText("RAPOR MUROJAAH",W/2,150);
  g.fillStyle="#5b7466";g.font="700 30px "+FB;g.fillText("Taman Murojaah  \u00b7  by Hurufa",W/2,262);
  var nm=D.cur;g.fillStyle="#1f3a2c";var fs=84;g.font="800 "+fs+"px "+FD;while(g.measureText(nm).width>860&&fs>40){fs-=4;g.font="800 "+fs+"px "+FD}g.fillText(nm,W/2,360);
  g.fillStyle="#5b7466";g.font="700 30px "+FB;g.fillText(tglPanjang(),W/2,408);
  petaKanvas(g,440);g.textAlign="center";g.save();g.translate(0,PH);
  g.fillStyle="#fdeef4";rr(g,110,440,860,320,32);g.fill();
  g.fillStyle="#b84677";g.font="800 40px "+FD;g.fillText(TAMAN[lvl(tot)].name+"  \u00b7  "+tot+" bunga",W/2,500);
  FL_TYPES.forEach(function(t,i){var cx=172+i*184;if(imgs[i])g.drawImage(imgs[i],cx-45,525,90,126);g.fillStyle="#1f3a2c";g.font="800 40px "+FD;g.fillText(String(flCount(k,t)),cx,705);g.fillStyle="#5b7466";g.font="700 24px "+FB;g.fillText(t==="matahari"?"Matahari":FLNAME[t],cx,740)});
  var y=tY;g.textAlign="left";g.fillStyle="#5b7466";g.font="800 26px "+FB;g.fillText("Murojaah",110,y);g.textAlign="right";g.fillText("Latihan",640,y);g.fillText("Benar langsung",870,y);g.fillText("%",970,y);
  g.strokeStyle="#d5e8dc";g.lineWidth=3;g.beginPath();g.moveTo(110,y+18);g.lineTo(970,y+18);g.stroke();
  rows.forEach(function(m,i){var yy=y+62+i*RH,r=k.right[m]||0,w=k.miss[m]||0;g.textAlign="left";g.fillStyle="#1f3a2c";g.font="800 30px "+FB;g.fillText(MODES[m].name,110,yy);g.textAlign="right";g.font="700 30px "+FB;g.fillText((k.play[m]||0)+"x",640,yy);g.fillText(r+"/"+(r+w),870,yy);g.fillText(r+w?Math.round(r/(r+w)*100)+"%":"-",970,yy)});
  y=eY;g.strokeStyle="#d5e8dc";g.beginPath();g.moveTo(110,y-50);g.lineTo(970,y-50);g.stroke();
  var siap=Object.keys(k.siap||{}).length;g.textAlign="left";g.fillStyle="#1f6e43";g.font="800 34px "+FD;g.fillText("Setoran lancar: "+siap+" surat",110,y);
  y+=56;g.fillText("Perlu diulang",110,y);
  var e=errList(4);g.fillStyle="#1f3a2c";g.font="700 28px "+FB;if(!e.length)g.fillText("Belum ada. Terus murojaah, ya!",110,y+48);
  e.forEach(function(x,i){var t=x.ref;if(t.length>26)t=t.slice(0,25)+"\u2026";g.fillText("\u2022 "+t+" ("+x.c+"x)",110+(i%2)*440,y+48+Math.floor(i/2)*42)});
  if(tr.length){var y3=y+48+2*42+34;g.textAlign="left";g.fillStyle="#1f6e43";g.font="800 34px "+FD;g.fillText("Tes Hafalan",110,y3);g.fillStyle="#1f3a2c";g.font="700 27px "+FB;tr.forEach(function(x,i){g.fillText(x.s+": nilai "+x.p+"/100"+(x.w?", waktu "+fmtJam(x.w):"")+" ("+x.tg+")",110,y3+46+i*44)})}
  g.restore();g.textAlign="center";g.fillStyle="#2f8f5b";g.font="800 32px "+FB;g.fillText("hurufa.com  \u00b7  t.me/hurufacom",W/2,H-130);
  rapUrl=c.toDataURL("image/png");
  return new Promise(function(r){try{c.toBlob(function(b){rapBlob=b;r()},"image/png")}catch(err){r()}});
 });
}
function rapor(){
 var e=errList(6),txt=raporText(),fname="rapor-taman-murojaah-"+D.cur.replace(/[^a-z0-9]+/gi,"-").toLowerCase()+".png";
 rapBlob=null;rapUrl="";
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">Rapor</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main">'+petaRaporHtml()+tesRaporHtml()+'<img class="thf-rimg" id="thf-rimg" alt="Rapor murojaah '+esc(D.cur)+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">'+
  '<div class="thf-btns"><button class="thf-go" id="thf-share">Unduh gambar rapor</button><button class="thf-go thf-ortu" id="thf-ortu">Bagikan aplikasi ke orang tua lain</button>'+
  '<a class="thf-go2" href="https://wa.me/?text='+encodeURIComponent(txt)+'" target="_blank" rel="noopener">Kirim teks lewat WhatsApp</a>'+
  '<button class="thf-go2" id="thf-copy">Salin teks rapor</button></div>'+
  '<p class="thf-small">Kalau unduhan tidak berhasil, tekan lama gambar rapor lalu simpan.</p>'+
  '<div class="thf-card"><h3>Ayat yang perlu diulang</h3>'+(e.length?'<ul class="thf-sib">'+e.map(function(x){return x.ar?'<li class="thf-ar" lang="ar">'+x.ar+'<span class="thf-ref">'+esc(x.ref)+' &middot; keliru '+x.c+'x</span></li>':'<li><b>'+esc(x.ref)+'</b><span class="thf-ref">keliru '+x.c+'x</span></li>'}).join("")+'</ul>':'<p class="thf-small">Belum ada. Ayat yang keliru akan muncul di sini, dan hilang lagi setelah dijawab benar.</p>')+'</div>'+
  '<p class="thf-brand">Taman Murojaah by Hurufa &middot; hurufa.com &middot; t.me/hurufacom</p></div>');
 bindHud(taman);
 drawRapor().then(function(){var im=q1("#thf-rimg");if(im&&rapUrl)im.src=rapUrl}).catch(function(){});
 q1("#thf-share").onclick=function(){
  snd.daun();if(!rapBlob||!rapUrl){toast("Gambar rapor sedang disiapkan, coba lagi");return}
  unduh();
 };

 q1("#thf-ortu").onclick=function(){snd.daun();bagikanOrtu()};
 function unduh(){try{var a=document.createElement("a");a.href=rapUrl;a.download=fname;a.style.display="none";R.appendChild(a);a.click();R.removeChild(a);toast("Kalau gambar tidak tersimpan, tekan lama gambarnya")}catch(err){toast("Tekan lama gambar rapor untuk menyimpan")}}
 q1("#thf-copy").onclick=function(){
  snd.daun();
  function cadangan(){try{var ta=document.createElement("textarea");ta.value=txt;ta.style.position="absolute";ta.style.left="-9999px";R.appendChild(ta);ta.select();document.execCommand("copy");R.removeChild(ta);toast("Teks rapor tersalin")}catch(err){toast("Maaf, teks belum bisa disalin")}}
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast("Teks rapor tersalin")},cadangan);else cadangan()}catch(err){cadangan()}
 };
}

/* =============== v11: MUROJAAH HARIAN, PETA HAFALAN, PEMULA, SURAT INTENSIF, BEDAH AYAT, USTADZAH =============== */
var LAMA_HARI=7; /* lebih dari 7 hari tidak diulang = perlu murojaah */
var HST=["belum","sedang","perlu","kuat"],HSL={belum:"Belum hafal",sedang:"Sedang menghafal",perlu:"Perlu murojaah",kuat:"Hafalan kuat"},HSC={belum:"#d9e1dc",sedang:"#f0d277",perlu:"#f2a36b",kuat:"#43a868"};
var HARI7=["Ahad","Sen","Sel","Rab","Kam","Jum","Sab"];
var ROT_HARIAN=["sambung","kenal","surat","lAyat","mirip","lSurat"];
var URL_WBW="https://api.quran.com/api/v4/verses/by_key/";
var CEK_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#ffffff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function tglOff(o){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+o);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function tglDari(no){var d=new Date(no*864e5);return d.getUTCFullYear()+"-"+(d.getUTCMonth()+1)+"-"+d.getUTCDate()}
function tglIndo(t){var a=String(t).split("-");try{return new Date(+a[0],+a[1]-1,+a[2],12).toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"})}catch(e){return String(t)}}
function hk(){var k=kid();if(!k.tes)k.tes={};if(!k.hl)k.hl={};if(!k.hm)k.hm={};if(!k.hr)k.hr={};if(!k.hp)k.hp={};return k}
function sDariKey(key){var p=String(key||"").split(":");if(p[0]==="i"||p[0]==="k"||p[0]==="t"){var s=+p[1];return s>=58&&s<=114?s:0}return 0}
function catatHaf(s,ok){
 if(!s)return;var k=hk(),t=hariIni(),o=k.hl[s]||(k.hl[s]={}),a=o[t]||[0,0];a[1]++;if(ok)a[0]++;o[t]=a;
 var ks=Object.keys(o);if(ks.length>30){ks.sort(function(x,y){return tglNo(x)-tglNo(y)});ks.slice(0,ks.length-30).forEach(function(x){delete o[x]})}
}
function hafRef(s){var k=hk(),o=k.hl[s]||{},r=-1;Object.keys(o).forEach(function(d){r=Math.max(r,tglNo(d))});var m=k.hm[s];if(m&&m.m==="hafal"&&m.d)r=Math.max(r,tglNo(m.d));var t=k.tes[s];if(t&&t.d)r=Math.max(r,tglNo(t.d));return r}
function hafSt(s){
 var k=hk(),o=k.hl[s]||{},m=k.hm[s]||{},now=tglNo(hariIni()),ref=hafRef(s);
 if(ref<0)return m.m==="sedang"?"sedang":"belum";
 var ts=k.tes[s];if(ts&&ts.d&&tglNo(ts.d)>=ref)return(now-ref>LAMA_HARI||ts.h!=="mumtaz")?"perlu":"kuat";
 var ds=Object.keys(o).sort(function(a,b){return tglNo(a)-tglNo(b)});
 var good=ds.filter(function(d){var a=o[d];return a[1]&&a[0]/a[1]>=0.9&&now-tglNo(d)<=30}).length;
 var last=ds.length?o[ds[ds.length-1]]:null,acc=last&&last[1]>=3?last[0]/last[1]:1;
 if(m.m==="hafal"||good>=2)return(now-ref>LAMA_HARI||acc<0.7)?"perlu":"kuat";
 return m.m==="sedang"?"sedang":"belum";
}
function hafHitung(nums){var c={belum:0,sedang:0,perlu:0,kuat:0,tot:0};(nums||numsIn(openLs())).forEach(function(s){c[hafSt(s)]++;c.tot++});return c}
function legendHtml(){return '<div class="thf-legend">'+HST.map(function(s){return '<span class="thf-st-'+s+'">'+HSL[s]+'</span>'}).join("")+'</div>'}
function barHtml(c){var b="";["kuat","perlu","sedang","belum"].forEach(function(s){if(c[s])b+='<i style="width:'+(c[s]/c.tot*100)+'%;background:'+HSC[s]+'"></i>'});return '<div class="thf-pbar">'+b+'</div>'}
function pmHtml(c){return '<div class="thf-pmini">'+[["kuat","kuat"],["perlu","perlu murojaah"],["sedang","sedang"],["belum","belum"]].map(function(x){return '<div class="thf-pm thf-st-'+x[0]+'"><b>'+c[x[0]]+'</b>'+x[1]+'</div>'}).join("")+'</div>'}

/* ---------- materi pilihan (pemula) ---------- */
function lvPilih(){
 var k=kid(),p=k.pilih||{},set={},n=0;
 Object.keys(p).forEach(function(s){if(p[s]>0&&(+s>=78||isPrem())){set[s]=p[s];n++}});
 return n?{id:"pilih",name:"Pilihan saya",range:n+" surat",min:58,max:114,free:true,set:set}:null;
}
function batasAyat(s,Ls){for(var i=0;i<Ls.length;i++)if(Ls[i].set&&Ls[i].set[s])return Ls[i].set[s];return 999}

/* ---------- tugas harian ---------- */
function targetAktif(){var T=kid().target;return T&&T.e&&tglNo(hariIni())<=tglNo(T.e)?T:null}
function fokusSurat(){
 var urut=function(a,b){return hafRef(a)-hafRef(b)},T=targetAktif(),L=curLv();
 if(T){var t=T.s.filter(function(s){return inLs(s,openLs())&&adaTeks(s)});if(t.length)return t}
 var P=numsIn([L]).filter(adaTeks);
 return P.filter(function(s){return hafSt(s)==="perlu"}).sort(urut).concat(P.filter(function(s){return hafSt(s)==="sedang"}).sort(urut));
}
function fokusLs(){
 var L=curLv(),f=fokusSurat().slice(0,6);if(!f.length)return[L];
 if(f.length<3)numsIn([L]).filter(adaTeks).sort(function(a,b){return hafRef(a)-hafRef(b)}).forEach(function(s){if(f.length<3&&f.indexOf(s)<0)f.push(s)});
 if(f.length<3)return[L];
 var set={};f.forEach(function(s){set[s]=L.set&&L.set[s]?L.set[s]:999});
 return[{id:"fokus",name:"Fokus hari ini",min:58,max:114,free:true,set:set,urut:f}];
}
function fokusTeks(){var L=fokusLs()[0];if(!L.set)return L.name;var ks=L.urut||Object.keys(L.set);return ks.slice(0,3).map(function(s){return NAMA(+s)}).join(", ")+(ks.length>3?", …":"")}
function latHarian(){var ok=ROT_HARIAN.filter(function(m){return !kunci(m)});if(!ok.length)ok=["sambung"];return ok[tglNo(hariIni())%ok.length]}
function tugasHari(){
 var m=latHarian(),k=hk();
 return[
  {id:"lat",done:sudahHariIni(m),t:"Latihan hari ini: "+MODES[m].name,d:nLatihan()+" soal",fok:1,ic:flower(MODES[m].fl)},
  {id:"kuis",done:sudahHariIni("harian"),t:"Tes Hafalan",d:"20 soal dari satu surat",ic:modeIcon("harian")},
  {id:"setor",done:k.day.setoran===hariIni(),t:"Setoran 1 surat",d:"Setor suara atau Menghafal Surat",ic:IC.micbig}
 ];
}
function streakHari(){var k=hk(),n=tglNo(hariIni()),c=0,i=k.hr[hariIni()]?0:1;while(k.hr[tglDari(n-i)]){c++;i++}return c}
function ringHtml(n){var r=23,c=2*Math.PI*r,p=n/3;return '<svg viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="'+r+'" stroke="#e3efe7" stroke-width="7" fill="none"/><circle cx="29" cy="29" r="'+r+'" stroke="'+(p>=1?"#f6c445":"#2f8f5b")+'" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="'+(c*p).toFixed(1)+" "+c.toFixed(1)+'"/></svg>'}
function daunHari(st){var c={done:"#43a868",miss:"#c9d3cc",today:"#ffffff",future:"#eef3ef"}[st],x=st==="today"?' stroke="#2f8f5b" stroke-width="2" stroke-dasharray="3 2"':st==="future"?' stroke="#d5e8dc" stroke-width="2"':"";
 return '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23Q4 8 23 5Q22 22 5 23Z" fill="'+c+'"'+x+'/>'+(st==="done"?'<path d="M7 21Q13 14 19 9" stroke="#2a7a4a" stroke-width="1.6" fill="none"/>':'')+'</svg>'}
function mingguHtml(cek){var dow=new Date().getDay(),h='<div class="thf-week">';for(var w=0;w<7;w++){var o=w-dow,st=o>0?"future":cek(o)?"done":o===0?"today":"miss";h+='<div class="thf-wd'+(o===0?' thf-now':'')+'">'+daunHari(st)+HARI7[w]+'</div>'}return h+'</div>'}
var SIRAM=false;
function targetHtml(){var Tg=targetAktif();return Tg?'<div class="thf-target"><span aria-hidden="true">\ud83c\udfaf</span><span><b>Target dari '+esc(Tg.u)+'</b>: '+Tg.s.map(function(s){return esc(NAMA(s))}).join(", ")+' &middot; sampai '+esc(tglIndo(Tg.e))+(Tg.c?'<br><i>"'+esc(Tg.c)+'"</i>':'')+'</span></div>':''}
function sceneWeek(){var k=hk(),dow=new Date().getDay(),h='<div class="thf-sweek" aria-label="Absen pekan ini">';for(var w=0;w<7;w++){var o=w-dow,st=o>0?"future":k.hr[tglOff(o)]?"done":o===0?"today":"miss";h+='<span class="thf-swd'+(o===0?' thf-now':'')+'">'+daunHari(st)+HARI7[w]+'</span>'}return h+'</div>'}
function absenHtml(){
 var k=hk(),full=tugasHari().every(function(x){return x.done}),str=streakHari();
 return '<div class="thf-absen"><h3>Absen harian</h3><div class="thf-streak"><div class="thf-stnum">'+str+'</div><div class="thf-stlbl">'+(str?'hari berturut-turut':'Mulai rutin hari ini')+'<small>'+(str?(full?'Hebat! Jaga terus sampai besok.':'Selesaikan Murojaah Hari Ini supaya tidak terputus.'):'Sedikit tiap hari lebih kuat daripada banyak sekali-sekali.')+'</small></div></div>'+mingguHtml(function(o){return !!k.hr[tglOff(o)]})+'</div>';
}
function fabHarianHtml(){var n=tugasHari().filter(function(x){return x.done}).length;return '<button class="thf-fab2 thf-fabh'+(n<3?' thf-wig':' thf-full')+'" id="thf-fabh" aria-label="Murojaah Hari Ini, '+n+' dari 3 selesai"><b class="thf-fbadge">'+n+'/3</b><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3" fill="#ffffff"/><path d="M4 9h16" stroke="#2f8f5b" stroke-width="2"/><path d="M8 3v4M16 3v4" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><path d="M8.5 14l2.2 2.2 4.6-4.6" stroke="#2f8f5b" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Murojaah<br>Hari Ini</span></button>'}
function ujianSheet(){
 var el=lebar(sheet(flower("lavender").replace("<svg",'<svg class="thf-popic"')+'<h2>Ujian</h2>'+
  '<div class="thf-ujfokus"><b>'+KUIS_INTENSIF+'</b><span>soal yang paling sering keliru</span></div>'+
  '<p class="thf-ujkh">'+STAR_U+'Khusus Intensif</p>'+
  '<p>Soal diambil otomatis dari ayat dan pertanyaan yang paling sering salah di semua latihan anak. Makin rajin latihan, makin pas sasarannya.</p>'+
  '<button class="thf-go thf-prem" id="thf-lihat">Lihat akses intensif</button>'+
  '<div id="thf-akses2" hidden>'+tabelPaketHtml()+'<button class="thf-go thf-prem" data-intensif="6">Beli Paket Intensif</button></div>'+
  '<button class="thf-link" id="thf-hpl">Tutup</button>'));
 q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};
 q1("#thf-lihat").onclick=function(){snd.daun();var w=q1("#thf-akses2");w.hidden=false;this.style.display="none";try{w.scrollIntoView({block:"start",behavior:reduce?"auto":"smooth"})}catch(e){}};
 return el;
}
function harianSheet(){var el=lebar(sheet(harianHtml()+'<button class="thf-link" id="thf-hpl">Tutup</button>'));q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};bindTugas();return el}
function petaMiniSheet(){var el=lebar(sheet(petaMiniHtml()+'<button class="thf-link" id="thf-hpl">Tutup</button>'));q1("#thf-hpl").onclick=function(){snd.daun();tutupSheet()};bindTugas();return el}
function harianHtml(){
 var k=hk(),T=tugasHari(),n=T.filter(function(x){return x.done}).length,full=n===3,next=null;
 T.forEach(function(x){if(!x.done&&!next)next=x});
 var kemarin=k.hr[tglOff(-1)],haus=!full&&!kemarin&&Object.keys(k.hr).length>0;
 var baru=!totalFl(k)&&!kid().pilih&&!Object.keys(k.hm).length;
 var h='';
 h+='<div class="thf-hsheet'+(full?' thf-selesai':'')+'"><div class="thf-thead"><div class="thf-tt"><h2>Murojaah Hari Ini</h2><p class="thf-date">'+esc(tglIndo(hariIni()))+'</p></div><div class="thf-ring">'+ringHtml(n)+'<b>'+n+'/3</b></div></div>';
 if(baru)h+='<div class="thf-tip"><p>Baru mulai menghafal? Pilih surat yang sedang dihafal supaya latihannya pas, lalu hafalkan per ayat di Menghafal Surat.</p><div class="thf-grid2"><button class="thf-go2" id="thf-tpilih">Pilih surat</button><button class="thf-go2" id="thf-tsi">Menghafal Surat</button></div></div>';
 if(full)h+='<div class="thf-donemsg"><h3>Alhamdulillah, murojaah hari ini selesai!</h3><p class="thf-small">Tamanmu sudah disiram. Tugas baru dibuka dalam</p><div class="thf-cd" id="thf-cd">--:--:--</div></div>';
 else if(haus)h+='<p class="thf-haus-t">Tamanmu haus… Kemarin belum disiram. Selesaikan 3 tugas ini supaya segar lagi.</p>';
 h+='<div class="thf-tasks">'+T.map(function(x){return '<button class="thf-task'+(x.done?' thf-tdone':'')+(next===x?' thf-tnext':'')+'" data-tg="'+x.id+'"><span class="thf-tic">'+x.ic+'</span><span class="thf-ttx"><strong>'+esc(x.t)+'</strong><small>'+esc(x.d)+(x.fok?'<span class="thf-fok" style="display:block">Fokus: '+esc(fokusTeks())+'</span>':'')+'</small></span><span class="thf-tck">'+(x.done?CEK_SVG:'')+'</span></button>'}).join("")+'</div>';
 if(next)h+='<button class="thf-go" data-tg="'+next.id+'">'+(n?'Lanjut: ':'Mulai: ')+esc(next.id==="lat"?MODES[latHarian()].name:next.t)+'</button>';
 h+=absenHtml();
 h+='</div>';
 return h;
}
function petaMiniHtml(){
 var c=hafHitung();
 return '<div class="thf-hsheet"><div class="thf-row2"><h2>Peta Hafalan</h2><button class="thf-lnk" id="thf-peta">Lihat semua ›</button></div>'+barHtml(c)+pmHtml(c)+
  '<div class="thf-grid2"><button class="thf-go2" id="thf-peta2">Tandai hafalan</button><button class="thf-go2" id="thf-kirim">Kirim ke Pengajar</button></div></div>';
}
function cekHarian(){var k=hk(),t=hariIni();if(!k.hr[t]&&tugasHari().every(function(x){return x.done})){k.hr[t]=1;save();SIRAM=true}}
function bindTugas(){
 qa("[data-tg]").forEach(function(b){b.onclick=function(){snd.daun();tutupSheet();mulaiTugas(b.getAttribute("data-tg"))}});
 var p=q1("#thf-peta");if(p)p.onclick=function(){snd.daun();petaSheet(30)};
 p=q1("#thf-peta2");if(p)p.onclick=function(){snd.daun();petaSheet(30)};
 p=q1("#thf-kirim");if(p)p.onclick=function(){snd.daun();tutupSheet();kirimUstadzah()};
 p=q1("#thf-tpilih");if(p)p.onclick=function(){snd.daun();pilihSheet(30)};
 p=q1("#thf-tsi");if(p)p.onclick=function(){snd.daun();tutupSheet();hafalList()};
}
function bindHarian(){
 bindTugas();
 var k=hk(),full=!!k.hr[hariIni()],sc=q1(".thf-scene");
 if(sc&&!full&&!k.hr[tglOff(-1)]&&Object.keys(k.hr).length)sc.classList.add("thf-haus");
 if(sc&&SIRAM){SIRAM=false;try{sc.scrollIntoView({block:"center",behavior:reduce?"auto":"smooth"})}catch(e){}var r=document.createElement("div");r.className="thf-rain";var h='<div class="thf-rcl"><svg viewBox="0 0 64 40" aria-hidden="true">'+CLOUD.replace("#ffffff","#dfeef7")+'</svg></div>';for(var i=0;i<9;i++)h+='<i class="thf-drop" style="left:'+(38+i*2.8)+'%;animation-delay:'+(0.3+(i%4)*0.22)+'s"></i>';r.innerHTML=h;sc.appendChild(r);snd.angin();setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r);petals(10)},2800);toast("Alhamdulillah, tamanmu disiram!",2600)}
 if(D.pendingT)setTimeout(tawarTarget,400);
}
function mulaiTugas(id){
 if(id==="kuis"){tesMulaiHariIni();return}
 if(id==="setor"){setorPilih();return}
 var m=latHarian();
 if(terbatas(m)){batasPopup(false);return}
 startMode(m,fokusLs());
}
function setorPilih(){
 sheet(IC.micbig.replace("<svg",'<svg class="thf-popic"')+'<h2>Setoran 1 surat</h2><p>Pilih cara setor hari ini.</p>'+
  '<button class="thf-go" id="thf-sp1">Setoran (setor suara semua ayat)</button><button class="thf-go2" id="thf-sp2">Menghafal Surat (per ayat)</button><button class="thf-link" id="thf-pl">Nanti dulu</button>');
 q1("#thf-sp1").onclick=function(){snd.daun();tutupSheet();bukaMode("setoran")};
 q1("#thf-sp2").onclick=function(){snd.daun();tutupSheet();hafalList()};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}
setInterval(function(){var e=R.querySelector("#thf-cd");if(!e)return;var n=new Date(),m=new Date(n);m.setHours(24,0,0,0);var s=Math.max(0,Math.floor((m-n)/1000)),p=function(x){return(x<10?"0":"")+x};e.textContent=p(Math.floor(s/3600))+":"+p(Math.floor(s%3600/60))+":"+p(s%60)},1000);

/* ---------- peta hafalan (lembar) ---------- */
function lebar(el){var c=el.querySelector(".thf-popc");if(c)c.classList.add("thf-popl");return el}
function petaSheet(jz,sel){
 var L=lvById("j"+jz),open=terbuka(L),k=hk(),h='<h2>Peta Hafalan '+esc(D.cur)+'</h2>'+legendHtml();
 h+='<div class="thf-jtabs">'+LEVELS.map(function(x){var j=+x.id.slice(1);return '<button class="thf-jtab'+(j===jz?' thf-sel':'')+'" data-j="'+j+'">'+x.name+(terbuka(x)?'':STAR_U)+'</button>'}).join("")+'</div>';
 if(!open)h+='<p>'+L.name+' khusus Paket Intensif.</p><button class="thf-go thf-prem" data-intensif="16">Beli Paket Intensif</button>';
 else{
  var nums=numsIn([L]).slice().sort(function(a,b){return b-a}),c=hafHitung(nums);
  h+=barHtml(c)+pmHtml(c);
  if(sel){var st=hafSt(sel),ref=hafRef(sel),o=k.hl[sel]||{},ds=Object.keys(o).sort(function(a,b){return tglNo(a)-tglNo(b)}),la=ds.length?o[ds[ds.length-1]]:null,m=(k.hm[sel]||{}).m||"",lalu=ref<0?-1:tglNo(hariIni())-ref;
   h+='<div class="thf-hinfo"><b>'+esc(NAMA(sel))+' <span class="thf-stp thf-st-'+st+'">'+HSL[st]+'</span></b><span class="thf-small">'+(lalu<0?'Belum pernah diulang':'Terakhir diulang '+(lalu===0?'hari ini':lalu+' hari lalu'))+(la&&la[1]?' &middot; benar '+Math.round(la[0]/la[1]*100)+'% ('+la[1]+' soal)':'')+'</span>'+tesLabel(sel)+'<button class="thf-go thf-prem" id="thf-tes">'+IC.mic+' Tes murojaah surat ini</button><span class="thf-small">Tandai oleh orang tua:</span><div class="thf-marks">'+[["","Belum hafal"],["sedang","Sedang menghafal"],["hafal","Sudah hafal"]].map(function(x){return '<button class="'+(x[0]===m?'thf-sel':'')+'" data-mk="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div></div>';}
  else h+='<p class="thf-small">Ketuk surat untuk melihat detail atau menandai.</p>';
  h+='<div class="thf-hchips">'+nums.map(function(s){return '<button class="thf-hchip thf-st-'+hafSt(s)+(s===sel?' thf-sel':'')+'" data-s="'+s+'">'+tesDaun(s)+esc(NAMA(s))+'<small>'+s+'</small></button>'}).join("")+'</div>';
  h+='<div class="thf-grid2"><button class="thf-go2" id="thf-allh">Semua '+L.name+' sudah hafal</button><button class="thf-go2" id="thf-allk">Kosongkan tanda</button></div>';
 }
 h+='<p class="thf-small"><b>Hafalan kuat</b>: benar 90% atau lebih di 2 hari berbeda, atau ditandai sudah hafal, dan diulang dalam '+LAMA_HARI+' hari terakhir. Lebih dari '+LAMA_HARI+' hari tidak diulang atau banyak keliru: <b>perlu murojaah</b>. Status berubah sendiri dari latihan dan setoran.</p><button class="thf-go" id="thf-pl">Selesai</button>';
 var el=lebar(sheet(h));
 qa("[data-j]").forEach(function(b){b.onclick=function(){snd.daun();petaSheet(+b.getAttribute("data-j"))}});
 qa("[data-s]").forEach(function(b){b.onclick=function(){snd.daun();petaSheet(jz,+b.getAttribute("data-s"))}});
 qa("[data-mk]").forEach(function(b){b.onclick=function(){snd.daun();tandai(sel,b.getAttribute("data-mk"));save();petaSheet(jz,sel)}});
 var tb=q1("#thf-tes");if(tb)tb.onclick=function(){snd.daun();mulaiTes(sel)};
 var a=q1("#thf-allh");if(a)a.onclick=function(){snd.daun();numsIn([L]).forEach(function(s){tandai(s,"hafal")});save();petaSheet(jz)};
 a=q1("#thf-allk");if(a)a.onclick=function(){snd.daun();numsIn([L]).forEach(function(s){tandai(s,"")});save();petaSheet(jz)};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet();taman()};
 var s=q1(".thf-hinfo");if(s)try{s.scrollIntoView({block:"nearest"})}catch(e){}
 return el;
}
function tandai(s,m){var k=hk();if(m)k.hm[s]={m:m,d:hariIni()};else delete k.hm[s]}

/* ---------- pilih surat & ayat (pemula) ---------- */
function pilihSheet(jz,P){
 var k=kid();P=P||JSON.parse(JSON.stringify(k.pilih||{}));
 var L=lvById("j"+jz),open=terbuka(L);
 function step(s){return JML(s)>20?5:1}
 function lbl(s){var v=P[s]||0,j=JML(s);return v>=j?'semua '+j+' ayat':'ayat 1–'+v}
 function ringkas(){var n=0,a=0;Object.keys(P).forEach(function(s){if(P[s]>0){n++;a+=Math.min(P[s],JML(+s))}});return{n:n,a:a}}
 var h='<h2>Pilih surat & ayat</h2><p class="thf-small">Centang surat yang sedang dihafal. Atur sampai ayat berapa yang sudah dihafal. Latihan dan kuis hanya memakai ayat yang dipilih.</p>';
 h+='<div class="thf-jtabs">'+LEVELS.map(function(x){var j=+x.id.slice(1);return '<button class="thf-jtab'+(j===jz?' thf-sel':'')+'" data-j="'+j+'">'+x.name+(terbuka(x)?'':STAR_U)+'</button>'}).join("")+'</div>';
 if(!open)h+='<p>'+L.name+' khusus Paket Intensif.</p><button class="thf-go thf-prem" data-intensif="17">Beli Paket Intensif</button>';
 else{
  var nums=numsIn([L]).slice().sort(function(a,b){return b-a});
  h+='<div class="thf-quick"><button data-q="3">3 surat terakhir</button><button data-q="all">Centang semua</button><button data-q="none">Kosongkan</button></div>';
  h+='<div class="thf-prows">'+nums.map(function(s){var on=P[s]>0;return '<div class="thf-prow'+(on?' thf-on':'')+'" data-s="'+s+'"><button class="thf-pck" data-a="t" aria-label="Pilih '+esc(NAMA(s))+'">'+(on?CEK_SVG:'')+'</button><span class="thf-pnm"><b>'+esc(NAMA(s))+'</b><small>'+s+' &middot; '+JML(s)+' ayat</small></span><span class="thf-pst"><button data-a="m" aria-label="Kurangi ayat">−</button><em>'+(on?lbl(s):'')+'</em><button data-a="p" aria-label="Tambah ayat">+</button></span></div>'}).join("")+'</div>';
 }
 var r=ringkas();
 h+='<div class="thf-pfoot"><p class="thf-small thf-mid" id="thf-psum">'+r.n+' surat &middot; '+r.a+' ayat dipilih</p><button class="thf-go" id="thf-psave">Simpan & pakai</button><button class="thf-go2" id="thf-pj30">Pakai Juz 30 semua</button></div>';
 lebar(sheet(h));
 function upd(){var r=ringkas(),e=q1("#thf-psum");if(e)e.innerHTML=r.n+' surat &middot; '+r.a+' ayat dipilih'}
 function rowUpd(row){var s=+row.getAttribute("data-s"),on=P[s]>0;row.classList.toggle("thf-on",on);row.querySelector(".thf-pck").innerHTML=on?CEK_SVG:'';row.querySelector("em").textContent=on?lbl(s):'';upd()}
 qa(".thf-prow").forEach(function(row){var s=+row.getAttribute("data-s");Array.prototype.forEach.call(row.querySelectorAll("button"),function(b){b.onclick=function(){
  snd.daun();var a=b.getAttribute("data-a"),j=JML(s);
  if(a==="t")P[s]=P[s]>0?0:j;
  else if(a==="m")P[s]=Math.max(1,(P[s]>=j?j:P[s])-step(s));
  else if(a==="p")P[s]=Math.min(j,P[s]+step(s));
  if(!P[s])delete P[s];rowUpd(row);
 }})});
 qa("[data-q]").forEach(function(b){b.onclick=function(){snd.daun();var q=b.getAttribute("data-q");numsIn([L]).forEach(function(s){delete P[s]});if(q==="3")[114,113,112].forEach(function(s){if(inLs(s,[L]))P[s]=JML(s)});if(q==="all")numsIn([L]).forEach(function(s){P[s]=JML(s)});pilihSheet(jz,P)}});
 qa("[data-j]").forEach(function(b){b.onclick=function(){snd.daun();pilihSheet(+b.getAttribute("data-j"),P)}});
 q1("#thf-pj30").onclick=function(){snd.daun();D.level="j30";save();tutupSheet();toast("Materi: Juz 30 semua");taman()};
 q1("#thf-psave").onclick=function(){
  var r=ringkas();if(r.n<3||r.a<6){snd.coba();toast("Pilih minimal 3 surat (6 ayat) supaya soalnya bervariasi",3200);return}
  snd.daun();var kk=kid();kk.pilih=P;Object.keys(P).forEach(function(s){if(!(hk().hm[s]))tandai(+s,"sedang")});D.level="pilih";save();tutupSheet();
  var perlu=LEVELS.filter(function(x){return x.juz&&terbuka(x)&&Object.keys(P).some(function(s){return inLs(+s,[x])&&!adaTeks(+s)})});
  butuhTeks(perlu,function(){toast("Materi: pilihan "+D.cur+" ("+r.n+" surat)");taman()});
 };
}

/* ---------- Menghafal Surat: hafal per ayat ---------- */
function bolehSurat(n){return isPrem()||SETORAN_GRATIS.indexOf(n)>=0}
function daftarSurat(judul,ket,onPilih,back){
 var L=curLv(),pr=isPrem();
 var tampil=function(){
  var nums=numsIn([L]).filter(adaTeks).sort(function(a,b){return b-a});
  setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">'+judul+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
   '<div class="thf-main"><p class="thf-ask">'+ket+'</p><button class="thf-dbtn thf-d1 thf-smat" id="thf-smat">'+IC.book+'<span><small>Pilih materi:</small><strong>'+esc(L.name)+'</strong></span></button>'+
   '<div class="thf-slist">'+nums.map(function(n){var bisa=bolehSurat(n),st=hafSt(n),pr2=hk().hp[n];return '<button class="thf-srow'+(bisa?'':' thf-lock')+'" data-n="'+n+'"><span class="thf-snum">'+n+'</span><span class="thf-sname"><b>'+esc(NAMA(n))+'</b><small><span class="thf-dot" style="background:'+HSC[st]+'"></span> '+HSL[st]+' &middot; '+JML(n)+' ayat'+(pr2?' &middot; lanjut ayat '+(pr2+1):'')+'</small></span>'+(bisa?'':STAR_U)+'</button>'}).join("")+'</div>'+
   (pr?'':'<p class="thf-small thf-mid">Gratis: '+SETORAN_GRATIS.length+' surat pendek (An-Nas sampai Al-Fil). Surat lain dengan Paket Intensif.</p>')+'</div>');
  bindHud(back||taman);
  q1("#thf-smat").onclick=function(){snd.daun();materiSheet(function(){daftarSurat(judul,ket,onPilih,back)})};
  qa(".thf-srow").forEach(function(b){b.onclick=function(){snd.daun();var n=+b.getAttribute("data-n");if(!bolehSurat(n)){intensifScr(judul==="Bedah Ayat"?"19":"18");return}onPilih(n)}});
 };
 butuhTeks([L].filter(function(x){return x.juz}),tampil);
}
function hafalList(){daftarSurat("Menghafal Surat","Hafalkan satu surat per ayat: baca, ulangi 3 kali, tutup sedikit demi sedikit, lalu setor. Cocok untuk yang baru mulai.",function(n){
 var p=hk().hp[n];
 if(p&&p<JML(n)){sheet('<h2>'+esc(NAMA(n))+'</h2><p>Terakhir sampai ayat '+p+'.</p><button class="thf-go" id="thf-h1">Lanjut ayat '+(p+1)+'</button><button class="thf-go2" id="thf-h0">Mulai dari ayat 1</button>');q1("#thf-h1").onclick=function(){tutupSheet();hafalMulai(n,p)};q1("#thf-h0").onclick=function(){tutupSheet();hafalMulai(n,0)}}
 else hafalMulai(n,0);
})}
var SI=null,SIR=null,SIRK=null;
var SI_STEP=["Baca","Ulang 3×","Tutup","Setor","Sambung"];
function hafalMulai(n,i){
 var k=hk();if(!k.hm[n]||k.hm[n].m!=="hafal")tandai(n,"sedang");save();
 SI={n:n,s:SM[n],i:i||0,step:0,rep:0,hid:0,rec:{},ok:{},hit:null,intip:false};hafalScr();
}
function siKata(t){return kata(t)}
function siAyatHtml(i,mode){ /* mode: full | hide(level) | blank | hasil */
 var t=SI.s.a[i],W=siKata(t),N=W.length;
 if(mode==="full")return t;
 if(mode==="hasil"&&SI.hit)return W.map(function(w,j){return '<span class="'+(SI.hit[j]?'thf-okw':'thf-badw')+'">'+w+'</span>'}).join(" ");
 var tutup=mode==="blank"?N:Math.ceil(N*SI.hid/3);
 return W.map(function(w,j){return(j>=N-tutup&&!SI.intip)?'<span class="thf-hw"></span>':w}).join(" ");
}
function hafalScr(){
 var s=SI.s,i=SI.i,N=s.a.length,st=SI.step,boleh=bolehSurat(SI.n);
 var steps=SI_STEP.filter(function(_,j){return j<4||i>0});
 var top='<div class="thf-steps">'+steps.map(function(x,j){return '<span class="'+(j===st?'thf-on':j<st?'thf-ok':'')+'">'+x+'</span>'}).join("")+'</div>';
 var body='',ctl='';
 if(st===0){body='<div class="thf-ar thf-big-ar" lang="ar">'+siAyatHtml(i,"full")+'</div>';ctl='<p class="thf-sitip">Baca ayat ini pelan-pelan sambil melihat.</p><button class="thf-go" id="thf-s0">Sudah kubaca</button><button class="thf-go2" id="thf-bdh">Bedah ayat (tajwid & tata bahasa)</button>'}
 else if(st===1){body='<div class="thf-ar thf-big-ar" lang="ar">'+siAyatHtml(i,"full")+'</div>';ctl='<p class="thf-sitip">Baca dengan suara, lalu ketuk lingkaran. <b>'+SI.rep+'/3</b></p><button class="thf-ctr" id="thf-s1"><b>'+(SI.rep+1)+'</b>kali baca</button>'}
 else if(st===2){body='<div class="thf-ar thf-big-ar" lang="ar">'+siAyatHtml(i,"hide")+'</div>';ctl='<p class="thf-sitip">'+(SI.hid===0?'Sekarang sebagian kata ditutup. Baca tanpa melihat bagian yang tertutup.':SI.hid<3?'Bisa? Tutup lebih banyak.':'Semua tertutup. Baca dari hafalan.')+'</p><div class="thf-sib2"><button class="thf-go2" id="thf-intip">Intip</button><button class="thf-go" id="thf-s2">'+(SI.hid<3?'Bisa, tutup lagi':'Bisa!')+'</button></div>'}
 else if(st===3){var ada=SI.hit!=null;body='<div class="thf-ar thf-big-ar" lang="ar">'+siAyatHtml(i,ada?"hasil":"blank")+'</div><p class="thf-msg" id="thf-simsg" aria-live="polite"></p>'+(SI.rec[i]?'<audio controls src="'+SI.rec[i].u+'"></audio>':'');
  ctl='<p class="thf-sitip">Setor ayat '+(i+1)+' dari hafalan.</p><div class="thf-sib2"><button class="thf-go thf-prem" id="thf-smic">'+(SIR?IC.stop+' Berhenti':IC.mic+' Setor suara')+'</button><button class="thf-go2" id="thf-srec">'+(SIRK?IC.stop+' Selesai rekam':IC.rec+' Rekam ayat')+'</button></div><div class="thf-sib2"><button class="thf-go2" id="thf-sulang">Ulangi ayat</button><button class="thf-go" id="thf-s3">'+(SI.ok[i]?'Lanjut':'Sudah hafal')+'</button></div>'}
 else{body='<div class="thf-ayl">'+s.a.slice(0,i+1).map(function(t,j){return '<div class="thf-ar" lang="ar">'+(SI.intip?t:siKata(t).map(function(){return '<span class="thf-hw"></span>'}).join(" "))+' <span class="thf-no">('+(j+1)+')</span></div>'}).join("")+'</div>';ctl='<p class="thf-sitip">Sambung: baca ayat 1 sampai '+(i+1)+' tanpa melihat.</p><div class="thf-sib2"><button class="thf-go2" id="thf-intip">Intip</button><button class="thf-go" id="thf-s4">Lancar</button></div>'}
 SI_KEEP=true;setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke daftar surat">'+IC.x+'</button><span class="thf-chip">'+esc(NAMA(SI.n))+' &middot; ayat '+(i+1)+'/'+N+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main">'+top+'<div class="thf-card">'+body+'<span class="thf-ref">QS. '+esc(NAMA(SI.n))+': '+(i+1)+'</span></div>'+ctl+'</div>');SI_KEEP=false;
 bindHud(hafalList);
 var b;
 if(b=q1("#thf-s0"))b.onclick=function(){snd.daun();SI.step=1;SI.rep=0;hafalScr()};
 if(b=q1("#thf-bdh"))b.onclick=function(){snd.daun();if(!boleh){intensifScr("20");return}bedahScr(SI.n,i,hafalScr)};
 if(b=q1("#thf-s1"))b.onclick=function(){snd.daun();SI.rep++;if(SI.rep>=3){snd.angin();SI.step=2;SI.hid=1}hafalScr()};
 if(b=q1("#thf-intip")){b.onclick=function(){snd.daun();SI.intip=true;hafalScr();setTimeout(function(){if(SI&&SI.intip){SI.intip=false;if(q1("#thf-intip"))hafalScr()}},1800)}}
 if(b=q1("#thf-s2"))b.onclick=function(){snd.angin();if(SI.hid<3){SI.hid++;hafalScr()}else{SI.step=3;SI.hit=null;hafalScr()}};
 if(b=q1("#thf-smic"))b.onclick=function(){siapAudio();if(SIR){siStop();hafalScr();return}var ok=siDengar(s.a[i],function(hit,rasio){SI.hit=hit;var lulus=rasio>=0.85;SI.ok[i]=SI.ok[i]||lulus;catatHaf(SI.n,lulus);if(lulus){snd.selesai();petals(6)}else{snd.coba();incErr("i:"+SI.n+":"+(i+1))}hafalScr();var m=q1("#thf-simsg");if(m)m.textContent=lulus?"Masya Allah, ayat "+(i+1)+" benar!":"Kata yang merah belum terdengar benar. Ulangi ya.";});if(ok)hafalScr()};
 if(b=q1("#thf-srec"))b.onclick=function(){siRekam(i)};
 if(b=q1("#thf-sulang"))b.onclick=function(){snd.daun();siStop();SI.step=1;SI.rep=0;SI.hid=0;SI.hit=null;hafalScr()};
 if(b=q1("#thf-s3"))b.onclick=function(){snd.daun();siStop();siHentiRekam();if(!SI.ok[i]){SI.ok[i]=true;catatHaf(SI.n,true)}if(i>0){SI.step=4;SI.intip=false;hafalScr()}else hafalLanjut()};
 if(b=q1("#thf-s4"))b.onclick=function(){snd.daun();hafalLanjut()};
}
function hafalLanjut(){
 var k=hk();SI.i++;k.hp[SI.n]=SI.i;save();
 if(SI.i>=SI.s.a.length){hafalSelesai();return}
 SI.step=0;SI.rep=0;SI.hid=0;SI.hit=null;SI.intip=false;snd.angin();hafalScr();
}
function hafalSelesai(){
 var k=hk(),n=SI.n,N=SI.s.a.length,rec=Object.keys(SI.rec);
 delete k.hp[n];tandai(n,"hafal");k.day.setoran=hariIni();k.fl.hafal=(k.fl.hafal||0)+1;k.play.hafal=(k.play.hafal||0)+1;k.day.hafal=hariIni();save();
 snd.selesai();petals(14);
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali ke taman">'+IC.x+'</button><span class="thf-chip">'+esc(NAMA(n))+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main"><div class="thf-card thf-mid"><div class="thf-newfl">'+flower("melati")+'</div><h2>Masya Allah, '+esc(NAMA(n))+' selesai!</h2><p>'+N+' ayat sudah dihafal per ayat. Satu melati tumbuh di taman '+esc(D.cur)+'.</p><p class="thf-small">Ulangi besok supaya hafalannya kuat. Tetap setorkan kepada pengajar.</p></div>'+
  (rec.length?'<button class="thf-go" id="thf-kr">Kirim '+rec.length+' rekaman ayat</button>':'')+
  '<button class="thf-go2" id="thf-st">Cek suara satu surat (Setoran)</button><div class="thf-grid2"><button class="thf-go2 thf-soft" id="thf-kb">Kembali ke taman</button><button class="thf-go2 thf-soft" id="thf-ls">Surat lain</button></div></div>');
 bindHud(taman);
 var b=q1("#thf-kr");if(b)b.onclick=function(){kirimRekaman()};
 q1("#thf-st").onclick=function(){snd.daun();bukaSetoran(n)};
 q1("#thf-kb").onclick=function(){snd.daun();taman()};
 q1("#thf-ls").onclick=function(){snd.daun();hafalList()};
}
function kirimRekaman(){
 var files=[],nm=NAMA(SI.n);
 Object.keys(SI.rec).sort(function(a,b){return a-b}).forEach(function(i){var r=SI.rec[i],ext=r.t.indexOf("mp4")>=0?"m4a":r.t.indexOf("ogg")>=0?"ogg":"webm";try{files.push(new File([r.b],"Setoran "+D.cur+" - "+nm+" ayat "+(+i+1)+"."+ext,{type:r.t}))}catch(e){}});
 if(files.length&&navigator.canShare&&navigator.canShare({files:files})){navigator.share({files:files,title:"Setoran "+nm+" - "+D.cur,text:"Setoran hafalan QS "+nm+" per ayat - "+D.cur}).catch(function(){});return}
 sheet('<h2>Simpan rekaman</h2><p class="thf-small">HP ini belum bisa membagikan beberapa file sekaligus. Simpan satu per satu, lalu kirim lewat WhatsApp.</p>'+Object.keys(SI.rec).map(function(i){var r=SI.rec[i];return '<a class="thf-go2" href="'+r.u+'" download="Setoran '+esc(D.cur)+' - '+esc(nm)+' ayat '+(+i+1)+'">Ayat '+(+i+1)+'</a>'}).join("")+'<button class="thf-go2" id="thf-pl">Tutup</button>');
 q1("#thf-pl").onclick=tutupSheet;
}
function siStop(){batalMundur("si");if(SIR){var r=SIR.r;SIR.on=false;clearTimeout(SIR.tm);SIR=null;try{r.stop()}catch(e){}}}
function siHentiRekam(){if(SIRK&&SIRK.m&&SIRK.m.state!=="inactive"){SIRK.batal=true;try{SIRK.m.stop()}catch(e){}}}
function siDengar(exp,cb){
 if(PERLU_CHROME&&!IOS){chromeSheet(true);return false}
 if(!SR){infoSheet("Belum bisa mendengar bacaan","Setor suara bekerja di Chrome pada HP Android. Di HP ini, pakai tombol Rekam ayat lalu kirim ke pengajar, atau ketuk Sudah hafal.");return false}
 if(!window.isSecureContext||(window.top!==window.self&&/claude/.test(location.hostname+document.referrer))){infoSheet("Mikrofon belum bisa dipakai di sini","Buka dari alamat https, misalnya halaman di hurufa.com. Pratinjau di Claude dan file dari folder HP tidak diizinkan memakai mikrofon.");return false}
 stopAud();siStop();
 var r=new SR();r.lang="ar-SA";r.continuous=true;r.interimResults=true;r.maxAlternatives=1;
 var S={r:r,on:true,acc:"",ses:"",tm:null,cd:true,ign:0},E=normAr(exp).split(" ").filter(Boolean);SIR=S;
 function cek(akhir){if(SIR!==S)return;var got=normAr(S.acc+" "+S.ses).split(" ").filter(Boolean),h=jajar(E,got),ra=E.length?h.n/E.length:0;
  var m=q1("#thf-simsg");if(m)m.textContent=got.length?"Terdengar: "+got.slice(-8).join(" "):"Mendengarkan…";
  if(ra===1||(akhir&&got.length)){siStop();cb(h.hit,ra)}}
 r.onresult=function(e){if(S.cd){S.ign=e.results.length;return}var t="";for(var i=S.ign||0;i<e.results.length;i++)t+=" "+e.results[i][0].transcript;S.ses=t;clearTimeout(S.tm);S.tm=setTimeout(function(){cek(true)},2600);cek(false)};
 r.onerror=function(e){if(e.error==="not-allowed"||e.error==="service-not-allowed"){siStop();infoSheet("Izinkan mikrofon","1. Ketuk ikon di kiri alamat web.<br>2. Pilih Izin, lalu Mikrofon, lalu Izinkan.<br>3. Muat ulang halaman, lalu coba lagi.")}else if(e.error==="network"){siStop();toast("Setor suara butuh internet",3000)}};
 r.onend=function(){if(SIR===S){if(!S.cd)S.acc+=" "+S.ses;S.ses="";S.ign=0;if(S.on){try{r.start()}catch(x){}}}};
 try{r.start()}catch(x){SIR=null;toast("Mikrofon tidak bisa dibuka");return false}
 var m0=q1("#thf-simsg");if(m0)m0.textContent="Bersiap…";
 hitungMundur(function(){if(SIR!==S)return;S.cd=false;S.acc="";S.ses="";var m=q1("#thf-simsg");if(m)m.textContent="Mendengarkan… silakan baca"},"si");return true;
}
function siRekam(i){
 siapAudio();
 if(SIRK&&SIRK.m&&SIRK.m.state==="recording"){SIRK.m.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){toast("Browser ini belum bisa merekam suara",3000);return}
 siStop();
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(stm){
  var m=new MediaRecorder(stm),pot=[],me={m:m,batal:false};SIRK=me;
  m.ondataavailable=function(e){if(e.data&&e.data.size)pot.push(e.data)};
  m.onstop=function(){stm.getTracks().forEach(function(t){t.stop()});if(SIRK===me)SIRK=null;if(me.batal||!pot.length||!SI)return;var tipe=m.mimeType||"audio/webm",b=new Blob(pot,{type:tipe});SI.rec[i]={b:b,t:tipe,u:URL.createObjectURL(b)};if(SI.i===i&&SI.step===3)hafalScr();toast("Rekaman ayat "+(i+1)+" tersimpan sementara")};
  m.start();hafalScr();toast("Merekam ayat "+(i+1)+"… ketuk Selesai rekam kalau sudah",2800);
 }).catch(function(){toast("Mikrofon belum diizinkan",3000)});
}

/* ---------- Bedah Ayat: tajwid + tata bahasa dasar + arti per kata ---------- */
function bedahList(){daftarSurat("Bedah Ayat","Pilih surat, lalu pilih ayat. Setiap kata bisa diketuk untuk melihat hukum tajwid dan tata bahasa Arab dasarnya.",function(n){bedahAyatList(n)})}
function bedahAyatList(n){
 var s=SM[n];
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali">'+IC.x+'</button><span class="thf-chip">Bedah '+esc(NAMA(n))+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main"><p class="thf-ask">Pilih ayat yang ingin dibedah.</p><div class="thf-aygrid">'+s.a.map(function(_,i){return '<button data-i="'+i+'">'+(i+1)+'</button>'}).join("")+'</div></div>');
 bindHud(bedahList);
 qa("[data-i]").forEach(function(b){b.onclick=function(){snd.daun();bedahScr(n,+b.getAttribute("data-i"),function(){bedahAyatList(n)})}});
}
function polos(w){return String(w).replace(/[ً-ٰٟـۖ-ۭ]/g,"").replace(/ٱ/g,"ا")}
function harakatAkhir(w){var m=String(w).match(/[ً-ْ]/g);if(!m)return "";var c=m[m.length-1];if(c==="ّ"&&m.length>1)c=m[m.length-2];return{"َ":"fathah","ُ":"dhammah","ِ":"kasrah","ْ":"sukun","ً":"tanwin fathah","ٌ":"tanwin dhammah","ٍ":"tanwin kasrah"}[c]||""}
var NH_JAR={"في":1,"على":1,"إلى":1,"عن":1,"حتى":1};
var NH_KATA={
 "لم":"Huruf jazm: “tidak” (untuk masa lalu)","لن":"Huruf nashab: “tidak akan”","لا":"Huruf: “tidak” atau “jangan”","ثم":"Huruf athaf (sambung): “kemudian”","أو":"Huruf athaf: “atau”","بل":"Huruf: “bahkan/tetapi”","كلا":"Huruf: “sekali-kali tidak”","قد":"Huruf: “sungguh/telah”","سوف":"Huruf: “kelak”","إن":"Huruf (in): “jika” atau “sesungguhnya”","أن":"Huruf (an/anna)","إنما":"Huruf: “sesungguhnya hanya”","هل":"Huruf tanya: “apakah”","يا":"Huruf nida (panggilan): “wahai”","إلا":"Huruf istitsna: “kecuali”","ألا":"Huruf: “ingatlah/bukankah”","لكن":"Huruf: “tetapi”",
 "إنا":"Huruf inna + dhamir نا: “sesungguhnya Kami”","إنه":"Huruf inna + dhamir ه: “sesungguhnya dia”","إنهم":"Huruf inna + dhamir هم: “sesungguhnya mereka”",
 "هو":"Isim dhamir (kata ganti): “dia (laki-laki)”","هي":"Isim dhamir: “dia (perempuan)”","هم":"Isim dhamir: “mereka”","هما":"Isim dhamir: “mereka berdua”","هن":"Isim dhamir: “mereka (perempuan)”","أنت":"Isim dhamir: “kamu”","أنتم":"Isim dhamir: “kalian”","أنا":"Isim dhamir: “aku”","نحن":"Isim dhamir: “kami”",
 "هذا":"Isim isyarah (kata tunjuk): “ini”","هذه":"Isim isyarah: “ini (perempuan)”","ذلك":"Isim isyarah: “itu”","تلك":"Isim isyarah: “itu (perempuan)”","أولئك":"Isim isyarah: “mereka itu”",
 "الذي":"Isim maushul (kata sambung): “yang”","التي":"Isim maushul: “yang (perempuan)”","الذين":"Isim maushul: “orang-orang yang”",
 "الله":"Isim: lafzhul jalalah (nama Allah)","قل":"Fi’il amr (kata kerja perintah): “katakanlah”"
};
var NH_DEPAN={"و":"Huruf وَ (wa) di depan","ف":"Huruf فَ (fa) di depan","ب":"Huruf jar بِ (bi) di depan","ك":"Huruf jar كَ (ka) di depan"};
function isAl(p){return p.length>=4&&p.indexOf("ال")===0}
function nahwu(w,prev){
 var p=polos(w),out=[],jarSebelum=false,pp=prev?polos(prev):"";
 if(pp&&(NH_JAR[pp]||(pp==="من"&&prev.indexOf("ِ")>=0)))jarSebelum=true;
 if(p==="من"){out.push(w.indexOf("ِ")>=0?"Huruf jar: “dari”":w.indexOf("َ")>=0?"Isim: “siapa / orang yang”":"Kata من")}
 else if(NH_JAR[p])out.push("Huruf jar (kata depan). Kata sesudahnya majrur, biasanya berakhiran kasrah.");
 else if(NH_KATA[p])out.push(NH_KATA[p]);
 else{
  var dep="",inti=p;
  if(p.indexOf("لل")===0&&p.length>=4){dep="Huruf jar لِ (li) di depan";inti="ا"+p.slice(1)}
  else if(NH_DEPAN[p[0]]&&isAl(p.slice(1))){dep=NH_DEPAN[p[0]];inti=p.slice(1)}
  if(dep)out.push(dep);
  if(NH_KATA[inti]&&inti!==p)out.push(NH_KATA[inti]);
  else if(isAl(inti))out.push("Isim (kata benda): diawali alif-lam ال, salah satu tanda isim");
  if(/[ًٌٍ]/.test(w))out.push("Isim: bertanwin, salah satu tanda isim");
  else if(p.slice(-1)==="ة")out.push("Isim: berakhiran ta marbuthah ة, tanda isim");
  if(dep&&(p[0]==="ب"||p[0]==="ك"||dep.indexOf("li")>=0)&&/kasrah/.test(harakatAkhir(w)))out.push("Majrur karena huruf jar di depannya (akhirnya kasrah)");
 }
 if(jarSebelum&&/kasrah/.test(harakatAkhir(w))&&!NH_JAR[p])out.push("Majrur: didahului huruf jar "+pp+", akhirnya kasrah");
 var ha=harakatAkhir(w);
 return{tags:out,akhir:ha};
}
function wbw(n,a){
 var key="thf001-wbw-"+n+":"+a;try{var c=localStorage.getItem(key);if(c)return Promise.resolve(JSON.parse(c))}catch(e){}
 return fetch(URL_WBW+n+":"+a+"?language=id&words=true&word_fields=text_uthmani").then(function(r){if(!r.ok)throw new Error("http");return r.json()}).then(function(d){
  var w=((d&&d.verse&&d.verse.words)||[]).filter(function(x){return x.char_type_name==="word"}).map(function(x){return[String(x.text_uthmani||""),String((x.translation&&x.translation.text)||""),String((x.transliteration&&x.transliteration.text)||"")]});
  if(!w.length)throw new Error("kosong");try{localStorage.setItem(key,JSON.stringify(w))}catch(e){}return w;
 });
}
function bedahScr(n,i,back){
 if(!bolehSurat(n)){intensifScr("21");return}
 var t=teks(n,i+1),W=tjWords(t),sc=tjScan(t),per={},hs=[],N=JML(n);
 sc.forEach(function(x){x.wi.forEach(function(j){(per[j]=per[j]||[]);if(per[j].indexOf(x.h)<0)per[j].push(x.h)});if(hs.indexOf(x.h)<0)hs.push(x.h)});
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Kembali">'+IC.x+'</button><span class="thf-chip">Bedah '+esc(NAMA(n))+': '+(i+1)+'</span><span class="thf-sp"></span>'+sndBtn()+'</div>'+
  '<div class="thf-main"><div class="thf-card"><div class="thf-bedar" lang="ar" dir="rtl">'+W.map(function(w,j){return '<button class="thf-bw'+(per[j]?' thf-bwt':'')+'" data-w="'+j+'">'+w+'</button>'}).join(" ")+'</div><span class="thf-ref">QS. '+esc(NAMA(n))+': '+(i+1)+'</span><p class="thf-small">Ketuk kata untuk membedahnya. Garis merah muda = ada hukum tajwid.</p><div id="thf-wp"></div></div>'+
  '<div class="thf-card"><h3>Tajwid di ayat ini</h3>'+(hs.length?'<div class="thf-tjchips">'+hs.map(function(h){return '<button data-h="'+h+'">'+TJ[h].n+'</button>'}).join("")+'</div><div id="thf-tjinfo"></div>':'<p class="thf-small">Tidak ada hukum tajwid yang terdeteksi otomatis di ayat ini.</p>')+'</div>'+
  '<div class="thf-card"><h3>Arti per kata</h3><div id="thf-wbw"><p class="thf-small">Memuat arti per kata…</p></div></div>'+
  '<div class="thf-grid2"><button class="thf-go2" id="thf-bprev"'+(i===0?' disabled':'')+'>Ayat sebelumnya</button><button class="thf-go2" id="thf-bnext"'+(i>=N-1?' disabled':'')+'>Ayat berikutnya</button></div>'+
  '<p class="thf-small thf-mid">Tajwid dan tata bahasa dideteksi otomatis dari teks berharakat, hanya untuk bantu belajar. Tetap belajar bersama guru.</p></div>');
 bindHud(back||bedahList);
 qa(".thf-bw").forEach(function(b){b.onclick=function(){snd.daun();var j=+b.getAttribute("data-w");qa(".thf-bw").forEach(function(x){x.classList.toggle("thf-sel",x===b);x.classList.remove("thf-hl")});
  var nh=nahwu(W[j],j?W[j-1]:"");
  q1("#thf-wp").innerHTML='<div class="thf-wp"><div class="thf-ar" lang="ar">'+W[j]+'</div>'+
   '<h4>Tajwid</h4>'+(per[j]?per[j].map(function(h){return '<p><span class="thf-tag thf-tj">'+TJ[h].n+'</span> '+esc(TJ[h].s)+' '+esc(TJ[h].c)+'</p>'}).join(""):'<p class="thf-small">Tidak ada hukum tajwid khusus yang terdeteksi.</p>')+
   '<h4>Tata bahasa</h4>'+(nh.tags.length?nh.tags.map(function(x){return '<p><span class="thf-tag thf-nh">Nahwu</span> '+esc(x)+'</p>'}).join(""):'<p class="thf-small">Jenis kata ini belum bisa dibedah otomatis. Tanyakan ke guru, ya.</p>')+
   (nh.akhir?'<p class="thf-small">Harakat akhir: <b>'+nh.akhir+'</b></p>':'')+'</div>';
 }});
 qa("[data-h]").forEach(function(b){b.onclick=function(){snd.daun();var h=b.getAttribute("data-h");qa("[data-h]").forEach(function(x){x.classList.toggle("thf-sel",x===b)});
  qa(".thf-bw").forEach(function(x){var j=+x.getAttribute("data-w");x.classList.toggle("thf-hl",!!(per[j]&&per[j].indexOf(h)>=0));x.classList.remove("thf-sel")});
  var d=TJ[h];q1("#thf-tjinfo").innerHTML='<div class="thf-wp"><h4>'+d.n+'</h4><p>'+esc(d.s)+'</p><p class="thf-small">Huruf: <b class="thf-ar" lang="ar">'+d.hf+'</b></p><p><b>'+esc(d.c)+'</b></p></div>';
 }});
 q1("#thf-bprev").onclick=function(){if(i>0){snd.daun();bedahScr(n,i-1,back)}};
 q1("#thf-bnext").onclick=function(){if(i<N-1){snd.daun();bedahScr(n,i+1,back)}};
 var scr=q1("#thf-scr");
 wbw(n,i+1).then(function(w){if(q1("#thf-scr")!==scr)return;q1("#thf-wbw").innerHTML='<table class="thf-wbw">'+w.map(function(x){return '<tr><td class="thf-ar" lang="ar">'+esc(x[0])+'</td><td><b>'+esc(x[1])+'</b><i>'+esc(x[2])+'</i></td></tr>'}).join("")+'</table><p class="thf-small">Arti per kata: Quran.com (bahasa Indonesia).</p>'},
  function(){if(q1("#thf-scr")!==scr)return;q1("#thf-wbw").innerHTML='<p class="thf-small">Arti per kata butuh internet untuk dimuat pertama kali. Coba lagi saat tersambung.</p>'});
}

/* ---------- v12: tes murojaah (Mumtaz / Kurang) + peta di rapor ---------- */
function juzDari(n){return n>=78?30:n>=67?29:28}
function srBisa(){return !!SR&&!!window.isSecureContext&&!(window.top!==window.self&&/claude/.test(location.hostname+document.referrer))}
function tesHasil(){var N=SS.s.a.length,l=0,i;for(i=0;i<N;i++)if(SS.ok[i]&&!SS.ws[i])l++;return{l:l,N:N,p:Math.round(l/N*100),suara:Object.keys(SS.ok).length>0||Object.keys(SS.kor).length>0}}
function simpanTes(h,c,p){var k=hk(),n=SS.n;k.tes[n]={h:h,d:hariIni(),p:p,c:c};if(h==="mumtaz")tandai(n,"hafal");k.day.setoran=hariIni();save()}
function tesFoot(){
 var h=tesHasil();
 if(h.suara){var mz=h.p===100;return '<div class="thf-tesfoot"><div class="thf-tesres thf-tes-'+(mz?'mumtaz':'kurang')+'">'+leafSvg(mz?1:2)+'<b>'+(mz?'Mumtaz':'Kurang')+'</b><span>Ayat langsung benar: '+h.l+' dari '+h.N+' ('+h.p+'%)</span></div><div class="thf-grid2"><button class="thf-go2" id="thf-tulang">Tes ulang</button><button class="thf-go" id="thf-tpeta">Kembali ke Peta</button></div></div>'}
 return '<div class="thf-tesfoot"><p class="thf-sitip">Bagaimana bacaan '+esc(D.cur)+'? Orang tua yang menilai.</p><div class="thf-grid2"><button class="thf-go" id="thf-tmz">Mumtaz (lancar semua)</button><button class="thf-go2 thf-tkrg" id="thf-tkr">Kurang</button></div><button class="thf-go2" id="thf-tulang">Tes ulang</button></div>';
}
function bindTes(){
 var b=q1("#thf-tulang");if(b)b.onclick=function(){snd.daun();bukaSetoran(SS.n,true)};
 b=q1("#thf-tpeta");if(b)b.onclick=function(){snd.daun();var n=SS.n;taman();petaSheet(juzDari(n),n)};
 b=q1("#thf-tmz");if(b)b.onclick=function(){simpanTes("mumtaz","ortu",100);snd.selesai();petals(12);toast("Masya Allah, "+SS.s.id+" Mumtaz!",2600);var n=SS.n;setTimeout(function(){taman();petaSheet(juzDari(n),n)},1200)};
 b=q1("#thf-tkr");if(b)b.onclick=function(){simpanTes("kurang","ortu",0);snd.daun();toast(SS.s.id+" perlu dimurojaah lagi, semangat!",2600);var n=SS.n;setTimeout(function(){taman();petaSheet(juzDari(n),n)},1200)};
}
function mulaiTes(n){
 if(!bolehSurat(n)){tutupSheet();intensifScr("22");return}
 tutupSheet();butuhTeks(adaTeks(n)?[]:[lvById("j"+juzDari(n))],function(){if(!adaTeks(n)){toast("Teks surat belum termuat, coba lagi saat tersambung internet",3200);return}bukaSetoran(n,true)});
}
function tglPendek(t){var a=String(t).split("-");try{return new Date(+a[0],+a[1]-1,+a[2],12).toLocaleDateString("id-ID",{day:"numeric",month:"short"})}catch(e){return String(t)}}
function tesLabel(s){var t=hk().tes[s];if(!t)return '<span class="thf-small">Belum pernah dites.</span>';var mz=t.h==="mumtaz";return '<span class="thf-teslbl thf-tes-'+t.h+'">'+leafSvg(mz?1:2)+(mz?'Mumtaz':'Kurang')+' &middot; tes '+tglPendek(t.d)+(t.c==="ortu"?' (dinilai orang tua)':t.c==="kuis"?' (nilai '+t.p+'/100'+(t.w?', waktu '+fmtWaktu(t.w):'')+')':'')+'</span>'}
function tesDaun(s){var t=hk().tes[s];return t?'<span class="thf-tesd">'+leafSvg(t.h==="mumtaz"?1:2)+'</span>':''}
function petaDaftar(){
 var nums=numsIn(openLs()),L={kuat:[],perlu:[],sedang:[]},k=hk(),m=0,ku=0;
 nums.slice().sort(function(a,b){return b-a}).forEach(function(s){var st=hafSt(s);if(L[st])L[st].push(s);var t=k.tes[s];if(t){if(t.h==="mumtaz")m++;else ku++}});
 return{L:L,m:m,ku:ku,c:hafHitung(nums)};
}
var PR_BARIS=[["kuat","Hafalan kuat"],["perlu","Perlu murojaah"],["sedang","Sedang dihafal"]];
function petaRaporHtml(){
 var P=petaDaftar();
 return '<div class="thf-card thf-prapor"><h3>Peta Hafalan '+esc(D.cur)+'</h3>'+barHtml(P.c)+pmHtml(P.c)+
  PR_BARIS.map(function(x){var a=P.L[x[0]];return '<p class="thf-plist"><b class="thf-st-'+x[0]+'">'+x[1]+' ('+a.length+')</b> '+(a.length?a.map(function(s){return tesDaun(s)+esc(NAMA(s))}).join(", "):'<i>belum ada</i>')+'</p>'}).join("")+
  '<p class="thf-small">Tes murojaah: <b>'+P.m+' Mumtaz</b> &middot; <b>'+P.ku+' Kurang</b>. Tes lewat Peta Hafalan: ketuk nama surat.</p></div>';
}
function petaRaporText(){
 var P=petaDaftar(),t="PETA HAFALAN ("+P.c.tot+" surat)\n";
 PR_BARIS.forEach(function(x){var a=P.L[x[0]];t+=x[1]+" ("+a.length+"): "+(a.length?a.map(function(s){var ts=hk().tes[s];return NAMA(s)+(ts?(ts.h==="mumtaz"?" [Mumtaz]":" [Kurang]"):"")}).join(", "):"belum ada")+"\n"});
 t+="Belum hafal: "+P.c.belum+" surat\nTes murojaah: "+P.m+" Mumtaz, "+P.ku+" Kurang\n";
 return t;
}
function petaKanvas(g,y){
 var P=petaDaftar(),FD='"Baloo 2", Nunito, sans-serif',FB='Nunito, sans-serif',dry=!g;
 if(dry){var cv=document.createElement("canvas");cv.width=10;cv.height=10;g=cv.getContext("2d")}
 var x0=110,W=860,yy=y;
 if(!dry){g.textAlign="center";g.fillStyle="#1f6e43";g.font="800 44px "+FD;g.fillText("Peta Hafalan",540,yy+46)}
 yy+=72;
 if(!dry){g.save();rr(g,x0,yy,W,28,14);g.clip();g.fillStyle="#eef2ef";g.fillRect(x0,yy,W,28);var xx=x0;["kuat","perlu","sedang","belum"].forEach(function(s){var w=P.c.tot?P.c[s]/P.c.tot*W:0;g.fillStyle=HSC[s];g.fillRect(xx,yy,w,28);xx+=w});g.restore()}
 yy+=48;
 var BX=[["kuat","kuat","#dcf2e3","#1f6e43"],["perlu","perlu murojaah","#ffe6d6","#9a4a12"],["sedang","sedang","#fff4cf","#7a5a00"],["belum","belum","#eef2ef","#6b7d72"]],bw=(W-48)/4;
 if(!dry)BX.forEach(function(b,i){var bx=x0+i*(bw+16);g.fillStyle=b[2];rr(g,bx,yy,bw,118,22);g.fill();g.textAlign="center";g.fillStyle=b[3];g.font="800 54px "+FD;g.fillText(String(P.c[b[0]]),bx+bw/2,yy+64);g.font="800 24px "+FB;g.fillText(b[1],bx+bw/2,yy+100)});
 yy+=172;
 g.font="700 28px "+FB;
 function tulis(judul,warna,isi){
  if(!dry){g.textAlign="left";g.fillStyle=warna;g.font="800 30px "+FB;g.fillText(judul,x0,yy)}
  yy+=40;g.font="700 28px "+FB;
  var kata=isi.split(" "),baris="";
  kata.forEach(function(w){var c=baris?baris+" "+w:w;if(g.measureText(c).width>W&&baris){if(!dry){g.fillStyle="#1f3a2c";g.fillText(baris,x0,yy)}yy+=38;baris=w}else baris=c});
  if(baris){if(!dry){g.fillStyle="#1f3a2c";g.fillText(baris,x0,yy)}yy+=38}
  yy+=14;
 }
 PR_BARIS.forEach(function(x){var a=P.L[x[0]];tulis(x[1]+" ("+a.length+")",x[0]==="kuat"?"#1f6e43":x[0]==="perlu"?"#9a4a12":"#7a5a00",a.length?a.map(function(s){var ts=hk().tes[s];return NAMA(s)+(ts?(ts.h==="mumtaz"?" (Mumtaz)":" (Kurang)"):"")}).join(", "):"belum ada")});
 tulis("Tes murojaah","#5b7466",P.m+" Mumtaz · "+P.ku+" Kurang");
 yy+=10;
 if(!dry){g.strokeStyle="#d5e8dc";g.lineWidth=3;g.beginPath();g.moveTo(x0,yy);g.lineTo(x0+W,yy);g.stroke()}
 yy+=30;
 return yy-y;
}

/* ---------- Ustadzah: laporan & target lewat link ---------- */
function enc64(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function dec64(s){try{s=String(s).replace(/-/g,"+").replace(/_/g,"/");return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}
function urlDasar(){return location.href.split("#")[0]}
function strP(v,n){return typeof v==="string"?v.replace(/[\u0000-\u001f]/g," ").slice(0,n):""}
function tglOk(v){return typeof v==="string"&&/^\d{4}-\d{1,2}-\d{1,2}$/.test(v)}
function laporanData(){
 var k=hk(),h=[];numsIn(LEVELS).forEach(function(s){var st=hafSt(s);if(st!=="belum")h.push([s,HST.indexOf(st)])});
 var w=[],dow=new Date().getDay();for(var i=0;i<7;i++){var o=i-dow;w.push(o>0?2:(k.hr[tglOff(o)]?1:0))}
 return{v:1,n:D.cur,d:hariIni(),s:streakHari(),w:w,h:h,b:totalFl(k)};
}
function bacaLaporan(o){
 if(!o||o.v!==1)return null;
 var h=Array.isArray(o.h)?o.h.filter(function(x){return Array.isArray(x)&&typeof x[0]==="number"&&x[0]>=58&&x[0]<=114&&x[1]>=0&&x[1]<=3}).slice(0,60):[];
 return{n:strP(o.n,20)||"Murid",d:tglOk(o.d)?o.d:"",s:Math.max(0,Math.min(9999,o.s|0)),b:Math.max(0,o.b|0),w:Array.isArray(o.w)?o.w.slice(0,7).map(function(x){return x|0}):[],h:h};
}
function bacaTarget(o){
 if(!o||o.v!==1||!tglOk(o.e))return null;
 var s=Array.isArray(o.s)?o.s.filter(function(x){return typeof x==="number"&&x>=58&&x<=114&&x===Math.floor(x)}).slice(0,12):[];if(!s.length)return null;
 return{u:strP(o.u,30)||"Pengajar",s:s,e:o.e,c:strP(o.c,160),n:strP(o.n,20)};
}
function salinLink(btn,url){
 function fb(){var i=R.querySelector(".thf-urlbox");if(!i){i=document.createElement("input");i.className="thf-in thf-urlbox";i.readOnly=true;btn.parentNode.insertBefore(i,btn.nextSibling)}i.value=url;i.focus();i.select();btn.textContent="Tekan lama link di bawah untuk menyalin"}
 try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(function(){btn.textContent="Link tersalin"},fb);else fb()}catch(e){fb()}
}
function kirimUstadzah(){
 var url=urlDasar()+"#r="+enc64(laporanData()),c=hafHitung();
 var perlu=numsIn(openLs()).filter(function(s){return hafSt(s)==="perlu"}).map(NAMA);
 var txt="Assalamu'alaikum Ustadz/Ustadzah, ini laporan murojaah "+D.cur+" ("+tglIndo(hariIni())+"):\n• "+streakHari()+" hari berturut-turut\n• Hafalan kuat: "+c.kuat+" surat\n• Perlu murojaah: "+c.perlu+" surat"+(perlu.length?" ("+perlu.slice(0,6).join(", ")+(perlu.length>6?", …":"")+")":"")+"\n• Sedang menghafal: "+c.sedang+" surat\n\nPeta hafalan lengkap, dan pengajar bisa mengirim target dari sini:\n"+url+"\n\nTaman Murojaah by Hurufa";
 sheet('<h2>Kirim ke Pengajar</h2><p class="thf-small">Yang terkirim: ringkasan dan link Peta Hafalan '+esc(D.cur)+'. Pengajar membuka link itu, lalu bisa mengirim balik target hafalan.</p>'+barHtml(c)+pmHtml(c)+
  '<a class="thf-go thf-wa" id="thf-kwa" href="https://wa.me/?text='+encodeURIComponent(txt)+'" target="_blank" rel="noopener">Kirim lewat WhatsApp</a><button class="thf-go2" id="thf-kcp">Salin link</button><p class="thf-small">Data hanya ada di dalam link ini, tidak disimpan di server.</p><button class="thf-link" id="thf-pl">Tutup</button>');
 q1("#thf-kcp").onclick=function(){salinLink(q1("#thf-kcp"),url)};
 q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
}
var LAP=null;
function laporanScr(L){
 LAP=L;var map={};L.h.forEach(function(x){map[x[0]]=HST[x[1]]});var stF=function(s){return map[s]||"belum"};
 var j30=numsIn([LEVELS[0]]).slice().sort(function(a,b){return b-a}),c={belum:0,sedang:0,perlu:0,kuat:0,tot:0};j30.forEach(function(s){c[stF(s)]++;c.tot++});
 var lain=LEVELS.slice(1).filter(function(x){return numsIn([x]).some(function(s){return map[s]})});
 var chips=function(nums){return '<div class="thf-hchips">'+nums.map(function(s){return '<button class="thf-hchip thf-st-'+stF(s)+'" disabled>'+esc(NAMA(s))+'<small>'+s+'</small></button>'}).join("")+'</div>'};
 var dow=L.d?new Date(+L.d.split("-")[0],+L.d.split("-")[1]-1,+L.d.split("-")[2],12).getDay():new Date().getDay();
 var wk='<div class="thf-week">';for(var w=0;w<7;w++){var f=L.w[w],st=f===1?"done":f===2?"future":w===dow?"today":"miss";wk+='<div class="thf-wd'+(w===dow?' thf-now':'')+'">'+daunHari(st)+HARI7[w]+'</div>'}wk+='</div>';
 setScreen('<div class="thf-hud"><button class="thf-ib" id="thf-x" aria-label="Buka Taman Murojaah">'+IC.x+'</button><span class="thf-chip">Laporan untuk Pengajar</span><span class="thf-sp"></span></div>'+
  '<div class="thf-main"><div class="thf-card"><h2>Laporan '+esc(L.n)+'</h2><p class="thf-date">'+(L.d?esc(tglIndo(L.d)):'')+'</p><div class="thf-stats"><div><b>'+L.s+'</b>hari berturut-turut</div><div><b>'+c.kuat+'</b>hafalan kuat</div><div><b>'+c.perlu+'</b>perlu murojaah</div></div>'+wk+'</div>'+
  '<div class="thf-card"><h2>Peta Hafalan</h2>'+legendHtml()+barHtml(c)+'<h3>Juz 30</h3>'+chips(j30)+lain.map(function(x){return '<h3>'+x.name+'</h3>'+chips(numsIn([x]).slice().sort(function(a,b){return b-a}))}).join("")+'</div>'+
  '<div class="thf-card"><h2>Kirim target hafalan</h2><p class="thf-small">Pilih surat yang perlu difokuskan. Link target dikirim ke orang tua lewat WhatsApp, lalu otomatis menjadi fokus Latihan hari ini.</p><button class="thf-go" id="thf-mkt">Buat target untuk '+esc(L.n)+'</button></div>'+
  '<button class="thf-go2" id="thf-own">Buka Taman Murojaah</button><p class="thf-brand">Taman Murojaah by Hurufa &middot; hurufa.com</p></div>');
 bindHud(function(){bersihHash();start()});
 q1("#thf-mkt").onclick=function(){snd.daun();buatTarget(L)};
 q1("#thf-own").onclick=function(){snd.daun();bersihHash();start()};
}
function bersihHash(){try{history.replaceState(null,"",urlDasar())}catch(e){location.hash=""}}
function buatTarget(L){
 var map={};L.h.forEach(function(x){map[x[0]]=HST[x[1]]});
 var sel=L.h.filter(function(x){return HST[x[1]]==="perlu"}).map(function(x){return x[0]}).slice(0,3),hari=7,un="",cat="";
 var nums=numsIn([LEVELS[0]]).concat(LEVELS.slice(1).filter(function(x){return numsIn([x]).some(function(s){return map[s]})}).reduce(function(a,x){return a.concat(numsIn([x]))},[])).sort(function(a,b){return b-a});
 function link(){var e=new Date();e.setHours(12,0,0,0);e.setDate(e.getDate()+hari-1);return urlDasar()+"#t="+enc64({v:1,u:un.trim()||"Pengajar",s:sel,e:e.getFullYear()+"-"+(e.getMonth()+1)+"-"+e.getDate(),c:cat.trim(),n:L.n})}
 function gambar(){
  lebar(sheet('<h2>Target untuk '+esc(L.n)+'</h2><input class="thf-in" id="thf-un" maxlength="30" placeholder="Nama pengajar (mis. Ustadzah Aisyah / Ustadz Ahmad)"><p class="thf-small">Surat fokus ('+sel.length+' dipilih):</p><div class="thf-hchips">'+nums.map(function(s){return '<button class="thf-hchip thf-st-'+(map[s]||"belum")+(sel.indexOf(s)>=0?' thf-sel':'')+'" data-s="'+s+'">'+esc(NAMA(s))+'</button>'}).join("")+'</div><p class="thf-small">Berlaku selama:</p><div class="thf-pick">'+[3,7,14].map(function(d){return '<button class="'+(d===hari?'thf-sel':'')+'" data-d="'+d+'">'+d+' hari</button>'}).join("")+'</div><textarea class="thf-in" id="thf-cat" maxlength="160" placeholder="Catatan untuk orang tua (boleh kosong)"></textarea><button class="thf-go thf-wa" id="thf-tkw">Kirim target lewat WhatsApp</button><button class="thf-go2" id="thf-tkc">Salin link target</button><button class="thf-link" id="thf-pl">Batal</button>'));
  var a=q1("#thf-un"),b=q1("#thf-cat");a.value=un;b.value=cat;a.oninput=function(){un=a.value};b.oninput=function(){cat=b.value};
  qa("[data-s]").forEach(function(x){x.onclick=function(){var s=+x.getAttribute("data-s"),i=sel.indexOf(s);if(i>=0)sel.splice(i,1);else if(sel.length<12)sel.push(s);snd.daun();gambar()}});
  qa("[data-d]").forEach(function(x){x.onclick=function(){hari=+x.getAttribute("data-d");snd.daun();gambar()}});
  q1("#thf-tkw").onclick=function(){if(!sel.length){toast("Pilih minimal 1 surat dulu");return}var u=un.trim()||"Pengajar",txt="Assalamu'alaikum, ini target murojaah "+L.n+" dari "+u+":\n"+sel.map(function(s){return "• "+NAMA(s)}).join("\n")+"\nBerlaku "+hari+" hari."+(cat.trim()?"\nCatatan: "+cat.trim():"")+"\n\nBuka link ini di HP yang dipakai "+L.n+" untuk memasang target di Taman Murojaah:\n"+link();window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener")};
  q1("#thf-tkc").onclick=function(){if(!sel.length){toast("Pilih minimal 1 surat dulu");return}salinLink(q1("#thf-tkc"),link())};
  q1("#thf-pl").onclick=function(){snd.daun();tutupSheet()};
 }
 gambar();
}
function tawarTarget(){
 var T=D.pendingT;if(!T||!D.cur||q1("#thf-pop"))return;
 sheet('<h2>Target dari '+esc(T.u)+'</h2><p>'+(T.n?'Untuk <b>'+esc(T.n)+'</b>. ':'')+'Pasang untuk <b>'+esc(D.cur)+'</b>?</p><div class="thf-pick">'+T.s.map(function(s){return '<button class="thf-sel" disabled>'+esc(NAMA(s))+'</button>'}).join("")+'</div><p class="thf-small">Berlaku sampai '+esc(tglIndo(T.e))+'.'+(T.c?'<br>Catatan: <i>'+esc(T.c)+'</i>':'')+' Selama target berlaku, Latihan hari ini fokus ke surat-surat ini.</p><button class="thf-go" id="thf-tok">Pasang target</button><button class="thf-go2" id="thf-tno">Bukan untuk '+esc(D.cur)+'</button><button class="thf-link" id="thf-tbuang">Abaikan target ini</button>');
 q1("#thf-tok").onclick=function(){kid().target={u:T.u,s:T.s,e:T.e,c:T.c};delete D.pendingT;save();snd.selesai();tutupSheet();toast("Target terpasang untuk "+D.cur);taman()};
 q1("#thf-tno").onclick=function(){snd.daun();tutupSheet();exitFs();start()};
 q1("#thf-tbuang").onclick=function(){delete D.pendingT;save();tutupSheet()};
}
function bootRoute(){
 var hs=location.hash||"";
 if(hs.indexOf("#r=")===0){var L=bacaLaporan(dec64(hs.slice(3)));if(L){laporanScr(L);return}}
 if(hs.indexOf("#t=")===0){var T=bacaTarget(dec64(hs.slice(3)));bersihHash();if(T){D.pendingT=T;save()}else{start();setTimeout(function(){infoSheet("Link target tidak bisa dibaca","Link mungkin terpotong saat disalin. Minta pengajar mengirim ulang.")},300);return}}
 start();
}
window.addEventListener("hashchange",function(){var hs=location.hash||"";if(hs.indexOf("#r=")===0||hs.indexOf("#t=")===0)bootRoute()});

document.addEventListener("fullscreenchange",function(){if(!document.fullscreenElement)R.classList.remove("thf-fs")});
bootRoute();
})();


