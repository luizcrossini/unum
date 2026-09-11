// Smooth scroll handled by CSS. Small interactions below.
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id.length>1){
      const el=document.querySelector(id);
      if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});}
    }
  });
});

// Mobile menu toggle
const toggle=document.querySelector('.nav-toggle');
const links=document.querySelector('.nav-links');
if(toggle){
  toggle.addEventListener('click',()=>{
    const open=links.style.display==='flex';
    links.style.display=open?'none':'flex';
    links.style.flexDirection='column';
    links.style.position='absolute';
    links.style.top='70px';
    links.style.right='24px';
    links.style.background='#1a0b2e';
    links.style.padding='20px';
    links.style.borderRadius='14px';
  });
}

// Reveal on scroll
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.opacity='1';
      e.target.style.transform='translateY(0)';
    }
  });
},{threshold:.1});
document.querySelectorAll('section > .container > *, .step, .comm, .feature').forEach(el=>{
  el.style.opacity='0';
  el.style.transform='translateY(20px)';
  el.style.transition='opacity .7s ease, transform .7s ease';
  io.observe(el);
});
