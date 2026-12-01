/* ================= game feel (Persona sheet): in 플레이 view the top tool bar becomes an Esc drop-down */
// The web tool bar (name dropdown, new/delete/undo/redo, history, tutorial, theme, rulebook, export, print, settings) slides
// out of sight while the sheet is in 플레이 view and comes down with Esc or the MENU mark; panel 「편집」 links are hidden there.
// E switches 플레이 ↔ 편집 through the existing view buttons. localStorage vp.gfs='0' keeps the old layout.
(()=>{
const ON=()=>{try{return localStorage.getItem('vp.gfs')!=='0'}catch(e){return true}};
const typing=t=>t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
const busy=()=>{try{return (typeof M!=='undefined'&&M.open)||(typeof DV!=='undefined'&&DV.open)||(typeof CHAT!=='undefined'&&CHAT.open)||(typeof TOUR!=='undefined'&&TOUR.on)||(typeof R!=='undefined'&&R.open)||
  !!document.querySelector('#vr,.gate,#wizroot,.modal-bg.on,.modal.on,.vp11-ov,#gx-guide')}catch(e){return true}};
const h=document.documentElement,play=()=>document.body.classList.contains('playv');
const view=v=>[...document.querySelectorAll('[data-a=view]')].find(b=>b.dataset.v===v&&b.getClientRects().length)?.click();
addEventListener('keydown',e=>{if(e.isComposing||!ON()||!play()&&e.key!=='e'&&e.key!=='E'&&e.key!=='ㄷ')return;
  if(typing(e.target)||busy())return;
  if(e.key==='Escape'){h.classList.toggle('vs-top');e.preventDefault();e.stopImmediatePropagation()}
  else if((e.key==='e'||e.key==='E'||e.key==='ㄷ')&&!e.ctrlKey&&!e.altKey&&!e.metaKey){view(play()?'edit':'play');e.preventDefault()}},true);
// a click anywhere below the dropped bar puts it away again
addEventListener('pointerdown',e=>{if(h.classList.contains('vs-top')&&!e.target.closest('header.top,.vs-btn'))h.classList.remove('vs-top')},true);
setInterval(()=>{const on=ON()&&play()&&innerWidth>=900&&!!document.querySelector('header.top'),tour=typeof TOUR!=='undefined'&&TOUR.on;h.classList.toggle('vs-gf',on);if(!on)h.classList.remove('vs-top');else if(tour)h.classList.add('vs-top');else if(busy())h.classList.remove('vs-top');
  const mb=document.querySelector('.vs-btn'),hb=document.querySelector('header.top');if(mb&&hb)mb.style.top=h.classList.contains('vs-top')?hb.getBoundingClientRect().bottom+8+'px':'';// 6: the MENU mark stays below the dropped bar
 
  if(on&&!document.querySelector('.vs-btn')){const b=document.createElement('button');b.type='button';b.className='vs-btn noprint';b.innerHTML='<b>MENU</b><small>ESC</small>';b.onclick=()=>h.classList.toggle('vs-top');document.body.append(b)}},400);
})();
/* ================= end game feel (sheet) */
