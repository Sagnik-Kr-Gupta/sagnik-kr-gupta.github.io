---
permalink: /fun/
title: ""
author_profile: true
footer_scene: park
---
{% include base_path %}
{% assign lb = site.data.letterboxd %}
{% assign lbuser = site.letterboxd_username %}
{% assign songs = site.data.songs %}

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Merriweather:wght@400;700;900&family=Caveat:wght@500;600;700&display=swap" rel="stylesheet">

<style>
.fn { --ink:#1b2430; --acc:#0f6b66; --red:#a02a3a; --rule:rgba(20,30,45,0.18); --mut:#55626f; --paper:#fbf9f4; --head:"Merriweather",Georgia,serif; --text:"Lora",Georgia,serif; --ui:"Inter",system-ui,sans-serif; color:var(--ink); }
@media (prefers-color-scheme: dark) { .fn { --ink:#eef2f6; --acc:#6fd6c9; --red:#f4a3b0; --rule:rgba(255,255,255,0.18); --mut:#aab6c3; --paper:#1b2129; } }
html[data-theme="dark"] .fn { --ink:#eef2f6; --acc:#6fd6c9; --red:#f4a3b0; --rule:rgba(255,255,255,0.18); --mut:#aab6c3; --paper:#1b2129; }
.fn .kicker { font-family:var(--ui); font-size:.72em; letter-spacing:.16em; text-transform:uppercase; color:var(--red); font-weight:700; margin:0 0 .5em; }
.fn .lede { font-family:var(--text); font-size:1.05em; line-height:1.7; }
.fn h2 { display:flex; align-items:baseline; gap:14px; margin:2.6em 0 1em; padding-bottom:.55em; font:700 1.02em/1.2 var(--head); letter-spacing:.14em; text-transform:uppercase; border-bottom:1px solid var(--rule); }
.fn h2 small { font:italic 400 1.05em/1 var(--text); letter-spacing:0; text-transform:none; color:var(--red); }
.fn .note { font-family:var(--ui); font-size:.8em; color:var(--mut); margin:-.3em 0 1.4em; }
.fn .note a { color:var(--acc); }
.fn .credit { font-family:var(--ui); font-size:.72em; color:var(--mut); margin-top:1em; }

/* layout: main column + right rail; the left sidebar scrolls with the page here so the park never covers it */
body:has(.fn) #main { max-width:1500px; }
body:has(.fn) .page { padding-right:3%; }
@media (min-width:57.8125em) { body:has(.fn) .sidebar { position:sticky; top:36px; } }
.fn { display:grid; grid-template-columns:minmax(0,1fr); gap:32px; }
@media (min-width:1100px) { .fn { grid-template-columns:minmax(0,1fr) 340px; gap:40px; } }
@media (min-width:1300px) { .fn { grid-template-columns:minmax(0,1fr) 420px; gap:48px; } }
@media (min-width:1100px) { .fn-rail { align-self:stretch; } .fn-rail > .tt { position:sticky; top:90px; } }
.fn-main, .fn-rail { min-width:0; }
@media (max-width:1099px) { .fn-rail { max-width:360px; } }

/* opening */
.fn-hero { padding:6px 0 0; }
.fn .fn-title { margin:0 0 .35em; font:900 clamp(1.9rem,3.6vw,2.6rem)/1.08 var(--head); letter-spacing:-.01em; color:var(--ink); }
.fn .fn-title em { font-family:var(--text); font-weight:400; color:var(--red); }
.reach { margin:3em 0 1em; padding:8px; border:1px solid #b8923e; border-radius:2px; background:var(--paper); box-shadow:0 16px 30px -22px rgba(0,0,0,.45); }
.reach__in { padding:26px 28px 24px; border:3px double #b8923e; text-align:center; }
.fn .reach__in p { margin:0 auto; max-width:34em; font:1.15em/1.6 var(--text); color:var(--ink); }
.please { font-style:italic; font-weight:700; font-size:1.25em; color:var(--red); text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:5px; }
.fn .reach__go { margin:0; display:flex; gap:12px; justify-content:center; flex-wrap:wrap; font:600 .82em/1 var(--ui); }
.fn .reach__go a { display:inline-block; padding:10px 18px; border:1px solid var(--ink); border-radius:2px; color:var(--ink); text-decoration:none; letter-spacing:.06em; text-transform:uppercase; transition:background .2s,color .2s; }
.fn .reach__go a:hover { background:var(--ink); color:var(--paper); }

/* football: club roundels */
.clubs { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:28px; margin:.8em 0 .4em; }
@media (max-width:640px) { .clubs { grid-template-columns:1fr; } }
.club { position:relative; display:block; margin:0; min-width:0; width:100%; text-align:center; }
.club__stage { display:block; width:min(230px,100%); margin:0 auto; padding:0; border:0; background:none; cursor:pointer; border-radius:50%; }
.club__stage:focus-visible { outline:2px solid var(--acc); outline-offset:6px; }
.club__stage svg { display:block; width:100%; height:auto; overflow:visible; filter:drop-shadow(0 10px 14px rgba(0,0,0,.28)); transition:transform .25s; }
.club__stage:hover svg { transform:translateY(-3px); }
.club figcaption { margin-top:12px; }
.fn .club figcaption b { display:block; font:700 1.08rem/1.2 var(--head); color:var(--ink); }
.fn .club figcaption a, .fn .club__info h3 a { color:inherit; text-decoration:underline; text-decoration-color:rgba(160,42,58,.45); text-underline-offset:3px; }
.fn .club figcaption a:hover, .fn .club__info h3 a:hover { color:var(--red); }
.fn .club figcaption span { display:block; font:italic 1rem/1.3 var(--text); color:var(--red); }
.club__info { position:relative; margin:0 auto; width:min(280px,96%); max-height:0; overflow:hidden; padding:0 16px; text-align:left; background:#fbf9f4; color:#1b2430; border:1px solid transparent; border-top:3px solid transparent; border-radius:3px; font-family:var(--ui);
  opacity:0; transform:translateY(16px); transition:max-height .3s, opacity .2s, transform .3s, padding .3s; }
.club--afc { --k:#db0007; } .club--ebfc { --k:#c8102e; }
.club.show .club__info { max-height:260px; margin-top:12px; padding:14px 16px 12px; opacity:1; transform:none; border-color:rgba(20,30,45,.14); border-top-color:var(--k); box-shadow:0 14px 28px -18px rgba(0,0,0,.5);
  transition:max-height .5s .9s, padding .4s .9s, opacity .45s 1s, transform .55s 1s cubic-bezier(.2,.8,.2,1.2); }
.fn .club__info h3 { margin:0; font:700 1rem/1.2 var(--head); color:#1b2430; }
.fn .club__info p { margin:.2em 0 .6em; font:italic .86rem/1.3 var(--text); color:#a02a3a; }
.fn .club__info dl { display:grid; grid-template-columns:auto 1fr; gap:3px 12px; margin:0; font:.78rem/1.35 var(--ui); }
.fn .club__info dt, .fn .club__info dd { margin:0; padding:0; font-size:1em; line-height:1.35; float:none; width:auto; }
.fn .club__info dt { color:#66717c; font-weight:500; } .fn .club__info dd { color:#1b2430; }
.club__x { position:absolute; top:6px; right:8px; border:0; background:none; font-size:16px; line-height:1; color:#66717c; cursor:pointer; padding:4px; }
.fn .clubs__hint { margin:.6em 0 0; text-align:center; font:.78em/1.4 var(--ui); color:var(--mut); }
/* cannon fires */
.afc-gun { transform-box:view-box; }
.club--afc.fire .afc-gun { animation:recoil .6s ease-out; }
.club--afc.fire .afc-disc { animation:jolt .45s ease-out; }
.club--afc.fire .afc-wheel { animation:wheel .6s ease-out; }
@keyframes recoil { 0% { transform:translate(0,0); } 15% { transform:translate(-14px,1px); } 100% { transform:translate(0,0); } }
@keyframes jolt { 0%,100% { transform:none; } 20% { transform:translate(2px,-1px) rotate(.6deg); } 40% { transform:translate(-2px,1px) rotate(-.6deg); } }
@keyframes wheel { 15% { transform:rotate(-50deg); } 100% { transform:rotate(0); } }
.afc-wheel { transform-box:fill-box; transform-origin:50% 50%; }
.afc-disc { transform-box:view-box; transform-origin:120px 120px; }
.afc-flash, .afc-smoke circle { opacity:0; transform-box:fill-box; transform-origin:50% 50%; }
.club--afc.fire .afc-flash { animation:flash .42s ease-out; }
.club--afc.fire .afc-smoke circle { animation:smoke 1.8s ease-out; }
.club--afc.fire .afc-smoke circle:nth-child(2) { animation-delay:.07s; } .club--afc.fire .afc-smoke circle:nth-child(3) { animation-delay:.14s; } .club--afc.fire .afc-smoke circle:nth-child(4) { animation-delay:.22s; }
@keyframes flash { 0% { opacity:1; transform:scale(.3); } 45% { opacity:1; transform:scale(1.3); } 100% { opacity:0; transform:scale(1.7); } }
@keyframes smoke { 0% { opacity:0; transform:scale(.3); } 15% { opacity:.85; } 100% { opacity:0; transform:translate(16px,-24px) scale(2.4); } }
.afc-ball { opacity:0; }
/* hilsa leaps */
.eb-fish { transform-box:view-box; transform-origin:120px 130px; }
.eb-bob { animation:fbob 3s ease-in-out infinite; transform-box:fill-box; transform-origin:50% 50%; }
.eb-tail { transform-box:fill-box; transform-origin:100% 50%; animation:tail 1s ease-in-out infinite alternate; }
.club--ebfc.swim .eb-fish { animation:leap 1.5s cubic-bezier(.45,.05,.4,1); }
.club--ebfc.swim .eb-tail { animation-duration:.16s; }
.eb-splash { opacity:0; transform-box:fill-box; transform-origin:50% 100%; }
.club--ebfc.swim .eb-splash { animation:splash .7s .95s ease-out; }
.eb-ring { opacity:0; transform-box:fill-box; transform-origin:50% 50%; }
.club--ebfc.swim .eb-ring { animation:ring 1s 1s ease-out; }
@keyframes fbob { 50% { transform:translateY(-4px) rotate(-1.5deg); } }
@keyframes tail { from { transform:skewY(-8deg); } to { transform:skewY(8deg); } }
@keyframes leap { 0% { transform:none; } 18% { transform:translate(-14px,10px) rotate(8deg); } 45% { transform:translate(10px,-92px) rotate(-38deg); } 60% { transform:translate(30px,-104px) rotate(0deg); } 78% { transform:translate(36px,-40px) rotate(40deg); } 88% { transform:translate(10px,8px) rotate(14deg); } 100% { transform:none; } }
@keyframes splash { 0% { opacity:0; transform:scale(.2); } 30% { opacity:1; } 100% { opacity:0; transform:scale(1.3) translateY(-6px); } }
@keyframes ring { 0% { opacity:.9; transform:scale(.3); } 100% { opacity:0; transform:scale(1.6); } }
@media (prefers-reduced-motion: reduce) { .eb-bob, .eb-tail { animation:none !important; } }

/* turntable with a picture disc */
.tt { position:relative; font-family:var(--ui); }
.tt__btn { display:block; width:100%; padding:0; border:0; background:none; cursor:pointer; }
.tt__btn:focus-visible { outline:2px solid var(--acc); outline-offset:4px; border-radius:8px; }
.tt svg { display:block; width:100%; height:auto; overflow:visible; filter:drop-shadow(0 18px 22px rgba(30,18,8,.38)); }
.t-spin { transform-box:view-box; transform-origin:138px 142px; }
.tt.playing .t-spin { animation:spin 1.8s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
.t-arm { transform-box:view-box; transform-origin:284px 48px; transform:rotate(-26deg); transition:transform 1.1s cubic-bezier(.3,.7,.2,1); }
.tt.playing .t-arm { transform:rotate(0deg); }
.t-led { fill:#3a1414; } .tt.playing .t-led { fill:#ff4d3d; filter:drop-shadow(0 0 3px #ff4d3d); }
.tt__plate { display:flex; align-items:center; gap:10px; margin:8px auto 0; width:94%; padding:7px 10px; border-radius:4px; background:linear-gradient(180deg,#eceff1,#c4c9cd 55%,#9ea4a9); box-shadow:inset 0 1px 0 rgba(255,255,255,.8), 0 2px 4px rgba(0,0,0,.3); color:#22282e; }
.tt__plate button { flex:0 0 auto; width:32px; height:32px; border-radius:50%; border:1px solid #6b7177; cursor:pointer; color:#22282e; font-size:.8em; background:radial-gradient(circle at 35% 30%,#fff,#cfd3d6 55%,#8a9096); box-shadow:0 1px 2px rgba(0,0,0,.4); }
.fn .tt__now { margin:0; min-width:0; font:italic 600 .8em/1.25 var(--text); color:#22282e; text-align:left; }
.deck__hold { position:fixed; right:0; bottom:0; width:200px; height:200px; overflow:hidden; opacity:0; pointer-events:none; z-index:-1; }
.deck__hold > * { position:absolute; inset:0; width:100%; height:100%; border:0; }
.deck__yt iframe { width:100%; height:100%; display:block; }
.fn .deck__out { margin:8px 0 0; font:.78em/1.45 var(--ui); color:var(--mut); text-align:center; }
@media (prefers-reduced-motion: reduce) { .tt.playing .t-spin { animation:none; } }


/* video store: two shelves of tall DVD spines */
.fn { max-width:100%; min-width:0; }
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
.fn .store__hint { margin:14px 0 0; text-align:center; font:500 .78em/1.4 var(--ui); color:#adb5bd; }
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
.reel { width:22%; aspect-ratio:1; border-radius:50%; background:repeating-conic-gradient(#ddd 0 20deg,#555 20deg 60deg); box-shadow:0 0 0 4px #3a3a40; animation:spin 2.4s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
.clam__meta { font-family:var(--ui); color:#e9ecef; font-size:.85em; }
.clam__meta h3 { margin:0 0 4px; font:700 1.25em/1.2 var(--ui); color:#fff; }
.clam__meta p { margin:0 0 6px; color:#adb5bd; }
.clam__btns { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
.clam__btns a, .clam__btns button { font:600 .85em/1 var(--ui); padding:11px 14px; border-radius:999px; border:0; cursor:pointer; text-decoration:none; }
.clam__btns a { background:#ffd43b; color:#1b1b1b; }
.clam__btns button { background:#343a40; color:#fff; }
.credit { font-family:var(--ui); font-size:.72em; color:var(--mut); margin-top:1em; }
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
@media (prefers-reduced-motion: reduce) { .clam, .clam__cover, .reel { animation:none; } .case { transition:none; } }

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
/* rabbit holes */
.burrow { margin:.4em 0 1em; }
/* rabbit: hops in, finds a carrot, munches it, does a happy binky, dives into the burrow, then peeks out */
.burrow__run { display:block; width:100%; height:auto; max-height:118px; overflow:visible; color:var(--ink); }
.burrow__run g { transform-box:fill-box; }
.rb-go { transform-origin:50% 100%; animation:rbgo 13.0s linear infinite; opacity:0; }
.rb-head { transform-origin:20% 80%; animation:rbhead 13.0s linear infinite; }
.rb-tail { transform-origin:50% 50%; animation:rbtail .5s ease-in-out infinite alternate; }
.rb-carrot { transform-origin:100% 50%; animation:rbcarrot 13.0s linear infinite; }
.rb-heart { transform-origin:50% 100%; opacity:0; animation:rbheart 13.0s ease-out infinite; }
.rb-dust circle { transform-origin:50% 50%; opacity:0; animation:rbdust 13.0s ease-out infinite; }
.rb-dust circle:nth-child(2) { animation-name:rbdust2; } .rb-dust circle:nth-child(3) { animation-name:rbdust3; }
.rb-peek { transform:translateY(44px); animation:rbpeek 13.0s ease-in-out infinite; }
.rb-blink { transform-origin:50% 50%; animation:rbblink 13.0s linear infinite; }
.rb-pears { transform-origin:50% 100%; animation:rbpears 13.0s ease-in-out infinite; }
@keyframes rbgo {
  0.00% { transform:translate(-40px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  1.32% { transform:translate(-20px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  2.92% { transform:translate(0px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  4.24% { transform:translate(20px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  5.85% { transform:translate(40px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  7.16% { transform:translate(61px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  8.77% { transform:translate(81px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  10.08% { transform:translate(101px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  11.69% { transform:translate(121px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  13.01% { transform:translate(141px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  14.62% { transform:translate(161px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  15.93% { transform:translate(181px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  17.54% { transform:translate(202px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  18.85% { transform:translate(222px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  20.46% { transform:translate(242px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  21.78% { transform:translate(262px,-13px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  23.38% { transform:translate(282px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  24.31% { transform:translate(282px,0px) rotate(0deg) scale(1,1); opacity:1; animation-timing-function:linear; }
  38.46% { transform:translate(282px,0px) rotate(0deg) scale(1.15,0.82); opacity:1; animation-timing-function:ease-out; }
  40.15% { transform:translate(286px,-30px) rotate(-24deg) scale(0.95,1.06); opacity:1; animation-timing-function:ease-in-out; }
  41.69% { transform:translate(292px,-26px) rotate(22deg) scale(1,1); opacity:1; animation-timing-function:ease-in; }
  43.23% { transform:translate(296px,0px) rotate(0deg) scale(1.14,0.84); opacity:1; animation-timing-function:ease-out; }
  44.15% { transform:translate(296px,0px) rotate(0deg) scale(1,1); opacity:1; animation-timing-function:linear; }
  44.15% { transform:translate(296px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  45.33% { transform:translate(315px,-15px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  46.77% { transform:translate(333px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  47.95% { transform:translate(352px,-15px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  49.38% { transform:translate(370px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  50.56% { transform:translate(389px,-15px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  52.00% { transform:translate(408px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  53.18% { transform:translate(426px,-15px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  54.62% { transform:translate(445px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  55.79% { transform:translate(463px,-15px) rotate(-6deg) scale(0.94,1.08); opacity:1; animation-timing-function:ease-in; }
  57.23% { transform:translate(482px,0px) rotate(0deg) scale(1.12,0.86); opacity:1; animation-timing-function:ease-out; }
  57.69% { transform:translate(482px,0px) rotate(0deg) scale(1.2,0.78); opacity:1; animation-timing-function:ease-out; }
  60.31% { transform:translate(512px,-28px) rotate(35deg) scale(0.9,1.1); opacity:1; animation-timing-function:ease-in; }
  62.31% { transform:translate(536px,6px) rotate(88deg) scale(0.7,0.7); opacity:1; animation-timing-function:ease-in; }
  62.92% { transform:translate(540px,14px) rotate(95deg) scale(0.45,0.45); opacity:0; animation-timing-function:linear; }
  99.92% { transform:translate(540px,14px) rotate(95deg) scale(0.45,0.45); opacity:0; animation-timing-function:linear; }
  100.00% { transform:translate(-40px,0px) rotate(0deg) scale(1.12,0.86); opacity:0; animation-timing-function:linear; }
}
@keyframes rbhead { 0%,24.62% { transform:rotate(0deg); } 25.69% { transform:rotate(14deg); } 26.77% { transform:rotate(2deg); } 27.85% { transform:rotate(14deg); } 28.92% { transform:rotate(2deg); } 30.00% { transform:rotate(14deg); } 31.08% { transform:rotate(2deg); } 32.15% { transform:rotate(14deg); } 33.23% { transform:rotate(2deg); } 34.31% { transform:rotate(14deg); } 35.38% { transform:rotate(2deg); } 36.46% { transform:rotate(14deg); } 37.54% { transform:rotate(2deg); } 38.08%,100% { transform:rotate(0deg); } }
@keyframes rbtail { from { transform:scale(1); } to { transform:scale(1.25,.85); } }
@keyframes rbcarrot { 0%,25.00% { transform:scaleX(1); opacity:1; } 28.46% { transform:scaleX(.75); } 31.92% { transform:scaleX(.5); } 35.38% { transform:scaleX(.22); opacity:1; } 37.69%,93.85% { transform:scaleX(0); opacity:0; } 98.46%,100% { transform:scaleX(1); opacity:1; } }
@keyframes rbheart { 0%,35.00% { opacity:0; transform:translateY(0) scale(.4); } 37.31% { opacity:1; transform:translateY(-8px) scale(1); } 47.69% { opacity:0; transform:translateY(-30px) scale(1.15); } 100% { opacity:0; } }
@keyframes rbdust { 0%,62.31% { opacity:0; transform:translate(0,0) scale(.3); } 63.31% { opacity:.8; } 68.31%,100% { opacity:0; transform:translate(-16px,-12px) scale(1.4); } }
@keyframes rbdust2 { 0%,62.31% { opacity:0; transform:translate(0,0) scale(.3); } 63.31% { opacity:.8; } 68.31%,100% { opacity:0; transform:translate(2px,-18px) scale(1.5); } }
@keyframes rbdust3 { 0%,62.31% { opacity:0; transform:translate(0,0) scale(.3); } 63.31% { opacity:.8; } 68.31%,100% { opacity:0; transform:translate(16px,-11px) scale(1.3); } }
@keyframes rbpeek { 0%,70.62% { transform:translateY(44px); } 73.31% { transform:translateY(10px); } 77.54% { transform:translateY(10px); } 79.85%,88.31% { transform:translateY(-5px); } 90.62%,100% { transform:translateY(44px); } }
@keyframes rbblink { 0%,82.92% { transform:scaleY(1); } 83.38% { transform:scaleY(.1); } 83.85%,85.62% { transform:scaleY(1); } 86.00% { transform:scaleY(.1); } 86.46%,100% { transform:scaleY(1); } }
@keyframes rbpears { 0%,73.69% { transform:rotate(0); } 74.85% { transform:rotate(-12deg); } 76.00% { transform:rotate(10deg); } 77.15%,100% { transform:rotate(0); } }
@media (prefers-reduced-motion: reduce) { .burrow__run * { animation:none !important; } .rb-go { opacity:1; transform:translate(282px,0); } .rb-heart, .rb-dust circle { opacity:0; } }
</style>

<div class="fn">
<div class="fn-main">
<header class="fn-hero">
  <p class="kicker">Off the clock</p>
  <h1 class="fn-title">Football, films <em>and</em> rabbit holes</h1>
  <p class="lede">Outside research, I love football, movies and falling down rabbit holes.</p>
</header>

<h2 id="movies">Movies</h2>
<p class="note">My film collection as a corner video store, synced every day from {% if lbuser and lbuser != "" %}<a href="https://letterboxd.com/{{ lbuser }}/">my Letterboxd</a>{% else %}Letterboxd{% endif %}.</p>

<div class="store">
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
  <p class="store__hint">Synced from Letterboxd every morning. Pull any case off the shelf to open it.</p>
</div>
{% if lb.tmdb %}<p class="credit">Alternative posters from TMDB. This site uses the TMDB API but is not endorsed or certified by TMDB.</p>{% endif %}

<h2 id="football">Football</h2>
<p class="lede">I love football. Arsenal is the club I chose; East Bengal is the club I was born into.</p>
<div class="clubs">
  <figure class="club club--afc">
    <button type="button" class="club__stage" aria-label="Fire the cannon: about Arsenal" aria-expanded="false">
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <defs>
          <radialGradient id="afc-red" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f0222c"/><stop offset=".6" stop-color="#d30a14"/><stop offset="1" stop-color="#94000b"/></radialGradient>
          <linearGradient id="afc-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e3a3"/><stop offset=".35" stop-color="#d9b65e"/><stop offset=".7" stop-color="#b48a35"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
          <linearGradient id="afc-gold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c477"/><stop offset="1" stop-color="#9c7428"/></linearGradient>
          <radialGradient id="afc-fl"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd25a"/><stop offset=".7" stop-color="#ff7a1a" stop-opacity=".7"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
          <radialGradient id="afc-sm"><stop offset="0" stop-color="#f4f4ef" stop-opacity=".95"/><stop offset=".6" stop-color="#d0d0ca" stop-opacity=".55"/><stop offset="1" stop-color="#c0c0b8" stop-opacity="0"/></radialGradient>
          <radialGradient id="afc-ballg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e2e2e2"/><stop offset="1" stop-color="#8c8c8c"/></radialGradient>
        </defs>
        <g class="afc-disc">
          <circle cx="120" cy="120" r="114" fill="#b8923e"/>
          <circle cx="120" cy="120" r="109" fill="url(#afc-red)"/>
          <circle cx="120" cy="120" r="100" fill="none" stroke="#e3c477" stroke-width="1.4" opacity=".8"/>
          <path d="M36 92 A90 90 0 0 1 204 92" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="10"/>
          <g class="afc-gun" stroke="#6e4e16" stroke-width="1.6" stroke-linejoin="round">
            <path d="M74 140 L36 170 L44 176 L84 150 Z" fill="url(#afc-gold2)"/>
            <path d="M66 136 L160 126 L170 146 L80 156 Z" fill="url(#afc-gold2)"/>
            <path d="M84 146 L162 138" fill="none" opacity=".6"/>
            <circle cx="48" cy="116" r="8" fill="url(#afc-gold)"/>
            <path d="M54 110 h12 v12 h-12 z" fill="url(#afc-gold)"/>
            <path d="M66 99 Q58 116 66 133 L82 133 L82 99 Z" fill="url(#afc-gold)"/>
            <path d="M82 101 L180 108 L180 124 L82 131 Z" fill="url(#afc-gold)"/>
            <path d="M82 98 h8 v36 h-8 z M118 102.5 h5 v27 h-5 z M152 105.5 h5 v21 h-5 z" fill="url(#afc-gold2)"/>
            <path d="M176 106 L196 101 Q201 116 196 131 L176 126 Z" fill="url(#afc-gold)"/>
            <ellipse cx="197" cy="116" rx="3" ry="14" fill="#3a2608"/>
            <path d="M100 101 q7 -10 14 0 M130 104 q6 -9 12 0" fill="none" stroke-width="2.4"/>
            <path d="M90 108 L176 113" stroke="#fff6d8" stroke-opacity=".65" stroke-width="2" fill="none"/>
            <g class="afc-wheel"><circle cx="122" cy="152" r="24" fill="none" stroke="url(#afc-gold)" stroke-width="7"/><circle cx="122" cy="152" r="24" fill="none" stroke="#6e4e16" stroke-width="1"/>
              <path d="M122 132 V172 M102 152 H142 M108 138 L136 166 M136 138 L108 166" stroke="url(#afc-gold2)" stroke-width="3.4"/>
              <circle cx="122" cy="152" r="6.5" fill="url(#afc-gold)"/></g>
          </g>
        </g>
        <circle class="afc-flash" cx="204" cy="116" r="20" fill="url(#afc-fl)"/>
        <g class="afc-smoke" fill="url(#afc-sm)"><circle cx="206" cy="114" r="12"/><circle cx="216" cy="106" r="10"/><circle cx="200" cy="104" r="9"/><circle cx="212" cy="124" r="8"/></g>
        <g class="afc-ball">
          <g><circle r="8" fill="url(#afc-ballg)" stroke="#555" stroke-width=".5"/><path d="M0 -3 L2.9 -.9 L1.8 2.5 L-1.8 2.5 L-2.9 -.9 Z M-7.5 -2.6 L-5 -1.4 L-5.6 1.8 L-7.8 1.4 Z M7.5 -2.6 L5 -1.4 L5.6 1.8 L7.8 1.4 Z M-2.3 7.6 L0 5.7 L2.3 7.6 Z M-2.6 -7.6 L0 -6.2 L2.6 -7.6 Z" fill="#222"/>
            <animateTransform class="afc-spin" attributeName="transform" type="rotate" from="0" to="900" dur="1.1s" begin="indefinite"/></g>
          <animateMotion class="afc-fly" dur="1.1s" begin="indefinite" path="M198 116 Q260 40 330 86" fill="freeze"/>
        </g>
      </svg>
    </button>
    <figcaption><b><a href="https://en.wikipedia.org/wiki/Arsenal_F.C." target="_blank" rel="noopener">Arsenal</a></b><span>my chosen club</span></figcaption>
    <div class="club__info" role="note">
      <button type="button" class="club__x" aria-label="Close">&times;</button>
      <h3><a href="https://en.wikipedia.org/wiki/Arsenal_F.C." target="_blank" rel="noopener">Arsenal</a></h3>
      <p>My chosen club &middot; The Gunners, North London</p>
      <dl><dt>Home</dt><dd>Emirates Stadium</dd><dt>Founded</dt><dd>1886</dd><dt>Big one</dt><dd>the North London derby</dd></dl>
    </div>
  </figure>

  <figure class="club club--ebfc">
    <button type="button" class="club__stage" aria-label="Make the hilsa leap: about East Bengal" aria-expanded="false">
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <defs>
          <clipPath id="eb-disc"><circle cx="120" cy="120" r="109"/></clipPath>
          <linearGradient id="eb-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3243c"/><stop offset="1" stop-color="#a50c22"/></linearGradient>
          <linearGradient id="eb-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd24a"/><stop offset="1" stop-color="#e0a10a"/></linearGradient>
          <linearGradient id="eb-body" gradientUnits="userSpaceOnUse" x1="0" y1="96" x2="0" y2="160"><stop offset="0" stop-color="#4c5a76"/><stop offset=".3" stop-color="#8fa0b8"/><stop offset=".55" stop-color="#e9eef3"/><stop offset=".8" stop-color="#f7f1e2"/><stop offset="1" stop-color="#c3cbd4"/></linearGradient>
          <linearGradient id="eb-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".2" stop-color="#b08cff" stop-opacity="0"/><stop offset=".45" stop-color="#b08cff" stop-opacity=".3"/><stop offset=".65" stop-color="#ffd68c" stop-opacity=".25"/><stop offset=".9" stop-color="#78dcff" stop-opacity="0"/></linearGradient>
          <pattern id="eb-scale" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 Q3.5 -.5 7 5" fill="none" stroke="#1b2430" stroke-opacity=".22" stroke-width=".6"/></pattern>
          <clipPath id="eb-clip"><path d="M58 128 C76 102 118 92 160 96 C184 98 200 110 208 122 C210 126 209 129 206 132 C196 144 178 156 150 158 C114 161 78 152 58 128 Z"/></clipPath>
        </defs>
        <circle cx="120" cy="120" r="114" fill="#7a1020"/>
        <g clip-path="url(#eb-disc)">
          <rect x="0" y="0" width="240" height="120" fill="url(#eb-red)"/>
          <rect x="0" y="120" width="240" height="120" fill="url(#eb-gold)"/>
        </g>
        <circle cx="120" cy="120" r="100" fill="none" stroke="#fff3c4" stroke-width="1.2" opacity=".7"/>
        <ellipse class="eb-ring" cx="146" cy="178" rx="26" ry="5" fill="none" stroke="#fff3c4" stroke-width="1.6"/>
        <g class="eb-splash" fill="#fff3c4"><path d="M132 178 q-6 -14 -2 -22 q2 10 6 22z"/><path d="M146 178 q0 -18 4 -26 q0 14 0 26z"/><path d="M160 178 q8 -12 6 -20 q-4 10 -10 20z"/><circle cx="138" cy="150" r="2"/><circle cx="156" cy="146" r="1.8"/></g>
        <g class="eb-fish"><g class="eb-bob" stroke="#1b2430" stroke-width="1.4" stroke-linejoin="round">
          <path class="eb-tail" d="M62 128 L34 102 Q28 98 30 106 L44 128 L30 150 Q28 158 34 154 Z" fill="#aab5c3"/>
          <path d="M138 97 L148 76 L160 97 Z" fill="#aab5c3"/><path d="M143 95 L149 80 M150 96 L152 81" stroke-width=".8"/>
          <path d="M96 154 L88 166 L110 157 Z M126 158 L120 170 L138 158 Z" fill="#aab5c3"/>
          <path d="M58 128 C76 102 118 92 160 96 C184 98 200 110 208 122 C210 126 209 129 206 132 C196 144 178 156 150 158 C114 161 78 152 58 128 Z" fill="url(#eb-body)"/>
          <g clip-path="url(#eb-clip)" stroke="none">
            <rect x="50" y="90" width="170" height="75" fill="url(#eb-scale)"/>
            <rect x="50" y="90" width="170" height="75" fill="url(#eb-sheen)"/>
            <circle cx="172" cy="114" r="5" fill="#1b2430" opacity=".8"/><circle cx="162" cy="116" r="3.2" fill="#1b2430" opacity=".5"/><circle cx="153" cy="118" r="2.4" fill="#1b2430" opacity=".3"/>
          </g>
          <path d="M186 106 Q176 126 188 148" fill="none" stroke-width="1.2"/>
          <path d="M70 126 C110 114 160 112 204 124" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
          <path d="M184 138 L168 148 L188 142" fill="#aab5c3" stroke-width="1"/>
          <circle cx="196" cy="119" r="4.6" fill="#f3e7b8"/><circle cx="196.6" cy="119" r="2.4" fill="#111" stroke="none"/><circle cx="195.6" cy="118" r=".8" fill="#fff" stroke="none"/>
          <path d="M208 126 L201 128" stroke-width="1.2"/>
        </g></g>
      </svg>
    </button>
    <figcaption><b><a href="https://en.wikipedia.org/wiki/East_Bengal_FC" target="_blank" rel="noopener">East Bengal</a></b><span>the family heritage club</span></figcaption>
    <div class="club__info" role="note">
      <button type="button" class="club__x" aria-label="Close">&times;</button>
      <h3><a href="https://en.wikipedia.org/wiki/East_Bengal_FC" target="_blank" rel="noopener">East Bengal</a></h3>
      <p>The family heritage club &middot; Lal-Holud, the red and gold, Kolkata</p>
      <dl><dt>Home</dt><dd>Salt Lake Stadium</dd><dt>Founded</dt><dd>1920</dd><dt>Big one</dt><dd>the Kolkata derby</dd></dl>
    </div>
  </figure>
</div>
<p class="clubs__hint">Click the cannon or the ilish.</p>

<h2 id="rabbit-holes">Rabbit holes</h2>
<p class="lede">I love going down rabbit holes of history trivia and music on YouTube, and I try to keep up with current affairs and politics.</p>
<div class="burrow">
  <svg class="burrow__run" viewBox="0 0 600 112" aria-hidden="true">
    <defs><clipPath id="rb-clip"><rect x="500" y="40" width="80" height="57"/></clipPath></defs>
    <path d="M0 96 H600" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/>
    <g fill="#5fae3b"><path d="M60 96 l3 -9 l3 9z M66 96 l3 -6 l2 6z"/><path d="M210 96 l3 -8 l3 8z M216 96 l2 -5 l3 5z"/><path d="M380 96 l3 -9 l3 9z M386 96 l3 -6 l2 6z"/><path d="M590 96 l2 -7 l3 7z"/></g>
    <g class="rb-carrot"><path d="M300 93.5 Q306 87.5 318 88.5 Q320.5 91.5 318 95 Q306 97.5 300 93.5Z" fill="#f08c28"/><path d="M305 92 l3 .4 M310 90.5 l2.5 .3" stroke="#c4661a" stroke-width=".7"/><path d="M318 90 q6 -6 9 -8 M318.5 91.5 q7 -2 10 -1 M318 89.5 q2 -7 1 -10" stroke="#3f9a3a" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>
    <g class="rb-heart"><path d="M318 52 c-3 -4 -9 -2 -7 3 l7 6 l7 -6 c2 -5 -4 -7 -7 -3z" fill="#e8577a"/></g>
    <ellipse cx="540" cy="96" rx="38" ry="10" fill="#8a6240"/>
    <ellipse cx="540" cy="96" rx="30" ry="7.5" fill="#24160c"/>
    <g clip-path="url(#rb-clip)"><g class="rb-peek">
      <g class="rb-pears"><ellipse cx="534" cy="76" rx="3.4" ry="11" fill="#9c8670" transform="rotate(-10 534 76)"/><ellipse cx="534" cy="77" rx="1.6" ry="8" fill="#c9a99a" transform="rotate(-10 534 77)"/><ellipse cx="546" cy="76" rx="3.4" ry="11" fill="#9c8670" transform="rotate(10 546 76)"/><ellipse cx="546" cy="77" rx="1.6" ry="8" fill="#c9a99a" transform="rotate(10 546 77)"/></g>
      <ellipse cx="540" cy="94" rx="9.5" ry="8.5" fill="#9c8670"/>
      <g class="rb-blink"><circle cx="536.5" cy="91.5" r="1.5" fill="#1b1b1b"/><circle cx="543.5" cy="91.5" r="1.5" fill="#1b1b1b"/></g>
      <circle cx="540" cy="95.5" r="1.3" fill="#e8879c"/>
    </g></g>
    <g transform="translate(0 96)"><g class="rb-go">
      <g class="rb-tail"><circle cx="-14" cy="-12" r="4.6" fill="#efe9df"/></g>
      <ellipse cx="0" cy="-10" rx="15" ry="10" fill="#9c8670"/>
      <ellipse cx="-4" cy="-1.5" rx="7.5" ry="3" fill="#7f6b57"/><ellipse cx="9" cy="-1.5" rx="4" ry="2.4" fill="#7f6b57"/>
      <g class="rb-head">
        <ellipse cx="10" cy="-36" rx="3.4" ry="11" fill="#9c8670" transform="rotate(-14 10 -36)"/><ellipse cx="10" cy="-35" rx="1.6" ry="8" fill="#c9a99a" transform="rotate(-14 10 -35)"/>
        <ellipse cx="17" cy="-35" rx="3.4" ry="11" fill="#9c8670" transform="rotate(8 17 -35)"/><ellipse cx="17" cy="-34" rx="1.6" ry="8" fill="#c9a99a" transform="rotate(8 17 -34)"/>
        <circle cx="13" cy="-21" r="8.5" fill="#9c8670"/>
        <circle cx="16.5" cy="-22.5" r="1.5" fill="#1b1b1b"/><circle cx="17" cy="-23" r=".5" fill="#fff"/>
        <circle cx="21.3" cy="-19" r="1.4" fill="#e8879c"/>
        <path d="M21 -18.5 l7 -1.5 M21 -18 l7 1.5" stroke="#5b4a3c" stroke-width=".5"/>
      </g>
    </g></g>
    <path d="M502 96 a38 10 0 0 0 76 0 a30 7.5 0 0 1 -60 0z" fill="#6b4a2f"/>
    <g class="rb-dust" fill="#b89a74"><circle cx="530" cy="90" r="4"/><circle cx="540" cy="88" r="4.5"/><circle cx="550" cy="90" r="4"/></g>
  </svg>
</div>

<section class="reach" aria-label="Get in touch"><div class="reach__in">
  <p>If you would like to talk about movies, football, music or anything fun, <span class="please">please</span> reach out. Let&rsquo;s be friends!</p>
</div></section>

</div>

<aside class="fn-rail" aria-label="On the turntable: songs I love">
  {% assign cover = songs[0].cover %}
  <section class="tt{% unless songs and songs.size > 0 %} tt--empty{% endunless %}">
    <ol class="deck__list" hidden>{% for x in songs %}<li data-id="{{ x.id }}" data-cover="{% if x.cover %}{{ base_path }}{{ x.cover }}{% endif %}">{{ x.title | escape }}</li>{% endfor %}</ol>
    <button type="button" class="tt__btn" aria-label="Play or pause the record">
      <svg viewBox="0 0 320 290" aria-hidden="true">
        <defs>
          <linearGradient id="t-walnut" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a26"/><stop offset=".5" stop-color="#5e361b"/><stop offset="1" stop-color="#3f2210"/></linearGradient>
          <pattern id="t-grain" width="80" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(4)"><path d="M0 3.5 Q20 1 40 3.5 T80 3.5" fill="none" stroke="#000" stroke-opacity=".13" stroke-width=".9"/></pattern>
          <linearGradient id="t-alu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ecee"/><stop offset=".5" stop-color="#b9bfc4"/><stop offset="1" stop-color="#8e959b"/></linearGradient>
          <linearGradient id="t-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d8d8d"/><stop offset=".45" stop-color="#f4f4f4"/><stop offset="1" stop-color="#777"/></linearGradient>
          <radialGradient id="t-knob" cx=".4" cy=".35"><stop offset="0" stop-color="#fafafa"/><stop offset=".6" stop-color="#a9aeb3"/><stop offset="1" stop-color="#5d6368"/></radialGradient>
          <clipPath id="t-disc"><circle cx="138" cy="142" r="56"/></clipPath>
          <radialGradient id="t-vig"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
        </defs>
        <rect x="4" y="6" width="312" height="278" rx="12" fill="url(#t-walnut)"/>
        <rect x="4" y="6" width="312" height="278" rx="12" fill="url(#t-grain)"/>
        <rect x="4.5" y="6.5" width="311" height="277" rx="11.5" fill="none" stroke="#fff" stroke-opacity=".14"/>
        <rect x="14" y="16" width="292" height="258" rx="6" fill="#1c1c1e"/>
        <rect x="14" y="16" width="292" height="258" rx="6" fill="none" stroke="#000" stroke-opacity=".6"/>
        <circle cx="138" cy="142" r="116" fill="url(#t-alu)"/>
        <circle cx="138" cy="142" r="116" fill="none" stroke="#555" stroke-width="1"/>
        <g class="t-spin">
          <circle cx="138" cy="142" r="113" fill="none" stroke="#444" stroke-width="3" stroke-dasharray="2 3.2" opacity=".55"/>
          <circle cx="138" cy="142" r="107" fill="#111"/>
          <g transform="translate(138 142)" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width=".6"><circle r="103"/><circle r="99"/><circle r="95"/><circle r="91"/><circle r="87"/><circle r="83"/><circle r="79"/><circle r="75"/><circle r="71"/><circle r="67"/><circle r="63"/></g>
          <g transform="translate(138 142)" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".5"><circle r="101"/><circle r="97"/><circle r="93"/><circle r="89"/><circle r="85"/><circle r="81"/><circle r="77"/><circle r="73"/><circle r="69"/><circle r="65"/></g>
          <circle cx="138" cy="142" r="60" fill="#0a0a0a"/>
          <g clip-path="url(#t-disc)">
            <image href="{{ base_path }}{{ cover }}" x="82" y="86" width="112" height="112" preserveAspectRatio="xMidYMid slice" class="t-art"/>
            <circle cx="138" cy="142" r="56" fill="url(#t-vig)"/>
          </g>
          <circle cx="138" cy="142" r="56" fill="none" stroke="#e9dcc0" stroke-opacity=".5" stroke-width="1"/>
          <circle cx="138" cy="142" r="9" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/>
          <circle cx="138" cy="142" r="5" fill="#9ea4a9"/>
          <circle cx="138" cy="142" r="106" fill="none" stroke="#0b0b0b" stroke-width="2"/>
        </g>
        <path d="M138 142 L232 70 A106 106 0 0 1 242 100 Z M138 142 L44 214 A106 106 0 0 1 34 184 Z" fill="#fff" opacity=".09"/>
        <circle cx="138" cy="142" r="3.6" fill="url(#t-knob)"/><circle cx="137" cy="141" r="1.2" fill="#fff" opacity=".8"/>
        <g class="t-arm">
          <rect x="280" y="18" width="14" height="20" rx="3" fill="url(#t-metal)" transform="rotate(28 287 28)"/>
          <circle cx="284" cy="48" r="15" fill="url(#t-knob)"/><circle cx="284" cy="48" r="7" fill="#2a2a2a"/><circle cx="284" cy="48" r="3" fill="url(#t-knob)"/>
          <path d="M284 48 C278 108 252 150 214 182" fill="none" stroke="url(#t-metal)" stroke-width="4.5" stroke-linecap="round"/>
          <g transform="rotate(48 206 190)"><rect x="196" y="182" width="22" height="13" rx="2" fill="#2b2b2b"/><rect x="199" y="185" width="9" height="7" fill="#c8102e"/><path d="M218 186 l6 0" stroke="#bbb" stroke-width="2"/></g>
        </g>
        <circle cx="300" cy="150" r="6" fill="#2a2a2a"/><path d="M296 150 h8" stroke="#666" stroke-width="2"/>
        <circle cx="40" cy="250" r="12" fill="url(#t-knob)"/><circle cx="40" cy="250" r="6" fill="none" stroke="#555" stroke-width="1"/>
        <circle class="t-led" cx="64" cy="250" r="3"/>
        <text x="74" y="253" font-family="Inter, system-ui, sans-serif" font-size="8" font-weight="600" fill="#9a9a9a" letter-spacing="1">33&#8531;</text>
        <text x="300" y="268" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="7" font-weight="700" fill="#7a7a7a" letter-spacing="2">STEREO</text>
      </svg>
    </button>
    <div class="tt__plate">
      <button type="button" class="tt__play" aria-label="Play">&#9654;</button>
      <p class="tt__now" aria-live="polite">{% if songs and songs.size > 0 %}{{ songs[0].title | escape }}{% else %}Records arriving soon{% endif %}</p>
    </div>
    <div class="deck__hold" aria-hidden="true"><div class="deck__yt"></div></div>
    <p class="deck__out" hidden></p>
  </section>
</aside>


<dialog id="vhs" aria-label="Open tape">
  <div class="clam">
    <div class="clam__cover" id="vhs-cover"></div>
    <div class="clam__tape">
      <div class="cass" aria-hidden="true">
        <div class="cass__label"><span class="t" id="vhs-lt"></span><span class="s" id="vhs-ls"></span><span class="d" id="vhs-ld"></span></div>
        <div class="cass__win"><span class="reel"></span><span class="reel"></span></div>
      </div>
      <div class="clam__meta">
        <h3 id="vhs-t"></h3>
        <p id="vhs-m"></p>
        <div class="clam__btns"><a id="vhs-a" href="#">View on Letterboxd</a><button type="button" id="vhs-x">Put it back</button></div>
      </div>
    </div>
  </div>
</dialog>
</div>

<script>
(function () {
  function lines(words, n) {
    var total = words.join(' ').length, out = [], cur = [], target = total / n;
    words.forEach(function (w) {
      var len = cur.join(' ').length;
      if (cur.length && out.length < n - 1 && len + w.length / 2 > target) { out.push(cur.join(' ')); cur = []; }
      cur.push(w);
    });
    out.push(cur.join(' '));
    return out;
  }
  function fit(c) {
    var body = c.querySelector('.case__body'), t = c.querySelector('.case__t'), d = c.querySelector('.case__d');
    var title = c.dataset.title; if (!body || !t || !title) return;
    var dir = c.dataset.dir, yr = c.dataset.year, words = title.split(/\s+/);
    var W = body.clientWidth * 0.86, H = body.clientHeight * 0.97, best = null;
    d.textContent = dir ? 'By ' + dir : yr;
    var f2 = Math.max(9, Math.round(W * 0.16)); c.style.setProperty('--fd', f2 + 'px');
    while (d.offsetHeight > H && f2 > 7) { f2 -= .5; c.style.setProperty('--fd', f2 + 'px'); }
    for (var n = 1; n <= Math.min(4, words.length); n++) {
      var ls = lines(words, n);
      t.textContent = '';
      ls.forEach(function (l, i) { if (i) t.appendChild(document.createElement('br')); t.appendChild(document.createTextNode(l)); });
      var lo = 6, hi = 64;
      while (hi - lo > .5) { var m = (lo + hi) / 2; c.style.setProperty('--fs', m + 'px'); if (t.offsetHeight <= H && t.offsetWidth + d.offsetWidth <= W) lo = m; else hi = m; }
      if (!best || lo > best.fs * 1.12) best = { fs: lo, ls: ls };
    }
    t.textContent = '';
    best.ls.forEach(function (l, i) { if (i) t.appendChild(document.createElement('br')); t.appendChild(document.createTextNode(l)); });
    c.style.setProperty('--fs', best.fs + 'px');
  }
  function fitAll() { document.querySelectorAll('.case').forEach(fit); }
  fitAll(); addEventListener('load', fitAll);
  if (document.fonts) { document.fonts.ready.then(fitAll); document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', fitAll); if (document.fonts.load) document.fonts.load('800 30px Inter').then(fitAll); }
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fitAll, 150); });
})();
(function () {
  var dlg = document.getElementById('vhs'); if (!dlg || !dlg.showModal) return;
  var $ = function (id) { return document.getElementById(id); };
  var last = null;
  function open(b) {
    var d = b.dataset, cov = $('vhs-cover');
    cov.style.setProperty('--c', getComputedStyle(b).getPropertyValue('--c'));
    cov.textContent = '';
    if (d.cover) { var im = document.createElement('img'); im.src = d.cover; im.alt = 'Cover of ' + d.title; im.referrerPolicy = 'no-referrer'; cov.appendChild(im); }
    else { var g = document.createElement('div'); g.className = 'gen'; g.textContent = d.title; cov.appendChild(g); }
    $('vhs-lt').textContent = d.title;
    $('vhs-ls').textContent = (d.stars || (d.date ? 'unrated' : 'staff pick')) + (d.liked === 'true' ? '  \u2665' : '');
    $('vhs-ld').textContent = d.date ? 'watched ' + d.date + (d.rewatch === 'true' ? ' (rewatch)' : '') : (d.note || 'one of my favourites');
    $('vhs-t').textContent = d.title + (d.year ? ' (' + d.year + ')' : '');
    var bits = [];
    if (d.stars) { bits.push('My rating ' + d.stars); }
    if (d.liked === 'true') { bits.push(d.date ? 'Liked' : 'One of my all-time top 4'); }
    if (d.date) { bits.push('Watched ' + d.date); }
    if (d.note) { bits.push(d.note); }
    $('vhs-m').textContent = bits.join(' \u00b7 ');
    $('vhs-a').href = d.link || '#';
    last = b; b.classList.add('out');
    setTimeout(function () { dlg.showModal(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220);
  }
  document.querySelectorAll('.case').forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  $('vhs-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
  dlg.addEventListener('close', function () { if (last) { last.classList.remove('out'); last.focus(); } });
})();
(function () {
  var store = document.querySelector('.store'); if (!store) return;
  store.querySelectorAll('.case').forEach(function (c, i) { c.style.setProperty('--i', i); c.addEventListener('animationend', function (e) { if (e.animationName === 'slidein') c.classList.add('settled'); }); });
  function lit() { store.classList.add('lit'); }
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { lit(); io.disconnect(); } }); }, { threshold: .15 }); io.observe(store); } else lit();
  var picks = store.querySelectorAll('.shelfset--picks .case');
  setInterval(function () { if (!picks.length || document.hidden) return; var c = picks[Math.floor(Math.random() * picks.length)]; if (!c.classList.contains('settled')) return; c.classList.add('peek'); setTimeout(function () { c.classList.remove('peek'); }, 1300); }, 4200);
})();
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.club').forEach(function (club) {
    var stage = club.querySelector('.club__stage'), timer = null;
    function show(on) { club.classList.toggle('show', on); stage.setAttribute('aria-expanded', on ? 'true' : 'false'); clearTimeout(timer); if (on) timer = setTimeout(function () { show(false); }, 9000); }
    function play() {
      if (still) return;
      if (club.classList.contains('club--afc')) {
        club.classList.remove('fire'); void club.offsetWidth; club.classList.add('fire');
        var ball = club.querySelector('.afc-ball'), fly = club.querySelector('.afc-fly'), spin = club.querySelector('.afc-spin');
        if (fly && fly.beginElement) { ball.style.opacity = 1; fly.beginElement(); spin.beginElement(); setTimeout(function () { ball.style.opacity = 0; }, 1050); }
      } else {
        club.classList.remove('swim'); void club.offsetWidth; club.classList.add('swim');
      }
    }
    stage.addEventListener('click', function () { play(); show(true); });
    club.querySelector('.club__x').addEventListener('click', function () { show(false); });
  });
})();
(function () {
  var deck = document.querySelector('.tt'); if (!deck) return;
  var songs = [].map.call(deck.querySelectorAll('.deck__list li'), function (li) { return { id: li.getAttribute('data-id'), t: li.textContent, c: li.getAttribute('data-cover') || 'https://i.ytimg.com/vi/' + li.getAttribute('data-id') + '/hqdefault.jpg' }; });
  var now = deck.querySelector('.tt__now'), play = deck.querySelector('.tt__play'), art = deck.querySelector('.t-art');
  function cover() { if (art) art.setAttribute('href', songs[i].c); }
  if (!songs.length) return;
  var i = 0, player = null, ready = false, want = false, on = false;
  window.__ytLoad = window.__ytLoad || function (cb) {
    if (window.YT && window.YT.Player) return cb();
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prev) prev(); cb(); };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) { var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); }
  };
  function setPlaying(p) { on = p; deck.classList.toggle('playing', p); play.innerHTML = p ? '&#10074;&#10074;' : '&#9654;'; play.setAttribute('aria-label', p ? 'Pause' : 'Play'); }
  function offsite(msg) {
    var out = deck.querySelector('.deck__out'); out.hidden = false; out.textContent = msg || '';
    if (!msg) { out.appendChild(document.createTextNode('This song only plays on YouTube itself: ')); var a = document.createElement('a'); a.href = 'https://www.youtube.com/watch?v=' + songs[i].id; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'listen there \u2197'; out.appendChild(a); }
  }
  function build() {
    if (location.protocol === 'file:') return;
    __ytLoad(function () {
      player = new YT.Player(deck.querySelector('.deck__yt'), { host: 'https://www.youtube-nocookie.com', videoId: songs[i].id, width: 200, height: 200, playerVars: { autoplay: 0, playsinline: 1, rel: 0, controls: 0 },
        events: { onReady: function () { ready = true; player.unMute(); player.setVolume(85); if (want) player.playVideo(); },
          onStateChange: function (e) { if (e.data === 1) setPlaying(true); else if (e.data === 2) setPlaying(false); else if (e.data === 0) { if (songs.length > 1) { i = (i + 1) % songs.length; now.textContent = songs[i].t; cover(); player.loadVideoById(songs[i].id); } else setPlaying(false); } },
          onError: function () { setPlaying(false); songs[i].bad = true; if (songs.every(function (x) { return x.bad; })) offsite(); else { do { i = (i + 1) % songs.length; } while (songs[i].bad); now.textContent = songs[i].t; cover(); player.loadVideoById(songs[i].id); } } } });
    });
  }
  function toggle() {
    if (location.protocol === 'file:') { setPlaying(!on); offsite('The song plays when the page is opened from the web, not as a file.'); return; }
    if (on) { setPlaying(false); if (ready) player.pauseVideo(); want = false; return; }
    setPlaying(true); want = true; if (ready) player.playVideo(); else if (!player) build();
  }
  play.addEventListener('click', toggle);
  deck.querySelector('.tt__btn').addEventListener('click', toggle);
  build();
})();
</script>
