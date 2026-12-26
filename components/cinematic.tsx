"use client";

import {useEffect,useRef,useState} from "react";

const scenes=[
  {id:"top",label:"Introduction",color:[94,203,235],second:[176,130,250],mode:0},
  {id:"work",label:"Selected work",color:[84,170,255],second:[120,93,240],mode:1},
  {id:"about",label:"About",color:[232,176,113],second:[229,114,163],mode:2},
  {id:"skills",label:"Skills",color:[70,224,184],second:[104,150,255],mode:3},
  {id:"journey",label:"Education",color:[179,155,250],second:[83,183,238],mode:4},
  {id:"recognition",label:"Recognition",color:[255,193,110],second:[167,129,241],mode:5},
  {id:"gallery",label:"Photography",color:[232,133,121],second:[82,173,183],mode:6},
  {id:"contact",label:"Contact",color:[83,220,225],second:[175,134,255],mode:7},
];
type Scene=typeof scenes[number];
const rgba=(rgb:number[],a:number)=>`rgba(${rgb.join(",")},${Math.max(0,Math.min(1,a))})`;
const seed=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453123;return x-Math.floor(x)};
const clamp=(v:number)=>Math.min(1,Math.max(0,v));
const smooth=(v:number)=>v*v*(3-2*v);

export default function Cinematic(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const rootRef=useRef<HTMLDivElement>(null);
  const progressRef=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);

  useEffect(()=>{
    const canvas=canvasRef.current, root=rootRef.current;
    if(!canvas||!root)return;
    const ctx=canvas.getContext("2d",{alpha:true});
    if(!ctx)return;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    let width=0,height=0,dpr=1,frame=0,previous=0,selected=0,transitionStart=0,scroll=0,progress=0,raf=0,lastFrame=0;
    let mouseX=0,mouseY=0,pointerX=0,pointerY=0,light=document.documentElement.dataset.theme==="light";
    let sections:HTMLElement[]=[];
    const updateSize=()=>{
      width=window.innerWidth;height=window.innerHeight;
      dpr=Math.min(window.devicePixelRatio||1,width<760?1.25:1.6);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      canvas.style.width=width+"px";canvas.style.height=height+"px";
      ctx.setTransform(dpr,0,0,dpr,0,0);
      sections=scenes.map((s,i)=>document.getElementById(s.id)||document.querySelector<HTMLElement>(i===0?".hero":"main")!);
    };
    const updateScroll=()=>{
      scroll=window.scrollY;
      progress=clamp(scroll/Math.max(1,document.documentElement.scrollHeight-height));
      if(progressRef.current)progressRef.current.style.transform=`scaleX(${progress})`;
      let next=0;
      for(let i=1;i<sections.length;i++){
        if(sections[i]&&sections[i].getBoundingClientRect().top<height*.46)next=i;
      }
      if(next!==selected){previous=selected;selected=next;transitionStart=performance.now();setActive(next);root.dataset.scene=String(next)}
      if(reduce.matches)draw(performance.now(),true);
    };
    const pointer=(e:PointerEvent)=>{pointerX=(e.clientX/Math.max(width,1)-.5)*42;pointerY=(e.clientY/Math.max(height,1)-.5)*30};
    const themeObserver=new MutationObserver(()=>{light=document.documentElement.dataset.theme==="light";if(reduce.matches)draw(performance.now(),true)});
    themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    function drawScene(scene:Scene,alpha:number,t:number){
      if(!ctx||alpha<.005)return;
      const {color,second,mode}=scene;
      const mobile=width<760;
      const cx=width*(mobile?.77:.72)+mouseX*.6,cy=height*.42+mouseY*.5;
      const radius=Math.min(width,height)*(mobile?.58:.59);
      const strength=alpha*(light?.50:1);
      ctx.save();
      // Two soft pools of colored light keep the actual text dominant.
      const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.38);
      glow.addColorStop(0,rgba(color,.115*strength));
      glow.addColorStop(.4,rgba(second,.075*strength));
      glow.addColorStop(1,rgba(second,0));
      ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
      const glow2=ctx.createRadialGradient(width*.07,height*.84,0,width*.07,height*.84,radius);
      glow2.addColorStop(0,rgba(second,.09*strength));glow2.addColorStop(1,rgba(second,0));
      ctx.fillStyle=glow2;ctx.fillRect(0,0,width,height);
      const line=(a:number)=>{ctx.strokeStyle=rgba(color,a*strength);ctx.lineWidth=1};
      const points=mobile?48:92;
      // Every section uses its own visual language, not an identical particle wallpaper.
      if(mode===0||mode===3){
        const nodes=Array.from({length:points},(_,i)=>{
          const theta=2*Math.PI*seed(i+10)+t*.001*(mode===3?.12:.2);
          const z=(seed(i+400)-.5)*2;
          const r=radius*.78*Math.sqrt(1-z*z);
          return {x:cx+Math.cos(theta)*r, y:cy+Math.sin(theta)*r*.62+z*radius*.32, z};
        });
        for(let i=0;i<nodes.length;i++){
          const p=nodes[i];
          for(let j=i+1;j<nodes.length;j++){
            const q=nodes[j],dist=Math.hypot(p.x-q.x,p.y-q.y);
            if(dist<radius*.22&&Math.abs(p.z-q.z)<.47){
              ctx.strokeStyle=rgba(color,(1-dist/(radius*.22))*.28*strength);
              ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
            }
          }
          ctx.fillStyle=rgba(i%5===0?second:color,(.35+seed(i+88)*.4)*strength);
          ctx.beginPath();ctx.arc(p.x,p.y,i%7===0?2.5:1.25,0,Math.PI*2);ctx.fill();
        }
        for(let k=0;k<3;k++){
          ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.00007+k*.63);line(.13);
          ctx.beginPath();ctx.ellipse(0,0,radius*(.92+k*.07),radius*.28,0,0,Math.PI*2);ctx.stroke();ctx.restore();
        }
      }else if(mode===1){
        // Isometric architectural grid: a visual metaphor for engineered systems.
        const step=mobile?42:55, horizon=height*.31;
        for(let i=-12;i<=12;i++){
          const x=cx+i*step*.7;
          line(.16);ctx.beginPath();ctx.moveTo(x,horizon);ctx.lineTo(cx+i*step*3.6,height*1.1);ctx.stroke();
        }
        for(let j=0;j<14;j++){
          const shifted=(j+((t*.00042+scroll*.002)%1))/14;
          const y=horizon+Math.pow(shifted,2.25)*(height-horizon);
          line(.17);ctx.beginPath();ctx.moveTo(width*.09,y);ctx.lineTo(width*1.1,y);ctx.stroke();
        }
        for(let i=0;i<12;i++){
          const x=width*.37+seed(i+80)*width*.62,y=height*.22+seed(i+90)*height*.53;
          const bh=30+seed(i+55)*radius*.21;
          ctx.strokeStyle=rgba(i%3===0?second:color,.22*strength);ctx.strokeRect(x,y-bh,30+seed(i+31)*43,bh);
          ctx.fillStyle=rgba(color,.045*strength);ctx.fillRect(x,y-bh,30+seed(i+31)*43,bh);
        }
      }else if(mode===2||mode===5||mode===7){
        // Slow orbital typography-scale rings, each with a travelling highlight.
        for(let k=0;k<8;k++){
          const r=radius*(.20+k*.12);
          const angle=t*.000075*(k%2?1:-1)+k*.29+scroll*.00025;
          ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);
          ctx.strokeStyle=rgba(k%2?color:second,(.12+k*.012)*strength);
          ctx.beginPath();ctx.ellipse(0,0,r,r*(mode===5?.76:.46),0,0,Math.PI*2);ctx.stroke();
          ctx.strokeStyle=rgba(color,.42*strength);ctx.lineWidth=1.45;
          const a=t*.00009+k*1.7;ctx.beginPath();ctx.ellipse(0,0,r,r*(mode===5?.76:.46),0,a,a+.53);ctx.stroke();
          ctx.restore();
        }
      }else if(mode===4){
        // Stacked signal curves evoke academic growth and data.
        for(let k=0;k<13;k++){
          ctx.strokeStyle=rgba(k%3===0?second:color,.12*strength);ctx.beginPath();
          for(let x=width*.08;x<width*1.03;x+=7){
            const u=x/width, y=height*.20+k*height*.044+Math.sin(u*9+t*.00024+k*.34)*radius*.11+Math.sin(u*18-k*.22)*radius*.042;
            if(x===width*.08)ctx.moveTo(x,y);else ctx.lineTo(x,y);
          }
          ctx.stroke();
        }
      }else{
        // Photography: gauzy framing marks and warm-to-cool light leaks.
        for(let k=0;k<7;k++){
          const w=radius*(.65+k*.19),h=w*.63;
          ctx.save();ctx.translate(cx,cy);ctx.rotate(-.12+k*.035+t*.000016);
          ctx.strokeStyle=rgba(k%2?color:second,.15*strength);
          ctx.strokeRect(-w/2,-h/2,w,h);ctx.restore();
        }
      }
      // Sparse foreground stars provide spatial depth, without obstructing content.
      for(let i=0;i<(mobile?25:56);i++){
        const x=(seed(i+120)*width+Math.sin(t*.00011+i)*18+width)%width;
        const y=(seed(i+230)*height-scroll*.024*(.3+seed(i+6))%height+height)%height;
        const a=(.14+.18*(.5+.5*Math.sin(t*.001+i)))*strength;
        ctx.fillStyle=rgba(i%4?color:second,a);ctx.fillRect(x,y,i%8===0?2:1,i%8===0?2:1);
      }
      ctx.restore();
    }
    function draw(now:number,staticFrame=false){
      if(!ctx)return;
      if(!staticFrame&&now-lastFrame<31){raf=requestAnimationFrame(draw);return}
      lastFrame=now;
      if(!staticFrame){mouseX+=(pointerX-mouseX)*.05;mouseY+=(pointerY-mouseY)*.05}
      ctx.clearRect(0,0,width,height);
      const blend=staticFrame?1:smooth(clamp((now-transitionStart)/820));
      const t=staticFrame?0:now;
      if(blend<1&&previous!==selected)drawScene(scenes[previous],1-blend,t);
      drawScene(scenes[selected],blend,t);
      if(!staticFrame&&!document.hidden)raf=requestAnimationFrame(draw);
    }
    const syncMotion=()=>{cancelAnimationFrame(raf);if(reduce.matches){draw(performance.now(),true)}else{transitionStart=0;raf=requestAnimationFrame(draw)}};
    const resize=()=>{updateSize();updateScroll();if(reduce.matches)draw(performance.now(),true)};
    const visibility=()=>{if(document.hidden)cancelAnimationFrame(raf);else syncMotion()};
    updateSize();updateScroll();syncMotion();
    window.addEventListener("resize",resize,{passive:true});
    window.addEventListener("scroll",updateScroll,{passive:true});
    window.addEventListener("pointermove",pointer,{passive:true});
    reduce.addEventListener("change",syncMotion);
    document.addEventListener("visibilitychange",visibility);

    // Progressive enhancement: no content is hidden without JavaScript.
    const targets=Array.from(document.querySelectorAll<HTMLElement>("main .section-title, main .project-card, main .about-image, main .about-text, main .skill-card, main .timeline, main .chart, main .hackathon-feature, main .cert-card, main .gallery-tile, main .contact-panel"));
    const reveal=new IntersectionObserver(entries=>{entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("cinema-visible");reveal.unobserve(entry.target)}
    })},{threshold:.08,rootMargin:"0px 0px 30px 0px"});
    if(!reduce.matches)targets.forEach((el,i)=>{
      if(el.getBoundingClientRect().top>height+30){el.classList.add("cinema-reveal");el.style.setProperty("--reveal-delay",`${(i%3)*65}ms`);reveal.observe(el)}
    });
    return ()=>{cancelAnimationFrame(raf);themeObserver.disconnect();reveal.disconnect();window.removeEventListener("resize",resize);window.removeEventListener("scroll",updateScroll);window.removeEventListener("pointermove",pointer);reduce.removeEventListener("change",syncMotion);document.removeEventListener("visibilitychange",visibility);targets.forEach(el=>el.classList.remove("cinema-reveal","cinema-visible"))};
  },[]);

  return <>
    <div ref={rootRef} className="cinematic-background" data-scene="0" aria-hidden="true">
      {scenes.map((scene,i)=><div key={scene.id} className={`cinematic-wash wash-${i}`}/>)}
      <canvas ref={canvasRef} className="cinematic-canvas"/>
      <div className="cinematic-grain"/>
      <div className="cinematic-vignette"/>
    </div>
    <div className="scroll-progress" aria-hidden="true"><div ref={progressRef}/></div>
    <nav className="scene-rail" aria-label="Portfolio section navigation">
      {scenes.map((scene,i)=><a key={scene.id} href={`#${scene.id}`} aria-label={scene.label} aria-current={i===active?"location":undefined} className={i===active?"active":""}><span>{scene.label}</span><i/></a>)}
    </nav>
  </>;
}
