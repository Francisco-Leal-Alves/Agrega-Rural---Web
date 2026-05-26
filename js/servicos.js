 const reveals=document.querySelectorAll('.reveal');
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target);}});
  },{threshold:0.1});
  reveals.forEach(el=>obs.observe(el));
  setTimeout(()=>{document.querySelectorAll('.hero .reveal').forEach(el=>el.classList.add('in'));},100);
  window.addEventListener('scroll',()=>{
    document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>50);
  });