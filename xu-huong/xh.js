// Ẩn mục đã qua ngày (giờ Việt Nam), kể cả khi trang chưa kịp cập nhật
{
const nay=new Date(Date.now()+7*36e5).toISOString().slice(0,10);
document.querySelectorAll('[data-den]').forEach(x=>x.hidden=x.dataset.den<nay);
const con=x=>!!x.querySelector('li.muc:not([hidden])');
document.querySelector('#het-sk').hidden=con(document.querySelector('#su-kien'));
for(const x of document.querySelectorAll('#tin,.bc-khoi,.sap-khoi,.pre-khoi,.dc-khoi'))x.hidden=!con(x);
// Các mục đầu đã hết hạn thì mở luôn phần Xem thêm, hoặc bỏ nút khi phần đó cũng trống
for(const x of document.querySelectorAll('.them')){if(!con(x))x.hidden=true;else if(!con(x.previousElementSibling))x.open=true}
const ml=document.querySelector('.ml .in'),links=[...document.querySelectorAll('nav a[href^="#"]:not(.ten),.ml a')];
for(const l of links)l.hidden=!!document.querySelector(l.hash).hidden;
let cu='';const thay=x=>document.querySelector(x),secs=[...document.querySelectorAll('section')];
const mark=()=>{let id='';for(const x of secs)if(x.getBoundingClientRect().top<innerHeight*.4)id=x.id;for(const l of links)l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current');
  // Mục lục tự trượt tới phần đang xem
  if(id!==cu){cu=id;const a=id&&thay('.ml a[href="#'+id+'"]');if(a)ml.scrollTo({left:a.offsetLeft-ml.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}};
addEventListener('scroll',mark,{passive:true});mark();
// Gợi ý đăng bài: chọn nền tảng cho cả trang (bấm lại để đóng) hoặc riêng từng chủ đề, rồi chép bài mẫu
const chon=(g,n)=>{g.querySelectorAll('.nt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));g.querySelectorAll('.bai').forEach(b=>b.hidden=b.dataset.n!==n);const t=g.querySelector('.nt'),b=t.querySelector('[aria-pressed=true]');t.scrollLeft=b.offsetLeft-t.offsetLeft-40};
const nen=document.querySelector('#chon-nen'),gy=[...document.querySelectorAll('.gy')];
nen.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const mo=b.getAttribute('aria-pressed')!=='true';
  for(const x of nen.children)x.setAttribute('aria-pressed',mo&&x===b);for(const g of gy){g.open=mo;if(mo)chon(g,b.dataset.n)}});
document.querySelector('main').addEventListener('click',async e=>{const n=e.target.closest('.gy .nt button');if(n)return chon(n.closest('.gy'),n.dataset.n);
  const b=e.target.closest('.chep');if(!b)return;const cu=b.dataset.cu??=b.textContent;
  try{await navigator.clipboard.writeText(b.dataset.chep);b.textContent='Đã chép'}catch{b.textContent='Chưa chép được, hãy chọn chữ rồi chép'}setTimeout(()=>b.textContent=cu,2500)});
const U=location.origin+location.pathname;
document.querySelector('.gui').addEventListener('click',async e=>{const b=e.target,cu=b.textContent;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);b.textContent='Đã chép link'}catch{b.textContent=U}setTimeout(()=>b.textContent=cu,2500)});
}
