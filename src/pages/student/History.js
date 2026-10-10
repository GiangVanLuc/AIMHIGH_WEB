/* Screen: History */
import React from 'react';
import A from '../../design-system';
var h = React.createElement;

export default {w:1280,g:"Pages · 3 Vocabulary & progress",css:"html,body{margin:0}body{padding:24px;background:var(--bg);font-family:var(--ah-font-text);color:var(--ink)}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}\nbody{padding:0!important;background:var(--bg)!important}\n.grid{display:grid;gap:16px}\n.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}\n.stack{display:flex;flex-direction:column;gap:12px}\n.spread{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}\n.h2{font:900 22px/30px var(--ah-font-display);letter-spacing:-.01em;margin:0}\n.h3{font:800 17px/24px var(--ah-font-display);margin:0}\n.muted{color:var(--ink-secondary)}\n.pk{font:800 14px/1 var(--ah-font-display);color:var(--ink-secondary);margin-right:10px}\n.passage{font:400 18px/32px var(--ah-font-text);color:var(--ink);max-width:68ch}\n.passage p{margin:0 0 20px}\n.q{font:600 16px/26px var(--ah-font-text);margin:0 0 12px}\n.list-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid var(--border)}\n.list-row:last-child{border-bottom:0}\n.kv{display:flex;flex-direction:column;gap:2px}.kv b{font:900 22px/28px var(--ah-font-display)}.kv span{font:600 13px/18px var(--ah-font-text);color:var(--ink-secondary)}\n.chip-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);font:700 13px/1 var(--ah-font-text);color:var(--ink);cursor:pointer}\n.chip-btn[aria-pressed=\"true\"]{background:var(--navy-900);border-color:var(--navy-900);color:#fff}\n/* History — full list, same rows and table style as the compact card on Progress */\n.ah-main{gap:16px;padding:24px 24px 112px}\n.ah-ph-title{font-size:28px;line-height:34px}\n.ah-ph-sub{font-size:14px;line-height:20px;margin-top:2px}\n.ah-tabs{gap:20px}\n.ah-tab{height:40px;font-size:14px}\n.hi-ph-link{display:inline-flex;align-items:center;gap:6px;font-size:14px}\n.hi-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}\n.hi-stat{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:var(--surface);border:1px solid var(--border);min-width:0}\n.hi-stat-ic{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;flex:none;background:var(--surface-sunken);color:var(--ink-secondary)}\n.hi-stat[data-tone=\"blue\"] .hi-stat-ic{background:var(--blue-50);color:var(--blue-700)}\n.hi-stat[data-tone=\"warn\"] .hi-stat-ic{background:var(--warning-50);color:var(--warning-700)}\n.hi-stat[data-tone=\"ok\"] .hi-stat-ic{background:var(--success-50);color:var(--success-600)}\n.hi-stat b{display:block;font:900 18px/22px var(--ah-font-display);color:var(--ink)}\n.hi-stat span{display:block;font:600 12px/16px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hi-stat > div{min-width:0}\n.hi-stat-btn{font:inherit;color:inherit;text-align:left;cursor:pointer;transition:border-color var(--dur-fast),box-shadow var(--dur-fast),background var(--dur-fast)}\n.hi-stat-btn:hover{border-color:var(--border-strong);box-shadow:var(--shadow-sm)}\n.hi-stat-btn[aria-pressed=\"true\"]{border-color:var(--blue-500);background:var(--blue-50);box-shadow:0 0 0 1px var(--blue-500)}\n.hi-stat-btn:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}\n.hi-card{padding:16px;display:flex;flex-direction:column;gap:12px}\n.hi-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.hi-bar .ah-tabs{flex:1;min-width:0;border-bottom:0}\n.hi-tools{display:flex;align-items:center;gap:8px}\n.hi-tools .ah-field{gap:0}\n.hi-tools .ah-input{min-width:0}\n.hi-sel select{min-width:150px}\n.hi-search{width:240px}\n.pg-hist-wrap{overflow-x:auto;margin:0 -4px}\n.pg-hist{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;font:500 13px/18px var(--ah-font-text)}\n.pg-hist th{padding:7px 8px;background:var(--surface-sunken);text-align:left;font:700 11px/14px var(--ah-font-text);color:var(--ink-secondary);white-space:nowrap}\n.pg-hist th:first-child{border-radius:8px 0 0 8px}.pg-hist th:last-child{border-radius:0 8px 8px 0}\n.pg-hist td{padding:7px 8px;border-bottom:1px solid var(--border);vertical-align:middle;white-space:nowrap}\n.pg-hist tbody tr:last-child td{border-bottom:0}\n.pg-hist tbody tr:not(.hi-month):hover td{background:var(--bg)}\n.pg-h-date{font-weight:700;color:var(--ink-secondary)}\n.pg-h-main{overflow:hidden}\n.pg-hist td:nth-child(2),.pg-hist th:nth-child(2){text-align:center}\n.pg-h-sk{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px}\n.pg-h-sk[data-sk=\"reading\"]{background:var(--skill-reading-soft);color:var(--skill-reading)}.pg-h-sk[data-sk=\"listening\"]{background:var(--skill-listening-soft);color:var(--skill-listening)}.pg-h-sk[data-sk=\"writing\"]{background:var(--skill-writing-soft);color:var(--skill-writing)}.pg-h-sk[data-sk=\"speaking\"]{background:var(--skill-speaking-soft);color:var(--skill-speaking)}\n.pg-hist .pg-h-view{color:var(--blue-700)}\n.pg-h-title{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis}\n.pg-h-mode{display:block;font:600 11px/14px var(--ah-font-text);color:var(--ink-tertiary)}\n.pg-h-res b{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis}\n.pg-h-dur{display:block;font:600 11px/14px var(--ah-font-text);color:var(--ink-tertiary)}\n.pg-h-act{text-align:right}\n.pg-hist .ah-btn-sm{height:30px;padding:0 10px;font-size:12px;gap:4px}\n.pg-hist .ah-pill{height:22px;font-size:11px}\n.hi-sort{display:inline-flex;align-items:center;gap:4px;border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;border-radius:4px}\n.hi-sort:hover{color:var(--ink)}\n.hi-sort:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}\n.hi-month td{padding:12px 8px 6px;border-bottom:1px solid var(--border);background:none}\n.hi-month b{font:800 12px/16px var(--ah-font-text);color:var(--ink);letter-spacing:.02em}\n.hi-month span{margin-left:8px;font:600 12px/16px var(--ah-font-text);color:var(--ink-tertiary)}\n.hi-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:4px;border-top:1px solid var(--border)}\n.hi-foot .ah-pager{margin-left:auto}\n.hi-note{display:flex;align-items:center;gap:6px;font:400 12px/16px var(--ah-font-text);color:var(--ink-tertiary);margin:0}\n.hi-empty .ah-empty{padding:28px 16px}\n@media (max-width:1000px){.hi-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.hi-search{width:180px}}\n@media (max-width:720px){.ah-main{padding:16px 16px 112px}.hi-tools{width:100%}.hi-search{flex:1}}\n",r:function(){
/* Same activity data as Progress (seeded generator + fixed last 11 days), so every row here matches a day on the study calendar. "Today" is Thu 08/10/2026. */
var TODAY=new Date(2026,9,8), FIRST=new Date(2026,5,1);
function p2(n){return (n<10?'0':'')+n;}
function iso(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function addD(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;}
function dmy(d){return p2(d.getDate())+'/'+p2(d.getMonth()+1)+'/'+d.getFullYear();}
var FIX={'2026-09-28':[0,0,1,0,26],'2026-09-29':[0,0,0,0,0],'2026-09-30':[0,0,0,0,12],'2026-10-01':[0,0,0,0,30],'2026-10-02':[0,0,1,1,45],'2026-10-03':[1,0,0,0,58],'2026-10-04':[1,1,0,0,40],'2026-10-05':[1,1,0,0,52],'2026-10-06':[1,0,0,0,25],'2026-10-07':[0,0,1,1,48],'2026-10-08':[0,1,0,0,20]};
var ACT=(function(){var seed=287,o={};function rnd(){seed=seed*16807%2147483647;return (seed-1)/2147483646;}
  for(var d=new Date(FIRST);d<=TODAY;d=addD(d,1)){var a=[0,0,0,0,0],r=rnd();
    if(r<0.5){var n=1+(rnd()<0.35?1:0)+(rnd()<0.1?1:0);for(var i=0;i<n;i++){var x=rnd(),s=x<0.38?0:x<0.68?1:x<0.86?2:3;a[s]++;a[4]+=[30,22,36,8][s]+Math.round(rnd()*12);}}
    else if(r<0.6){a[4]=8+Math.round(rnd()*14);}
    o[iso(d)]=FIX[iso(d)]||a;}
  return o;})();
var SK=['reading','listening','writing','speaking'], SKN={reading:'Reading',listening:'Listening',writing:'Writing',speaking:'Speaking'}, SKI={reading:'book-open',listening:'headphones',writing:'pen-line',speaking:'mic'};
/* mode keys: p = Practice, s = Single practice, e = Exam */
/* the 14 most recent attempts — identical to the history card on Progress */
var RECENT=[['2026-10-08','listening','Cambridge-style Listening Test 3 · Section 1–2','p','20:15','17/20','completed'],
  ['2026-10-07','writing','Writing Task 2 — Technology & jobs','p','40:12','Band 6.5','feedback-ready'],
  ['2026-10-07','speaking','Part 1 — Hometown & hobbies','p','04:30','Band 6.0','feedback-ready'],
  ['2026-10-06','reading','Matching Headings — Ocean energy','s','12:40','5/7','completed'],
  ['2026-10-05','reading','Cambridge-style Reading Test 3','e','58:20','30/40 · Band 7.0','completed'],
  ['2026-10-05','listening','Section 2 — Museum tour','s','10:05','8/10','completed'],
  ['2026-10-04','reading','The history of glass — T/F/NG','s','14:30','11/13','completed'],
  ['2026-10-04','listening','Section 3 — Campus project','s','11:45','7/10','completed'],
  ['2026-10-03','reading','Cambridge-style Test 2','e','54:12','31/40 · Band 7.0','completed'],
  ['2026-10-02','writing','Writing Task 2 — Remote work','p','38:05','Band 6.5','feedback-ready'],
  ['2026-10-02','speaking','Part 2 — A place to revisit','p','02:00','—','processing'],
  ['2026-10-01','listening','Cambridge-style Listening Test 2','e','—','22/40','in-progress'],
  ['2026-09-30','reading','Sleep and Memory — Sentence Completion','p','—','2/5','in-progress'],
  ['2026-09-28','writing','Writing Task 1 — Commuting chart','e','19:40','—','feedback-failed']];
/* older attempts: titles cycle through each skill's pool; kind → questions, minutes, mode */
var POOL={
  reading:[['Urban farming — Matching Headings','q7'],['The Whale Goes to Court','p13'],['Vitamins – To supplement or not?','p13'],['Why don’t we sleep? — Matching Features','q7'],['How maps make up our minds','p13'],['The myth of multitasking','p13'],['Cambridge-style Test 1','f40'],['Who owns the deep sea?','p13'],['The history of chocolate','p13'],['Coral reefs — Multiple Choice','q7'],['The origin of language','p13'],['Running out of sand','p13'],['Drawing lessons from history','p13'],['Rooftop gardens — Summary Completion','q7'],['When people are ‘deaf’ to music','p13']],
  listening:[['Section 1 — Booking a sports centre','s10'],['Section 2 — Community garden tour','s10'],['Section 3 — Group project discussion','s10'],['Section 4 — The history of maps','s10'],['Cambridge-style Listening Test 1','f40'],['Section 1 — Renting a flat','s10'],['Section 2 — Museum audio tour','s10'],['Section 4 — Ocean plastic','s10']],
  writing:[['Writing Task 1 — Process: recycling glass','t1'],['Writing Task 2 — Public transport funding','t2'],['Writing Task 1 — Map: town centre changes','t1'],['Writing Task 2 — Studying abroad','t2'],['Writing Task 1 — Bar chart: commuting','t1'],['Writing Task 2 — Working from home','t2']],
  speaking:[['Part 1 — Music & free time','k1'],['Part 2 — Describe a helpful person','k2'],['Part 3 — Discussing technology','k3'],['Part 2 — Describe a place you visited','k2'],['Part 1 — Hometown & daily life','k1'],['Part 3 — Tourism and the environment','k3']]};
var ROWS=(function(){
  var out=[],idx={reading:0,listening:0,writing:0,speaking:0},seed=97;
  function rnd(){seed=seed*16807%2147483647;return (seed-1)/2147483646;}
  function mmss(m){var s=Math.round(m*60);return p2(Math.floor(s/60))+':'+p2(s%60);}
  RECENT.forEach(function(r){var p=r[0].split('-');out.push({d:new Date(+p[0],+p[1]-1,+p[2]),sk:r[1],title:r[2],mode:r[3],dur:r[4],res:r[5],st:r[6]});});
  for(var d=new Date(2026,8,27);d>=FIRST;d=addD(d,-1)){var a=ACT[iso(d)];
    var lvl=d.getMonth()===5?0.55:d.getMonth()===6?0.6:d.getMonth()===7?0.63:0.68;
    for(var s=0;s<4;s++)for(var k=0;k<a[s];k++){var sk=SK[s],pool=POOL[sk],it=pool[idx[sk]++%pool.length],kind=it[1],f=Math.min(.95,lvl+(rnd()-.45)*.2),res,mode,dur,band=function(x){return (Math.round((x*9-0.6)*2)/2).toFixed(1);};
      if(kind==='f40'){var c=Math.round(40*f);res=c+'/40 · Band '+band(f);mode='e';dur=mmss((sk==='reading'?52:30)+rnd()*8);}
      else if(kind==='p13'){res=Math.round(13*f)+'/13';mode='s';dur=mmss(17+rnd()*5);}
      else if(kind==='q7'){res=Math.round(7*f)+'/7';mode='s';dur=mmss(10+rnd()*4);}
      else if(kind==='s10'){res=Math.round(10*f)+'/10';mode='s';dur=mmss(8+rnd()*4);}
      else if(kind==='t1'||kind==='t2'){res='Band '+(rnd()<.45?'6.0':rnd()<.5?'5.5':'6.5');mode=rnd()<.25?'e':'p';dur=mmss(kind==='t1'?18+rnd()*4:36+rnd()*5);}
      else {res='Band '+(rnd()<.6?'6.0':'5.5');mode='p';dur=mmss(kind==='k2'?2+rnd()*1.5:4+rnd()*1.5);}
      out.push({d:new Date(d),sk:sk,title:it[0],mode:mode,dur:dur,res:res,st:(sk==='writing'||sk==='speaking')?'feedback-ready':'completed'});}}
  out.forEach(function(r,i){r.id='h'+i;});
  return out;})();
var COUNT={all:ROWS.length};SK.forEach(function(s){COUNT[s]=ROWS.filter(function(r){return r.sk===s;}).length;});
var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function fold(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');}
return (h(A.LangProvider,{defaultLang:'vi'},h(function Page(){ var t=A.useT(); var lang=A.useLang().lang;
var tab=React.useState('all'), mode=React.useState('all'), q=React.useState(''), st=React.useState(null), asc=React.useState(false), page=React.useState(1);
function reset(fn){return function(v){fn(v);page[1](1);};}
var MODE={p:t('Luyện tập','Practice'),s:t('Luyện lẻ','Single practice'),e:t('Thi thử','Exam')};
var STF={todo:['in-progress'],wait:['processing','feedback-failed']};
var rows=ROWS.filter(function(r){
  if(tab[0]!=='all'&&r.sk!==tab[0])return false;
  if(mode[0]!=='all'&&r.mode!==mode[0])return false;
  if(st[0]==='done'&&(r.st==='in-progress'))return false;
  if(st[0]&&st[0]!=='done'&&STF[st[0]].indexOf(r.st)<0)return false;
  if(q[0].trim()&&fold(r.title).indexOf(fold(q[0].trim()))<0)return false;
  return true;});
if(asc[0])rows=rows.slice().reverse();
var PER=12,pages=Math.max(1,Math.ceil(rows.length/PER)),pg=Math.min(page[0],pages),shown=rows.slice((pg-1)*PER,pg*PER);
var monthN={};rows.forEach(function(r){var k=r.d.getFullYear()*12+r.d.getMonth();monthN[k]=(monthN[k]||0)+1;});
var nTodo=ROWS.filter(function(r){return r.st==='in-progress';}).length,nWait=ROWS.filter(function(r){return r.st==='processing'||r.st==='feedback-failed';}).length;
var STATS=[['done','list-checks','ok',ROWS.length-nTodo,t('Bài đã nộp từ 01/06','Submitted since 01/06')],['todo','clock','blue',nTodo,t('Đang làm dở · làm tiếp','In progress · resume')],['wait','refresh-cw','warn',nWait,t('Đang chấm / cần chấm lại','Being marked / needs retry')],[null,'timer',null,'7 '+t('ngày','days'),t('Chuỗi hiện tại · kỷ lục 21','Current streak · best 21')]];
function body(){
  var trs=[],lastM=null;
  shown.forEach(function(r){var k=r.d.getFullYear()*12+r.d.getMonth();
    if(k!==lastM){lastM=k;trs.push(h('tr',{key:'m'+k,className:'hi-month'},h('td',{colSpan:6},h('b',null,lang==='en'?MN[r.d.getMonth()]+' '+r.d.getFullYear():'Tháng '+p2(r.d.getMonth()+1)+' / '+r.d.getFullYear()),h('span',null,monthN[k]+t(' bài',monthN[k]>1?' attempts':' attempt')))));}
    var act=r.st==='in-progress'?h(A.Button,{size:'sm',variant:'secondary',iconRight:'arrow-right'},t('Làm tiếp','Resume')):r.st==='feedback-failed'?h(A.Button,{size:'sm',variant:'secondary',icon:'refresh-cw'},t('Chấm lại','Retry')):h(A.Button,{size:'sm',variant:'ghost',className:'pg-h-view'},t('Xem kết quả','View result'));
    trs.push(h('tr',{key:r.id},h('td',{className:'pg-h-date ah-num'},dmy(r.d)),h('td',null,h('span',{className:'pg-h-sk','data-sk':r.sk,title:SKN[r.sk]},h(A.Icon,{name:SKI[r.sk],size:15}),h('span',{className:'ah-sr'},SKN[r.sk]))),
      h('td',{className:'pg-h-main'},h('b',{className:'pg-h-title',title:r.title},r.title),h('span',{className:'pg-h-mode'},MODE[r.mode])),
      h('td',{className:'ah-num pg-h-res'},h('b',null,r.res),h('span',{className:'pg-h-dur'},r.dur==='—'?t('Chưa nộp','Not submitted'):r.dur)),h('td',null,h(A.StatusPill,{status:r.st})),h('td',{className:'pg-h-act'},act)));});
  return trs;}
var from=rows.length?(pg-1)*PER+1:0,to=Math.min(pg*PER,rows.length);
var filtered=tab[0]!=='all'||mode[0]!=='all'||st[0]||q[0].trim();
return h(A.AppShell,{active:null},
  h(A.PageHeader,{title:t('Lịch sử làm bài','Test history'),sub:t(ROWS.length+' bài từ 01/06/2026 · mọi bài làm đều được lưu tự động','Every attempt since 01/06/2026 · '+ROWS.length+' in total, all autosaved'),actions:h('a',{className:'ah-link hi-ph-link',href:'/progress'},h(A.Icon,{name:'trending-up',size:16}),t('Xem biểu đồ tiến bộ','See progress charts'))}),
  h('div',{className:'hi-stats'},STATS.map(function(s,i){var inner=[h('span',{key:'i',className:'hi-stat-ic'},h(A.Icon,{name:s[1],size:16})),h('div',{key:'t'},h('b',{className:'ah-num'},s[3]),h('span',null,s[4]))];
    return s[0]?h('button',{key:i,type:'button',className:'hi-stat hi-stat-btn','data-tone':s[2],'aria-pressed':st[0]===s[0],title:t('Lọc theo trạng thái này','Filter by this status'),onClick:function(){st[1](st[0]===s[0]?null:s[0]);page[1](1);}},inner):h('div',{key:i,className:'hi-stat'},inner);})),
  h('section',{className:'ah-card hi-card','aria-label':t('Danh sách bài đã làm','Attempt list')},
    h('div',{className:'hi-bar'},
      h(A.Tabs,{value:tab[0],onChange:reset(tab[1]),label:t('Kỹ năng','Skill'),items:[{id:'all',label:t('Tất cả','All'),count:COUNT.all}].concat(SK.map(function(s){return {id:s,label:SKN[s],count:COUNT[s]};}))}),
      h('div',{className:'hi-tools'},
        h(A.Select,{size:'sm',className:'hi-sel','aria-label':t('Chế độ','Mode'),value:mode[0],onChange:function(e){mode[1](e.target.value);page[1](1);},options:[{value:'all',label:t('Mọi chế độ','All modes')},{value:'p',label:MODE.p},{value:'s',label:MODE.s},{value:'e',label:MODE.e}]}),
        h(A.SearchField,{size:'sm',className:'hi-search',value:q[0],onChange:reset(q[1]),placeholder:t('Tìm theo tên bài','Search by title'),label:t('Tìm bài','Search attempts')}))),
    rows.length?h('div',{className:'pg-hist-wrap'},h('table',{className:'pg-hist'},
      h('caption',{className:'ah-sr'},t('Lịch sử làm bài, ','Test history, ')+from+'–'+to+t(' trên ',' of ')+rows.length),
      h('colgroup',null,h('col',{style:{width:104}}),h('col',{style:{width:68}}),h('col',null),h('col',{style:{width:150}}),h('col',{style:{width:150}}),h('col',{style:{width:120}})),
      h('thead',null,h('tr',null,
        h('th',{scope:'col','aria-sort':asc[0]?'ascending':'descending'},h('button',{type:'button',className:'hi-sort',onClick:function(){asc[1](!asc[0]);page[1](1);},'aria-label':asc[0]?t('Ngày: cũ nhất trước. Bấm để xếp mới nhất trước','Date: oldest first. Click for newest first'):t('Ngày: mới nhất trước. Bấm để xếp cũ nhất trước','Date: newest first. Click for oldest first')},t('Ngày','Date'),h(A.Icon,{name:asc[0]?'arrow-up':'arrow-down',size:12}))),
        [t('Kỹ năng','Skill'),t('Bài · chế độ','Test · mode'),t('Kết quả · thời gian','Result · time'),t('Trạng thái','Status'),''].map(function(c,i){return h('th',{key:i,scope:'col'},c);}))),
      h('tbody',null,body()))):
      h('div',{className:'hi-empty'},h(A.EmptyState,{compact:true,mascot:'default',title:t('Không có bài nào khớp bộ lọc','No attempts match these filters'),description:t('Thử bỏ bớt bộ lọc hoặc tìm bằng từ khác.','Try removing a filter or searching another word.'),action:{label:t('Xoá bộ lọc','Clear filters'),onClick:function(){tab[1]('all');mode[1]('all');st[1](null);q[1]('');page[1](1);}}})),
    rows.length?h('div',{className:'hi-foot'},
      h('p',{className:'hi-note'},h(A.Icon,{name:'info',size:14}),t('Band là ước tính, không phải điểm IELTS chính thức.','Bands are estimates, not official IELTS scores.')),
      h(A.Pagination,{page:pg,onChange:page[1],totalPages:pages,summary:from+'–'+to+t(' trên ',' of ')+rows.length+(filtered?t(' (đã lọc)',' (filtered)'):'')})):null));
})));}};
