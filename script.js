(() => {
  const steps = [
    {kicker:"01 — DIAGNOSTICS",title:"Точная<br><em>диагностика.</em>",text:"Начинаем с детального осмотра лакокрасочного покрытия и подбираем идеальный сценарий ухода.",label:"ОСМОТР"},
    {kicker:"02 — DEEP CLEAN",title:"Идеальная<br><em>чистота.</em>",text:"Удаляем загрязнения деликатно и тщательно — готовим поверхность к дальнейшей работе.",label:"МОЙКА"},
    {kicker:"03 — PAINT CORRECTION",title:"Глубина<br><em>и сияние.</em>",text:"Работаем с лаком, возвращая покрытию ровное отражение и насыщенность цвета.",label:"ПОЛИРОВКА"},
    {kicker:"04 — SURFACE PROTECTION",title:"Надёжная<br><em>защита.</em>",text:"Наносим защитные составы и плёнку, чтобы сохранить идеальный результат надолго.",label:"ЗАЩИТА"},
    {kicker:"05 — THE FINAL LOOK",title:"Совершенство<br><em>в деталях.</em>",text:"Финальная проверка под профессиональным светом. Автомобиль готов к дороге.",label:"РЕЗУЛЬТАТ"}
  ];
  const number = document.querySelector("#step-number");
  const kicker = document.querySelector("#step-kicker");
  const title = document.querySelector("#step-title");
  const text = document.querySelector("#step-text");
  const label = document.querySelector("#step-label");
  const car = document.querySelector(".stage-car");
  const carWrap = document.querySelector(".stage-car-wrap");
  const foam = document.querySelector(".foam");
  const shine = document.querySelector(".shine");
  const stage = document.querySelector(".story-stage");
  if (!window.gsap || !window.ScrollTrigger) {
    document.body.classList.add("no-gsap");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const story = gsap.timeline({
    scrollTrigger: {
      trigger: ".story",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.15,
      pin: stage,
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  });

  story.to(carWrap,{x:"-3%",y:"-2%",scale:1.03,rotate:-1,duration:1,ease:"none"},0)
    .to(foam,{opacity:.85,duration:.8,ease:"none"},.65)
    .to(carWrap,{x:"4%",y:"1%",scale:1.08,rotate:1,duration:1,ease:"none"},1)
    .to(foam,{opacity:0,duration:.5,ease:"none"},1.4)
    .to(shine,{x:"120%",duration:1,ease:"none"},2.1)
    .to(carWrap,{x:"-2%",y:"-1%",scale:1.12,rotate:0,duration:1,ease:"none"},3)
    .to(carWrap,{x:"2%",y:"2%",scale:1.02,duration:1,ease:"none"},4);

  let current = -1;
  const updateStep = () => {
    const progress = story.scrollTrigger ? story.scrollTrigger.progress : 0;
    const next = Math.min(4,Math.floor(progress * 5));
    if(next === current) return;
    current = next;
    const item = steps[next];
    gsap.to([kicker,title,text,label,number],{autoAlpha:0,y:8,duration:.16,onComplete:()=>{
      kicker.textContent=item.kicker;
      title.innerHTML=item.title;
      text.textContent=item.text;
      label.textContent=item.label;
      number.textContent=String(next+1).padStart(2,"0");
      gsap.to([kicker,title,text,label,number],{autoAlpha:1,y:0,duration:.28,stagger:.025});
    }});
    gsap.to(".stage-light",{opacity:1 + next*.035,duration:.3});
    gsap.to(car,{filter:next===1?"drop-shadow(0 25px 30px rgba(0,0,0,.65)) brightness(1.12)":"drop-shadow(0 25px 30px rgba(0,0,0,.65))",duration:.35});
  };
  ScrollTrigger.create({trigger:".story",start:"top top",end:"bottom bottom",onUpdate:updateStep});
  updateStep();
  gsap.from(".hero-copy > *",{y:25,autoAlpha:0,duration:1,stagger:.12,ease:"power2.out",delay:.2});
  gsap.from(".hero-car-image",{scale:1.08,autoAlpha:0,duration:1.4,ease:"power2.out",delay:.35});
  document.querySelector(".menu-toggle")?.addEventListener("click",()=>{
    const nav=document.querySelector(".topbar nav");
    const open=nav.style.display==="flex";
    Object.assign(nav.style,{display:open?"none":"flex",position:"absolute",top:"70px",left:"0",right:"0",padding:"24px 7vw",background:"#0b0f13",flexDirection:"column",gap:"22px"});
  });
  window.addEventListener("load",()=>ScrollTrigger.refresh());
})();