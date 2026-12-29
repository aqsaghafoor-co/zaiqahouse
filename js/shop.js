const WHATSAPP='923000000000'; // demo number: put the real one here
const get=()=>{try{return JSON.parse(localStorage.getItem('zhCart'))||[]}catch(e){return[]}};
const save=c=>{try{localStorage.setItem('zhCart',JSON.stringify(c))}catch(e){}count()};
const count=()=>document.querySelectorAll('.count').forEach(e=>e.textContent=get().reduce((n,i)=>n+i.q,0));
function add(b){
  const c=get(),x=c.find(i=>i.n===b.dataset.n);x?x.q++:c.push({n:b.dataset.n,p:+b.dataset.p,i:b.dataset.i,q:1});save(c);
  const img=b.closest('.dish').querySelector('img'),s=img.getBoundingClientRect(),e=document.querySelector('.fab').getBoundingClientRect(),g=img.cloneNode();
  g.style.cssText=`position:fixed;left:${s.left}px;top:${s.top}px;width:${s.width}px;height:${s.height}px;object-fit:cover;border-radius:12px;z-index:3000;pointer-events:none`;
  document.body.appendChild(g);
  g.animate([{transform:'none'},{transform:`translate(${e.left+e.width/2-s.left-s.width/2}px,${e.top+e.height/2-s.top-s.height/2}px) scale(.08)`,opacity:.5}],{duration:800,easing:'ease-in'}).onfinish=()=>g.remove();
}
function step(k,d){const c=get();c[k].q+=d;save(c.filter(i=>i.q>0));draw()}
function draw(){
  const c=get(),$=id=>document.getElementById(id),total=c.reduce((t,i)=>t+i.p*i.q,0);
  $('list').innerHTML=c.map((i,k)=>`<div class="line"><img src="${i.i}" alt=""><div><h3>${i.n}</h3><small>Rs ${i.p} each</small><div class="step"><button onclick="step(${k},-1)" aria-label="Less">−</button>${i.q}<button onclick="step(${k},1)" aria-label="More">+</button></div></div><div class="end"><b>Rs ${i.p*i.q}</b><button onclick="step(${k},-${i.q})" aria-label="Remove"><i class="bi bi-trash"></i></button></div></div>`).join('')||'<p>Your cart is empty.</p>';
  $('qty').textContent=c.reduce((n,i)=>n+i.q,0);$('total').textContent='Rs '+total;$('wa').disabled=!c.length;
  $('wa').onclick=()=>window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Order:\n'+c.map(i=>i.q+' x '+i.n).join('\n')+'\nTotal: Rs '+total));
}
count();
