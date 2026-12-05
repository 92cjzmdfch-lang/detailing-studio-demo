(() => {
const steps=[
{kicker:"01 — DIAGNOSTICS",title:"Точная<br><em>диагностика.</em>",text:"Детально изучаем состояние кузова и подбираем индивидуальный сценарий ухода.",label:"ОСМОТР"},
{kicker:"02 — DEEP CLEAN",title:"Идеальная<br><em>чистота.</em>",text:"Бережно удаляем загрязнения. Вода и пена раскрывают первый этап преображения.",label:"МОЙКА"},
{kicker:"03 — PAINT CORRECTION",title:"Глубина<br><em>и сияние.</em>",text:"Восстанавливаем лак и добиваемся глубокого зеркального отражения.",label:"ПОЛИРОВКА"},
{kicker:"04 — SURFACE PROTECTION",title:"Надёжная<br><em>защита.</em>",text:"Создаём прочный защитный слой с эффектом гладкой, сияющей поверхности.",label:"ЗАЩИТА"},
{kicker:"05 — THE FINAL LOOK",title:"Совершенство<br><em>в деталях.</em>",text:"Финальная проверка под студийным светом. Автомобиль готов.",label:"РЕЗУЛЬТАТ"}
];
const $=s=>document.querySelector(s);
const number=$("#step-number"),kicker=$("#step-kicker"),title=$("#step-title"),copy=$("#step-text"),label=$("#step-label");
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
let current=-1;
function update(progress){
 const p=Math.max(0,Math.min(.9999,progress));
 window.NOIR3D?.setProgress(p);
 const next=Math.min(4,Math.floor(p*5));
 if(next===current)return;current=next;const item=steps[next];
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