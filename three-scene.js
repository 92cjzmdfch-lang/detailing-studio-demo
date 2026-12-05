import * as THREE from 'https://esm.sh/three@0.160.0';
import { GLTFLoader } from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';
import JSZip from 'https://esm.sh/jszip@3.10.1';
const canvas=document.querySelector('#noir3d');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
renderer.shadowMap.enabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x090e14,.035);
const camera=new THREE.PerspectiveCamera(35,canvas.clientWidth/canvas.clientHeight,.1,80);
scene.add(new THREE.HemisphereLight(0xc8e4ff,0x11151a,2));
const key=new THREE.DirectionalLight(0xe7f3ff,3.4);key.position.set(-4,8,5);key.castShadow=true;scene.add(key);
const rim=new THREE.SpotLight(0xb8d9ff,120,25,Math.PI/5,.6);rim.position.set(4,7,-5);scene.add(rim);
const warm=new THREE.SpotLight(0xffbd83,65,18,Math.PI/4,.7);warm.position.set(-7,4,-1);scene.add(warm);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshPhysicalMaterial({color:0x080d13,metalness:.82,roughness:.075,clearcoat:1,clearcoatRoughness:.035}));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(40,50,0x526779,0x25333d);grid.position.y=-.02;grid.material.transparent=true;grid.material.opacity=.15;scene.add(grid);

