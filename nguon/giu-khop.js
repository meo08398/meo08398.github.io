// Đoạn mã ngắn đặt đầu mọi trang. Máy người xem có thể còn giữ bản HTML cũ khoảng 10 phút sau mỗi lần đăng,
// trong khi các tệp .js đã là bản mới, nên hai bên lệch nhau. Khi mã của trang báo lỗi lúc mới mở, đoạn này tải lại
// HTML mới; nếu bản mới gọi tệp khác bản đang xem thì mở lại trang một lần. Lỗi thật thì không mở lại. README: "Đăng bản mới".
const ma=()=>{let x=0;const h=async e=>{const t=e.target,n=e.filename||t&&t.tagName==='SCRIPT'&&t.src||e.reason&&e.reason.stack||'';
 if(x||!n.includes(location.origin+'/')||performance.now()>3e4)return;x=1;
 try{const k='mo-lai',r=await fetch(location.pathname,{cache:'reload'}),s=await r.text();if(!r.ok||Date.now()-(sessionStorage.getItem(k)||0)<6e5)return;
  if(document.readyState==='loading')await new Promise(o=>addEventListener('DOMContentLoaded',o));
  const c=document.documentElement.outerHTML;if((s.match(/\?v=\w{8}/g)||[]).every(v=>c.includes(v)))return;
  sessionStorage.setItem(k,Date.now());location.reload()}catch{}};
 addEventListener('error',h,true);addEventListener('unhandledrejection',h)};
module.exports='<script>('+ma.toString().replace(/\n\s*/g,'')+')()</script>';
