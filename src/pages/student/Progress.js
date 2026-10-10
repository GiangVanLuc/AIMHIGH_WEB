/* Screen: Progress */
import React from 'react';
import A from '../../design-system';
var h = React.createElement;

export default {w:1280,g:"Pages \u00b7 3 Vocabulary & progress",css:"html,body{margin:0}body{padding:24px;background:var(--bg);font-family:var(--ah-font-text);color:var(--ink)}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}\nbody{padding:0!important;background:var(--bg)!important}\n.grid{display:grid;gap:16px}\n.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}\n.stack{display:flex;flex-direction:column;gap:12px}\n.spread{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}\n.h2{font:900 22px/30px var(--ah-font-display);letter-spacing:-.01em;margin:0}\n.h3{font:800 17px/24px var(--ah-font-display);margin:0}\n.muted{color:var(--ink-secondary)}\n.pk{font:800 14px/1 var(--ah-font-display);color:var(--ink-secondary);margin-right:10px}\n.passage{font:400 18px/32px var(--ah-font-text);color:var(--ink);max-width:68ch}\n.passage p{margin:0 0 20px}\n.q{font:600 16px/26px var(--ah-font-text);margin:0 0 12px}\n.list-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid var(--border)}\n.list-row:last-child{border-bottom:0}\n.kv{display:flex;flex-direction:column;gap:2px}.kv b{font:900 22px/28px var(--ah-font-display)}.kv span{font:600 13px/18px var(--ah-font-text);color:var(--ink-secondary)}\n.chip-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);font:700 13px/1 var(--ah-font-text);color:var(--ink);cursor:pointer}\n.chip-btn[aria-pressed=\"true\"]{background:var(--navy-900);border-color:var(--navy-900);color:#fff}\n/* Progress — compact overview: everything important fits in ~1.5 screens */\n.ah-main{gap:16px;padding:24px 24px 112px}\n.ah-ph-title{font-size:28px;line-height:34px}\n.ah-ph-sub{font-size:14px;line-height:20px;margin-top:2px}\n.ah-tabs{gap:20px}\n.ah-tab{height:40px;font-size:14px}\n.pg-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}\n.pg-stats .ah-stat{padding:12px 16px;gap:2px}\n.pg-stats .ah-stat-value{font-size:24px;line-height:30px}\n.pg-stats .ah-stat .ah-hint{font-size:12px;line-height:16px}\n.pg-row{display:grid;gap:16px;align-items:stretch}\n.pg-r1{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}\n.pg-r2{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}\n.pg-r3{grid-template-columns:minmax(0,8fr) minmax(0,4fr)}\n.pg-row .ah-chart{padding:16px;gap:10px}\n.pg-row .ah-chart-title{font-size:16px;line-height:22px}\n.pg-row .ah-chart-desc{font-size:12px;line-height:16px}\n.pg-row .ah-legend{font-size:12px}\n.pg-card{padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}\n.pg-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}\n.pg-title{display:flex;align-items:center;gap:8px;margin:0;font:800 16px/22px var(--ah-font-display);color:var(--ink);letter-spacing:-.005em}\n.pg-title .ah-icon{color:var(--blue-600)}\n.pg-sub{margin:0;font:800 14px/20px var(--ah-font-display);color:var(--ink)}\n.pg-desc{margin:2px 0 0;font:400 12px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.pg-split{height:1px;background:var(--border);margin:2px 0}\n.pg-mnav{display:flex;align-items:center;gap:4px;flex:none}\n.pg-mname{min-width:112px;text-align:center;font:800 13px/18px var(--ah-font-text);color:var(--ink)}\n.pg-ib{width:30px;height:30px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--ink);display:grid;place-items:center;cursor:pointer;transition:background var(--dur-fast),border-color var(--dur-fast)}\n.pg-ib:hover:not(:disabled){background:var(--surface-sunken);border-color:var(--border-strong)}\n.pg-ib:disabled{opacity:.35;cursor:default}\n.pg-now{height:30px;padding:0 10px;border-radius:8px;border:1px solid var(--border);background:var(--surface);font:700 12px/1 var(--ah-font-text);color:var(--blue-700);cursor:pointer}\n.pg-now:hover:not(:disabled){background:var(--blue-50);border-color:var(--blue-500)}\n.pg-now:disabled{color:var(--ink-tertiary);cursor:default;background:var(--surface-sunken)}\n.pg-ib:focus-visible,.pg-now:focus-visible,.pg-day:focus-visible,.pg-cal-wk:focus-visible,.pg-rec:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}\n\n/* calendar */\n.pg-cal-grid{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:2px}\n.pg-cal-row{display:grid;grid-template-columns:54px repeat(7,minmax(0,1fr));align-items:center;border-radius:12px;padding:2px 4px 2px 0;transition:background var(--dur-fast)}\n.pg-cal-row:not(.pg-cal-hdr):hover{background:var(--bg)}\n.pg-cal-row[data-sel=\"true\"],.pg-cal-row[data-sel=\"true\"]:hover{background:var(--blue-50)}\n.pg-cal-hdr span{font:700 11px/16px var(--ah-font-text);color:var(--ink-tertiary);text-align:center;letter-spacing:.02em}\n.pg-cal-hdr{padding-bottom:4px}\n.pg-cal-wk{height:30px;border:0;background:none;border-radius:8px;padding:0 0 0 8px;text-align:left;font:700 11px/16px var(--ah-font-text);color:var(--ink-tertiary);cursor:pointer;white-space:nowrap}\nbutton.pg-cal-wk:hover{color:var(--blue-700)}\n.pg-cal-row[data-sel=\"true\"] .pg-cal-wk{color:var(--blue-700)}\n.pg-cell{display:grid;place-items:center}\n.pg-day{position:relative;width:38px;height:38px;border-radius:50%;border:0;background:transparent;display:grid;place-items:center;font:700 14px/1 var(--ah-font-text);color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums;transition:transform var(--dur-fast) var(--ease-out),background var(--dur-fast)}\n.pg-day:hover{background:var(--surface-sunken)}\n.pg-day[data-l=\"1\"]{background:var(--heat-2)}\n.pg-day[data-l=\"2\"]{background:var(--heat-3)}\n.pg-day[data-l=\"3\"]{background:var(--heat-4);color:#fff}\n.pg-day[data-l]:hover{transform:scale(1.1)}\n.pg-day[data-study=\"true\"]::before{content:\"\";position:absolute;bottom:4px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--warning-500)}\n.pg-day[data-today=\"true\"]{box-shadow:inset 0 0 0 2px var(--navy-900)}\n.pg-day[data-pick=\"true\"]{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--blue-500)}\n.pg-day[data-today=\"true\"][data-pick=\"true\"]{box-shadow:inset 0 0 0 2px var(--navy-900),0 0 0 2px var(--surface),0 0 0 4px var(--blue-500)}\n.pg-day[data-future=\"true\"]{color:var(--ink-tertiary);opacity:.6}\n.pg-day[data-tip]:hover::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);z-index:5;white-space:nowrap;padding:5px 9px;border-radius:8px;background:var(--navy-900);color:#fff;font:700 12px/16px var(--ah-font-text);box-shadow:var(--shadow-md);pointer-events:none}\n.pg-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font:600 11px/16px var(--ah-font-text);color:var(--ink-secondary);padding-left:8px}\n.pg-legend span{display:inline-flex;align-items:center;gap:5px}\n.pg-legend i{width:12px;height:12px;border-radius:50%;display:inline-block}\n.pg-legend i[data-l=\"1\"]{background:var(--heat-2)}.pg-legend i[data-l=\"2\"]{background:var(--heat-3)}.pg-legend i[data-l=\"3\"]{background:var(--heat-4)}\n.pg-legend .pg-lg-dot{width:12px;height:12px;background:radial-gradient(circle,var(--warning-500) 0 2px,var(--surface-sunken) 2.5px)}\n.pg-legend .pg-lg-today{box-shadow:inset 0 0 0 2px var(--navy-900)}\n.pg-cal-foot{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:8px}\n.pg-mini{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:12px;background:var(--surface-sunken);min-width:0}\n.pg-mini > div{display:flex;flex-direction:column;min-width:0}\n.pg-mini b{font:900 17px/22px var(--ah-font-display);color:var(--ink)}\n.pg-mini span{font:600 11px/14px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.pg-mini-fire{background:var(--chick-100)}\n.pg-mini-fire > .ah-icon{color:#E5731A;flex:none}\n\n/* weekly stats */\n.pg-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}\n.pg-kpi{display:flex;flex-direction:column;gap:2px;padding:9px 12px;border-radius:12px;background:var(--surface-sunken);min-width:0}\n.pg-kpi[data-accent=\"true\"]{background:var(--blue-50)}\n.pg-kpi-l{display:flex;align-items:center;gap:5px;font:700 11px/14px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap}\n.pg-kpi[data-accent=\"true\"] .pg-kpi-l{color:var(--blue-700)}\n.pg-kpi-v{font:900 20px/26px var(--ah-font-display);color:var(--ink);letter-spacing:-.01em}\n.pg-kpi-d{font:700 11px/14px var(--ah-font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink-tertiary)}\n.pg-kpi-d[data-dir=\"up\"]{color:var(--success-600)}\n.pg-kpi-d[data-dir=\"down\"]{color:var(--warning-700)}\n.pg-wt-wrap{overflow-x:auto}\n.pg-wt{width:100%;border-collapse:separate;border-spacing:0;font:500 13px/18px var(--ah-font-text);color:var(--ink)}\n.pg-wt th,.pg-wt td{padding:6px 8px;text-align:center;border-bottom:1px solid var(--border);white-space:nowrap}\n.pg-wt thead th{padding:7px 8px;border-bottom:0;background:var(--surface-sunken);font:700 11px/14px var(--ah-font-text);color:var(--ink-secondary)}\n.pg-wt thead th:first-child{border-radius:8px 0 0 8px;text-align:left}\n.pg-wt thead th:last-child{border-radius:0 8px 8px 0}\n.pg-wt thead th[data-on=\"true\"]{background:var(--blue-100);color:var(--blue-700)}\n.pg-wt td[data-on=\"true\"]{background:rgba(53,109,255,.05)}\n.pg-dot{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px;vertical-align:0}\n.pg-dot[data-sk=\"reading\"]{background:var(--skill-reading)}.pg-dot[data-sk=\"listening\"]{background:var(--skill-listening)}.pg-dot[data-sk=\"writing\"]{background:var(--skill-writing)}.pg-dot[data-sk=\"speaking\"]{background:var(--skill-speaking)}\n.pg-wt tbody th{text-align:left;font-weight:600}\n.pg-wd{display:inline-block;width:30px;font:800 12px/16px var(--ah-font-text);color:var(--ink-secondary)}\n.pg-date{font:700 13px/18px var(--ah-font-text)}\n.pg-today{margin-left:6px;padding:1px 7px;border-radius:999px;background:var(--navy-900);color:#fff;font:800 10px/14px var(--ah-font-text);vertical-align:1px}\n.pg-wt tbody tr > *{transition:background var(--dur-fast)}\n.pg-wt tbody tr[data-today=\"true\"] > *{background:var(--warm-50)}\n.pg-wt tbody tr[data-pick=\"true\"] > *{background:var(--blue-50)}\n.pg-wt tbody tr[data-future=\"true\"] > *{color:var(--ink-tertiary)}\n.pg-wt tbody tr[data-future=\"true\"] .pg-wd{color:var(--ink-tertiary)}\n.pg-cnt{display:inline-grid;place-items:center;min-width:26px;height:22px;padding:0 7px;border-radius:7px;font:800 12px/1 var(--ah-font-text)}\n.pg-cnt[data-sk=\"reading\"]{background:var(--skill-reading-soft);color:var(--skill-reading)}\n.pg-cnt[data-sk=\"listening\"]{background:var(--skill-listening-soft);color:var(--skill-listening)}\n.pg-cnt[data-sk=\"writing\"]{background:var(--skill-writing-soft);color:var(--skill-writing)}\n.pg-cnt[data-sk=\"speaking\"]{background:var(--skill-speaking-soft);color:var(--skill-speaking)}\n.pg-nil{color:var(--ink-tertiary)}\n.pg-wt .pg-wt-time{width:32%;text-align:left}\n.pg-tbar{display:flex;align-items:center;gap:8px}\n.pg-tbar-track{flex:1;height:8px;border-radius:4px;background:var(--surface-sunken);overflow:hidden}\n.pg-tbar-track .ah-fill{display:block;border-radius:4px;background:linear-gradient(90deg,var(--blue-500),var(--blue-700))}\n.pg-tbar b{min-width:50px;text-align:right;font:800 12px/16px var(--ah-font-text)}\n.pg-tbar b[data-zero=\"true\"]{color:var(--ink-tertiary);font-weight:600}\n.pg-wt tfoot th,.pg-wt tfoot td{border-bottom:0;border-top:1.5px solid var(--ink);padding-top:8px;font-weight:800}\n.pg-wt tfoot th{text-align:left}\n\n/* charts */\n.pg-skills .ah-plot{gap:10px!important}\n\n/* history */\n.pg-all{display:inline-flex;align-items:center;gap:4px;font-size:13px;flex:none;margin-top:2px}\n.pg-hist-wrap{overflow-x:auto;margin:0 -4px}\n.pg-hist{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;font:500 13px/18px var(--ah-font-text)}\n.pg-hist th{padding:7px 8px;background:var(--surface-sunken);text-align:left;font:700 11px/14px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap}\n.pg-hist th:first-child{border-radius:8px 0 0 8px}.pg-hist th:last-child{border-radius:0 8px 8px 0}\n.pg-hist td{padding:7px 8px;border-bottom:1px solid var(--border);vertical-align:middle;white-space:nowrap}\n.pg-hist tbody tr:last-child td{border-bottom:0}\n.pg-hist tbody tr:hover td{background:var(--bg)}\n.pg-h-date{font-weight:700;color:var(--ink-secondary)}\n.pg-h-main{overflow:hidden}\n.pg-hist td:nth-child(2),.pg-hist th:nth-child(2){text-align:center}\n.pg-h-sk{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px}\n.pg-h-sk[data-sk=\"reading\"]{background:var(--skill-reading-soft);color:var(--skill-reading)}.pg-h-sk[data-sk=\"listening\"]{background:var(--skill-listening-soft);color:var(--skill-listening)}.pg-h-sk[data-sk=\"writing\"]{background:var(--skill-writing-soft);color:var(--skill-writing)}.pg-h-sk[data-sk=\"speaking\"]{background:var(--skill-speaking-soft);color:var(--skill-speaking)}\n.pg-hist .pg-h-view{color:var(--blue-700)}\n.pg-h-title{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis}\n.pg-h-mode{display:block;font:600 11px/14px var(--ah-font-text);color:var(--ink-tertiary)}\n.pg-h-res b{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis}\n.pg-h-dur{display:block;font:600 11px/14px var(--ah-font-text);color:var(--ink-tertiary)}\n.pg-h-act{text-align:right}\n.pg-hist .ah-btn-sm{height:30px;padding:0 10px;font-size:12px;gap:4px}\n.pg-hist .ah-pill{height:22px;font-size:11px}\n\n/* Aimi */\n.pg-aimi{background:linear-gradient(180deg,var(--warm-50) 0%,var(--surface) 70%)}\n.pg-aimi-h{display:flex;align-items:center;gap:10px}\n.pg-aimi-av{width:48px;height:48px;border-radius:50%;background:var(--chick-100);display:grid;place-items:center;overflow:hidden;flex:none}\n.pg-aimi-av .ah-mascot{margin-top:6px}\n.pg-recs{display:flex;flex-direction:column;gap:8px}\n.pg-rec{box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:1px solid var(--border);border-radius:12px;background:var(--surface);text-align:left;text-decoration:none;color:var(--ink);cursor:pointer;font:inherit;transition:border-color var(--dur-fast),box-shadow var(--dur-fast),transform var(--dur-fast) var(--ease-out)}\n.pg-rec:hover{border-color:var(--blue-500);box-shadow:var(--shadow-sm);transform:translateY(-1px)}\n.pg-rec-ic{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;flex:none}\n.pg-rec-ic[data-sk=\"reading\"]{background:var(--skill-reading-soft);color:var(--skill-reading)}\n.pg-rec-ic[data-sk=\"speaking\"]{background:var(--skill-speaking-soft);color:var(--skill-speaking)}\n.pg-rec-ic[data-sk=\"vocab\"]{background:var(--chick-100);color:var(--warning-700)}\n.pg-rec-t{flex:1;min-width:0;display:flex;flex-direction:column}\n.pg-rec-t b{font:800 13px/18px var(--ah-font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.pg-rec-t span{font:500 12px/16px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.pg-rec-go{color:var(--ink-tertiary);flex:none}\n.pg-askbtn{margin-top:auto}\n\n@media (max-width:1120px){.pg-r1,.pg-r2,.pg-r3{grid-template-columns:minmax(0,1fr)}}\n@media (max-width:720px){.pg-stats,.pg-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.pg-cal-foot{grid-template-columns:1fr}.ah-main{padding:16px 16px 112px}}\n",r:function(){
/* ---- demo data: one record per day [reading, listening, writing, speaking, minutes]; "today" is Thu 08/10/2026 ---- */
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
var best=21,run=0;/* all-time record (set before this calendar's range), same as the Dashboard streak card */for(var d1=new Date(FIRST);d1<=TODAY;d1=addD(d1,1)){if(nT(rec(d1))>0){run++;if(run>best)best=run;}else run=0;}
var THISW=monday(TODAY), W8=sumRange(addD(THISW,-49),TODAY), CW=sumRange(THISW,TODAY);
var SK=[['reading','Reading','book-open'],['listening','Listening','headphones'],['writing','Writing','pen-line'],['speaking','Speaking','mic']];
var SKN={},SKI={};SK.forEach(function(x){SKN[x[0]]=x[1];SKI[x[0]]=x[2];});
return (h(A.LangProvider,{defaultLang:'vi'},h(function Page(){ var t=A.useT(); var lang=A.useLang().lang; var CX=window.__PX_CTX||{};
var tab=React.useState(CX.progressTab||'all');
var wk=React.useState(THISW);
var pick=React.useState(TODAY);
var mon=React.useState([TODAY.getFullYear(),TODAY.getMonth()]);
var WD=lang==='en'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['T2','T3','T4','T5','T6','T7','CN'];
var WDL=lang==='en'?['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']:['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
var tabSk={r:0,l:1,w:2,s:3}[tab[0]];
function goWeek(m){wk[1](m);var th=addD(m,3);mon[1]([th.getFullYear(),th.getMonth()]);}
function pickDay(d){pick[1](d);wk[1](monday(d));}
var D7=[0,1,2,3,4,5,6];

/* ---------- Study calendar: which days had submissions ---------- */
function Cal(){
  var y=mon[0][0],m=mon[0][1],first=new Date(y,m,1),last=new Date(y,m+1,0);
  var rows=[];for(var w=monday(first);w<=last;w=addD(w,7))rows.push(w);
  var ms=sumRange(first,last),mDays=0;for(var d=new Date(first);d<=last&&d<=TODAY;d=addD(d,1))if(nT(rec(d)))mDays++;
  var canPrev=first>FIRST,canNext=new Date(y,m+1,1)<=TODAY;
  var title=lang==='en'?MN[m]+' '+y:'Tháng '+p2(m+1)+' / '+y;
  return h('section',{className:'ah-card pg-card pg-cal','aria-labelledby':'pg-cal-t'},
    h('div',{className:'pg-head'},
      h('div',null,h('h2',{className:'pg-title',id:'pg-cal-t'},h(A.Icon,{name:'calendar',size:18}),t('Biểu đồ chăm chỉ','Study calendar')),h('p',{className:'pg-desc'},t('Bấm vào ngày/tuần để xem thống kê','Click a day or week for its stats'))),
      h('div',{className:'pg-mnav'},
        h('button',{type:'button',className:'pg-ib',disabled:!canPrev,'aria-label':t('Tháng trước','Previous month'),onClick:function(){mon[1](m===0?[y-1,11]:[y,m-1]);}},h(A.Icon,{name:'chevron-left',size:16})),
        h('b',{className:'pg-mname','aria-live':'polite'},title),
        h('button',{type:'button',className:'pg-ib',disabled:!canNext,'aria-label':t('Tháng sau','Next month'),onClick:function(){mon[1](m===11?[y+1,0]:[y,m+1]);}},h(A.Icon,{name:'chevron-right',size:16})))),
    h('div',{className:'pg-cal-grid',role:'grid','aria-label':title},
      h('div',{className:'pg-cal-row pg-cal-hdr',role:'row'},h('span',{className:'pg-cal-wk',role:'columnheader','aria-label':t('Tuần','Week')}),WD.map(function(w){return h('span',{key:w,role:'columnheader'},w);})),
      rows.map(function(w,i){var sel=same(w,wk[0]);
        return h('div',{key:i,className:'pg-cal-row','data-sel':sel?'true':undefined,role:'row'},
          h('button',{type:'button',className:'pg-cal-wk','aria-pressed':sel,'aria-label':t('Xem tuần ','Show week ')+dm(w)+' – '+dm(addD(w,6)),onClick:function(){goWeek(w);pick[1](null);}},t('Tuần ','Wk ')+(i+1)),
          D7.map(function(j){var d=addD(w,j);if(d.getMonth()!==m)return h('span',{key:j,className:'pg-day-sp',role:'gridcell'});
            var r=rec(d),n=nT(r),fut=d>TODAY,today=same(d,TODAY);
            var tip=fut?t('Chưa tới','Upcoming'):n?n+t(' bài · ',n>1?' tests · ':' test · ')+fmtM(r[4]):r[4]?t('Có học, chưa nộp · ','Studied, nothing submitted · ')+fmtM(r[4]):t('Không học','No study');
            return h('span',{key:j,role:'gridcell',className:'pg-cell'},h('button',{type:'button',className:'pg-day','data-l':fut||!n?undefined:Math.min(n,3),'data-study':!fut&&!n&&r[4]?'true':undefined,'data-today':today?'true':undefined,'data-future':fut?'true':undefined,'data-pick':same(d,pick[0])?'true':undefined,'data-tip':(today?t('Hôm nay · ','Today · '):'')+tip,'aria-label':WDL[j]+' '+dm(d)+(today?t(' (hôm nay)',' (today)'):'')+': '+tip,'aria-pressed':same(d,pick[0]),onClick:function(){pickDay(d);}},d.getDate()));
          }));
      })),
    h('div',{className:'pg-legend','aria-hidden':true},
      h('span',null,h('i',{'data-l':1}),'1'),h('span',null,h('i',{'data-l':2}),'2'),h('span',null,h('i',{'data-l':3}),'3+ ',t('bài/ngày','tests/day')),
      h('span',null,h('i',{className:'pg-lg-dot'}),t('Có học, chưa nộp','Studied only')),
      h('span',null,h('i',{className:'pg-lg-today'}),t('Hôm nay','Today'))),
    h('div',{className:'pg-cal-foot'},
      h('div',{className:'pg-mini pg-mini-fire'},h(A.Icon,{name:'flame',size:18}),h('div',null,h('b',{className:'ah-num'},streak+t(' ngày',' days')),h('span',null,t('Chuỗi · kỷ lục ','Streak · best ')+best))),
      h('div',{className:'pg-mini'},h('div',null,h('b',{className:'ah-num'},mDays),h('span',null,t('Ngày có nộp bài','Active days')))),
      h('div',{className:'pg-mini'},h('div',null,h('b',{className:'ah-num'},fmtM(ms[4])),h('span',null,nT(ms)+t(' bài trong tháng',' tests this month'))))));
}

/* ---------- Weekly stats: tests per skill per day + study time ---------- */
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
  return h('section',{className:'ah-card pg-card pg-week','aria-labelledby':'pg-wk-t'},
    h('div',{className:'pg-head'},
      h('div',null,h('h2',{className:'pg-title',id:'pg-wk-t'},h(A.Icon,{name:'chart-column',size:18}),t('Thống kê tuần','Weekly stats')),h('p',{className:'pg-desc ah-num','aria-live':'polite'},dm(m0)+' – '+dm(end)+'/'+end.getFullYear()+(isCur?t(' · tuần này',' · this week'):''))),
      h('div',{className:'pg-mnav'},
        h('button',{type:'button',className:'pg-ib',disabled:!canPrev,'aria-label':t('Tuần trước','Previous week'),onClick:function(){goWeek(addD(m0,-7));pick[1](null);}},h(A.Icon,{name:'chevron-left',size:16})),
        h('button',{type:'button',className:'pg-now',disabled:isCur,onClick:function(){goWeek(THISW);pick[1](TODAY);}},t('Tuần này','This week')),
        h('button',{type:'button',className:'pg-ib',disabled:isCur,'aria-label':t('Tuần sau','Next week'),onClick:function(){goWeek(addD(m0,7));pick[1](null);}},h(A.Icon,{name:'chevron-right',size:16})))),
    h('div',{className:'pg-kpis'},k.map(function(x){return h('div',{key:x[0],className:'pg-kpi','data-accent':x[4]?'true':undefined},
      h('span',{className:'pg-kpi-l'},h(A.Icon,{name:x[0],size:14}),x[1]),h('b',{className:'pg-kpi-v ah-num'},x[2]),
      x[3]?h('span',{className:'pg-kpi-d','data-dir':x[3].dir},x[3].txt+t(' so với tuần trước',' vs last week')):h('span',{className:'pg-kpi-d','data-dir':'flat'},x[0]==='timer'?t('trên '+past+' ngày','over '+past+' days'):(isCur?t('ngày đã qua trong tuần','days so far'):t('ngày trong tuần','days in the week'))));})),
    h('div',{className:'pg-wt-wrap'},h('table',{className:'pg-wt'},
      h('caption',{className:'ah-sr'},t('Số bài đã nộp theo kỹ năng và thời gian học mỗi ngày','Tests submitted per skill and study time per day')),
      h('thead',null,h('tr',null,h('th',{scope:'col'},t('Ngày','Day')),SK.map(function(s,i){return h('th',{key:s[0],scope:'col','data-on':tabSk===i?'true':undefined},h('i',{className:'pg-dot','data-sk':s[0]}),s[1]);}),h('th',{scope:'col',className:'pg-wt-time'},t('Thời gian học','Study time')))),
      h('tbody',null,days.map(function(d,i){var r=R[i],fut=d>TODAY,today=same(d,TODAY);
        return h('tr',{key:i,'data-today':today?'true':undefined,'data-future':fut?'true':undefined,'data-pick':same(d,pick[0])?'true':undefined},
          h('th',{scope:'row'},h('span',{className:'pg-wd'},WD[i]),h('span',{className:'pg-date ah-num'},dm(d)),today?h('span',{className:'pg-today'},t('Hôm nay','Today')):null),
          [0,1,2,3].map(function(j){return h('td',{key:j,'data-on':tabSk===j?'true':undefined},r[j]?h('span',{className:'pg-cnt ah-num','data-sk':SK[j][0]},r[j]):h('span',{className:'pg-nil'},fut?'':'–'));}),
          h('td',{className:'pg-wt-time'},fut?h('span',{className:'pg-nil'},'—'):h('div',{className:'pg-tbar'},h('span',{className:'pg-tbar-track'},h('i',{className:'ah-fill',style:{width:(r[4]/maxM*100)+'%'}})),h('b',{className:'ah-num','data-zero':r[4]?undefined:'true'},fmtM(r[4])))));
      })),
      h('tfoot',null,h('tr',null,h('th',{scope:'row'},t('Tổng cộng','Total')),[0,1,2,3].map(function(j){return h('td',{key:j,'data-on':tabSk===j?'true':undefined},h('b',{className:'ah-num'},tot[j]));}),h('td',{className:'pg-wt-time'},h('b',{className:'ah-num'},fmtM(tot[4]))))))));
}

/* ---------- Band + question-type breakdown (changes with the tab) ---------- */
function QT(){
  var key=tab[0]==='all'?'r':tab[0];
  var D={
    r:[t('Reading theo dạng câu hỏi','Reading by question type'),[{label:'T / F / Not Given',value:81,detail:'47 / 58'},{label:'Multiple Choice',value:74,detail:'37 / 50'},{label:'Sentence Completion',value:63,detail:'22 / 35'},{label:'Matching Headings',value:52,detail:'13 / 25'}],'%'],
    l:[t('Listening theo dạng câu hỏi','Listening by question type'),[{label:'Form Completion',value:88,detail:'44 / 50'},{label:'Multiple Choice',value:72,detail:'36 / 50'},{label:'Map Labelling',value:61,detail:'11 / 18'},{label:'Note Completion',value:58,detail:'23 / 40'}],'%'],
    w:[t('Writing theo tiêu chí (Band ước tính)','Writing by criterion (estimated Band)'),[{label:'Task Response',value:6.5},{label:'Coherence & Cohesion',value:6.5},{label:'Lexical Resource',value:6.0},{label:'Grammar',value:6.0}],'b'],
    s:[t('Speaking theo tiêu chí (Band ước tính)','Speaking by criterion (estimated Band)'),[{label:'Fluency & Coherence',value:7.0},{label:'Lexical Resource',value:6.5},{label:'Grammar',value:6.0},{label:'Pronunciation',value:6.5}],'b'],
    v:[t('Từ vựng theo trạng thái','Words by status'),[{label:t('Đã thuộc','Mastered'),value:385},{label:t('Đang học','Learning'),value:42},{label:t('Mới','New'),value:10},{label:t('Cần ôn hôm nay','Due today'),value:18}],'n']}[key];
  var col={r:'reading',l:'listening',w:'writing',s:'speaking',v:'reading'}[key];
  return h('section',{className:'ah-card pg-card pg-skills','aria-labelledby':'pg-sk-t'},
    h('div',{className:'pg-head'},h('div',null,h('h2',{className:'pg-title',id:'pg-sk-t'},h(A.Icon,{name:'target',size:18}),t('Band ước tính theo kỹ năng','Estimated Band by skill')),h('p',{className:'pg-desc'},t('Mục tiêu Band 7.0 · ước tính, không phải điểm chính thức','Target Band 7.0 · estimates, not official scores')))),
    h(A.BarChart,{labelWidth:76,max:9,format:function(v){return v.toFixed(1);},items:[{label:'Reading',value:7.0,color:'var(--skill-reading)'},{label:'Listening',value:6.5,color:'var(--skill-listening)'},{label:'Writing',value:6.0,color:'var(--skill-writing)'},{label:'Speaking',value:6.0,color:'var(--skill-speaking)'}]}),
    h('div',{className:'pg-split'}),
    h('div',{className:'pg-head'},h('div',null,h('h3',{className:'pg-sub'},D[0]),h('p',{className:'pg-desc'},t('30 ngày gần đây','Last 30 days')))),
    h(A.BarChart,{labelWidth:150,max:D[2]==='%'?100:D[2]==='b'?9:400,format:function(v){return D[2]==='%'?v+'%':D[2]==='b'?v.toFixed(1):String(v);},color:'var(--skill-'+col+')',items:D[1]}));
}

/* ---------- Recent history (filters with the skill tab) ---------- */
var HIST=[['08/10/2026','listening','Cambridge-style Listening Test 3 · Section 1–2',t('Luyện tập','Practice'),'20:15','17/20','completed'],
  ['07/10/2026','writing','Writing Task 2 — Technology & jobs',t('Luyện tập','Practice'),'40:12','Band 6.5','feedback-ready'],
  ['07/10/2026','speaking','Part 1 — Hometown & hobbies',t('Luyện tập','Practice'),'04:30','Band 6.0','feedback-ready'],
  ['06/10/2026','reading','Matching Headings — Ocean energy',t('Luyện lẻ','Single practice'),'12:40','5/7','completed'],
  ['05/10/2026','reading','Cambridge-style Reading Test 3',t('Thi thử','Exam'),'58:20','30/40 · Band 7.0','completed'],
  ['05/10/2026','listening','Section 2 — Museum tour',t('Luyện lẻ','Single practice'),'10:05','8/10','completed'],
  ['04/10/2026','reading','The history of glass — T/F/NG',t('Luyện lẻ','Single practice'),'14:30','11/13','completed'],
  ['04/10/2026','listening','Section 3 — Campus project',t('Luyện lẻ','Single practice'),'11:45','7/10','completed'],
  ['03/10/2026','reading','Cambridge-style Test 2',t('Thi thử','Exam'),'54:12','31/40 · Band 7.0','completed'],
  ['02/10/2026','writing','Writing Task 2 — Remote work',t('Luyện tập','Practice'),'38:05','Band 6.5','feedback-ready'],
  ['02/10/2026','speaking','Part 2 — A place to revisit',t('Luyện tập','Practice'),'02:00','—','processing'],
  ['01/10/2026','listening','Cambridge-style Listening Test 2',t('Thi thử','Exam'),'—','22/40','in-progress'],
  ['30/09/2026','reading','Sleep and Memory — Sentence Completion',t('Luyện tập','Practice'),'—','2/5','in-progress'],
  ['28/09/2026','writing','Writing Task 1 — Commuting chart',t('Thi thử','Exam'),'19:40','—','feedback-failed']];
function Hist(){
  var f=tabSk!=null?SK[tabSk][0]:null;var rows=HIST.filter(function(r){return !f||r[1]===f;}).slice(0,6);
  return h('section',{className:'ah-card pg-card pg-hist-card','aria-labelledby':'pg-h-t'},
    h('div',{className:'pg-head'},
      h('div',null,h('h2',{className:'pg-title',id:'pg-h-t'},h(A.Icon,{name:'history',size:18}),t('Lịch sử làm bài','Test history')),h('p',{className:'pg-desc'},(f?SK[tabSk][1]+' · ':'')+t('Bài gần nhất, lưu tự động','Latest attempts, autosaved'))),
      h('a',{className:'ah-link pg-all',href:'/history'},t('Xem tất cả','See all'),h(A.Icon,{name:'arrow-right',size:14}))),
    h('div',{className:'pg-hist-wrap'},h('table',{className:'pg-hist'},
      h('colgroup',null,h('col',{style:{width:52}}),h('col',{style:{width:68}}),h('col',null),h('col',{style:{width:124}}),h('col',{style:{width:134}}),h('col',{style:{width:108}})),
      h('thead',null,h('tr',null,[t('Ngày','Date'),t('Kỹ năng','Skill'),t('Bài','Test'),t('Kết quả · thời gian','Result · time'),t('Trạng thái','Status'),''].map(function(c,i){return h('th',{key:i,scope:'col'},c);}))),
      h('tbody',null,rows.map(function(r,i){
        var act=r[6]==='in-progress'?h(A.Button,{size:'sm',variant:'secondary',iconRight:'arrow-right'},t('Làm tiếp','Resume')):r[6]==='feedback-failed'?h(A.Button,{size:'sm',variant:'secondary',icon:'refresh-cw'},t('Chấm lại','Retry')):h(A.Button,{size:'sm',variant:'ghost',className:'pg-h-view'},t('Xem kết quả','View result'));
        return h('tr',{key:i},h('td',{className:'pg-h-date ah-num'},r[0].slice(0,5)),h('td',null,h('span',{className:'pg-h-sk','data-sk':r[1],title:SKN[r[1]]},h(A.Icon,{name:SKI[r[1]],size:15}),h('span',{className:'ah-sr'},SKN[r[1]]))),
          h('td',{className:'pg-h-main'},h('b',{className:'pg-h-title',title:r[2]},r[2]),h('span',{className:'pg-h-mode'},r[3])),
          h('td',{className:'ah-num pg-h-res'},h('b',null,r[5]),h('span',{className:'pg-h-dur'},r[4]==='—'?t('Chưa nộp','Not submitted'):r[4])),h('td',null,h(A.StatusPill,{status:r[6]})),h('td',{className:'pg-h-act'},act));
      })))));
}

/* ---------- Aimi suggestions (compact) ---------- */
function Aimi(){
  var recs=[['reading','Matching Headings — Environment',t('7 câu · 12 phút · Trung bình','7 questions · 12 min · Medium')],['reading','Matching Headings — Technology',t('7 câu · 12 phút · Khó','7 questions · 12 min · Hard')],['speaking','Part 2 — Describe a skill you learned',t('1 câu · 4 phút · Ghi âm','1 cue card · 4 min · Recording')]];
  return h('section',{className:'ah-card pg-card pg-aimi','aria-labelledby':'pg-ai-t'},
    h('div',{className:'pg-aimi-h'},h('span',{className:'pg-aimi-av'},h(A.Mascot,{state:'ai',size:44})),h('div',null,h('h2',{className:'pg-title',id:'pg-ai-t'},t('Aimi gợi ý','Aimi recommends')),h('p',{className:'pg-desc'},t('Dựa trên 25 câu Matching Headings gần nhất (đúng 52%).','Based on your last 25 Matching Headings questions (52% correct).')))),
    h('div',{className:'pg-recs'},recs.map(function(r){var s=SK.filter(function(x){return x[0]===r[0];})[0];
      return h('button',{key:r[1],type:'button',className:'pg-rec','data-skill':r[0],'data-title':r[1]},h('span',{className:'pg-rec-ic','data-sk':r[0]},h(A.Icon,{name:s[2],size:16})),h('span',{className:'pg-rec-t'},h('b',null,r[1]),h('span',null,s[1]+' · '+r[2])),h(A.Icon,{name:'chevron-right',size:16,className:'pg-rec-go'}));}),
      h('a',{href:'/vocabulary',className:'pg-rec'},h('span',{className:'pg-rec-ic','data-sk':'vocab'},h(A.Icon,{name:'layers',size:16})),h('span',{className:'pg-rec-t'},h('b',null,t('Ôn 18 từ đến hạn hôm nay','Review 18 words due today')),h('span',null,t('Từ vựng · khoảng 10 phút','Vocabulary · about 10 min'))),h(A.Icon,{name:'chevron-right',size:16,className:'pg-rec-go'}))),
    h(A.Button,{variant:'navy',size:'sm',icon:'sparkles',block:true,className:'pg-askbtn',onClick:function(){window.dispatchEvent(new CustomEvent('ah-chat',{detail:{ask:'plan'}}));}},t('Nhờ Aimi lên kế hoạch hôm nay','Ask Aimi for today’s plan')));
}

return h(A.AppShell,{active:'progress'},
  h(A.PageHeader,{title:t('Tiến bộ của bạn','Your progress'),sub:t('Mọi số liệu lấy từ bài làm thật của bạn. Band là ước tính, không phải điểm chính thức.','Every number comes from your real attempts. Bands are estimates, not official scores.'),actions:h(A.Select,{size:'sm','aria-label':t('Khoảng thời gian','Range'),options:[t('8 tuần gần đây','Last 8 weeks'),t('6 tháng','6 months'),t('Từ đầu','All time')]})}),
  h(A.Tabs,{value:tab[0],onChange:tab[1],label:t('Phạm vi','Scope'),items:[{id:'all',label:t('Tổng quan','Overall')},{id:'r',label:'Reading'},{id:'l',label:'Listening'},{id:'w',label:'Writing'},{id:'s',label:'Speaking'},{id:'v',label:t('Từ vựng','Vocabulary')}]}),
  h('div',{className:'pg-stats'},
    h(A.StatTile,{label:t('Bài đã làm · 8 tuần','Tests · 8 weeks'),value:nT(W8),icon:'list-checks',delta:'+'+nT(CW)+t(' tuần này',' this week')}),
    h(A.StatTile,{label:t('Độ chính xác','Accuracy'),value:'72%',icon:'target',delta:t('+4% so với tháng trước','+4% vs last month')}),
    h(A.StatTile,{label:t('Thời gian học · 8 tuần','Study time · 8 weeks'),value:fmtM(W8[4]),icon:'clock',hint:t('TB ','Avg ')+fmtM(W8[4]/8)+t(' mỗi tuần',' per week')}),
    h(A.StatTile,{label:t('Từ đã thuộc','Words mastered'),value:385,icon:'star',accent:true,hint:t('18 từ cần ôn hôm nay','18 words due today')})),
  h('div',{className:'pg-row pg-r1'},Cal(),Week()),
  h('div',{className:'pg-row pg-r2'},
    h(A.ChartContainer,{title:t('Xu hướng độ chính xác','Accuracy trend'),description:t('Trung bình theo tuần, 8 tuần gần đây','Weekly average, last 8 weeks'),legend:[{label:'Reading',color:'var(--skill-reading)'},{label:'Listening',color:'var(--skill-listening)'}]},
      h(A.LineChart,{height:236,labels:['10/8','17/8','24/8','31/8','7/9','14/9','21/9','28/9'],max:100,format:function(v){return v+'%';},series:[{name:'Reading',color:'var(--skill-reading)',values:[58,61,60,66,68,71,70,74]},{name:'Listening',color:'var(--skill-listening)',values:[52,55,59,57,62,63,67,69]}]})),
    QT()),
  h('div',{className:'pg-row pg-r3'},Hist(),Aimi()));
})));}};
