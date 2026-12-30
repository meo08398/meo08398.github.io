// Mở và đóng bảng Menu. Nội dung bảng do nguon/menu.js tạo sẵn trong từng trang.
{
const m=document.querySelector('#menu'),nut=()=>document.querySelectorAll('.mn-mo');
const mo=()=>{m.showModal();m.querySelector('.mn-ruot').scrollTop=0;nut().forEach(x=>x.setAttribute('aria-expanded','true'))};
m.addEventListener('close',()=>nut().forEach(x=>x.setAttribute('aria-expanded','false')));
document.addEventListener('click',e=>{const b=e.target.closest('.mn-mo');if(b&&!m.open)mo()});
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