// Expanded architectural detailing studio: ceiling, side portals and luminous panels.
const studio=new THREE.Group();scene.add(studio);
const darkMetal=new THREE.MeshStandardMaterial({color:0x111a22,metalness:.78,roughness:.34});
const ledMat=new THREE.MeshStandardMaterial({color:0xd8edff,emissive:0x9bcfff,emissiveIntensity:3.2,roughness:.22});
const warmLed=new THREE.MeshStandardMaterial({color:0xffd4a6,emissive:0xffa85c,emissiveIntensity:2.2});
function bar(w,h,d,mat,x,y,z,parent=studio){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
// Tall side frames create a larger architectural space around the vehicle.
for(const z of [-5.8,-3.8,3.8,5.8]){
  for(const x of [-5.1,5.1]) bar(.16,5.4,.18,darkMetal,x,2.65,z);
  bar(10.3,.16,.18,darkMetal,0,5.25,z);
}
for(const x of [-5.1,5.1]) for(const z of [-4.8,-2.4,0,2.4,4.8]){
  bar(.045,4.7,.055,ledMat,x,2.6,z);
}
// Suspended ceiling light ribbons and cross panels.
const ceiling=new THREE.Group();scene.add(ceiling);
for(let i=0;i<13;i++){
  const x=-4.8+i*.8;
  bar(.065,.045,10.5,ledMat,x,5.18,0,ceiling);
}
for(let i=0;i<11;i++){
  const z=-5+i;
  bar(9.8,.045,.065,i===5?warmLed:ledMat,0,5.16,z,ceiling);
}
// Recessed floor guides and wet-look light strips.
for(let x=-4;x<=4;x+=2){
  const strip=new THREE.Mesh(new THREE.BoxGeometry(.018,.012,12),new THREE.MeshBasicMaterial({color:0x5d91b5,transparent:true,opacity:.28}));
  strip.position.set(x,.012,0);studio.add(strip);
}
const portalGlow=new THREE.PointLight(0x6ba8d6,18,18);portalGlow.position.set(0,4.5,-5);studio.add(portalGlow);
const warmGlow=new THREE.PointLight(0xffb879,12,15);warmGlow.position.set(-5,2.6,1);studio.add(warmGlow);
// Hide the earlier decorative frame system; the rebuilt reference-style room replaces it.
studio.visible=false;
ceiling.visible=false;
grid.visible=false;

// NOIR premium detailing studio, rebuilt around the visual language of the supplied reference:
 // open-front dark architectural room, clean graphite walls, bright rectangular ceiling grid,
 // a wet mirror-like floor and restrained architectural detailing.
const garage = new THREE.Group(); scene.add(garage);
const garageWallMat = new THREE.MeshStandardMaterial({color:0x090d14,metalness:.34,roughness:.72});
const garagePanelMat = new THREE.MeshStandardMaterial({color:0x111722,metalness:.42,roughness:.48});
const garageTrimMat = new THREE.MeshStandardMaterial({color:0x26313d,metalness:.7,roughness:.28});
const garageLedMat = new THREE.MeshStandardMaterial({color:0xf2f8ff,emissive:0xd7eaff,emissiveIntensity:4.5,roughness:.2});
const garageWarmMat = new THREE.MeshStandardMaterial({color:0xffd7b0,emissive:0xffa85c,emissiveIntensity:2.1});
const wallLeft=bar(.24,5.6,15,garageWallMat,-6.1,2.8,1.4,garage);
const wallRight=bar(.24,5.6,15,garageWallMat,6.1,2.8,1.4,garage);
bar(12.2,5.6,.24,garageWallMat,0,2.8,8.65,garage);
bar(12.2,.22,15,garageWallMat,0,5.55,1.4,garage);
// Smooth dark wall panels with narrow vertical reveals, not a bulky garage shutter.
for(let x=-5.3;x<=5.31;x+=1.06){
  bar(.018,4.95,.025,garageTrimMat,x,2.75,8.51,garage);
}
for(const side of [-1,1]){
  for(let z=-4.8;z<=7.6;z+=2.5){
    bar(.025,4.95,.025,garageTrimMat,side*5.96,2.75,z,garage);
  }
  bar(.035,.045,12.8,garageTrimMat,side*5.94,.42,1.35,garage);
}
// Large crisp rectangular LED ceiling grid, the dominant visual feature from the reference.
for(let x=-4.65;x<=4.66;x+=1.55){
  bar(.075,.045,10.6,garageLedMat,x,5.39,1.1,garage);
}
for(let z=-4.2;z<=6.41;z+=1.52){
  bar(9.35,.045,.075,garageLedMat,0,5.39,z,garage);
}
// A few soft wall wash lights create depth without clutter.
for(const x of [-4.6,-2.3,0,2.3,4.6]){
  const wallWash=new THREE.SpotLight(0xd5e7ff,22,11,Math.PI/5,.8);
  wallWash.position.set(x,4.85,5.8);
  wallWash.target.position.set(x,1.4,8.35);
  garage.add(wallWash,wallWash.target);
}
const garageFill=new THREE.PointLight(0xb9d8ff,34,22);
garageFill.position.set(0,4.25,1.1);garage.add(garageFill);
const warmEdge=new THREE.PointLight(0xffb879,8,14);
warmEdge.position.set(-5.3,2.1,-1.5);garage.add(warmEdge);
// Keep the door controller reference but leave the entrance open, as in the reference studio.
const shutter = new THREE.Group(); garage.add(shutter); shutter.visible=false;
// The reference is a single open detailing bay, so remove the old multi-bay frames and PDR gantry.
const pdrRig = new THREE.Group(); scene.add(pdrRig); pdrRig.position.x=0;
const pdrMat = new THREE.MeshStandardMaterial({color:0xf0f7ff,emissive:0xa8d9ff,emissiveIntensity:0,roughness:.25});
for(const x of [-2.8,2.8]){
  bar(.045,3.1,.045,pdrMat,x,1.55,-.2,pdrRig);
  bar(.045,3.1,.045,pdrMat,x,1.55,2.4,pdrRig);
}
for(const z of [-.2,2.4]) bar(5.6,.045,.045,pdrMat,0,3.1,z,pdrRig);
const pdrSpotA = new THREE.SpotLight(0xd8edff,0,18,Math.PI/5,.55);
pdrSpotA.position.set(3.5,5,5);pdrSpotA.target.position.set(0,0,0);scene.add(pdrSpotA,pdrSpotA.target);
const pdrSpotB = new THREE.SpotLight(0xffe2bd,0,18,Math.PI/5,.55);
pdrSpotB.position.set(-3.5,5,-4);pdrSpotB.target.position.set(0,0,0);scene.add(pdrSpotB,pdrSpotB.target);
 // Cinematic polishing technician: articulated silhouette, moving arms and orbital polisher.
 const technician = new THREE.Group(); scene.add(technician); technician.position.set(-2.15,0,-1.75); technician.visible=false;
 const suitMat=new THREE.MeshStandardMaterial({color:0x111820,roughness:.82});
 const gloveMat=new THREE.MeshStandardMaterial({color:0x202a33,roughness:.7});
 const skinMat=new THREE.MeshStandardMaterial({color:0x8d7868,roughness:.8});
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.62,5,10),suitMat);torso.position.set(0,1.18,0);torso.rotation.z=-.22;technician.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.17,18,14),skinMat);head.position.set(.12,1.72,-.02);technician.add(head);
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.18,18,10,0,Math.PI*2,0,Math.PI/2),suitMat);cap.position.set(.12,1.79,-.02);technician.add(cap);
 const legGeo=new THREE.CylinderGeometry(.095,.12,.78,10);
 for(const x of [-.14,.14]){const leg=new THREE.Mesh(legGeo,suitMat);leg.position.set(x,.42,.02);leg.rotation.z=x*.35;technician.add(leg);}
 function limb(a,b,r,mat,parent){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=new THREE.Vector3().subVectors(B,A);const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.78,r,d.length(),10),mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());parent.add(m);return m;}
 const upperArmA=limb([-.12,1.43,0],[-.48,1.2,-.32],.09,suitMat,technician);
 const foreArmA=limb([-.48,1.2,-.32],[-.82,1.12,-.72],.07,suitMat,technician);
 const upperArmB=limb([.18,1.42,0],[-.12,1.18,-.35],.09,suitMat,technician);
 const foreArmB=limb([-.12,1.18,-.35],[-.58,1.12,-.75],.07,suitMat,technician);
 const hand=new THREE.Mesh(new THREE.SphereGeometry(.085,12,10),gloveMat);hand.position.set(-.6,1.1,-.76);technician.add(hand);
 const polisher=new THREE.Group();polisher.position.set(-.65,1.04,-.82);technician.add(polisher);
 const polisherBody=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,.24,18),new THREE.MeshStandardMaterial({color:0x333e49,metalness:.65,roughness:.35}));polisherBody.rotation.x=Math.PI/2;polisher.add(polisherBody);
 const pad=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.055,24),new THREE.MeshStandardMaterial({color:0x202a32,roughness:.9}));pad.rotation.x=Math.PI/2;pad.position.z=-.15;polisher.add(pad);
 // Night-time reveal beyond the open studio entrance.
 const exterior=new THREE.Group();scene.add(exterior);
 const streetMat=new THREE.MeshStandardMaterial({color:0x070b10,metalness:.5,roughness:.16});
 for(const x of [-10,-6,6,10]){
   const pole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,5.2,10),darkMetal);pole.position.set(x,2.6,-12);exterior.add(pole);
   const arm=new THREE.Mesh(new THREE.BoxGeometry(1.2,.06,.06),darkMetal);arm.position.set(x+(x<0?.5:-.5),5.05,-12);exterior.add(arm);
   const lamp=new THREE.PointLight(0xffc98c,0,18);lamp.position.set(x+(x<0?.9:-.9),4.85,-12);exterior.add(lamp);
   const bulb=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),new THREE.MeshBasicMaterial({color:0xffd5a0}));bulb.position.copy(lamp.position);exterior.add(bulb);
 }


