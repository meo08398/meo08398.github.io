// Ẩn mục đã qua ngày (giờ Việt Nam), kể cả khi trang chưa kịp cập nhật
{
const nay=new Date(Date.now()+7*36e5).toISOString().slice(0,10);
document.querySelectorAll('[data-den]').forEach(x=>x.hidden=x.dataset.den<nay);
const s=document.querySelector('.sk-ds');document.querySelector('#het-sk').hidden=!!s.querySelector('li:not([hidden])');
document.querySelector('.bc-khoi').hidden=!document.querySelector('.bc li:not([hidden])');
const links=[...document.querySelectorAll('nav a[href^="#"]:not(.ten)')],secs=[...document.querySelectorAll('section')];
const mark=()=>{let id='';for(const x of secs)if(x.getBoundingClientRect().top<innerHeight*.4)id=x.id;for(const l of links)l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')};
addEventListener('scroll',mark,{passive:true});mark();
document.querySelector('.cd').addEventListener('click',async e=>{const b=e.target.closest('.chep');if(!b)return;const cu='Chép từ khóa và hashtag';
  try{await navigator.clipboard.writeText(b.dataset.chep);b.textContent='Đã chép'}catch{b.textContent='Chưa chép được, hãy chọn chữ rồi chép'}setTimeout(()=>b.textContent=cu,2500)});
const U=location.origin+location.pathname;
document.querySelector('.gui').addEventListener('click',async e=>{const b=e.target,cu=b.textContent;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);b.textContent='Đã chép link'}catch{b.textContent=U}setTimeout(()=>b.textContent=cu,2500)});
}
