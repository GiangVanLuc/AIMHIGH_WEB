/* Screen: FlashcardSession */
import React from 'react';
import A from '../../design-system';
var h = React.createElement;

export default {w:1280,g:"Pages \u00b7 3 Vocabulary & progress",css:"html,body{margin:0}body{padding:24px;background:var(--bg);font-family:var(--ah-font-text);color:var(--ink)}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}\nbody{padding:0!important;background:var(--bg)!important}\n.grid{display:grid;gap:16px}\n.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}\n.stack{display:flex;flex-direction:column;gap:12px}\n.spread{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}\n.h2{font:900 22px/30px var(--ah-font-display);letter-spacing:-.01em;margin:0}\n.h3{font:800 17px/24px var(--ah-font-display);margin:0}\n.muted{color:var(--ink-secondary)}\n.pk{font:800 14px/1 var(--ah-font-display);color:var(--ink-secondary);margin-right:10px}\n.passage{font:400 18px/32px var(--ah-font-text);color:var(--ink);max-width:68ch}\n.passage p{margin:0 0 20px}\n.q{font:600 16px/26px var(--ah-font-text);margin:0 0 12px}\n.list-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid var(--border)}\n.list-row:last-child{border-bottom:0}\n.kv{display:flex;flex-direction:column;gap:2px}.kv b{font:900 22px/28px var(--ah-font-display)}.kv span{font:600 13px/18px var(--ah-font-text);color:var(--ink-secondary)}\n.chip-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--border-strong);background:var(--surface);font:700 13px/1 var(--ah-font-text);color:var(--ink);cursor:pointer}\n.chip-btn[aria-pressed=\"true\"]{background:var(--navy-900);border-color:var(--navy-900);color:#fff}\n\n.qf-wrap{width:100%;max-width:640px;display:flex;flex-direction:column;gap:16px}\n.qf-count{display:flex;align-items:center;justify-content:space-between;font:700 14px/20px var(--ah-font-text)}\n.qf-count [data-k]{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px}\n.qf-count [data-k] b{font:900 16px/1 var(--ah-font-display)}\n[data-k=learn]{background:var(--warning-50);color:var(--warning-700)}[data-k=know]{background:var(--success-50);color:var(--success-600)}\n.qf-card{position:relative;min-height:340px;border-radius:22px;border:1px solid var(--border);background:var(--surface);box-shadow:var(--shadow-lg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:32px;cursor:pointer;color:var(--ink);text-align:center;transition:transform .25s var(--ease-out)}\n.qf-card[data-flip]{background:var(--chick-100)}.qf-card:focus-visible{outline:3px solid var(--focus-ring);outline-offset:3px}\n.qf-w{font:900 46px/54px var(--ah-font-display);letter-spacing:-.02em}.qf-m{font:800 28px/36px var(--ah-font-display);max-width:26ch}\n.qf-star{position:absolute;top:14px;right:16px;display:inline-flex;align-items:center;gap:4px;font:800 12px/16px var(--ah-font-text);color:var(--warning-700)}.qf-star svg{fill:var(--chick-400);color:var(--chick-600)}\n.qf-btns{display:flex;align-items:center;justify-content:center;gap:14px}\n.qf-b{display:inline-flex;align-items:center;gap:8px;height:56px;padding:0 22px;border-radius:999px;border:2px solid;font:900 16px/1 var(--ah-font-display);cursor:pointer;background:var(--surface)}\n.qf-b[data-k=learn]{border-color:var(--warning-500);color:var(--warning-700)}.qf-b[data-k=know]{border-color:var(--success-500);color:var(--success-600)}\n.qf-b:hover{transform:translateY(-1px)}.qf-b:focus-visible{outline:3px solid var(--focus-ring);outline-offset:2px}\n.qf-b kbd{font:700 12px/1 var(--ah-font-text);padding:3px 6px;border-radius:6px;background:var(--surface-sunken);color:var(--ink-secondary)}\n.qf-done{width:100%;max-width:640px;display:flex;flex-direction:column;align-items:center;gap:16px;padding:28px;text-align:center}\n.qf-big{margin:0;font:900 32px/40px var(--ah-font-display)}\n.qf-piles{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}.qf-piles>div{display:flex;flex-direction:column;gap:2px;padding:14px;border-radius:16px;font:700 14px/20px var(--ah-font-text)}.qf-piles b{font:900 30px/1 var(--ah-font-display)}\n",r:function(){return (h(A.LangProvider,{defaultLang:'vi'},h(function Page(){ var t=A.useT(); var lang=A.useLang().lang; var CX=window.__PX_CTX||{}; var GO=function(n,c,f){ if(window.__PX_GO) window.__PX_GO(n,c,f); };
var W=[
 {w:'mitigate',ipa:'/ˈmɪtɪɡeɪt/',pos:'verb',m:t('giảm nhẹ, làm dịu','to make something less harmful'),ex:'Planting trees can ___ air pollution.'},
 {w:'sustainable',ipa:'/səˈsteɪnəbl/',pos:'adjective',m:t('bền vững','able to continue without causing damage'),ex:'Cities need a ___ water supply.'},
 {w:'emission',ipa:'/iˈmɪʃn/',pos:'noun',m:t('khí thải','gas sent out into the air'),ex:'Car ___s are the main cause of smog.'},
 {w:'deforestation',ipa:'/ˌdiːˌfɒrɪˈsteɪʃn/',pos:'noun',m:t('nạn phá rừng','cutting down large areas of forest'),ex:'___ destroys the homes of many animals.'},
 {w:'renewable',ipa:'/rɪˈnjuːəbl/',pos:'adjective',m:t('tái tạo được','replaced naturally, never used up'),ex:'Solar power is a ___ source of energy.'},
 {w:'habitat',ipa:'/ˈhæbɪtæt/',pos:'noun',m:t('môi trường sống','the natural home of an animal or plant'),ex:'Wetlands are an important ___ for birds.'},
 {w:'drought',ipa:'/draʊt/',pos:'noun',m:t('hạn hán','a long period with no rain'),ex:'The ___ lasted for two summers.'},
 {w:'biodiversity',ipa:'/ˌbaɪəʊdaɪˈvɜːsəti/',pos:'noun',m:t('đa dạng sinh học','the variety of living things in a place'),ex:'Coral reefs have very high ___.'},
 {w:'pollutant',ipa:'/pəˈluːtənt/',pos:'noun',m:t('chất gây ô nhiễm','a substance that makes air or water dirty'),ex:'Plastic is a major ___ in the ocean.'},
 {w:'conserve',ipa:'/kənˈsɜːv/',pos:'verb',m:t('bảo tồn, tiết kiệm','to protect something or use less of it'),ex:'We must ___ water in the dry season.'}];
var SET = CX.set || 'Environment';
var FR = CX.frame || {tier:'gold',emblem:'league'};
var MINE=[
 {name:'Environment',description:t('Từ các bài Reading về môi trường','From environment Reading passages'),words:48,due:12,mastered:21,folder:'reading',lastStudied:t('hôm qua','yesterday'),n:1},
 {name:'Academic verbs',description:t('Động từ cho Writing Task 2','Verbs for Writing Task 2'),words:112,due:6,mastered:80,folder:'writing',lastStudied:t('3 ngày trước','3 days ago'),n:3},
 {name:'Health & medicine',description:t('Từ gặp trong Listening Part 4','From Listening Part 4'),words:24,due:0,mastered:9,folder:'reading',lastStudied:t('5 ngày trước','5 days ago'),n:5},
 {name:'Cambridge 18 — Test 2',description:t('Từ mới trong đề Reading đã làm','New words from a Reading test'),words:31,due:0,mastered:12,folder:'reading',lastStudied:t('tuần trước','last week'),n:7},
 {name:'Linking words for Writing',description:t('Bản sao từ Thư viện AimHigh','Copied from the AimHigh library'),words:45,due:0,mastered:30,folder:'writing',lastStudied:t('tuần trước','last week'),n:8},
 {name:'Speaking: describing places',description:t('Ý tưởng cho Part 2','Ideas for Part 2'),words:22,due:0,mastered:0,folder:'speaking',lastStudied:null,n:99}];
var SYS=[
 ['topic','IELTS Topics: Environment',96,'6.0–7.0',4106,t('Biến đổi khí hậu, ô nhiễm, năng lượng','Climate, pollution, energy'),0],
 ['topic','IELTS Topics: Health',80,'5.5–6.5',3204,t('Bệnh tật, lối sống, y tế công cộng','Illness, lifestyle, public health'),0],
 ['topic','IELTS Topics: Education',72,'5.5–6.5',2980,t('Trường học, đại học, học trực tuyến','Schools, university, online learning'),0],
 ['topic','IELTS Topics: Technology',64,'6.0–7.0',2110,t('Internet, AI, mạng xã hội','Internet, AI, social media'),0],
 ['awl','Academic Word List — Sublist 1',60,'6.5+',5880,t('60 từ học thuật gặp nhiều nhất','The 60 most frequent academic words'),12],
 ['awl','Academic Word List — Sublist 2',60,'6.5+',3420,t('Nhóm từ học thuật thứ hai','The second academic group'),0],
 ['awl','Academic Word List — Sublist 3',60,'7.0+',1904,t('Từ học thuật cho band 7+','Academic words for band 7+'),0],
 ['writing','Linking words for Writing',45,'5.5+',7412,t('Nối ý mạch lạc cho Task 1 & 2','Cohesion for Task 1 & 2'),30],
 ['writing','Task 1: describing trends',38,'6.0+',4880,t('Tăng, giảm, dao động, đạt đỉnh','Rise, fall, fluctuate, peak'),0],
 ['writing','Task 2: opinion phrases',42,'6.0+',3990,t('Nêu quan điểm, phản biện','Giving and weighing opinions'),0],
 ['speaking','Speaking Part 2: describing people',40,'5.5+',2330,t('Tính cách, ngoại hình, cảm xúc','Personality, looks, feelings'),0],
 ['speaking','Speaking: natural idioms',36,'6.5+',1870,t('Thành ngữ dùng tự nhiên','Idioms that sound natural'),0],
 ['listening','Listening: commonly misspelled words',50,'5.0+',6020,t('Từ hay sai chính tả trong Listening','Words often misspelled in Listening'),0],
 ['listening','Listening: numbers, dates & addresses',30,'5.0+',3140,t('Số, ngày tháng, địa chỉ, tên riêng','Numbers, dates, addresses, names'),0]
].map(function(r){return {cat:r[0],name:r[1],words:r[2],band:r[3],learners:r[4],description:r[5],mastered:r[6]};});
var LIBCAT=[['topic',t('Chủ đề IELTS','IELTS topics')],['awl',t('Học thuật (AWL)','Academic (AWL)')],['writing','Writing'],['speaking','Speaking'],['listening','Listening']];
function VSHELL(act){ var kids=[].slice.call(arguments,1);
  var G=[[null,[['today','/vocabulary','target',t('Hôm nay','Today'),'18'],['mine','/vocabulary/sets','folder',t('Bộ từ của tôi','My sets'),String(MINE.length)],['library','/vocabulary/library','library',t('Thư viện AimHigh','AimHigh library'),String(SYS.length)]]],
    [t('Luyện thêm','Practice more'),[['games','/vocabulary/games','gamepad-2',t('Game từ vựng','Vocabulary games'),null]]],
    [t('Thành tích','Achievements'),[['ranks','/vocabulary/leaderboard','trophy',t('Bảng xếp hạng','Leaderboards'),null],['rewards','/vocabulary/rewards','award',t('Hạng & khung','Ranks & frames'),null]]]];
  return h('div',{className:'vwrap'},
    h('aside',{className:'vside'},
      h('span',{className:'vside-title'},h(A.Icon,{name:'layers',size:22}),t('Từ vựng','Vocabulary')),
      h(A.Button,{block:true,icon:'plus',href:'/vocabulary/new',className:'vside-new'},t('Tạo bộ mới','New set')),
      h('nav',{className:'vside-nav','aria-label':t('Mục từ vựng','Vocabulary sections')},G.map(function(g,gi){return h('div',{key:gi,className:'vside-grp'},g[0]?h('span',{className:'vside-lbl'},g[0]):null,g[1].map(function(x){return h('a',{key:x[0],href:x[1],'aria-current':act===x[0]?'page':undefined},h(A.Icon,{name:x[2],size:18}),h('span',{className:'vside-txt'},x[3]),x[4]?h('span',{className:'vside-n'},x[4]):null);}));})),
      h('a',{className:'vside-me',href:'/vocabulary/rewards','aria-label':t('Hạng của bạn: Lv 23, Giải Vàng, hạng 4 trên 30','Your rank: Lv 23, Gold league, 4th of 30')},h(A.AvatarFrame,{size:48,tier:FR.tier,emblem:FR.emblem,initials:'LT',level:23,showLevel:false}),
        h('span',{className:'vside-me-t'},h('b',null,'Lv 23 · '+t('Giải Vàng','Gold league')),h('span',null,t('Hạng 4/30 · 1.240 XP','Rank 4/30 · 1,240 XP')),h('span',{className:'vside-bar'},h('i',{style:{width:'84%'}}))))),
    h.apply(null,['div',{className:'vmain'}].concat(kids)));
}
function shuf(a,seed){ var r=a.slice(), s=seed||1; for(var i=r.length-1;i>0;i--){ s=(s*9301+49297)%233280; var j=Math.floor(s/233280*(i+1)); var x=r[i]; r[i]=r[j]; r[j]=x; } return r; }
function optsFor(i,seed){ var o=shuf(W.map(function(_,k){return k;}).filter(function(k){return k!==i;}),seed+i*7).slice(0,3); return shuf(o.concat([i]),seed*3+i+1); }
function norm(s){ return String(s||'').trim().toLowerCase(); }
function num(n){ return typeof n==='number'?n.toLocaleString(lang==='en'?'en-US':'vi-VN'):n; }
function secs(ms){ var s=(ms/1000).toFixed(1); return (lang==='en'?s:s.replace('.',','))+' s'; }
var LAD={league:{unit:'XP'},words:{unit:t('từ','words'),steps:[0,100,300,600,1000,2000,3500]},streak:{unit:t('ngày','days'),steps:[0,7,30,60,100,200,365]},
 match:{unit:'s',steps:[9999,40,30,24,19,15,12],lower:true},gravity:{unit:t('điểm','pts'),steps:[0,1000,2500,5000,8000,12000,18000]},scramble:{unit:t('điểm','pts'),steps:[0,100,200,320,450,600,800]},duel:{unit:t('điểm đấu','rating'),steps:[0,1200,1350,1500,1650,1800,2000]}};
function tierFor(k,v){ var L=LAD[k], ti=0; L.steps.forEach(function(s,i){ if(L.lower?v<=s:v>=s) ti=i; }); return A.TIERS[ti].id; }
var PPL=[['Hoàng Phúc','HP','#2E62F0'],['Ngọc Trâm','NT','#6A2FC2'],['Minh Khoa','MK','#16756B'],['Bảo Anh','BA','#9A5524'],['Quốc Huy','QH','#2453D6'],['Thảo Vy','TV','#B3261E'],['Đức Anh','ĐA','#5B6778'],['Lan Chi','LC','#946200'],['Gia Bảo','GB','#16756B'],['Hải Yến','HY','#6A2FC2'],['Khánh Linh','KL','#2E62F0'],['Tuấn Kiệt','TK','#9A5524']];

var fcAll=React.useState(function(){ var v=!!CX.fcAll; if(v){ try{ delete window.__PX_CTX.fcAll; sessionStorage.setItem('px-ctx',JSON.stringify(window.__PX_CTX)); }catch(e){} } return v; })[0];
var SETN=CX.set||'Environment';
var COL={mitigate:['mitigate the effects','mitigate risk'],emission:['carbon emissions','cut emissions'],drought:['severe drought','prolonged drought'],deforestation:['tropical deforestation','stop deforestation'],renewable:['renewable energy','renewable resources'],habitat:['natural habitat','habitat loss']};
function card(i,tag){ var x=W[i]; return {word:x.w,ipa:x.ipa,pos:x.pos,meaning:x.m,example:x.ex.replace('___',x.w),collocations:COL[x.w],tag:tag}; }
var AV=[{word:'undermine',ipa:'/ˌʌndəˈmaɪn/',pos:'verb',meaning:t('làm suy yếu, làm xói mòn','to make something weaker, often gradually'),example:'Fake news can undermine trust in the media.',collocations:['undermine confidence','undermine efforts']},
 {word:'allocate',ipa:'/ˈæləkeɪt/',pos:'verb',meaning:t('phân bổ, cấp (tiền, nguồn lực)','to give money, time or resources for a purpose'),example:'The government should allocate more money to public transport.',collocations:['allocate funds','allocate resources']},
 {word:'advocate',ipa:'/ˈædvəkeɪt/',pos:'verb',meaning:t('ủng hộ, chủ trương','to publicly support an idea or plan'),example:'Many experts advocate a four-day working week.',collocations:['strongly advocate']}];
var info=MINE.filter(function(m){return m.name===SETN;})[0];
var deck = fcAll ? [card(2,'Environment'),card(6,'Environment'),card(0,'Environment')].concat(AV.map(function(c){return Object.assign({tag:'Academic verbs'},c);}))
  : SETN==='Academic verbs' ? AV : [0,2,6,3,4,5].map(function(i){return card(i);});
var DUE = fcAll ? 18 : (info?info.due:0);
var TOTAL = Math.max(DUE, deck.length), START = TOTAL - deck.length;
var PRE = {again:Math.round(START*.15),hard:Math.round(START*.2),easy:Math.round(START*.15)}; PRE.good=START-PRE.again-PRE.hard-PRE.easy;
function stats(done,early){ var c=Object.assign({},PRE); done.forEach(function(r){c[r]=(c[r]||0)+1;}); return Object.assign(c,{n:START+done.length,total:TOTAL,all:fcAll,set:fcAll?null:SETN,early:!!early}); }
var TITLE = fcAll ? t('Ôn hôm nay · 2 bộ','Today’s review · 2 sets') : SETN;
var mode = React.useState(CX.fcMode||'srs'); var opt = React.useState(false);
var O = React.useState({front:'word',shuffle:false,starred:false,audio:false}); function setO(k,v){ var o=Object.assign({},O[0]); o[k]=v; O[1](o); }
var s = React.useState({i:0,flip:false,done:[]}); var S=s[0];
var conf = React.useState(false);
function rate(r){ var n=S.i+1; var dn=S.done.concat(r); if (n>=deck.length){ s[1]({i:S.i,flip:false,done:dn}); GO('SessionComplete',{fcStats:stats(dn,false)}); return; } s[1]({i:n,flip:false,done:dn}); }
function endNow(){ conf[1](false); if(mode[0]==='quick'){ if(fcAll) GO('VocabularyHome'); else GO('VocabSetDetail',{set:SETN,setKind:info?'mine':'system',setEmpty:false,setWords:null}); return; } GO('SessionComplete',{fcStats:stats(S.done,true)}); }
// quick flip
var QD = W.slice(0,8).map(function(x,i){return {i:i,w:x.w,m:x.m,ipa:x.ipa,pos:x.pos};}); var STAR=[0,3,6];
function qdeck(only){ var d=QD.filter(function(c){return (!O[0].starred||STAR.indexOf(c.i)>=0)&&(!only||only.indexOf(c.i)>=0);}); return O[0].shuffle?shuf(d,7):d; }
var Q = React.useState({deck:null,k:0,flip:false,know:[],learn:[],round:1}); var q=Q[0]; var qd=q.deck||qdeck();
function qreset(only){ Q[1]({deck:qdeck(only),k:0,flip:false,know:[],learn:[],round:only?q.round+1:1}); }
function qsort(ok){ var c=qd[q.k]; if(!c) return; Q[1](Object.assign({},q,{deck:qd,k:q.k+1,flip:false,know:ok?q.know.concat([c.i]):q.know,learn:ok?q.learn:q.learn.concat([c.i])})); }
var qc=qd[q.k]; var qdone=!qc;
function say(w){ try{ var u=new SpeechSynthesisUtterance(w); u.lang='en-GB'; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);}catch(e){} }
React.useEffect(function(){ if(mode[0]==='quick'&&O[0].audio&&qc&&!q.flip) say(qc.w); },[mode[0],q.k,O[0].audio]);
React.useEffect(function(){ function k(e){ if (e.target.closest && e.target.closest('input,textarea,[role=dialog]')) return; if (e.target.closest && e.target.closest('[role=tablist]') && /^Arrow/.test(e.key)) return;
  if (mode[0]==='srs'){ if (e.code==='Space'){e.preventDefault(); s[1](function(p){return Object.assign({},p,{flip:!p.flip});});} else if (S.flip && '1234'.indexOf(e.key)>=0 && e.key){ rate(['again','hard','good','easy'][+e.key-1]); } }
  else { if (e.code==='Space'){e.preventDefault(); Q[1](function(p){return Object.assign({},p,{deck:p.deck||qd,flip:!p.flip});});} else if (e.key==='ArrowRight'){ qsort(true); } else if (e.key==='ArrowLeft'){ qsort(false); } } }
  window.addEventListener('keydown',k); return function(){window.removeEventListener('keydown',k);}; });
var front = qc ? (O[0].front==='word' ? [qc.w, qc.ipa+' · '+qc.pos] : [qc.m, null]) : null; var back = qc ? (O[0].front==='word' ? [qc.m,null] : [qc.w, qc.ipa+' · '+qc.pos]) : null;
var quick = qdone ? h('section',{className:'ah-card qf-done'},h(A.Mascot,{state:q.learn.length?'default':'achievement',size:110,animate:true}),
    h('h1',{className:'qf-big'},q.learn.length?t('Bạn đã biết ','You know ')+q.know.length+'/'+qd.length+t(' thẻ',' cards'):t('Bạn biết hết rồi!','You know them all!')),
    h('div',{className:'qf-piles'},h('div',{'data-k':'learn'},h('b',null,q.learn.length),t('Chưa biết','Still learning')),h('div',{'data-k':'know'},h('b',null,q.know.length),t('Đã biết','Know'))),
    h('div',{className:'row',style:{justifyContent:'center'}},q.learn.length?h(A.Button,{size:'lg',icon:'repeat',onClick:function(){qreset(q.learn);}},t('Học lại ','Study ')+q.learn.length+t(' thẻ chưa biết',' still-learning cards')):null,h(A.Button,{size:'lg',variant:'secondary',icon:'rotate-ccw',onClick:function(){qreset();}},t('Làm lại từ đầu','Restart')),h(A.Button,{size:'lg',variant:'ghost',href:'/vocabulary/set/learn',icon:'brain'},t('Chuyển sang Học','Switch to Learn'))))
  : h('div',{className:'qf-wrap'},
    h('div',{className:'qf-count'},h('span',{'data-k':'learn'},h('b',null,q.learn.length),t(' chưa biết',' still learning')),h('span',{className:'ah-hint'},(q.k+1)+' / '+qd.length+(q.round>1?t(' · vòng ',' · round ')+q.round:'')),h('span',{'data-k':'know'},h('b',null,q.know.length),t(' đã biết',' know'))),
    h('button',{type:'button',className:'qf-card','data-flip':q.flip?'true':undefined,'aria-label':t('Lật thẻ','Flip card'),onClick:function(){Q[1](Object.assign({},q,{deck:qd,flip:!q.flip}));}},
      h('span',{className:'ah-overline'},q.flip?(O[0].front==='word'?t('Nghĩa','Meaning'):t('Từ','Word')):(O[0].front==='word'?t('Từ','Word'):t('Nghĩa','Meaning'))),
      h('span',{className:(q.flip?back:front)[1]?'qf-w':'qf-m'},(q.flip?back:front)[0]),(q.flip?back:front)[1]?h('span',{className:'ah-hint'},(q.flip?back:front)[1]):null,
      STAR.indexOf(qc.i)>=0?h('span',{className:'qf-star'},h(A.Icon,{name:'star',size:16}),t('Đã gắn sao','Starred')):null),
    h('div',{className:'qf-btns'},h('button',{type:'button',className:'qf-b','data-k':'learn',onClick:function(){qsort(false);}},h(A.Icon,{name:'x',size:22}),t('Chưa biết','Still learning'),h('kbd',null,'←')),
      h(A.IconButton,{icon:'volume-2',label:t('Nghe phát âm','Play pronunciation'),variant:'secondary',onClick:function(){say(qc.w);}}),
      h('button',{type:'button',className:'qf-b','data-k':'know',onClick:function(){qsort(true);}},h(A.Icon,{name:'check',size:22}),t('Đã biết','Know it'),h('kbd',null,'→'))),
    h('p',{className:'ah-hint',style:{textAlign:'center',margin:0}},t('Space để lật · ← chưa biết · → đã biết','Space to flip · ← still learning · → know it')));
return h('div',{style:{minHeight:800,background:'var(--warm-50)',display:'flex',flexDirection:'column'}},
  h('header',{className:'ah-bar',style:{background:'transparent',borderBottom:0}},mode[0]==='quick'?h(A.IconButton,{icon:'x',label:t('Kết thúc phiên','End session'),onClick:function(){conf[1](true);}}):h(A.Logo,{height:26}),h('span',{className:'ah-bar-title'},'Flashcards · '+TITLE),
    h('span',{className:'ah-bar-mid'},h(A.Tabs,{variant:'segmented',value:mode[0],onChange:function(v){mode[1](v);qreset();setTimeout(function(){var c=document.querySelector('.qf-card,.ah-fc-card'); if(c) c.focus();},30);},label:t('Kiểu ôn','Mode'),items:[{id:'srs',label:t('Ôn theo lịch','Spaced review'),icon:'calendar-clock'},{id:'quick',label:t('Lật nhanh','Quick flip'),icon:'layers'}]})),
    h('div',{className:'ah-bar-right'},h(A.IconButton,{icon:'settings',label:t('Tuỳ chọn thẻ','Card options'),onClick:function(){opt[1](true);}}),h(A.LangSwitch,{compact:true}))),
  h('div',{style:{flex:1,display:'grid',placeItems:'center',padding:'12px 24px 32px'}},
    mode[0]==='srs' ? h('div',{style:{width:'100%',maxWidth:600}},h(A.Flashcard,{key:S.i,index:START+S.i,total:TOTAL,flipped:S.flip,onFlip:function(f){s[1](Object.assign({},S,{flip:f}));},onRate:rate,onExit:function(){conf[1](true);},intervals:{again:'< 1m',hard:t('2 ngày','2d'),good:t('5 ngày','5d'),easy:t('10 ngày','10d')},card:deck[S.i],keyboard:false,onPlay:function(){say(deck[S.i].word);}}),
      h('p',{className:'ah-hint',style:{textAlign:'center',marginTop:18}},t('Phím tắt: Space để lật · 1 Quên · 2 Khó · 3 Nhớ · 4 Dễ','Shortcuts: Space to flip · 1 Again · 2 Hard · 3 Good · 4 Easy')))
      : quick),
  h(A.Modal,{open:opt[0],onClose:function(){opt[1](false);},icon:'settings',title:t('Tuỳ chọn thẻ','Card options'),description:t('Áp dụng cho Lật nhanh. Ôn theo lịch luôn hiện từ ở mặt trước.','Applies to Quick flip. Spaced review always shows the word first.'),footer:[h(A.Button,{key:1,onClick:function(){opt[1](false);qreset();}},t('Áp dụng','Apply'))]},
    h('div',{className:'stack',style:{gap:16}},h(A.RadioGroup,{label:t('Mặt trước của thẻ','Front of the card'),value:O[0].front,onChange:function(v){setO('front',v);},options:[{value:'word',label:t('Từ tiếng Anh','English word')},{value:'meaning',label:t('Nghĩa','Meaning')}]}),
      h(A.Checkbox,{label:t('Trộn thẻ','Shuffle cards'),checked:O[0].shuffle,onChange:function(){setO('shuffle',!O[0].shuffle);}}),
      h(A.Checkbox,{label:t('Chỉ học thẻ đã gắn sao (3)','Starred cards only (3)'),checked:O[0].starred,onChange:function(){setO('starred',!O[0].starred);}}),
      h(A.Checkbox,{label:t('Tự đọc to từ khi hiện thẻ','Read the word aloud on each card'),checked:O[0].audio,onChange:function(){setO('audio',!O[0].audio);}}))),
  h(A.Modal,{open:conf[0],onClose:function(){conf[1](false);},icon:'circle-pause',title:mode[0]==='quick'?t('Dừng lật nhanh?','Stop quick flip?'):t('Kết thúc phiên ôn?','End this session?'),description:mode[0]==='quick'?t('Lật nhanh không ảnh hưởng lịch ôn. Bạn sẽ quay lại trang bộ từ.','Quick flip doesn’t change your review schedule. You’ll go back to the set.'):t('Đã ôn ','You’ve reviewed ')+(START+S.done.length)+'/'+TOTAL+t(' từ — các thẻ đã chấm được lưu, thẻ còn lại sẽ chờ bạn ở lần ôn sau.',' words — rated cards are saved; the rest will wait for your next review.'),footer:[h(A.Button,{key:1,variant:'secondary',onClick:function(){conf[1](false);}},t('Ôn tiếp','Keep reviewing')),h(A.Button,{key:2,variant:'navy',onClick:endNow},t('Kết thúc','End session'))]}));
})));}};
