(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const slides=$$('.spotlight-slide'),dots=$$('.slide-dots button');let current=0;
function go(i){current=(i+slides.length)%slides.length;slides.forEach((x,j)=>x.classList.toggle('is-current',j===current));dots.forEach((x,j)=>{x.classList.toggle('is-current',j===current);x.setAttribute('aria-pressed',String(j===current))});let x=slides[current];$('#spotlight-series').textContent=x.dataset.series;$('#spotlight-title').textContent=x.dataset.title;$('#spotlight-desc').textContent=x.dataset.desc;$('#slide-counter').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;}
$('#spotlight-prev').addEventListener('click',()=>go(current-1));
$('#spotlight-next').addEventListener('click',()=>go(current+1));
dots.forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.slide))));
$('#spotlight').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(current+1);e.preventDefault();}else if(e.key==='ArrowLeft'){go(current-1);e.preventDefault();}});
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let rotationTimer;

function updateRotation() {
  clearInterval(rotationTimer);
  if (!reducedMotion.matches && !document.hidden) {
    rotationTimer = setInterval(() => go(current + 1), 5000);
  }
}

document.addEventListener('visibilitychange', updateRotation);
reducedMotion.addEventListener('change', updateRotation);
updateRotation();
// Until episode deep links are provided, open the verified E32 social account, not an invented episode URL.
const instagram='https://www.instagram.com/e32sports/';
$('#spotlight-watch').addEventListener('click',()=>window.open(instagram,'_blank','noopener,noreferrer'));
const filterBtns=$$('.filter-btn'), cards=$$('.story-card');let active='all';
const grid=$('#stories-grid')||$('.stories-grid');
function renderGallery(){
 const search=($('#story-search')?.value||'').toLocaleLowerCase().trim();const order=$('#story-sort')?.value||'featured';
 let arr=cards.slice();
 if(order==='az')arr.sort((a,b)=>a.dataset.title.localeCompare(b.dataset.title));
 else if(order==='za')arr.sort((a,b)=>b.dataset.title.localeCompare(a.dataset.title));
 else arr.sort((a,b)=>Number(a.dataset.order)-Number(b.dataset.order));
 for(const card of arr)grid.append(card);
 let count=0;arr.forEach(card=>{const text=(card.dataset.title+' '+card.dataset.series).toLocaleLowerCase();let visible=(active==='all'||card.dataset.category.split(' ').includes(active))&&(!search||text.includes(search));card.hidden=!visible;if(visible)count++;});
 $('#gallery-status').textContent=count?`Showing ${count} ${count===1?'piece':'pieces'}. Select a Reel to watch it on Instagram.`:'No matching content. Try another search or show.';
}
filterBtns.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.filter;filterBtns.forEach(x=>{let on=x===btn;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',String(on))});renderGallery();}));
$('#story-search')?.addEventListener('input',renderGallery);
$('#story-sort')?.addEventListener('change',renderGallery);
renderGallery();
})();
