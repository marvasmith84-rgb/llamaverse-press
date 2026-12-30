'use strict';
const select=document.getElementById('filter'),search=document.getElementById('search');
const books=[...document.querySelectorAll('.book')];
function filterBooks(){const kind=select?.value||'',term=(search?.value||'').trim().toLowerCase();let count=0;for(const b of books){const show=(!kind||b.dataset.category===kind)&&(!term||b.dataset.title.toLowerCase().includes(term));b.hidden=!show;if(show)count++}if(document.getElementById('count'))document.getElementById('count').textContent=count+' '+(count===1?'book':'books');if(document.getElementById('empty'))document.getElementById('empty').hidden=count!==0}
select?.addEventListener('change',filterBooks);search?.addEventListener('input',filterBooks);
for(const a of document.querySelectorAll('[data-buy]')){const url=window.LLAMAVERSE_CHECKOUT?.[a.dataset.buy];if(url){try{const u=new URL(url);if(u.protocol==='https:'){a.href=u.href;a.textContent='Buy digital edition';a.removeAttribute('aria-disabled')}}catch{}}}
