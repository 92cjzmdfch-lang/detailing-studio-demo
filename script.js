(() => {
const steps=[
 {phase:"01 — ARRIVAL",kicker:"01 — ПРИЁМКА И ДИАГНОСТИКА",title:"Встречаем<br><em>совершенство.</em>",text:"BMW M5 прибывает в студию. Начинаем с внимательного осмотра автомобиля, фиксируем состояние кузова и покрытия.",label:"ПРИЁМКА АВТОМОБИЛЯ"},
 {phase:"02 — INSPECTION",kicker:"02 — ДЕТАЛЬНЫЙ ОСМОТР",title:"Каждая линия<br><em>имеет значение.</em>",text:"Направленный свет помогает увидеть особенности поверхности и определить точный план работ.",label:"ОСМОТР ПОД СВЕТОМ"},
 {phase:"03 — FOAM WASH",kicker:"03 — АКТИВНАЯ ПЕНА",title:"Мягкое очищение<br><em>всего кузова.</em>",text:"Густая активная пена равномерно покрывает автомобиль. Состав работает по всей поверхности, подготавливая её к следующему этапу.",label:"АКТИВНАЯ ПЕНА"},
 {phase:"04 — RINSE",kicker:"04 — БЕРЕЖНАЯ СМЫВКА",title:"Чистая поверхность<br><em>без компромиссов.</em>",text:"Пена и загрязнения смываются. Вода стекает с кузова, раскрывая чистую поверхность и глубокий цвет.",label:"СМЫВКА И СУШКА"},
 {phase:"05 — PAINT CORRECTION",kicker:"05 — ПОЛИРОВКА КУЗОВА",title:"Полировка убирает,<br><em>а не прячет.</em>",text:"Специалист работает с капотом и панелями кузова, постепенно возвращая лакокрасочному покрытию глубину и ровное отражение.",label:"ПОЛИРОВКА"},
 {phase:"06 — FINAL INSPECTION",kicker:"06 — КОНТРОЛЬ РЕЗУЛЬТАТА",title:"Безупречность<br><em>под точным светом.</em>",text:"Проверяем отражения на каждой панели и оцениваем результат под контрольными источниками света.",label:"ФИНАЛЬНЫЙ КОНТРОЛЬ"},
 {phase:"07 — THE REVEAL",kicker:"07 — ФИНАЛЬНЫЙ ВЫЕЗД",title:"Результат,<br><em>который говорит сам.</em>",text:"BMW покидает студию. Глубокий блеск кузова, яркие фары и отражения на мокром покрытии — финальный кадр NOIR.",label:"THE NOIR FINISH"}
];
const $=s=>document.querySelector(s);
const number=$("#step-number"),kicker=$("#step-kicker"),title=$("#step-title"),copy=$("#step-text"),label=$("#step-label"),phase=$("#scene-phase");
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
let current=-1;
function update(progress){
 const p=Math.max(0,Math.min(.99999,progress));
 window.NOIR3D?.setProgress(p);
 const next=Math.min(steps.length-1,Math.floor(p*steps.length));
 if(next===current)return;
 current=next;const item=steps[next];
 gsap.to([number,kicker,title,copy,label,phase],{autoAlpha:0,y:10,duration:.16,onComplete(){
  number.textContent=String(next+1).padStart(2,"0");
  kicker.textContent=item.kicker;title.innerHTML=item.title;copy.textContent=item.text;label.textContent=item.label;phase.textContent=item.phase;
  gsap.to([number,kicker,title,copy,label,phase],{autoAlpha:1,y:0,duration:.3,stagger:.025,ease:"power2.out"});
 }});
}
ScrollTrigger.create({trigger:".story",pin:".story-stage",pinSpacing:false,start:"top top",end:"bottom bottom",scrub:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)});
gsap.from(".hero-copy > *",{y:24,autoAlpha:0,duration:1,stagger:.12,ease:"power2.out",delay:.2});
gsap.from(".hero-image",{scale:1.08,autoAlpha:0,duration:1.5,ease:"power2.out",delay:.3});
document.querySelector(".menu-toggle")?.addEventListener("click",()=>{
 const nav=document.querySelector(".topbar nav"),open=nav.style.display==="flex";
 Object.assign(nav.style,{display:open?"none":"flex",position:"absolute",top:"70px",left:"0",right:"0",padding:"24px 7vw",background:"#090d12",flexDirection:"column",gap:"22px"});
});
window.addEventListener("load",()=>{ScrollTrigger.refresh();update(0);});
update(0);
})();