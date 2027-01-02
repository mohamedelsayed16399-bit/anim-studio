/* glb-char.js — compact GLB character loader for the global-THREE games.
   Loads stripped .glb.gz models (CC0/CC BY library), builds skinned meshes,
   clones them per-entity with their own AnimationMixer. No external deps. */
(function(){
'use strict';
var CT={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
var TS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
function accData(g,bin,ai){
  var a=g.accessors[ai],bv=g.bufferViews[a.bufferView],Type=CT[a.componentType],n=TS[a.type];
  var start=(bv.byteOffset||0)+(a.byteOffset||0),stride=bv.byteStride||n*Type.BYTES_PER_ELEMENT;
  if(stride===n*Type.BYTES_PER_ELEMENT){
    return {arr:new Type(bin,start,a.count*n),count:a.count,n:n,norm:!!a.normalized};
  }
  var out=new Type(a.count*n),src=new Uint8Array(bin);
  for(var i=0;i<a.count;i++){
    var chunk=new Type(bin,start+i*stride,n);out.set(chunk,i*n);
  }
  return {arr:out,count:a.count,n:n,norm:!!a.normalized};
}
function toFloat(d){
  if(d.arr instanceof Float32Array)return d.arr;
  var out=new Float32Array(d.arr.length),max=d.arr instanceof Int8Array?127:d.arr instanceof Int16Array?32767:255;
  for(var i=0;i<d.arr.length;i++)out[i]=d.norm?Math.max(d.arr[i]/max,-1):d.arr[i];
  return out;
}
function parse(buf){
  var dv=new DataView(buf);
  if(dv.getUint32(0,true)!==0x46546C67)throw new Error('not GLB');
  var jlen=dv.getUint32(12,true);
  var g=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jlen)));
  var off=20+jlen,blen=dv.getUint32(off,true);
  var bin=buf.slice(off+8,off+8+blen);
  // textures
  var texes=(g.images||[]).map(function(im){
    var tex=new THREE.Texture();tex.flipY=false;tex.colorSpace=THREE.SRGBColorSpace;
    tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=4;
    if(im.bufferView!==undefined){
      var bv=g.bufferViews[im.bufferView];
      var blob=new Blob([new Uint8Array(bin,bv.byteOffset||0,bv.byteLength)],{type:im.mimeType||'image/png'});
      var url=URL.createObjectURL(blob),img=new Image();
      img.onload=function(){tex.image=img;tex.needsUpdate=true;};
      img.src=url;
    }
    return tex;
  });
  var mats=(g.materials||[]).map(function(m){
    var p=m.pbrMetallicRoughness||{},f=p.baseColorFactor||[1,1,1,1];
    var mat=new THREE.MeshStandardMaterial({
      color:new THREE.Color(f[0],f[1],f[2]),roughness:p.roughnessFactor!==undefined?p.roughnessFactor:.85,
      metalness:p.metallicFactor||0,transparent:m.alphaMode==='BLEND'||f[3]<1,opacity:f[3],
      side:m.doubleSided?THREE.DoubleSide:THREE.FrontSide});
    if(p.baseColorTexture)mat.map=texes[(g.textures[p.baseColorTexture.index]||{}).source];
    if(m.emissiveFactor)mat.emissive=new THREE.Color(m.emissiveFactor[0],m.emissiveFactor[1],m.emissiveFactor[2]);
    if(m.alphaMode==='MASK')mat.alphaTest=m.alphaCutoff!==undefined?m.alphaCutoff:.5;
    return mat;
  });
  if(!mats.length)mats=[new THREE.MeshStandardMaterial({color:0xcccccc,roughness:.85})];
  // geometries
  var geoms=(g.meshes||[]).map(function(mesh){
    return mesh.primitives.map(function(p){
      var geo=new THREE.BufferGeometry(),at=p.attributes;
      var pos=accData(g,bin,at.POSITION);
      geo.setAttribute('position',new THREE.BufferAttribute(toFloat(pos),3));
      if(at.NORMAL!==undefined)geo.setAttribute('normal',new THREE.BufferAttribute(toFloat(accData(g,bin,at.NORMAL)),3));
      else geo.computeVertexNormals();
      if(at.TEXCOORD_0!==undefined)geo.setAttribute('uv',new THREE.BufferAttribute(toFloat(accData(g,bin,at.TEXCOORD_0)),2));
      if(at.COLOR_0!==undefined){var c=accData(g,bin,at.COLOR_0);geo.setAttribute('color',new THREE.BufferAttribute(toFloat(c),c.n));}
      if(at.JOINTS_0!==undefined){
        var j=accData(g,bin,at.JOINTS_0);
        geo.setAttribute('skinIndex',new THREE.BufferAttribute(j.arr instanceof Uint16Array?j.arr:new Uint16Array(j.arr),4));
        geo.setAttribute('skinWeight',new THREE.BufferAttribute(toFloat(accData(g,bin,at.WEIGHTS_0)),4));
      }
      if(p.indices!==undefined){var ix=accData(g,bin,p.indices);geo.setIndex(new THREE.BufferAttribute(ix.arr,1));}
      geo.computeBoundingSphere();
      return {geo:geo,mat:mats[p.material||0],vc:!!at.COLOR_0,skinned:at.JOINTS_0!==undefined};
    });
  });
  // nodes
  var jointSet={};
  (g.skins||[]).forEach(function(s){s.joints.forEach(function(j){jointSet[j]=1;});});
  var nodes=g.nodes.map(function(nd,i){
    var o=jointSet[i]?new THREE.Bone():new THREE.Group();
    o.name='n'+i;o.userData.origName=nd.name||('n'+i);
    if(nd.matrix){var m=new THREE.Matrix4().fromArray(nd.matrix);m.decompose(o.position,o.quaternion,o.scale);}
    else{
      if(nd.translation)o.position.fromArray(nd.translation);
      if(nd.rotation)o.quaternion.fromArray(nd.rotation);
      if(nd.scale)o.scale.fromArray(nd.scale);
    }
    return o;
  });
  var root=new THREE.Group();root.name='glbRoot';
  var sceneNodes=(g.scenes[g.scene||0]||{nodes:[]}).nodes;
  g.nodes.forEach(function(nd,i){(nd.children||[]).forEach(function(c){nodes[i].add(nodes[c]);});});
  sceneNodes.forEach(function(i){root.add(nodes[i]);});
  // meshes + skins
  var skinned=[];
  g.nodes.forEach(function(nd,i){
    if(nd.mesh===undefined)return;
    geoms[nd.mesh].forEach(function(part){
      var mat=part.mat;
      if(part.vc&&!mat.vertexColors){mat=mat.clone();mat.vertexColors=true;}
      var mesh=(nd.skin!==undefined&&part.skinned)?new THREE.SkinnedMesh(part.geo,mat):new THREE.Mesh(part.geo,mat);
      mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;
      mesh.userData.skinIdx=nd.skin;
      nodes[i].add(mesh);if(mesh.isSkinnedMesh)skinned.push(mesh);
    });
  });
  root.updateMatrixWorld(true);
  var skeletons=(g.skins||[]).map(function(s){
    var bones=s.joints.map(function(j){return nodes[j];});
    var ibm=null;
    if(s.inverseBindMatrices!==undefined){
      var d=accData(g,bin,s.inverseBindMatrices),f=toFloat(d);ibm=[];
      for(var i=0;i<d.count;i++)ibm.push(new THREE.Matrix4().fromArray(f,i*16));
    }
    return {bones:bones,ibm:ibm,jointIdx:s.joints};
  });
  skinned.forEach(function(mesh){
    var sk=skeletons[mesh.userData.skinIdx];
    mesh.bind(new THREE.Skeleton(sk.bones,sk.ibm?sk.ibm.map(function(m){return m.clone();}):undefined),new THREE.Matrix4());
  });
  // animations
  var clips={};
  (g.animations||[]).forEach(function(an){
    var tracks=[];
    an.channels.forEach(function(ch){
      var sm=an.samplers[ch.sampler],node=ch.target.node,path=ch.target.path;
      if(node===undefined||path==='weights')return;
      var times=toFloat(accData(g,bin,sm.input));
      var out=accData(g,bin,sm.output),vals=toFloat(out);
      var n=path==='rotation'?4:3;
      if(sm.interpolation==='CUBICSPLINE'){
        var v2=new Float32Array(times.length*n);
        for(var i=0;i<times.length;i++)v2.set(vals.subarray((i*3+1)*n,(i*3+2)*n),i*n);
        vals=v2;
      }
      var Track=path==='rotation'?THREE.QuaternionKeyframeTrack:THREE.VectorKeyframeTrack;
      var tr=new Track('n'+node+'.'+(path==='translation'?'position':path==='rotation'?'quaternion':path),times,vals);
      if(sm.interpolation==='STEP')tr.setInterpolation(THREE.InterpolateDiscrete);
      tracks.push(tr);
    });
    if(tracks.length)clips[an.name]=new THREE.AnimationClip(an.name,-1,tracks);
  });
  // bind-pose height
  root.updateMatrixWorld(true);
  var box=new THREE.Box3().setFromObject(root);
  return {root:root,nodes:nodes,clips:clips,skeletons:skeletons,height:box.max.y-box.min.y,minY:box.min.y,
    origNames:g.nodes.map(function(n){return n.name||'';})};
}
function cloneTemplate(tpl){
  var map=new Map();
  function cl(o){
    var c;
    if(o.isSkinnedMesh){c=new THREE.SkinnedMesh(o.geometry,o.material);c.castShadow=true;c.receiveShadow=true;c.frustumCulled=false;c.userData.skinIdx=o.userData.skinIdx;}
    else if(o.isMesh){c=new THREE.Mesh(o.geometry,o.material);c.castShadow=true;c.receiveShadow=true;}
    else if(o.isBone)c=new THREE.Bone();
    else c=new THREE.Group();
    c.name=o.name;c.userData.origName=o.userData.origName;
    c.position.copy(o.position);c.quaternion.copy(o.quaternion);c.scale.copy(o.scale);
    map.set(o,c);
    o.children.forEach(function(ch){c.add(cl(ch));});
    return c;
  }
  var root=cl(tpl.root);
  root.updateMatrixWorld(true);
  root.traverse(function(o){
    if(o.isSkinnedMesh){
      var sk=tpl.skeletons[o.userData.skinIdx];
      var bones=sk.jointIdx.map(function(j){return map.get(tpl.nodes[j]);});
      o.bind(new THREE.Skeleton(bones,sk.ibm?sk.ibm.map(function(m){return m.clone();}):undefined),new THREE.Matrix4());
    }
  });
  return {root:root,map:map};
}
var cache={};
function load(url){
  if(cache[url])return cache[url];
  cache[url]=fetch(url).then(function(r){
    if(!r.ok)throw new Error('HTTP '+r.status+' '+url);
    if(/\.gz($|\?)/.test(url)&&typeof DecompressionStream!=='undefined'){
      return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    }
    return r.arrayBuffer();
  }).then(parse);
  return cache[url];
}
/* spawn(tpl,{height,tint,emissive}) -> {g,inner,mixer,actions,play(name,fade),bones} */
function spawn(tpl,opts){
  opts=opts||{};
  var c=cloneTemplate(tpl);
  var inner=c.root;
  if(opts.tint!==undefined||opts.emissive!==undefined){
    inner.traverse(function(o){
      if(o.isMesh){o.material=o.material.clone();
        if(opts.tint!==undefined)o.material.color.multiply(new THREE.Color(opts.tint));
        if(opts.emissive!==undefined){o.material.emissive=new THREE.Color(opts.emissive);o.material.emissiveIntensity=opts.emissiveIntensity||.55;}
      }
    });
  }
  var g=new THREE.Group();g.rotation.order='YXZ';
  var s=(opts.height||1.8)/(tpl.height||1.8);
  inner.scale.setScalar(s);inner.position.y=-tpl.minY*s;
  if(opts.faceY)inner.rotation.y=opts.faceY;
  g.add(inner);
  var mixer=new THREE.AnimationMixer(inner),actions={};
  Object.keys(tpl.clips).forEach(function(n){
    var a=mixer.clipAction(tpl.clips[n]);a.enabled=false;actions[n]=a;
  });
  var cur=null;
  var bones={};
  c.map.forEach(function(v){if(v.userData.origName)bones[v.userData.origName]=v;});
  var ent={g:g,inner:inner,mixer:mixer,actions:actions,bones:bones,cur:null,
    play:function(name,fade,loop){
      if(!actions[name]||cur===name)return false;
      var prev=cur?actions[cur]:null,next=actions[name];
      next.reset();next.enabled=true;next.setEffectiveWeight(1);
      next.setLoop(loop===false?THREE.LoopOnce:THREE.LoopRepeat,loop===false?1:Infinity);
      next.clampWhenFinished=loop===false;
      next.fadeIn(fade===undefined?.18:fade);next.play();
      if(prev)prev.fadeOut(fade===undefined?.18:fade);
      cur=name;ent.cur=name;return true;
    },
    setWeights:function(w){
      Object.keys(actions).forEach(function(n){
        var a=actions[n],weight=w[n]||0;
        if(weight>.002){if(!a.isRunning())a.play();a.enabled=true;a.setEffectiveWeight(weight);}
        else a.enabled=false;
      });
      cur=null;ent.cur=null;
    }};
  return ent;
}
window.GLBChar={load:load,spawn:spawn,parse:parse};
})();
