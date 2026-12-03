
document.querySelectorAll('.acc button').forEach(function(b){b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){var o=b.parentNode.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
var mb=document.querySelector('.menu'),nv=document.getElementById('nav');
mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nv.addEventListener('click',function(){nv.classList.remove('open');mb.setAttribute('aria-expanded','false')});
var fm=document.getElementById('f');if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var f=e.target,v=function(k){return (f.elements[k].value||'').trim()};
var t='Assalam-o-Alaikum! I want to enroll at UMAB Scholars Academy.\n\nStudent name: '+v('n')+'\nPhone: '+v('p')+'\nClass: '+v('c')+(v('m')?'\nMessage: '+v('m'):'');
var u='https://wa.me/923146134354?text='+encodeURIComponent(t);var w=window.open(u,'_blank','noopener');if(!w){location.href=u}
var ok=document.getElementById('ok');ok.textContent='WhatsApp is opening. Your inquiry is NOT sent yet: press Send in WhatsApp to complete it.';ok.style.display='block';f.reset()});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}

/*scrollspy*/var secs=['home','programs','team','contact'].map(function(i){return document.getElementById(i)}).filter(Boolean),lk=document.querySelectorAll('#nav a[href^="#"]');
if(lk.length>1){var sp=function(){var c='home';secs.forEach(function(s){if(s.getBoundingClientRect().top<=140)c=s.id});lk.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+c)})};window.addEventListener('scroll',sp,{passive:true});sp()}
