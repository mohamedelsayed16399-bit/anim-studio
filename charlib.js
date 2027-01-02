/* مكتبة شخصيات 3D جاهزة (2027-01-02) — معاينة متحركة وتنزيل،
   مستقلة تمامًا عن محرك الاستوديو حتى لا تكسره.
   النماذج: KayKit + Quaternius (CC0). */
(function(){
'use strict';
var MODELS=[
 ['knight','🛡 الفارس'],['barbarian','🪓 البربري'],['rogue','🗡 اللص'],
 ['mage','🔮 الساحر'],['sk-warrior','💀 هيكل محارب'],['sk-minion','☠ هيكل صغير'],
 ['zombie','🧟 زومبي'],['matt','🧢 مات الناجي'],['lis','🎒 ليس الناجية'],
 ['orc','👹 أورك'],['demon','😈 شيطان أزرق'],['ghost','👻 شبح'],['dragon','🐲 تنين']];
var btn=document.createElement('button');
btn.id='charlibBtn';btn.textContent='🧊 شخصيات 3D';
btn.style.cssText='position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:9990;min-height:48px;padding:10px 16px;border-radius:14px;border:2px solid #ffd84a;background:#1c2138;color:#fff;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 4px 18px #0009';
document.body.appendChild(btn);
var modal=null,renderer=null,scene=null,camera=null,ent=null,raf=0,curFile='knight',loaded=false;
function el(tag,css,txt){var e=document.createElement(tag);if(css)e.style.cssText=css;
 if(txt)e.textContent=txt;return e;}
function build(){
 modal=el('div','position:fixed;inset:0;z-index:9991;background:#0b0e1a;display:flex;flex-direction:column;align-items:center;overflow:auto;padding:14px;box-sizing:border-box');
 var h=el('h2','color:#fff;margin:4px 0;font-size:22px','🧊 مكتبة شخصيات 3D جاهزة');
 var sub=el('p','color:#cbd5e1;margin:2px 0 10px;font-size:13px;text-align:center',
  'شخصيات حقيقية متحركة (KayKit + Quaternius — CC0). اختر شخصية وحركة، نزّل لقطة PNG شفافة أو ملف GLB، واستوردها في مشروعك.');
 var grid=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:560px');
 MODELS.forEach(function(m){
  var b=el('button','min-height:48px;padding:10px 14px;border-radius:12px;border:1px solid #ffffff44;background:#2a2f4a;color:#fff;font-family:inherit;font-weight:800;cursor:pointer',m[1]);
  b.dataset.file=m[0];b.className='charlibModel';
  b.onclick=function(){select(m[0]);};
  grid.appendChild(b);});
 var cv=el('canvas','width:min(92vw,420px);height:min(92vw,420px);background:transparent;border-radius:16px;margin:12px 0');
 cv.id='charlibCanvas';cv.width=640;cv.height=640;
 var row=el('div','display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center');
 var sel=el('select','min-height:48px;border-radius:12px;padding:8px;font-family:inherit;font-weight:700');
 sel.id='charlibClip';
 sel.onchange=function(){if(ent)ent.play(sel.value,.18,true);};
 var png=el('button','min-height:48px;padding:10px 16px;border-radius:12px;border:none;background:#ffd84a;color:#111;font-family:inherit;font-weight:900;cursor:pointer','📸 تنزيل لقطة PNG');
 png.onclick=snapshot;
 var glb=el('button','min-height:48px;padding:10px 16px;border-radius:12px;border:none;background:#38bdf8;color:#06202e;font-family:inherit;font-weight:900;cursor:pointer','⬇ تنزيل GLB');
 glb.onclick=downloadGlb;
 var close=el('button','min-height:48px;padding:10px 16px;border-radius:12px;border:1px solid #ffffff55;background:transparent;color:#fff;font-family:inherit;font-weight:800;cursor:pointer','✖ إغلاق');
 close.onclick=hide;
 row.append(sel,png,glb,close);
 var status=el('p','color:#fde68a;font-size:13px;margin:8px 0','');
 status.id='charlibStatus';
 modal.append(h,sub,grid,cv,row,status);
 document.body.appendChild(modal);
}
function status(t){var s=document.getElementById('charlibStatus');if(s)s.textContent=t;}
function loadScript(src){return new Promise(function(res,rej){
 var sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=rej;
 document.head.appendChild(sc);});}
function ensureEngine(){
 if(loaded)return Promise.resolve();
 status('جاري تحميل محرك المعاينة…');
 return loadScript('three.min.js').then(function(){
  return loadScript('assets/glb-char.js');}).then(function(){
  var cv=document.getElementById('charlibCanvas');
  renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,
   preserveDrawingBuffer:true});
  renderer.setSize(640,640,false);
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(38,1,.1,50);
  camera.position.set(2.6,1.9,4.4);camera.lookAt(0,1,0);
  scene.add(new THREE.HemisphereLight(0xffffff,0x334155,1.15));
  var d=new THREE.DirectionalLight(0xffffff,1.6);d.position.set(3,5,4);scene.add(d);
  loaded=true;status('');
 });}
