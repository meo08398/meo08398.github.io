// Ngôn ngữ của trang: hàm T dịch chữ do mã tạo ra, nhớ lựa chọn của người xem, mời khách nước ngoài sang bản tiếng Anh.
// Tải sớm nhất trong <head>. Thêm ngôn ngữ mới: tạo tệp như en.js (NN.ma, NN.chu) và khai báo trong dich.js.
{
const the=document.currentScript,ma=document.documentElement.lang,kia=the.dataset.kia,chiVi=!!the.dataset.chiVi;
// T('Còn {n} ngày',{n:3}): trên trang tiếng Việt giữ nguyên, trên trang tiếng Anh lấy trong NN.chu
window.T=(s,v)=>{let x=window.NN?NN.chu[s]:s;if(x===undefined){console.warn('Chưa có bản dịch: '+s);x=s}return v?x.replace(/\{(\w+)\}/g,(_,k)=>v[k]):x};
const kho=(k,o,x)=>{try{return x===undefined?o.getItem(k):o.setItem(k,x)}catch{}return null};
const nho=()=>kho('ngon-ngu',localStorage);
let choXem=false;try{choXem=kho('xem-vi',sessionStorage)==='1'}catch{}
// Đã chọn tiếng Anh từ trước mà mở địa chỉ tiếng Việt: sang đúng trang tiếng Anh, giữ nguyên phần đang xem
let chon=null;try{chon=nho()}catch{}
if(ma==='vi'&&chon==='en'&&!choXem){
  if(chiVi&&location.hash!=='#mon')try{kho('tu-trang',sessionStorage,location.pathname)}catch{}
  document.documentElement.style.visibility='hidden';
  location.replace(chiVi?kia+(location.hash==='#mon'?'#an-uong':''):kia+location.search+location.hash);
}
addEventListener('pageshow',e=>{if(e.persisted)document.documentElement.style.visibility=''});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-nn]');if(!a)return;
  try{kho('ngon-ngu',localStorage,a.dataset.nn);sessionStorage.removeItem('xem-vi')}catch{}
  // Đổi ngôn ngữ mà vẫn ở đúng phần, đúng địa điểm đang xem
  if(!chiVi&&location.hash&&!a.hash)a.href=a.getAttribute('href')+location.hash;
  if(window.gtag)gtag('event','select_content',{content_type:'ngon-ngu',content_id:a.dataset.nn})});
document.addEventListener('DOMContentLoaded',()=>{
  const thanh=(chu,nut,href,khi,dong)=>{const d=document.createElement('div'),p=document.createElement('p'),a=document.createElement('a'),x=document.createElement('button');
    d.className='nn-moi';d.lang='en';p.textContent=chu;a.textContent=nut;a.href=href;x.type='button';x.setAttribute('aria-label','Close');x.textContent='×';
    a.addEventListener('click',khi);x.addEventListener('click',()=>{d.remove();dong&&dong()});d.append(p,a,x);document.querySelector('.skip').after(d)};
  // Lần đầu tới, máy không đặt tiếng Việt: mời một lần, đóng lại là thôi
  const may=(navigator.languages&&navigator.languages[0]||navigator.language||'vi').toLowerCase();
  if(ma==='vi'&&!chon&&!may.startsWith('vi'))thanh('Visiting Saigon? This guide speaks English too.','Read in English',chiVi?kia:kia+location.hash,()=>{try{kho('ngon-ngu',localStorage,'en')}catch{}},()=>{try{kho('ngon-ngu',localStorage,'vi')}catch{}});
  // Vừa được đưa tới đây từ một trang chỉ có tiếng Việt
  let tu=null;try{tu=kho('tu-trang',sessionStorage);sessionStorage.removeItem('tu-trang')}catch{}
  if(ma==='en'&&tu&&/^\/[a-z-]+\/$/.test(tu))thanh('That page is only in Vietnamese, so here is the English guide.','Open it anyway',tu,()=>{try{kho('xem-vi',sessionStorage,'1')}catch{}});
});
}
