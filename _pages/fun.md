---
permalink: /fun/
title: "Fun stuff"
author_profile: false
---
{% include base_path %}
{% assign lb = site.data.letterboxd %}
{% assign lbuser = site.letterboxd_username %}
{% assign songs = site.data.songs %}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Silkscreen&family=Inter:wght@500;600;700;800&family=Caveat:wght@500;600&display=swap" rel="stylesheet">
<style>
body:has(.px) .sidebar { display:none; }
body:has(.px) .page { float:none; width:100%; max-width:none; padding-left:0; padding-right:0; }
body:has(.px) .page__inner-wrap > header { display:none; }
html:has(.px) { overflow-x:clip; }
.px-park { position:relative; width:100vw; margin:-1em 0 34px calc(50% - 50vw); }
.px-park #park .park__copy { display:none; }
.px { --ink:var(--global-text-color,#222); --mut:color-mix(in srgb, var(--ink) 62%, var(--bg)); --bg:var(--global-bg-color,#fff); --acc:#b4462f; --rule:color-mix(in srgb, var(--ink) 14%, transparent); --serif:"Newsreader",Georgia,"Times New Roman",serif; --pix:"Silkscreen",ui-monospace,monospace; --ui:"Inter",system-ui,sans-serif;
  max-width:640px; margin:0 auto; padding:8px 0 96px; color:var(--ink); font-family:var(--serif); font-size:1.12rem; line-height:1.68; }
html[data-theme="dark"] .px { --acc:#ef9a78; }
.px p { margin:0 0 1em; }
.px a { color:var(--ink); text-decoration:underline; text-decoration-color:var(--acc); text-decoration-thickness:1px; text-underline-offset:3px; transition:color .2s; }
.px a:hover { color:var(--acc); }
.px canvas { display:block; image-rendering:pixelated; image-rendering:crisp-edges; }
.px button:not(.case) { font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer; }
.px-pix { font-family:var(--pix); font-size:12px; line-height:1; letter-spacing:.08em; text-transform:uppercase; color:var(--mut); }
.px h1 { margin:0 0 .15em; font:500 2.35rem/1.1 var(--serif); letter-spacing:-.015em; color:var(--ink); }
.px-lede { color:var(--mut); font-style:italic; }
.px-s { padding-top:4.2rem; scroll-margin-top:24px; }
.px h2 { display:flex; align-items:baseline; gap:12px; margin:0 0 .7em; padding:0; border:0; font:500 1.5rem/1.2 var(--serif); letter-spacing:-.01em; color:var(--ink); }
.px h2 .px-pix { color:var(--acc); font-size:12px; transform:translateY(-3px); }

/* the video store, wider than the text column */
.px .store { width:min(880px, calc(100vw - 24px)); margin:1.4em 0 0 calc(50% - min(440px, 50vw - 12px)); box-sizing:border-box; }
/* video store: two shelves of tall DVD spines */
.store { max-width:100%; overflow:hidden; background:linear-gradient(#262a33,#1b1e25); border-radius:10px; padding:22px 18px 24px; box-shadow:inset 0 0 0 1px rgba(255,255,255,.06); }
.store__neon { margin:0 0 20px; text-align:center; font:800 1.05em/1 var(--ui); letter-spacing:.32em; text-transform:uppercase; color:#ffe8a3; text-shadow:0 0 6px rgba(255,200,90,.7), 0 0 18px rgba(255,140,60,.45); }
.shelfset { margin:0 0 30px; }
.shelfset:last-of-type { margin-bottom:0; }
.shelfset__tag { display:inline-block; margin:0 0 12px 4px; padding:6px 12px 6px 10px; background:linear-gradient(#f4efe3,#e6dfcf); color:#2a2a2a; border-radius:2px; border-left:3px solid #c0392b; font:700 .66em/1 var(--ui); letter-spacing:.16em; text-transform:uppercase; box-shadow:0 2px 4px rgba(0,0,0,.45); }
.shelfset__tag small { font-weight:600; letter-spacing:.02em; text-transform:none; margin-left:6px; opacity:.75; }
.spines { display:flex; align-items:flex-end; gap:3px; padding:0 6px; overflow-x:auto; overflow-y:visible; scrollbar-width:thin; padding-top:16px; }
.board { height:14px; margin:0 -4px; border-radius:2px; background:linear-gradient(#8a5a35,#6b4226 60%,#4a2c17); box-shadow:0 8px 14px -6px rgba(0,0,0,.8); }
.case { --w:72px; --cream:#f3ead6; --ink2:#141414; --band:#e05a2b; position:relative; flex:1 1 var(--w); min-width:0; max-width:92px; aspect-ratio:1/5.6; padding:0; border:0; border-radius:3px 3px 1px 1px; cursor:pointer; overflow:hidden; display:flex; flex-direction:column; text-align:left;
  background:var(--cream); color:var(--ink2); font-family:var(--ui); box-shadow:inset 3px 0 4px -2px rgba(255,255,255,.5), inset -5px 0 6px -3px rgba(0,0,0,.35), 0 2px 0 rgba(0,0,0,.4); transition:transform .3s cubic-bezier(.3,.7,.2,1), opacity .3s; }
.case.solid { --cream:var(--c); --ink2:#f7efdc; }
.case::after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,rgba(255,255,255,.18),transparent 22%,transparent 78%,rgba(0,0,0,.16)); pointer-events:none; }
.case__cap { flex:0 0 5.5%; background:#121212; color:#9a9a9a; font:700 8px/1 var(--ui); letter-spacing:.08em; display:flex; align-items:center; justify-content:center; }
.case__still { flex:0 0 auto; aspect-ratio:2/3; position:relative; overflow:hidden; background:var(--c); }
.case__still img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:50% 50%; margin:0; max-width:none; display:block; }
.case__stripes { flex:0 0 auto; padding:7% 0 5%; display:flex; flex-direction:column; gap:3px; }
.case__stripes i { display:block; height:4px; background:#e8572a; }
.case__stripes i:nth-child(2) { background:#f2b531; }
.case__stripes i:nth-child(3) { background:var(--c); height:3px; }
.case.solid .case__stripes i:nth-child(3) { background:var(--cream); filter:brightness(1.8); }
.case__body { flex:1 1 0; position:relative; min-height:0; overflow:hidden; padding:6% 7% 0; display:flex; justify-content:center; }
.case__words { writing-mode:vertical-rl; display:block; }
.case__body, .case__body * { transition:none !important; }
.case__t { display:block; inline-size:max-content; font-weight:800; font-size:var(--fs,30px); line-height:.9; letter-spacing:-.035em; white-space:nowrap; margin-block-end:.12em; }
.case__d { display:block; inline-size:max-content; font-weight:500; font-size:var(--fd,11px); line-height:1.15; letter-spacing:-.005em; white-space:nowrap; padding-top:.15em; }
.case__band { flex:0 0 8%; background:var(--band); color:#fff6e8; display:flex; align-items:center; justify-content:center; font:800 12px/1 var(--ui); letter-spacing:-.02em; white-space:nowrap; overflow:hidden; }
.case__band.none { font-size:9px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; }
.case:hover, .case:focus-visible { transform:translateY(-12px) rotate(-1deg); z-index:1; }
.case:focus-visible { outline:3px solid #ffd43b; outline-offset:2px; }
.case.out { transform:translateY(-60px) !important; opacity:0; }
.shelfset--picks .case { max-width:88px; --w:84px; }
.shelfset--picks .spines { justify-content:center; }
@media (max-width:700px) { .case { flex:0 0 64px; } .shelfset--picks .case { flex:0 0 80px; } .spines { justify-content:flex-start !important; } }
.px .store__hint { margin:14px 0 0; text-align:center; font:500 .78em/1.4 var(--ui); color:#adb5bd; }
/* the open case */
#vhs { padding:0; border:0; background:transparent; max-width:min(720px,94vw); width:100%; overflow:visible; }
#vhs::backdrop { background:rgba(10,12,16,.72); backdrop-filter:blur(3px); }
.clam { display:grid; grid-template-columns:1fr 1fr; background:#16181c; border-radius:10px; padding:14px; gap:14px; box-shadow:0 30px 60px -20px rgba(0,0,0,.8); perspective:1200px; animation:pull .45s cubic-bezier(.3,.7,.2,1); }
@keyframes pull { from { transform:translateY(60px) scale(.7); opacity:0; } to { transform:none; opacity:1; } }
.clam__cover { position:relative; aspect-ratio:2/3; border-radius:4px; overflow:hidden; background:var(--c,#333); transform-origin:left center; animation:open .7s .15s cubic-bezier(.3,.7,.2,1) both; }
@keyframes open { from { transform:rotateY(-100deg); } to { transform:rotateY(0); } }
.clam__cover img { width:100%; height:100%; object-fit:cover; display:block; margin:0; max-width:none; }
.clam__cover .gen { position:absolute; inset:0; display:grid; place-items:center; padding:18px; text-align:center; font:800 1.5em/1.05 var(--ui); color:#fff; }
.clam__cover::after { content:""; position:absolute; inset:0; background:linear-gradient(115deg,rgba(255,255,255,.28),transparent 35%); pointer-events:none; }
.clam__tape { display:flex; flex-direction:column; justify-content:center; gap:14px; }
.cass { position:relative; aspect-ratio:1.6; background:#0d0d0f; border-radius:8px; box-shadow:inset 0 0 0 2px #2b2b30; padding:9% 7%; }
.cass__label { background:#f8f4ea; color:#1d1d1d; border-radius:3px; padding:8px 12px 10px; font-family:"Caveat",cursive; line-height:1.05; }
.cass__label .t { font-size:1.55em; display:block; }
.cass__label .s { font-size:1.4em; color:#d9480f; display:block; }
.cass__label .d { font-size:1.15em; color:#555; display:block; }
.cass__win { display:flex; justify-content:space-around; align-items:center; margin-top:9%; height:30%; background:#26262b; border-radius:30px; }
.cass .reel { width:22%; aspect-ratio:1; border-radius:50%; background:repeating-conic-gradient(#ddd 0 20deg,#555 20deg 60deg); box-shadow:0 0 0 4px #3a3a40; animation:spin 2.4s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
.clam__meta { font-family:var(--ui); color:#e9ecef; font-size:.85em; }
.clam__meta h3 { margin:0 0 4px; font:700 1.25em/1.2 var(--ui); color:#fff; }
.clam__meta p { margin:0 0 6px; color:#adb5bd; }
.clam__btns { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
.clam__btns a, .clam__btns button { font:600 .85em/1 var(--ui); padding:11px 14px; border-radius:999px; border:0; cursor:pointer; text-decoration:none; }
.clam__btns a { background:#ffd43b; color:#1b1b1b; }
.clam__btns button { background:#343a40; color:#fff; }
/* phones: the open case always fits inside the screen; poster and cassette scale with the screen height */
@media (max-width:560px) {
  #vhs { max-width:94vw; max-height:calc(100vh - 20px); max-height:calc(100dvh - 20px); }
  .clam { grid-template-columns:1fr; padding:12px; gap:10px; max-height:calc(100vh - 20px); max-height:calc(100dvh - 20px); overflow-y:auto; box-sizing:border-box; }
  .clam__cover { height:min(36vh, 84vw); height:min(36dvh, 84vw); width:auto; max-width:100%; margin:0 auto; }
  .clam__tape { gap:8px; }
  .cass { width:min(100%, 22vh * 1.6); width:min(100%, 22dvh * 1.6); margin:0 auto; padding:6%; box-sizing:border-box; }
  .cass__label { padding:5px 10px 6px; } .cass__label .t { font-size:1.3em; } .cass__label .s { font-size:1.15em; } .cass__label .d { font-size:1em; }
  .cass__win { margin-top:6%; }
  .clam__meta { font-size:.8em; } .clam__meta h3 { font-size:1.12em; }
  .clam__btns { margin-top:6px; } .clam__btns a, .clam__btns button { padding:9px 12px; }
}
@media (prefers-reduced-motion: reduce) { .clam, .clam__cover, .cass .reel { animation:none; } .case { transition:none; } }

/* store animations */
.store { position:relative; }
.store::after { content:""; position:absolute; top:0; bottom:0; left:-40%; width:30%; background:linear-gradient(100deg,transparent,rgba(255,255,255,.07),transparent); transform:skewX(-14deg); animation:sweep 7s ease-in-out infinite; pointer-events:none; }
@keyframes sweep { 0%,55% { left:-40%; } 100% { left:130%; } }
.store__neon span { animation:neon 6s infinite; }
.store__neon span:nth-child(3n) { animation-delay:-2.2s; } .store__neon span:nth-child(5n) { animation:neon2 4.3s infinite; }
@keyframes neon { 0%,18%,22%,62%,64%,100% { opacity:1; } 20%,63% { opacity:.25; text-shadow:none; } }
@keyframes neon2 { 0%,40%,44%,100% { opacity:1; } 42% { opacity:.2; text-shadow:none; } }
.store .case { opacity:0; transform:translateY(26px); }
.store.lit .case { animation:slidein .55s cubic-bezier(.3,.7,.2,1) forwards; animation-delay:calc(var(--i,0) * 70ms); }
@keyframes slidein { to { opacity:1; transform:none; } }
.store.lit .case.settled { animation:none; opacity:1; transform:none; }
.store.lit .case.settled:hover, .store.lit .case.settled:focus-visible { transform:translateY(-12px) rotate(-1deg); }
.store.lit .case.settled.out { transform:translateY(-60px) !important; opacity:0; }
.case.peek { animation:peek 1.2s ease-in-out !important; }
@keyframes peek { 30% { transform:translateY(-16px) rotate(-2deg); } 60% { transform:translateY(-6px) rotate(1deg); } }
.store__light { position:absolute; top:6px; width:60px; height:8px; border-radius:4px; background:#fff3bf; box-shadow:0 0 18px 6px rgba(255,243,191,.35); }
@media (prefers-reduced-motion: reduce) { .store .case { opacity:1; transform:none; } .store.lit .case { animation:none; } .store::after, .store__neon span { animation:none; } }
/* the rack: walnut back panel, solid oak shelves and side posts */
.px .store { --wood-back:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='700'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.12 0.004' numOctaves='5' seed='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .16  0 0 0 0 .08  0 0 0 0 .03  2.2 0 0 0 -0.75'/%3E%3C/filter%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.3600 0.0160' numOctaves='2' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1  0 0 0 0 .05  0 0 0 0 .02  1.4 0 0 0 -0.45'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%233b2415'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23w%29'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23f%29' opacity='.7'/%3E%3C/svg%3E"); --wood-shelf:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='40'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.003 0.35' numOctaves='5' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .16  0 0 0 0 .08  0 0 0 0 .03  3.2 0 0 0 -1.1'/%3E%3C/filter%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.0090 1.4000' numOctaves='2' seed='9' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1  0 0 0 0 .05  0 0 0 0 .02  2.2 0 0 0 -0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%238a5a34'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23w%29'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23f%29' opacity='.7'/%3E%3C/svg%3E"); --wood-top:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='20'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.003 0.5' numOctaves='5' seed='9' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .16  0 0 0 0 .08  0 0 0 0 .03  3 0 0 0 -1.05'/%3E%3C/filter%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.0090 2.0000' numOctaves='2' seed='14' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1  0 0 0 0 .05  0 0 0 0 .02  2 0 0 0 -0.7'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%23a06c40'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23w%29'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23f%29' opacity='.7'/%3E%3C/svg%3E"); --wood-post:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='900'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.3 0.003' numOctaves='5' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .16  0 0 0 0 .08  0 0 0 0 .03  3.2 0 0 0 -1.1'/%3E%3C/filter%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.9000 0.0120' numOctaves='2' seed='12' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1  0 0 0 0 .05  0 0 0 0 .02  2.2 0 0 0 -0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%236a4226'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23w%29'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23f%29' opacity='.7'/%3E%3C/svg%3E");
  max-width:none; font-size:15px; line-height:1.5; padding:24px 40px 30px; border-radius:2px;
  background:
    linear-gradient(90deg, rgba(0,0,0,.55), transparent 9%, transparent 91%, rgba(0,0,0,.55)),
    radial-gradient(ellipse 30% 42% at 26% 0%, rgba(255,222,160,.28), transparent 72%),
    radial-gradient(ellipse 30% 42% at 74% 0%, rgba(255,222,160,.28), transparent 72%),
    linear-gradient(rgba(0,0,0,.05), rgba(0,0,0,.45)),
    repeating-linear-gradient(90deg, transparent 0 111px, rgba(0,0,0,.55) 111px 112px, rgba(255,255,255,.05) 112px 113px),
    var(--wood-back);
  background-size:auto, auto, auto, auto, auto, 300px 700px;
  box-shadow:0 0 0 1px #1a0f08, 0 30px 50px -30px rgba(0,0,0,.7); }
.px .store::before, .px .store::after { content:""; position:absolute; top:0; bottom:0; left:0; width:20px; height:auto; transform:none; animation:none; z-index:2; pointer-events:none;
  background:linear-gradient(90deg, rgba(255,235,200,.22), transparent 30%, transparent 70%, rgba(0,0,0,.45)), var(--wood-post); background-size:auto, 40px 900px;
  box-shadow:3px 0 6px rgba(0,0,0,.55), inset 0 0 0 1px rgba(0,0,0,.35); }
.px .store::after { left:auto; right:0; box-shadow:-3px 0 6px rgba(0,0,0,.55), inset 0 0 0 1px rgba(0,0,0,.35); }
.px .store__light { top:0; width:110px; height:4px; border-radius:0 0 3px 3px; background:#fff6d8; box-shadow:0 0 14px 4px rgba(255,236,190,.45), 0 0 50px 14px rgba(255,220,160,.18); }
.px .store__neon { font-family:var(--ui); }
.px .spines { gap:2px; padding:18px 10px 0; position:relative; z-index:1; }
.px .case { box-shadow:inset 2px 0 3px -1px rgba(255,255,255,.6), inset -4px 0 5px -2px rgba(0,0,0,.45), 6px 2px 8px -2px rgba(0,0,0,.7), 0 2px 1px rgba(0,0,0,.6); }
.px .case::before { content:""; position:absolute; inset:0 auto 0 10%; width:9%; background:linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent); pointer-events:none; z-index:1; }
.px .board { position:relative; z-index:1; height:26px; margin:0 -20px; border-radius:0 0 2px 2px;
  background:linear-gradient(rgba(255,240,210,.18), rgba(0,0,0,.1) 26%, rgba(0,0,0,.0) 30%, rgba(255,240,215,.22) 31%, rgba(255,240,215,.04) 36%, rgba(0,0,0,.28) 100%) 0 0 / 100% 100%,
    var(--wood-top) 0 0 / 900px 8px no-repeat, var(--wood-shelf) 0 8px / 900px 40px;
  background-repeat:no-repeat, repeat-x, repeat-x;
  box-shadow:0 1px 0 rgba(0,0,0,.6), 0 12px 16px -6px rgba(0,0,0,.85); }
.px .board::after { content:""; position:absolute; left:0; right:0; top:100%; height:22px; background:linear-gradient(rgba(0,0,0,.5), transparent); pointer-events:none; }
.px .shelfset__tag { position:relative; z-index:1; margin:0 0 4px 4px; padding:7px 12px 6px; background:linear-gradient(#fbfaf6, #ecebe5); color:#1d1d1d; border:0; border-radius:1px; font:700 .64em/1 var(--ui); letter-spacing:.18em;
  box-shadow:0 0 0 2px #151515, 0 0 0 3px rgba(255,255,255,.12), 0 6px 10px rgba(0,0,0,.55); transform:none; }
.px .shelfset__tag small { color:#555; opacity:1; }
.px .store__hint { position:relative; z-index:1; font-family:var(--ui); color:#c9bba6; text-shadow:0 1px 2px rgba(0,0,0,.8); }
/* the cassette plays the trailer */
.px .cass.can .cass__label { display:flex; align-items:center; justify-content:center; min-height:3.2em; }
.px .cass.can .cass__label .t { font-family:var(--ui); font-size:1.9em; font-weight:800; letter-spacing:-.035em; line-height:1; color:#141414; }
.px .cass.can { cursor:pointer; transition:transform .2s; }
.px .cass.can:hover { transform:translateY(-3px); }
.px .cass.can:focus { outline:none; }
.px .cass.can:focus-visible { outline:3px solid #ffd43b; outline-offset:3px; }
.px .cass__play { position:absolute; right:7%; bottom:7%; padding:5px 9px; border-radius:999px; background:#ffd43b; color:#1b1b1b; font:700 11px/1 var(--ui); letter-spacing:.04em; box-shadow:0 2px 6px rgba(0,0,0,.5); }
.px .cass .reel { animation-play-state:paused; }
.px .clam.rolling .cass .reel { animation-play-state:running; animation-duration:1.1s; }
.px .clam__screen { display:none; position:relative; grid-column:1 / -1; aspect-ratio:16/9; background:#000; border-radius:4px; overflow:hidden; }
.px .clam__screen > * { position:absolute; inset:0; width:100%; height:100%; border:0; }
.px .clam__screen p { display:flex; align-items:center; justify-content:center; margin:0; padding:20px; color:#ddd; font:500 .95rem/1.5 var(--ui); text-align:center; }
.px .clam__screen p a { color:#ffd43b; }
.px .clam.rolling .clam__screen { display:block; }
.px .clam.rolling .clam__cover { display:none; }
.px .clam.rolling .clam__tape { grid-column:1 / -1; flex-direction:row; align-items:center; }
.px .clam.rolling .cass { flex:0 0 min(250px, 46%); aspect-ratio:auto; padding:14px 16px 16px; }
.px .clam.rolling .cass__win { margin-top:12px; height:38px; }
.px .clam.rolling .cass__label { font-size:.92em; }
.px .clam.rolling .cass__play { display:none; }
.px #vhs .clam__meta, .px #vhs .clam__meta h3 { font-family:var(--ui); }
.px .clam__btns button { font:600 .85em/1 var(--ui); padding:11px 14px; border-radius:999px; background:#343a40; color:#fff; }
.px .clam__btns button:focus { outline:none; } .px .clam__btns button:focus-visible { outline:2px solid #ffd43b; outline-offset:2px; }
@media (max-width:560px) { .px .clam.rolling .clam__tape { flex-direction:column; align-items:stretch; } .px .clam.rolling .cass { flex:none; width:100%; } }

/* the dog that follows you down the page */
.px-first { padding-top:1rem; }
.px-dog { position:fixed; z-index:60; left:0; top:-200px; width:102px; height:78px; image-rendering:pixelated; image-rendering:crisp-edges; cursor:pointer; transition:left .1s linear; }
/* the study */
.px-room { margin:4.5rem 0 0; }
.px-room canvas { margin:0 auto; cursor:pointer; }
.px .px-room figcaption { display:flex; justify-content:space-between; width:100%; margin:10px 0 0; padding:0; font:inherit; }
.px-room, .px-club { display:block; }
.px-room figcaption .px-pix { white-space:nowrap; }
@media (max-width:520px) { .px-room figcaption .px-pix { font-size:10px; letter-spacing:.04em; } }

/* football */
.px-clubs { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; margin-top:1.4em; }
.px-club { margin:0; }
.px-club canvas { width:100%; cursor:pointer; }
.px-club p { margin:10px 0 0; font-size:1rem; color:var(--mut); }
.px-club p a { color:var(--ink); }

/* music */
.px-deck { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:26px; align-items:center; margin-top:1.4em; }
.px-deck canvas { width:100%; cursor:pointer; }
.px-now { margin:0 0 14px !important; font-size:1.02rem; line-height:1.45; }
.px-now small { display:block; margin-bottom:8px; }
.px button.px-btn { display:inline-flex; align-items:center; gap:10px; padding:9px 14px; font-family:var(--pix); font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:var(--ink); box-shadow:0 -2px 0 0 var(--ink), 0 2px 0 0 var(--ink), -2px 0 0 0 var(--ink), 2px 0 0 0 var(--ink); }
.px button.px-btn:hover, .px .px-deck.on button.px-btn { background:var(--ink); color:var(--bg); }
.px-hold { position:fixed; right:0; bottom:0; width:200px; height:200px; overflow:hidden; opacity:0; pointer-events:none; z-index:-1; }
.px-hold > * { position:absolute; inset:0; width:100%; height:100%; border:0; }
.px .px-out { font-size:.9rem; color:var(--mut); margin-top:10px; }

/* rabbit */
.px-burrow { margin-top:1.2em; }
.px-burrow canvas { margin:0 auto; cursor:pointer; }

/* reach */
.px-reach { margin:5rem 3px 0; padding:30px 28px; text-align:center; box-shadow:0 -3px 0 0 var(--ink), 0 3px 0 0 var(--ink), -3px 0 0 0 var(--ink), 3px 0 0 0 var(--ink); }
.px .px-reach p { margin:0 auto; max-width:30em; font-size:1.2rem; line-height:1.6; }
.please { font-style:italic; font-weight:500; color:var(--acc); text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:5px; }

/* section index */
.px-nav { position:fixed; left:50%; bottom:16px; z-index:50; display:flex; gap:2px; padding:7px 8px; transform:translateX(-50%); background:var(--bg); box-shadow:0 -2px 0 0 var(--rule), 0 2px 0 0 var(--rule), -2px 0 0 0 var(--rule), 2px 0 0 0 var(--rule); transition:opacity .3s, transform .3s; }
.px .px-nav a { padding:5px 8px; font-family:var(--pix); font-size:12px; line-height:1; letter-spacing:.06em; text-transform:uppercase; color:var(--mut); text-decoration:none; white-space:nowrap; transition:none; }
.px .px-nav a:hover { color:var(--ink); }
.px .px-nav a.on { background:var(--ink); color:var(--bg); }
.px-nav.away { opacity:0; pointer-events:none; transform:translate(-50%, 10px); }


@media (max-width:700px) {
  .px { padding-left:4px; padding-right:4px; font-size:1.06rem; }
  .px h1 { font-size:2rem; }
  .px-deck { grid-template-columns:1fr; gap:18px; }
}
@media (max-width:520px) {
  .px-clubs { grid-template-columns:1fr; }
  .px-nav { bottom:10px; padding:5px; }
  .px .px-nav a { padding:5px 6px; font-size:10px; letter-spacing:.02em; }
}

</style>
<div class="px-park">{% include park.html top=true %}</div>
<div class="px">
<section class="px-s px-first" id="films">
<h2><span class="px-pix">01</span>Films</h2>
<p>My film collection as a corner video store, synced every day from <a href="https://letterboxd.com/{{ lbuser }}/" target="_blank" rel="noopener">my Letterboxd</a>.</p>
<div class="store">
<span class="store__light" style="left:18%" aria-hidden="true"></span><span class="store__light" style="right:18%" aria-hidden="true"></span>
<p class="store__neon" aria-label="Sagnik's video">{% assign nl = "Sagnik's video" | split: "" %}{% for ch in nl %}<span aria-hidden="true">{{ ch }}</span>{% endfor %}</p>
<section class="shelfset shelfset--picks" aria-label="Staff picks: my top 4 films">
<p class="shelfset__tag">Staff picks<small>my all-time top 4</small></p>
<div class="spines">
{% for f in lb.favourites limit:4 %}{% include fun-case.html f=f fav=true i=forloop.index %}{% endfor %}
</div>
<div class="board"></div>
</section>
<section class="shelfset" aria-label="My last 10 watches">
<p class="shelfset__tag">Just returned<small>my last 10 watches, newest first</small></p>
<div class="spines">
{% for f in lb.films limit:10 %}{% include fun-case.html f=f fav=false i=forloop.index %}{% endfor %}
</div>
<div class="board"></div>
</section>
<p class="store__hint">Synced from Letterboxd every morning. Pull any case off the shelf to open it; staff picks play their trailer.</p>
</div>
</section>
<section class="px-s" id="football">
<h2><span class="px-pix">02</span>Football</h2>
<p>I love football. Arsenal is the club I chose; East Bengal is the club I was born into.</p>
<div class="px-clubs">
<figure class="px-club"><canvas id="px-afc" role="img" aria-label="A pixel gold cannon on Arsenal red. Click to fire."></canvas><p><a href="https://en.wikipedia.org/wiki/Arsenal_F.C." target="_blank" rel="noopener">Arsenal</a>, my chosen club</p></figure>
<figure class="px-club"><canvas id="px-ebfc" role="img" aria-label="A pixel ilish on East Bengal red and gold. Click to make it swim."></canvas><p><a href="https://en.wikipedia.org/wiki/East_Bengal_FC" target="_blank" rel="noopener">East Bengal</a>, the family heritage club</p></figure>
</div>
</section>
<section class="px-s" id="music">
<h2><span class="px-pix">03</span>Music</h2>
<p>Songs I keep coming back to. Press play.</p>
<div class="px-deck">
<canvas id="px-tt" role="img" aria-label="A pixel record player"></canvas>
<div>
<p class="px-now"><small class="px-pix">Now on the deck</small><span id="px-song">{% if songs and songs.size > 0 %}{{ songs[0].title | escape }}{% else %}Records arriving soon{% endif %}</span></p>
<button type="button" class="px-btn" id="px-play" aria-label="Play">&#9654; Play</button>
<p class="px-out" hidden></p>
</div>
<ul hidden id="px-songs">{% for s in songs %}<li data-id="{{ s.id }}" data-cover="{% if s.cover %}{{ s.cover | prepend: base_path }}{% endif %}">{{ s.title | escape }}</li>{% endfor %}</ul>
<div class="px-hold" aria-hidden="true"><div id="px-yt"></div></div>
</div>
</section>
<section class="px-s" id="rabbit-holes">
<h2><span class="px-pix">04</span>Rabbit holes</h2>
<p>I love going down rabbit holes of history trivia and music on YouTube, and I try to keep up with current affairs and politics.</p>
<div class="px-burrow"><canvas id="px-rabbit" role="img" aria-label="A pixel rabbit hopping into its hole. Click to call it out."></canvas></div>
</section>
<div class="px-reach"><p>If you would like to talk about movies, football, music or anything fun, <span class="please">please</span> reach out. Let’s be friends!</p></div>
<figure class="px-room">
<canvas id="px-room" role="img" aria-label="A pixel drawing of a PhD student coding late at a desk, with a table lamp, a cup of coffee and a small puppy sitting by their leg."></canvas>
<figcaption><span class="px-pix">Most evenings</span><span class="px-pix" id="px-roomtap">click the lamp or the puppy</span></figcaption>
</figure>
<canvas class="px-dog" id="px-dog" width="34" height="26" title="Click me" aria-hidden="true"></canvas>
<nav class="px-nav" aria-label="Sections"><a href="#films">films</a><a href="#football">football</a><a href="#music">music</a><a href="#rabbit-holes">rabbit holes</a></nav>
<dialog id="vhs" aria-label="Open tape">
<div class="clam">
<div class="clam__screen" id="vhs-screen"></div>
<div class="clam__cover" id="vhs-cover"></div>
<div class="clam__tape">
<div class="cass" id="vhs-cass">
<div class="cass__label"><span class="t" id="vhs-lt"></span><span class="s" id="vhs-ls"></span><span class="d" id="vhs-ld"></span></div>
<div class="cass__win"><span class="reel"></span><span class="reel"></span></div>
<span class="cass__play" id="vhs-pl" hidden>&#9654; Play trailer</span>
</div>
<div class="clam__meta">
<h3 id="vhs-t"></h3>
<p id="vhs-m"></p>
<div class="clam__btns"><a id="vhs-a" href="#" target="_blank" rel="noopener">View on Letterboxd</a><button type="button" id="vhs-x" autofocus>Put it back</button></div>
</div>
</div>
</div>
</dialog>
</div>
<script src="{{ base_path }}/assets/js/fun-pixel.js" defer></script>
