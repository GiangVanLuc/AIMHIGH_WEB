/* Screen: MobileProgress */
import React from 'react';
import A from '../../design-system';
var h = React.createElement;

export default {w:390,g:"Pages \u00b7 6 Mobile",css:"html,body{margin:0}body{padding:24px;background:var(--bg);font-family:var(--ah-font-text);color:var(--ink)}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}\nbody{padding:0!important;background:var(--bg)!important}\n.grid{display:grid;gap:16px}\n.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}\n.stack{display:flex;flex-direction:column;gap:12px}\n.spread{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}\n.h2{font:900 22px/30px var(--ah-font-display);letter-spacing:-.01em;margin:0}\n.h3{font:800 17px/24px var(--ah-font-display);margin:0}\n.muted{color:var(--ink-secondary)}\n.pk{font:800 14px/1 var(--ah-font-display);color:var(--ink-secondary);margin-right:10px}\n.passage{font:400 18px/32px var(--ah-font-text);color:var(--ink);max-width:68ch}\n.passage p{margin:0 0 20px}\n.q{font:600 16px/26px var(--ah-font-text);margin:0 0 12px}\n.list-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid var(--border)}\n.list-row:last-child{border-bottom:0}\n.kv{display:flex;flex-direction:column;gap:2px}.kv b{font:900 22px/28px var(--ah-font-display)}.kv span{font:600 13px/18px var(--ah-font-text);color:var(--ink-secondary)}\n.chip-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);font:700 13px/1 var(--ah-font-text);color:var(--ink);cursor:pointer}\n.chip-btn[aria-pressed=\"true\"]{background:var(--navy-900);border-color:var(--navy-900);color:#fff}\n#px-page{height:100%}\n.mtop{height:52px;flex:none;display:flex;align-items:center;gap:6px;padding:0 12px 0 16px;background:var(--surface);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:10}\n.mtop .ah-avatar{width:34px;height:34px}\n.mtop .ah-streakchip{height:34px}\n.mbody{padding:16px 16px 24px;display:flex;flex-direction:column;gap:16px}.mbody>*{flex-shrink:0}\n.mshell{height:100%;display:flex;flex-direction:column;background:var(--bg)}\n.mscroll{flex:1;overflow:auto;min-height:0;scroll-behavior:smooth}\n.mh1{font:900 24px/30px var(--ah-font-display);margin:0;letter-spacing:-.01em}\n.mp-intro{display:flex;flex-direction:column;gap:2px}\n.mp-intro p{margin:0;font:500 13px/18px var(--ah-font-text);color:var(--ink-secondary)}\n.mchips{display:flex;gap:8px;overflow-x:auto;padding:2px 16px 4px;margin:0 -16px;scrollbar-width:none}.mchips::-webkit-scrollbar{display:none}\n.mchip{flex:none;height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--border-strong);background:var(--surface);font:700 14px/1 var(--ah-font-text);color:var(--ink);display:inline-flex;align-items:center;gap:6px;cursor:pointer}\n.mchip[aria-pressed=true]{background:var(--navy-900);border-color:var(--navy-900);color:#fff}\n.mchip:focus-visible{outline:3px solid var(--focus-ring);outline-offset:2px}\n\n/* KPI tiles */\n.mp-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.mp-stats .ah-stat{padding:12px 14px;gap:2px;min-width:0}\n.mp-stats .ah-stat-label{font-size:12px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}\n.mp-stats .ah-stat-label .ah-icon{vertical-align:-3px;margin-right:5px}\n.mp-stats .ah-stat-value{font-size:24px;line-height:30px}\n.mp-stats .ah-stat-delta,.mp-stats .ah-stat .ah-hint{font-size:12px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}\n.mp-stats .ah-stat-delta .ah-icon{vertical-align:-2px}\n\n/* cards */\n.mp-card{padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0;scroll-margin-top:8px}\n.mp-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}\n.mp-head>div:first-child{min-width:0}\n.mp-title{display:flex;align-items:center;gap:8px;margin:0;font:800 17px/24px var(--ah-font-display);color:var(--ink);letter-spacing:-.005em}\n.mp-title .ah-icon{color:var(--blue-600);flex:none}\n.mp-sub{margin:0;font:800 14px/20px var(--ah-font-display);color:var(--ink)}\n.mp-desc{margin:2px 0 0;font:500 12px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-split{height:1px;background:var(--border);margin:2px 0}\n.mp-nav{display:flex;align-items:center;gap:6px;flex:none}\n.mp-ib{width:40px;height:40px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--ink);display:grid;place-items:center;cursor:pointer;flex:none}\n.mp-ib:disabled{opacity:.35;cursor:default}\n.mp-now{height:40px;padding:0 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);font:800 13px/1 var(--ah-font-text);color:var(--blue-700);cursor:pointer}\n.mp-now:disabled{color:var(--ink-tertiary);cursor:default;background:var(--surface-sunken)}\n.mp-ib:focus-visible,.mp-now:focus-visible,.mp-day:focus-visible,.mp-hrow:focus-visible,.mp-go:focus-visible{outline:3px solid var(--focus-ring);outline-offset:2px}\n\n/* calendar */\n.mp-mnav{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px;border-radius:14px;background:var(--surface-sunken)}\n.mp-mnav .mp-ib{border-color:transparent;background:var(--surface);box-shadow:var(--shadow-xs)}\n.mp-mname{font:800 15px/20px var(--ah-font-display);color:var(--ink);display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap}\n.mp-cur{padding:1px 8px;border-radius:999px;background:var(--navy-900);color:#fff;font:800 10px/16px var(--ah-font-text)}\n.mp-cal{display:flex;flex-direction:column;gap:2px}\n.mp-crow{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;border-radius:14px;padding:2px 0}\n.mp-crow[data-sel=\"true\"]{background:var(--blue-50)}\n.mp-chdr span{font:700 11px/16px var(--ah-font-text);color:var(--ink-tertiary);text-align:center;letter-spacing:.02em;padding-bottom:2px}\n.mp-cell{display:grid;place-items:center}\n.mp-day{position:relative;width:40px;height:40px;border-radius:50%;border:0;background:transparent;display:grid;place-items:center;font:700 14px/1 var(--ah-font-text);color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums;padding:0}\n.mp-day[data-l=\"1\"]{background:var(--heat-2)}\n.mp-day[data-l=\"2\"]{background:var(--heat-3)}\n.mp-day[data-l=\"3\"]{background:var(--heat-4);color:#fff}\n.mp-day[data-study=\"true\"]::before{content:\"\";position:absolute;bottom:5px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--warning-500)}\n.mp-day[data-today=\"true\"]{box-shadow:inset 0 0 0 2px var(--navy-900)}\n.mp-day[data-pick=\"true\"]{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--blue-500)}\n.mp-day[data-today=\"true\"][data-pick=\"true\"]{box-shadow:inset 0 0 0 2px var(--navy-900),0 0 0 2px var(--surface),0 0 0 4px var(--blue-500)}\n.mp-day:disabled{color:var(--ink-tertiary);opacity:.55;cursor:default}\n.mp-legend{display:flex;flex-wrap:wrap;gap:6px 12px;font:600 11px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-legend span{display:inline-flex;align-items:center;gap:5px}\n.mp-legend i{width:12px;height:12px;border-radius:50%;display:inline-block}\n.mp-legend i[data-l=\"1\"]{background:var(--heat-2)}.mp-legend i[data-l=\"2\"]{background:var(--heat-3)}.mp-legend i[data-l=\"3\"]{background:var(--heat-4)}\n.mp-legend .mp-lg-dot{background:radial-gradient(circle,var(--warning-500) 0 2px,var(--surface-sunken) 2.5px)}\n.mp-legend .mp-lg-today{box-shadow:inset 0 0 0 2px var(--navy-900)}\n.mp-dayinfo{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 12px;border-radius:12px;background:var(--blue-50);min-height:44px}\n.mp-dayinfo>div{flex:1;min-width:0;display:flex;flex-direction:column}\n.mp-dayinfo b{font:800 13px/18px var(--ah-font-text);color:var(--ink)}\n.mp-dayinfo span{font:600 12px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-go{display:inline-flex;align-items:center;gap:4px;height:36px;padding:0 10px;border:0;border-radius:10px;background:var(--surface);color:var(--blue-700);font:800 12px/1 var(--ah-font-text);cursor:pointer;flex:none;box-shadow:var(--shadow-xs)}\n.mp-minis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.mp-mini{display:flex;flex-direction:column;gap:1px;padding:8px 10px;border-radius:12px;background:var(--surface-sunken);min-width:0}\n.mp-mini b{font:900 17px/22px var(--ah-font-display);color:var(--ink);display:flex;align-items:center;gap:4px}\n.mp-mini span{font:600 11px/14px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-mini-fire{background:var(--chick-100)}\n.mp-mini-fire b .ah-icon{color:#E5731A}\n\n/* weekly stats */\n.mp-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.mp-kpi{display:flex;flex-direction:column;gap:1px;padding:9px 12px;border-radius:12px;background:var(--surface-sunken);min-width:0}\n.mp-kpi[data-accent=\"true\"]{background:var(--blue-50)}\n.mp-kpi-l{display:flex;align-items:center;gap:5px;font:700 11px/14px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap}\n.mp-kpi[data-accent=\"true\"] .mp-kpi-l{color:var(--blue-700)}\n.mp-kpi-v{font:900 20px/26px var(--ah-font-display);color:var(--ink);letter-spacing:-.01em}\n.mp-kpi-d{font:700 11px/14px var(--ah-font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink-tertiary)}\n.mp-kpi-d[data-dir=\"up\"]{color:var(--success-600)}\n.mp-kpi-d[data-dir=\"down\"]{color:var(--warning-700)}\n.mp-sklg{display:flex;flex-wrap:wrap;gap:4px 12px;font:700 11px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-sklg span{display:inline-flex;align-items:center;gap:4px}\n.mp-sklg span[data-dim=\"true\"]{opacity:.4}\n.mp-wt{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;font:500 13px/18px var(--ah-font-text);color:var(--ink)}\n.mp-wt th,.mp-wt td{padding:6px 6px;border-bottom:1px solid var(--border);text-align:left;vertical-align:middle}\n.mp-wt thead th{padding:6px;border-bottom:0;background:var(--surface-sunken);font:700 11px/14px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap}\n.mp-wt thead th:first-child{border-radius:8px 0 0 8px;padding-left:8px}\n.mp-wt thead th:last-child{border-radius:0 8px 8px 0}\n.mp-wt tbody th{padding-left:8px;font-weight:600}\n.mp-wd{display:block;font:800 11px/14px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-date{display:block;font:800 13px/18px var(--ah-font-text)}\n.mp-today{display:inline-block;margin-left:4px;padding:0 6px;border-radius:999px;background:var(--navy-900);color:#fff;font:800 9px/14px var(--ah-font-text);vertical-align:1px}\n.mp-wt tbody tr[data-today=\"true\"]>*{background:var(--warm-50)}\n.mp-wt tbody tr[data-pick=\"true\"]>*{background:var(--blue-50)}\n.mp-wt tbody tr[data-future=\"true\"]>*{color:var(--ink-tertiary)}\n.mp-wt tbody tr[data-future=\"true\"] .mp-wd{color:var(--ink-tertiary)}\n.mp-cnts{display:flex;flex-wrap:wrap;gap:3px}\n.mp-cnt{display:inline-flex;align-items:center;gap:3px;height:24px;padding:0 6px 0 5px;border-radius:7px;font:800 12px/1 var(--ah-font-text)}\n.mp-cnt[data-sk=\"reading\"]{background:var(--skill-reading-soft);color:var(--skill-reading)}\n.mp-cnt[data-sk=\"listening\"]{background:var(--skill-listening-soft);color:var(--skill-listening)}\n.mp-cnt[data-sk=\"writing\"]{background:var(--skill-writing-soft);color:var(--skill-writing)}\n.mp-cnt[data-sk=\"speaking\"]{background:var(--skill-speaking-soft);color:var(--skill-speaking)}\n.mp-cnt[data-dim=\"true\"]{opacity:.35}\n.mp-cnt[data-zero=\"true\"]{background:var(--surface-sunken);color:var(--ink-tertiary)}\n.mp-nil{color:var(--ink-tertiary);font-size:12px}\n.mp-tbar{display:flex;align-items:center;gap:6px}\n.mp-tbar-track{flex:1;height:8px;border-radius:4px;background:var(--surface-sunken);overflow:hidden;min-width:20px}\n.mp-tbar-track .ah-fill{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--blue-500),var(--blue-700))}\n.mp-tbar b{min-width:40px;text-align:right;font:800 12px/16px var(--ah-font-text);font-variant-numeric:tabular-nums}\n.mp-tbar b[data-zero=\"true\"]{color:var(--ink-tertiary);font-weight:600}\n.mp-wt tfoot th,.mp-wt tfoot td{border-bottom:0;border-top:1.5px solid var(--ink);padding-top:8px;font-weight:800}\n.mp-wt tfoot th{padding-left:8px}\n\n/* history */\n.mp-all{display:inline-flex;align-items:center;gap:4px;height:36px;font-size:13px;flex:none}\n.mp-hlist{display:flex;flex-direction:column;margin:0 -8px}\n.mp-hrow{display:flex;align-items:center;gap:10px;width:100%;min-height:60px;padding:8px;border:0;border-top:1px solid var(--border);background:none;text-align:left;font:inherit;color:var(--ink);cursor:pointer;border-radius:0}\n.mp-hrow:first-child{border-top:0}\n.mp-hrow:active{background:var(--bg)}\n.mp-hsk{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none}\n.mp-hsk[data-sk=\"reading\"],.mp-rec-ic[data-sk=\"reading\"]{background:var(--skill-reading-soft);color:var(--skill-reading)}\n.mp-hsk[data-sk=\"listening\"]{background:var(--skill-listening-soft);color:var(--skill-listening)}\n.mp-hsk[data-sk=\"writing\"]{background:var(--skill-writing-soft);color:var(--skill-writing)}\n.mp-hsk[data-sk=\"speaking\"]{background:var(--skill-speaking-soft);color:var(--skill-speaking)}\n.mp-hmain{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}\n.mp-hmain b{font:800 14px/19px var(--ah-font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mp-hmain span{font:600 12px/16px var(--ah-font-text);color:var(--ink-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mp-hres{flex:none;max-width:118px;display:flex;flex-direction:column;align-items:flex-end;gap:3px}\n.mp-hres b{font:800 13px/18px var(--ah-font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font-variant-numeric:tabular-nums}\n.mp-hres .ah-pill{height:22px;font-size:11px;padding:0 8px 0 6px;gap:5px}\n.mp-empty{margin:0;padding:12px;border-radius:12px;background:var(--surface-sunken);font:600 13px/18px var(--ah-font-text);color:var(--ink-secondary);text-align:center}\n\n/* trend */\n.mp-trend>svg{display:block;width:100%;height:auto;overflow:visible}\n.mp-trend .mp-g line{stroke:var(--border);stroke-width:1}\n.mp-trend text{font:600 10px/1 var(--ah-font-text);fill:var(--ink-tertiary)}\n.mp-trend text.mp-end{font:800 11px/1 var(--ah-font-text)}\n.mp-lgd{display:flex;flex-wrap:wrap;gap:4px 14px;font:700 12px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.mp-lgd span{display:inline-flex;align-items:center;gap:6px}\n.mp-lgd i{width:10px;height:10px;border-radius:3px;display:inline-block}\n.mp-lgd b{color:var(--success-600)}\n.mp-skills .ah-plot{gap:10px!important}\n\n/* Aimi */\n.mp-aimi{padding:14px 16px;display:flex;flex-direction:column;gap:12px;background:linear-gradient(180deg,var(--warm-50) 0%,var(--surface) 80%)}\n.mp-aimi-h{display:flex;align-items:center;gap:10px}\n.mp-aimi-av{width:44px;height:44px;border-radius:50%;background:var(--chick-100);display:grid;place-items:center;overflow:hidden;flex:none}\n.mp-aimi-av .ah-mascot{margin-top:6px}\n.mp-aimi-h p{margin:0;font:500 13px/19px var(--ah-font-text);color:var(--ink)}\n.mp-aimi-h p b{font-weight:800}\n\n.mp-toast{position:fixed;left:12px;right:12px;top:60px;z-index:240}\n.mp-toast .ah-toast{width:auto}\n",r:function(){
/* same demo data and seeded generator as the desktop Progress page: one record per day [reading, listening, writing, speaking, minutes]; "today" is Thu 08/10/2026 */
var TODAY=new Date(2026,9,8), FIRST=new Date(2026,5,1);
function p2(n){return (n<10?'0':'')+n;}
function iso(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function addD(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;}
function monday(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-(x.getDay()+6)%7);return x;}
function same(a,b){return !!(a&&b)&&a.getTime()===b.getTime();}
function fmtM(m){m=Math.round(m||0);if(!m)return '0m';var hh=Math.floor(m/60),mm=m%60;return hh?hh+'h'+(mm?' '+p2(mm)+'m':''):mm+'m';}
function dm(d){return p2(d.getDate())+'/'+p2(d.getMonth()+1);}
var FIX={'2026-09-28':[0,0,1,0,26],'2026-09-29':[0,0,0,0,0],'2026-09-30':[0,0,0,0,12],'2026-10-01':[0,0,0,0,30],'2026-10-02':[0,0,1,1,45],'2026-10-03':[1,0,0,0,58],'2026-10-04':[1,1,0,0,40],'2026-10-05':[1,1,0,0,52],'2026-10-06':[1,0,0,0,25],'2026-10-07':[0,0,1,1,48],'2026-10-08':[0,1,0,0,20]};
var ACT=(function(){var seed=287,o={};function rnd(){seed=seed*16807%2147483647;return (seed-1)/2147483646;}
  for(var d=new Date(FIRST);d<=TODAY;d=addD(d,1)){var a=[0,0,0,0,0],r=rnd();
    if(r<0.5){var n=1+(rnd()<0.35?1:0)+(rnd()<0.1?1:0);for(var i=0;i<n;i++){var x=rnd(),s=x<0.38?0:x<0.68?1:x<0.86?2:3;a[s]++;a[4]+=[30,22,36,8][s]+Math.round(rnd()*12);}}
    else if(r<0.6){a[4]=8+Math.round(rnd()*14);}
    o[iso(d)]=FIX[iso(d)]||a;}
  return o;})();
function rec(d){return ACT[iso(d)]||[0,0,0,0,0];}
function nT(a){return a[0]+a[1]+a[2]+a[3];}
function sumRange(a,b){var s=[0,0,0,0,0];for(var d=new Date(a);d<=b&&d<=TODAY;d=addD(d,1)){var r=rec(d);for(var i=0;i<5;i++)s[i]+=r[i];}return s;}
var streak=0;for(var d0=new Date(TODAY);nT(rec(d0))>0;d0=addD(d0,-1))streak++;
var best=21,run=0;for(var d1=new Date(FIRST);d1<=TODAY;d1=addD(d1,1)){if(nT(rec(d1))>0){run++;if(run>best)best=run;}else run=0;}
var THISW=monday(TODAY), W8=sumRange(addD(THISW,-49),TODAY), CW=sumRange(THISW,TODAY);
var SK=[['reading','Reading','book-open'],['listening','Listening','headphones'],['writing','Writing','pen-line'],['speaking','Speaking','mic']];
var SKN={},SKI={};SK.forEach(function(x){SKN[x[0]]=x[1];SKI[x[0]]=x[2];});
var D7=[0,1,2,3,4,5,6];
return (h(A.LangProvider,{defaultLang:'vi'},h(function Page(){ var t=A.useT(); var lang=A.useLang().lang; var CX=window.__PX_CTX||{};
var tab=React.useState(CX.progressTab||'all');
var wk=React.useState(THISW);
var pick=React.useState(TODAY);
var mon=React.useState([TODAY.getFullYear(),TODAY.getMonth()]);
var toast=React.useState(null);
var retried=React.useState(false);
React.useEffect(function(){ if(!toast[0]) return; var tm=setTimeout(function(){toast[1](null);},3200); return function(){clearTimeout(tm);}; },[toast[0]]);
var WD=lang==='en'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['T2','T3','T4','T5','T6','T7','CN'];
var WDL=lang==='en'?['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']:['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
var tabSk={r:0,l:1,w:2,s:3}[tab[0]];
function goWeek(m){wk[1](m);var th=addD(m,3);mon[1]([th.getFullYear(),th.getMonth()]);}
function pickDay(d){pick[1](d);wk[1](monday(d));}
function toWeek(){var el=document.getElementById('mp-week');if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'start'});}
function wdi(d){return (d.getDay()+6)%7;}
function skillsTxt(r){var o=[];SK.forEach(function(s,i){if(r[i])o.push(r[i]+' '+s[1]);});return o.join(', ');}

/* ---------- skill chips ---------- */
var TABS=[['all',t('Tổng quan','Overall'),null],['r','Reading','book-open'],['l','Listening','headphones'],['w','Writing','pen-line'],['s','Speaking','mic'],['v',t('Từ vựng','Vocabulary'),'layers']];

/* ---------- Study calendar ---------- */
function Cal(){
  var y=mon[0][0],m=mon[0][1],first=new Date(y,m,1),last=new Date(y,m+1,0);
  var rows=[];for(var w=monday(first);w<=last;w=addD(w,7))rows.push(w);
  var ms=sumRange(first,last),mDays=0;for(var d=new Date(first);d<=last&&d<=TODAY;d=addD(d,1))if(nT(rec(d)))mDays++;
  var canPrev=first>FIRST,canNext=new Date(y,m+1,1)<=TODAY;
  var title=lang==='en'?MN[m]+' '+y:'Tháng '+p2(m+1)+' / '+y;
  var pd=pick[0], pr=pd?rec(pd):null, pn=pr?nT(pr):0;
  var info=pd?(pn?pn+t(' bài',pn>1?' tests':' test')+' ('+skillsTxt(pr)+') · '+fmtM(pr[4]):pr[4]?t('Có học, chưa nộp bài · ','Studied, nothing submitted · ')+fmtM(pr[4]):t('Không học','No study')):null;
  return h('section',{className:'ah-card mp-card','aria-labelledby':'mp-cal-t'},
    h('div',{className:'mp-head'},h('div',null,h('h2',{className:'mp-title',id:'mp-cal-t'},h(A.Icon,{name:'calendar',size:18}),t('Biểu đồ chăm chỉ','Study calendar')),h('p',{className:'mp-desc'},t('Chạm vào một ngày để xem tuần đó','Tap a day to see that week')))),
    h('div',{className:'mp-mnav'},
      h('button',{type:'button',className:'mp-ib',disabled:!canPrev,'aria-label':t('Tháng trước','Previous month'),onClick:function(){mon[1](m===0?[y-1,11]:[y,m-1]);}},h(A.Icon,{name:'chevron-left',size:18})),
      h('b',{className:'mp-mname','aria-live':'polite'},title),
      h('button',{type:'button',className:'mp-ib',disabled:!canNext,'aria-label':t('Tháng sau','Next month'),onClick:function(){mon[1](m===11?[y+1,0]:[y,m+1]);}},h(A.Icon,{name:'chevron-right',size:18}))),
    h('div',{className:'mp-cal',role:'grid','aria-label':title},
      h('div',{className:'mp-crow mp-chdr',role:'row'},WD.map(function(w){return h('span',{key:w,role:'columnheader'},w);})),
      rows.map(function(w,i){var sel=same(w,wk[0]);
        return h('div',{key:i,className:'mp-crow','data-sel':sel?'true':undefined,role:'row'},
          D7.map(function(j){var d=addD(w,j);if(d.getMonth()!==m)return h('span',{key:j,role:'gridcell'});
            var r=rec(d),n=nT(r),fut=d>TODAY,today=same(d,TODAY);
            var tip=fut?t('Chưa tới','Upcoming'):n?n+t(' bài · ',n>1?' tests · ':' test · ')+fmtM(r[4]):r[4]?t('Có học, chưa nộp · ','Studied, nothing submitted · ')+fmtM(r[4]):t('Không học','No study');
            return h('span',{key:j,role:'gridcell',className:'mp-cell'},h('button',{type:'button',className:'mp-day',disabled:fut,'data-l':fut||!n?undefined:Math.min(n,3),'data-study':!fut&&!n&&r[4]?'true':undefined,'data-today':today?'true':undefined,'data-pick':same(d,pick[0])?'true':undefined,'aria-label':WDL[j]+' '+dm(d)+(today?t(' (hôm nay)',' (today)'):'')+': '+tip,'aria-pressed':fut?undefined:same(d,pick[0]),onClick:function(){pickDay(d);}},d.getDate()));
          }));
      })),
    h('div',{className:'mp-legend','aria-hidden':true},
      h('span',null,h('i',{'data-l':1}),'1'),h('span',null,h('i',{'data-l':2}),'2'),h('span',null,h('i',{'data-l':3}),t('3+ bài/ngày','3+ tests/day')),
      h('span',null,h('i',{className:'mp-lg-dot'}),t('Có học, chưa nộp','Studied only')),
      h('span',null,h('i',{className:'mp-lg-today'}),t('Hôm nay','Today'))),
    pd?h('div',{className:'mp-dayinfo',role:'status'},h('div',null,h('b',null,WDL[wdi(pd)]+', '+dm(pd)+(same(pd,TODAY)?t(' · hôm nay',' · today'):'')),h('span',null,info)),
      h('button',{type:'button',className:'mp-go',onClick:toWeek},t('Xem tuần','See week'),h(A.Icon,{name:'arrow-down',size:14}))):null,
    h('div',{className:'mp-minis'},
      h('div',{className:'mp-mini mp-mini-fire'},h('b',{className:'ah-num'},h(A.Icon,{name:'flame',size:16}),streak+t(' ngày',' days')),h('span',null,t('Chuỗi · kỷ lục ','Streak · best ')+best)),
      h('div',{className:'mp-mini'},h('b',{className:'ah-num'},mDays),h('span',null,t('Ngày có nộp bài','Active days'))),
      h('div',{className:'mp-mini'},h('b',{className:'ah-num'},fmtM(ms[4])),h('span',null,nT(ms)+t(' bài trong tháng',' tests this month')))));
}

/* ---------- Weekly stats ---------- */
function Week(){
  var m0=wk[0],days=D7.map(function(i){return addD(m0,i);}),R=days.map(rec);
  var tot=sumRange(m0,addD(m0,6)),prev=sumRange(addD(m0,-7),addD(m0,-1));
  var past=days.filter(function(d){return d<=TODAY;}).length,active=R.filter(function(r,i){return days[i]<=TODAY&&nT(r)>0;}).length;
  var maxM=Math.max.apply(null,[60].concat(R.map(function(r){return r[4];})));
  var isCur=same(m0,THISW),canPrev=m0>monday(FIRST),end=addD(m0,6);
  function dl(c,p,f){var x=c-p;return {dir:x>0?'up':x<0?'down':'flat',txt:(x>0?'+':x<0?'−':'±')+f(Math.abs(x))};}
  var k=[
    ['clock',t('Thời gian học','Study time'),fmtM(tot[4]),dl(tot[4],prev[4],fmtM),true],
    ['list-checks',t('Bài đã nộp','Submitted'),nT(tot),dl(nT(tot),nT(prev),function(v){return String(v);})],
    ['calendar-clock',t('Ngày có nộp','Active days'),active+' / '+past,null],
    ['timer',t('TB mỗi ngày','Daily average'),fmtM(past?tot[4]/past:0),null]];
  function chips(r,all){var o=[];SK.forEach(function(s,j){if(r[j]||all)o.push(h('span',{key:j,className:'mp-cnt ah-num','data-sk':s[0],'data-zero':r[j]?undefined:'true','data-dim':tabSk!=null&&tabSk!==j?'true':undefined,title:s[1]},h(A.Icon,{name:s[2],size:12}),r[j],h('span',{className:'ah-sr'},' '+s[1])));});return o;}
  return h('section',{className:'ah-card mp-card',id:'mp-week','aria-labelledby':'mp-wk-t'},
    h('div',{className:'mp-head'},
      h('div',null,h('h2',{className:'mp-title',id:'mp-wk-t'},h(A.Icon,{name:'chart-column',size:18}),t('Thống kê tuần','Weekly stats')),h('p',{className:'mp-desc'},t('Bài nộp theo kỹ năng và thời gian học','Tests per skill and study time'))),
      h('button',{type:'button',className:'mp-now',disabled:isCur,onClick:function(){goWeek(THISW);pick[1](TODAY);}},t('Tuần này','This week'))),
    h('div',{className:'mp-mnav'},
      h('button',{type:'button',className:'mp-ib',disabled:!canPrev,'aria-label':t('Tuần trước','Previous week'),onClick:function(){goWeek(addD(m0,-7));pick[1](null);}},h(A.Icon,{name:'chevron-left',size:18})),
      h('b',{className:'mp-mname ah-num','aria-live':'polite'},dm(m0)+' – '+dm(end)+'/'+end.getFullYear(),isCur?h('span',{className:'mp-cur'},t('tuần này','this week')):null),
      h('button',{type:'button',className:'mp-ib',disabled:isCur,'aria-label':t('Tuần sau','Next week'),onClick:function(){goWeek(addD(m0,7));pick[1](null);}},h(A.Icon,{name:'chevron-right',size:18}))),
    h('div',{className:'mp-kpis'},k.map(function(x){return h('div',{key:x[0],className:'mp-kpi','data-accent':x[4]?'true':undefined},
      h('span',{className:'mp-kpi-l'},h(A.Icon,{name:x[0],size:14}),x[1]),h('b',{className:'mp-kpi-v ah-num'},x[2]),
      x[3]?h('span',{className:'mp-kpi-d','data-dir':x[3].dir},x[3].txt+t(' so với tuần trước',' vs last week')):h('span',{className:'mp-kpi-d','data-dir':'flat'},x[0]==='timer'?t('trên '+past+' ngày','over '+past+' days'):(isCur?t('ngày đã qua trong tuần','days so far'):t('ngày trong tuần','days in the week'))));})),
    h('div',{className:'mp-sklg','aria-hidden':true},SK.map(function(s,j){return h('span',{key:s[0],'data-dim':tabSk!=null&&tabSk!==j?'true':undefined},h(A.Icon,{name:s[2],size:13,style:{color:'var(--skill-'+s[0]+')'}}),s[1]);})),
    h('table',{className:'mp-wt'},
      h('caption',{className:'ah-sr'},t('Số bài đã nộp theo kỹ năng và thời gian học mỗi ngày','Tests submitted per skill and study time per day')),
      h('colgroup',null,h('col',{style:{width:84}}),h('col',null),h('col',{style:{width:98}})),
      h('thead',null,h('tr',null,h('th',{scope:'col'},t('Ngày','Day')),h('th',{scope:'col'},t('Bài đã nộp','Submitted')),h('th',{scope:'col'},t('Thời gian học','Study time')))),
      h('tbody',null,days.map(function(d,i){var r=R[i],fut=d>TODAY,today=same(d,TODAY);
        return h('tr',{key:i,'data-today':today?'true':undefined,'data-future':fut?'true':undefined,'data-pick':same(d,pick[0])&&!today?'true':undefined},
          h('th',{scope:'row'},h('span',{className:'mp-wd'},WD[i],today?h('span',{className:'mp-today'},t('Hôm nay','Today')):null),h('span',{className:'mp-date ah-num'},dm(d))),
          h('td',null,fut?h('span',{className:'mp-nil'},''):nT(r)?h('span',{className:'mp-cnts'},chips(r)):h('span',{className:'mp-nil'},r[4]?t('Chỉ ôn tập','Study only'):'–')),
          h('td',null,fut?h('span',{className:'mp-nil'},'—'):h('div',{className:'mp-tbar'},h('span',{className:'mp-tbar-track'},h('i',{className:'ah-fill',style:{width:(r[4]/maxM*100)+'%'}})),h('b',{className:'ah-num','data-zero':r[4]?undefined:'true'},fmtM(r[4])))));
      })),
      h('tfoot',null,h('tr',null,h('th',{scope:'row'},t('Tổng','Total')),h('td',null,h('span',{className:'mp-cnts'},chips(tot,true))),h('td',null,h('div',{className:'mp-tbar',style:{justifyContent:'flex-end'}},h('b',{className:'ah-num'},fmtM(tot[4]))))))));
}

/* ---------- Recent history (filters with the skill chip) ---------- */
var HIST=[['08/10/2026','listening','Cambridge-style Listening Test 3 · Section 1–2',t('Luyện tập','Practice'),'20:15','17/20','completed','practice'],
  ['07/10/2026','writing','Writing Task 2 — Technology & jobs',t('Luyện tập','Practice'),'40:12','Band 6.5','feedback-ready','practice'],
  ['07/10/2026','speaking','Part 1 — Hometown & hobbies',t('Luyện tập','Practice'),'04:30','Band 6.0','feedback-ready','practice'],
  ['06/10/2026','reading','Matching Headings — Ocean energy',t('Luyện lẻ','Single practice'),'12:40','5/7','completed','practice'],
  ['05/10/2026','reading','Cambridge-style Reading Test 3',t('Thi thử','Exam'),'58:20','30/40 · Band 7.0','completed','exam'],
  ['05/10/2026','listening','Section 2 — Museum tour',t('Luyện lẻ','Single practice'),'10:05','8/10','completed','practice'],
  ['04/10/2026','reading','The history of glass — T/F/NG',t('Luyện lẻ','Single practice'),'14:30','11/13','completed','practice'],
  ['04/10/2026','listening','Section 3 — Campus project',t('Luyện lẻ','Single practice'),'11:45','7/10','completed','practice'],
  ['03/10/2026','reading','Cambridge-style Test 2',t('Thi thử','Exam'),'54:12','31/40 · Band 7.0','completed','exam'],
  ['02/10/2026','writing','Writing Task 2 — Remote work',t('Luyện tập','Practice'),'38:05','Band 6.5','feedback-ready','practice'],
  ['02/10/2026','speaking','Part 2 — A place to revisit',t('Luyện tập','Practice'),'02:00','—','processing','practice'],
  ['01/10/2026','listening','Cambridge-style Listening Test 2',t('Thi thử','Exam'),'—','22/40','in-progress','exam'],
  ['30/09/2026','reading','Sleep and Memory — Sentence Completion',t('Luyện tập','Practice'),'—','2/5','in-progress','practice'],
  ['28/09/2026','writing','Writing Task 1 — Commuting chart',t('Thi thử','Exam'),'19:40','—','feedback-failed','exam']];
function Hist(){
  var SPL={completed:t('Hoàn thành','Completed'),'feedback-ready':t('Đã có phản hồi','Feedback ready'),processing:t('Đang chấm','Grading'),'in-progress':t('Đang làm','In progress'),'feedback-failed':t('Chưa có phản hồi','Feedback unavailable')};
  var f=tabSk!=null?SK[tabSk][0]:null;var rows=HIST.filter(function(r){return !f||r[1]===f;}).slice(0,5);
  return h('section',{className:'ah-card mp-card','aria-labelledby':'mp-h-t'},
    h('div',{className:'mp-head'},
      h('div',null,h('h2',{className:'mp-title',id:'mp-h-t'},h(A.Icon,{name:'history',size:18}),t('Lịch sử làm bài','Test history')),h('p',{className:'mp-desc'},(f?SK[tabSk][1]+' · ':'')+t(rows.length+' bài gần nhất, lưu tự động','Latest '+rows.length+', autosaved'))),
      h('a',{className:'ah-link mp-all',href:'/history'},t('Xem tất cả','See all'),h(A.Icon,{name:'arrow-right',size:14}))),
    rows.length?h('div',{className:'mp-hlist'},rows.map(function(r){
      var st=r[6]==='feedback-failed'&&retried[0]?'processing':r[6];
      var res=r[5]==='—'?(r[4]==='—'?t('Chưa nộp','Not submitted'):'—'):r[5];
      var hint=st==='in-progress'?t('làm tiếp','resume'):null;
      return h('button',{key:r[2],type:'button',className:'mp-hrow','data-skill':r[1],'data-status':st,'data-mode':r[7],'data-title':r[2],'data-score':r[5],'data-time':r[4],
          'aria-label':SKN[r[1]]+' · '+r[2]+' · '+r[0]+' · '+res,
          onClick:function(){ if(st==='processing') toast[1]({tone:'info',title:t('Aimi đang chấm bài này','Aimi is still grading this'),desc:t('Thường mất 1–2 phút. Có kết quả mình sẽ báo bạn.','Usually 1–2 minutes. We’ll notify you when it’s ready.')}); else if(st==='feedback-failed'){ retried[1](true); toast[1]({tone:'success',title:t('Đã gửi chấm lại','Sent for grading again'),desc:t('Bài làm vẫn được lưu an toàn.','Your answer is saved safely.')}); } }},
        h('span',{className:'mp-hsk','data-sk':r[1]},h(A.Icon,{name:SKI[r[1]],size:17})),
        h('span',{className:'mp-hmain'},h('b',null,r[2]),h('span',{className:'ah-num'},r[0].slice(0,5)+' · '+r[3]+(r[4]!=='—'?' · '+r[4]:'')+(hint?' · '+hint:''))),
        h('span',{className:'mp-hres'},h('b',null,res),h(A.StatusPill,{status:st},SPL[st])));
    })):h('p',{className:'mp-empty'},t('Chưa có bài nào cho kỹ năng này.','No attempts for this skill yet.')));
}

/* ---------- Accuracy trend (compact SVG sized for the phone) ---------- */
function Trend(){
  var L=['10/8','17/8','24/8','31/8','7/9','14/9','21/9','28/9'];
  var S=[['Reading','var(--skill-reading)',[58,61,60,66,68,71,70,74]],['Listening','var(--skill-listening)',[52,55,59,57,62,63,67,69]]];
  var W=340,H=176,pl=30,pr=34,pt=10,pb=22,lo=40,hi=80;
  function x(i){return pl+i/(L.length-1)*(W-pl-pr);} function y(v){return pt+(1-(v-lo)/(hi-lo))*(H-pt-pb);}
  var on=tab[0]==='r'?0:tab[0]==='l'?1:null;
  return h('section',{className:'ah-card mp-card mp-trend','aria-labelledby':'mp-tr-t'},
    h('div',{className:'mp-head'},h('div',null,h('h2',{className:'mp-title',id:'mp-tr-t'},h(A.Icon,{name:'trending-up',size:18}),t('Xu hướng độ chính xác','Accuracy trend')),h('p',{className:'mp-desc'},t('Trung bình theo tuần, 8 tuần gần đây','Weekly average, last 8 weeks')))),
    h('div',{className:'mp-lgd'},S.map(function(s){var d=s[2][7]-s[2][0];return h('span',{key:s[0]},h('i',{style:{background:s[1]}}),s[0]+' ',h('b',null,'+'+d+'%'));})),
    h('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':S.map(function(s){return s[0]+': '+s[2].join('%, ')+'%';}).join('; ')},
      h('g',{className:'mp-g'},[40,50,60,70,80].map(function(v){return h('g',{key:v},h('line',{x1:pl,x2:W-pr+6,y1:y(v),y2:y(v)}),h('text',{x:pl-6,y:y(v)+3,textAnchor:'end'},v+'%'));})),
      L.map(function(l,i){return h('text',{key:l,x:x(i),y:H-6,textAnchor:'middle'},l);}),
      S.map(function(s,k){var op=on==null||on===k?1:.3;return h('g',{key:s[0],style:{opacity:op}},
        h('polyline',{points:s[2].map(function(v,i){return x(i)+','+y(v);}).join(' '),fill:'none',stroke:s[1],strokeWidth:2.5,strokeLinejoin:'round',strokeLinecap:'round'}),
        s[2].map(function(v,i){return h('circle',{key:i,cx:x(i),cy:y(v),r:i===7?4.5:2.5,fill:i===7?s[1]:'var(--surface)',stroke:s[1],strokeWidth:2});}),
        h('text',{className:'mp-end',x:x(7)+8,y:y(s[2][7])+(k===0?-2:8),style:{fill:s[1]}},s[2][7]+'%'));})));
}

/* ---------- Band + question-type breakdown (changes with the chip) ---------- */
function QT(){
  var key=tab[0]==='all'?'r':tab[0];
  var D={
    r:[t('Reading theo dạng câu hỏi','Reading by question type'),[{label:'T / F / Not Given',value:81,detail:'47 / 58'},{label:'Multiple Choice',value:74,detail:'37 / 50'},{label:'Sentence Completion',value:63,detail:'22 / 35'},{label:'Matching Headings',value:52,detail:'13 / 25'}],'%'],
    l:[t('Listening theo dạng câu hỏi','Listening by question type'),[{label:'Form Completion',value:88,detail:'44 / 50'},{label:'Multiple Choice',value:72,detail:'36 / 50'},{label:'Map Labelling',value:61,detail:'11 / 18'},{label:'Note Completion',value:58,detail:'23 / 40'}],'%'],
    w:[t('Writing theo tiêu chí (Band ước tính)','Writing by criterion (estimated Band)'),[{label:'Task Response',value:6.5},{label:'Coherence & Cohesion',value:6.5},{label:'Lexical Resource',value:6.0},{label:'Grammar',value:6.0}],'b'],
    s:[t('Speaking theo tiêu chí (Band ước tính)','Speaking by criterion (estimated Band)'),[{label:'Fluency & Coherence',value:7.0},{label:'Lexical Resource',value:6.5},{label:'Grammar',value:6.0},{label:'Pronunciation',value:6.5}],'b'],
    v:[t('Từ vựng theo trạng thái','Words by status'),[{label:t('Đã thuộc','Mastered'),value:385},{label:t('Đang học','Learning'),value:42},{label:t('Mới','New'),value:10},{label:t('Cần ôn hôm nay','Due today'),value:18}],'n']}[key];
  var col={r:'reading',l:'listening',w:'writing',s:'speaking',v:'reading'}[key];
  return h('section',{className:'ah-card mp-card mp-skills','aria-labelledby':'mp-sk-t'},
    h('div',{className:'mp-head'},h('div',null,h('h2',{className:'mp-title',id:'mp-sk-t'},h(A.Icon,{name:'target',size:18}),t('Band ước tính theo kỹ năng','Estimated Band by skill')),h('p',{className:'mp-desc'},t('Mục tiêu Band 7.0 · ước tính, không phải điểm chính thức','Target Band 7.0 · estimates, not official scores')))),
    h(A.BarChart,{labelWidth:76,max:9,format:function(v){return v.toFixed(1);},items:[{label:'Reading',value:7.0,color:'var(--skill-reading)'},{label:'Listening',value:6.5,color:'var(--skill-listening)'},{label:'Writing',value:6.0,color:'var(--skill-writing)'},{label:'Speaking',value:6.0,color:'var(--skill-speaking)'}]}),
    h('div',{className:'mp-split'}),
    h('div',null,h('h3',{className:'mp-sub'},D[0]),h('p',{className:'mp-desc'},t('30 ngày gần đây','Last 30 days'))),
    h(A.BarChart,{labelWidth:136,max:D[2]==='%'?100:D[2]==='b'?9:400,format:function(v){return D[2]==='%'?v+'%':D[2]==='b'?v.toFixed(1):String(v);},color:key==='v'?'var(--chick-600)':'var(--skill-'+col+')',items:D[1]}));
}

return h('div',{className:'mshell'},
  h('header',{className:'mtop'},h(A.Logo,{height:24}),h('span',{style:{flex:1}}),h('button',{type:'button',className:'ah-streakchip','aria-label':t('Chuỗi 7 ngày — xem lịch học','7-day streak — see calendar'),onClick:function(){var el=document.getElementById('mp-cal-t');if(el&&el.scrollIntoView)el.scrollIntoView({behavior:'smooth',block:'center'});}},h(A.Icon,{name:'flame',size:16}),streak),h('button',{type:'button',className:'ah-avatar','aria-label':t('Tài khoản','Account')},'LT')),
  h('div',{className:'mscroll'},h('div',{className:'mbody'},
    h('div',{className:'mp-intro'},h('h1',{className:'mh1'},t('Tiến bộ của bạn','Your progress')),h('p',null,t('Số liệu từ bài làm thật · Band chỉ là ước tính','From your real attempts · Bands are estimates'))),
    h('div',{className:'mchips',role:'group','aria-label':t('Phạm vi','Scope')},TABS.map(function(x){return h('button',{key:x[0],type:'button',className:'mchip','aria-pressed':tab[0]===x[0],onClick:function(){tab[1](x[0]);}},x[2]?h(A.Icon,{name:x[2],size:16}):null,x[1]);})),
    h('div',{className:'mp-stats'},
      h(A.StatTile,{label:t('Bài đã làm · 8 tuần','Tests · 8 weeks'),value:nT(W8),icon:'list-checks',delta:'+'+nT(CW)+t(' tuần này',' this week')}),
      h(A.StatTile,{label:t('Độ chính xác','Accuracy'),value:'72%',icon:'target',delta:t('+4% so với tháng trước','+4% vs last month')}),
      h(A.StatTile,{label:t('Thời gian học · 8 tuần','Study time · 8 weeks'),value:fmtM(W8[4]),icon:'clock',hint:t('TB ','Avg ')+fmtM(W8[4]/8)+t(' mỗi tuần',' per week')}),
      h(A.StatTile,{label:t('Từ đã thuộc','Words mastered'),value:385,icon:'star',accent:true,hint:t('18 từ cần ôn hôm nay','18 words due today')})),
    Cal(), Week(), Hist(), Trend(), QT(),
    h('section',{className:'ah-card mp-aimi','aria-label':t('Aimi gợi ý','Aimi recommends')},
      h('div',{className:'mp-aimi-h'},h('span',{className:'mp-aimi-av'},h(A.Mascot,{state:'ai',size:40})),h('p',null,h('b',null,t('Aimi gợi ý: ','Aimi suggests: ')),t('Matching Headings đang đúng 52% — luyện thêm 1 bài Passage 2 và ôn 18 từ đến hạn hôm nay.','Matching Headings is at 52% — try one more Passage 2 and review the 18 words due today.'))),
      h(A.Button,{variant:'navy',icon:'sparkles',block:true,onClick:function(){toast[1](null);window.dispatchEvent(new CustomEvent('ah-chat',{detail:{ask:'plan'}}));}},t('Nhờ Aimi lên kế hoạch hôm nay','Ask Aimi for today’s plan'))))),
  toast[0]?h('div',{className:'mp-toast'},h(A.Toast,{tone:toast[0].tone,title:toast[0].title,description:toast[0].desc,onClose:function(){toast[1](null);}})):null,
  h(A.BottomNav,{active:'progress'}));
})));}};
