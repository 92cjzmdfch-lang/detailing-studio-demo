(() => {
const scenes=[
 {phase:"01 / ПЕРВЫЙ ЭТАП",kicker:"01 — БЕРЕЖНАЯ МОЙКА",title:"Чистота<br><em>с самого начала.</em>",text:"Удаляем дорожную плёнку и поверхностные загрязнения, чтобы подготовить кузов к точной диагностике. Никакой спешки — только деликатный подход.",label:"ПРЕДВАРИТЕЛЬНАЯ МОЙКА"},
 {phase:"02 / ДИАГНОСТИКА ПОКРЫТИЯ",kicker:"02 — ТОЧНОСТЬ И КОНТРОЛЬ",title:"Сначала анализ.<br><em>Затем результат.</em>",text:"Измеряем толщину лакокрасочного покрытия и оцениваем состояние поверхности. Так мы выбираем подходящий способ коррекции для каждого участка.",label:"ДИАГНОСТИКА И ПОДГОТОВКА"},
 {phase:"03 / КОРРЕКЦИЯ ЛАКА",kicker:"03 — РАБОТА МАСТЕРОВ",title:"Выверенное<br><em>движение.</em>",text:"Аккуратная машинная полировка помогает уменьшить видимость мелких дефектов и вернуть лаку чистоту отражения.",label:"ДЕЛИКАТНАЯ ПОЛИРОВКА"},
 {phase:"04 / ФИНИШНАЯ ОБРАБОТКА",kicker:"04 — ГЛУБИНА БЛЕСКА",title:"Глубокий блеск.<br><em>Чистое отражение.</em>",text:"Последовательно доводим поверхность, уделяя внимание равномерности блеска и внешнему виду каждой панели.",label:"ФИНИШНАЯ ПОЛИРОВКА"},
 {phase:"05 / КОНТРОЛЬ КАЧЕСТВА",kicker:"05 — ПРОВЕРКА ПОД СВЕТОМ",title:"Ни одна деталь<br><em>не останется без внимания.</em>",text:"Проверяем результат при направленном освещении, чтобы оценить качество обработки под разными углами.",label:"ФИНАЛЬНАЯ ПРОВЕРКА"},
 {phase:"06 / РЕЗУЛЬТАТ NOIR",kicker:"06 — АВТОМОБИЛЬ ГОТОВ",title:"Совершенство,<br><em>которое заметно.</em>",text:"Финальный осмотр завершён. Автомобиль готов вернуться на дорогу — чистый, ухоженный и с выразительным блеском.",label:"РЕЗУЛЬТАТ NOIR"}
];

const $=s=>document.querySelector(s);
const processVideos=[$("#process-video"),$("#process-video-next")].filter(Boolean);
const processClips=[
 {scene:0,src:"https://www.pexels.com/download/video/6872065/"},
 {scene:1,src:"https://www.pexels.com/download/video/6158137/"},
 {scene:2,src:"https://www.pexels.com/download/video/6159183/"},
 {scene:3,src:"https://www.pexels.com/download/video/6158135/"},
 {scene:4,src:"https://www.pexels.com/download/video/6157979/"}
];
let activeClipScene=-1;
let activeVideoIndex=0;
let pendingClipScene=-1;
function activateLoadedVideo(video,index,scene){
 if(pendingClipScene!==scene||video.dataset.scene!==String(scene))return;
 video.classList.add("is-active");
 const previous=processVideos[activeVideoIndex];
 activeVideoIndex=index;
 activeClipScene=scene;
 pendingClipScene=-1;
 const play=video.play();
 if(play&&typeof play.catch==="function")play.catch(()=>{});
 if(previous&&previous!==video){
  window.setTimeout(()=>{
   previous.classList.remove("is-active");
   previous.pause();
  },450);
 }
}
function setupProcessVideo(video,index){
 if(!video)return;
 video.addEventListener("loadeddata",()=>activateLoadedVideo(video,index,Number(video.dataset.scene)));
 video.addEventListener("canplay",()=>activateLoadedVideo(video,index,Number(video.dataset.scene)));
 video.addEventListener("error",()=>{
  if(video.dataset.retry!=="1"&&video.dataset.scene===String(pendingClipScene)){
   video.dataset.retry="1";
   const base=video.dataset.baseSrc||video.src;
   video.src=base+(base.includes("?")?"&":"?")+"retry=1";
   video.load();
  }
  // Keep the last successfully loaded clip visible if the next source fails.
 });
 video.addEventListener("ended",()=>{if(video.loop)video.play().catch(()=>{});});
}
processVideos.forEach(setupProcessVideo);
function syncProcessVideo(progress,index){
 if(!processVideos.length)return;
 const clip=processClips.find(item=>item.scene===index);
 if(!clip){
  pendingClipScene=-1;
  processVideos.forEach((video,i)=>{
   if(i!==activeVideoIndex){video.pause();video.classList.remove("is-active");}
  });
  const active=processVideos[activeVideoIndex];
  if(active){active.classList.remove("is-active");active.pause();}
  activeClipScene=-1;
  return;
 }
 if(index===activeClipScene||index===pendingClipScene)return;
 const targetIndex=1-activeVideoIndex;
 const target=processVideos[targetIndex];
 if(!target)return;
 pendingClipScene=index;
 target.pause();
 target.classList.remove("is-active");
 target.dataset.scene=String(index);
 target.dataset.retry="0";
 target.dataset.baseSrc=clip.src;
 target.src=clip.src;
 target.loop=true;
 target.muted=true;
 target.playsInline=true;
 target.load();
}
const refs={number:$("#step-number"),kicker:$("#step-kicker"),title:$("#step-title"),text:$("#step-text"),label:$("#step-label"),phase:$("#scene-phase"),fill:$("#progress-fill")};
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
let current=-1,queued=-1;
function render(p){
 latestProgress=Math.max(0,Math.min(.999999,p));
 const progress=Math.max(0,Math.min(.999999,p));
 const index=Math.min(scenes.length-1,Math.floor(progress*scenes.length));
 window.NOIR3D?.setProgress(progress);
 syncProcessVideo(progress,index);
 refs.fill.style.width=(progress*100)+"%";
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