function select(file){
 curFile=file;
 document.querySelectorAll('.charlibModel').forEach(function(b){
  var on=b.dataset.file===file;
  b.style.outline=on?'3px solid #ffd84a':'none';b.style.opacity=on?'1':'.75';});
 ensureEngine().then(function(){
  status('جاري تحميل الشخصية…');
  return GLBChar.load('assets/chars/'+file+'.glb.gz');
 }).then(function(tpl){
  if(ent)scene.remove(ent.g);
  ent=GLBChar.spawn(tpl,{height:2.35});
  ent.g.rotation.y=.5;scene.add(ent.g);
  var sel=document.getElementById('charlibClip');sel.innerHTML='';
  Object.keys(ent.actions).forEach(function(n){
   var o=document.createElement('option');o.value=n;o.textContent=n;sel.appendChild(o);});
  var first=ent.actions.Idle?'Idle':Object.keys(ent.actions)[0];
  sel.value=first;ent.play(first,0,true);
  status('جاهزة — غيّر الحركة أو نزّل لقطة/GLB');
 }).catch(function(e){console.error(e);status('تعذّر تحميل الشخصية — حدّث الصفحة');});
}
var last=0;
function loop(t){raf=requestAnimationFrame(loop);
 var dt=Math.min(.05,(t-last)/1000||.016);last=t;
 if(ent){ent.mixer.update(dt);ent.g.rotation.y+=dt*.35;}
 if(renderer)renderer.render(scene,camera);}
function snapshot(){
 if(!renderer)return;
 renderer.render(scene,camera);
 var a=document.createElement('a');
 a.download=curFile+'.png';
 a.href=document.getElementById('charlibCanvas').toDataURL('image/png');
 a.click();status('نزلت لقطة PNG شفافة — استوردها كصورة في مشروعك');}
function downloadGlb(){
 status('جاري تجهيز ملف GLB…');
 fetch('assets/chars/'+curFile+'.glb.gz').then(function(r){return r.blob();})
 .then(function(b){return new Response(b.stream()
   .pipeThrough(new DecompressionStream('gzip'))).blob();})
 .then(function(b){var a=document.createElement('a');
  a.download=curFile+'.glb';a.href=URL.createObjectURL(b);a.click();
  status('نزل ملف GLB بالحركات');})
 .catch(function(e){console.error(e);status('تعذّر تنزيل GLB');});}
function show(){if(!modal)build();modal.style.display='flex';
 select(curFile);last=performance.now();raf=requestAnimationFrame(loop);}
function hide(){if(modal)modal.style.display='none';cancelAnimationFrame(raf);}
btn.onclick=show;
window.__charlib={open:show,select:select,
 state:function(){return{file:curFile,ent:!!ent,
  clips:ent?Object.keys(ent.actions):[]};}};
})();
