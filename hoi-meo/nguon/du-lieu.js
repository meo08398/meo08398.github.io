// Phần Hỏi Mèo dùng khi tạo trang. nguon/build.js gọi hàm này để ghi hoi-meo/du-lieu.json từ chính nội dung trang du lịch,
// nên sửa giờ, giá vé trong nguon/build.js rồi chạy lại là Mèo trả lời theo bản mới.
const fs=require('fs'),h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
// Tên gọi khác mà người xem hay gõ. Dấu ! đứng trước: chỉ nhận khi gõ có dấu, vì bỏ dấu dễ lẫn sang từ khác
const goi={
'dinh-doc-lap':['dinh độc lập','dinh thống nhất','hội trường thống nhất'],
'chung-tich':['chứng tích','chứng tích chiến tranh','bảo tàng chiến tranh'],
'duc-ba':['đức bà','nhà thờ đức bà'],
'buu-dien':['bưu điện'],
'ben-thanh':['bến thành','chợ bến thành'],
'nha-hat':['nhà hát thành phố','nhà hát lớn','nhà hát','nguyễn huệ','phố đi bộ'],
'my-thuat':['mỹ thuật','bảo tàng mỹ thuật'],
'thao-cam-vien':['thảo cầm viên','sở thú','vườn thú','bảo tàng lịch sử'],
'ngoc-hoang':['ngọc hoàng','phước hải tự'],
'tan-dinh':['tân định','nhà thờ hồng','nhà thờ màu hồng'],
'bach-dang':['bạch đằng','buýt sông','bus sông','xe buýt sông','water bus','waterbus','saigon waterbus'],
'landmark-81':['landmark','landmark 81','tòa nhà cao nhất'],
'thien-hau':['thiên hậu','chùa bà thiên hậu','chùa bà chợ lớn'],
'binh-tay':['bình tây','chợ bình tây','chợ lớn'],
'cu-chi':['củ chi','địa đạo'],
'can-gio':['cần giờ','đảo khỉ','rừng ngập mặn','rừng sác'],
'thu-dau-mot':['thủ dầu một','chùa bà bình dương'],
'vung-tau':['vũng tàu','bãi sau','bãi trước','bạch dinh'],
'con-dao':['côn đảo','đầm trầu','hàng dương']};
const sach=s=>s.replace(/<[^>]+>/g,'').trim();
module.exports=({areas,to,sum,thich,short,trips,M,html,gan})=>{
 const dia=areas.flatMap(a=>a[3].map(([id,ten,mo_ta,dc,gio,ve])=>{
  if(!goi[id])throw Error('hoi-meo: thiếu tên gọi cho '+id);
  return{id,ten,khu:short[a[0]],kv:a[0],...(gan.includes(id)?{gan:true}:{}),tom:sum[id],mo_ta,dc,gio,ve,goi:goi[id],duong:M+encodeURIComponent((to[id]||ten+', '+dc)+', TP Hồ Chí Minh')}}));
 const dl=html.split('<section id="di-lai"')[1].split('</section>')[0];
 const di_lai=[...dl.matchAll(/<div><h3>(.*?)<\/h3><p>(.*?)<\/p>(?:<a href="(.*?)"[^>]*>Nguồn: (.*?)<\/a>)?/g)].map(x=>({ten:sach(x[1]),chu:sach(x[2]),nguon:x[3]?[x[4],x[3]]:null}));
 if(di_lai.length<4)throw Error('hoi-meo: không đọc được phần Đi lại');
 fs.writeFileSync('hoi-meo/du-lieu.json',JSON.stringify({dia,thich:thich.map(([id,ten,ds])=>({id,ten,ds})),lich_trinh:trips.map(([ten,phu,buoc])=>({ten,phu,buoc:buoc.map(b=>[b[0],b[1]])})),di_lai}));
};
// Thẻ nhúng vào cuối trang. goc: đường dẫn từ trang đó về thư mục gốc ('' hoặc '../')
module.exports.the=goc=>`<link rel="stylesheet" href="${goc}hoi-meo/hoi.css?v=${h('hoi-meo/hoi.css')}"><script src="${goc}hoi-meo/hoi.js?v=${h('hoi-meo/hoi.js')}" data-goc="${goc}" data-v="${h('hoi-meo/tra-loi.js')}" defer></script>`;