const car=new THREE.Group();scene.add(car);
const paint=new THREE.MeshPhysicalMaterial({color:0x151d27,metalness:.9,roughness:.2,clearcoat:1,clearcoatRoughness:.08});
const glass=new THREE.MeshPhysicalMaterial({color:0x07131e,metalness:.4,roughness:.08,transparent:true,opacity:.96});
const chrome=new THREE.MeshStandardMaterial({color:0xaab8c2,metalness:1,roughness:.2});
const rubber=new THREE.MeshStandardMaterial({color:0x050608,roughness:.85});
function shell(points,depth,mat,y){const s=new THREE.Shape();s.moveTo(points[0][0],points[0][1]);points.slice(1).forEach(p=>s.lineTo(p[0],p[1]));s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.06,bevelThickness:.06});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mat);m.position.y=y;m.castShadow=true;m.receiveShadow=true;car.add(m);}
shell([[-1,-2.35],[-1.25,-1.6],[-1.2,1.55],[-.82,2.2],[.82,2.2],[1.2,1.55],[1.25,-1.6],[1,-2.35]],.58,paint,.62);
shell([[-.87,-1.3],[-.68,-.72],[-.53,.95],[-.78,1.48],[.78,1.48],[.53,.95],[.68,-.72],[.87,-1.3]],.11,glass,1.18);
const roof=new THREE.Mesh(new THREE.BoxGeometry(1.5,.13,1.55),paint);roof.position.set(0,1.7,.08);car.add(roof);
for(const x of [-1,1])for(const z of [-1.42,1.42]){const w=new THREE.Group();w.position.set(x*1.2,.57,z);w.rotation.z=Math.PI/2;car.add(w);const tire=new THREE.Mesh(new THREE.CylinderGeometry(.51,.51,.28,40),rubber);tire.castShadow=true;w.add(tire);const rim=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,.3,32),chrome);w.add(rim);for(let n=0;n<10;n++){const spoke=new THREE.Mesh(new THREE.BoxGeometry(.035,.025,.55),chrome);spoke.position.y=.14;spoke.rotation.y=n*Math.PI/5;w.add(spoke);}}
const lampMat=new THREE.MeshStandardMaterial({color:0xe5f4ff,emissive:0x9acfff,emissiveIntensity:2});
for(const x of [-.72,.72]){const l=new THREE.Mesh(new THREE.BoxGeometry(.42,.07,.07),lampMat);l.position.set(x,.98,-2.3);car.add(l);}
const tailMat=new THREE.MeshStandardMaterial({color:0xff2037,emissive:0xff001e,emissiveIntensity:2});
for(const x of [-.72,.72]){const l=new THREE.Mesh(new THREE.BoxGeometry(.46,.07,.07),tailMat);l.position.set(x,.98,2.25);car.add(l);}
const glow=new THREE.PointLight(0x70a9d8,9,7);glow.position.set(0,.4,0);car.add(glow);
const reflection=new THREE.Mesh(new THREE.PlaneGeometry(3.8,5.3),new THREE.MeshBasicMaterial({color:0x9bbbd0,transparent:true,opacity:.09,side:THREE.DoubleSide}));reflection.rotation.x=-Math.PI/2;reflection.position.y=.005;scene.add(reflection);
// Load the user's BMW G90 model directly from the ZIP in the public repository.
const realCar = new THREE.Group();
scene.add(realCar);
const foamMaterial = new THREE.MeshPhysicalMaterial({
  color:0xf4f8fb, metalness:0, roughness:.29, clearcoat:.5,
  clearcoatRoughness:.16, transparent:true, opacity:1, depthWrite:false,
  side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:-1
});
foamMaterial.onBeforeCompile = shader => {
  shader.uniforms.uFoamCoverage = {value:0};
  shader.uniforms.uFoamVisibility = {value:0};
  shader.uniforms.uFoamMinZ = {value:0};
  shader.uniforms.uFoamLengthZ = {value:4.9};
  shader.uniforms.uFoamTime = {value:0};
  foamMaterial.userData.foamShader = shader;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vFoamWorld;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFoamWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
varying vec3 vFoamWorld;
uniform float uFoamCoverage;
uniform float uFoamVisibility;
uniform float uFoamMinZ;
uniform float uFoamLengthZ;
uniform float uFoamTime;
float foamHash(vec3 p){
  p = fract(p * 0.3183099 + vec3(0.1,0.2,0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float foamNoise(vec3 p){
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(mix(foamHash(i),foamHash(i+vec3(1,0,0)),f.x),
                 mix(foamHash(i+vec3(0,1,0)),foamHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(foamHash(i+vec3(0,0,1)),foamHash(i+vec3(1,0,1)),f.x),
                 mix(foamHash(i+vec3(0,1,1)),foamHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`)
    .replace('#include <alphamap_fragment>', `#include <alphamap_fragment>
vec3 foamCoord = vFoamWorld * vec3(15.0, 20.0, 15.0);
float broadFoam = foamNoise(foamCoord * 0.13 + vec3(0.0, uFoamTime * 0.018, 0.0));
float fineFoam = foamNoise(foamCoord * 0.82 + vec3(uFoamTime * 0.022, 0.0, 0.0));
float foamVariation = clamp(broadFoam * 0.62 + fineFoam * 0.38, 0.0, 1.0);
// One continuous wash front moves from the measured front end (-Z) to the rear (+Z).
float alongCar = clamp((vFoamWorld.z - uFoamMinZ) / max(uFoamLengthZ, 0.001), 0.0, 1.0);
float coverageMask = 1.0 - smoothstep(uFoamCoverage - 0.012, uFoamCoverage + 0.012, alongCar);
vec3 bubbleCell = floor(foamCoord * 1.15);
vec3 bubbleLocal = fract(foamCoord * 1.15) - 0.5;
float bubbleRadius = 0.13 + foamHash(bubbleCell) * 0.15;
float bubbleDistance = length(bubbleLocal);
float bubbleRing = 1.0 - smoothstep(0.012, 0.045, abs(bubbleDistance - bubbleRadius));
float tinyPores = foamNoise(foamCoord * 3.6);
float foamBody = 0.90 + foamVariation * 0.07 + tinyPores * 0.03;
float foamAlpha = coverageMask * uFoamVisibility * foamBody;
diffuseColor.a *= foamAlpha;
diffuseColor.rgb = mix(vec3(0.72,0.80,0.86), vec3(0.98,0.99,1.0), clamp(0.42 + fineFoam * 0.34 + bubbleRing * 0.24, 0.0, 1.0));`);
};
let foamCoat = null;
let fittedFoamMinZ = 0;
// Separate wheel meshes are collected from the imported BMW so they can roll with the car.
const animatedWheels = [];
let previousCarZ = null;
const BMW_ARCHIVE_URL = 'https://raw.githubusercontent.com/92cjzmdfch-lang/detailing-studio-demo/main/ssets/assets/bmw_g90_m5.glb.zip';
const BMW_CACHE_KEY = 'noir-bmw-g90-glb-v1';
function openModelCache(){
  return new Promise((resolve,reject)=>{
    if(!('indexedDB' in window)){reject(new Error('IndexedDB unavailable'));return;}
    const request=indexedDB.open('noir-model-cache',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('models');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
async function readCachedBMW(){
  const db=await openModelCache();
  return new Promise((resolve,reject)=>{
    const request=db.transaction('models','readonly').objectStore('models').get(BMW_CACHE_KEY);
    request.onsuccess=()=>{db.close();resolve(request.result||null);};
    request.onerror=()=>{db.close();reject(request.error);};
  });
}
async function saveCachedBMW(binary){
  const db=await openModelCache();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('models','readwrite');
    tx.objectStore('models').put(binary,BMW_CACHE_KEY);
    tx.oncomplete=()=>{db.close();resolve();};
    tx.onerror=()=>{db.close();reject(tx.error);};
  });
}
async function getBMWBinary(){
  try{
    const cached=await readCachedBMW();
    if(cached) return cached;
  }catch(error){console.info('BMW local cache unavailable; downloading model.',error);}
  const response=await fetch(BMW_ARCHIVE_URL);
  if(!response.ok) throw new Error('BMW archive request failed: '+response.status);
  const archive=await JSZip.loadAsync(await response.arrayBuffer());
  const entry=Object.values(archive.files).find(file=>!file.dir&&file.name.toLowerCase().endsWith('.glb'));
  if(!entry) throw new Error('No .glb model found inside BMW archive');
  const binary=await entry.async('arraybuffer');
  try{await saveCachedBMW(binary);}catch(error){console.info('Could not save BMW to local cache.',error);}
  return binary;
}
async function loadRealBMW(){
  try{
    const binary = await getBMWBinary();
    const loader = new GLTFLoader();
    loader.parse(binary,'',gltf=>{
      const model = gltf.scene;
      model.updateMatrixWorld(true);
      const bounds = new THREE.Box3().setFromObject(model);
      const dimensions = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const horizontalSize = Math.max(dimensions.x,dimensions.z);
      if(!horizontalSize) throw new Error('BMW model has invalid dimensions');
      const scale = 4.8 / horizontalSize;
      model.scale.setScalar(scale);
      model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
      model.updateMatrixWorld(true);
      const fittedBounds = new THREE.Box3().setFromObject(model);
      const foamShader = foamMaterial.userData.foamShader;
      if(foamShader){
        fittedFoamMinZ = fittedBounds.min.z;
        foamShader.uniforms.uFoamMinZ.value = fittedFoamMinZ;
        foamShader.uniforms.uFoamLengthZ.value = Math.max(fittedBounds.max.z-fittedBounds.min.z,0.001);
      }
      model.traverse(object=>{
        if(object.isMesh){
          object.castShadow=true;
          object.receiveShadow=true;
          if(object.material){
            const materials=Array.isArray(object.material)?object.material:[object.material];
            materials.forEach(material=>{
              if('envMapIntensity' in material) material.envMapIntensity=1.35;
              material.needsUpdate=true;
            });
          }
        }
      });
      realCar.add(model);
      // A second, slightly expanded copy of the same BMW creates a real surface foam layer.
      foamCoat = model.clone(true);
      foamCoat.scale.multiplyScalar(1.0025);
      foamCoat.traverse(object=>{
        if(object.isMesh){
          object.material = Array.isArray(object.material)
            ? object.material.map(()=>foamMaterial)
            : foamMaterial;
          object.castShadow=false;
          object.receiveShadow=false;
        }
      });
      realCar.add(foamCoat);
      // Spin real wheel/tire meshes in both the car and its temporary foam overlay.
      const collectWheels = root => root.traverse(object=>{
        if(object.isMesh && /wheel|tire|tyre/i.test(object.name)){
          animatedWheels.push({object,lastRotation:object.rotation.x});
        }
      });
      collectWheels(model);
      collectWheels(foamCoat);
      console.info('BMW animated wheel meshes:',animatedWheels.length);
      car.visible=false;
      console.info('BMW G90 3D model loaded');
    },error=>console.error('BMW model parse error:',error));
  }catch(error){
    console.error('BMW model load failed; keeping the procedural fallback.',error);
  }
}
loadRealBMW();

const count=500,arr=new Float32Array(count*3);for(let i=0;i<count;i++){arr[i*3]=(Math.random()-.5)*6;arr[i*3+1]=Math.random()*4;arr[i*3+2]=(Math.random()-.5)*7;}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(arr,3));const spray=new THREE.Points(pg,new THREE.PointsMaterial({color:0xc8e5f5,size:.035,transparent:true,opacity:0,depthWrite:false}));scene.add(spray);
let progress=0;window.NOIR3D={setProgress(v){progress=THREE.MathUtils.clamp(v,0,1);}};
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}}
new ResizeObserver(resize).observe(canvas);window.addEventListener('resize',resize);resize();
const clock=new THREE.Clock();
function smooth(a,b,x){const q=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return q*q*(3-2*q);}
function loop(){requestAnimationFrame(loop);const t=clock.getElapsedTime();
  // Fixed interior camera. After washing the BMW turns around, reverses out,
  // pauses outside, then drives forward back through the portal into the PDR bay.
  // Seven scroll chapters: arrival, inspection, foam, rinse, polishing, inspection, night reveal.
  const arrival = smooth(0,.13,progress);
  const exit = smooth(.88,1,progress);
  let carZ = THREE.MathUtils.lerp(3.4,-1.9,arrival);
  if(progress>.88) carZ=THREE.MathUtils.lerp(-1.9,-10.5,exit);
  const polishOn = smooth(.56,.63,progress) * (1-smooth(.78,.84,progress));
  technician.visible=polishOn>.01;
  technician.position.x=-2.15 + Math.sin(t*1.1)*.025;
  technician.rotation.y=.08+Math.sin(t*1.4)*.04;
  upperArmA.rotation.z=Math.sin(t*3.2)*.035;
  foreArmA.rotation.z=Math.sin(t*3.2+.5)*.045;
  upperArmB.rotation.z=Math.sin(t*3.2+.3)*.03;
  foreArmB.rotation.z=Math.sin(t*3.2+.8)*.04;
  polisher.rotation.z=Math.sin(t*7.5)*.035;
  pad.rotation.z=t*8;
  // The camera makes a slow three-quarter orbit, then follows the final night exit.
  const orbit = smooth(.12,.82,progress);
  const camAngle = -.48 + orbit*.42;
  const followZ = progress>.88 ? THREE.MathUtils.lerp(-2.1,-8.4,exit) : -1.9;
  camera.position.set(Math.sin(camAngle)*8.8,2.85,followZ+Math.cos(camAngle)*8.8);
  camera.lookAt(0,.9,progress>.88?carZ: -1.9);
  camera.fov=42;camera.updateProjectionMatrix();
  const carHeading = progress>.88 ? 0 : 0;
  car.rotation.y=carHeading;
  car.position.set(0,.015+Math.sin(t*1.4)*.009,carZ);
  realCar.rotation.y=carHeading;
  realCar.position.set(0,car.position.y,carZ);
  const travel = previousCarZ === null ? 0 : carZ - previousCarZ;
  if(animatedWheels.length){
    for(const wheel of animatedWheels) wheel.object.rotation.x += travel / 0.36;
  }
  previousCarZ = carZ;
  const travelPhase = Math.min(1,Math.abs(travel)*2);
  realCar.rotation.z = Math.sin(t*2.2)*.0015 + travelPhase*.002;
  // Entrance and exterior lights rise for the final reveal.
  exterior.visible=progress>.86;
  exterior.traverse(o=>{if(o.isPointLight)o.intensity=85*exit;});
  const foamShaderForOffset = foamMaterial.userData.foamShader;
  if(foamShaderForOffset){
    foamShaderForOffset.uniforms.uFoamMinZ.value = fittedFoamMinZ + carZ;
  }
  paint.roughness=.23-progress*.11;glow.intensity=7+progress*8;
  // Moving light sweep across the ceiling and subtle studio ambience.
  ceiling.rotation.y=Math.sin(t*.18)*.045;
  portalGlow.intensity=14+Math.sin(t*.8)*4;
  warmGlow.intensity=9+Math.sin(t*.65+1.5)*3;
  // Foam is applied progressively from the front bumper toward the rear bumper.
  // It remains on the body briefly, then fades away during the rinse stage.
  const foamCoverage = smooth(.36,.57,progress);
  const foamVisibility = smooth(.35,.37,progress) * (1-smooth(.57,.67,progress));
  const foamShader = foamMaterial.userData.foamShader;
  if(foamShader){
    foamShader.uniforms.uFoamCoverage.value = foamCoverage;
    foamShader.uniforms.uFoamVisibility.value = foamVisibility;
    foamShader.uniforms.uFoamTime.value = t;
  }
  // Water mist is limited to the wash bay; PDR inspection lighting comes on in bay three.
  spray.material.opacity = .52 * smooth(.57,.62,progress) * (1-smooth(.68,.73,progress));
  const pdrOn = smooth(.92,.985,progress);
  pdrRig.visible = pdrOn > .01;
  pdrMat.emissiveIntensity = 3.8*pdrOn;
  pdrSpotA.intensity = 85*pdrOn;
  pdrSpotB.intensity = 65*pdrOn;
  for(let i=0;i<count;i++){
    arr[i*3+1]-=.012;
    arr[i*3]+=Math.sin(t*.7+i)*.0008;
    if(arr[i*3+1]<0){arr[i*3+1]=3.8;arr[i*3]=(Math.random()-.5)*7;}
  }
  pg.attributes.position.needsUpdate=true;
  reflection.position.z=carZ;
  reflection.material.opacity=.07+Math.sin(t*1.8)*.02;
  renderer.render(scene,camera);
}
loop();
