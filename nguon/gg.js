// Link đọc và viết đánh giá trên Google Maps. Chỉ dẫn sang Google, không chép sao hay lời đánh giá về trang.
// Mỗi nơi ghi [mã địa điểm, tên trên Google Maps]: địa điểm và chỗ chơi tối ở nguon/google-maps.json, quán ăn ở trường google trong xu-huong/xu-huong.json. Không chắc thì bỏ trống.
// Lấy mã: mở đúng nơi đó trên Google Maps, đợi địa chỉ trên thanh trình duyệt có !1s0x..., rồi chạy
//   node nguon/gg.js "<địa chỉ đó>" 10.7675 106.6945      (hai số cuối là toa_do của nơi đó trên trang)
const ma=(a,b)=>{const le=x=>{const h=x.replace(/^0x/,'').padStart(16,'0');return Buffer.from(h,'hex').reverse()};return Buffer.concat([Buffer.from([0x0a,0x12,0x09]),le(a),Buffer.from([0x11]),le(b)]).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const dung=g=>Array.isArray(g)&&g.length===2&&/^ChIJ[\w-]{23}$/.test(g[0])&&typeof g[1]==='string'&&!!g[1].trim();
const link=g=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(g[1])+'&query_place_id='+g[0];
// Câu nói rõ đánh giá đi đâu, đặt cạnh link
const giai='“Đánh giá Google” mở Google Maps: bài viết ở đó công khai, cần đăng nhập Google. Cảm nhận trong Hộ chiếu Sài Gòn chỉ nằm trên máy bạn.';
const nut=(g,ten)=>g?`<a class="gm" href="${link(g).replace(/&/g,'&amp;')}" target="_blank" rel="noopener">Đánh giá Google<span class="vh"> về ${ten}</span></a>`:'';
module.exports={ma,dung,link,giai,nut};
if(require.main===module){const u=decodeURIComponent(process.argv[2]||''),m=/!1s(0x[0-9a-f]+):(0x[0-9a-f]+)/.exec(u),t=/!3d(-?[\d.]+)!4d(-?[\d.]+)/.exec(u),n=/\/place\/([^/]+)\//.exec(u);
  if(!m||!t){console.error('Địa chỉ chưa có !1s0x... và !3d...: mở đúng một nơi, đợi vài giây rồi chép lại.');process.exit(1)}
  console.log(JSON.stringify([ma(m[1],m[2]),n?n[1].replace(/\+/g,' ').normalize('NFC'):'']));
  const a=+process.argv[3],b=+process.argv[4];if(a&&b){const d=Math.round(Math.hypot((t[1]-a)*110600,(t[2]-b)*109350));console.log(d>150?'KHÔNG KHỚP, đừng dùng:':'Khớp:','cách toa_do trên trang '+d+' m. Vẫn phải so tên và số nhà.');if(d>150)process.exit(1)}}
