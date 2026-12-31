@font-face{font-family:'Noto Sans Arabic';font-style:normal;font-weight:400;font-display:swap;src:url(fonts/sf-font-0.woff2) format('woff2')}
@font-face{font-family:'Noto Sans Arabic';font-style:normal;font-weight:600;font-display:swap;src:url(fonts/sf-font-1.woff2) format('woff2')}
@font-face{font-family:'Noto Sans Arabic';font-style:normal;font-weight:700;font-display:swap;src:url(fonts/sf-font-2.woff2) format('woff2')}
@font-face{font-family:'Noto Kufi Arabic';font-style:normal;font-weight:700;font-display:swap;src:url(fonts/sf-font-3.woff2) format('woff2')}
/* ==========================================================================
   ملف السلامة — واجهة المنتج
   ========================================================================== */
:root{
  --ink:#0B1B2C; --ink-2:#13293E; --muted:#64758A; --muted-2:#8C9AAC;
  --paper:#FFFDF9; --cream:#F8F4EC; --cream-2:#F3EDE1;
  --line:#E6DECD; --line-2:#F0E9DC;
  --gold:#C9A55E; --gold-2:#EBD3A0; --gold-3:#A67C33; --gold-soft:#FBF4E4;
  --navy-950:#050F1B; --navy-900:#071624; --navy-800:#0B2138; --navy-700:#12314E;
  --ok:#137A5B; --ok-soft:#E7F5EF; --bad:#B34A3C; --bad-soft:#FBEEEB;
  --r-lg:24px; --r-md:14px; --r-sm:10px;
  --shadow-card:0 46px 90px -52px rgba(2,10,20,.9), 0 1px 0 rgba(255,255,255,.7) inset;
  --shadow-soft:0 18px 40px -28px rgba(9,24,40,.45);
  --ease:cubic-bezier(.22,.61,.36,1);
  --font-text:"Noto Sans Arabic","Segoe UI",Tahoma,Arial,sans-serif;
  --font-disp:"Noto Kufi Arabic","Segoe UI",Tahoma,Arial,sans-serif;
}
*{box-sizing:border-box}
[hidden]{display:none !important}
html,body{margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{
  font-family:var(--font-text);
  color:var(--ink);
  background:var(--navy-950);
  min-height:100vh;
  -webkit-font-smoothing:antialiased;
  text-rendering:optimizeLegibility;
  overflow-x:hidden;
}
/* الخلفية: تدرجات ناعمة + شبكة رقيقة */
.bg{position:fixed; inset:0; z-index:0; pointer-events:none; overflow:hidden}
.bg::before{
  content:""; position:absolute; inset:0;
  background:
    radial-gradient(900px 520px at 86% -8%, #1C4A73 0%, rgba(28,74,115,0) 62%),
    radial-gradient(760px 480px at 6% 2%, #14395C 0%, rgba(20,57,92,0) 60%),
    radial-gradient(1000px 700px at 50% 118%, #0A2036 0%, rgba(10,32,54,0) 70%),
    linear-gradient(180deg,#081B2E 0%,#050F1B 100%);
}
.bg::after{
  content:""; position:absolute; inset:0; opacity:.55;
  background-image:linear-gradient(rgba(255,255,255,.028) 1px, transparent 1px);
  background-size:100% 3px;
  -webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,.85),rgba(0,0,0,0) 58%);
  mask-image:linear-gradient(180deg,rgba(0,0,0,.85),rgba(0,0,0,0) 58%);
}
.orb{position:absolute; border-radius:50%; filter:blur(70px); opacity:.5}
.orb.o1{width:520px;height:520px; top:-190px; inset-inline-end:-140px; background:radial-gradient(circle,rgba(201,165,94,.28),rgba(201,165,94,0) 70%)}
.orb.o2{width:420px;height:420px; bottom:-160px; inset-inline-start:-120px; background:radial-gradient(circle,rgba(43,110,165,.28),rgba(43,110,165,0) 70%)}

.shell{position:relative; z-index:1; max-width:1240px; margin:0 auto; padding:18px 26px 26px}

/* ============================ top bar ============================ */
.topbar{display:flex; align-items:center; justify-content:space-between; gap:18px; flex-wrap:wrap}
.brand{display:flex; align-items:center; gap:13px; min-width:0}
.brand .mark{flex:0 0 auto; filter:drop-shadow(0 10px 22px rgba(0,0,0,.45))}
.brand-txt .n{color:#F7F2E7; font-family:var(--font-disp); font-size:17px; font-weight:700; line-height:1.3}
.brand-txt .s{color:rgba(245,239,226,.5); font-size:11.5px; margin-top:3px; letter-spacing:.01em}
.badges{display:flex; gap:8px; flex-wrap:wrap}
.pill{
  display:inline-flex; align-items:center; gap:8px; font-size:12px; color:rgba(245,239,226,.86);
  border:1px solid rgba(201,165,94,.3); background:rgba(201,165,94,.09);
  padding:7px 13px; border-radius:999px; white-space:nowrap; backdrop-filter:blur(6px);
}
.pill.glass{border-color:rgba(255,255,255,.14); background:rgba(255,255,255,.05); color:rgba(245,239,226,.8)}
.pill .dot{width:6px;height:6px;border-radius:50%;background:#5BD3A6;box-shadow:0 0 0 3px rgba(91,211,166,.16)}
.pill b{font-weight:600; color:#F0DCB4}

/* ============================ hero ============================ */
.hero{margin:16px 0 15px; display:flex; align-items:flex-end; justify-content:space-between; gap:28px; flex-wrap:wrap}
.hero-main{max-width:770px}
.kicker{
  font-size:10px; letter-spacing:.34em; color:var(--gold-2); opacity:.9;
  direction:ltr; text-align:right; font-weight:600; font-family:var(--font-text);
}
.hero h1{
  margin:8px 0 7px; text-wrap:balance; color:#F8F3E8; font-family:var(--font-disp);
  font-size:clamp(21px,2.35vw,29px); line-height:1.5; font-weight:700; letter-spacing:0;
}
.hero h1 .accent{color:#F0D8A6}
.hero p{margin:0; color:rgba(247,242,231,.62); font-size:13px; line-height:1.85; text-wrap:balance}
.hero p b{color:#F0DDB4; font-weight:600}
.spec{display:flex; align-items:center; gap:9px; flex-wrap:wrap; margin-top:8px; font-size:11.5px; color:rgba(245,239,226,.45)}
.spec span{display:inline-flex; align-items:baseline; gap:5px}
.spec b{font-family:var(--font-disp); font-size:13px; color:#EFD9A9; font-weight:700}
.spec i{color:rgba(201,165,94,.45); font-style:normal}

/* ============================ layout ============================ */
.layout{display:grid; grid-template-columns:minmax(0,1.55fr) minmax(0,1fr); gap:18px; align-items:start}
@media (max-width:1000px){ .layout{grid-template-columns:1fr} .hero-stats{display:none} }

.card{
  background:linear-gradient(180deg,#FFFFFF 0%,var(--paper) 100%);
  border:1px solid rgba(255,255,255,.7); border-radius:var(--r-lg);
  box-shadow:var(--shadow-card); position:relative; overflow:hidden; min-height:560px;
}
.card::before{
  content:""; position:absolute; inset:0 0 auto 0; height:3px;
  background:linear-gradient(90deg,var(--gold-3) 0%,var(--gold-2) 42%,rgba(201,165,94,.08) 100%);
}
.card-inner{padding:20px 22px 20px}

/* ============================ form head ============================ */
.card-head{display:flex; align-items:center; justify-content:space-between; gap:14px; margin-bottom:13px}
.card-head h2{margin:0; font-family:var(--font-disp); font-size:16.5px; font-weight:700; color:var(--ink); display:flex; align-items:center; gap:9px}
.card-head h2 svg{color:var(--gold-3)}
.head-meta{display:flex; align-items:center; gap:10px}
.completion{display:flex; align-items:center; gap:8px; font-size:11.5px; color:var(--muted)}
.completion .ring{width:26px;height:26px;transform:rotate(-90deg)}
.completion .ring circle{fill:none; stroke-width:3}
.completion .ring .track{stroke:var(--line-2)}
.completion .ring .fill{stroke:var(--gold); stroke-linecap:round; transition:stroke-dashoffset .45s var(--ease)}
.completion b{color:var(--ink); font-weight:600}
.completion .cnt-r{white-space:nowrap}

/* ============================ demo banner ============================ */
.demo{
  display:flex; align-items:center; gap:10px; margin:0 0 11px;
  background:linear-gradient(90deg,#FFF8E8,#FFFDF7);
  border:1px solid #EEDCB4; border-inline-start:3px solid var(--gold);
  border-radius:11px; padding:8px 11px; font-size:12px; color:#6E5416; line-height:1.6;
}
.demo b{font-weight:700; color:#5A4410}
.demo .x{
  margin-inline-start:auto; border:0; background:transparent; color:#A98B45;
  font-size:15px; cursor:pointer; padding:2px 6px; border-radius:6px; line-height:1;
}
.demo .x:hover{background:rgba(169,139,69,.12)}

/* ============================ edition ============================ */
.edition{display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px}
.edition .lbl{font-size:11.5px; color:var(--muted); font-weight:600}
.types-row{margin-top:-2px}
.types-row .chip{padding:7px 12px; font-size:12px}
.types-row .chip.active{background:linear-gradient(180deg,#0F2B45,#0A1F33); color:#F3E8CE; border-color:#12314E}
.types-row .chip.active:hover{background:linear-gradient(180deg,#12314E,#0A1F33)}
.chips{display:flex; gap:8px; flex-wrap:wrap}
.chip{
  display:inline-flex; align-items:center; gap:8px; border:1px solid var(--line);
  background:#fff; color:var(--ink-2); font-family:var(--font-text);
  font-size:12.5px; font-weight:600; padding:8px 13px; border-radius:999px;
  cursor:pointer; transition:all .2s var(--ease);
}
.chip span{font-weight:400; font-size:11px; color:var(--muted)}
.chip:hover{border-color:var(--gold-2); background:var(--gold-soft)}
.chip.active{border-color:var(--gold); background:linear-gradient(180deg,#FFF9EC,#FDF3DF); box-shadow:0 2px 8px -4px rgba(166,124,51,.5)}
.chip.active span{color:var(--gold-3)}
.edition .static{
  display:inline-flex; align-items:center; gap:8px; padding:8px 14px; border-radius:999px;
  background:linear-gradient(180deg,#FFF9EC,#FCF2DD); border:1px solid #EBD8AF;
  font-size:12.5px; font-weight:600; color:#6E5416;
}
.edition .static i{width:7px;height:7px;border-radius:50%;background:var(--gold);display:inline-block}
.link-btn{
  border:0; background:transparent; color:var(--gold-3); font-family:var(--font-text);
  font-size:12px; font-weight:600; cursor:pointer; padding:6px 4px; border-radius:6px;
  text-decoration:underline; text-underline-offset:3px; text-decoration-color:rgba(166,124,51,.35);
}
.link-btn:hover{color:#7A571F}

/* ============================ fields ============================ */
.grid{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:11px 16px}
@media (max-width:640px){ .grid{grid-template-columns:1fr} }
.field{display:block; position:relative; min-width:0}
.field.full{grid-column:1 / -1}
.field > .lab{
  display:flex; align-items:center; gap:6px; font-size:12px; font-weight:600;
  color:var(--ink-2); margin-bottom:6px; line-height:1.4;
}
.field > .lab svg{color:var(--muted-2); flex:0 0 auto}
.field > .lab .req{color:#C08036; font-size:11px; line-height:1}
.field .wrap{position:relative}
.field input{
  width:100%; height:46px; padding:0 42px 0 40px;
  font-family:var(--font-text); font-size:14px; color:var(--ink);
  background:#fff; border:1px solid #E3DAC8; border-radius:var(--r-md);
  outline:none; transition:border-color .18s var(--ease), box-shadow .18s var(--ease), background .18s var(--ease);
}
.field input::placeholder{color:#A9B2BF; font-weight:400}
.field input:hover{border-color:#D5C9B0}
.field input:focus{border-color:var(--gold); box-shadow:0 0 0 4px rgba(201,165,94,.16); background:#FFFEFB}
.field .ico{
  position:absolute; inset-inline-start:14px; top:50%; transform:translateY(-50%);
  color:var(--muted-2); pointer-events:none; display:flex;
}
.field .mark-ok{
  position:absolute; inset-inline-end:12px; top:50%; transform:translateY(-50%) scale(.6);
  width:20px; height:20px; border-radius:50%; background:var(--ok-soft); color:var(--ok);
  display:none; align-items:center; justify-content:center; opacity:0;
  transition:opacity .2s var(--ease), transform .2s var(--ease);
}
.field.ok .mark-ok{display:flex; opacity:1; transform:translateY(-50%) scale(1)}
.field.ok input{border-color:#BFDCCD; background:#FCFEFC}
.field.err input{border-color:#D89184; background:#FFFCFB; box-shadow:0 0 0 4px rgba(179,74,60,.08)}
.field.err .ico{color:#C0766A}
.field .msg{
  display:block; font-style:normal; font-size:11px; line-height:1.55;
  color:var(--muted-2); margin-top:4px; min-height:15px;
}
.field.err .msg{color:var(--bad)}
.field.ok .msg{color:#7D9A8D}
.field.code input{direction:ltr; text-align:left; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; letter-spacing:.02em; font-size:13.5px; padding-right:42px; padding-left:40px}

/* ============================ actions ============================ */
.actions{display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:16px; padding-top:14px; border-top:1px solid var(--line-2)}
.spacer{flex:1 1 auto}
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:9px;
  font-family:var(--font-text); font-size:14px; font-weight:700; height:48px;
  padding:0 22px; border-radius:var(--r-md); cursor:pointer; border:1px solid transparent;
  transition:transform .16s var(--ease), box-shadow .2s var(--ease), background .2s var(--ease), border-color .2s var(--ease);
  white-space:nowrap;
}
.btn:active{transform:translateY(1px)}
.btn:focus-visible{outline:2px solid var(--gold); outline-offset:2px}
.btn.primary{
  color:#132437;
  background:linear-gradient(135deg,#F0DCAC 0%,#D8B979 42%,#C29A4E 100%);
  box-shadow:0 16px 30px -18px rgba(166,124,51,.9), 0 1px 0 rgba(255,255,255,.55) inset;
}
.btn.primary:hover{box-shadow:0 20px 36px -18px rgba(166,124,51,1), 0 1px 0 rgba(255,255,255,.6) inset; transform:translateY(-1px)}
.btn.primary:disabled{opacity:.55; cursor:not-allowed; transform:none; box-shadow:none}
.btn.ghost{background:#fff; border-color:#E3DAC8; color:var(--ink-2)}
.btn.ghost:hover{border-color:var(--gold-2); background:var(--gold-soft)}
.btn.plain{background:var(--cream); color:var(--ink-2); border-color:var(--line)}
.btn.plain:hover{background:var(--cream-2)}
.btn.big{height:54px; font-size:15px; padding:0 30px}
.btn .arrow{transition:transform .2s var(--ease)}
.btn.primary:hover .arrow{transform:translateX(-3px)}
.mini{font-size:11.5px; color:var(--muted-2); line-height:1.6; max-width:230px}

/* ============================ rail ============================ */
.rail{display:flex; flex-direction:column; gap:14px}
.rail-card{border-radius:20px; padding:16px 17px}
.rail-card.dark{
  background:linear-gradient(165deg,#0F2B45 0%,#0A1F33 55%,#071624 100%);
  border:1px solid rgba(201,165,94,.24);
  box-shadow:0 34px 60px -40px rgba(0,0,0,.9), 0 1px 0 rgba(255,255,255,.06) inset;
  position:relative; overflow:hidden;
}
.rail-card.dark::after{
  content:""; position:absolute; inset:auto -40px -70px auto; width:200px; height:200px; border-radius:50%;
  background:radial-gradient(circle,rgba(201,165,94,.16),rgba(201,165,94,0) 70%);
}
.rail-head{display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:14px}
.rail-head .t{display:flex; align-items:center; gap:8px; font-family:var(--font-disp); font-size:13px; font-weight:700}
.dark .rail-head .t{color:#F3E8CE}
.light .rail-head .t{color:var(--ink)}
.rail-head .t i{width:6px;height:6px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 3px rgba(201,165,94,.18)}
.rail-head .h{font-size:10.5px; color:rgba(245,239,226,.4)}
.light .rail-head .h{color:var(--muted-2)}
.kv{display:flex; flex-direction:column; gap:9px; position:relative; z-index:1}
.kv .row{display:flex; align-items:baseline; gap:10px; min-height:20px}
.kv .k{flex:0 0 74px; font-size:11px; color:rgba(245,239,226,.42)}
.kv .v{
  flex:1 1 auto; font-size:13px; color:#EFE6D2; font-weight:600; line-height:1.6;
  overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
}
.kv .v.empty{color:rgba(245,239,226,.22); font-weight:400}
.kv .v.ltr{direction:ltr; text-align:right; font-family:ui-monospace,Consolas,monospace; font-size:12px; color:#E8D3A6}
.kv .row.big .v{font-size:15px; color:#FBF4E2; white-space:normal}

.proj{position:relative; z-index:1}
.proj-name{font-family:var(--font-disp); font-size:15.5px; font-weight:700; color:#FBF3E1; line-height:1.55; white-space:normal}
.proj-name.empty{color:rgba(245,239,226,.28); font-weight:400}
.proj-sub{font-size:12px; color:rgba(245,239,226,.55); line-height:1.6; margin-top:3px; white-space:normal}
.proj-sub.empty{color:rgba(245,239,226,.2)}
.proj-code{
  display:flex; align-items:center; justify-content:flex-start; gap:9px;
  margin-top:12px; padding:8px 11px; border-radius:10px;
  background:rgba(201,165,94,.09); border:1px solid rgba(201,165,94,.2);
}
.proj-code span{font-size:10.5px; color:rgba(245,239,226,.45)}
.proj-code bdi{font-family:ui-monospace,Consolas,monospace; font-size:12.5px; color:#EBD3A0; letter-spacing:.03em; margin-inline-start:auto}
.proj-rows{display:flex; flex-direction:column; gap:7px; margin-top:12px}
.proj-rows > div{display:flex; align-items:baseline; gap:10px}
.proj-rows span{flex:0 0 78px; font-size:10.5px; color:rgba(245,239,226,.4)}
.proj-rows b{flex:1 1 auto; font-size:12.5px; color:#EFE6D2; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
.proj-rows b.empty{color:rgba(245,239,226,.2); font-weight:400}

.light{background:linear-gradient(180deg,#FFFDF9,#FAF6EE); border:1px solid rgba(255,255,255,.7); box-shadow:var(--shadow-soft)}
.filelist{list-style:none; margin:0; padding:0; display:flex; flex-direction:column}
.filelist li{display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px dashed var(--line-2); font-size:12.5px; color:var(--ink-2)}
.filelist li:last-child{border-bottom:0}
.filelist li .ic{width:26px;height:26px;border-radius:8px;background:var(--gold-soft);color:var(--gold-3);display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.filelist li .nm{flex:1 1 auto}
.filelist li b{font-weight:700; color:var(--ink); font-family:var(--font-disp); font-size:13px}
.filelist li.total{border-top:1px solid var(--line); border-bottom:0; margin-top:4px; padding-top:11px}
.filelist li.total .ic{background:#EAF2F8; color:#2C5F86}

.steps{display:flex; flex-direction:column; gap:7px; margin-top:11px}
.steps .st{display:flex; gap:9px; align-items:flex-start; font-size:12px; color:var(--muted); line-height:1.65}
.steps .st i{
  flex:0 0 auto; width:18px; height:18px; border-radius:50%; background:var(--cream-2);
  color:var(--gold-3); font-size:10.5px; font-style:normal; font-weight:700;
  display:flex; align-items:center; justify-content:center; margin-top:1px;
}

/* ============================ run view ============================ */
.run{padding:6px 2px 2px}
#viewRun{min-height:500px; display:flex; flex-direction:column; justify-content:center}
.stages{display:flex; align-items:center; gap:8px; margin-top:14px; flex-wrap:wrap}
.stg{
  display:inline-flex; align-items:center; gap:7px; font-size:11.5px; color:var(--muted-2);
  padding:6px 11px; border-radius:999px; border:1px solid var(--line-2); background:#fff;
  transition:all .25s var(--ease);
}
.stg i{
  font-style:normal; width:16px; height:16px; border-radius:50%; background:var(--cream-2);
  color:var(--muted); font-size:9.5px; font-weight:700; display:flex; align-items:center; justify-content:center;
}
.stg.active{border-color:#E4CE9C; background:linear-gradient(180deg,#FFF9EC,#FCF2DE); color:#6E5416; font-weight:600}
.stg.active i{background:var(--gold); color:#fff}
.stg.done{border-color:#CBE4D8; background:#F4FBF8; color:#1F6B52}
.stg.done i{background:#1E8A65; color:#fff}
.run-top{display:flex; align-items:flex-end; justify-content:space-between; gap:16px; margin-bottom:16px}
.run-top h2{margin:0 0 4px; font-family:var(--font-disp); font-size:17px; font-weight:700; color:var(--ink)}
.run-top .st{font-size:12.5px; color:var(--muted)}
.pct{font-family:var(--font-disp); font-size:34px; font-weight:700; color:var(--ink); line-height:1; direction:ltr; font-variant-numeric:tabular-nums}
.pct small{font-size:15px; color:var(--muted-2); margin-inline-start:2px}
.bar{height:10px; border-radius:999px; background:#EFE7D8; overflow:hidden; position:relative}
.bar-fill{
  height:100%; width:0%; border-radius:999px;
  background:linear-gradient(90deg,#C29A4E,#EBD3A0 60%,#D8B979);
  transition:width .35s var(--ease); position:relative; overflow:hidden;
}
.bar-fill::after{
  content:""; position:absolute; inset:0; transform:translateX(-100%);
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);
  animation:sheen 1.6s linear infinite;
}
@keyframes sheen{to{transform:translateX(100%)}}
.run-meta{display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:10px; font-size:12px; color:var(--muted)}
.run-meta .eta{display:inline-flex; align-items:center; gap:6px; color:var(--gold-3); font-weight:600}
.run-meta .cnt{font-variant-numeric:tabular-nums}
.current{
  margin-top:16px; display:flex; align-items:center; gap:10px; padding:11px 14px;
  background:var(--cream); border:1px solid var(--line-2); border-radius:12px;
  font-size:12.5px; color:var(--ink-2); min-height:44px;
}
.current .spin{
  width:15px;height:15px;border-radius:50%;flex:0 0 auto;
  border:2px solid rgba(166,124,51,.25); border-top-color:var(--gold-3);
  animation:spin .8s linear infinite;
}
@keyframes spin{to{transform:rotate(360deg)}}
.current .nm{flex:1 1 auto; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:600}
.run-hint{margin-top:10px; font-size:11.5px; color:var(--muted-2)}
.recent{margin-top:14px; display:flex; flex-direction:column; gap:6px}
.recent .r{display:flex; align-items:center; gap:8px; font-size:11.5px; color:var(--muted-2)}
.recent .r svg{color:var(--ok); flex:0 0 auto}
.recent .r span{overflow:hidden; text-overflow:ellipsis; white-space:nowrap}

/* ============================ done view ============================ */
.done-head{display:flex; align-items:center; gap:14px; margin-bottom:18px}
.tick{
  width:52px;height:52px;border-radius:50%; flex:0 0 auto; display:flex; align-items:center; justify-content:center;
  background:linear-gradient(150deg,#1B9470,#0F6B51);
  box-shadow:0 14px 28px -14px rgba(15,107,81,.8), 0 0 0 5px rgba(19,122,91,.1);
  animation:pop .45s var(--ease) both;
}
@keyframes pop{0%{transform:scale(.5);opacity:0}100%{transform:scale(1);opacity:1}}
.tick svg{width:26px;height:26px}
.done-head h2{margin:0 0 3px; font-family:var(--font-disp); font-size:19px; font-weight:700; color:var(--ink)}
.done-head p{margin:0; font-size:12.5px; color:var(--muted); line-height:1.7}
.done-head p b{color:var(--ink-2); font-weight:600}
.stats{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px}
@media (max-width:640px){ .stats{grid-template-columns:1fr} }
.stat{
  border-radius:16px; padding:14px 15px; border:1px solid var(--line-2); background:var(--cream);
  display:flex; flex-direction:column; gap:4px; position:relative; overflow:hidden;
}
.stat b{font-family:var(--font-disp); font-size:30px; line-height:1.15; color:var(--ink); font-variant-numeric:tabular-nums}
.stat span{font-size:11px; color:var(--muted); line-height:1.5}
.stat.navy{background:linear-gradient(160deg,#12314E,#0A1F33); border-color:rgba(201,165,94,.22)}
.stat.navy b{color:#F7EFDC}
.stat.navy span{color:rgba(245,239,226,.55)}
.stat.gold{background:linear-gradient(160deg,#FFF9EC,#FBF1DC); border-color:#EBD8AF}
.stat.gold b{color:#7A571F}
.stat.gold span{color:#8A6A24}
.sub2{margin:12px 0 0; font-size:12px; color:var(--muted); line-height:1.8}
.ll{margin-top:16px}
.ll-title{font-size:11.5px; color:var(--muted); margin-bottom:8px; display:flex; align-items:center; gap:6px}
.tags{display:flex; flex-wrap:wrap; gap:6px}
.tag{
  display:inline-flex; align-items:center; gap:6px; font-size:11.5px; color:var(--ink-2);
  background:#fff; border:1px solid var(--line); border-radius:999px; padding:5px 10px;
}
.tag b{font-family:var(--font-disp); font-size:11px; color:var(--gold-3)}
.fineprint{margin:14px 0 0; font-size:11px; color:var(--muted-2); line-height:1.8}
.fineprint b{color:var(--muted); font-weight:600}

/* ============================ footer / overlay / toast ============================ */
footer{margin-top:22px; text-align:center; font-size:11px; color:rgba(245,239,226,.32); line-height:1.9}
footer b{color:rgba(245,239,226,.5); font-weight:600}

.overlay{position:fixed; inset:0; z-index:60; background:rgba(4,12,21,.72); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; padding:24px}
.overlay[hidden]{display:none}
.overlay-card{width:min(1080px,100%); height:min(88vh,900px); background:#fff; border-radius:18px; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 50px 100px -40px #000; animation:pop .28s var(--ease) both}
.overlay-bar{display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 16px; border-bottom:1px solid var(--line); background:var(--cream)}
.overlay-bar span{font-size:13px; font-weight:600; color:var(--ink-2)}
.overlay-bar button{border:1px solid var(--line); background:#fff; border-radius:9px; padding:7px 14px; font-family:var(--font-text); font-size:12.5px; font-weight:600; color:var(--ink-2); cursor:pointer}
.overlay-bar button:hover{border-color:var(--gold-2); background:var(--gold-soft)}
#previewFrame{flex:1 1 auto; width:100%; border:0; background:#faf8f4}

.toast{
  position:fixed; inset-inline:0; bottom:26px; margin:0 auto; width:max-content; max-width:calc(100% - 40px);
  background:rgba(11,27,44,.96); color:#F3EADA; font-size:13px; padding:12px 20px; border-radius:12px;
  border:1px solid rgba(201,165,94,.3); box-shadow:0 20px 40px -20px #000; z-index:80;
  opacity:0; transform:translateY(14px); pointer-events:none; transition:opacity .25s var(--ease), transform .25s var(--ease);
  text-align:center; line-height:1.6;
}
.toast.show{opacity:1; transform:translateY(0)}

/* boot */
#boot{position:fixed; inset:0; z-index:90; display:flex; align-items:center; justify-content:center; background:var(--navy-950); transition:opacity .5s var(--ease)}
#boot.gone{opacity:0; pointer-events:none}
.boot-in{text-align:center; display:flex; flex-direction:column; align-items:center; gap:16px}
.boot-in .bt{color:rgba(245,239,226,.7); font-size:12.5px; letter-spacing:.02em}
.boot-bar{width:180px; height:3px; border-radius:999px; background:rgba(255,255,255,.1); overflow:hidden}
.boot-bar i{display:block; height:100%; width:40%; border-radius:999px; background:linear-gradient(90deg,#C29A4E,#EBD3A0); animation:bootmove 1.1s var(--ease) infinite}
@keyframes bootmove{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}

/* view transitions */
.view-in{animation:viewIn .38s var(--ease) both}
@keyframes viewIn{from{opacity:0; transform:translateY(8px)}to{opacity:1; transform:none}}

@media (prefers-reduced-motion:reduce){
  *{animation-duration:.001ms !important; animation-iteration-count:1 !important; transition-duration:.001ms !important}
}
@media (max-width:1000px){
  .shell{padding:18px 16px 24px}
  .hero{margin-top:18px}
  .card-inner{padding:18px 16px}
  .rail{order:2}
}

/* شاشات أقصر (لابتوب 1280×800 و1366×768): نضغط المسافات من غير ما نخفي حقل */
@media (max-height:860px) and (min-width:1001px){
  .shell{padding-top:14px}
  .hero{margin:10px 0 11px}
  .hero h1{font-size:24px; margin:6px 0 5px}
  .hero p{font-size:12.5px; line-height:1.7}
  .spec{margin-top:6px; font-size:10.5px}
  .spec b{font-size:12px}
  .card{min-height:0}
  .card-inner{padding:16px 20px}
  .card-head{margin-bottom:10px}
  .edition{margin-bottom:9px}
  .field > .lab{margin-bottom:4px}
  .field input{height:42px}
  .field .msg{min-height:13px; margin-top:3px; font-size:10.5px}
  .grid{gap:8px 16px}
  .actions{margin-top:12px; padding-top:11px}
  .btn{height:44px}
  .btn.big{height:50px}
  .rail-card{padding:14px 16px}
  .steps{display:none}
  .filelist li{padding:6px 0}
  footer{margin-top:14px}
}

/* ---- مبدّل لغة الواجهة ---- */
.langbtn{border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.10);color:#F2F6FA;
  font-family:var(--font-text);font-size:12px;font-weight:600;letter-spacing:.04em;
  padding:7px 13px;border-radius:999px;cursor:pointer;transition:background .18s var(--ease),border-color .18s var(--ease)}
.langbtn:hover{background:rgba(255,255,255,.20);border-color:rgba(255,255,255,.45)}

/* ---- تحذير نقص كود المشروع في الإصدار ---- */
.code-warn{margin:14px 0 4px;padding:13px 16px;border-radius:12px;font-size:13.5px;line-height:1.7;
  background:#FBEEEB;border:1px solid #E9C6BF;color:#8C2F22}
.code-warn b{display:block;margin-bottom:3px;font-size:14px}
.code-warn span{color:#7A3A30}

/* ===== شريط الموديولات ===== */
#appbar{
  position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:16px;
  padding:9px 22px;background:#07131F;border-bottom:1px solid rgba(201,165,94,.22);
}
.ab-brand{display:flex;align-items:center;gap:10px;color:#F5EFE2;font-family:var(--font-disp);font-size:13px}
.ab-brand b{
  display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;
  background:linear-gradient(135deg,#F2E2BE,#BE974B);color:#0A1D31;font-size:11px;font-weight:700;
}
.ab-tabs{display:flex;gap:6px;margin-inline-start:0;margin-inline-end:auto;background:rgba(255,255,255,.05);padding:4px;border-radius:12px}
.ab-tabs button{
  font-family:var(--font-text);font-size:13px;color:rgba(245,239,226,.72);
  background:transparent;border:0;border-radius:9px;padding:8px 16px;cursor:pointer;transition:.18s;
}
.ab-tabs button:hover{color:#F5EFE2;background:rgba(255,255,255,.06)}
.ab-tabs button.on{background:linear-gradient(135deg,#F2E2BE,#BE974B);color:#0A1D31;font-weight:600}
.ab-en{display:none}
html[dir=ltr] .ab-ar{display:none}
html[dir=ltr] .ab-en{display:inline}
#sfroot{padding-top:0}
body{padding-top:0}

/* ---------- بطاقة البيانات الموسّعة ---------- */
.grid > .grp{
  grid-column:1 / -1; margin:8px 0 -2px; padding-top:10px;
  font-size:11.5px; font-weight:700; color:var(--muted); letter-spacing:.2px;
  border-top:1px solid var(--line, #E7E1D5);
}
.grid > .grp:first-child{margin-top:0; padding-top:0; border-top:0}
.field .use{display:block; margin-top:5px; font-size:11px; color:#8A94A1}
.field .use b{color:var(--navy, #0A1D31); font-variant-numeric:tabular-nums}
.field .cascade{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; margin-top:8px}
@media (max-width:640px){ .field .cascade{grid-template-columns:1fr} }
.field .cascade select{
  width:100%; padding:8px 9px; border-radius:9px; border:1px solid #E2DACB;
  background:#FCFAF5; font-family:inherit; font-size:12.5px; color:#26313D;
}
.field .cascade select:focus{outline:none; border-color:var(--gold); box-shadow:0 0 0 3px rgba(201,165,94,.16)}

/* ---------- فلتر المستندات ---------- */
.filterbar{
  margin:0 0 14px; padding:11px 12px; border:1px solid #E7E1D5; border-radius:12px;
  background:#FCFAF5;
}
.filterbar .frow{display:flex; gap:10px; align-items:flex-end; flex-wrap:wrap}
.filterbar .fsel{display:flex; flex-direction:column; gap:4px; min-width:140px}
.filterbar .fsel.grow{flex:1 1 200px}
.filterbar .fsel > span{font-size:11px; color:var(--muted); font-weight:600}
.filterbar select,.filterbar input{
  padding:8px 9px; border-radius:9px; border:1px solid #E2DACB; background:#fff;
  font-family:inherit; font-size:12.5px; color:#26313D; min-width:0;
}
.filterbar select:focus,.filterbar input:focus{outline:none; border-color:var(--gold); box-shadow:0 0 0 3px rgba(201,165,94,.16)}
.filterbar .fstat{margin-top:9px; font-size:12px; color:#5C6672; cursor:pointer}
.filterbar .fstat b{color:var(--navy,#0A1D31); font-variant-numeric:tabular-nums}
.filterbar .flist{
  margin-top:9px; max-height:230px; overflow:auto; border-top:1px solid #EDE7DB; padding-top:7px;
}
.filterbar .fr{display:flex; gap:8px; align-items:baseline; padding:3px 0; font-size:12px; color:#3D4B58}
.filterbar .fr b{font-family:"Consolas","Courier New",monospace; font-size:11px; color:#5B6B7B; min-width:92px; direction:ltr}
.filterbar .fr span{flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
.filterbar .fr i{font-style:normal; font-size:10.5px; color:#93A0AD; max-width:38%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
.filterbar .fr.empty{color:#8A94A1}
.overlay-bar .pvfilter{display:flex; gap:7px; align-items:center; margin-inline-start:auto}
.overlay-bar .pvfilter select,.overlay-bar .pvfilter input{
  padding:6px 8px; border-radius:8px; border:1px solid #DED6C6;
  background:#fff; color:#26313D; font-family:inherit; font-size:12.5px;
}
.overlay-bar .pvfilter input{width:190px}
.overlay-bar .pvfilter option{color:#16202B}
.overlay-bar .pvcount{font-size:12px; color:#6B5A2E; font-variant-numeric:tabular-nums}

/* ---------- لوحة الاكتمال ---------- */
.dash{margin:14px 0 4px;padding:13px 14px;border:1px solid #E7E1D5;border-radius:12px;background:#FCFAF5}
.dash-head{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;color:#26313D}
.dash-head b{font-size:13.5px}
.dash-head span{color:#6B7A88;font-size:12px}
.dash-bar{height:9px;border-radius:6px;background:#EAE3D5;margin:9px 0 10px;overflow:hidden}
.dash-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#C9A55E,#0F6B5C);transition:width .5s}
.dash-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media (max-width:640px){.dash-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.dash-stats > div{background:#fff;border:1px solid #EDE7DB;border-radius:9px;padding:7px 9px}
.dash-stats b{display:block;font-size:17px;color:#0A1D31;font-variant-numeric:tabular-nums}
.dash-stats span{font-size:11px;color:#6B7A88}
.dash-list{margin-top:10px;max-height:240px;overflow:auto;border-top:1px solid #EDE7DB;padding-top:7px}
.dash-list .dr{display:flex;gap:8px;align-items:baseline;font-size:12px;padding:3px 0;color:#3D4B58}
.dash-list .dr b{font-family:"Consolas","Courier New",monospace;font-size:11px;color:#5B6B7B;min-width:92px;direction:ltr}
.dash-list .dr span{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dash-list .dr i{font-style:normal;font-size:11px;color:#8A94A1}
.dash-list .dr em{font-style:normal;font-size:11px;color:#B3492C;font-variant-numeric:tabular-nums}
.filterbar .fr .snip{display:block;font-style:normal;font-size:11px;color:#6B7A88;margin-top:2px;white-space:normal;line-height:1.5}
.filterbar .fr .snip u{text-decoration:none;background:#FBF0D6;color:#3D4B58;border-radius:3px;padding:0 2px}
.filterbar .fr{align-items:flex-start}

/* ---------- إيه اللي ينطبق على مشروعك ---------- */
.scope{margin:0 0 12px;padding:12px 13px;border:1px solid #E3DAC8;border-radius:12px;background:linear-gradient(180deg,#FFFDF8,#FBF7EE)}
.scope-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:9px}
.scope-head b{font-size:13.5px;color:#0A1D31}
.scope-head span{font-size:11.5px;color:#6B7A88}
.scope .frow{display:flex;gap:10px;flex-wrap:wrap}
.scope .fsel{display:flex;flex-direction:column;gap:4px;min-width:150px}
.scope .fsel > span{font-size:11px;color:#6B7A88;font-weight:600}
.scope select{padding:8px 9px;border-radius:9px;border:1px solid #E2DACB;background:#fff;font-family:inherit;font-size:12.5px}
.scope-stat{margin-top:9px;font-size:12.5px;color:#3D4B58}
.scope-stat b{color:#0A1D31;font-variant-numeric:tabular-nums}
.scope-fams{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.scope-fams .fm{font-size:11px;padding:3px 8px;border-radius:20px;background:#fff;border:1px solid #E7E1D5;color:#4A5A6B}
.scope-fams .fm b{color:#0A1D31}
.scope-list{margin-top:8px;max-height:230px;overflow:auto;border-top:1px solid #EDE7DB;padding-top:7px}
.scope-list .fr{display:flex;gap:8px;align-items:baseline;font-size:12px;padding:3px 0;color:#3D4B58}
.scope-list .fr b{font-family:Consolas,"Courier New",monospace;font-size:11px;color:#5B6B7B;min-width:92px;direction:ltr}
.scope-list .fr span{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.scope-list .fr i{font-style:normal;font-size:10.5px;color:#93A0AD;max-width:38%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* ---------- English / LTR overrides ---------- */
html[dir=ltr] body{--font-disp:"Noto Kufi Arabic","Segoe UI",Tahoma,Arial,sans-serif}
html[dir=ltr] .hero-main,html[dir=ltr] .card-head h2,html[dir=ltr] .field .lab,
html[dir=ltr] .field .msg,html[dir=ltr] .mini,html[dir=ltr] .ll,html[dir=ltr] .run-top,
html[dir=ltr] .stg,html[dir=ltr] .done-h,html[dir=ltr] .spec,html[dir=ltr] .hero p{text-align:left}
html[dir=ltr] .field .lab{justify-content:flex-start}
html[dir=ltr] .actions{flex-direction:row-reverse}
html[dir=ltr] .mini{margin-inline-start:0}
html[dir=ltr] .ring{margin-inline-end:8px}
html[dir=ltr] .field .msg{line-height:1.45}
html[dir=ltr] .grid{row-gap:10px}
html[dir=ltr] .hero{padding-top:12px;padding-bottom:0}
html[dir=ltr] h1{font-size:33px;line-height:1.22;margin:8px 0 6px}
html[dir=ltr] .spec{margin-top:7px}
html[dir=ltr] .field .msg{margin-top:0;font-size:11.5px;line-height:1.35}
html[dir=ltr] .field .lab{margin-bottom:4px}
/* ===== موديول مكسب المشروع — أنماط ===== */
.calc-wrap{max-width:1240px;margin:0 auto;padding:0 26px 40px}
.calc-wrap>.topbar{padding-top:8px}
.calc-hero{padding-bottom:0}
.calc-layout{margin-top:6px}

.calc-pick{margin:4px 0 6px}
.calc-grid{grid-template-columns:1fr 1fr}
.sel{
  width:100%;font-family:var(--font-text);font-size:14.5px;color:var(--ink);
  background:var(--paper);border:1px solid var(--line);border-radius:12px;
  padding:12px 14px;appearance:none;cursor:pointer;
  background-image:linear-gradient(45deg,transparent 50%,var(--muted-2) 50%),linear-gradient(135deg,var(--muted-2) 50%,transparent 50%);
  background-position:calc(0% + 18px) 55%,calc(0% + 23px) 55%;
  background-size:5px 5px,5px 5px;background-repeat:no-repeat;
}
html[dir=ltr] .sel{background-position:calc(100% - 18px) 55%,calc(100% - 23px) 55%}
.sel:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,165,94,.18)}

.calc-tables{margin-top:18px;display:flex;flex-direction:column;gap:8px}
.t-h{font-family:var(--font-disp);font-size:14px;margin:10px 0 6px;display:flex;align-items:center;gap:8px}
.t-h small{font-family:var(--font-text);font-size:11.5px;color:var(--muted);font-weight:400}
.tbl{width:100%;border-collapse:collapse;background:var(--paper);border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:13.5px}
.tbl th{background:var(--cream-2);color:#41505F;font-weight:600;text-align:start;padding:9px 11px;border-bottom:1px solid var(--line);font-size:12.5px;white-space:nowrap}
.tbl td{padding:7px 11px;border-bottom:1px solid var(--line-2);vertical-align:middle}
.tbl tr:last-child td{border-bottom:0}
.tbl td.nm{font-weight:600;color:var(--ink)}
.tbl input{
  width:88px;font-family:var(--font-text);font-size:13.5px;text-align:center;
  background:#fff;border:1px solid var(--line);border-radius:9px;padding:7px 8px;color:var(--ink);
}
.tbl input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,165,94,.16)}
.tbl .num{font-variant-numeric:tabular-nums;text-align:start;color:#2C3A48}
.tbl .empty{color:#A8B3BF}
.tbl .u{color:var(--muted);font-size:12px}

.calc-kv .krow{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;color:rgba(245,239,226,.72)}
.calc-kv .krow b{font-family:var(--font-disp);font-size:15px;color:#F6EFE0;font-variant-numeric:tabular-nums}
.calc-kv .krow.total{margin-top:8px;padding-top:10px;border-top:1px solid rgba(255,255,255,.14)}
.calc-kv .krow.total b{font-size:18px}
.calc-kv .krow.price{margin-top:6px;padding:10px 12px;border-radius:12px;background:rgba(201,165,94,.16);border:1px solid rgba(201,165,94,.32)}
.calc-kv .krow.price span{color:#F0DFB8}
.calc-kv .krow.price b{color:var(--gold-2);font-size:19px}
.calc-how{margin:0;padding-inline-start:18px;font-size:12.5px;color:#4A5A6B;line-height:1.9}
.calc-how li{margin:4px 0}
.src{margin-top:10px;font-size:11.5px;color:var(--muted-2)}

@media (max-width:1000px){ .calc-grid{grid-template-columns:1fr} }

/* شارات على الخلفية الفاتحة (رأس الكارت) */
.card .pill{color:#41505F;border-color:#E4DACA;background:#F7F2E6}
.card .pill.soft{color:#6B5B3A;border-color:#EADFC7;background:#FBF6EA}
.card .pill b{color:#8A6E2F}

/* اختيار طريقة الحساب */
.basis-field{grid-column:1 / -1}
.opt{font-size:10.5px;color:#9A8A6A;background:#F6EEDD;border:1px solid #EADFC7;border-radius:999px;padding:1px 8px;margin-inline-start:6px;font-weight:400}
.seg{display:inline-flex;gap:4px;background:#F3EEE3;border:1px solid var(--line);border-radius:12px;padding:4px}
.seg button{font-family:var(--font-text);font-size:12.5px;color:#5C6B7A;background:transparent;border:0;border-radius:9px;padding:8px 14px;cursor:pointer}
.seg button.on{background:#0A1D31;color:#F5EFE2;font-weight:600}

/* ============================ موبايل ============================ */
@media (max-width:760px){
  #appbar{padding:8px 12px; gap:8px; flex-wrap:wrap}
  #appbar .ab-tabs{order:3; width:100%; justify-content:center}
  .shell{padding:12px 12px 22px}
  .topbar{gap:10px}
  .badges{gap:6px}
  .pill{font-size:11px; padding:6px 10px}
  .hero{gap:12px; margin:10px 0 12px}
  .hero h1{font-size:19px}
  .hero p{font-size:12.5px}
  .spec{gap:7px; font-size:11px}
  .layout{gap:12px}
  .card{min-height:0; border-radius:18px}
  .card-inner{padding:14px 12px}
  .grid{grid-template-columns:1fr}
  .actions{gap:8px}
  .actions .btn{flex:1 1 46%}
  .actions .mini{display:none}
  .rail-card{border-radius:18px}
  .dash-stats{grid-template-columns:repeat(2,1fr)}
  .stats{grid-template-columns:1fr}
  .flist .fr, .scope-list .fr{grid-template-columns:1fr; gap:2px}
  .overlay{padding:0}
  .overlay-card{width:100%; height:100%; border-radius:0; max-width:none}
  .overlay-bar{flex-wrap:wrap; gap:8px; padding:10px}
  .overlay-bar>span{flex:1 1 100%}
  .pvfilter{width:100%; flex:1 1 100%; order:3}
  .pvfilter select,.pvfilter input{flex:1 1 46%; min-width:0}
  #previewFrame{height:calc(100vh - 96px)}
}


/* وحدة إدارة المشروع */
.pm-wrap{padding:16px 14px 40px;max-width:1400px;margin:0 auto}
.pm-head{display:flex;gap:14px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;margin-bottom:10px}
.pm-head h2{font-size:16px;margin:0 0 4px;color:#0B3A5B}
.pm-lead{font-size:11.5px;color:#64758A;margin:0;max-width:560px;line-height:1.7}
.pm-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:11.5px;color:#41556b}
.pm-actions input{height:30px;border:1px solid #E3DAC8;border-radius:8px;padding:0 8px;font-family:inherit;font-size:11.5px;width:90px}
.pm-actions button{height:30px;padding:0 12px;border:1px solid #E3DAC8;border-radius:8px;background:#fff;font-family:inherit;font-size:11.5px;cursor:pointer}
.pm-actions button#pmSuggestAll{background:linear-gradient(180deg,#153A5A,#0F2B45);color:#F3E8CE;border-color:#0F2B45}
.pm-badge-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0 4px}
.pm-badge{padding:5px 12px;border-radius:999px;font-size:11.5px;font-weight:700}
.pm-badge.ok{background:#E4F2E7;color:#22683A}
.pm-badge.warn{background:#FBF0D6;color:#7A5A12}
.pm-badge.bad{background:#F7E1DD;color:#8E2F22}
.pm-note{font-size:11px;color:#8A6A1E}
.pm-msg{font-size:11.5px;color:#22683A;min-height:16px;margin:4px 0 8px}
.pm-cols{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(280px,1fr);gap:14px}
@media(max-width:900px){.pm-cols{grid-template-columns:1fr}}
.pm-list{background:#fff;border:1px solid #EDE6D8;border-radius:12px;overflow:auto;max-height:70vh}
.pm-tbl{width:100%;border-collapse:collapse;font-size:11.5px}
.pm-tbl th{position:sticky;top:0;background:#FBF8F1;border-bottom:1px solid #EDE6D8;padding:7px 6px;text-align:right;font-weight:600;z-index:1}
.pm-tbl td{border-bottom:1px solid #F4EFE4;padding:5px 6px;vertical-align:middle}
.pm-code{font-size:10.5px;color:#5B7089;direction:ltr;text-align:right;white-space:nowrap}
.pm-sub{font-size:9.5px;color:#93A2B4;margin-top:2px}
.pm-dur,.pm-deps{height:26px;border:1px solid #E3DAC8;border-radius:6px;padding:0 6px;font-family:inherit;font-size:11.5px;width:100%}
.pm-dur{width:70px}
.pm-src{font-size:10px;padding:2px 7px;border-radius:999px;white-space:nowrap}
.pm-src.manual{background:#E4F2E7;color:#22683A}
.pm-src.sugg{background:#EEF1F6;color:#4A5D75}
.pm-src.none{background:#F6F1E7;color:#8A7A5E}
.pm-sug{height:24px;padding:0 8px;border:1px solid #E3DAC8;border-radius:6px;background:#fff;font-family:inherit;font-size:10.5px;cursor:pointer}
.pm-res{background:#fff;border:1px solid #EDE6D8;border-radius:12px;padding:12px;font-size:11.5px}
.pm-res h3{font-size:12px;margin:12px 0 6px;color:#0B3A5B;border-bottom:1px solid #EDE6D8;padding-bottom:4px}
.pm-res h3:first-child{margin-top:0}
.pm-kv{display:flex;justify-content:space-between;gap:8px;padding:3px 0;color:#41556b}
.pm-kv b{color:#0B1B2C}
.pm-warn{background:#FBF0D6;color:#7A5A12;font-size:11px;padding:6px 8px;border-radius:8px;margin-top:8px;line-height:1.6}
.pm-bad{background:#F7E1DD;color:#8E2F22;font-size:11px;padding:6px 8px;border-radius:8px;margin-top:8px}
.pm-mini{width:100%;border-collapse:collapse;font-size:10.5px}
.pm-mini th,.pm-mini td{border-bottom:1px solid #F4EFE4;padding:3px 4px;text-align:right}

/* نسخة التجربة */
.demo-tag{background:#8A5A12;color:#FFF3D6;border-radius:999px;padding:1px 8px;font-size:9.5px;font-weight:700;margin-inline-start:6px}
.demo-lockmsg{color:#7A5A12;background:#FBF3DE;font-size:11px;padding:10px 12px}

/* ---------- محرك التسعير: كارت «سعّر بند من قاعدة الأسعار» ---------- */
.pr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:12px}
.pr-grid label{display:flex;flex-direction:column;gap:4px;font-size:12.5px}
.pr-grid label:first-child{grid-column:1/-1}
.pr-grid input,.pr-grid select{min-width:0;min-height:38px;border-radius:10px;border:1px solid #cfc6ae;padding:0 10px;font-family:inherit;background:#fff;color:#12263A}
.pr-grid input.req{border-color:#C0392B;box-shadow:0 0 0 3px rgba(192,57,43,.14)}
.pr-tbl{width:100%;border-collapse:collapse;font-size:13px;margin-top:10px}
.pr-tbl th,.pr-tbl td{padding:7px 8px;border-bottom:1px solid #e6dfcd;text-align:start}
.pr-tbl td.n{white-space:nowrap;font-weight:700}
.pr-tbl td.s{font-size:11.5px;opacity:.7}
.pr-tbl tr.tot td{border-top:2px solid #C6B78F;font-weight:800}
.pr-note{margin-top:8px;font-size:12px;opacity:.8}
.pr-none{padding:12px;border-radius:10px;background:#fdf3e3;font-size:13px}
#prCard{background:#fff;color:#12263A;border:1px solid #E3DAC8;border-radius:16px;padding:16px 16px 18px;box-shadow:0 10px 24px rgba(4,14,26,.18)}
#prCard h3{font-size:15px;color:#0F2B45;margin:0 0 6px}
#prCard .lead{font-size:12px;color:#5A6A7A;line-height:1.65;margin:0 0 12px}
#prCard button{width:100%;height:44px;border-radius:12px;border:1px solid #0A1F33;background:linear-gradient(180deg,#0F2B45,#0A1F33);color:#F3E8CE;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer}
#prCard .pr-none b{color:#8A4B12}


/* ---------- سطر سعر البند (محلي/عالمي/قديم/الفرق) ---------- */
.pr-price{margin:2px 0 12px;border:1px solid #E3DAC8;border-radius:12px;background:#FBF8F1;padding:8px 10px;font-size:12px;color:#12263A}
.pr-price:empty{display:none}
.pr-prow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:2px 0}
.pr-lab{color:#64758A;min-width:52px}
.pr-pval{font-weight:700;font-variant-numeric:tabular-nums}
.pr-date{color:#64758A;font-size:11.5px}
.pr-src{color:#41556b;font-size:11.5px}
.pr-tag{font-size:11px;font-weight:700;border-radius:999px;padding:2px 8px}
.pr-tag.stale{background:#FDECEA;color:#B34A3C;border:1px solid #F3C6BF}
.pr-tag.need{background:#FFF4D6;color:#8A5A00;border:1px solid #F0DCA6}
.pr-tag.up{background:#FDECEA;color:#B34A3C}
.pr-tag.down{background:#E4F2E7;color:#22683A}
.pr-srcrow{padding-top:4px;border-top:1px dashed #E3DAC8;margin-top:4px}
