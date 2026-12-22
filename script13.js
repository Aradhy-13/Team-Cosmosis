(function(){if(!document.createElement('a').relList.supports('ar'))return;
var b=document.createElement('button');b.textContent='iPhone AR';b.style.cssText='position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:2147483000;padding:12px 18px;border-radius:99px;background:#7c3aed;color:#fff;border:0';document.body.appendChild(b);
b.onclick=async function(){b.textContent='Preparing…';try{
var M=await import('https://cdn.jsdelivr.net/npm/three@0.149.0/examples/jsm/exporters/USDZExporter.js/+esm');
var o=ensure(st.item).clone(true);o.position.set(0,0,0);o.visible=true;
o.traverse(function(x){if(x.isMesh){var m=[].concat(x.material)[0];x.material=new THREE.MeshStandardMaterial({color:m.color?m.color.clone():0xffffff,map:m.map||null,side:THREE.DoubleSide})}});
var g=new THREE.Group();g.add(o);var s=new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3());g.scale.setScalar(.5/Math.max(s.x,s.y,s.z));g.updateMatrixWorld(true);
var u=await new M.USDZExporter().parse(g);
var a=document.createElement('a');a.rel='ar';a.href=URL.createObjectURL(new Blob([u],{type:'model/vnd.usdz+zip'}));a.style.cssText=b.style.cssText+';top:calc(env(safe-area-inset-top,0px) + 120px)';
a.innerHTML='<img alt="" src="icon3.png" width="20" height="20"> Tap to place';document.body.appendChild(a);a.onclick=function(){setTimeout(function(){a.remove()},500)};b.textContent='iPhone AR';
}catch(e){console.error(e);b.textContent='AR failed, try again'}}})();