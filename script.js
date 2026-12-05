(() => {
const steps=[
 {kicker:"01 — ПРИЁМКА И ДИАГНОСТИКА",title:"Сначала<br><em>внимание к деталям.</em>",text:"BMW плавно заезжает в приёмочный бокс. Осматриваем кузов, фиксируем состояние покрытия и определяем необходимый комплекс работ. Стоимость согласовывается после диагностики.",label:"ОСМОТР И РАСЧЁТ"},
 {kicker:"02 — ДЕТЕЙЛИНГ-МОЙКА",title:"Чистота<br><em>от бампера до бампера.</em>",text:"Автомобиль переезжает в моечный бокс. Активная пена равномерно покрывает кузов сплошным движущимся фронтом, затем состав бережно смывается.",label:"ПЕНА И СМЫВКА"},
 {kicker:"03 — PDR И ФИНАЛЬНЫЙ КОНТРОЛЬ",title:"Идеальная форма<br><em>под точным светом.</em>",text:"Чистый автомобиль заезжает в инспекционный бокс. Включаются контрольные PDR-панели, а камера обходит кузов, чтобы показать линии, отражения и результат работы.",label:"PDR И ФИНАЛЬНЫЙ ОСМОТР"}
];
const $=s=>document.querySelector(s);
const number=$("#step-number"),kicker=$("#step-kicker"),title=$("#step-title"),copy=$("#step-text"),label=$("#step-label");
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
let current=-1;
function update(progress){
 const p=Math.max(0,Math.min(.9999,progress));
 window.NOIR3D?.setProgress(p);
 const next=Math.min(2,Math.floor(p*3));
 if(next===current)return;
 current=next;const item=steps[next];
 gsap.to([kicker,title,copy,label,number],{autoAlpha:0,y:8,duration:.14,onComplete(){
  kicker.textContent=item.kicker;title.innerHTML=item.title;copy.textContent=item.text;label.textContent=item.label;number.textContent=String(next+1).padStart(2,"0");
  gsap.to([kicker,title,copy,label,number],{autoAlpha:1,y:0,duration:.25,stagger:.02});
 }});
}
ScrollTrigger.create({trigger:".story",pin:".story-stage",pinSpacing:false,start:"top top",end:"bottom bottom",scrub:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)});
gsap.from(".hero-copy > *",{y:25,autoAlpha:0,duration:1,stagger:.12,ease:"power2.out",delay:.2});
gsap.from(".hero-car-image",{scale:1.08,autoAlpha:0,duration:1.4,ease:"power2.out",delay:.35});
document.querySelector(".menu-toggle")?.addEventListener("click",()=>{
 const nav=document.querySelector(".topbar nav"),open=nav.style.display==="flex";
 Object.assign(nav.style,{display:open?"none":"flex",position:"absolute",top:"70px",left:"0",right:"0",padding:"24px 7vw",background:"#0b0f13",flexDirection:"column",gap:"22px"});
});
window.addEventListener("load",()=>{ScrollTrigger.refresh();update(0);});
update(0);
})();