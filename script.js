(() => {
 const menu=document.querySelector('.menu');
 const nav=document.querySelector('#site-nav');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
 const year=document.querySelector('#year'); if(year) year.textContent=String(new Date().getFullYear());
 const elements=document.querySelectorAll('.section,.grid article,.projects article');
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});elements.forEach(el=>{el.classList.add('reveal');observer.observe(el);});}
 else elements.forEach(el=>el.classList.add('visible'));
})();