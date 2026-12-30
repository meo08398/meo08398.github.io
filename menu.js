// Mở và đóng bảng Menu. Nội dung bảng do nguon/menu.js tạo sẵn trong từng trang.
{
const m=document.querySelector('#menu'),nut=()=>document.querySelectorAll('.mn-mo');
const mo=()=>{m.showModal();m.querySelector('.mn-ruot').scrollTop=0;nut().forEach(x=>x.setAttribute('aria-expanded','true'))};
m.addEventListener('close',()=>nut().forEach(x=>x.setAttribute('aria-expanded','false')));
document.addEventListener('click',e=>{const b=e.target.closest('.mn-mo');if(b&&!m.open)mo()});
// "Gần bạn lúc này" (data-gan) và "Gần đó có gì?" (data-quanh="tên nơi"): lần bấm đầu mới tải mã và kiểu dáng
document.addEventListener('click',e=>{const b=e.target.closest('[data-gan],[data-quanh]');if(!b)return;const g=b.dataset.gan?b:m.querySelector('.mn-gan');
  if(m.open)m.close();document.dispatchEvent(new Event('menu-di'));
  if(window.gtag)gtag('event','select_content',{content_type:'gan-ban',content_id:b.dataset.quanh?'quanh':'mo'});
  const chay=()=>window.moGanBan(!!b.dataset.ngay,b.dataset.quanh);
  if(window.moGanBan)return chay();
  const c=document.createElement('link'),s=document.createElement('script');c.rel='stylesheet';c.href=g.dataset.kieu;s.src=g.dataset.gan;
  let n=2;const xong=()=>--n||chay();c.onload=xong;s.onload=xong;s.onerror=()=>s.remove();document.head.append(c,s)});
m.addEventListener('click',e=>{
  // Bấm ra ngoài bảng hoặc nút Đóng
  if(e.target===m||e.target.closest('.mn-dong'))return m.close();
  const a=e.target.closest('a');if(!a)return;
  if(window.gtag)gtag('event','select_content',{content_type:'menu',content_id:a.textContent.trim()});
  // Cùng trang: đóng bảng trước rồi trình duyệt mới cuộn. Khung chat đang mở thì cũng thu lại
  if(a.getAttribute('href')[0]==='#'){m.close();document.dispatchEvent(new Event('menu-di'))}
});
// Quay lại bằng nút Back từ trang khác thì bảng không còn mở
addEventListener('pageshow',e=>{if(e.persisted&&m.open)m.close()});
nut().forEach(x=>x.setAttribute('aria-expanded','false'));
}
