(() => {
 const menu=document.querySelector('.menu');
 const nav=document.querySelector('#site-nav');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
 const year=document.querySelector('#year'); if(year) year.textContent=String(new Date().getFullYear());

 // Scroll progress indicator
 const progress=document.querySelector('.scroll-progress');
 const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';};
 addEventListener('scroll',updateProgress,{passive:true});updateProgress();

 // Reveal sections and cards as they enter the viewport
 const elements=document.querySelectorAll('.section,.grid article,.projects article,.timeline article,.cert div');
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});elements.forEach(el=>{el.classList.add('reveal');observer.observe(el);});}
 else elements.forEach(el=>el.classList.add('visible'));

 // Animated rotating words
 const word=document.querySelector('#typed-word');
 const words=['insights','better decisions','business value','clarity'];
 if(word&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let wi=0,ci=words[0].length,deleting=true;
   const type=()=>{const target=words[wi];ci+=deleting?-1:1;word.textContent=target.slice(0,Math.max(0,ci));
     let delay=deleting?48:82;
     if(!deleting&&ci===target.length){deleting=true;delay=1350;}
     else if(deleting&&ci===0){deleting=false;wi=(wi+1)%words.length;delay=260;}
     setTimeout(type,delay);
   };
   setTimeout(type,1500);
 }

 // Count-up figures when the about section becomes visible
 const counters=document.querySelectorAll('[data-count]');
 const countUp=el=>{const target=Number(el.dataset.count),suffix=el.dataset.suffix||'';const start=performance.now(),duration=1300;
   const tick=now=>{const t=Math.min((now-start)/duration,1),ease=1-Math.pow(1-t,3);el.textContent=Math.round(target*ease)+suffix;if(t<1)requestAnimationFrame(tick);};
   requestAnimationFrame(tick);
 };
 if('IntersectionObserver' in window){const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){countUp(entry.target);counterObserver.unobserve(entry.target);}}),{threshold:.7});counters.forEach(el=>counterObserver.observe(el));}
 else counters.forEach(countUp);

 // Lightweight ambient particle field; automatically disabled for reduced motion.
 const canvas=document.querySelector('#particles'),ctx=canvas?.getContext('2d');
 if(canvas&&ctx&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let w=0,h=0,dpr=1,points=[],raf=0;
   const resize=()=>{dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
     const amount=Math.min(58,Math.max(22,Math.round(w/25)));points=Array.from({length:amount},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.5+.45}));};
   const draw=()=>{ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
       ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(167,139,250,.48)';ctx.fill();
       for(let j=i+1;j<points.length;j++){const q=points[j],dx=p.x-q.x,dy=p.y-q.y,dist=Math.hypot(dx,dy);if(dist<118){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle='rgba(103,232,249,'+((1-dist/118)*.11)+')';ctx.lineWidth=.7;ctx.stroke();}}
     }raf=requestAnimationFrame(draw);};
   resize();draw();addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();draw();},{passive:true});
 }
})();