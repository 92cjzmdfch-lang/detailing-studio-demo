(() => {
const scenes=[
 {phase:"01 / THE FOAM WASH",kicker:"01 — DEEP CLEAN",title:"A clean start.<br><em>Every surface.</em>",text:"The BMW rests in a bed of rich foam and water. The detailing process begins.",label:"PRE-WASH"},
 {phase:"02 / THE FIRST DETAILER",kicker:"02 — PAINT CORRECTION",title:"Precision in<br><em>every pass.</em>",text:"One specialist leans over the bonnet, carefully working the paint with a professional polishing machine.",label:"SINGLE-MASTER POLISH"},
 {phase:"03 / TWO-MASTER FINISH",kicker:"03 — TWO SPECIALISTS",title:"Two sides.<br><em>One standard.</em>",text:"A second specialist joins from the opposite side. Both work across the bonnet in coordinated, controlled movements.",label:"DUAL-MASTER POLISH"},
 {phase:"04 / THE REVEAL",kicker:"04 — FINISH REVEAL",title:"Nothing left<br><em>to hide.</em>",text:"The specialists step away. The BMW stands alone beneath the geometric ceiling lights, reflected across the wet floor.",label:"PAINTWORK REVEAL"},
 {phase:"05 / FINAL INSPECTION",kicker:"05 — LIGHT CHECK",title:"The final<br><em>inspection.</em>",text:"A specialist returns with a handheld inspection light, checking the finish panel by panel.",label:"FINAL LIGHT CHECK"},
 {phase:"06 / THE DEPARTURE",kicker:"06 — NIGHT DRIVE",title:"Ready for<br><em>the road.</em>",text:"The studio opens to the night. The BMW rolls out onto the rain-soaked street.",label:"THE NOIR FINISH"}
];

const processVideo=$("#process-video");
const processClips=[
 {scene:0,src:"https://www.pexels.com/download/video/6872065/"},
 {scene:1,src:"https://www.pexels.com/download/video/6158137/"},
 {scene:2,src:"https://www.pexels.com/download/video/6159183/"},
 {scene:3,src:"https://www.pexels.com/download/video/6158135/"},
 {scene:4,src:"https://www.pexels.com/download/video/6157979/"}
];
let activeClipScene=-1;
let latestProgress=0;
function syncProcessVideo(progress,index){
 if(!processVideo)return;
 const clip=processClips.find(item=>item.scene===index);
 if(!clip){
  processVideo.classList.remove("is-active");
  processVideo.pause();
  activeClipScene=-1;
  return;
 }
 if(activeClipScene!==index){
  activeClipScene=index;
  processVideo.classList.remove("is-active");
  processVideo.pause();
  processVideo.src=clip.src;
  processVideo.load();
 }
 const localProgress=Math.max(0,Math.min(1,progress*scenes.length-index));
 if(Number.isFinite(processVideo.duration)&&processVideo.duration>0){
  const target=Math.min(processVideo.duration-.04,localProgress*processVideo.duration);
  if(Math.abs(processVideo.currentTime-target)>.075){
   try{processVideo.currentTime=target;}catch(_){}
  }
 }
}
if(processVideo){
 processVideo.addEventListener("loadedmetadata",()=>syncProcessVideo(latestProgress,Math.min(scenes.length-1,Math.floor(latestProgress*scenes.length))));
 processVideo.addEventListener("loadeddata",()=>{if(activeClipScene>=0)processVideo.classList.add("is-active");});
 processVideo.addEventListener("error",()=>processVideo.classList.remove("is-active"));
}

const $=s=>document.querySelector(s);
const refs={number:$("#step-number"),kicker:$("#step-kicker"),title:$("#step-title"),text:$("#step-text"),label:$("#step-label"),phase:$("#scene-phase"),fill:$("#progress-fill")};
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
let current=-1,queued=-1;
function render(p){
 latestProgress=Math.max(0,Math.min(.999999,p));
 const progress=Math.max(0,Math.min(.999999,p));
 window.NOIR3D?.setProgress(progress);
 syncProcessVideo(progress,index);
 refs.fill.style.width=(progress*100)+"%";
 const index=Math.min(scenes.length-1,Math.floor(progress*scenes.length));
 if(index===current||index===queued)return;
 queued=index;
 gsap.to([refs.number,refs.kicker,refs.title,refs.text,refs.label,refs.phase],{autoAlpha:0,y:8,duration:.14,onComplete(){
  current=index;queued=-1;const s=scenes[index];
  refs.number.textContent=String(index+1).padStart(2,"0");
  refs.kicker.textContent=s.kicker;refs.title.innerHTML=s.title;refs.text.textContent=s.text;
  refs.label.textContent=s.label;refs.phase.textContent=s.phase;
  gsap.to([refs.number,refs.kicker,refs.title,refs.text,refs.label,refs.phase],{autoAlpha:1,y:0,duration:.28,stagger:.02,ease:"power2.out"});
 }});
}
ScrollTrigger.create({trigger:".experience",start:"top top",end:"bottom bottom",scrub:true,invalidateOnRefresh:true,onUpdate:self=>render(self.progress),onRefresh:self=>render(self.progress)});
window.addEventListener("load",()=>{ScrollTrigger.refresh();render(0);});
render(0);
})();