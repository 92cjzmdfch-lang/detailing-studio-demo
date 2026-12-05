(() => {
const steps=[
{kicker:"01 — VEHICLE INSPECTION",title:"Знакомство<br><em>с автомобилем.</em>",text:"Осматриваем BMW, оцениваем состояние кузова и готовим поверхность к детейлинг-мойке.",label:"ОСМОТР"},
{kicker:"02 — FOAM APPLICATION",title:"Густая<br><em>активная пена.</em>",text:"Покрываем кузов плотным слоем пены: состав обволакивает поверхность и помогает бережно отделить загрязнения.",label:"НАНЕСЕНИЕ ПЕНЫ"},
{kicker:"03 — CAREFUL RINSE",title:"Чистота<br><em>под потоком воды.</em>",text:"Постепенно смываем пену вместе с загрязнениями. На кузове снова проявляется глубокий блеск.",label:"СМЫВКА"},
{kicker:"04 — PAINT FINISH",title:"Глубина<br><em>и отражения.</em>",text:"Переходим к финишному уходу: подчёркиваем блеск лакокрасочного покрытия и подготавливаем его к защите.",label:"ФИНИШНЫЙ УХОД"},
{kicker:"05 — THE FINAL LOOK",title:"Совершенство<br><em>в деталях.</em>",text:"Финальный осмотр под студийным светом. Чистый BMW готов — результат виден в каждом отражении.",label:"РЕЗУЛЬТАТ"}
];;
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