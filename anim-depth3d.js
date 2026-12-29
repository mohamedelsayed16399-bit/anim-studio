/* استوديو الأنيميشن الموحد — مشهد شخصيات 3D حقيقي v2 (Three.js r160, MIT — threejs.org).
   كل المجسمات إجرائية أصلية بالكود (لا أصول خارجية): شخصيات مجسّمة بأذرع
   وأرجل مفصلية متحركة وديكورات قرية/بحر/فضاء. لوحة مستقلة تحت شاشة
   المشهد (لا عناصر فوق عناصر)؛ كانفس المشهد والتصدير والحفظ كما هي تمامًا. */
(function(){
"use strict";
var api={ready:false,frames:0,error:"",on:false,version:2,characters:0,scene:"village",hero:"hero",assets:false};
window.__anim3d=api;
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
function labelSprite(text,color){
  var c=document.createElement("canvas");c.width=320;c.height=72;
  var x=c.getContext("2d");x.font="bold 34px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";
  x.shadowColor="rgba(0,0,0,.85)";x.shadowBlur=8;x.fillStyle=color||"#fff";x.fillText(text,160,36);
  var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  var s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));
  s.scale.set(2.1,.47,1);return s;
}
function init(){
  var wrap=document.getElementById("stageWrap"),stage=document.getElementById("stage");
  if(!wrap||!stage||document.getElementById("anim3dBtn"))return;
  if(!window.THREE){api.error="no-three";return;}
  var btn=document.createElement("button");
  btn.id="anim3dBtn";btn.type="button";btn.textContent="🧊 شخصيات 3D";
  btn.title="مشهد شخصيات ثلاثي الأبعاد (معاينة فقط — لا يؤثر في التصدير أو الحفظ)";
  btn.setAttribute("aria-pressed","false");
  var tools=document.getElementById("stageTools");
  if(tools)tools.appendChild(btn);else wrap.parentNode.insertBefore(btn,wrap);
  /* لوحة مستقلة في تدفق الصفحة بعد شاشة المشهد — لا تراكب */
  var panel=document.createElement("section");
  panel.id="anim3dPanel";panel.hidden=true;
  panel.setAttribute("aria-label","مشهد شخصيات ثلاثي الأبعاد");
  panel.style.cssText="flex:none;background:linear-gradient(180deg,#1d0b3d,#12062a);border-top:1px solid #4c2a8a;padding:8px 10px 10px";
  var chip="border:1px solid #4c2a8a;background:#2a1450;color:#fff;border-radius:999px;min-height:44px;padding:7px 13px;font:inherit;font-weight:800;cursor:pointer";
  panel.innerHTML=
   '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
   '<b style="font-size:15px">🧊 مشهد شخصيات 3D — اسحب للتدوير</b>'+
   '<span style="display:flex;gap:6px;flex-wrap:wrap">'+
   '<button type="button" data-hero="hero" style="'+chip+'">🦸 بطل</button>'+
   '<button type="button" data-hero="queen" style="'+chip+'">👑 ملكة</button>'+
   '<button type="button" data-hero="robot" style="'+chip+'">🤖 روبوت</button>'+
   '<button type="button" data-set="village" style="'+chip+'">🏡 قرية</button>'+
   '<button type="button" data-set="sea" style="'+chip+'">🌊 بحر</button>'+
   '<button type="button" data-set="space" style="'+chip+'">🚀 فضاء</button>'+
   '<button type="button" id="anim3dFull" aria-label="ملء الشاشة" style="'+chip+'">⛶</button>'+
   '</span></div>'+
   '<div id="anim3dHost" style="position:relative;height:min(52dvh,480px);min-height:340px;margin-top:8px;border-radius:16px;overflow:hidden;background:#0b0520;touch-action:pan-y"></div>'+
   '<div style="color:#c4b5e8;font-size:13px;padding-top:7px">معاينة عمق حقيقية بشخصيات مجسّمة متحركة وديكور بخامات ومجسمات مرخصة CC0 (Poly Haven/Kenney) — مشروعك وتصديرك وحفظك لا يتغيرون.</div>';
  wrap.parentNode.insertBefore(panel,wrap.nextSibling);
  var host=document.getElementById("anim3dHost");
  var renderer=null,scene,camera,world,cast=[],sets={},visible=true,started=false,sun,hemi;
  function mat(color,rough,metal){return new THREE.MeshStandardMaterial(
    {color:color,roughness:rough==null?.65:rough,metalness:metal||0,envMapIntensity:.55});}
  function pbr(name,color,rx,ry,opts){return window.Shared3D?Shared3D.mat(name,color,rx||2,ry||2,opts||{env:.55}):mat(color,.9);}
  function buildCharacter(kind){
    var g=new THREE.Group();
    var palette={hero:{suit:0xe0409a,trim:0xf6b73c,skin:0xe8b48c,hair:0x241611},
                 queen:{suit:0x7c3aed,trim:0xf6d488,skin:0xf0c8a0,hair:0x3a2417},
                 robot:{suit:0x9fb4c7,trim:0x38b6ff,skin:0xc7d5e0,hair:0x38b6ff}}[kind];
    var suit=mat(palette.suit,.55,kind==="robot"?.55:0),trim=mat(palette.trim,.35,.45),
        skin=mat(palette.skin,.6,kind==="robot"?.4:0);
    var legs=[];
    [-.16,.16].forEach(function(lx){
      var pivot=new THREE.Group();pivot.position.set(lx,.98,0);
      var leg=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.55,4,10),
        kind==="queen"?suit:mat(0x2b2f3a,.8));
      leg.position.y=-.42;leg.castShadow=true;pivot.add(leg);
      var shoe=new THREE.Mesh(new THREE.BoxGeometry(.2,.1,.34),trim);
      shoe.position.set(0,-.9,.06);pivot.add(shoe);
      g.add(pivot);legs.push(pivot);
    });
    var body;
    if(kind==="queen"){
      body=new THREE.Mesh(new THREE.ConeGeometry(.62,1.35,20),suit);
      body.position.y=1.28;
    }else{
      body=new THREE.Mesh(new THREE.CapsuleGeometry(.36,.62,6,16),suit);
      body.position.y=1.42;
    }
    body.castShadow=true;g.add(body);
    var belt=new THREE.Mesh(new THREE.TorusGeometry(kind==="queen"?.34:.37,.055,10,28),trim);
    belt.rotation.x=Math.PI/2;belt.position.y=kind==="queen"?1.72:1.18;g.add(belt);
    var emblem=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),
      new THREE.MeshStandardMaterial({color:palette.trim,emissive:palette.trim,emissiveIntensity:.65,roughness:.3}));
    emblem.position.set(0,1.62,.34);g.add(emblem);
    if(kind==="hero"){
      var cape=new THREE.Mesh(new THREE.PlaneGeometry(.85,1.5,8,8),
        new THREE.MeshStandardMaterial({color:0xc2187a,roughness:.8,side:THREE.DoubleSide}));
      cape.position.set(0,1.25,-.38);cape.rotation.x=.18;g.add(cape);g.userData.cape=cape;
    }
    var head=new THREE.Mesh(new THREE.SphereGeometry(.34,24,18),skin);
    head.position.y=2.28;head.castShadow=true;g.add(head);
    if(kind==="robot"){
      var visor=new THREE.Mesh(new THREE.BoxGeometry(.5,.17,.1),
        new THREE.MeshStandardMaterial({color:0x0b2536,emissive:0x38b6ff,emissiveIntensity:1.1,roughness:.25}));
      visor.position.set(0,2.32,.29);g.add(visor);
      var ant=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.42,6),trim);
      ant.position.y=2.78;g.add(ant);
      var antTip=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),
        new THREE.MeshStandardMaterial({color:0xff6b81,emissive:0xff6b81,emissiveIntensity:1.2}));
      antTip.position.y=3.02;g.add(antTip);g.userData.antTip=antTip;
      [-.36,.36].forEach(function(ex){
        var ear=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.08,14),trim);
        ear.rotation.z=Math.PI/2;ear.position.set(ex,2.28,0);g.add(ear);
      });
    }else{
      var hair=new THREE.Mesh(new THREE.SphereGeometry(.355,24,14,0,Math.PI*2,0,Math.PI*.44),
        mat(palette.hair,.9));
      hair.position.y=2.38;g.add(hair);
      [-.12,.12].forEach(function(ex){
        var eye=new THREE.Mesh(new THREE.SphereGeometry(.038,10,8),
          new THREE.MeshBasicMaterial({color:0x14100c}));
        eye.position.set(ex,2.32,.315);g.add(eye);
        var cheek=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),
          new THREE.MeshBasicMaterial({color:0xff9db4,transparent:true,opacity:.75}));
        cheek.position.set(ex*1.9,2.18,.29);g.add(cheek);
      });
      var smile=new THREE.Mesh(new THREE.TorusGeometry(.1,.018,8,20,Math.PI),
        new THREE.MeshBasicMaterial({color:0x7a3b2e}));
      smile.position.set(0,2.18,.325);smile.rotation.z=Math.PI;g.add(smile);
      if(kind==="queen"){
        var crown=new THREE.Group();
        var band=new THREE.Mesh(new THREE.CylinderGeometry(.27,.3,.17,16,1,true),trim);
        crown.add(band);
        for(var ci=0;ci<6;ci++){
          var spike=new THREE.Mesh(new THREE.ConeGeometry(.07,.26,6),trim);
          var a=ci/6*Math.PI*2;
          spike.position.set(Math.cos(a)*.26,.2,Math.sin(a)*.26);crown.add(spike);
          var gem=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),
            new THREE.MeshStandardMaterial({color:[0xff6b81,0x38b6ff,0x2ec4a6][ci%3],
              emissive:[0xff6b81,0x38b6ff,0x2ec4a6][ci%3],emissiveIntensity:.9}));
          gem.position.set(Math.cos(a)*.29,.02,Math.sin(a)*.29);crown.add(gem);
        }
        crown.position.y=2.66;crown.rotation.z=.07;g.add(crown);
      }
    }
    var arms=[];
    [-1,1].forEach(function(side){
      var pivot=new THREE.Group();pivot.position.set(side*.42,1.78,0);
      var arm=new THREE.Mesh(new THREE.CapsuleGeometry(.1,.5,4,10),suit);
      arm.position.y=-.36;arm.castShadow=true;pivot.add(arm);
      var hand=new THREE.Mesh(new THREE.SphereGeometry(.11,12,10),skin);
      hand.position.y=-.76;pivot.add(hand);
      pivot.rotation.z=side*.3;g.add(pivot);arms.push(pivot);
    });
    g.userData.legs=legs;g.userData.arms=arms;g.userData.kind=kind;
    return g;
  }
  function tree(x,z,s,color){
    var g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s||1);
    var trunk=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,.7,7),mat(0x7a4a26,.9));
    trunk.position.y=.35;trunk.castShadow=true;g.add(trunk);
    var crown=new THREE.Mesh(new THREE.ConeGeometry(.55,1.5,9),
      new THREE.MeshStandardMaterial({color:color||0x1e7d4f,roughness:.85,flatShading:true}));
    crown.position.y=1.4;crown.castShadow=true;g.add(crown);
    return g;
  }
  function buildSets(){
    /* قرية */
    var v=new THREE.Group();
    var ground=new THREE.Mesh(new THREE.CircleGeometry(9,40),pbr('grass',0xb8ecd2,10,10));
    ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;v.add(ground);
    var path=new THREE.Mesh(new THREE.PlaneGeometry(1.7,9),pbr('cobble',0xf2e4c4,2,9));
    path.rotation.x=-Math.PI/2;path.position.set(0,.02,1.5);path.receiveShadow=true;v.add(path);
    [[-3.6,-2.6,0xf2e3bb,0xc94f4c],[3.7,-2.9,0xbfe0ee,0x2f6fb2],[0,-4.6,0xf6d9e8,0x7c3aed]]
    .forEach(function(hs){
      var house=new THREE.Group();house.position.set(hs[0],0,hs[1]);
      var walls=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.5,1.6),pbr('plaster',hs[2],2,2));
      walls.position.y=.75;walls.castShadow=true;walls.receiveShadow=true;house.add(walls);
      var roof=new THREE.Mesh(new THREE.ConeGeometry(1.55,1.0,4),pbr('roof',0xffffff,3,3));
      roof.position.y=2.0;roof.rotation.y=Math.PI/4;roof.castShadow=true;house.add(roof);
      var door=new THREE.Mesh(new THREE.BoxGeometry(.45,.85,.06),pbr('wood',0xb98a5e,1,1));
      door.position.set(0,.43,.83);house.add(door);
      [-.55,.55].forEach(function(wx){
        var win=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.06),
          new THREE.MeshStandardMaterial({color:0xffe9a8,emissive:0xcc8a1e,emissiveIntensity:.55}));
        win.position.set(wx,1.0,.83);house.add(win);
      });
      v.add(house);
    });
    [[-5.2,-1,1.2],[5.3,-.6,1.35],[-2.2,-4.2,1],[2.4,-4.4,1.1],[-6,1.8,.9],[6.1,2,1]]
      .forEach(function(t){v.add(tree(t[0],t[1],t[2]));});
    for(var hi=0;hi<5;hi++){
      var hill=new THREE.Mesh(new THREE.ConeGeometry(2.2,2.6,7),
        pbr('rock',0x9fd8b8,3,3));
      hill.position.set(-7+hi*3.5,1.1,-7.5-(hi%2));v.add(hill);
    }
    var sunBall=new THREE.Mesh(new THREE.SphereGeometry(.65,20,16),
      new THREE.MeshStandardMaterial({color:0xffd166,emissive:0xcc8a1e,emissiveIntensity:1.4}));
    sunBall.position.set(5.5,5.2,-6);v.add(sunBall);
    if(window.Shared3D){[['pine',-6.4,-3.4,1.6],['palm',6.4,-3.6,1.5],['house-a',-5.6,-5.2,1.2],['campfire',2.2,2.6,1.3],['flower',-2.4,2.8,1.4]].forEach(function(d,i){
      Shared3D.model(d[0],function(g){g.position.set(d[1],0,d[2]);g.scale.set(d[3],d[3],d[3]);g.rotation.y=i*1.2;v.add(g);});});}
    sets.village=v;world.add(v);
    /* بحر */
    var sea=new THREE.Group();
    var water=new THREE.Mesh(new THREE.CircleGeometry(9,40),
      new THREE.MeshStandardMaterial({color:0x14608c,roughness:.15,metalness:.05,envMapIntensity:1.35,transparent:true,opacity:.96}));
    water.rotation.x=-Math.PI/2;water.position.y=-.12;water.receiveShadow=true;sea.add(water);
    var sand=new THREE.Mesh(new THREE.CircleGeometry(3.4,36),pbr('sand',0xfff0c8,6,6));
    sand.rotation.x=-Math.PI/2;sand.position.y=.0;sand.receiveShadow=true;sea.add(sand);
    [[-4.6,-2.4],[4.8,-2.8],[-2.6,-4.6]].forEach(function(pp,i){
      var palm=new THREE.Group();palm.position.set(pp[0],0,pp[1]);
      var trunk=new THREE.Mesh(new THREE.CylinderGeometry(.08,.13,1.9,7),mat(0x8a5a33,.9));
      trunk.position.y=.95;trunk.rotation.z=.16;trunk.castShadow=true;palm.add(trunk);
      for(var fi=0;fi<6;fi++){
        var frond=new THREE.Mesh(new THREE.ConeGeometry(.16,1.5,5),mat(0x1e9e6b,.85));
        var a=fi/6*Math.PI*2;
        frond.position.set(Math.cos(a)*.55+.3,2.05,Math.sin(a)*.55);
        frond.rotation.z=Math.cos(a)*1.15;frond.rotation.x=-Math.sin(a)*1.15;
        palm.add(frond);
      }
      sea.add(palm);
    });
    var boat=new THREE.Group();boat.position.set(3.4,.05,-4.2);boat.rotation.y=-.5;
    var hull=new THREE.Mesh(new THREE.CylinderGeometry(.55,.28,1.9,8,1,false,0,Math.PI),mat(0xc94f4c,.7));
    hull.rotation.z=Math.PI/2;hull.rotation.y=Math.PI/2;boat.add(hull);
    var mast=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.7,6),mat(0x7a4a26,.9));
    mast.position.y=.85;boat.add(mast);
    var sail=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.25),
      new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8,side:THREE.DoubleSide}));
    sail.position.set(.5,.95,0);boat.add(sail);sea.add(boat);sea.userData.boat=boat;
    sets.sea=sea;sea.visible=false;world.add(sea);
    /* فضاء */
    var sp=new THREE.Group();
    var moon=new THREE.Mesh(new THREE.CircleGeometry(9,40),
      pbr('rock',0xd8e2ea,10,10));
    moon.rotation.x=-Math.PI/2;moon.receiveShadow=true;sp.add(moon);
    for(var ci2=0;ci2<14;ci2++){
      var crater=new THREE.Mesh(new THREE.TorusGeometry(.3+((ci2*29)%40)/60,.07,8,20),mat(0x6e7a86,1));
      crater.rotation.x=Math.PI/2;
      crater.position.set(Math.sin(ci2*2.4)*5.5,.03,Math.cos(ci2*1.9)*4.5-1.5);
      sp.add(crater);
    }
    var planet=new THREE.Mesh(new THREE.SphereGeometry(1.5,28,20),
      new THREE.MeshStandardMaterial({color:0x7c5cff,roughness:.5,emissive:0x2a1450,emissiveIntensity:.5}));
    planet.position.set(-4.8,4.4,-6.5);sp.add(planet);
    var ringP=new THREE.Mesh(new THREE.TorusGeometry(2.3,.14,10,48),
      new THREE.MeshStandardMaterial({color:0xf6d488,roughness:.4,metalness:.5,transparent:true,opacity:.9}));
    ringP.position.copy(planet.position);ringP.rotation.x=1.15;sp.add(ringP);
    var rocket=new THREE.Group();rocket.position.set(4.4,0,-3.4);
    var rbody=new THREE.Mesh(new THREE.CapsuleGeometry(.42,1.3,6,16),mat(0xf4fbff,.35,.3));
    rbody.position.y=1.25;rbody.castShadow=true;rocket.add(rbody);
    var nose=new THREE.Mesh(new THREE.ConeGeometry(.42,.75,16),mat(0xe0409a,.5));
    nose.position.y=2.45;rocket.add(nose);
    var port=new THREE.Mesh(new THREE.CircleGeometry(.2,20),
      new THREE.MeshStandardMaterial({color:0x38b6ff,emissive:0x1c6f8e,emissiveIntensity:.8}));
    port.position.set(0,1.6,.43);rocket.add(port);
    [-1,1].forEach(function(sd){
      var fin=new THREE.Mesh(new THREE.BoxGeometry(.08,.75,.5),mat(0xe0409a,.6));
      fin.position.set(sd*.45,.45,0);fin.rotation.z=sd*.35;rocket.add(fin);
    });
    sp.add(rocket);
    var sn2=380,spp=new Float32Array(sn2*3);
    for(var si=0;si<sn2;si++){spp[si*3]=(Math.random()-.5)*30;spp[si*3+1]=Math.random()*11;spp[si*3+2]=-4-Math.random()*12;}
    var sg=new THREE.BufferGeometry();sg.setAttribute("position",new THREE.BufferAttribute(spp,3));
    sp.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.09,transparent:true,opacity:.95})));
    sets.space=sp;sp.visible=false;world.add(sp);
  }
  function build(){
    if(started)return true;
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});}
    catch(e){api.error=String(e);return false;}
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.2));
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText="display:block;width:100%;height:100%";
    renderer.domElement.setAttribute("role","img");
    renderer.domElement.setAttribute("aria-label","مشهد شخصيات ثلاثي الأبعاد مجسمة متحركة");
    host.appendChild(renderer.domElement);
    scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1a0b38,18,42);
    camera=new THREE.PerspectiveCamera(46,1,.1,90);camera.position.set(0,3.4,11.5);camera.lookAt(0,1.5,0);
    hemi=new THREE.HemisphereLight(0xe6dcff,0x241047,1.2);scene.add(hemi);
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
    if(window.Shared3D){api.assets=true;Shared3D.env(scene,renderer,'dusk',.6,false);}
    sun=new THREE.DirectionalLight(0xffffff,2.9);sun.position.set(6,10,6);
    sun.castShadow=true;sun.shadow.mapSize.set(512,512);
    sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;
    sun.shadow.bias=-0.0004;scene.add(sun);
    var fill=new THREE.PointLight(0xe0409a,26,30);fill.position.set(-7,4,7);scene.add(fill);
    world=new THREE.Group();scene.add(world);
    buildSets();
    [["hero",0,0,1],["queen",-2.5,-.7,.88],["robot",2.5,-.7,.92]].forEach(function(cd){
      var ch=buildCharacter(cd[0]);
      ch.position.set(cd[1],0,cd[2]);ch.scale.setScalar(cd[3]);
      var names={hero:"البطل",queen:"الملكة",robot:"الروبوت"};
      var lb=labelSprite(names[cd[0]],"#ffe9a8");lb.position.y=3.45;ch.add(lb);
      world.add(ch);cast.push(ch);
    });
    api.characters=cast.length;
    new IntersectionObserver(function(en){visible=en[0].isIntersecting;if(visible)resize();}).observe(panel);
    /* سحب للتدوير */
    var drag=null;
    renderer.domElement.addEventListener("pointerdown",function(e){
      drag={x:e.clientX,ry:world.rotation.y};});
    renderer.domElement.addEventListener("pointermove",function(e){if(!drag)return;
      world.rotation.y=Math.max(-.85,Math.min(.85,drag.ry+(e.clientX-drag.x)*.007));});
    renderer.domElement.addEventListener("pointerup",function(){drag=null;});
    renderer.domElement.addEventListener("pointercancel",function(){drag=null;});
    started=true;resize();
    var t0=performance.now();
    (function loop(now){
      requestAnimationFrame(loop);
      if(!api.on||!visible||document.hidden)return;
      var t=(now-t0)/1000;api.frames++;
      cast.forEach(function(ch,i){
        var lead=ch.userData.kind===api.hero;
        if(reduced){ch.position.y=0;return;}
        var sp2=lead?5.2:3.4,amp=lead?.62:.4;
        ch.position.y=Math.abs(Math.sin(t*sp2+i*2))*.14;
        ch.userData.legs[0].rotation.x=Math.sin(t*sp2+i*2)*amp;
        ch.userData.legs[1].rotation.x=-Math.sin(t*sp2+i*2)*amp;
        ch.userData.arms[0].rotation.x=-Math.sin(t*sp2+i*2)*amp*.8;
        ch.userData.arms[1].rotation.x=lead?-2.5+Math.sin(t*6)*.35:Math.sin(t*sp2+i*2)*amp*.8;
        ch.rotation.y=Math.sin(t*.9+i*2.1)*.22;
        if(ch.userData.cape)ch.userData.cape.rotation.x=.18+Math.sin(t*5.2)*.14;
        if(ch.userData.antTip)ch.userData.antTip.material.emissiveIntensity=1+Math.sin(t*7)*.7;
      });
      if(sets.sea.visible&&sets.sea.userData.boat&&!reduced){
        sets.sea.userData.boat.position.y=.05+Math.sin(t*1.6)*.09;
        sets.sea.userData.boat.rotation.z=Math.sin(t*1.3)*.05;
      }
      if(!reduced&&!drag)world.rotation.y=Math.sin(t*.16)*.1;
      renderer.render(scene,camera);api.ready=true;
    })(t0);
    return true;
  }
  function resize(){if(!renderer)return;
    var w=host.clientWidth||360,h=host.clientHeight||340;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  addEventListener("resize",resize);
  function markChips(){
    panel.querySelectorAll("[data-hero]").forEach(function(b){
      b.style.background=b.getAttribute("data-hero")===api.hero?
        "linear-gradient(90deg,#db2777,#7c3aed)":"#2a1450";});
    panel.querySelectorAll("[data-set]").forEach(function(b){
      b.style.background=b.getAttribute("data-set")===api.scene?
        "linear-gradient(90deg,#db2777,#7c3aed)":"#2a1450";});
  }
  panel.querySelectorAll("[data-hero]").forEach(function(b){
    b.addEventListener("click",function(){
      api.hero=b.getAttribute("data-hero");
      var slots=[-2.5,2.5],si=0;
      cast.forEach(function(ch){
        var lead=ch.userData.kind===api.hero;
        ch.position.x=lead?0:slots[si++];
        ch.position.z=lead?0:-.7;
        ch.scale.setScalar(lead?1.06:.9);
      });
      markChips();
    });
  });
  panel.querySelectorAll("[data-set]").forEach(function(b){
    b.addEventListener("click",function(){
      api.scene=b.getAttribute("data-set");
      Object.keys(sets).forEach(function(k){sets[k].visible=k===api.scene;});
      if(sun)sun.intensity=api.scene==="space"?2.1:2.9;
      markChips();
    });
  });
  document.getElementById("anim3dFull").addEventListener("click",function(){
    if(document.fullscreenElement)document.exitFullscreen();
    else if(panel.requestFullscreen)panel.requestFullscreen().catch(function(){});
    setTimeout(resize,350);});
  document.addEventListener("fullscreenchange",function(){setTimeout(resize,120);});
  btn.addEventListener("click",function(){
    if(!api.on&&!build()){btn.textContent="🧊 شخصيات 3D غير متاحة";return;}
    api.on=!api.on;btn.setAttribute("aria-pressed",String(api.on));
    btn.textContent=api.on?"🧊 شخصيات 3D تعمل":"🧊 شخصيات 3D";
    btn.classList.toggle("on",api.on);
    panel.hidden=!api.on;
    if(api.on){markChips();resize();panel.scrollIntoView({behavior:"smooth",block:"nearest"});}
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
