const get=id=>document.getElementById(id), modal=document.querySelector('dialog'),film=document.querySelector('video'),menu=get('menu');
function toggle(open){
 menu.setAttribute('aria-expanded',open);
 get('links').classList.toggle('show',open);
 menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(e.target!==menu) toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
get('play').onclick=()=>{modal.showModal();film.play().catch(()=>{})};
get('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{film.pause();film.currentTime=0};
const languages=document.querySelectorAll('[data-lang]');
languages.forEach(b=>b.onclick=()=>{
 if(b.getAttribute('aria-pressed')==='true')return;
 const t=film.currentTime;
 languages.forEach(a=>a.setAttribute('aria-pressed',a===b));
 film.src=b.dataset.lang==='es'?'Cinder-Eclipse.mp4':'Cinder-Eclipse-EN.mp4';
 film.currentTime=t;film.play().catch(()=>{});
});
const plans=[...document.querySelectorAll('#services a[href="#contact"]')];
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.onclick=()=>get('f-plan').selectedIndex=Math.max(0,plans.indexOf(a)));
