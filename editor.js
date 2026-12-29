/* محرر المسارات الاحترافي — استوديو الأنيميشن الموحد (جولة 33: بحث عربي مطبَّع داخل مكتبات المحرر كلها + جولة 15: مكتبات موسعة + مؤثرات/إضاءة/انتقالات/كاميرا + كي-فريم مواضع + مؤثرات صوتية + قوالب قصص + تصدير أنعم)
   خط زمني متعدد المسارات + حيوانات وشخصيات متحركة + خلفيات غنية
   قابلة للسحب والتكبير + تبويبات سفلية + تصدير فيديو. هوية أصلية:
   برقوقي غامق × فيروزي × كهرماني. كل الرسم إجرائي أصلي بلا أصول خارجية. */
(function(){
'use strict';
if(window.__proEditor) return;
var LS='animProEditorV1';
function uid(){return 'p'+Math.random().toString(36).slice(2,9)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var ANIMALS=[['cow','🐄 بقرة'],['dog','🐕 كلب'],['horse','🐎 حصان'],['cat','🐈 قطة'],['camel','🐪 جمل'],['lion','🦁 أسد'],['duck','🦆 بطة'],['bird','🐦 طائر'],['sheep','🐑 خروف'],['goat','🐐 ماعز'],['rabbit','🐇 أرنب'],['turtle','🐢 سلحفاة'],['elephant','🐘 فيل'],['penguin','🐧 بطريق'],['fox','🦊 ثعلب'],['monkey','🐵 قرد'],['giraffe','🦒 زرافة'],['owl','🦉 بومة']];
var HUMANS=[['kid','🧒 طفل'],['man','👨 رجل'],['woman','👩 امرأة'],['farmer','👨‍🌾 فلاح'],['grandma','👵 جدة'],['hero','🦸 بطل'],['doctor','👩‍⚕️ طبيبة'],['queen','👸 ملكة'],['chef','👨‍🍳 طباخ'],['astronaut','👨‍🚀 رائد فضاء'],['policeman','👮 شرطي'],['girl','👧 بنت']];
var PROPS=[['tree','🌳 شجرة'],['palm','🌴 نخلة'],['well','🪣 بئر'],['cart','🛒 عربة'],['house','🏠 بيت'],['ball','⚽ كرة'],['balloon','🎈 بالون'],['sun','☀️ شمس'],['flower','🌸 ورد'],['fence','🪵 سور'],['rainbow','🌈 قوس قزح'],['cloud','☁️ سحابة'],['kite','🪁 طائرة ورقية'],['lamp','🏮 فانوس'],['heart','❤️ قلب'],['star','⭐ نجمة']];
var BGS=[['village','🏡 قرية مصرية'],['city','🏙️ مدينة'],['forest','🌲 غابة'],['desert','🏜️ صحراء'],['beach','🏖️ شاطئ'],['school','🏫 مدرسة'],['farm','🚜 مزرعة'],['nile','⛵ النيل'],['night','🌙 ليل القرية'],['sunset','🌅 غروب'],['snow','❄️ ثلج'],['underwater','🐠 تحت الماء']];
var ART_BGS=[['bg-old-cairo','القاهرة القديمة'],['bg-street-eg','شارع مصري'],['bg-farm','مزرعة مرسومة'],['bg-forest','غابة مرسومة'],['bg-beach','شاطئ مرسوم'],['bg-schoolyard','فناء مدرسة'],['bg-city-day','مدينة نهارًا'],['bg-desert','صحراء مرسومة'],['bg-nile','النيل مرسوم'],['bg-garden','حديقة'],['bg-market','سوق'],['bg-sunset','غروب']];
var MOTIONS=[['walk','🚶 مشي'],['run','🏃 جري'],['jump','🦘 قفز'],['wave','👋 تلويح'],['graze','🌿 رعي/انحناء'],['fly','🕊️ طيران'],['idle','🧍 وقوف'],['dance','💃 رقص'],['spin','🌀 دوران'],['bounce','🏀 نط'],['sway','🌊 تمايل'],['bow','🙇 انحناء تحية'],['clap','👏 تصفيق']];
var MUSIC=[['folk','🎵 شعبي'],['calm','🎹 هادئ'],['kids','🧸 أطفال'],['epic','🎺 ملحمي'],['march','🥁 مارش'],['lullaby','🌙 تهويدة'],['none','🔇 بدون']];
var FX=[['none','🚫 بدون'],['rain','🌧 مطر'],['snow','❄️ ثلج'],['leaves','🍂 ورق شجر'],['sparkle','✨ بريق'],['hearts','💖 قلوب'],['confetti','🎉 قصاصات']];
var LIGHTS=[['day','☀️ نهار'],['golden','🌇 ذهبي'],['sunset','🌅 غروب'],['night','🌙 ليلي']];
var TRANS=[['none','🚫 بدون'],['fade','🌫 تلاشي'],['slide','➡ انزلاق'],['zoom','🔍 تقريب'],['wipe','🎞 مسح']];
var CAMS=[['static','🎥 ثابتة'],['zoomin','🔎 تقريب بطيء'],['zoomout','🔭 إبعاد بطيء'],['panr','➡ مسح يمين'],['panl','⬅ مسح شمال']];
var SFX=[['pop','🫧 فرقعة'],['ding','🔔 رنين'],['whoosh','💨 هبة'],['drum','🥁 طبلة'],['bell','🛎 جرس'],['chirp','🐦 زقزقة']];
/* جولة 14: مخرج كابشن المحرر — نفس أنماط القصة العمودية (جولة 12) لكن
   لكل مشهد على حدة، مع التفاف سطرين وتصغير تلقائي فلا يفيض النص الطويل. */
var CAP_STYLES=[
 ['classic','💬 كلاسيكي',{box:'rgba(16,6,36,.82)',text:'#ffffff',hi:'#f59e0b',hiText:'#1b0b2e',stroke:null,border:'#f59e0b'}],
 ['pop','🟡 صارخ',{box:'none',text:'#fde047',hi:'#db2777',hiText:'#ffffff',stroke:'rgba(0,0,0,.92)',border:null}],
 ['cinema','🎞️ سينمائي',{box:'rgba(0,0,0,.68)',text:'#f8fafc',hi:'#f8fafc',hiText:'#111827',stroke:null,border:'rgba(248,250,252,.5)'}],
 ['neon','🌃 نيون',{box:'rgba(12,4,36,.80)',text:'#a5f3fc',hi:'#ec4899',hiText:'#ffffff',stroke:'rgba(8,47,73,.9)',border:'#22d3ee'}]];
var CAP_SIZES=[['s','🔡 صغير',.85],['m','🔤 متوسط',1],['l','🔠 كبير',1.18],['xl','🅰️ ضخم',1.38]];
var CAP_POS=[['bottom','⬇️ تحت'],['mid','↕️ وسط'],['top','⬆️ فوق']];
function sanitizeCap(c){var o={style:'classic',size:'m',pos:'bottom',karaoke:true};
 if(c&&typeof c==='object'){
  if(CAP_STYLES.some(function(x){return x[0]===c.style}))o.style=c.style;
  if(CAP_SIZES.some(function(x){return x[0]===c.size}))o.size=c.size;
  if(CAP_POS.some(function(x){return x[0]===c.pos}))o.pos=c.pos;
  if(typeof c.karaoke==='boolean')o.karaoke=c.karaoke;}
 return o}
function capOf(sc){return sanitizeCap(sc&&sc.caption)}
function setCap(patch,all){snapshot();
 var apply=function(sc){var cur=capOf(sc);
  ['style','size','pos','karaoke'].forEach(function(k){if(patch&&k in patch)cur[k]=patch[k]});
  cur=sanitizeCap(cur);
  ['style','size','pos','karaoke'].forEach(function(k){sc.caption[k]=cur[k]});};
 if(all)S.scenes.forEach(apply);else apply(scene());
 save();renderAll();}
function mkItem(kind,type,name,x,y,scale,motion,start,dur){
  return {id:uid(),kind:kind,type:type,name:name,x:x,y:y,scale:scale||1,flip:false,
    motion:motion||'idle',speed:1,dist:260,start:start||0,dur:dur||6,keys:[]};
}
function defaultState(){
  return {v:1,cur:0,scenes:[{id:uid(),name:'مشهد القرية',dur:6,bg:'village',bgX:0,bgY:0,bgZoom:1,
    caption:{text:'في قريةٍ صغيرةٍ… بدأت الحكاية!',start:0.3,dur:5.2,style:'classic',size:'m',pos:'bottom',karaoke:true},fx:'none',light:'day',trans:'fade',cam:'static',sfx:[],
    music:{style:'folk',start:0,dur:6,vol:0.7},
    items:[
      mkItem('char','kid','الطفل',180,430,1,'run',0,6),
      mkItem('animal','cow','بقرة',560,445,1.15,'walk',0,5.4),
      mkItem('animal','dog','كلب',820,470,0.8,'walk',0.6,5.4),
      mkItem('animal','bird','طائر',300,120,0.7,'fly',0,6)
    ]}]};
}
var S;
try{ S=JSON.parse(localStorage.getItem(LS))||defaultState(); if(!S.scenes||!S.scenes.length)S=defaultState(); }
catch(e){ S=defaultState(); }
S.scenes.forEach(function(sc){ /* حفظ قديم بلا مخرج كابشن: أكمل الافتراضي دون مسّ النص/التوقيت */
 if(!sc.caption)sc.caption={text:'',start:0,dur:sc.dur||6};
 var cc=sanitizeCap(sc.caption);
 ['style','size','pos','karaoke'].forEach(function(k){sc.caption[k]=cc[k]});
 if(!sc.music)sc.music={style:'folk',start:0,dur:sc.dur||6,vol:0.7};
 if(!FX.some(function(x){return x[0]===sc.fx}))sc.fx='none';
 if(!LIGHTS.some(function(x){return x[0]===sc.light}))sc.light='day';
 if(!TRANS.some(function(x){return x[0]===sc.trans}))sc.trans='fade';
 if(!CAMS.some(function(x){return x[0]===sc.cam}))sc.cam='static';
 if(!Array.isArray(sc.sfx))sc.sfx=[];
 (sc.items||[]).forEach(function(it){if(!Array.isArray(it.keys))it.keys=[];});});
var thumbCache={};
var playT=0, playing=false, raf=0, lastTs=0, selId=null, selClip=null, tab='add';
var undoStack=[], redoStack=[], audioCtx=null, musicNodes=null, exporting=false;
function scene(){return S.scenes[clamp(S.cur,0,S.scenes.length-1)]}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
function snapshot(){undoStack.push(JSON.stringify(S));if(undoStack.length>40)undoStack.shift();redoStack=[];syncUndo()}
function restore(json){S=JSON.parse(json);S.cur=clamp(S.cur,0,S.scenes.length-1);playT=clamp(playT,0,scene().dur);save();renderAll()}

/* ---------- واجهة ---------- */
var css=document.createElement('style');
css.textContent=
'#proRoot{position:fixed;inset:0;z-index:400;background:#160b2e;color:#fff;display:none;flex-direction:column;font-family:inherit}'+
'#proRoot.open{display:flex}'+
'#proTop{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#221145;border-bottom:1px solid #3b1d6e;flex-wrap:wrap}'+
'#proTop .ttl{font-weight:900;background:linear-gradient(90deg,#2dd4bf,#fbbf24);-webkit-background-clip:text;background-clip:text;color:transparent}'+
'.proBtn{background:#351a63;color:#fff;border:1px solid #4c2a8a;border-radius:12px;padding:9px 13px;font-weight:800;min-height:44px}'+
'.proBtn:active{transform:scale(.97)}.proBtn.acc{background:linear-gradient(90deg,#0d9488,#14b8a6);border:none}'+
'.proBtn.amber{background:linear-gradient(90deg,#d97706,#f59e0b);border:none;color:#1c1005}'+
'.proBtn.on{background:#0d9488;border-color:#2dd4bf}'+
'#proStageWrap{position:relative;background:#0d0620;display:flex;align-items:center;justify-content:center;padding:8px}'+
'#proCanvas{width:100%;max-width:980px;aspect-ratio:16/9;border-radius:14px;border:2px solid #4c2a8a;touch-action:none;background:#87ceeb}'+
'#proTransport{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#1d0f3d;flex-wrap:wrap}'+
'#proScrub{flex:1;min-width:90px;accent-color:#14b8a6;height:32px}'+
'#proTl{background:#120826;border-top:1px solid #3b1d6e;padding:6px 8px;overflow:auto;max-height:32dvh;flex:0 1 auto}'+
'.proRuler{position:relative;height:20px;margin-inline-start:86px;color:#c4b5e8;font-size:11px}'+
'.proRuler span{position:absolute;transform:translateX(50%)}'+
'.proRow{display:flex;align-items:center;gap:6px;margin:3px 0}'+
'.proRowLab{width:80px;flex:0 0 80px;font-size:12px;color:#e9d5ff;text-align:end;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.proLane{position:relative;flex:1;height:34px;background:#1d0f3d;border-radius:8px;min-width:320px}'+
'.proClip{position:absolute;top:3px;height:28px;border-radius:7px;background:linear-gradient(90deg,#0d9488,#2dd4bf);color:#04211d;font-size:12px;font-weight:800;display:flex;align-items:center;padding:0 14px;cursor:grab;overflow:hidden;white-space:nowrap;touch-action:none}'+
'.proClip.cap{background:linear-gradient(90deg,#d97706,#fbbf24);color:#2a1600}'+
'.proClip.mus{background:linear-gradient(90deg,#7c3aed,#c084fc);color:#fff}'+
'.proClip.bgc{background:linear-gradient(90deg,#334155,#64748b);color:#fff}'+
'.proClip.scn{background:linear-gradient(90deg,#155e75,#22d3ee);color:#04222b}'+
'.proClip.sel{outline:3px solid #fbbf24}'+
'.proGrip{position:absolute;top:0;width:14px;height:100%;cursor:ew-resize;background:rgba(255,255,255,.35);border-radius:7px}'+
'.proGrip.l{inset-inline-start:0}.proGrip.r{inset-inline-end:0}'+
'#proPlayhead{position:absolute;top:0;bottom:0;width:2px;background:#f43f5e;pointer-events:none;z-index:5}'+
'#proTabs{display:flex;gap:4px;padding:6px;background:#221145;border-top:1px solid #3b1d6e;overflow-x:auto}'+
'#proTabs button{flex:1;min-width:72px;background:#351a63;color:#e9d5ff;border-radius:12px;padding:10px 4px;font-weight:800;min-height:52px}'+
'#proTabs button.on{background:linear-gradient(90deg,#0d9488,#14b8a6);color:#fff}'+
'#proPanel{background:#1d0f3d;padding:10px;max-height:26dvh;overflow:auto}'+
'.proGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}'+
'.proCard{background:#351a63;border:1px solid #4c2a8a;border-radius:14px;padding:12px 6px;font-weight:800;color:#fff;min-height:56px}'+
'.proCard:active{background:#0d9488}'+
'.proCtl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0}'+
'.proCtl label{color:#c4b5e8;font-size:13px}.proCtl input[type=range]{accent-color:#f59e0b;flex:1;min-width:110px;height:32px}'+
'.proCtl input[type=text]{flex:1;min-width:160px;background:#120826;color:#fff;border:1px solid #4c2a8a;border-radius:10px;padding:11px}'+
'#proToast{position:absolute;bottom:120px;inset-inline:0;text-align:center;pointer-events:none}'+
'#proToast span{background:#000c;padding:8px 16px;border-radius:99px;font-weight:800}'+
'@media(max-width:560px){.proRowLab{width:62px;flex-basis:62px;font-size:11px}.proRuler{margin-inline-start:68px}}';
document.head.appendChild(css);
var root=document.createElement('div');root.id='proRoot';root.setAttribute('role','dialog');root.setAttribute('aria-label','محرر المسارات الاحترافي');
root.innerHTML=
'<div id="proTop"><span class="ttl">🎬 محرر المسارات</span>'+
'<button class="proBtn amber" id="proExport">⬇ تصدير</button>'+
'<button class="proBtn" id="proUndo" aria-label="تراجع">↩</button><button class="proBtn" id="proRedo" aria-label="إعادة">↪</button>'+
'<button class="proBtn" id="proKey" title="كي-فريم: قفزة عند رأس التشغيل">◆ كي-فريم</button>'+
'<span id="proSceneCount" style="font-weight:800"></span><span style="flex:1"></span>'+
'<button class="proBtn" id="proClose" aria-label="إغلاق المحرر">✕</button></div>'+
'<div id="proStageWrap"><canvas id="proCanvas" width="960" height="540" aria-label="معاينة المشهد — اسحب العناصر أو الخلفية"></canvas><div id="proToast"></div></div>'+
'<div id="proTransport"><button class="proBtn acc" id="proPlay">▶ تشغيل</button>'+
'<button class="proBtn" id="proRestart" aria-label="من البداية">⏮</button>'+
'<span id="proTime" dir="ltr" style="font-weight:800">0.0 / 6.0</span>'+
'<input type="range" id="proScrub" min="0" max="6" step="0.01" value="0" aria-label="موضع التشغيل">'+
'<button class="proBtn" id="proSplit">✂ تقسيم</button><button class="proBtn" id="proDelClip">🗑 حذف</button>'+
'<button class="proBtn" id="proFs" aria-label="ملء الشاشة">⛶</button></div>'+
'<div id="proTl"><div style="display:flex;align-items:center;gap:8px"><b>🎞 الخط الزمني</b>'+
'<span id="proBgHint" style="color:#c4b5e8;font-size:12px"></span><span style="flex:1"></span>'+
'<button class="proBtn" id="proZoomOut" aria-label="تصغير الخط الزمني">🔍−</button><span id="proZoomLbl">100%</span>'+
'<button class="proBtn" id="proZoomIn" aria-label="تكبير الخط الزمني">🔍+</button></div>'+
'<div id="proTracks" style="position:relative"></div></div>'+
'<div id="proPanel"></div>'+
'<nav id="proTabs" aria-label="أدوات المحرر"></nav>';
document.body.appendChild(root);
var $=function(id){return document.getElementById(id)};
var cv=$('proCanvas'), cx=cv.getContext('2d');
var tlZoom=1;
function toast(m){var t=$('proToast');t.innerHTML='<span>'+esc(m)+'</span>';clearTimeout(t._h);t._h=setTimeout(function(){t.innerHTML=''},2200)}
function syncUndo(){$('proUndo').disabled=!undoStack.length;$('proRedo').disabled=!redoStack.length;
  $('proUndo').style.opacity=undoStack.length?1:.4;$('proRedo').style.opacity=redoStack.length?1:.4}

/* ---------- رسم مساعد ---------- */
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function poly(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fill()}
function grad(c,y0,y1,stops){var g=c.createLinearGradient(0,y0,0,y1);stops.forEach(function(s){g.addColorStop(s[0],s[1])});return g}
function shadow(c,x,y,w){c.fillStyle='rgba(60,30,10,.28)';ell(c,x,y,w,w*0.16)}
function tree(c,x,y,s,leaf){c.fillStyle='#7a4a21';rr(c,x-7*s,y-95*s,14*s,95*s,6*s);c.fill();
  c.strokeStyle='#7a4a21';c.lineWidth=8*s;c.lineCap='round';
  c.beginPath();c.moveTo(x,y-70*s);c.lineTo(x-38*s,y-112*s);c.moveTo(x,y-80*s);c.lineTo(x+40*s,y-118*s);c.stroke();
  c.fillStyle=leaf||'#2e8b3a';circ(c,x,y-135*s,52*s);circ(c,x-45*s,y-105*s,38*s);circ(c,x+45*s,y-105*s,38*s);
  c.fillStyle='rgba(255,255,255,.14)';circ(c,x-18*s,y-150*s,26*s);
  c.fillStyle='#e63946';[[-30,-120],[15,-145],[38,-100],[-5,-105]].forEach(function(p){circ(c,x+p[0]*s,y+p[1]*s,5*s)});}
function palm(c,x,y,s,t){c.strokeStyle='#8a5a2b';c.lineWidth=13*s;c.lineCap='round';
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+14*s,y-90*s,x+30*s,y-170*s);c.stroke();
  c.strokeStyle='#2f9e44';c.lineWidth=7*s;
  for(var i=0;i<7;i++){var a=-Math.PI*0.95+i*0.32+Math.sin(t*1.3+i)*0.03;
    c.beginPath();c.moveTo(x+30*s,y-170*s);
    c.quadraticCurveTo(x+30*s+Math.cos(a)*70*s,y-170*s+Math.sin(a)*55*s-14*s,
      x+30*s+Math.cos(a)*112*s,y-170*s+Math.sin(a)*80*s+26*s);c.stroke();}
  c.fillStyle='#b07a2a';circ(c,x+22*s,y-162*s,8*s);circ(c,x+38*s,y-160*s,8*s);}
function mudHouse(c,x,y,w,h,roof){c.fillStyle=grad(c,y-h,y,[[0,'#f3d9ae'],[1,'#dfb87e']]);rr(c,x,y-h,w,h,6);c.fill();
  c.fillStyle='rgba(150,100,50,.25)';for(var i=1;i<4;i++)c.fillRect(x+4,y-h+i*h/4,w-8,3);
  c.fillStyle=roof||'#a15c2d';poly(c,[[x-12,y-h],[x+w+12,y-h],[x+w-14,y-h-34],[x+14,y-h-34]]);
  c.strokeStyle='rgba(90,50,20,.5)';c.lineWidth=2;
  for(var j=0;j<6;j++){c.beginPath();c.moveTo(x+j*w/5,y-h-2);c.lineTo(x+14+j*(w-28)/5,y-h-32);c.stroke();}
  c.fillStyle='#6b3f1d';rr(c,x+w*0.62,y-h*0.62,w*0.24,h*0.62,5);c.fill();
  c.fillStyle='#fbbf24';circ(c,x+w*0.68,y-h*0.32,3.5);
  c.fillStyle='#1d4e6b';rr(c,x+w*0.14,y-h*0.72,w*0.2,h*0.3,4);c.fill();
  c.strokeStyle='#8a5a2b';c.lineWidth=3;c.strokeRect(x+w*0.14,y-h*0.72,w*0.2,h*0.3);
  c.beginPath();c.moveTo(x+w*0.24,y-h*0.72);c.lineTo(x+w*0.24,y-h*0.42);c.stroke();}
function minaret(c,x,y,s){c.fillStyle='#f0dcb4';rr(c,x-16*s,y-215*s,32*s,215*s,8*s);c.fill();
  c.fillStyle='#d9b87c';rr(c,x-27*s,y-160*s,54*s,16*s,6*s);c.fill();
  c.fillStyle='#1d7a6b';poly(c,[[x-24*s,y-215*s],[x+24*s,y-215*s],[x,y-272*s]]);
  c.fillStyle='#fbbf24';circ(c,x,y-276*s,6*s);
  c.fillStyle='#1d4e6b';rr(c,x-7*s,y-205*s,14*s,26*s,7*s);c.fill();rr(c,x-7*s,y-120*s,14*s,26*s,7*s);c.fill();}
function well(c,x,y,s){shadow(c,x,y+6*s,62*s);
  c.fillStyle='#9b8b7a';rr(c,x-52*s,y-52*s,104*s,52*s,8*s);c.fill();
  c.fillStyle='#7d6f5f';for(var i=0;i<4;i++)for(var j=0;j<2;j++)rr(c,x-48*s+i*25*s,y-48*s+j*24*s,21*s,19*s,4*s),c.fill();
  c.fillStyle='#5b4a38';rr(c,x-40*s,y-58*s,80*s,12*s,6*s);c.fill();
  c.fillStyle='#7a4a21';c.fillRect(x-58*s,y-138*s,9*s,92*s);c.fillRect(x+49*s,y-138*s,9*s,92*s);
  c.fillStyle='#b07a2a';poly(c,[[x-72*s,y-132*s],[x+72*s,y-132*s],[x+44*s,y-168*s],[x-44*s,y-168*s]]);
  c.strokeStyle='rgba(90,50,20,.6)';c.lineWidth=2;
  for(var k=-3;k<=3;k++){c.beginPath();c.moveTo(x+k*19*s,y-134*s);c.lineTo(x+k*12*s,y-166*s);c.stroke();}
  c.strokeStyle='#5b4a38';c.lineWidth=3;c.beginPath();c.moveTo(x,y-132*s);c.lineTo(x,y-84*s);c.stroke();
  c.fillStyle='#8a93a3';poly(c,[[x-14*s,y-84*s],[x+14*s,y-84*s],[x+10*s,y-58*s],[x-10*s,y-58*s]]);
  c.fillStyle='#d97706';ell(c,x+66*s,y-8*s,17*s,22*s);}
function cart(c,x,y,s){shadow(c,x,y+4*s,78*s);
  c.fillStyle='#a15c2d';rr(c,x-72*s,y-62*s,144*s,34*s,6*s);c.fill();
  c.strokeStyle='#7a4a21';c.lineWidth=4*s;
  for(var i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*30*s,y-62*s);c.lineTo(x+i*30*s,y-28*s);c.stroke();}
  c.fillStyle='#e8c85a';ell(c,x,y-70*s,62*s,26*s);ell(c,x-34*s,y-82*s,36*s,20*s);ell(c,x+36*s,y-84*s,34*s,19*s);
  c.strokeStyle='#c9a227';c.lineWidth=2.5*s;
  for(var j=0;j<9;j++){c.beginPath();c.moveTo(x-58*s+j*14*s,y-66*s);c.lineTo(x-66*s+j*15*s,y-92*s);c.stroke();}
  [-46,46].forEach(function(dx){c.fillStyle='#5b3a1a';circ(c,x+dx*s,y-16*s,21*s);
    c.fillStyle='#c9a86a';circ(c,x+dx*s,y-16*s,7*s);
    c.strokeStyle='#c9a86a';c.lineWidth=3.5*s;
    for(var a=0;a<4;a++){c.beginPath();c.moveTo(x+dx*s,y-16*s);
      c.lineTo(x+dx*s+Math.cos(a*Math.PI/2+0.4)*18*s,y-16*s+Math.sin(a*Math.PI/2+0.4)*18*s);c.stroke();}});}
function fence(c,x,y,w,s){c.strokeStyle='#8a5a2b';c.lineWidth=5*s;c.lineCap='round';
  c.beginPath();c.moveTo(x,y-34*s);c.lineTo(x+w,y-34*s);c.moveTo(x,y-16*s);c.lineTo(x+w,y-16*s);c.stroke();
  for(var i=0;i<=w/(52*s);i++){c.beginPath();c.moveTo(x+i*52*s,y);c.lineTo(x+i*52*s,y-46*s);c.stroke();}}
function sky(c,W,H,t,top,bot){c.fillStyle=grad(c,0,H,[[0,top||'#3aa7e8'],[0.65,bot||'#bfe8ff'],[1,'#e8f7ff']]);c.fillRect(0,0,W,H);
  var sx=W*0.86,sy=H*0.14;c.fillStyle='rgba(255,214,64,.35)';circ(c,sx,sy,58);
  c.fillStyle='#ffd93b';circ(c,sx,sy,36);c.fillStyle='#ffe98a';circ(c,sx-10,sy-10,24);
  c.fillStyle='rgba(255,255,255,.92)';
  [[0.14,0.13,1],[0.45,0.09,0.75],[0.66,0.2,0.6]].forEach(function(cl,i){
    var cx2=((cl[0]*W+t*7*(i+1))%(W+220))-110,cy2=cl[1]*H,s=cl[2];
    ell(c,cx2,cy2,52*s,20*s);ell(c,cx2+34*s,cy2+5*s,40*s,16*s);ell(c,cx2-36*s,cy2+6*s,36*s,15*s);});
  c.strokeStyle='rgba(40,60,90,.65)';c.lineWidth=2.4;c.lineCap='round';
  for(var i=0;i<3;i++){var bx=W*(0.24+i*0.09)+Math.sin(t*0.7+i*2)*16,by=H*0.2+i*16+Math.sin(t*2+i)*4,f=Math.sin(t*7+i*2)*6;
    c.beginPath();c.moveTo(bx-11,by+f);c.quadraticCurveTo(bx-4,by-6,bx,by);c.quadraticCurveTo(bx+4,by-6,bx+11,by+f);c.stroke();}}
function ground(c,W,H,y,col1,col2){c.fillStyle=grad(c,y,H,[[0,col1],[1,col2]]);c.fillRect(0,y,W,H-y);
  c.fillStyle='rgba(255,255,255,.10)';ell(c,W*0.5,y+(H-y)*0.55,W*0.42,(H-y)*0.3);}
var artImgs={};
function drawBG(c,sc,W,H,t){
  var z=sc.bgZoom||1,ox=(sc.bgX||0),oy=(sc.bgY||0);
  c.save();c.translate(W/2+ox,H/2+oy);c.scale(z,z);c.translate(-W/2,-H/2);
  var bg=sc.bg;
  if(bg.indexOf('bg-')===0){
    sky(c,W,H,t);
    var img=artImgs[bg];
    if(!img){img=new Image();img.src='assets/art/'+bg+'.webp';artImgs[bg]=img;img.onload=function(){draw()}}
    if(img.complete&&img.naturalWidth){var s=Math.max(W/img.naturalWidth,H/img.naturalHeight);
      c.drawImage(img,(W-img.naturalWidth*s)/2,(H-img.naturalHeight*s)/2,img.naturalWidth*s,img.naturalHeight*s);}
    else{ground(c,W,H,H*0.72,'#e8c98a','#c99e58');}
    c.restore();return;
  }
  if(bg==='village'||bg==='farm'){
    sky(c,W,H,t);
    c.fillStyle='#a8d8a8';ell(c,W*0.12,H*0.74,W*0.34,H*0.16);ell(c,W*0.92,H*0.74,W*0.3,H*0.15);
    minaret(c,W*0.72,H*0.72,0.95);
    c.fillStyle='#f3d9ae';rr(c,W*0.6,H*0.52,W*0.2,H*0.2,8);c.fill();
    c.fillStyle='#1d7a6b';ell(c,W*0.7,H*0.52,W*0.075,H*0.07);
    mudHouse(c,W*0.03,H*0.74,W*0.19,H*0.24);mudHouse(c,W*0.8,H*0.76,W*0.18,H*0.27,'#8a4a24');
    mudHouse(c,W*0.42,H*0.72,W*0.14,H*0.17,'#b06a35');
    palm(c,W*0.36,H*0.74,0.95,t);palm(c,W*0.95,H*0.78,0.8,t+2);tree(c,W*0.24,H*0.76,0.95);
    ground(c,W,H,H*0.72,'#ecc98d','#d3a55e');
    c.fillStyle='rgba(180,130,70,.35)';ell(c,W*0.5,H*0.88,W*0.46,H*0.09);
    fence(c,W*0.3,H*0.8,W*0.3,0.9);
    well(c,W*0.13,H*0.88,0.95);cart(c,W*0.62,H*0.84,0.9);
    tree(c,W*0.06,H*0.92,1.15);tree(c,W*0.97,H*0.94,1.0,'#3aa34a');
    if(bg==='farm'){c.fillStyle='rgba(90,160,60,.5)';
      for(var i=0;i<7;i++)c.fillRect(W*0.3+i*W*0.055,H*0.9,7,H*0.07);}
  }else if(bg==='city'){
    sky(c,W,H,t,'#4aa3e8','#cfeaff');
    var cols=['#f4a261','#e9c46a','#90be6d','#f28482','#84a8d8','#c9a0dc'];
    for(var i=0;i<8;i++){var bw=W*0.115,bh=H*(0.34+((i*37)%29)/100),bx=i*W*0.125-8;
      c.fillStyle=cols[i%6];rr(c,bx,H*0.78-bh,bw,bh,5);c.fill();
      c.fillStyle='rgba(255,255,255,.75)';
      for(var wy=0;wy<Math.floor(bh/34);wy++)for(var wx=0;wx<3;wx++)
        if((i+wy+wx)%3)c.fillRect(bx+10+wx*bw/3.4,H*0.78-bh+12+wy*34,bw*0.17,18);}
    ground(c,W,H,H*0.78,'#9aa3ad','#6b7280');
    c.fillStyle='#4b5563';c.fillRect(0,H*0.86,W,H*0.14);
    c.fillStyle='#fde68a';for(var d=0;d<10;d++)c.fillRect(d*W/10+14,H*0.925,W*0.05,6);
    tree(c,W*0.08,H*0.88,0.85);tree(c,W*0.93,H*0.88,0.85);
  }else if(bg==='forest'){
    sky(c,W,H,t,'#7ec8e3','#dff5e1');
    c.fillStyle='#5da86b';ell(c,W*0.2,H*0.78,W*0.42,H*0.2);ell(c,W*0.85,H*0.78,W*0.4,H*0.19);
    for(var i=0;i<9;i++)tree(c,W*(0.04+i*0.115),H*0.8,0.8+((i*29)%40)/90,i%2?'#2e7d32':'#43a047');
    ground(c,W,H,H*0.76,'#7cc47f','#4c9a52');
    c.fillStyle='#e8d8a8';poly(c,[[W*0.42,H],[W*0.58,H],[W*0.53,H*0.76],[W*0.47,H*0.76]]);
    c.fillStyle='#ff8fab';for(var f=0;f<14;f++)circ(c,W*((f*67)%100)/100,H*(0.84+((f*31)%13)/100),4);
    c.fillStyle='#fff';for(var f2=0;f2<10;f2++)circ(c,W*((f2*83+20)%100)/100,H*(0.86+((f2*41)%11)/100),3.4);
  }else if(bg==='desert'){
    sky(c,W,H,t,'#5db9e8','#ffe9c4');
    c.fillStyle='#f2d492';ell(c,W*0.15,H*0.82,W*0.5,H*0.24);ell(c,W*0.9,H*0.86,W*0.45,H*0.22);
    ground(c,W,H,H*0.74,'#f6dc9e','#e3b96a');
    c.fillStyle='#d9a94f';poly(c,[[W*0.78,H*0.74],[W*0.86,H*0.42],[W*0.94,H*0.74]]);
    c.fillStyle='#c2923d';poly(c,[[W*0.86,H*0.42],[W*0.94,H*0.74],[W*0.86,H*0.74]]);
    c.fillStyle='#e0b45c';poly(c,[[W*0.66,H*0.74],[W*0.72,H*0.55],[W*0.78,H*0.74]]);
    palm(c,W*0.14,H*0.86,1.05,t);
    c.fillStyle='#3d9970';rr(c,W*0.3,H*0.72,16,H*0.16,8);c.fill();
    rr(c,W*0.3-22,H*0.76,14,H*0.08,7);c.fill();rr(c,W*0.3+24,H*0.74,14,H*0.09,7);c.fill();
    c.fillStyle='#ff8fab';circ(c,W*0.3+8,H*0.71,6);
  }else if(bg==='beach'||bg==='nile'){
    sky(c,W,H,t);
    c.fillStyle=grad(c,H*0.52,H*0.8,[[0,'#2fb3d8'],[1,'#7fd8ef']]);c.fillRect(0,H*0.52,W,H*0.28);
    c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.lineCap='round';
    for(var wv=0;wv<4;wv++){c.beginPath();
      for(var wx2=0;wx2<=W;wx2+=26)c.lineTo(wx2,H*(0.58+wv*0.055)+Math.sin(wx2/46+t*2.4+wv)*4);c.stroke();}
    if(bg==='nile'){c.fillStyle='#8a5a2b';poly(c,[[W*0.6,H*0.66],[W*0.78,H*0.66],[W*0.74,H*0.71],[W*0.64,H*0.71]]);
      c.fillStyle='#fff';poly(c,[[W*0.69,H*0.65],[W*0.69,H*0.44],[W*0.77,H*0.65]]);
      c.strokeStyle='#6b3f1d';c.lineWidth=4;c.beginPath();c.moveTo(W*0.69,H*0.66);c.lineTo(W*0.69,H*0.43);c.stroke();
      palm(c,W*0.08,H*0.9,1.0,t);palm(c,W*0.94,H*0.92,0.9,t+1);}
    ground(c,W,H,H*0.8,'#f7e3ac','#ecc987');
    if(bg==='beach'){c.fillStyle='#e63946';poly(c,[[W*0.16,H*0.86],[W*0.3,H*0.86],[W*0.23,H*0.72]]);
      c.fillStyle='#fff';poly(c,[[W*0.2,H*0.86],[W*0.26,H*0.86],[W*0.23,H*0.72]]);
      c.strokeStyle='#8a5a2b';c.lineWidth=5;c.beginPath();c.moveTo(W*0.23,H*0.86);c.lineTo(W*0.23,H*0.97);c.stroke();
      palm(c,W*0.9,H*0.94,1.0,t);}
  }else if(bg==='night'||bg==='sunset'||bg==='snow'||bg==='underwater'){
    if(bg==='underwater'){
      c.fillStyle=grad(c,0,H,[[0,'#0e6ba8'],[1,'#083b63']]);c.fillRect(0,0,W,H);
      c.fillStyle='rgba(255,255,255,.10)';
      for(var ray=0;ray<5;ray++)poly(c,[[W*(0.08+ray*0.2),0],[W*(0.16+ray*0.2),0],[W*(0.05+ray*0.2),H],[W*(-0.03+ray*0.2),H]]);
      ground(c,W,H,H*0.86,'#e8d8a8','#c9ae72');
      for(var fi=0;fi<7;fi++){var fx2=((fi*173+t*36*(fi%2?1:-1))%(W+160)+W+160)%(W+160)-80,
        fy2=H*(0.2+((fi*29)%45)/100)+Math.sin(t*2+fi)*8,fc=['#f59e0b','#f472b6','#2dd4bf','#facc15'][fi%4];
        c.fillStyle=fc;ell(c,fx2,fy2,26,13);poly(c,[[fx2-24,fy2],[fx2-42,fy2-13],[fx2-42,fy2+13]]);
        c.fillStyle='#fff';circ(c,fx2+13,fy2-3,4);c.fillStyle='#123';circ(c,fx2+14,fy2-3,2);}
      c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;
      for(var bb=0;bb<16;bb++){var bx2=W*((bb*61)%100)/100,by2=H-((t*46+bb*53)%(H*0.85));
        c.beginPath();c.arc(bx2,by2,4+(bb%4)*2,0,7);c.stroke();}
      c.fillStyle='#f472b6';for(var co=0;co<6;co++){var cx3=W*(0.06+co*0.17);
        ell(c,cx3,H*0.9,26,15);ell(c,cx3+18,H*0.88,17,12);}
      c.strokeStyle='#2e9e6b';c.lineWidth=7;c.lineCap='round';
      for(var swd=0;swd<8;swd++){var sx2=W*(0.04+swd*0.13);c.beginPath();c.moveTo(sx2,H);
        c.quadraticCurveTo(sx2+Math.sin(t*1.6+swd)*18,H*0.88,sx2+Math.sin(t*1.6+swd+1)*26,H*0.78);c.stroke();}
    }else{
      var night=bg==='night',snow=bg==='snow';
      c.fillStyle=grad(c,0,H,night?[[0,'#0b1035'],[0.7,'#24306e'],[1,'#3b2a63']]
        :snow?[[0,'#9fc8e8'],[1,'#eaf6ff']]:[[0,'#7c3aed'],[0.45,'#f472b6'],[0.75,'#fb923c'],[1,'#fde68a']]);
      c.fillRect(0,0,W,H);
      if(night){c.fillStyle='#fff';
        for(var st=0;st<70;st++){var tw=0.45+0.55*Math.abs(Math.sin(t*1.7+st));
          c.globalAlpha=tw;circ(c,W*((st*137)%100)/100,H*((st*89)%52)/100,1.6+(st%3));}
        c.globalAlpha=1;c.fillStyle='#fef9c3';circ(c,W*0.84,H*0.16,34);
        c.fillStyle='#24306e';circ(c,W*0.865,H*0.145,30);}
      if(bg==='sunset'){c.fillStyle='rgba(255,180,84,.4)';circ(c,W*0.5,H*0.68,92);
        c.fillStyle='#ffb454';circ(c,W*0.5,H*0.68,58);}
      c.fillStyle=night?'#1c2450':snow?'#cfe6f5':'#8a4a6b';
      ell(c,W*0.14,H*0.8,W*0.4,H*0.2);ell(c,W*0.88,H*0.82,W*0.38,H*0.18);
      if(night||bg==='sunset'){minaret(c,W*0.72,H*0.78,0.9);
        mudHouse(c,W*0.05,H*0.78,W*0.19,H*0.24,'#5b3a5e');mudHouse(c,W*0.8,H*0.8,W*0.18,H*0.27,'#4a2c50');
        palm(c,W*0.36,H*0.78,0.95,t);tree(c,W*0.24,H*0.8,0.95,night?'#14532d':'#7a3a4a');
        c.fillStyle='#fde68a';
        [[0.12,0.64],[0.86,0.66],[0.45,0.68]].forEach(function(wp){rr(c,W*wp[0],H*wp[1],18,24,4);c.fill();});
        ground(c,W,H,H*0.76,night?'#2a2150':'#b45a4a',night?'#171233':'#7a3a3a');
        well(c,W*0.13,H*0.9,0.9);}
      if(snow){for(var pi=0;pi<8;pi++){var px=W*(0.05+pi*0.125),ps=0.8+((pi*31)%40)/80;
          c.fillStyle='#6b4a2a';c.fillRect(px-5,H*0.82-40*ps,10,44*ps);
          c.fillStyle='#2e7d5b';poly(c,[[px-44*ps,H*0.82-34*ps],[px+44*ps,H*0.82-34*ps],[px,H*0.82-150*ps]]);
          c.fillStyle='#fff';poly(c,[[px-20*ps,H*0.82-96*ps],[px+20*ps,H*0.82-96*ps],[px,H*0.82-150*ps]]);}
        ground(c,W,H,H*0.8,'#ffffff','#dbeafe');
        c.fillStyle='#fff';circ(c,W*0.82,H*0.9,30);circ(c,W*0.82,H*0.9-44,21);circ(c,W*0.82,H*0.9-78,15);
        c.fillStyle='#f97316';poly(c,[[W*0.82+12,H*0.9-78],[W*0.82+34,H*0.9-74],[W*0.82+12,H*0.9-70]]);
        c.fillStyle='#222';circ(c,W*0.82-5,H*0.9-83,2.6);circ(c,W*0.82+6,H*0.9-83,2.6);
        c.fillStyle='rgba(255,255,255,.95)';
        for(var sn2=0;sn2<46;sn2++)circ(c,(W*((sn2*71)%100)/100+t*22)%W,(t*54+sn2*47)%H,2.6+(sn2%3));}
    }
  }else{ /* school */
    sky(c,W,H,t);
    c.fillStyle='#f7e0b0';rr(c,W*0.18,H*0.3,W*0.64,H*0.46,8);c.fill();
    c.fillStyle='#c0392b';poly(c,[[W*0.14,H*0.3],[W*0.86,H*0.3],[W*0.78,H*0.2],[W*0.22,H*0.2]]);
    c.fillStyle='#fff';rr(c,W*0.4,H*0.34,W*0.2,H*0.09,6);c.fill();
    c.fillStyle='#7c2d12';c.font='900 '+Math.round(H*0.055)+'px sans-serif';c.textAlign='center';
    c.fillText('🏫 مدرستنا',W*0.5,H*0.405);
    c.fillStyle='#2e6b8a';
    for(var i=0;i<5;i++){rr(c,W*(0.23+i*0.115),H*0.5,W*0.07,H*0.13,5);c.fill();}
    c.fillStyle='#6b3f1d';rr(c,W*0.46,H*0.6,W*0.08,H*0.16,5);c.fill();
    c.strokeStyle='#555';c.lineWidth=4;c.beginPath();c.moveTo(W*0.5,H*0.2);c.lineTo(W*0.5,H*0.08);c.stroke();
    c.fillStyle='#e63946';poly(c,[[W*0.5,H*0.08],[W*0.56,H*0.105],[W*0.5,H*0.13]]);
    ground(c,W,H,H*0.76,'#a8d88a','#79b85c');
    c.fillStyle='#e8d8a8';poly(c,[[W*0.42,H],[W*0.58,H],[W*0.53,H*0.76],[W*0.47,H*0.76]]);
    tree(c,W*0.1,H*0.86,1.0);tree(c,W*0.92,H*0.86,1.0);
  }
  c.restore();
}

/* ---------- شخصيات وحيوانات متحركة (رسم إجرائي أصلي) ---------- */
function leg(c,x,y,len,ang,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';
  var kx=x+Math.sin(ang)*len*0.55,ky=y+Math.cos(ang)*len*0.55;
  var fx=x+Math.sin(ang*1.25)*len,fy=y+Math.cos(ang*1.25)*len;
  c.beginPath();c.moveTo(x,y);c.lineTo(kx,ky);c.lineTo(fx,Math.min(fy,y+len));c.stroke();
  c.fillStyle='#3a2a1a';ell(c,fx+3,Math.min(fy,y+len),w*0.75,w*0.42);}
function quadruped(c,o){
  /* o: body,belly,head,muzzle,ear,horn,tail,spots,mane,beard,trunkless */
  var s=o.s,ph=o.ph,run=o.run,graze=o.graze;
  shadow(c,0,4,86*s);
  var bob=Math.abs(Math.sin(ph))*(run?9:4)*s, by=-78*s-bob;
  var sw=(run?0.85:0.55);
  leg(c,-52*s,by+22*s,58*s,Math.sin(ph)*sw,13*s,o.legDark||o.body);
  leg(c,44*s,by+22*s,58*s,Math.sin(ph+Math.PI)*sw,13*s,o.legDark||o.body);
  /* ذيل */
  c.strokeStyle=o.tailCol||o.body;c.lineWidth=(o.tailW||8)*s;c.lineCap='round';
  c.beginPath();c.moveTo(-78*s,by-8*s);
  c.quadraticCurveTo(-102*s,by+18*s+Math.sin(ph*1.4)*8*s,-96*s,by+(o.tailLen||52)*s);c.stroke();
  if(o.tailTuft){c.fillStyle=o.tailTuft;ell(c,-96*s,by+(o.tailLen||52)*s,9*s,14*s);}
  /* جسم بظلال شبه ثلاثية */
  var g=grad(c,by-42*s,by+34*s,[[0,o.bodyHi||o.body],[0.55,o.body],[1,o.bodyLo||o.body]]);
  c.fillStyle=g;ell(c,0,by,84*s,42*s);
  c.fillStyle=o.belly||'rgba(255,255,255,.35)';ell(c,-4*s,by+20*s,58*s,22*s);
  if(o.spots){c.fillStyle=o.spots;
    [[-40,-14,20],[8,-24,24],[42,2,17],[-12,10,15]].forEach(function(p){ell(c,p[0]*s,by+p[1]*s,p[2]*s,p[2]*0.68*s)});}
  if(o.stripes){c.strokeStyle=o.stripes;c.lineWidth=6*s;
    [-44,-18,8,34].forEach(function(x){c.beginPath();c.moveTo(x*s,by-36*s);c.quadraticCurveTo((x-8)*s,by,(x-2)*s,by+34*s);c.stroke();});}
  if(o.wool){c.fillStyle=o.wool;
    for(var i=0;i<11;i++){var a=i/11*Math.PI*2;circ(c,Math.cos(a)*66*s,by+Math.sin(a)*30*s,24*s);}
    circ(c,0,by-8*s,34*s);}
  if(o.hump){c.fillStyle=o.body;ell(c,-6*s,by-44*s,36*s,26*s);}
  if(o.saddle){c.fillStyle=o.saddle;rr(c,-26*s,by-52*s,56*s,26*s,9*s);c.fill();
    c.fillStyle='#fbbf24';rr(c,-26*s,by-32*s,56*s,7*s,3*s);c.fill();}
  leg(c,-38*s,by+26*s,56*s,Math.sin(ph+Math.PI)*sw,14*s,o.body);
  leg(c,58*s,by+26*s,56*s,Math.sin(ph)*sw,14*s,o.body);
  /* رقبة ورأس */
  var hx=92*s,hy=by-(o.neckUp||26)*s+(graze?44*s:Math.sin(ph*1.2)*3*s);
  c.strokeStyle=o.body;c.lineWidth=(o.neckW||34)*s;c.lineCap='round';
  c.beginPath();c.moveTo(58*s,by-8*s);c.quadraticCurveTo(84*s,by-26*s,hx-8*s,hy+8*s);c.stroke();
  if(o.mane){c.strokeStyle=o.mane;c.lineWidth=15*s;
    c.beginPath();c.moveTo(52*s,by-30*s);c.quadraticCurveTo(76*s,by-58*s,hx-16*s,hy-16*s);c.stroke();}
  c.save();c.translate(hx,hy);c.rotate(graze?0.55:(o.headTilt||0.08));
  c.fillStyle=grad(c,-30*s,26*s,[[0,o.bodyHi||o.body],[1,o.body]]);ell(c,8*s,0,(o.headRx||34)*s,(o.headRy||27)*s);
  c.fillStyle=o.muzzle||o.body;ell(c,(o.muzX||34)*s,9*s,(o.muzRx||20)*s,(o.muzRy||15)*s);
  c.fillStyle='rgba(60,30,30,.75)';circ(c,(o.muzX||34)*s+11*s,7*s,3.6*s);circ(c,(o.muzX||34)*s+2*s,13*s,3*s);
  c.strokeStyle='rgba(60,30,30,.6)';c.lineWidth=2.4*s;
  c.beginPath();c.arc((o.muzX||34)*s+2*s,12*s,9*s,0.15,1.5);c.stroke();
  /* أذن */
  c.fillStyle=o.earCol||o.body;
  if(o.floppyEar){ell(c,-12*s,-4*s,11*s,24*s);}
  else{poly(c,[[-16*s,-18*s],[-24*s,-44*s],[2*s,-28*s]]);}
  c.fillStyle='rgba(255,170,190,.8)';
  if(o.floppyEar)ell(c,-12*s,-2*s,6*s,16*s);else poly(c,[[-14*s,-22*s],[-19*s,-36*s],[-4*s,-27*s]]);
  if(o.horn){c.strokeStyle='#e8dcc0';c.lineWidth=7*s;c.lineCap='round';
    c.beginPath();c.moveTo(-6*s,-24*s);c.quadraticCurveTo(-20*s,-46*s,-4*s,-54*s);c.stroke();
    c.beginPath();c.moveTo(14*s,-26*s);c.quadraticCurveTo(6*s,-48*s,22*s,-54*s);c.stroke();}
  if(o.beard){c.fillStyle=o.beard;poly(c,[[26*s,16*s],[40*s,16*s],[33*s,46*s]]);}
  if(o.lionMane){c.fillStyle=o.lionMane;
    for(var m=0;m<12;m++){var ma=m/12*Math.PI*2;circ(c,-4*s+Math.cos(ma)*34*s,Math.sin(ma)*34*s,17*s);}
    c.fillStyle=o.body;ell(c,8*s,0,32*s,27*s);c.fillStyle=o.muzzle;ell(c,32*s,9*s,19*s,14*s);
    c.fillStyle='rgba(60,30,30,.8)';circ(c,44*s,6*s,4*s);}
  /* عين */
  c.fillStyle='#fff';circ(c,14*s,-8*s,7.5*s);c.fillStyle='#241a12';circ(c,16.5*s,-8*s,4*s);
  c.fillStyle='#fff';circ(c,18*s,-10*s,1.6*s);
  c.strokeStyle='rgba(40,25,15,.7)';c.lineWidth=2.6*s;
  c.beginPath();c.arc(14*s,-13*s,8*s,Math.PI*1.15,Math.PI*1.75);c.stroke();
  if(o.collar){c.strokeStyle=o.collar;c.lineWidth=9*s;
    c.beginPath();c.arc(-16*s,14*s,20*s,0.4,2.4);c.stroke();
    c.fillStyle='#fbbf24';circ(c,-8*s,32*s,6*s);}
  c.restore();
}
function drawAnimal(c,type,s,ph,motion,t){
  var run=motion==='run',graze=motion==='graze';
  var o={s:s,ph:ph,run:run,graze:graze};
  if(type==='cow')Object.assign(o,{body:'#c98d5a',bodyHi:'#e8b57e',bodyLo:'#a96f3f',belly:'#f7e8d4',
    spots:'#7a4a2a',muzzle:'#f2b8c6',horn:true,tailTuft:'#5b3a1a',neckW:38,headRx:36});
  else if(type==='dog')Object.assign(o,{body:'#d9a05b',bodyHi:'#f0c07e',bodyLo:'#b57f3d',belly:'#f7e3c2',
    muzzle:'#e8b57e',floppyEar:true,earCol:'#8a5a2b',collar:'#e63946',tailLen:30,tailW:10,neckUp:20});
  else if(type==='horse')Object.assign(o,{body:'#9a5b33',bodyHi:'#c07f4a',bodyLo:'#75421f',belly:'#b57a4a',
    muzzle:'#7a4a2a',mane:'#4a2c14',tailCol:'#4a2c14',tailW:15,tailLen:64,saddle:'#c2185b',neckUp:44,neckW:30,headRx:38,muzX:42});
  else if(type==='cat')Object.assign(o,{body:'#f2a541',bodyHi:'#ffc46b',bodyLo:'#d9822b',belly:'#ffe3b3',
    stripes:'rgba(160,90,20,.55)',muzzle:'#ffd9a0',tailLen:26,tailW:9,neckUp:16,headRx:30});
  else if(type==='camel')Object.assign(o,{body:'#d9a866',bodyHi:'#eec27e',bodyLo:'#b98543',belly:'#f2d9a8',
    muzzle:'#c99a58',hump:true,saddle:'#0d9488',neckUp:58,neckW:26,headRx:32,muzX:38,tailLen:44});
  else if(type==='lion')Object.assign(o,{body:'#e0a83e',bodyHi:'#f4c65e',bodyLo:'#c48a24',belly:'#f7dfae',
    muzzle:'#f2d492',lionMane:'#a85b1e',tailTuft:'#a85b1e',neckUp:22});
  else if(type==='sheep')Object.assign(o,{body:'#8a7a6a',bodyHi:'#a89484',belly:'#fff',wool:'#fdf6ec',
    muzzle:'#6b5a4a',floppyEar:true,earCol:'#6b5a4a',tailLen:24,neckUp:18});
  else if(type==='goat')Object.assign(o,{body:'#e8e2d4',bodyHi:'#fffaf0',bodyLo:'#c9bfa8',belly:'#fff',
    muzzle:'#d9cdb4',horn:true,beard:'#b8a888',tailLen:22,neckUp:30});
  else if(type==='rabbit'){
    shadow(c,0,4,52*s);var hop=Math.abs(Math.sin(ph*1.6))*26*s;
    c.save();c.translate(0,-hop);
    leg(c,-26*s,-30*s,32*s,Math.sin(ph*1.6)*0.7,12*s,'#cfd6dd');
    c.fillStyle=grad(c,-84*s,-20*s,[[0,'#f4f6f8'],[1,'#cfd6dd']]);ell(c,0,-52*s,54*s,34*s);
    c.fillStyle='#fff';circ(c,-52*s,-62*s,15*s);
    c.fillStyle='#f4f6f8';circ(c,48*s,-76*s,27*s);
    c.fillStyle='#f9c5d5';ell(c,38*s,-122*s,9*s,34*s);ell(c,56*s,-124*s,9*s,36*s);
    c.fillStyle='#e8edf1';ell(c,38*s,-122*s,13*s,38*s);ell(c,56*s,-124*s,13*s,40*s);
    c.fillStyle='#f9c5d5';ell(c,38*s,-120*s,6*s,28*s);ell(c,56*s,-122*s,6*s,30*s);
    c.fillStyle='#241a12';circ(c,58*s,-82*s,4.4*s);c.fillStyle='#f28bab';circ(c,74*s,-70*s,4.6*s);
    c.fillStyle='#fff';rr(c,66*s,-64*s,11*s,13*s,3*s);c.fill();
    leg(c,34*s,-28*s,30*s,Math.sin(ph*1.6+2)*0.6,10*s,'#e8edf1');
    c.restore();return;
  }
  else if(type==='turtle'){
    shadow(c,0,4,72*s);
    leg(c,-40*s,-22*s,24*s,Math.sin(ph)*0.5,15*s,'#5da86b');
    leg(c,42*s,-22*s,24*s,Math.sin(ph+3)*0.5,15*s,'#5da86b');
    c.fillStyle=grad(c,-78*s,-14*s,[[0,'#3d9970'],[1,'#26704e']]);
    c.beginPath();c.ellipse(0,-24*s,76*s,52*s,0,Math.PI,0);c.closePath();c.fill();
    c.strokeStyle='rgba(20,70,45,.65)';c.lineWidth=3.4*s;
    [-44,-15,15,44].forEach(function(x){c.beginPath();c.moveTo(x*s,-72*s);c.quadraticCurveTo((x+6)*s,-44*s,x*s,-24*s);c.stroke();});
    c.beginPath();c.ellipse(0,-24*s,76*s,52*s,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
    c.fillStyle='#7cc47f';circ(c,84*s,-40*s,19*s);
    c.fillStyle='#241a12';circ(c,90*s,-46*s,3.6*s);
    c.strokeStyle='rgba(40,60,30,.7)';c.lineWidth=2.4*s;
    c.beginPath();c.arc(92*s,-34*s,7*s,0.2,1.6);c.stroke();return;
  }
  else if(type==='duck'||type==='bird'){
    var fly=motion==='fly'||type==='bird';
    var fy=fly?Math.sin(ph*0.9)*10*s:0;
    if(!fly)shadow(c,0,4,44*s);
    c.save();c.translate(0,fy-38*s);
    var bc=type==='duck'?'#f7f3e8':'#4aa3e8',bc2=type==='duck'?'#e3d9c2':'#2b7fc4';
    c.fillStyle=grad(c,-36*s,20*s,[[0,bc],[1,bc2]]);ell(c,0,0,52*s,32*s);
    if(type==='duck'){c.fillStyle='#2e8b6b';circ(c,46*s,-26*s,21*s);
      c.fillStyle='#f59e0b';ell(c,72*s,-20*s,17*s,8*s);
      c.fillStyle='#fff';ell(c,40*s,-30*s,12*s,8*s);}
    else{c.fillStyle='#6fc3f2';circ(c,44*s,-24*s,20*s);
      c.fillStyle='#f59e0b';poly(c,[[60*s,-28*s],[80*s,-21*s],[60*s,-15*s]]);
      c.fillStyle='#ffd93b';ell(c,6*s,10*s,30*s,17*s);}
    var flap=Math.sin(ph*(fly?2.6:1.2))*(fly?0.85:0.18);
    c.save();c.translate(-4*s,-8*s);c.rotate(-flap);
    c.fillStyle=type==='duck'?'#d9cfb4':'#2b7fc4';ell(c,-18*s,0,38*s,17*s);c.restore();
    c.fillStyle=bc2;poly(c,[[-46*s,-6*s],[-78*s,-20*s],[-72*s,8*s],[-46*s,10*s]]);
    c.fillStyle='#241a12';circ(c,50*s,-30*s,3.8*s);c.fillStyle='#fff';circ(c,51.5*s,-31.5*s,1.4*s);
    if(!fly){c.strokeStyle='#f59e0b';c.lineWidth=4.4*s;c.lineCap='round';
      c.beginPath();c.moveTo(-8*s,28*s);c.lineTo(-8*s+Math.sin(ph)*12*s,44*s);
      c.moveTo(14*s,28*s);c.lineTo(14*s+Math.sin(ph+3)*12*s,44*s);c.stroke();}
    c.restore();return;
  }
  else if(type==='elephant'){o.s=s*1.35;Object.assign(o,{body:'#9aa7b8',bodyHi:'#c3cedd',bodyLo:'#74849c',belly:'#aebccf',muzzle:'#8b9bb2',floppyEar:true,earCol:'#8494ab',tailLen:44,neckUp:30,neckW:52,headRx:44,headRy:38,muzX:52,muzRx:16,muzRy:34});
    quadruped(c,o);c.strokeStyle='#8b9bb2';c.lineWidth=17*s;c.lineCap='round';
    c.beginPath();c.moveTo(150*s,-104*s);c.quadraticCurveTo(196*s,-70*s+Math.sin(ph)*8*s,182*s,-8*s);c.stroke();
    c.strokeStyle='#fff7e0';c.lineWidth=7*s;c.beginPath();c.moveTo(128*s,-72*s);c.quadraticCurveTo(162*s,-58*s,170*s,-38*s);c.stroke();return;}
  else if(type==='giraffe'){o.s=s;Object.assign(o,{body:'#f0b84e',bodyHi:'#ffd27a',bodyLo:'#d99a2e',belly:'#ffe9b8',spots:'#a85b1e',muzzle:'#e8a83e',tailTuft:'#7a4a1a',neckUp:118,neckW:30,headRx:32,muzX:40});
    quadruped(c,o);c.strokeStyle='#a85b1e';c.lineWidth=6*s;c.lineCap='round';
    c.beginPath();c.moveTo(96*s,-212*s);c.lineTo(90*s,-238*s);c.moveTo(114*s,-214*s);c.lineTo(116*s,-240*s);c.stroke();
    c.fillStyle='#7a4a1a';circ(c,90*s,-240*s,7*s);circ(c,116*s,-242*s,7*s);return;}
  else if(type==='fox')Object.assign(o,{body:'#e86a2a',bodyHi:'#f78d4a',bodyLo:'#c24e16',belly:'#fff3e0',muzzle:'#fff3e0',tailCol:'#e86a2a',tailTuft:'#ffffff',tailW:20,tailLen:40,neckUp:24,headRx:31,muzX:40,muzRx:17});
  else if(type==='monkey'){
    shadow(c,0,4,48*s);var mb=Math.abs(Math.sin(ph*1.3))*14*s;
    c.strokeStyle='#8a5a3a';c.lineWidth=9*s;c.lineCap='round';
    c.beginPath();c.moveTo(-34*s,-52*s-mb);c.quadraticCurveTo(-86*s,-96*s-mb,-70*s,-140*s-mb+Math.sin(ph*2)*10*s);c.stroke();
    leg(c,-18*s,-46*s-mb,46*s,Math.sin(ph*1.3)*0.8,13*s,'#8a5a3a');
    leg(c,20*s,-46*s-mb,46*s,Math.sin(ph*1.3+3)*0.8,13*s,'#8a5a3a');
    c.fillStyle=grad(c,-128*s-mb,-40*s-mb,[[0,'#b07a4a'],[1,'#8a5a3a']]);ell(c,0,-86*s-mb,44*s,48*s);
    c.fillStyle='#f2d3ac';ell(c,2*s,-78*s-mb,29*s,34*s);
    c.strokeStyle='#8a5a3a';c.lineWidth=12*s;
    c.beginPath();c.moveTo(-36*s,-108*s-mb);c.lineTo(-66*s,-72*s-mb+Math.sin(ph*1.3)*22*s);c.stroke();
    c.beginPath();c.moveTo(38*s,-108*s-mb);c.lineTo(68*s,-140*s-mb+Math.cos(ph*1.3)*18*s);c.stroke();
    c.fillStyle='#b07a4a';circ(c,-34*s,-148*s-mb,15*s);circ(c,38*s,-148*s-mb,15*s);
    c.fillStyle='#f2d3ac';circ(c,-34*s,-148*s-mb,8*s);circ(c,38*s,-148*s-mb,8*s);
    c.fillStyle='#c98d5a';circ(c,2*s,-150*s-mb,34*s);
    c.fillStyle='#f7dfba';ell(c,6*s,-140*s-mb,25*s,21*s);
    c.fillStyle='#241a12';circ(c,-6*s,-158*s-mb,4*s);circ(c,16*s,-158*s-mb,4*s);
    c.strokeStyle='#8a4a2a';c.lineWidth=3*s;c.beginPath();c.arc(6*s,-136*s-mb,11*s,0.2,2.6);c.stroke();
    return;}
  else if(type==='penguin'){
    shadow(c,0,4,42*s);var pw=Math.sin(ph*1.6)*0.13;
    c.save();c.rotate(pw);
    c.fillStyle='#f59e0b';ell(c,-16*s,-4*s,17*s,7*s);ell(c,17*s,-4*s,17*s,7*s);
    c.fillStyle=grad(c,-150*s,0,[[0,'#334155'],[1,'#141e2e']]);ell(c,0,-76*s,47*s,76*s);
    c.fillStyle='#ffffff';ell(c,3*s,-66*s,32*s,58*s);
    c.fillStyle='#334155';ell(c,-48*s,-86*s+Math.sin(ph*1.6)*8*s,13*s,40*s);
    ell(c,50*s,-86*s-Math.sin(ph*1.6)*8*s,13*s,40*s);
    c.fillStyle='#fff';circ(c,-13*s,-126*s,10*s);circ(c,17*s,-126*s,10*s);
    c.fillStyle='#141e2e';circ(c,-11*s,-126*s,5*s);circ(c,19*s,-126*s,5*s);
    c.fillStyle='#f59e0b';poly(c,[[-8*s,-112*s],[14*s,-112*s],[3*s,-98*s]]);
    c.fillStyle='rgba(244,114,182,.6)';circ(c,-24*s,-106*s,8*s);circ(c,29*s,-106*s,8*s);
    c.restore();return;}
  else if(type==='owl'){
    var fly2=motion==='fly',oy=fly2?-120*s+Math.sin(ph)*12*s:-64*s;
    if(!fly2)shadow(c,0,4,40*s);
    c.save();c.translate(0,oy);
    var flap2=Math.sin(ph*(fly2?2.4:0.7))*(fly2?0.9:0.12);
    c.fillStyle='#7a4a2a';c.save();c.rotate(-flap2);ell(c,-52*s,0,42*s,17*s);c.restore();
    c.save();c.rotate(flap2);ell(c,52*s,0,42*s,17*s);c.restore();
    c.fillStyle=grad(c,-58*s,58*s,[[0,'#a86a3a'],[1,'#7a4a2a']]);ell(c,0,0,46*s,58*s);
    c.fillStyle='#f2dfc2';ell(c,0,20*s,31*s,36*s);
    c.fillStyle='#fff';circ(c,-17*s,-26*s,17*s);circ(c,17*s,-26*s,17*s);
    c.fillStyle='#241a12';circ(c,-15*s,-26*s,8*s);circ(c,19*s,-26*s,8*s);
    c.fillStyle='#fff';circ(c,-12*s,-30*s,3*s);circ(c,22*s,-30*s,3*s);
    c.fillStyle='#f59e0b';poly(c,[[-8*s,-8*s],[8*s,-8*s],[0,6*s]]);
    c.fillStyle='#7a4a2a';poly(c,[[-34*s,-46*s],[-42*s,-72*s],[-14*s,-54*s]]);
    poly(c,[[34*s,-46*s],[42*s,-72*s],[14*s,-54*s]]);
    if(!fly2){c.strokeStyle='#f59e0b';c.lineWidth=5*s;c.lineCap='round';
      c.beginPath();c.moveTo(-14*s,54*s);c.lineTo(-14*s,66*s);c.moveTo(14*s,54*s);c.lineTo(14*s,66*s);c.stroke();}
    c.restore();return;}
  quadruped(c,o);
}
var SKIN=['#f2c094','#e0a878','#c98a5a','#f7d2ae'];
function drawHuman(c,type,s,ph,motion,t){
  var run=motion==='run',walk=motion==='walk',jump=motion==='jump',wave=motion==='wave',dance=motion==='dance';
  var conf={kid:['#2563eb','#f59e0b','#3a2a1a',0],man:['#0d9488','#334155','#241a12',1],
    woman:['#db2777','#7c3aed','#3a1a10',2],farmer:['#65a30d','#7a4a21','#4a2c14',3],
    grandma:['#7c3aed','#475569','#e8e8e8',0],hero:['#dc2626','#1e3a8a','#241a12',1],
    doctor:['#f8fafc','#0ea5e9','#3a1a10',2],queen:['#f59e0b','#db2777','#2a1608',3],
    chef:['#ffffff','#334155','#241a12',1],astronaut:['#e8edf4','#94a3b8','#241a12',0],
    policeman:['#1e3a6b','#16294d','#241a12',3],girl:['#14b8a6','#f59e0b','#3a1a10',0]}[type]||['#2563eb','#334155','#241a12',0];
  var shirt=conf[0],pants=conf[1],hair=conf[2],skin=SKIN[conf[3]];
  shadow(c,0,4,44*s);
  var bob=(run||walk)?Math.abs(Math.sin(ph))*(run?11:6)*s:(dance?Math.abs(Math.sin(ph*1.4))*9*s:Math.sin(t*2)*1.6*s);
  var jy=jump?-Math.abs(Math.sin(ph*0.9))*52*s:0;
  c.save();c.translate(0,-bob+jy);c.rotate(dance?Math.sin(ph*1.4)*0.09:(run?0.1:0.03));
  var hipY=-78*s,shY=-128*s;
  var sw=run?1.0:walk?0.62:dance?0.4:0.06;
  leg(c,-8*s,hipY,76*s,Math.sin(ph)*sw,15*s,pants);
  leg(c,9*s,hipY,76*s,Math.sin(ph+Math.PI)*sw,15*s,pants);
  if(type==='hero'){c.fillStyle='#991b1b';poly(c,[[-14*s,shY-6*s],[-58*s,hipY+34*s+Math.sin(ph)*8*s],[-8*s,hipY+10*s]]);}
  if(type==='woman'||type==='queen'||type==='grandma'||type==='girl'){
    c.fillStyle=shirt;poly(c,[[-22*s,shY],[22*s,shY],[38*s,hipY+26*s],[-38*s,hipY+26*s]]);
  }else{
    c.fillStyle=grad(c,shY,hipY,[[0,shirt],[1,shirt]]);rr(c,-23*s,shY,46*s,58*s,15*s);c.fill();
    c.fillStyle='rgba(255,255,255,.22)';rr(c,-23*s,shY,16*s,58*s,8*s);c.fill();
  }
  if(type==='doctor'){c.fillStyle='#e0f2fe';rr(c,-24*s,shY+4*s,48*s,52*s,10*s);c.fill();
    c.strokeStyle='#334155';c.lineWidth=3.4*s;c.beginPath();c.arc(0,shY+22*s,13*s,0.2,2.9);c.stroke();
    c.fillStyle='#dc2626';circ(c,13*s,shY+32*s,5.5*s);}
  if(type==='hero'){c.fillStyle='#fbbf24';circ(c,0,shY+24*s,11*s);
    c.fillStyle='#dc2626';c.font='900 '+Math.round(15*s)+'px sans-serif';c.textAlign='center';c.fillText('★',0,shY+29*s);}
  /* ذراعان */
  function arm(x,ang){c.strokeStyle=skin;c.lineWidth=12*s;c.lineCap='round';
    var ex=x+Math.sin(ang)*30*s,ey=shY+12*s+Math.cos(ang)*30*s;
    var hx2=ex+Math.sin(ang*1.5)*26*s,hy2=ey+Math.cos(ang*1.5)*26*s;
    c.strokeStyle=shirt;c.beginPath();c.moveTo(x,shY+10*s);c.lineTo(ex,ey);c.stroke();
    c.strokeStyle=skin;c.beginPath();c.moveTo(ex,ey);c.lineTo(hx2,hy2);c.stroke();
    c.fillStyle=skin;circ(c,hx2,hy2,7*s);}
  if(motion==='clap'){var cl=Math.sin(t*9)*0.35;arm(-20*s,1.15+cl);arm(20*s,1.85-cl);}
  else if(wave||dance){arm(-20*s,0.35);arm(20*s,2.55+Math.sin(t*7)*0.38);}
  else if(jump){arm(-20*s,2.3);arm(20*s,2.75);}
  else{arm(-20*s,Math.sin(ph+Math.PI)*(run?0.95:0.55));arm(20*s,Math.sin(ph)*(run?0.95:0.55));}
  /* رأس */
  var hy3=shY-30*s;
  c.fillStyle=skin;circ(c,4*s,hy3,27*s);
  c.fillStyle='rgba(255,255,255,.25)';circ(c,-6*s,hy3-10*s,13*s);
  c.fillStyle=hair;
  if(type==='woman'||type==='queen'||type==='doctor'||type==='grandma'||type==='girl'){
    c.beginPath();c.arc(2*s,hy3-4*s,28*s,Math.PI*0.95,Math.PI*2.05);c.fill();
    ell(c,-20*s,hy3+16*s,11*s,30*s);
    if(type==='grandma'){circ(c,-14*s,hy3-26*s,13*s);}
  }else{
    c.beginPath();c.arc(2*s,hy3-6*s,27*s,Math.PI*1.02,Math.PI*2.0);c.fill();
    ell(c,-8*s,hy3-27*s,17*s,10*s);
  }
  if(type==='farmer'){c.fillStyle='#e8c85a';ell(c,4*s,hy3-24*s,40*s,10*s);
    c.fillStyle='#d9ae3a';ell(c,4*s,hy3-30*s,23*s,13*s);}
  if(type==='queen'){c.fillStyle='#fbbf24';
    poly(c,[[-16*s,hy3-30*s],[-16*s,hy3-48*s],[-6*s,hy3-36*s],[2*s,hy3-52*s],[10*s,hy3-36*s],[20*s,hy3-48*s],[20*s,hy3-30*s]]);
    c.fillStyle='#e63946';circ(c,2*s,hy3-38*s,4.4*s);}
  if(type==='hero'){c.fillStyle='#1e3a8a';rr(c,-8*s,hy3-14*s,36*s,15*s,7*s);c.fill();}
  if(type==='chef'){c.fillStyle='#fff';ell(c,4*s,hy3-34*s,30*s,17*s);circ(c,-12*s,hy3-44*s,17*s);circ(c,18*s,hy3-46*s,18*s);
    c.fillStyle='#dc2626';poly(c,[[-8*s,shY+2*s],[16*s,shY+2*s],[4*s,shY+22*s]]);}
  if(type==='astronaut'){c.strokeStyle='rgba(160,220,255,.9)';c.lineWidth=5*s;
    c.beginPath();c.arc(4*s,hy3,36*s,0,7);c.stroke();
    c.fillStyle='rgba(160,220,255,.18)';circ(c,4*s,hy3,36*s);
    c.fillStyle='#dc2626';rr(c,-16*s,shY+16*s,14*s,20*s,4*s);c.fill();
    c.fillStyle='#2563eb';rr(c,4*s,shY+16*s,14*s,20*s,4*s);c.fill();}
  if(type==='policeman'){c.fillStyle='#16294d';ell(c,4*s,hy3-25*s,31*s,11*s);
    rr(c,-16*s,hy3-44*s,42*s,22*s,8*s);c.fill();
    c.fillStyle='#fbbf24';circ(c,5*s,hy3-34*s,6*s);circ(c,-12*s,shY+22*s,5*s);}
  if(type==='girl'){c.fillStyle='#f472b6';circ(c,-24*s,hy3-18*s,9*s);circ(c,26*s,hy3-20*s,9*s);}
  c.fillStyle='#241a12';circ(c,16*s,hy3-2*s,3.6*s);
  c.fillStyle='rgba(244,114,182,.55)';circ(c,20*s,hy3+9*s,6*s);
  c.strokeStyle='#8a4a2a';c.lineWidth=2.8*s;c.lineCap='round';
  c.beginPath();c.arc(15*s,hy3+7*s,8*s,0.25,1.65);c.stroke();
  c.restore();
}
function drawProp(c,type,s,t){
  if(type==='tree')tree(c,0,0,1.25*s);
  else if(type==='palm')palm(c,0,0,1.1*s,t);
  else if(type==='well')well(c,0,0,1.05*s);
  else if(type==='cart')cart(c,0,0,1.05*s);
  else if(type==='house')mudHouse(c,-95*s,0,190*s,150*s);
  else if(type==='fence')fence(c,-110*s,0,220*s,1.1*s);
  else if(type==='ball'){shadow(c,0,4,30*s);var by=-30*s-Math.abs(Math.sin(t*3.4))*36*s;
    c.fillStyle='#fff';circ(c,0,by,29*s);c.fillStyle='#241a12';
    circ(c,0,by,10*s);circ(c,-19*s,by-13*s,7*s);circ(c,19*s,by-13*s,7*s);circ(c,-15*s,by+17*s,7*s);circ(c,15*s,by+17*s,7*s);}
  else if(type==='balloon'){var by2=-120*s+Math.sin(t*1.8)*10*s;
    c.strokeStyle='rgba(60,40,20,.7)';c.lineWidth=2.4*s;
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(12*s,by2/2,0,by2+44*s);c.stroke();
    c.fillStyle=grad(c,by2-48*s,by2+48*s,[[0,'#f472b6'],[1,'#db2777']]);ell(c,0,by2,40*s,48*s);
    c.fillStyle='rgba(255,255,255,.5)';ell(c,-14*s,by2-18*s,12*s,20*s);}
  else if(type==='sun'){c.fillStyle='rgba(255,214,64,.35)';circ(c,0,-90*s,58*s);
    c.fillStyle='#ffd93b';circ(c,0,-90*s,40*s);
    c.strokeStyle='#f59e0b';c.lineWidth=6*s;c.lineCap='round';
    for(var i=0;i<8;i++){var a=i*Math.PI/4+t*0.25;
      c.beginPath();c.moveTo(Math.cos(a)*50*s,-90*s+Math.sin(a)*50*s);
      c.lineTo(Math.cos(a)*66*s,-90*s+Math.sin(a)*66*s);c.stroke();}}
  else if(type==='rainbow'){var cols=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#8b5cf6'];
    cols.forEach(function(col,i){c.strokeStyle=col;c.lineWidth=15*s;
      c.beginPath();c.arc(0,0,(150-i*15)*s,Math.PI,0);c.stroke();});
    c.fillStyle='rgba(255,255,255,.95)';ell(c,-148*s,-4*s,44*s,20*s);ell(c,148*s,-4*s,44*s,20*s);}
  else if(type==='cloud'){var cy=-110*s+Math.sin(t*1.4)*8*s;c.fillStyle='rgba(255,255,255,.96)';
    ell(c,0,cy,72*s,30*s);ell(c,-42*s,cy+8*s,46*s,22*s);ell(c,44*s,cy+8*s,48*s,23*s);ell(c,0,cy-20*s,44*s,26*s);}
  else if(type==='kite'){var kx=Math.sin(t*1.7)*22*s,ky=-170*s+Math.sin(t*2.3)*14*s;
    c.strokeStyle='rgba(60,40,20,.75)';c.lineWidth=2.4*s;
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(kx*0.4,ky*0.55,kx,ky+44*s);c.stroke();
    c.fillStyle='#e63946';poly(c,[[kx,ky-52*s],[kx+40*s,ky],[kx,ky+52*s],[kx-40*s,ky]]);
    c.fillStyle='#fbbf24';poly(c,[[kx,ky-52*s],[kx+40*s,ky],[kx,ky]]); 
    c.fillStyle='#14b8a6';poly(c,[[kx,ky],[kx-40*s,ky],[kx,ky+52*s]]);
    for(var tb=0;tb<4;tb++){c.fillStyle=['#f472b6','#facc15','#2dd4bf','#c084fc'][tb];
      circ(c,kx+Math.sin(t*3+tb)*14*s,ky+(62+tb*22)*s,7*s);}}
  else if(type==='lamp'){var sw2=Math.sin(t*2)*0.08;c.save();c.rotate(sw2);
    c.strokeStyle='#5b3a1a';c.lineWidth=3.4*s;c.beginPath();c.moveTo(0,-190*s);c.lineTo(0,-138*s);c.stroke();
    c.fillStyle='rgba(255,190,64,.35)';circ(c,0,-88*s,62*s);
    c.fillStyle=grad(c,-140*s,-36*s,[[0,'#fbbf24'],[1,'#d97706']]);ell(c,0,-88*s,40*s,52*s);
    c.strokeStyle='rgba(146,64,14,.65)';c.lineWidth=2.6*s;
    [-26,-13,0,13,26].forEach(function(x){c.beginPath();c.ellipse(x*s,-88*s,Math.abs(x)*0.5*s+4*s,52*s,0,0,7);c.stroke();});
    c.fillStyle='#7c2d12';rr(c,-17*s,-146*s,34*s,12*s,4*s);c.fill();rr(c,-14*s,-42*s,28*s,10*s,4*s);c.fill();
    c.restore();}
  else if(type==='heart'||type==='star'){var hy4=-95*s+Math.sin(t*2.2)*10*s,pu=1+Math.sin(t*4)*0.07;
    c.save();c.translate(0,hy4);c.scale(pu,pu);
    if(type==='heart'){c.fillStyle='#e11d63';
      c.beginPath();c.moveTo(0,42*s);c.bezierCurveTo(-58*s,2*s,-44*s,-46*s,-18*s,-46*s);
      c.bezierCurveTo(-4*s,-46*s,0,-34*s,0,-26*s);c.bezierCurveTo(0,-34*s,4*s,-46*s,18*s,-46*s);
      c.bezierCurveTo(44*s,-46*s,58*s,2*s,0,42*s);c.fill();
      c.fillStyle='rgba(255,255,255,.55)';ell(c,-20*s,-24*s,12*s,8*s);}
    else{c.fillStyle='#facc15';c.rotate(Math.sin(t*1.5)*0.16);var pts=[];
      for(var sp=0;sp<10;sp++){var sa=-Math.PI/2+sp*Math.PI/5,sr=(sp%2?22:52)*s;
        pts.push([Math.cos(sa)*sr,Math.sin(sa)*sr]);}
      poly(c,pts);c.fillStyle='#92400e';circ(c,-9*s,-4*s,3.6*s);circ(c,10*s,-4*s,3.6*s);
      c.strokeStyle='#92400e';c.lineWidth=3*s;c.beginPath();c.arc(0,5*s,10*s,0.25,2.9);c.stroke();}
    c.restore();}
  else if(type==='flower'){for(var f=0;f<7;f++){var fx=(f-3)*30*s;
    c.strokeStyle='#2e8b3a';c.lineWidth=4*s;c.beginPath();c.moveTo(fx,0);c.lineTo(fx,-44*s);c.stroke();
    c.fillStyle=['#f472b6','#fbbf24','#c084fc'][f%3];
    for(var p=0;p<5;p++){var pa=p/5*Math.PI*2;circ(c,fx+Math.cos(pa)*11*s,-54*s+Math.sin(pa)*11*s,9*s);}
    c.fillStyle='#fff7cc';circ(c,fx,-54*s,7*s);}}
}

/* ---------- عرض المشهد ---------- */
function itemPos(it,t){
  var lt=clamp(t-it.start,0,it.dur),p=it.dur?lt/it.dur:0;
  var x=it.x,y=it.y,scale=it.scale;
  if(it.motion==='walk'||it.motion==='run'||it.motion==='fly'){
    x=it.x+(it.flip?-1:1)*it.dist*(p-0.5)*1.6;
  }
  if(it.motion==='fly')y=it.y+Math.sin(lt*2.2)*16;
  if(it.keys&&it.keys.length){ /* كي-فريم مواضع: استيفاء خطي ناعم بين المفاتيح */
    var ks=it.keys.slice().sort(function(a,b){return a.t-b.t});
    if(t<=ks[0].t){x=ks[0].x;y=ks[0].y;scale=ks[0].scale||scale;}
    else if(t>=ks[ks.length-1].t){var L=ks[ks.length-1];x=L.x;y=L.y;scale=L.scale||scale;}
    else for(var i=0;i<ks.length-1;i++){var a=ks[i],b=ks[i+1];
      if(t>=a.t&&t<=b.t){var f=b.t>a.t?(t-a.t)/(b.t-a.t):0;f=f*f*(3-2*f);
        x=a.x+(b.x-a.x)*f;y=a.y+(b.y-a.y)*f;
        scale=(a.scale||it.scale)+((b.scale||it.scale)-(a.scale||it.scale))*f;break;}}
  }
  return {x:x,y:y,lt:lt,scale:scale,active:t>=it.start&&t<=it.start+it.dur};
}
function drawFX(c,sc,t,W,H){
  var fx=sc.fx;if(!fx||fx==='none')return;
  var i,x,y;
  if(fx==='rain'){c.strokeStyle='rgba(170,220,255,.75)';c.lineWidth=2.4;c.lineCap='round';
    for(i=0;i<70;i++){x=((i*97+t*260)%(W+80))-40;y=(i*61+t*640)%(H+40)-20;
      c.beginPath();c.moveTo(x,y);c.lineTo(x-7,y+24);c.stroke();}}
  else if(fx==='snow'){c.fillStyle='rgba(255,255,255,.95)';
    for(i=0;i<60;i++){x=(i*83+Math.sin(t*1.4+i)*22)%W;y=(i*47+t*66)%H;circ(c,x,y,2.4+(i%3));}}
  else if(fx==='leaves'){for(i=0;i<34;i++){x=((i*113+t*90)%(W+60))-30;
      y=(i*71+t*58)%H;c.save();c.translate(x,y);c.rotate(t*2+i);
      c.fillStyle=['#d97706','#b45309','#65a30d','#eab308'][i%4];ell(c,0,0,11,5.5);c.restore();}}
  else if(fx==='sparkle'){for(i=0;i<40;i++){x=(i*127)%W;y=(i*89)%H;
      var a=0.25+0.75*Math.abs(Math.sin(t*3+i*1.7));c.globalAlpha=a;c.fillStyle='#fde68a';
      poly(c,[[x,y-11],[x+3,y-3],[x+11,y],[x+3,y+3],[x,y+11],[x-3,y+3],[x-11,y],[x-3,y-3]]);}
    c.globalAlpha=1;}
  else if(fx==='hearts'){for(i=0;i<22;i++){x=(i*149+Math.sin(t*1.8+i)*18)%W;
      y=H-((t*52+i*67)%(H*0.92));var hs=0.55+(i%3)*0.22;
      c.save();c.translate(x,y);c.scale(hs,hs);c.globalAlpha=0.85;c.fillStyle='#f472b6';
      c.beginPath();c.moveTo(0,16);c.bezierCurveTo(-24,-2,-16,-20,-6,-20);
      c.bezierCurveTo(-1,-20,0,-14,0,-10);c.bezierCurveTo(0,-14,1,-20,6,-20);
      c.bezierCurveTo(16,-20,24,-2,0,16);c.fill();c.restore();}c.globalAlpha=1;}
  else if(fx==='confetti'){for(i=0;i<70;i++){x=((i*101+t*46)%(W+40))-20;y=(i*53+t*150)%(H+30)-15;
      c.save();c.translate(x,y);c.rotate(t*4+i);c.fillStyle=['#ef4444','#f59e0b','#22c55e','#3b82f6','#ec4899'][i%5];
      c.fillRect(-6,-3,12,6);c.restore();}}
}
function drawLight(c,sc,W,H){
  var l=sc.light;
  if(l==='golden'){c.fillStyle='rgba(255,166,47,.16)';c.fillRect(0,0,W,H);}
  else if(l==='sunset'){c.fillStyle=grad(c,0,H,[[0,'rgba(124,58,237,.20)'],[1,'rgba(249,115,22,.24)']]);c.fillRect(0,0,W,H);}
  else if(l==='night'){c.fillStyle='rgba(10,14,58,.34)';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(255,240,190,.10)';ell(c,W*0.5,H*0.72,W*0.42,H*0.3);}
  var vg=c.createRadialGradient(W/2,H/2,H*0.42,W/2,H/2,W*0.72);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,8,40,.20)');
  c.fillStyle=vg;c.fillRect(0,0,W,H);
}
function drawScene(c,sc,t,W,H){
  var camP=sc.dur?clamp(t/sc.dur,0,1):0;
  c.save();
  if(sc.cam==='zoomin'||sc.cam==='zoomout'){var cz=sc.cam==='zoomin'?1+camP*0.22:1.22-camP*0.22;
    c.translate(W/2,H/2);c.scale(cz,cz);c.translate(-W/2,-H/2);}
  else if(sc.cam==='panr'||sc.cam==='panl'){var dir=sc.cam==='panr'?1:-1;
    c.translate(dir*(camP-0.5)*-W*0.07,0);c.translate(W/2,H/2);c.scale(1.09,1.09);c.translate(-W/2,-H/2);}
  drawBG(c,sc,W,H,t);
  var items=sc.items.slice().sort(function(a,b){return a.y-b.y});
  items.forEach(function(it){
    var pos=itemPos(it,t);if(!pos.active)return;
    var speed=it.motion==='run'?11:it.motion==='walk'?7:it.motion==='fly'?9:5;
    var ph=pos.lt*speed*(it.speed||1);
    c.save();c.translate(pos.x/960*W,pos.y/540*H);
    var sc2=(pos.scale||it.scale)*(H/540);
    if(it.motion==='spin')c.rotate(Math.sin(pos.lt*3.4)*0.5);
    if(it.motion==='bounce')c.translate(0,-Math.abs(Math.sin(pos.lt*5.2))*34*(H/540));
    if(it.motion==='sway')c.rotate(Math.sin(pos.lt*2.6)*0.13);
    if(it.motion==='bow')c.rotate(0.34*Math.max(0,Math.sin(pos.lt*2.2)));
    c.scale((it.flip?-1:1)*sc2,sc2);
    if(it.kind==='animal')drawAnimal(c,it.type,1,ph,it.motion,t);
    else if(it.kind==='char')drawHuman(c,it.type,1,ph,it.motion,t);
    else drawProp(c,it.type,1,t);
    c.restore();
    if(selId===it.id&&c===cx){c.strokeStyle='#fbbf24';c.lineWidth=3;c.setLineDash([8,6]);
      c.strokeRect(pos.x/960*W-70*(pos.scale||it.scale),pos.y/540*H-185*(pos.scale||it.scale),140*(pos.scale||it.scale),195*(pos.scale||it.scale));c.setLineDash([]);}
  });
  c.restore();drawFX(c,sc,t,W,H);drawLight(c,sc,W,H);
  var cap=sc.caption;
  if(cap&&cap.text&&t>=cap.start&&t<=cap.start+cap.dur){
    var fade=clamp(Math.min(t-cap.start,cap.start+cap.dur-t)/0.35,0,1);
    var cfg=capOf(sc),cc=(CAP_STYLES.filter(function(x){return x[0]===cfg.style})[0]||CAP_STYLES[0])[2];
    var sizeF=(CAP_SIZES.filter(function(x){return x[0]===cfg.size})[0]||CAP_SIZES[1])[2];
    var u=H/540,fs=H*0.052*sizeF,maxW=W*0.88;
    c.save();c.globalAlpha=fade;c.textAlign='center';c.direction='rtl';
    /* التفاف كلمات لسطرين كحد أقصى + تصغير حتى يناسب العرض */
    var words=String(cap.text).split(/\s+/).filter(Boolean),lines=[];
    for(var shrink=0;shrink<8;shrink++){
      c.font='900 '+Math.round(fs)+'px "Kufi110",sans-serif';
      lines=[];var line='';
      words.forEach(function(w){var trial=line?line+' '+w:w;
        if(c.measureText(trial).width<=maxW||!line)line=trial;
        else{lines.push(line);line=w}});
      if(line)lines.push(line);
      if(lines.length<=2&&lines.every(function(l){return c.measureText(l).width<=maxW}))break;
      fs*=0.88;
    }
    if(lines.length>2)lines=[lines[0],lines.slice(1).join(' ')];
    var lh=fs*1.32,boxH=lines.length*lh+22*u;
    var boxW=Math.min(W*0.94,Math.max.apply(null,lines.map(function(l){return c.measureText(l).width}))+52*u);
    var boxY=cfg.pos==='top'?H*0.045:cfg.pos==='mid'?H*0.5-boxH/2:H*0.955-boxH;
    if(cc.box!=='none'){c.fillStyle=cc.box;rr(c,W/2-boxW/2,boxY,boxW,boxH,18*u);c.fill();
      if(cc.border){c.strokeStyle=cc.border;c.lineWidth=2.4*u;c.stroke();}}
    var frac=cap.dur?clamp((t-cap.start)/cap.dur,0,1):0;
    var curWord=cfg.karaoke&&words.length?Math.min(words.length-1,Math.floor(frac*words.length)):-1,seen=0;
    lines.forEach(function(l,i){var ws=l.split(/\s+/).filter(Boolean);
      var widths=ws.map(function(w){return c.measureText(w).width});
      var gap=c.measureText(' ').width;
      var totalW=widths.reduce(function(a,x){return a+x},0)+gap*Math.max(0,ws.length-1);
      var x=W/2+totalW/2,y=boxY+11*u+fs*0.92+i*lh; /* RTL: أول كلمة يمين */
      ws.forEach(function(w,j){var cx=x-widths[j]/2;
        if(seen+j===curWord){c.fillStyle=cc.hi;
          rr(c,cx-widths[j]/2-7*u,y-fs*0.98,widths[j]+14*u,fs*1.24,10*u);c.fill();
          c.fillStyle=cc.hiText;}else c.fillStyle=cc.text;
        if(cc.stroke&&seen+j!==curWord){c.strokeStyle=cc.stroke;c.lineWidth=fs*0.16;
          c.lineJoin='round';c.strokeText(w,cx,y);}
        c.fillText(w,cx,y);x-=widths[j]+gap;});
      seen+=ws.length;});
    c.restore();
  }
}
function drawStoryFrame(c,idx,lt,W,H){
  var sc=S.scenes[idx];
  drawScene(c,sc,lt,W,H);
  if(idx>0&&sc.trans&&sc.trans!=='none'&&lt<0.7){
    var f=clamp(lt/0.7,0,1),prev=S.scenes[idx-1];
    c.save();
    if(sc.trans==='fade'){c.globalAlpha=1-f;drawScene(c,prev,prev.dur,W,H);}
    else if(sc.trans==='slide'){c.beginPath();c.rect(0,0,W*(1-f),H);c.clip();
      drawScene(c,prev,prev.dur,W,H);}
    else if(sc.trans==='wipe'){c.beginPath();c.rect(W*f,0,W,H);c.clip();
      drawScene(c,prev,prev.dur,W,H);
      c.fillStyle='#fbbf24';c.fillRect(W*f-3,0,6,H);}
    else if(sc.trans==='zoom'){c.globalAlpha=1-f;
      c.translate(W/2,H/2);c.scale(1+f*0.5,1+f*0.5);c.translate(-W/2,-H/2);
      drawScene(c,prev,prev.dur,W,H);}
    c.restore();
  }
}
function draw(){drawStoryFrame(cx,S.cur,playT,960,540);
  $('proTime').textContent=playT.toFixed(1)+' / '+scene().dur.toFixed(1);
  var sc2=$('proScrub');sc2.max=scene().dur;if(document.activeElement!==sc2)sc2.value=playT;
  $('proSceneCount').textContent='مشهد '+(S.cur+1)+' / '+S.scenes.length;
  $('proBgHint').textContent='اسحب الخلفية أو كبّرها — '+Math.round((scene().bgZoom||1)*100)+'%';
  movePlayhead();
}
/* ---------- الخط الزمني ---------- */
function laneW(){return Math.max(320,($('proTl').clientWidth-110))*tlZoom}
function clipHTML(kind,id,label,start,dur,cls){
  var sc=scene(),W=laneW();
  return '<div class="proClip '+cls+(selClip===id?' sel':'')+'" data-clip="'+kind+'" data-id="'+id+'" '+
    'style="inset-inline-start:'+(start/sc.dur*W)+'px;width:'+Math.max(34,dur/sc.dur*W)+'px" title="'+esc(label)+'">'+
    '<span class="proGrip l" data-grip="l"></span>'+esc(label)+'<span class="proGrip r" data-grip="r"></span></div>';
}
function renderTracks(){
  var sc=scene(),W=laneW(),html='';
  html+='<div class="proRuler" style="width:'+W+'px">';
  for(var s2=0;s2<=Math.ceil(sc.dur);s2++)html+='<span style="inset-inline-start:'+(s2/sc.dur*W)+'px">00:0'+s2+'</span>';
  html+='</div>';
  /* مسار المشاهد بصور مصغرة حقيقية */
  html+='<div class="proRow"><div class="proRowLab">🎬 مشاهد</div><div class="proLane" style="width:'+W+'px;flex:none">';
  var acc=0,total=S.scenes.reduce(function(a,x){return a+x.dur},0);
  S.scenes.forEach(function(sn,i){
    html+='<div class="proClip scn'+(i===S.cur?' sel':'')+'" data-scene="'+i+'" style="inset-inline-start:'+(acc/total*W)+'px;width:'+Math.max(52,sn.dur/total*W)+'px;padding:0;overflow:hidden">'+
      '<canvas width="160" height="90" data-thumb="'+i+'" style="width:100%;height:100%;object-fit:cover"></canvas>'+
      '<span style="position:absolute;bottom:0;inset-inline:0;background:#0007;font-size:10px;text-align:center;color:#fff">'+esc(sn.name)+'</span></div>';
    acc+=sn.dur;
  });
  html+='</div></div>';
  html+='<div class="proRow"><div class="proRowLab">💬 كابشن</div><div class="proLane" data-lane="caption" style="width:'+W+'px;flex:none">'+
    clipHTML('caption','caption',sc.caption.text||'كابشن',sc.caption.start,sc.caption.dur,'cap')+'</div></div>';
  sc.items.forEach(function(it){
    var ic=it.kind==='animal'?'🐾':it.kind==='char'?'🧍':'🧩';
    html+='<div class="proRow"><div class="proRowLab">'+ic+' '+esc(it.name)+'</div>'+
      '<div class="proLane" data-lane="item" style="width:'+W+'px;flex:none">'+
      clipHTML('item',it.id,it.name+' • '+(MOTIONS.find(function(m){return m[0]===it.motion})||[])[1],it.start,it.dur,'')+
      (it.keys||[]).map(function(k){return '<span title="كي-فريم '+k.t.toFixed(1)+'ث" style="position:absolute;top:1px;inset-inline-start:calc('+(k.t/sc.dur*W)+'px - 6px);color:#fbbf24;font-size:13px;pointer-events:none;z-index:3">◆</span>'}).join('')+
      '</div></div>';
  });
  var bgName=(BGS.concat(ART_BGS).find(function(b){return b[0]===sc.bg})||[,'خلفية'])[1];
  html+='<div class="proRow"><div class="proRowLab">🖼 خلفية</div><div class="proLane" style="width:'+W+'px;flex:none">'+
    clipHTML('bg','bg',bgName,0,sc.dur,'bgc')+'</div></div>';
  html+='<div class="proRow"><div class="proRowLab">🎵 موسيقى</div><div class="proLane" data-lane="music" style="width:'+W+'px;flex:none">'+
    clipHTML('music','music',(MUSIC.find(function(m){return m[0]===sc.music.style})||[])[1],sc.music.start,sc.music.dur,'mus')+'</div></div>';
  html+='<div id="proPlayhead"></div>';
  $('proTracks').innerHTML=html;
  $('proZoomLbl').textContent=Math.round(tlZoom*100)+'%';
  /* صور مصغرة بكاش: لا تُعاد رسمها إلا إذا تغيّر المشهد فعلًا */
  document.querySelectorAll('[data-thumb]').forEach(function(tc){
    var sn=S.scenes[+tc.getAttribute('data-thumb')];
    var sig=sn.bg+'|'+(sn.bgZoom||1)+'|'+sn.fx+'|'+sn.light+'|'+
      sn.items.map(function(i){return i.type+i.motion+Math.round(i.x/40)+','+Math.round(i.y/40)}).join(';');
    var hit=thumbCache[sig];
    if(hit){var im=new Image();im.onload=function(){try{tc.getContext('2d').drawImage(im,0,0)}catch(e){}};im.src=hit;return;}
    drawScene(tc.getContext('2d'),sn,Math.min(1.6,sn.dur/2),160,90);
    try{thumbCache[sig]=tc.toDataURL('image/png')}catch(e){}
    if(Object.keys(thumbCache).length>60)thumbCache={};
  });
  bindClips();movePlayhead();
}
function movePlayhead(){
  var ph=$('proPlayhead');if(!ph)return;
  var lane=document.querySelector('.proLane');if(!lane)return;
  var tr=$('proTracks').getBoundingClientRect(),lr=lane.getBoundingClientRect();
  var x=(lr.left-tr.left)+playT/scene().dur*laneW();
  ph.style.left=x+'px';ph.style.top='18px';ph.style.bottom='0';
}
function clipObj(kind,id){
  var sc=scene();
  if(kind==='caption')return sc.caption;
  if(kind==='music')return sc.music;
  if(kind==='item')return sc.items.find(function(i){return i.id===id});
  return null;
}
function bindClips(){
  document.querySelectorAll('[data-scene]').forEach(function(el){
    el.onclick=function(){S.cur=+el.getAttribute('data-scene');playT=0;selId=null;selClip=null;save();renderAll()};
  });
  document.querySelectorAll('[data-clip]').forEach(function(el){
    el.addEventListener('pointerdown',function(e){
      var kind=el.getAttribute('data-clip'),id=el.getAttribute('data-id');
      selClip=id;if(kind==='item')selId=id;
      document.querySelectorAll('.proClip').forEach(function(x){x.classList.remove('sel')});
      el.classList.add('sel');draw();renderPanel();
      if(kind==='bg')return;
      var obj=clipObj(kind,id);if(!obj)return;
      snapshot();
      var grip=e.target.getAttribute&&e.target.getAttribute('data-grip');
      var x0=e.clientX,st=obj.start,du=obj.dur,sc=scene(),W=laneW();
      var rtl=document.dir==='rtl'||getComputedStyle(el).direction==='rtl';
      function mv(ev){
        var dt=(ev.clientX-x0)/W*sc.dur*(rtl?-1:1);
        if(grip==='r'){obj.dur=clamp(du+dt,0.4,sc.dur-obj.start);}
        else if(grip==='l'){var ns=clamp(st+dt,0,st+du-0.4);obj.dur=du-(ns-st);obj.start=ns;}
        else{obj.start=clamp(Math.round((st+dt)*2)/2,0,sc.dur-obj.dur);} /* مغناطيس نصف ثانية */
        el.style.insetInlineStart=(obj.start/sc.dur*W)+'px';
        el.style.width=Math.max(34,obj.dur/sc.dur*W)+'px';
        playT=clamp(playT,0,sc.dur);draw();
      }
      function up(){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);save();renderTracks()}
      addEventListener('pointermove',mv);addEventListener('pointerup',up);
      e.preventDefault();
    });
  });
  document.querySelectorAll('.proLane').forEach(function(lane){
    lane.addEventListener('pointerdown',function(e){
      if(e.target!==lane)return;
      var r=lane.getBoundingClientRect(),rtl=getComputedStyle(lane).direction==='rtl';
      var p=(e.clientX-r.left)/r.width;if(rtl)p=1-p;
      playT=clamp(p*scene().dur,0,scene().dur);draw();
    });
  });
}

/* ---------- التبويبات السفلية ---------- */
var TABS=[['add','➕ إضافة'],['chars','🧍 شخصيات'],['moves','🏃 حركات'],['anim','🎛 تحريك'],['props','🧩 عناصر'],['bg','🖼 خلفية'],['fx','✨ مؤثرات'],['audio','🎵 صوت']];
function renderTabs(){
  $('proTabs').innerHTML=TABS.map(function(t){
    return '<button data-tab="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('');
  document.querySelectorAll('[data-tab]').forEach(function(b){
    b.onclick=function(){tab=b.getAttribute('data-tab');renderTabs();renderPanel()}});
}
function selItem(){return scene().items.find(function(i){return i.id===selId})}
function addItem(kind,type,name){
  snapshot();var sc=scene();
  var it=mkItem(kind,type,name,300+Math.random()*360,kind==='animal'?455:465,
    kind==='animal'?1:0.95,kind==='prop'?'idle':(type==='bird'?'fly':'walk'),0,sc.dur);
  if(type==='bird')it.y=130;
  sc.items.push(it);selId=it.id;selClip=it.id;save();renderAll();
  toast('أُضيف '+name+' — اسحبه على الشاشة');
}
/* جولة 33: بحث داخل مكتبة عناصر المحرر نفسها (شخصيات/حيوانات/عناصر/
   حركات/خلفيات/مؤثرات/صوت) بتطبيع عربي: همزات وتاء مربوطة وألف
   مقصورة وأرقام عربية وتشكيل، مع بقاء تركيز البحث وموضع المؤشر. */
var libQuery='';
try{libQuery=String(localStorage.getItem('animProLibSearch')||'').slice(0,60)}catch(e){}
function normAr(v){return String(v==null?'':v)
  .replace(/[\u064B-\u0652\u0640]/g,'')
  .replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
  .replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})
  .replace(/[^\u0621-\u064A0-9a-zA-Z ]/g,' ')
  .replace(/\s+/g,' ').trim().toLowerCase()}
function libMatch(label){var q=normAr(libQuery);if(!q)return true;
  return normAr(label).indexOf(q)>=0}
function libFilter(list){return list.filter(function(x){return libMatch(x[1])})}
function libSearchHtml(total,shown){
  return '<div class="proCtl"><input type="text" id="ppLibSearch" maxlength="60" '+
   'placeholder="🔍 ابحث في المكتبة… (بقره، طبيبه، نيل، مطر)" '+
   'aria-label="بحث في مكتبة المحرر" value="'+esc(libQuery)+'" '+
   'style="min-height:48px;font-size:16px">'+
   '<b aria-live="polite">'+shown+' من '+total+'</b></div>'+
   (shown?'':'<p style="color:#fbbf24;margin:6px 4px">لا نتيجة مطابقة — جرّب كلمة تانية أو امسح البحث.</p>')}
function renderPanel(){
  var p=$('proPanel'),sc=scene(),it=selItem(),h='';
  if(tab==='add'){
    h='<div class="proGrid">'+
    '<button class="proCard" data-act="scene">🎬 مشهد جديد</button>'+
    '<button class="proCard" data-act="dupscene">📄 تكرار المشهد</button>'+
    '<button class="proCard" data-act="delscene">🗑 حذف المشهد</button>'+
    '<button class="proCard" data-act="sceneL">⬅ تقديم المشهد</button>'+
    '<button class="proCard" data-act="sceneR">➡ تأخير المشهد</button>'+
    '<button class="proCard" data-act="caption">💬 تعديل الكابشن</button>'+
    '<button class="proCard" data-act="template">🏡 مشهد قرية جاهز</button>'+
    '<button class="proCard" data-act="clear">🧹 مسح العناصر</button></div>'+
    '<p style="margin:10px 0 6px;color:#e9d5ff;font-weight:800">📚 قوالب قصص كاملة (تستبدل المشاهد الحالية)</p><div class="proGrid">'+
    '<button class="proCard" data-act="story-village">🏡 حكاية القرية</button>'+
    '<button class="proCard" data-act="story-sea">⛵ مغامرة النيل</button>'+
    '<button class="proCard" data-act="story-night">🌙 ليلة النجوم</button></div>'+
    '<div class="proCtl"><label>مدة المشهد</label><input type="range" id="ppDur" min="3" max="15" step="0.5" value="'+sc.dur+'"><b>'+sc.dur+'ث</b></div>'+
    '<div class="proCtl"><label>اسم المشهد</label><input type="text" id="ppName" value="'+esc(sc.name||'مشهد')+'"></div>';
  }else if(tab==='chars'){
    var charsF=libFilter(HUMANS);
    h=libSearchHtml(HUMANS.length,charsF.length)+
    '<p style="margin:0 0 8px;color:#c4b5e8">اضغط شخصية لإضافتها للمشهد، ثم اسحبها وحرّكها من تبويب «حركات»:</p><div class="proGrid">'+
      charsF.map(function(x){return '<button class="proCard" data-char="'+x[0]+'" data-name="'+x[1].split(' ').slice(1).join(' ')+'">'+x[1]+'</button>'}).join('')+'</div>';
  }else if(tab==='props'){
    var animF=libFilter(ANIMALS),propF=libFilter(PROPS);
    h=libSearchHtml(ANIMALS.length+PROPS.length,animF.length+propF.length)+
    '<p style="margin:0 0 8px;color:#c4b5e8">حيوانات متحركة وعناصر مشهد:</p><div class="proGrid">'+
      animF.map(function(x){return '<button class="proCard" data-animal="'+x[0]+'" data-name="'+x[1].split(' ').slice(1).join(' ')+'">'+x[1]+'</button>'}).join('')+
      propF.map(function(x){return '<button class="proCard" data-prop="'+x[0]+'" data-name="'+x[1].split(' ').slice(1).join(' ')+'">'+x[1]+'</button>'}).join('')+'</div>';
  }else if(tab==='moves'){
    var motF=libFilter(MOTIONS);
    h=libSearchHtml(MOTIONS.length,motF.length)+
    '<p style="margin:0 0 8px;color:#c4b5e8">'+(it?('حركة «'+esc(it.name)+'» الحالية — اختر حركة:'):'اختر عنصرًا من الشاشة أو الخط الزمني أولًا، ثم طبّق الحركة:')+'</p><div class="proGrid">'+
      motF.map(function(m){return '<button class="proCard" data-motion="'+m[0]+'" '+(it&&it.motion===m[0]?'style="background:#0d9488"':'')+'>'+m[1]+'</button>'}).join('')+'</div>';
  }else if(tab==='anim'){
    if(!it)h='<p style="color:#c4b5e8;margin:4px">اختر عنصرًا من الشاشة أو الخط الزمني لتعديل حجمه وسرعته ومسافته واتجاهه.</p>';
    else h='<b>'+esc(it.name)+'</b>'+
    '<div class="proCtl"><label>الحجم</label><input type="range" id="ppScale" min="0.4" max="2" step="0.05" value="'+it.scale+'"><b>'+Math.round(it.scale*100)+'%</b></div>'+
    '<div class="proCtl"><label>السرعة</label><input type="range" id="ppSpeed" min="0.4" max="2.2" step="0.1" value="'+it.speed+'"><b>'+it.speed.toFixed(1)+'×</b></div>'+
    '<div class="proCtl"><label>مسافة الحركة</label><input type="range" id="ppDist" min="0" max="520" step="10" value="'+it.dist+'"><b>'+it.dist+'</b></div>'+
    '<div class="proCtl"><b>◆ مفاتيح الموضع: '+((it.keys||[]).length)+'</b>'+
    ((it.keys||[]).map(function(k,i){return '<button class="proBtn" data-delkey="'+i+'" title="حذف المفتاح">'+k.t.toFixed(1)+'ث ✕</button>'}).join(''))+
    '<button class="proBtn" data-act="clearkeys">مسح المفاتيح</button></div>'+
    '<div class="proCtl"><button class="proBtn" data-act="flip">↔ قلب الاتجاه</button>'+
    '<button class="proBtn" data-act="dupitem">📄 تكرار العنصر</button>'+
    '<button class="proBtn" data-act="delitem">🗑 حذف العنصر</button></div>';
  }else if(tab==='bg'){
    var bgF=libFilter(BGS),artF=libFilter(ART_BGS);
    h=libSearchHtml(BGS.length+ART_BGS.length,bgF.length+artF.length)+
    '<div class="proGrid">'+bgF.map(function(b){
      return '<button class="proCard" data-bg="'+b[0]+'" '+(sc.bg===b[0]?'style="background:#0d9488"':'')+'>'+b[1]+'</button>'}).join('')+
      artF.map(function(b){
      return '<button class="proCard" data-bg="'+b[0]+'" '+(sc.bg===b[0]?'style="background:#0d9488"':'')+'>🖼 '+b[1]+'</button>'}).join('')+'</div>'+
    '<div class="proCtl"><label>تكبير الخلفية</label><input type="range" id="ppBgZoom" min="1" max="2.2" step="0.05" value="'+(sc.bgZoom||1)+'"><b>'+Math.round((sc.bgZoom||1)*100)+'%</b></div>'+
    '<p style="color:#c4b5e8;margin:4px">اسحب أي مكان فارغ على الشاشة لتحريك الخلفية، أو كبّرها من هنا.</p>';
  }else if(tab==='fx'){
    var fxF=libFilter(FX),liF=libFilter(LIGHTS),trF=libFilter(TRANS),camF=libFilter(CAMS);
    h=libSearchHtml(FX.length+LIGHTS.length+TRANS.length+CAMS.length,
      fxF.length+liF.length+trF.length+camF.length)+
    '<p style="margin:0 0 6px;color:#e9d5ff;font-weight:800">✨ مؤثرات المشهد</p><div class="proGrid">'+
      fxF.map(function(x){return '<button class="proCard" data-fx="'+x[0]+'" '+(sc.fx===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+
    '<p style="margin:10px 0 6px;color:#e9d5ff;font-weight:800">💡 إضاءة</p><div class="proGrid">'+
      liF.map(function(x){return '<button class="proCard" data-light="'+x[0]+'" '+(sc.light===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+
    '<p style="margin:10px 0 6px;color:#e9d5ff;font-weight:800">🎞 انتقال من المشهد السابق</p><div class="proGrid">'+
      trF.map(function(x){return '<button class="proCard" data-trans="'+x[0]+'" '+(sc.trans===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+
    '<p style="margin:10px 0 6px;color:#e9d5ff;font-weight:800">🎥 حركة كاميرا</p><div class="proGrid">'+
      camF.map(function(x){return '<button class="proCard" data-cam="'+x[0]+'" '+(sc.cam===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+'</div>';
  }else if(tab==='audio'){
    var musF=libFilter(MUSIC),sfxF=libFilter(SFX);
    h=libSearchHtml(MUSIC.length+SFX.length,musF.length+sfxF.length)+
    '<div class="proGrid">'+musF.map(function(m){
      return '<button class="proCard" data-music="'+m[0]+'" '+(sc.music.style===m[0]?'style="background:#0d9488"':'')+'>'+m[1]+'</button>'}).join('')+'</div>'+
    '<div class="proCtl"><label>مستوى الموسيقى</label><input type="range" id="ppVol" min="0" max="1" step="0.05" value="'+sc.music.vol+'"><b>'+Math.round(sc.music.vol*100)+'%</b></div>'+
    '<div class="proCtl"><label>نص الكابشن</label><input type="text" id="ppCap" maxlength="140" value="'+esc(sc.caption.text)+'"></div>'+
    '<p style="margin:8px 0 4px;color:#e9d5ff;font-weight:800">💬 مخرج كابشن هذا المشهد</p><div class="proGrid">'+
      CAP_STYLES.map(function(x){return '<button class="proCard" data-capstyle="'+x[0]+'" '+(capOf(sc).style===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+
    '<div class="proGrid" style="margin-top:6px">'+
      CAP_SIZES.map(function(x){return '<button class="proCard" data-capsize="'+x[0]+'" '+(capOf(sc).size===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+
      CAP_POS.map(function(x){return '<button class="proCard" data-cappos="'+x[0]+'" '+(capOf(sc).pos===x[0]?'style="background:#0d9488"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'+
    '<div class="proCtl"><button class="proBtn" id="ppKaraoke" aria-pressed="'+capOf(sc).karaoke+'">'+(capOf(sc).karaoke?'🎤 تتبع الكلمة: يعمل':'🎤 تتبع الكلمة: مقفل')+'</button>'+
    '<button class="proBtn" id="ppCapAll">📋 طبّق الكابشن على كل المشاهد</button></div>'+
    '<p style="margin:10px 0 6px;color:#e9d5ff;font-weight:800">🔊 مؤثر صوتي عند رأس التشغيل ('+playT.toFixed(1)+'ث)</p><div class="proGrid">'+
      sfxF.map(function(x){return '<button class="proCard" data-sfx="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'+
    '<div class="proCtl"><button class="proBtn" id="ppSpeak">🗣 اسمع الكابشن</button>'+
    '<button class="proBtn" id="ppSfxClear">🧹 مسح مؤثرات المشهد ('+(sc.sfx?sc.sfx.length:0)+')</button></div>'+
    '<p style="color:#c4b5e8;margin:4px">الموسيقى والمؤثرات مولّدة داخل التطبيق وتُدمج في الفيديو المصدَّر في توقيتها.</p>';
  }
  p.innerHTML=h;
  var libIn=$('ppLibSearch');
  if(libIn)libIn.addEventListener('input',function(){
    libQuery=libIn.value.slice(0,60);
    try{localStorage.setItem('animProLibSearch',libQuery)}catch(e){}
    var pos=libIn.selectionStart;renderPanel();
    var again=$('ppLibSearch');
    if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(e){}}});
  p.querySelectorAll('[data-char]').forEach(function(b){b.onclick=function(){addItem('char',b.getAttribute('data-char'),b.getAttribute('data-name'))}});
  p.querySelectorAll('[data-animal]').forEach(function(b){b.onclick=function(){addItem('animal',b.getAttribute('data-animal'),b.getAttribute('data-name'))}});
  p.querySelectorAll('[data-prop]').forEach(function(b){b.onclick=function(){addItem('prop',b.getAttribute('data-prop'),b.getAttribute('data-name'))}});
  p.querySelectorAll('[data-motion]').forEach(function(b){b.onclick=function(){
    var i2=selItem();if(!i2){toast('اختر عنصرًا أولًا');return}
    snapshot();i2.motion=b.getAttribute('data-motion');save();renderAll();play();}});
  p.querySelectorAll('[data-bg]').forEach(function(b){b.onclick=function(){
    snapshot();scene().bg=b.getAttribute('data-bg');save();renderAll()}});
  p.querySelectorAll('[data-music]').forEach(function(b){b.onclick=function(){
    snapshot();scene().music.style=b.getAttribute('data-music');save();renderAll();previewMusic()}});
  p.querySelectorAll('[data-fx]').forEach(function(b){b.onclick=function(){snapshot();scene().fx=b.getAttribute('data-fx');save();renderAll();play()}});
  p.querySelectorAll('[data-light]').forEach(function(b){b.onclick=function(){snapshot();scene().light=b.getAttribute('data-light');save();renderAll()}});
  p.querySelectorAll('[data-trans]').forEach(function(b){b.onclick=function(){snapshot();scene().trans=b.getAttribute('data-trans');save();renderAll();play()}});
  p.querySelectorAll('[data-cam]').forEach(function(b){b.onclick=function(){snapshot();scene().cam=b.getAttribute('data-cam');save();renderAll();play()}});
  p.querySelectorAll('[data-capstyle]').forEach(function(b){b.onclick=function(){setCap({style:b.getAttribute('data-capstyle')})}});
  p.querySelectorAll('[data-capsize]').forEach(function(b){b.onclick=function(){setCap({size:b.getAttribute('data-capsize')})}});
  p.querySelectorAll('[data-cappos]').forEach(function(b){b.onclick=function(){setCap({pos:b.getAttribute('data-cappos')})}});
  p.querySelectorAll('[data-sfx]').forEach(function(b){b.onclick=function(){
    snapshot();if(!scene().sfx)scene().sfx=[];
    scene().sfx.push({type:b.getAttribute('data-sfx'),t:Math.round(playT*10)/10});
    save();playSfx(b.getAttribute('data-sfx'));renderPanel();
    toast('🔊 مؤثر عند '+playT.toFixed(1)+'ث');}});
  var spb=$('ppSpeak');if(spb)spb.onclick=function(){
    try{var u=new SpeechSynthesisUtterance(scene().caption.text||'');u.lang='ar-EG';u.rate=0.95;
      speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){toast('النطق غير مدعوم هنا')}};
  var scb=$('ppSfxClear');if(scb)scb.onclick=function(){snapshot();scene().sfx=[];save();renderPanel()};
  var kb=$('ppKaraoke');if(kb)kb.onclick=function(){setCap({karaoke:!capOf(scene()).karaoke})};
  var ab=$('ppCapAll');if(ab)ab.onclick=function(){var c0=capOf(scene());setCap(c0,true);toast('طُبّق نمط الكابشن على كل المشاهد')};
  p.querySelectorAll('[data-delkey]').forEach(function(b){b.onclick=function(){
    var i2=selItem();if(!i2||!i2.keys)return;snapshot();
    i2.keys.splice(+b.getAttribute('data-delkey'),1);save();renderAll();}});
  p.querySelectorAll('[data-act]').forEach(function(b){b.onclick=function(){panelAct(b.getAttribute('data-act'))}});
  var bind=function(id,fn){var e=$(id);if(e)e.addEventListener('input',function(){fn(e)})};
  bind('ppDur',function(e){sc.dur=+e.value;sc.items.forEach(function(i){i.dur=Math.min(i.dur,sc.dur-i.start)});playT=Math.min(playT,sc.dur);save();draw();renderTracks();e.nextElementSibling.textContent=sc.dur+'ث'});
  bind('ppName',function(e){sc.name=e.value;save();renderTracks()});
  bind('ppScale',function(e){if(it){it.scale=+e.value;save();draw();e.nextElementSibling.textContent=Math.round(it.scale*100)+'%'}});
  bind('ppSpeed',function(e){if(it){it.speed=+e.value;save();e.nextElementSibling.textContent=it.speed.toFixed(1)+'×'}});
  bind('ppDist',function(e){if(it){it.dist=+e.value;save();draw();e.nextElementSibling.textContent=it.dist}});
  bind('ppBgZoom',function(e){sc.bgZoom=+e.value;save();draw();e.nextElementSibling.textContent=Math.round(sc.bgZoom*100)+'%'});
  bind('ppVol',function(e){sc.music.vol=+e.value;save();e.nextElementSibling.textContent=Math.round(sc.music.vol*100)+'%'});
  bind('ppCap',function(e){sc.caption.text=e.value;save();draw();renderTracks()});
}
function storyTemplate(kind){
  function mk(name,dur,bg,cap,music,items,extra){
    var sc={id:uid(),name:name,dur:dur,bg:bg,bgX:0,bgY:0,bgZoom:1,
      caption:{text:cap,start:0.3,dur:dur-0.6,style:'classic',size:'m',pos:'bottom',karaoke:true},
      music:{style:music,start:0,dur:dur,vol:0.7},fx:'none',light:'day',trans:'fade',cam:'static',sfx:[],items:items};
    Object.assign(sc,extra||{});return sc;}
  if(kind==='story-sea')return [
    mk('على ضفة النيل',6,'nile','في صباحٍ جميلٍ، خرج الطفل إلى النيل!','calm',[
      mkItem('char','kid','الطفل',240,460,1,'run',0,6),
      mkItem('animal','duck','بطة',620,470,0.9,'walk',0,6),
      mkItem('animal','bird','طائر',350,120,0.7,'fly',0,6)],{cam:'panr',fx:'sparkle'}),
    mk('تحت الماء',6,'underwater','وتحت الماء… عالمٌ مليءٌ بالألوان!','lullaby',[
      mkItem('animal','turtle','سلحفاة',480,400,1.1,'sway',0,6),
      mkItem('prop','heart','قلب',720,240,0.8,'bounce',1,5)],{trans:'zoom',fx:'sparkle',light:'night'}),
    mk('الغروب',6,'sunset','وعاد الطفل إلى بيته مع الغروب.','folk',[
      mkItem('char','kid','الطفل',480,460,1,'wave',0,6),
      mkItem('animal','dog','كلب',700,475,0.85,'dance',0.5,5.5)],{trans:'fade',light:'sunset',fx:'hearts'})];
  if(kind==='story-night')return [
    mk('ليلة القرية',6,'night','في ليلةٍ هادئةٍ، لمعت النجوم فوق القرية.','lullaby',[
      mkItem('animal','owl','بومة',300,180,0.9,'fly',0,6),
      mkItem('prop','lamp','فانوس',640,470,1,'idle',0,6)],{light:'night',fx:'sparkle',cam:'zoomin'}),
    mk('الثلج',6,'snow','وفي الصباح… غطّى الثلجُ كلَّ شيء!','kids',[
      mkItem('animal','penguin','بطريق',380,470,1,'walk',0,6),
      mkItem('animal','rabbit','أرنب',650,480,0.9,'jump',0.5,5.5)],{trans:'wipe',fx:'snow'}),
    mk('الاحتفال',6,'village','واحتفل الجميع ببداية يومٍ جديد!','march',[
      mkItem('char','girl','بنت',300,460,1,'dance',0,6),
      mkItem('animal','monkey','قرد',560,465,0.95,'clap',0,6),
      mkItem('animal','fox','ثعلب',780,470,0.9,'run',0.4,5.6)],{trans:'slide',fx:'confetti',light:'golden'})];
  return [
    mk('مشهد القرية',6,'village','في قريةٍ صغيرةٍ… بدأت الحكاية!','folk',[
      mkItem('char','kid','الطفل',180,430,1,'run',0,6),
      mkItem('animal','cow','بقرة',560,445,1.15,'walk',0,5.4),
      mkItem('animal','dog','كلب',820,470,0.8,'walk',0.6,5.4),
      mkItem('animal','bird','طائر',300,120,0.7,'fly',0,6)],{cam:'panr'}),
    mk('في المزرعة',6,'farm','وفي المزرعة، قابل الطفلُ أصدقاءَ جددًا!','kids',[
      mkItem('char','farmer','فلاح',260,455,1,'wave',0,6),
      mkItem('animal','horse','حصان',560,450,1.05,'run',0,6),
      mkItem('animal','sheep','خروف',800,475,0.9,'graze',0.4,5.6),
      mkItem('animal','cat','قطة',420,490,0.75,'bounce',1,5)],{trans:'slide',fx:'leaves',light:'golden'}),
    mk('العودة',6,'village','وعاد الجميع إلى القرية قبل الغروب.','folk',[
      mkItem('char','kid','الطفل',380,460,1,'dance',0,6),
      mkItem('animal','elephant','فيل',680,445,0.9,'walk',0,6),
      mkItem('prop','rainbow','قوس قزح',480,470,1,'idle',0.5,5.5)],{trans:'fade',fx:'hearts',light:'sunset'})];
}
function panelAct(act){
  var sc=scene(),it=selItem();snapshot();
  if(act==='scene'){var ns=defaultState().scenes[0];ns.name='مشهد '+(S.scenes.length+1);ns.items=[];
    ns.caption.text='اكتب الكابشن هنا…';S.scenes.splice(S.cur+1,0,ns);S.cur++;playT=0;}
  else if(act==='dupscene'){var cp=JSON.parse(JSON.stringify(sc));cp.id=uid();cp.name+=' (نسخة)';
    cp.items.forEach(function(i){i.id=uid()});S.scenes.splice(S.cur+1,0,cp);S.cur++;}
  else if(act==='delscene'){if(S.scenes.length<2){toast('لا يمكن حذف المشهد الوحيد');undoStack.pop();return}
    S.scenes.splice(S.cur,1);S.cur=clamp(S.cur,0,S.scenes.length-1);playT=0;}
  else if(act==='sceneL'||act==='sceneR'){var d=act==='sceneL'?-1:1,j=S.cur+d;
    if(j<0||j>=S.scenes.length){undoStack.pop();return}
    var tmp=S.scenes[S.cur];S.scenes[S.cur]=S.scenes[j];S.scenes[j]=tmp;S.cur=j;}
  else if(act==='caption'){tab='audio';}
  else if(act==='template'){var t=defaultState().scenes[0];S.scenes[S.cur]=t;playT=0;selId=null;}
  else if(act==='clear'){sc.items=[];selId=null;}
  else if(act.indexOf('story-')===0){S.scenes=storyTemplate(act);S.cur=0;playT=0;selId=null;selClip=null;
    toast('📚 طُبّق قالب القصة — عدّله كما تشاء');}
  else if(act==='flip'&&it){it.flip=!it.flip;}
  else if(act==='clearkeys'&&it){it.keys=[];}
  else if(act==='dupitem'&&it){var c2=JSON.parse(JSON.stringify(it));c2.id=uid();c2.x+=50;c2.name+=' ٢';
    sc.items.push(c2);selId=c2.id;selClip=c2.id;}
  else if(act==='delitem'&&it){sc.items=sc.items.filter(function(i){return i.id!==it.id});selId=null;selClip=null;}
  save();renderTabs();renderAll();
}
function renderAll(){draw();renderTracks();renderPanel();syncUndo()}
/* ---------- تشغيل وموسيقى ---------- */
function ensureAudio(){if(!audioCtx){try{audioCtx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}
  if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume();return audioCtx}
var NOTES={folk:[262,294,330,392,440,392,330,294],calm:[262,330,392,523,392,330],
  kids:[392,440,523,440,392,330,294,330],epic:[196,262,330,392,330,262,294,196],
  march:[262,262,392,392,440,392,330,294],lullaby:[330,392,440,392,330,294,262,294]};
/* تقدم وتري لكل أسلوب: [نصف-درجات من الجذر, صغير؟] — الوتر يتغير كل نغمتين
   والوسادة والباس يتبعانه، فلا هارموني ثابتة الجذر طوال الجملة. */
var CHORDS={folk:[[0,0],[7,0],[9,1],[5,0]],calm:[[0,0],[9,1],[5,0],[7,0]],
  lullaby:[[0,0],[9,1],[5,0],[7,0]],kids:[[0,0],[5,0],[7,0],[0,0]],
  epic:[[0,1],[8,0],[3,0],[10,0]],march:[[0,0],[7,0],[0,0],[7,0]]};
function chordProg(style){return (CHORDS[style]||CHORDS.folk).map(function(c){return c.slice()})}
/* لحن مولّد فوق التقدم الوتري: الجملة الأولى هي الموتيف الأصلي كما هو، وكل جملة
   بعدها تنويع حتمي البذرة (نفس الأسلوب والجملة = نفس النغمات في التشغيل والتصدير):
   التقاط نغمات الوتر الحالي، خطوات عابرة، سكتات، وزخارف قصيرة، وخاتمة تعود لبيت
   الموتيف. لا عشوائية حرة فلا نشاز ولا اختلاف بين المعاينة والتصدير. */
var MAJOR=[0,2,4,5,7,9,11],MINOR=[0,2,3,5,7,8,10];
var MOTIFS={folk:[0,1,2,4,5,4,2,1],calm:[0,2,4,7,4,2],kids:[0,1,3,1,0,-2,-3,-2],
  epic:[0,3,5,7,5,3,4,0],march:[0,0,4,4,5,4,2,1],lullaby:[2,4,5,4,2,1,0,1]};
var MBASE={folk:262,calm:262,kids:392,epic:196,march:262,lullaby:262};
function degSemi(scale,deg){var oct=Math.floor(deg/7);return scale[deg-oct*7]+12*oct}
function melodyPhrase(style,phrase){
  var motif=MOTIFS[style]||MOTIFS.folk,scale=style==='epic'?MINOR:MAJOR;
  var prog=CHORDS[style]||CHORDS.folk;
  if(!phrase)return motif.map(function(d){return{deg:d,semi:degSemi(scale,d),rest:false,orn:false}});
  var seed=2166136261;for(var s=0;s<style.length;s++)seed=(seed^style.charCodeAt(s))*16777619;
  seed=(seed^(phrase*2654435761))>>>0;
  function rng(){seed=(seed+0x6D2B79F5)>>>0;var t=seed;t=Math.imul(t^(t>>>15),t|1);
    t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
  var out=motif.map(function(d,pos){
    if(pos===motif.length-1)return{deg:motif[0],semi:degSemi(scale,motif[0]),rest:false,orn:false};
    var r=rng(),deg=d,rest=false;
    if(pos>0&&r<0.16)rest=true;
    else if(r<0.50){ /* التقاط أقرب نغمة من وتر هذا الموضع */
      var chord=prog[Math.floor(pos/2)%prog.length];
      var cs=[chord[0],chord[0]+(chord[1]?3:4),chord[0]+7],best=d,bestScore=1e9;
      for(var cand=d-4;cand<=d+4;cand++){var semi=((degSemi(scale,cand)%12)+12)%12;
        for(var k=0;k<3;k++){var dist=Math.abs(semi-((cs[k]%12)+12)%12);dist=Math.min(dist,12-dist);
          var score=dist+Math.abs(cand-d)*0.6;
          if(score<bestScore){bestScore=score;best=cand}}}
      deg=best;}
    else if(r<0.66)deg=Math.max(-3,Math.min(9,d+(rng()<0.5?-1:1)));
    return{deg:deg,semi:degSemi(scale,deg),rest:rest,orn:!rest&&pos>0&&rng()<0.16};
  });
  var same=out.every(function(n,pos){return !n.rest&&n.deg===motif[pos]});
  if(same){var d2=motif[2]>6?motif[2]-1:motif[2]+1;
    out[2]={deg:d2,semi:degSemi(scale,d2),rest:false,orn:false};}
  return out;
}
var musicStats={melody:0,bass:0,pad:0,perc:0,rest:0,orn:0,chordSeq:[],melodySeq:[]};
function startMusic(style,vol,dest){
  stopMusic();if(style==='none')return null;
  var ac=ensureAudio();if(!ac)return null;
  var gain=ac.createGain();gain.gain.value=(vol==null?0.7:vol)*0.16;
  gain.connect(dest||ac.destination);
  var notes=NOTES[style]||NOTES.folk,i=0,alive=true;
  var tempo=style==='calm'||style==='lullaby'?540:style==='kids'?300:style==='march'?300:style==='epic'?460:380;
  var root=notes[0]/2;
  function tone(freq,type,peak,dur,when){var o=ac.createOscillator(),g=ac.createGain(),t0=ac.currentTime+(when||0);
    o.type=type;o.frequency.value=freq;
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+0.03);
    g.gain.exponentialRampToValueAtTime(0.01,t0+dur);
    o.connect(g);g.connect(gain);o.start(t0);o.stop(t0+dur+0.05);}
  function perc(accent){ /* نقرة إيقاعية مولّدة (ضوضاء مصفّاة) بلا ملفات */
    try{var len=Math.floor(ac.sampleRate*0.07),buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
    for(var k=0;k<len;k++)d[k]=(Math.random()*2-1)*(1-k/len);
    var src=ac.createBufferSource();src.buffer=buf;
    var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=accent?1800:3200;f.Q.value=1.1;
    var g=ac.createGain();g.gain.value=accent?0.5:0.22;
    src.connect(f);f.connect(g);g.connect(gain);src.start();musicStats.perc++;}catch(e){}}
  var prog=CHORDS[style]||CHORDS.folk;
  var mBase=MBASE[style]||262,mScale=style==='epic'?MINOR:MAJOR;
  var curPhrase=-1,phraseNotes=null;
  function tick(){if(!alive)return;
    var idx=i%notes.length;
    var chord=prog[Math.floor(i/2)%prog.length];
    var cRoot=root*Math.pow(2,chord[0]/12);
    var phrase=Math.floor(i/notes.length);
    if(phrase!==curPhrase){curPhrase=phrase;phraseNotes=melodyPhrase(style,phrase);}
    var mn=phraseNotes[idx];
    if(mn.rest)musicStats.rest++;
    else{var mType=style==='epic'?'sawtooth':style==='kids'?'square':'triangle';
      var mPeak=style==='kids'?0.4:0.9,mDur=Math.min(0.6,tempo/1000*1.05);
      if(mn.orn){tone(mBase*Math.pow(2,degSemi(mScale,mn.deg-1)/12),mType,mPeak*0.55,0.09);
        musicStats.orn++;}
      tone(mBase*Math.pow(2,mn.semi/12),mType,mPeak,mDur,mn.orn?0.08:0);
      musicStats.melodySeq.push(mn.semi);
      if(musicStats.melodySeq.length>128)musicStats.melodySeq.shift();
      musicStats.melody++;}
    i++;
    if(i%2===0){ /* الباس على جذر الوتر الحالي، ويتناوب مع خامسته */
      tone((i/2)%2===1?cRoot:cRoot*1.5,'sine',0.7,0.6);musicStats.bass++;}
    if(idx%2===0){ /* وسادة الوتر الحالي: جذر + ثالثة (صغيرة/كبيرة) + خامسة لمدة وترين */
      var third=chord[1]?1.189:1.26;
      [cRoot,cRoot*third,cRoot*1.5].forEach(function(fr,j){
        tone(fr,'sine',0.16-j*0.03,tempo/1000*2*0.98);musicStats.pad++;});
      musicStats.chordSeq.push(chord[0]);if(musicStats.chordSeq.length>64)musicStats.chordSeq.shift();}
    if(style==='folk'||style==='kids'||style==='march')perc(idx%4===0);
    else if(style==='epic'&&idx%2===0)perc(true);
    musicNodes._t=setTimeout(tick,tempo);}
  musicNodes={stop:function(){alive=false;clearTimeout(musicNodes._t);try{gain.disconnect()}catch(e){}}};
  tick();return musicNodes;
}
var sfxStats={};
function playSfx(type,dest){
  var ac=ensureAudio();if(!ac)return;
  sfxStats[type]=(sfxStats[type]||0)+1;
  var out=ac.createGain();out.gain.value=0.5;out.connect(dest||ac.destination);
  function tone(f0,f1,type2,peak,dur,delay){var o=ac.createOscillator(),g=ac.createGain(),
      t0=ac.currentTime+(delay||0);o.type=type2;
    o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t0+dur);
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+0.02);
    g.gain.exponentialRampToValueAtTime(0.01,t0+dur);
    o.connect(g);g.connect(out);o.start(t0);o.stop(t0+dur+0.05);}
  function noise(dur,freq,peak){try{var len=Math.floor(ac.sampleRate*dur),
      buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
    for(var k=0;k<len;k++)d[k]=(Math.random()*2-1)*(1-k/len);
    var src=ac.createBufferSource();src.buffer=buf;
    var f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=0.9;
    f.frequency.setValueAtTime(freq,ac.currentTime);
    f.frequency.exponentialRampToValueAtTime(freq*2.4,ac.currentTime+dur);
    var g=ac.createGain();g.gain.value=peak;
    src.connect(f);f.connect(g);g.connect(out);src.start();}catch(e){}}
  if(type==='pop')tone(520,140,'sine',0.8,0.16);
  else if(type==='ding'){tone(1568,1568,'sine',0.5,0.7);tone(2093,2093,'sine',0.25,0.5,0.02);}
  else if(type==='bell'){tone(1046,1046,'triangle',0.6,0.9);tone(1568,1568,'sine',0.3,0.7,0.03);}
  else if(type==='whoosh')noise(0.5,500,0.55);
  else if(type==='drum'){tone(150,55,'sine',1,0.32);noise(0.12,900,0.3);}
  else if(type==='chirp'){tone(2400,3200,'sine',0.32,0.12);tone(2800,3600,'sine',0.3,0.12,0.16);
    tone(2400,3300,'sine',0.3,0.14,0.32);}
}
function musicInWindow(sc,t){return sc.music&&sc.music.style!=='none'&&t>=sc.music.start&&t<=sc.music.start+sc.music.dur}
function stopMusic(){if(musicNodes){musicNodes.stop();musicNodes=null}}
function previewMusic(){var sc=scene();startMusic(sc.music.style,sc.music.vol);
  setTimeout(function(){if(!playing)stopMusic()},2600)}
function play(){
  if(playing){pause();return}
  playing=true;$('proPlay').textContent='⏸ إيقاف';lastTs=performance.now();
  var sc=scene(),musOn=false,sfxDone={};
  if(musicInWindow(sc,playT)){startMusic(sc.music.style,sc.music.vol);musOn=true;}
  cancelAnimationFrame(raf);
  var step=function(ts){if(!playing)return;
    playT+=(ts-lastTs)/1000;lastTs=ts;
    if(playT>=scene().dur){
      if(S.cur<S.scenes.length-1){S.cur++;playT=0;musOn=false;stopMusic();renderAll();}
      else{playT=scene().dur;pause();draw();return;}
    }
    var csc=scene(),want=musicInWindow(csc,playT);
    (csc.sfx||[]).forEach(function(sf,si){var key=S.cur+':'+si;
      if(playT>=sf.t&&!sfxDone[key]){sfxDone[key]=1;playSfx(sf.type);}});
    if(want&&!musOn){startMusic(csc.music.style,csc.music.vol);musOn=true;}
    else if(!want&&musOn){stopMusic();musOn=false;}
    draw();raf=requestAnimationFrame(step);};
  raf=requestAnimationFrame(step);
}
function pause(){playing=false;$('proPlay').textContent='▶ تشغيل';cancelAnimationFrame(raf);stopMusic()}
/* ---------- تصدير ---------- */
function exportVideo(){
  if(exporting)return;exporting=true;pause();
  var btn=$('proExport');btn.textContent='⏳ جارٍ التصدير…';btn.disabled=true;
  var W=1280,H=720,oc=document.createElement('canvas');oc.width=W;oc.height=H;
  var octx=oc.getContext('2d');oc.style.cssText='position:fixed;left:-9999px;top:0;width:320px;height:180px';document.body.appendChild(oc);
  var stream=oc.captureStream(30),ac=ensureAudio(),dest=null;
  if(ac&&ac.createMediaStreamDestination){dest=ac.createMediaStreamDestination();
    dest.stream.getAudioTracks().forEach(function(tr){stream.addTrack(tr)});}
  var mime=['video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm']
    .find(function(m){try{return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)}catch(e){return false}});
  if(!mime){toast('التصدير غير مدعوم في هذا المتصفح');btn.textContent='⬇ تصدير';btn.disabled=false;exporting=false;return;}
  var rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000}),chunks=[];
  rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
  var total=S.scenes.reduce(function(a,x){return a+x.dur},0),t0=performance.now(),curMusic=-1,expSfx={},cancelled=false;
  btn.disabled=false;btn.onclick=function(){cancelled=true;try{rec.stop()}catch(e){}};
  rec.onstop=function(){
    stopMusic();oc.remove();exporting=false;btn.textContent='⬇ تصدير';btn.disabled=false;
    var type=mime.split(';')[0],blob=new Blob(chunks,{type:type});
    var url=URL.createObjectURL(blob);
    window.__proExport={size:blob.size,type:type,url:url,dur:total,cancelled:cancelled};btn.onclick=exportVideo;
    var a=document.createElement('a');a.href=url;
    a.download='anim-pro.'+(type.indexOf('mp4')>=0?'mp4':'webm');a.click();
    toast('تم التصدير '+(blob.size/1024).toFixed(0)+'KB');
  };
  rec.start(200);
  (function frame(){
    var el=(performance.now()-t0)/1000;
    if(cancelled||el>=total){if(rec.state!=='inactive')rec.stop();return;}
    var acc=0,idx=0;
    while(idx<S.scenes.length-1&&el>acc+S.scenes[idx].dur){acc+=S.scenes[idx].dur;idx++}
    var sc=S.scenes[idx],lt=el-acc;
    var wantMus=dest&&musicInWindow(sc,lt);
    if(wantMus&&curMusic!==idx){curMusic=idx;startMusic(sc.music.style,sc.music.vol,dest);}
    else if(!wantMus&&curMusic===idx){curMusic=-1;stopMusic();}
    drawStoryFrame(octx,idx,lt,W,H);
    if(dest)(sc.sfx||[]).forEach(function(sf,si){var key=idx+':'+si;
      if(lt>=sf.t&&!expSfx[key]){expSfx[key]=1;playSfx(sf.type,dest);}});
    btn.textContent='⏳ '+Math.round(el/total*100)+'% — اضغط للإلغاء';
    if(stream.getVideoTracks()[0]&&stream.getVideoTracks()[0].requestFrame)
      try{stream.getVideoTracks()[0].requestFrame()}catch(e){}
    requestAnimationFrame(frame);
  })();
}

/* ---------- أحداث ---------- */
$('proPlay').onclick=play;
$('proRestart').onclick=function(){pause();S.cur=0;playT=0;renderAll()};
$('proScrub').addEventListener('input',function(e){playT=+e.target.value;draw()});
$('proExport').onclick=exportVideo;
$('proClose').onclick=function(){pause();root.classList.remove('open')};
$('proFs').onclick=function(){if(root.requestFullscreen)root.requestFullscreen().catch(function(){})};
$('proUndo').onclick=function(){if(!undoStack.length)return;redoStack.push(JSON.stringify(S));restore(undoStack.pop());syncUndo()};
$('proRedo').onclick=function(){if(!redoStack.length)return;undoStack.push(JSON.stringify(S));restore(redoStack.pop());syncUndo()};
$('proZoomIn').onclick=function(){tlZoom=clamp(tlZoom*1.3,0.6,3);renderTracks()};
$('proZoomOut').onclick=function(){tlZoom=clamp(tlZoom/1.3,0.6,3);renderTracks()};
$('proKey').onclick=function(){
  var it=selItem();if(!it){toast('اختر عنصرًا لوضع كي-فريم موضع');return}
  snapshot();if(!it.keys)it.keys=[];
  var pos=itemPos(it,playT),tt=Math.round(playT*10)/10;
  it.keys=it.keys.filter(function(k){return Math.abs(k.t-tt)>0.05});
  it.keys.push({t:tt,x:Math.round(pos.x),y:Math.round(pos.y),scale:pos.scale||it.scale});
  it.keys.sort(function(a,b){return a.t-b.t});
  if(it.start>tt)it.start=tt;
  if(it.start+it.dur<tt)it.dur=clamp(tt-it.start,0.5,scene().dur-it.start);
  save();renderAll();
  toast('◆ كي-فريم موضع عند '+tt.toFixed(1)+'ث ('+it.keys.length+') — حرّك العنصر وضع مفتاحًا آخر');
};
$('proSplit').onclick=function(){
  var sc=scene();
  if(selClip==='caption'||selClip==='music'){
    var o=clipObj(selClip,selClip);
    if(playT>o.start+0.2&&playT<o.start+o.dur-0.2){snapshot();
      o.dur=playT-o.start;save();renderAll();toast('✂ قُصّ المقطع عند رأس التشغيل');return;}
  }
  var it=selItem();
  if(it&&playT>it.start+0.2&&playT<it.start+it.dur-0.2){
    snapshot();var cp=JSON.parse(JSON.stringify(it));cp.id=uid();
    cp.start=playT;cp.dur=it.start+it.dur-playT;cp.name+=' ٢';
    it.dur=playT-it.start;sc.items.push(cp);selId=cp.id;selClip=cp.id;
    save();renderAll();toast('✂ قُسّم العنصر لمقطعين');return;
  }
  toast('حرّك رأس التشغيل داخل مقطع مختار ثم قسّم');
};
$('proDelClip').onclick=function(){
  var sc=scene();
  if(selClip==='caption'){snapshot();sc.caption.text='';save();renderAll();return;}
  if(selClip==='music'){snapshot();sc.music.style='none';save();renderAll();return;}
  var it=selItem();
  if(it){snapshot();sc.items=sc.items.filter(function(i){return i.id!==it.id});
    selId=null;selClip=null;save();renderAll();toast('حُذف العنصر');return;}
  toast('اختر مقطعًا لحذفه');
};
/* سحب العناصر والخلفية على الشاشة + قرص للتكبير */
var drag=null,pinchD=0;
function canvasPos(e){var r=cv.getBoundingClientRect();
  return {x:(e.clientX-r.left)/r.width*960,y:(e.clientY-r.top)/r.height*540}}
cv.addEventListener('pointerdown',function(e){
  var p=canvasPos(e),sc=scene(),hit=null;
  for(var i=sc.items.length-1;i>=0;i--){var it=sc.items[i],pos=itemPos(it,playT);
    if(Math.abs(p.x-pos.x)<75*it.scale&&p.y<pos.y+15&&p.y>pos.y-195*it.scale){hit=it;break;}}
  snapshot();
  if(hit){selId=hit.id;selClip=hit.id;drag={it:hit,dx:p.x-hit.x,dy:p.y-hit.y};}
  else{drag={bg:true,x0:e.clientX,y0:e.clientY,bx:sc.bgX||0,by:sc.bgY||0};}
  try{cv.setPointerCapture(e.pointerId)}catch(err){}draw();renderTracks();renderPanel();
});
cv.addEventListener('pointermove',function(e){
  if(!drag)return;var p=canvasPos(e),sc=scene();
  if(drag.it){drag.it.x=clamp(p.x-drag.dx,40,920);drag.it.y=clamp(p.y-drag.dy,90,525);}
  else{sc.bgX=clamp(drag.bx+(e.clientX-drag.x0),-320,320);
       sc.bgY=clamp(drag.by+(e.clientY-drag.y0),-180,180);}
  draw();
});
cv.addEventListener('pointerup',function(){if(drag){drag=null;save();renderTracks()}});
cv.addEventListener('touchmove',function(e){
  if(e.touches.length===2){e.preventDefault();
    var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,
                     e.touches[0].clientY-e.touches[1].clientY);
    if(pinchD){scene().bgZoom=clamp((scene().bgZoom||1)*d/pinchD,1,2.2);draw();}
    pinchD=d;}
},{passive:false});
cv.addEventListener('touchend',function(){pinchD=0;save()});
document.addEventListener('keydown',function(e){
  if(!root.classList.contains('open'))return;
  if(e.key==='Escape'){$('proClose').click();}
  if(e.key===' '&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();play();}
});
window.__proEditor={
  version:'1.3',
  open:function(){root.classList.add('open');renderTabs();renderAll();draw()},
  state:function(){return JSON.parse(JSON.stringify(S))},
  setTime:function(t){playT=t;draw()},
  play:play,pause:pause,exportVideo:exportVideo,
  addItem:addItem,
  getCaption:function(){return capOf(scene())},setCaption:setCap,sanitizeCaption:sanitizeCap,
  captionStyles:CAP_STYLES.map(function(x){return x[0]}),
  musicStats:function(){return JSON.parse(JSON.stringify(musicStats))},
  resetMusicStats:function(){musicStats={melody:0,bass:0,pad:0,perc:0,rest:0,orn:0,chordSeq:[],melodySeq:[]}},
  chordProg:chordProg,melodyPhrase:melodyPhrase,
  startMusic:startMusic,stopMusic:stopMusic,musicInWindow:musicInWindow,
  setTab:function(t){tab=t;renderTabs();renderPanel()},
  libSearch:function(q){if(q!=null){libQuery=String(q).slice(0,60);
    try{localStorage.setItem('animProLibSearch',libQuery)}catch(e){}renderPanel()}
    return libQuery},normAr:normAr,
  drawStoryFrame:drawStoryFrame,playSfx:playSfx,
  sfxStats:function(){return JSON.parse(JSON.stringify(sfxStats))},
  libs:{animals:ANIMALS.map(function(x){return x[0]}),humans:HUMANS.map(function(x){return x[0]}),
    props:PROPS.map(function(x){return x[0]}),bgs:BGS.map(function(x){return x[0]}),
    motions:MOTIONS.map(function(x){return x[0]}),fx:FX.map(function(x){return x[0]}),
    lights:LIGHTS.map(function(x){return x[0]}),trans:TRANS.map(function(x){return x[0]}),
    cams:CAMS.map(function(x){return x[0]}),sfx:SFX.map(function(x){return x[0]})}
};
renderTabs();
})();
