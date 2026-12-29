// Trên điện thoại: thu gọn mỗi địa điểm thành một dòng, chạm để mở. Không có JavaScript thì mọi thứ vẫn hiện đủ.
{
const mq=matchMedia('(max-width:640px)'),root=document.documentElement;
const items=[...document.querySelectorAll('article')];
const toggle=(a,on)=>{
  a.classList.toggle('open',on);
  a.querySelector('.more').hidden=!on;
  a.querySelector('h3 button')?.setAttribute('aria-expanded',on);
};
const setup=()=>{
  root.classList.toggle('js',mq.matches);
  for(const a of items){
    const h=a.querySelector('h3'),t=h.textContent;
    h.textContent=t;
    if(mq.matches){
      const b=document.createElement('button');
      b.type='button';b.textContent=t;b.setAttribute('aria-controls',a.id+'-ct');
      b.addEventListener('click',()=>toggle(a,!a.classList.contains('open')));
      h.replaceChildren(b);toggle(a,false);
    }else{a.classList.remove('open');a.querySelector('.more').hidden=false}
  }
};
// Liên kết tới một địa điểm (từ lịch trình hoặc link chia sẻ) thì mở sẵn địa điểm đó
const go=()=>{
  const a=document.getElementById(location.hash.slice(1));
  if(!a)return;
  if(mq.matches&&a.matches('article'))toggle(a,true);
  a.scrollIntoView();
};
setup();
mq.addEventListener('change',setup);
addEventListener('hashchange',go);
document.querySelectorAll('li a').forEach(l=>l.addEventListener('click',()=>{if(l.hash===location.hash)go()}));
if(location.hash)go();
// Đánh dấu mục đang xem trên thanh chuyển mục
const links=[...document.querySelectorAll('nav a')],secs=[...document.querySelectorAll('section')];
const mark=()=>{
  let id='';
  for(const s of secs)if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id;
  if(id==='di-lai'&&mq.matches)id='lich-trinh';
  for(const l of links)l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current');
};
addEventListener('scroll',mark,{passive:true});
// Mở hoặc đóng một địa điểm làm trang dài ra, nên tính lại
new ResizeObserver(mark).observe(document.body);mark();
}
