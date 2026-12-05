import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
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
const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshPhysicalMaterial({color:0x101820,metalness:.7,roughness:.18,clearcoat:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(40,50,0x526779,0x25333d);grid.position.y=-.02;grid.material.transparent=true;grid.material.opacity=.15;scene.add(grid);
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
const count=500,arr=new Float32Array(count*3);for(let i=0;i<count;i++){arr[i*3]=(Math.random()-.5)*6;arr[i*3+1]=Math.random()*4;arr[i*3+2]=(Math.random()-.5)*7;}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(arr,3));const spray=new THREE.Points(pg,new THREE.PointsMaterial({color:0xc8e5f5,size:.035,transparent:true,opacity:0,depthWrite:false}));scene.add(spray);
let progress=0;window.NOIR3D={setProgress(v){progress=THREE.MathUtils.clamp(v,0,1);}};
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}}
new ResizeObserver(resize).observe(canvas);window.addEventListener('resize',resize);resize();
const clock=new THREE.Clock();function loop(){requestAnimationFrame(loop);const t=clock.getElapsedTime();const a=-.7+progress*4.25,r=9.3;
camera.position.set(Math.sin(a)*r,2.6+Math.sin(progress*Math.PI)*.8,Math.cos(a)*r);camera.lookAt(0,.85,0);
car.rotation.y=.05+Math.sin(progress*6.28)*.025;car.position.y=.015+Math.sin(t*1.4)*.012;paint.roughness=.23-progress*.11;glow.intensity=7+progress*8;
spray.material.opacity=progress>.16&&progress<.43?.68:progress>.65?.18:0;
for(let i=0;i<count;i++){arr[i*3+1]-=.012;if(arr[i*3+1]<0){arr[i*3+1]=3.8;arr[i*3]=(Math.random()-.5)*6;}}pg.attributes.position.needsUpdate=true;
reflection.material.opacity=.07+Math.sin(t*1.8)*.02;renderer.render(scene,camera);}loop();
