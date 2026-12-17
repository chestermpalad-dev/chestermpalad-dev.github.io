/* The original metal blade and the two supplied portraits stay as DOM elements.
   Canvas draws the fractured pane, loose glass and weather only. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const rand = (a,b) => a + Math.random()*(b-a), clamp = v => Math.max(0,Math.min(1,v));
  const circle = Math.PI * 2;
  function surface(canvas,w,h,dpr) {
    canvas.width = Math.ceil(w*dpr);
    canvas.height = Math.ceil(h*dpr);
    const c = canvas.getContext("2d");
    c.scale(dpr,dpr);
    return c;
  }
  function gradient(c,x,y,r,color) {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color); g.addColorStop(1,"rgba(177,216,252,0)");
    c.fillStyle=g;
    c.fillRect(x-r,y-r,r*2,r*2);
  }
  function poly(points,close=true) {
    const path = new Path2D();
    points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));
    if(close) path.closePath();
    return path;
  }
  // Subdivide edges once. Adjacent pieces reuse the very same broken line in reverse.
  function split(a,b) {
    const dx=b[0]-a[0],dy=b[1]-a[1], length=Math.hypot(dx,dy);
    const edge = [a], n = Math.min(10, Math.ceil(length/21));
    for(let k=1;k<n;k++) {
      const t=(k+rand(-.28,.28))/n, z=rand(-.095,.095)/n;
      edge.push([a[0]+dx*t-dy*z,a[1]+dy*t+dx*z]);
    }
    edge.push(b);
    return edge;
  }
  function makeGlass(w,h,cx,cy) {
    const n=w<700 ? 17 : 23, extent=Math.hypot(w,h)*.78;
    const center=[cx,cy], factor=Math.min(w,h)/780;
    const radii = [0,15*factor+4,46*factor+9,114*factor+10,244*factor,409*factor,extent];
    const angles = Array.from({length:n},(_,i)=>(i+rand(-.3,.3))*circle/n);
    const rings = radii.map((r,k)=>angles.map(a=>{
      if(!k) return center;
      const distance = r * (k===radii.length-1 ? 1 : rand(.76,1.25));
      const theta = a+rand(-.043,.043);
      return [cx+Math.cos(theta)*distance,cy+Math.sin(theta)*distance];
    }));
    const cross = rings.map(row=>row.map((p,i)=>split(p,row[(i+1)%n])));
    const pieces = [], veins=[];
    for(let j=1;j<rings.length;j++){
      const spokes = rings[j].map((p,i)=>split(rings[j-1][i],p));
      for(let i=0;i<n;i++) {
        const next=(i+1)%n;
        const loop=[...spokes[i],...cross[j][i],...spokes[next].slice().reverse(),...cross[j-1][i].slice().reverse()];
        const vertices = [rings[j-1][i],rings[j-1][next],rings[j][next],rings[j][i]];
        const x=vertices.reduce((a,v)=>a+v[0]/4,0),y=vertices.reduce((a,v)=>a+v[1]/4,0);
        const d=Math.hypot(x-cx,y-cy) || 1;
        const speed=rand(90,360)*(1.45-j*.09);
        pieces.push({path:poly(loop),x,y,delay:rand(0,.065)+.011*j,
          sx:speed*(x-cx)/d,sy:speed*(y-cy)/d-rand(15,128),spin:rand(-3.5,3.5),yaw:rand(-9,9),
          light:rand(.08,.28), shade:rand(0,.09)});
        const delay=(j-1)*22+rand(-8,14);
        veins.push({delay, path:poly(spokes[i],false),width:rand(.58,1.5)*(1.43-.12*j),alpha:rand(.56,1)});
        if(j<3 || Math.random()>.27){
          veins.push({delay:delay+26+rand(0,66),path:poly(cross[j][i],false),width:rand(.42,.99),alpha:rand(.38,.8)});
        }
        if(j>1 && j<6 && Math.random()<.74){
          const pt=spokes[i][Math.floor(spokes[i].length/2)];
          const end=[pt[0]*.43+x*.57,pt[1]*.43+y*.57];
          veins.push({delay:delay+42,path:poly(split(pt,end),false),width:.59,alpha:.52});
        }
      }
    }
    return {pieces,veins:veins.sort((a,b)=>a.delay-b.delay)};
  }
  function paintPane(ctx,w,h,cx,cy) {
    const g=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.hypot(w,h)*.63);
    g.addColorStop(0,"#273039");g.addColorStop(.45,"#14191f");g.addColorStop(1,"#040508");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    const reflection=ctx.createLinearGradient(0,h,w,h*.2);
    for(const [offset,alpha] of [[0,0],[.13,.008],[.135,.06],[.25,.028],[.251,0],[.27,.034],[.31,0],[.65,0],[.78,.052],[.781,.012],[.94,0],[1,.02]]){
      reflection.addColorStop(offset,"rgba(200,225,255,"+alpha+")");
    }
    ctx.fillStyle=reflection;ctx.fillRect(0,0,w,h);
    for(let i=0;i<580;i++){
      ctx.fillStyle="rgba(220,230,245,"+rand(.02,.22)+")";
      ctx.fillRect(rand(0,w),rand(0,h),rand(.3,1.25),rand(.3,1.25));
    }
  }
  // Short physical sound cues only after the visitor has enabled audio.
  function sound(shatter) {
    if(typeof audio==="undefined" || !soundOn || !master || audio.state!=="running") return;
    const start=audio.currentTime;
    const tone=(freq,end,peak,duration,delay=0)=>{
      const osc=audio.createOscillator(), gain=audio.createGain(), at=start+delay;
      osc.frequency.setValueAtTime(freq,at);
      osc.frequency.exponentialRampToValueAtTime(end,at+duration);
      gain.gain.setValueAtTime(.0001,at);
      gain.gain.exponentialRampToValueAtTime(peak,at+.003);
      gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
      osc.connect(gain);gain.connect(master);osc.start(at);osc.stop(at+duration+.01);
    };
    if(!shatter){tone(178,41,.94,.36);tone(1250,610,.3,.16);}
    for(let i=0;i<(shatter?22:7);i++) {
      const f=rand(1550,7100);
      tone(f,f*rand(.91,1.01),rand(.018,.08),rand(.06,.33),rand(0,shatter?.38:.065));
    }
  }
  const loader=$("loader"), impact=loader.querySelector(".impact"), blade=loader.querySelector(".projectile");
  const pane=$("bat-glass"), fragments=$("debris"), glint=blade.querySelector(".blade-glint");
  let frame=0, guard, active=false, replaying=false, measuredWidth=0;
  function finish() {
    if(!active) return;
    active=false;cancelAnimationFrame(frame);clearTimeout(guard);
    const focused=loader.contains(document.activeElement);
    document.documentElement.classList.remove("intro");
    loader.setAttribute("aria-hidden","true");
    impact.style.transform="";impact.classList.remove("ready");
    blade.style.opacity="0";
    pane.width=fragments.width=1;
    if(focused) (replaying ? $("replay") : document.querySelector("#top .brand")).focus({preventScroll:true});
    document.dispatchEvent(new Event("folio-ready"));
  }
  function runIntro(replay=false) {
    if(active || motion.matches || document.hidden) {
      if(!active)document.documentElement.classList.remove("intro");
      return;
    }
    active=true;replaying=replay;
    if(replay) window.scrollTo({top:0,behavior:"instant"});
    document.documentElement.classList.add("intro");
    loader.setAttribute("aria-hidden","false");
    const loading=loader.querySelector(".loader-inner");
    const progress=loading.querySelector(".loader-track span");
    loading.style.opacity="1";
    progress.style.transform="scaleX(0)";
    guard=setTimeout(finish,4900);
    try{
      const w=loader.clientWidth,h=loader.clientHeight,cx=w*.5,cy=h*.565;
      measuredWidth=w;
      const scale=Math.min(devicePixelRatio || 1,1.55, Math.sqrt(2700000/(w*h)));
      const c=surface(pane,w,h,scale), front=surface(fragments,w,h,Math.min(scale,1.25));
      const {pieces,veins}=makeGlass(w,h,cx,cy);
      paintPane(c,w,h,cx,cy);
      impact.classList.add("ready");
      const bw=blade.offsetWidth,bh=bw*220/480;
      blade.style.left = (cx-bw*.5)+"px";
      blade.style.top = (cy-bh*207/220)+"px";
      const dust=Array.from({length: w>700?100:64},()=>{
        const a=rand(0,circle),speed=rand(70,620);
        return {dx:speed*Math.cos(a),dy:speed*Math.sin(a)-70,angle:a,spin:rand(-15,15),
          r:rand(.8,6.2),life:rand(.19,.71)};
      });
      let start=0,index=0,struck=false,falling=false;
      function draw(time) {
        if(!active) return;
        if(!start)start=time;
        // Complete the CMP intro before starting the original impact timeline.
        const elapsed=time-start;
        if(elapsed<1260){
          const fraction=clamp(elapsed/975);
          progress.style.transform="scaleX("+(1-Math.pow(1-fraction,1.65))+")";
          loading.style.opacity=clamp((1260-elapsed)/190);
          frame=requestAnimationFrame(draw);
          return;
        }
        loading.style.opacity="0";
        const t=elapsed-1260, hit=t-615, fall=(hit-570)/1000;
        if(t>=2130) return finish();
        const flight=clamp(t/615), v=flight*flight*flight;
        let x=0,y=0,z=0,pitch=22,yaw=-12,roll=-8,size=1;
        if(hit<0){
          // The blade approaches from depth, then the lower point locks to the fracture origin.
          size=.035+.965*v;
          x=-(1-flight)*Math.min(w*.45,440); y=-h*.29*(1-flight)+Math.sin(flight*Math.PI)*h*.055;
          pitch+=42*(1-flight)*Math.cos(flight*circle*1.4);
          yaw+=46*(1-flight)*Math.sin(flight*circle);
          roll-=464*(1-flight);
          blade.style.opacity=clamp(t/85);
          glint.setAttribute("transform","translate("+(-210+flight*690)+" 0)");
        } else {
          if(!struck){struck=true;sound(false);blade.style.opacity=1;}
          const kick=Math.exp(-hit/88), ring=Math.sin(hit*.069)*kick;
          pitch+=ring*18; yaw-=ring*9; roll+=ring*4;size+=ring*.024;
          impact.style.transform=hit<360 ? 'translate('+Math.sin(hit*.12)*kick*9+'px,'+Math.cos(hit*.09)*kick*10+'px) scale('+(1+kick*.034)+')' : "";
          glint.setAttribute("transform","translate("+(-230+clamp(hit/460)*780)+" 0)");
          front.clearRect(0,0,w,h);
          if(fall<=0){
            while(index<veins.length && veins[index].delay<=hit){
              const line=veins[index++];
              c.lineJoin="bevel";c.lineCap="round";
              c.lineWidth=line.width+1.4;c.strokeStyle="rgba(0,3,8,.82)";c.stroke(line.path);
              c.strokeStyle="rgba(222,240,255,"+line.alpha+")";c.lineWidth=line.width;c.stroke(line.path);
              c.save();c.translate(-1.6,1.7);c.lineWidth=.65;c.strokeStyle="#accfff52";c.stroke(line.path);c.restore();
            }
            if(hit<380) {
              front.globalAlpha=Math.exp(-hit/95);
              gradient(front,cx,cy,Math.min(w,h)*.46,"#e1f1ff");
              front.strokeStyle="#ebf5ff8f";front.lineWidth=1.3;front.beginPath();
              front.arc(cx,cy,hit*1.36,0,circle);front.stroke();
              front.globalAlpha=1;
            }
            // Frosted pinhole and a lip of splintered glass in front of the blade tip.
            gradient(front,cx,cy,24,"#ebf6ffde");
            front.fillStyle="#eef9ff";
            front.fill(poly([[cx-11,cy-3],[cx-4,cy+1],[cx,cy-8],[cx+3,cy+1],[cx+10,cy-2],[cx+4,cy+6],[cx-3,cy+5]]));
          } else {
            if(!falling){falling=true;sound(true);}
            c.clearRect(0,0,w,h);
            const gravity=Math.max(1680,h*2.7);
            const fade=clamp((.93-fall)*3.2);
            for(const piece of pieces) {
              const q=Math.max(0,fall-piece.delay), cos=Math.cos(q*piece.yaw);
              const dx=piece.sx*q,dy=piece.sy*q+gravity*q*q*.61;
              c.save();
              c.translate(piece.x+dx,piece.y+dy);c.rotate(piece.spin*q);
              c.scale(cos,1-.19*Math.sin(3*q));c.translate(-piece.x,-piece.y);
              c.globalAlpha=fade*clamp(1.08-1.34*q);
              c.fillStyle="#111820";c.fill(piece.path);
              c.globalAlpha=fade*(piece.shade+piece.light*Math.pow(Math.sin(piece.yaw*q),8));
              c.fillStyle="#bbd9f2";c.fill(piece.path);
              c.globalAlpha=fade*(.3+.51*Math.abs(Math.sin(8*q)));
              c.strokeStyle=cos>0?"#dcefff":"#83b3e0";c.lineWidth=1.25;
              c.stroke(piece.path);c.restore();
            }
            y=gravity*fall*fall-.13*h*fall; x=fall*95;
            size=1+fall*.33;roll+=fall*73;pitch+=fall*105;
            blade.style.opacity=clamp((.7-fall)*5);
          }
          const elapsed=fall>0 ? fall : hit/1000;
          for(const p of dust) {
            const life=1-elapsed/p.life;
            if(life<=0)continue;
            const scale=fall>0?1.65:1, r=p.r*scale;
            front.save();
            front.translate(cx+p.dx*elapsed*scale,cy+p.dy*elapsed*scale+900*elapsed*elapsed);
            front.rotate(p.angle+p.spin*elapsed);front.globalAlpha=life*.9;
            front.beginPath();front.moveTo(-r,0);front.lineTo(r*.85,-r*.34);front.lineTo(r,.42*r);front.closePath();
            front.fillStyle="#e1f1ff";front.fill();front.restore();
          }
        }
        blade.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) perspective(1050px) rotateZ('+roll+'deg) rotateY('+yaw+'deg) rotateX('+pitch+'deg) scale('+size+')';
        frame=requestAnimationFrame(draw);
      }
      frame=requestAnimationFrame(draw);
    } catch {finish();}
  }
  clearTimeout(window.introGuard);
  loader.addEventListener("click",finish);
  document.addEventListener("keydown",e=>{
    if(!active) return;
    if(["Escape","Tab","Enter"," "].includes(e.key)){e.preventDefault();finish();}
  });
  $("replay").addEventListener("click",()=>runIntro(true));
  addEventListener("resize",()=>{if(active && Math.abs(loader.clientWidth-measuredWidth)>2)finish();});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)finish();});
  if(document.documentElement.classList.contains("intro"))runIntro();
  motion.addEventListener("change",()=>{if(motion.matches)finish();});
})();

// Storm reveal. The images share an outline and remain registered throughout.
(() => {
  const button=document.getElementById("portrait-swap"),night=button.querySelector(".night");
  const canvas=document.getElementById("weather"), flash=button.querySelector(".flash");
  const c=canvas.getContext("2d");
  const rand=(a,b)=>a+Math.random()*(b-a);
  const saturate=v=>Math.min(1,Math.max(0,v));
  const ease=v=>v*v*(3-2*v);
  let w,h,visible=false,visited=false,pinned=false,hover=false,active=false;
  let frame=0,enterTimer=0,exitTimer=0,opacity=0,origin=0,began=0,last=0,boltTime=-10000;
  let drops=[],branches=[],side=1,phase=0;
  let pointX=.76,pointY=.14;
  function measure(){
    w=button.clientWidth;h=button.clientHeight;
    const scale=Math.min(1.65,devicePixelRatio||1);
    canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale);
    c?.setTransform(scale,0,0,scale,0,0);
    drops = Array.from({length:Math.round(Math.min(175,w*.32))},()=>{
      const depth=Math.random();
      return {x:rand(-.1,1.24)*w,y:rand(-.1,1.05)*h, speed:300+depth*550, length:7+depth*27, depth};
    });
  }
  function bolt(x,y,ex,ey,steps,width,depth){
    const path = new Path2D();
    path.moveTo(x,y);
    let ox=0;
    for(let i=1;i<=steps;i++){
      const f=i/steps;
      ox=ox*.58+rand(-.021,.021)*w*(depth===1?1:.56);
      const px=x+(ex-x)*f+ox,py=y+(ey-y)*f+rand(-.006,.006)*h;
      path.lineTo(px,py);
      if(depth===1 && i>3 && i<steps-3 && Math.random()<.21){
        bolt(px,py,px+rand(-.13,.14)*w,py+rand(.05,.19)*h,8,width*.49,2);
      }
    }
    branches.push({path,width});
  }
  function lightning(now) {
    boltTime=now;branches=[];
    side=active?1:-1;
    pointX=side>0?.825:.17;
    pointY=rand(.1,.32);
    flash.style.background='radial-gradient(ellipse at '+pointX*100+'% '+pointY*100+'%,#ebf7ff,#82b6fc66 47%,transparent 84%)';
    if(c && window.Path2D){
      bolt(w*(pointX+.06*side),-6,w*(pointX-.055*side),h*rand(.5,.73),27,1.65,1);
    }
  }
  function stop(){
    clearTimeout(enterTimer);clearTimeout(exitTimer);
    cancelAnimationFrame(frame);frame=0;last=0;
    flash.style.opacity=0;
    c?.clearRect(0,0,w,h);
  }
  function paint(now) {
    frame=0;
    if(!visible || document.hidden || motion.matches)return;
    const dt=last ? Math.min(.042,(now-last)/1000) : .016;
    last=now;phase+=dt;
    const t=now-began;
    const progress=ease(saturate((t-80)/(active ? 156 : 194)));
    opacity=origin+((active?1:0)-origin)*progress;
    const age=now-boltTime;
    // One soft double crest local to the portrait, then a lingering blue afterglow.
    const flare=age>770?0:Math.exp(-Math.pow((age-142)/79,2))*.61+Math.exp(-Math.pow((age-330)/160,2))*.22;
    // Keep the faces solid during the lightning strike. A quick expanding iris hides the seam.
    night.style.opacity=opacity>0 ? 1 : 0;
    night.style.clipPath=opacity>0 && opacity<1 ? "circle("+(opacity*93)+"% at 50% 40%)" : "none";
    flash.style.opacity=flare;
    if(c){
      c.clearRect(0,0,w,h);
      const density=Math.min(1,opacity+.36*flare);
      c.lineCap="round";c.lineJoin="round";
      for(const d of drops){
        const drift=.21+.05*Math.sin(phase*1.6);
        d.x-=dt*d.speed*drift;d.y+=dt*d.speed;
        if (d.y>h+d.length || d.x<-d.length){
          d.y=rand(-.19,0)*h;
          d.x=rand(0,1.24)*w;
        }
        c.beginPath();c.moveTo(d.x,d.y);c.lineTo(d.x-d.length*drift,d.y+d.length);
        c.strokeStyle="rgba(199,221,255,"+((.1+d.depth*.38)*density)+")";
        c.lineWidth=.42+d.depth*.72;c.stroke();
      }
      if(flare>.01) {
        c.save();
        c.globalCompositeOperation="lighter";
        for(const b of branches) {
          c.strokeStyle="rgba(79,148,255,"+flare*.32+")";
          c.lineWidth=b.width*4;c.stroke(b.path);
          c.strokeStyle="rgba(222,243,255,"+Math.min(1,flare*1.7)+")";
          c.lineWidth=b.width;c.stroke(b.path);
        }
        c.restore();
      }
    }
    if(active || t < 800) frame=requestAnimationFrame(paint);
    else {night.style.opacity=0;stop();}
  }
  function change(value) {
    if(active===value && frame)return;
    active=value;
    button.setAttribute("aria-pressed",String(value));
    if(motion.matches || !visible || document.hidden){
      stop();opacity=Number(value);night.style.clipPath="none";night.style.opacity=opacity;return;
    }
    origin=opacity;began=performance.now();
    if(began-boltTime>840)lightning(began);
    if(!frame)frame=requestAnimationFrame(paint);
  }
  function onView(on) {
    visible=on && !document.hidden;
    stop();
    if(!visible){
      hover=false;
      change(pinned);
      return;
    }
    if(pinned){change(true);return;}
    if(!visited && !motion.matches){
      enterTimer=setTimeout(()=>{
        if(!visible || hover || pinned)return;
        visited=true;
        change(true);
        exitTimer=setTimeout(()=>{if(!pinned && !hover)change(false);},2650);
      },1000);
    }
  }
  function interact(){
    visited=true;clearTimeout(enterTimer);clearTimeout(exitTimer);
  }
  button.addEventListener("pointerenter",e=>{
    if(e.pointerType!=="mouse" || motion.matches)return;
    interact();hover=true;
    change(true);
  });
  button.addEventListener("pointerleave",e=>{
    if(e.pointerType!=="mouse" || !hover)return;
    hover=false;if(!pinned)change(false);
  });
  button.addEventListener("click",e=>{
    interact();
    if(e.detail && hover && !pinned && active){pinned=true;return;}
    pinned=!active;
    change(pinned);
  });
  button.addEventListener("keydown",e=>{
    if(e.key==="Escape"){interact();pinned=hover=false;change(false);}
  });
  motion.addEventListener("change",()=>{interact();stop();hover=false;change(pinned);});
  measure();
  if("ResizeObserver" in window)new ResizeObserver(measure).observe(button);
  else addEventListener("resize",measure);
  const inView=()=>{
    const r=button.getBoundingClientRect();
    return r.bottom>0 && r.top<innerHeight;
  };
  if("IntersectionObserver" in window){
    new IntersectionObserver(entries=>onView(entries[0].intersectionRatio>=.32),{threshold:[0,.32]}).observe(button);
  }else onView(true);
  document.addEventListener("visibilitychange",()=>onView(inView()));
})();
