const n=document.querySelector('.zh-nav'),b=n.querySelector('.zh-burger');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
const p=location.pathname.split('/').pop()||'index.html';
n.querySelectorAll('.zh-links a').forEach(a=>{if(a.getAttribute('href')===p)a.setAttribute('aria-current','page')});
