(() => {
  const steps = [
    {kicker:"01 — DIAGNOSTICS",title:"Точная<br><em>диагностика.</em>",text:"Начинаем с детального осмотра лакокрасочного покрытия и подбираем идеальный сценарий ухода.",label:"ОСМОТР"},
    {kicker:"02 — DEEP CLEAN",title:"Идеальная<br><em>чистота.</em>",text:"Удаляем загрязнения деликатно и тщательно — готовим поверхность к дальнейшей работе.",label:"МОЙКА"},
    {kicker:"03 — PAINT CORRECTION",title:"Глубина<br><em>и сияние.</em>",text:"Работаем с лаком, возвращая покрытию ровное отражение и насыщенность цвета.",label:"ПОЛИРОВКА"},
    {kicker:"04 — SURFACE PROTECTION",title:"Надёжная<br><em>защита.</em>",text:"Наносим защитные составы и плёнку, чтобы сохранить идеальный результат надолго.",label:"ЗАЩИТА"},
    {kicker:"05 — THE FINAL LOOK",title:"Совершенство<br><em>в деталях.</em>",text:"Финальная проверка под профессиональным светом. Автомобиль готов к дороге.",label:"РЕЗУЛЬТАТ"}
  ];
  const frame = document.querySelector("#story-frame");
  const frameBase = "assets/frames/ScreenRecording_12-05-202602-41-27_1-ezgif-split/ezgif-frame-";
  const frameCount = 25;
  const number = document.querySelector("#step-number");
  const kicker = document.querySelector("#step-kicker");
  const title = document.querySelector("#step-title");
  const copy = document.querySelector("#step-text");
  const label = document.querySelector("#step-label");
  const stage = document.querySelector(".story-stage");
  if (!window.gsap || !window.ScrollTrigger) {
    document.body.classList.add("no-gsap");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = Array.from({length:frameCount},(_,i)=>{
    const img = new Image();
    img.src = frameBase + String(i+1).padStart(3,"0") + ".jpg";
    return img;
  });
  let currentStep = -1;
  let currentFrame = -1;
  const render = (progress) => {
    const frameIndex = Math.min(frameCount-1,Math.round(progress*(frameCount-1)));
    if(frameIndex !== currentFrame){
      currentFrame = frameIndex;
      frame.src = frames[frameIndex].src;
    }
    const nextStep = Math.min(4,Math.floor(progress*5));
    if(nextStep !== currentStep){
      currentStep = nextStep;
      const item = steps[nextStep];
      gsap.to([kicker,title,copy,label,number],{autoAlpha:0,y:7,duration:.14,onComplete:()=>{
        kicker.textContent=item.kicker;
        title.innerHTML=item.title;
        copy.textContent=item.text;
        label.textContent=item.label;
        number.textContent=String(nextStep+1).padStart(2,"0");
        gsap.to([kicker,title,copy,label,number],{autoAlpha:1,y:0,duration:.24,stagger:.02});
      }});
    }
  };
  if(!reduced){
    ScrollTrigger.create({
      trigger:".story",
      start:"top top",
      end:"bottom bottom",
      scrub:true,
      pin:stage,
      anticipatePin:1,
      invalidateOnRefresh:true,
      onUpdate:self=>render(self.progress),
      onRefresh:self=>render(self.progress)
    });
  }
  render(0);
  gsap.from(".hero-copy > *",{y:25,autoAlpha:0,duration:1,stagger:.12,ease:"power2.out",delay:.2});
  gsap.from(".hero-car-image",{scale:1.08,autoAlpha:0,duration:1.4,ease:"power2.out",delay:.35});
  document.querySelector(".menu-toggle")?.addEventListener("click",()=>{
    const nav=document.querySelector(".topbar nav");
    const open=nav.style.display==="flex";
    Object.assign(nav.style,{display:open?"none":"flex",position:"absolute",top:"70px",left:"0",right:"0",padding:"24px 7vw",background:"#0b0f13",flexDirection:"column",gap:"22px"});
  });
  window.addEventListener("load",()=>ScrollTrigger.refresh());
})();