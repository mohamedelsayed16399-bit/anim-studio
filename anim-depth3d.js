/* استوديو الأنيميشن — معاينة عمق 3D اختيارية (Three.js r160, MIT).
   خلفية عمق وميل منظور حول شاشة المشهد فقط؛ كانفس المشهد والتصدير كما هما تمامًا. */
(function(){
"use strict";
var api={ready:false,frames:0,error:"",on:false};
window.__anim3d=api;
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
function init(){
  var wrap=document.getElementById("stageWrap"),stage=document.getElementById("stage");
  if(!wrap||!stage||document.getElementById("anim3dBtn"))return;
  var btn=document.createElement("button");
  btn.id="anim3dBtn";btn.type="button";btn.textContent="🧊 عمق 3D";
  btn.title="معاينة بعمق ثلاثي الأبعاد (لا يؤثر في التصدير)";
  btn.setAttribute("aria-pressed","false");
  var tools=document.getElementById("stageTools");
  if(tools)tools.appendChild(btn);else wrap.parentNode.insertBefore(btn,wrap);
  var style=document.createElement("style");
  style.textContent="#stageWrap{position:relative}#anim3dCanvas{position:absolute;inset:-14px;width:calc(100% + 28px);height:calc(100% + 28px);z-index:0;pointer-events:none;border-radius:18px}"+
   "#stageWrap.anim3d-on #stage{position:relative;z-index:1;box-shadow:0 26px 54px rgba(0,0,0,.55),0 0 0 1px rgba(167,139,250,.45);transition:transform .16s ease}";
  document.head.appendChild(style);
  var renderer=null,scene,camera,group,items=[],visible=true,started=false;
  function build(){
    if(started)return true;
    if(!window.THREE){api.error="no-three";return false;}
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});}
    catch(e){api.error=String(e);return false;}
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));
    renderer.domElement.id="anim3dCanvas";renderer.domElement.setAttribute("aria-hidden","true");
    wrap.insertBefore(renderer.domElement,wrap.firstChild);
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(52,1,.1,60);camera.position.set(0,1.4,11);camera.lookAt(0,0,0);
    scene.add(new THREE.HemisphereLight(0xe6dcff,0x171233,1.2));
    var sun=new THREE.DirectionalLight(0xffffff,1.9);sun.position.set(5,7,6);scene.add(sun);
    group=new THREE.Group();scene.add(group);
    /* طبقات عمق: جبال/نجوم/أرضية شبكية */
    for(var i=0;i<7;i++){
      var hill=new THREE.Mesh(new THREE.ConeGeometry(1.5+((i*13)%10)/6,2.4+((i*7)%10)/5,5),
        new THREE.MeshStandardMaterial({color:i%2?0x3b2d7a:0x2a4d8f,roughness:.8,flatShading:true}));
      hill.position.set(-7+i*2.3,-1.7,-3.5-(i%3));group.add(hill);items.push(hill);
    }
    var pn=220,pp=new Float32Array(pn*3);
    for(var j=0;j<pn;j++){pp[j*3]=(Math.random()-.5)*17;pp[j*3+1]=Math.random()*6-1;pp[j*3+2]=-2-Math.random()*5;}
    var pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pp,3));
    var stars=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd9ccff,size:.07,transparent:true,opacity:.9}));
    group.add(stars);items.push(stars);
    var floor=new THREE.Mesh(new THREE.PlaneGeometry(19,8,26,10),
      new THREE.MeshStandardMaterial({color:0x7c5cff,wireframe:true,transparent:true,opacity:.32}));
    floor.rotation.x=-Math.PI/2.6;floor.position.y=-3;group.add(floor);items.push(floor);
    for(var k=0;k<14;k++){
      var orb=new THREE.Mesh(new THREE.IcosahedronGeometry(.20+(k%4)*.06,0),
        new THREE.MeshStandardMaterial({color:[0xa78bfa,0x2ec4a6,0xf6b73c,0xff6b81][k%4],
          roughness:.35,emissive:[0xa78bfa,0x2ec4a6,0xf6b73c,0xff6b81][k%4],emissiveIntensity:.25}));
      orb.position.set((Math.random()-.5)*14,(Math.random()-.5)*5,-1.5-Math.random()*3);
      orb.userData={y:orb.position.y,ph:Math.random()*6.28};group.add(orb);items.push(orb);
    }
    new IntersectionObserver(function(en){visible=en[0].isIntersecting;}).observe(wrap);
    started=true;resize();
    var t0=performance.now();
    (function loop(now){
      requestAnimationFrame(loop);
      if(!api.on||!visible||document.hidden)return;
      var t=(now-t0)/1000;api.frames++;
      if(!reduced){group.rotation.y=Math.sin(t*.2)*.13;group.position.y=Math.sin(t*.6)*.10;
        items.forEach(function(m,i){if(m.userData&&m.userData.y!==undefined)
          m.position.y=m.userData.y+Math.sin(t+i)*.14;});}
      renderer.render(scene,camera);api.ready=true;
    })(t0);
    return true;
  }
  function resize(){if(!renderer)return;var w=wrap.clientWidth||360,h=wrap.clientHeight||240;
    renderer.setSize(w+28,h+28,false);camera.aspect=(w+28)/(h+28);camera.updateProjectionMatrix();}
  addEventListener("resize",resize);
  btn.addEventListener("click",function(){
    if(!api.on&&!build()){btn.textContent="🧊 عمق 3D غير متاح";return;}
    api.on=!api.on;btn.setAttribute("aria-pressed",String(api.on));
    btn.textContent=api.on?"🧊 عمق 3D يعمل":"🧊 عمق 3D";
    wrap.classList.toggle("anim3d-on",api.on);
    if(renderer)renderer.domElement.style.display=api.on?"block":"none";
    if(!api.on)stage.style.transform="";
    if(api.on)resize();
  });
  if(!reduced)wrap.addEventListener("pointermove",function(e){
    if(!api.on)return;var r=wrap.getBoundingClientRect();
    var dx=((e.clientX-r.left)/r.width-.5)*5,dy=((e.clientY-r.top)/r.height-.5)*-5;
    stage.style.transform="perspective(1100px) rotateX("+dy.toFixed(2)+"deg) rotateY("+dx.toFixed(2)+"deg)";
  },{passive:true});
  wrap.addEventListener("pointerleave",function(){stage.style.transform="";});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
