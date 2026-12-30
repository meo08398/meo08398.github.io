// Kiểm tra xu-huong.json rồi tạo xu-huong/index.html, ghi ngày vào sitemap.xml. Chạy từ thư mục gốc của kho: node xu-huong/nguon/build.js
// Nội dung nằm sẵn trong HTML để máy tìm kiếm đọc được, nên mỗi lần sửa xu-huong.json phải chạy lại tệp này.
const fs=require('fs'),d=JSON.parse(fs.readFileSync('xu-huong/xu-huong.json')),anh=JSON.parse(fs.readFileSync('nguon/anh.json'));
const bai=JSON.parse(fs.readFileSync('xu-huong/bai-dang.json'));
// Nền tảng: mã, tên, lưu ý, số hashtag ít nhất và nhiều nhất. TikTok và Instagram chỉ nhận tối đa 5, Threads chỉ gắn một chủ đề mỗi bài
const NEN=[['tt','TikTok','Tối đa 5 hashtag',2,5],['fb','Facebook','1–2 hashtag là đủ',1,3],['ig','Instagram','Tối đa 5 hashtag',2,5],['yt','YouTube Shorts','Dùng làm tiêu đề, dưới 100 ký tự',2,3],['th','Threads','Mỗi bài chỉ gắn được một chủ đề',1,1]];
const GOC='https://meo08398.github.io/',U=GOC+'xu-huong/';
const T='Top xu hướng hiện tại: từ khóa hot, nghệ sĩ, phim chiếu rạp, sự kiện',H='Top xu hướng hiện tại',D='Chủ đề và từ khóa đang hot, nghệ sĩ được nghe nhiều, người được bàn luận nhiều, top phim chiếu rạp và sự kiện được chờ đợi ở TP.HCM. Có lý do vì sao hot, bài mẫu và hashtag cho TikTok, Facebook, Instagram, YouTube, Threads.';
const h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8),g=f=>'../'+f+'?v='+h(f),s=f=>f+'?v='+h('xu-huong/'+f);
const e=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const ANH={'phao-hoa':['../su-kien/phao-hoa-nho.webp',760,1139,'Pháo hoa nổ trên đỉnh tòa Bitexco, soi bóng xuống sông Sài Gòn','50% 24%',{tg:'trungydang',page:'https://commons.wikimedia.org/wiki/File:Ban_phao_hoa_giao_thua_,_2015._Saigon_vietnam_-_panoramio.jpg',L:'CC BY 3.0',lu:'https://creativecommons.org/licenses/by/3.0'}]};
for(const[k,a]of Object.entries(anh))ANH[k]=[`../anh/${k}-nho.webp`,640,Math.round(640*a.h/a.w),a.alt,a.pos||'50% 50%',a];

// --- Kiểm tra dữ liệu
const loi=[],bao=x=>loi.push(x),ngay=x=>/^\d{4}-\d\d-\d\d$/.test(x)&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const ktNguon=(t,n)=>{if(!Array.isArray(n)||!n.length||n.some(x=>x.length!==2||!/^https:\/\//.test(x[1])))bao(t+': cần nguồn [tên, link https]')};
if(isNaN(Date.parse(d.cap_nhat))||!/\+07:00$/.test(d.cap_nhat))bao('cap_nhat phải là giờ Việt Nam, dạng 2027-01-05T06:00:00+07:00');
if(d.chu_de.length<5||d.chu_de.length>12)bao('chu_de cần 5–12 mục');
for(const x of[...d.chu_de,...d.nghe_si.bang,...d.su_kien])if(!x.ten||!x.vi_sao)bao((x.ten||'?')+': thiếu ten hoặc vi_sao');else if(x.vi_sao.length>330)bao(x.ten+': vi_sao quá dài');
for(const x of d.chu_de){ktNguon(x.ten,x.nguon);if(!Array.isArray(x.tu_khoa)||!x.tu_khoa.length||x.tu_khoa.length>3)bao(x.ten+': cần 1–3 tu_khoa');
 const b=bai[x.ten];if(!b)bao(x.ten+': thiếu trong bai-dang.json');else for(const[k,t,,tu,den]of NEN){const m=b[k];
  if(!Array.isArray(m)||m.length!==3||!m[0]||!m[1]||!Array.isArray(m[2])){bao(`${x.ten}: ${k} cần [ý tưởng, bài mẫu, [hashtag]]`);continue}
  if(m[0].length>140)bao(`${x.ten}: ý tưởng ${t} quá dài`);if(m[1].length>(k==='yt'?100:k==='th'?300:450))bao(`${x.ten}: bài mẫu ${t} quá dài`);
  if(m[2].length<tu||m[2].length>den)bao(`${x.ten}: ${t} cần ${tu}–${den} hashtag`);if(m[2].some(y=>!(k==='th'?/^[\p{L}\d ]+$/u:/^[\p{L}\d]+$/u).test(y)))bao(`${x.ten}: hashtag ${t} viết liền, không có dấu #`)}
 if(x.muc&&(!['len','ha'].includes(x.muc[0])||!x.muc[1]))bao(x.ten+': muc là ["len" hoặc "ha", căn cứ]')}
for(const x of[...d.su_kien,...d.nghe_si.binh_chon]){ktNguon(x.ten,x.nguon);if(!ngay(x.den)||(x.tu&&(!ngay(x.tu)||x.den<x.tu)))bao(x.ten+': ngày sai')}
for(const x of d.nghe_si.bang){if(x.nguon)ktNguon(x.ten,x.nguon);if(!(x.luot>0)||!(x.bai>0))bao(x.ten+': thiếu luot, bai');if(x.dien&&(!x.dien.chu||!ngay(x.dien.den)))bao(x.ten+': dien sai')}
if(d.nghe_si.bang.some((x,i,a)=>i&&a[i-1].luot<x.luot))bao('nghe_si.bang phải xếp theo luot giảm dần');
if(!ngay(d.nghe_si.den_ngay))bao('nghe_si.den_ngay sai');
const NG=d.nguoi;if(!NG||!/^\d{4}-(0[1-9]|1[0-2])$/.test(NG.thang)||NG.thang>=d.cap_nhat.slice(0,7))bao('nguoi.thang là tháng đã trọn, dạng 2026-10');ktNguon('nguoi',[NG.nguon]);
if(NG.bang.length!==10)bao('nguoi.bang cần đúng 10 người');
for(const x of NG.bang){ktNguon(x.ten,x.nguon);if(!x.ten||!x.vi_sao||x.vi_sao.length>160)bao(x.ten+': vi_sao cần 1–160 ký tự');if(!(x.diem>0))bao(x.ten+': thiếu diem')}
if(NG.bang.some((x,i,a)=>i&&a[i-1].diem<x.diem))bao('nguoi.bang phải xếp theo diem giảm dần');
for(const x of d.chu_de)if(x.anh&&!ANH[x.anh])bao(x.ten+': không có ảnh '+x.anh);
if(d.su_kien.some((x,i,a)=>i&&a[i-1].tu>x.tu))bao('su_kien phải xếp theo ngày');
if(!d.phim||!ngay(d.phim.ngay))bao('phim.ngay sai');ktNguon('phim',[d.phim.nguon]);
if(d.phim.chieu.length<5||d.phim.chieu.length>10)bao('phim.chieu cần 5–10 phim');
for(const x of[...d.phim.chieu,...d.phim.sap]){ktNguon(x.ten,x.nguon);if(!x.loai||!x.tom)bao(x.ten+': thiếu loai hoặc tom');else if(x.tom.length>160)bao(x.ten+': tom quá dài')}
for(const x of d.phim.chieu){if(!(x.ngay_thu>0))bao(x.ten+': ngay_thu là số triệu đồng');if(x.tong!=null&&!(x.tong*1000>=x.ngay_thu))bao(x.ten+': tong là số tỷ đồng, không nhỏ hơn doanh thu một ngày')}
if(d.phim.chieu.some((x,i,a)=>i&&a[i-1].ngay_thu<x.ngay_thu))bao('phim.chieu phải xếp theo ngay_thu giảm dần');
if(d.phim.sap.some((x,i,a)=>!ngay(x.tu)||i&&a[i-1].tu>x.tu))bao('phim.sap: tu là ngày khởi chiếu, xếp theo ngày');
for(const x of d.phim.premiere){ktNguon('premiere '+x.ten,x.nguon);if(!ngay(x.ngay)||x.ngay>d.cap_nhat.slice(0,10))bao('premiere '+x.ten+': ngay là ngày đã diễn ra');if(!x.noi||!x.tom||x.tom.length>160)bao('premiere '+x.ten+': thiếu noi, hoặc tom không đúng 1–160 ký tự');if(!Array.isArray(x.khach)||!x.khach.length||x.khach.length>6)bao('premiere '+x.ten+': cần 1–6 khach')}
if(d.phim.premiere.some((x,i,a)=>i&&a[i-1].ngay<x.ngay))bao('phim.premiere xếp mới nhất trước');
if(loi.length){console.error(loi.join('\n'));process.exit(1)}

// --- Tạo trang
const vn=(x,n)=>x.toLocaleString('vi-VN',n==null?{}:{maximumFractionDigits:n}),dm=x=>+x.slice(8)+'/'+ +x.slice(5,7),khoang=x=>x.tu===x.den?dm(x.tu):`${dm(x.tu)} – ${dm(x.den)}`;
const c=d.cap_nhat,luc=`${c.slice(11,16)} ngày ${dm(c.slice(0,10))}/${c.slice(0,4)}`;
const them=(x,n)=>new Date(Date.parse(x)+n*864e5).toISOString().slice(0,10); // premiere cũ quá 45 ngày thì tự ẩn
const nguon=n=>n?`<p class="lk">${n.map(([a,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">Nguồn: ${e(a)}</a>`).join('')}</p>`:'';
const den=x=>x.den?` data-den="${x.den}"`:'',cot=(x,max)=>`<span class="vach"><i style="width:${(x/max*100).toFixed(1)}%"></i></span>`;
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const nav=[['#chu-de','Từ khóa','M4 17l6-6 4 4 6-8M15 7h5v5'],['#nghe-si','Nghệ sĩ','M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z'],['#nguoi','Bàn luận','',1],['#phim','Phim','M4 5h16v14H4zM8 5v14M16 5v14M4 9.700h4M4 14.300h4M16 9.700h4M16 14.300h4'],['../su-kien/','Sự kiện','M12 3v5M12 16v5M3 12h5M16 12h5M5.600 5.600l3.500 3.500M14.900 14.900l3.500 3.500M5.600 18.400l3.500-3.500M14.900 9.100l3.500-3.500'],['../','Du lịch','M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z']];
const N=d.nghe_si,P=d.phim,mN=N.bang[0].luot,mP=P.chieu[0].ngay_thu;
const tien=x=>x>=1000?vn(x/1000,2)+' tỷ':vn(x)+' triệu';
const chuDe=x=>{const a=ANH[x.anh];return`<li class="muc${a?' co-anh':''}"${den(x)}>${a?`<img src="${g(a[0].slice(3))}" width="${a[1]}" height="${a[2]}" alt="${e(a[3])}" style="object-position:${a[4]}" loading="lazy">`:''}<div class="nd"><h3>${e(x.ten)}</h3>${x.muc?`<p class="muc-nong ${x.muc[0]}"><b>${x.muc[0]==='len'?'▲ Đang lên':'▼ Sắp hạ nhiệt'}</b> ${e(x.muc[1])}</p>`:''}<p>${e(x.vi_sao)}</p><p class="tk"><span>Từ khóa:</span> ${x.tu_khoa.map(e).join(', ')}</p>${nguon(x.nguon)}
<details class="gy"><summary>Gợi ý đăng bài</summary><div class="nt" role="group" aria-label="Chọn nền tảng">${NEN.map(([k,t],i)=>`<button type="button" data-n="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>${NEN.map(([k,t,ghi],i)=>{const[y,m,hs]=bai[x.ten][k],tg=k==='th'?'Chủ đề: '+hs[0]:hs.map(q=>'#'+q).join(' ');return`<div class="bai" data-n="${k}"${i?' hidden':''}><p class="yt"><b>Cách làm:</b> ${e(y)}</p><p class="mau">${e(m)}</p><p class="ht">${e(tg)}</p><button type="button" class="chep" data-chep="${e(k==='th'?m:m+'\n'+tg)}">Chép bài ${t}</button><small>${ghi}</small></div>`}).join('')}</details></div></li>`};
const dau=[['#chu-de','Từ khóa hot',d.chu_de.map(x=>[x.ten,x.den])],['#nghe-si','Nghe nhiều nhất',N.bang.map(x=>[x.ten])],['#su-kien','Sự kiện gần nhất',d.su_kien.map(x=>[x.ten,x.den])],['#phim','Top phim chiếu rạp',[[P.chieu[0].ten]]]];
const A=[...new Set(d.chu_de.map(x=>x.anh).filter(Boolean)),'nha-hat'].map(k=>{const a=ANH[k],b=a[5];return`${a[3]}: <a href="${b.page}" rel="noopener">${b.tg}</a>, ${b.lu?`<a href="${b.lu}" rel="noopener license">${b.L}</a>`:b.L}`});
fs.writeFileSync('xu-huong/index.html',`<!DOCTYPE html>
<html lang="vi" class="js"><head><meta charset="utf-8"><title>${T}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0d0d10"><meta name="description" content="${D}">
<meta property="og:title" content="${H} cùng Mèo Siêu Quậy"><meta property="og:description" content="${D}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><link rel="canonical" href="${U}"><meta property="og:url" content="${U}"><meta property="og:image" content="${U}chia-se.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('xh.css')}">${require('../../nguon/do-luong.js').the}</head><body id="top" class="xh">
<a class="skip" href="#chu-de">Tới bảng xu hướng</a>
<nav aria-label="Các phần của trang"><div class="in"><a class="ten" href="#top"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt=""><span>Mèo Siêu Quậy</span></a>${nav.map(([a,b,p,rong])=>`<a${rong?' class="rong"':''} href="${a}">${p?svg(p):''}<span>${b}</span></a>`).join('')}</div></nav>
<div class="bia-xh"><img src="${g('anh/nha-hat.webp')}" width="1280" height="853" alt="${e(ANH['nha-hat'][3])}" fetchpriority="high"><div class="in"><h1>${H}</h1><p>Mọi người đang nói về điều gì, nghe ai, xem phim gì, chờ sự kiện nào, và vì sao.</p><p class="luc">Cập nhật lúc ${luc}</p>
<ul class="dau">${dau.map(([a,b,xs])=>`<li><a href="${a}"><small>${b}</small>${xs.slice(0,6).map(([t,x])=>`<b${x?` data-den="${x}"`:''}>${e(t)}</b>`).join('')}</a></li>`).join('')}</ul></div></div>
<main>
<section id="chu-de"><div class="in"><h2>Chủ đề và từ khóa đang hot</h2><div class="cho-ai"><p><b>Đang xây kênh?</b> Chọn nơi bạn đăng, mỗi chủ đề sẽ mở sẵn ý tưởng, bài mẫu và hashtag để chép.</p><div class="nt" id="chon-nen" role="group" aria-label="Bạn đăng ở đâu">${NEN.map(([k,t])=>`<button type="button" data-n="${k}" aria-pressed="false">${t}</button>`).join('')}</div></div><p class="sang-bq"><a href="../bi-quyet/">Xem bí quyết xây kênh: đăng mấy bài, giờ nào, mở đầu ra sao</a></p><ol class="cd">${d.chu_de.map(chuDe).join('')}</ol></div></section>
<section id="nghe-si" class="xam"><div class="in"><h2>Nghệ sĩ Việt được nghe nhiều nhất</h2><p class="lead">Lượt nghe 7 ngày trên Spotify Việt Nam, tính tới ${dm(N.den_ngay)}.</p>
<ol class="ns">${N.bang.map(x=>`<li class="muc"><div class="ai"><h3>${e(x.ten)}</h3>${cot(x.luot,mN)}<p class="so"><b>${x.luot>=1e6?vn(x.luot/1e6,1)+' triệu':vn(Math.round(x.luot/1e4)*1e4)}</b> lượt nghe, ${x.bai} bài</p></div><div class="nd"><p>${e(x.vi_sao)}</p>${x.dien?`<p class="dien"${den(x.dien)}>Sắp diễn: ${e(x.dien.chu)}</p>`:''}${nguon(x.nguon)}</div></li>`).join('')}</ol><p class="lk"><a href="${N.nguon[1]}" target="_blank" rel="noopener">Nguồn lượt nghe: ${e(N.nguon[0])}</a></p>
<div class="bc-khoi"><h3 class="phu-de">Đang được bình chọn</h3><ul class="bc">${N.binh_chon.map(x=>`<li class="muc"${den(x)}><h3>${e(x.ten)}</h3><p class="khi">${e(x.han)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul></div></div></section>
<section id="nguoi"><div class="in"><h2>Người được bàn luận nhiều nhất</h2><p class="lead">Bảng tháng ${+NG.thang.slice(5)}/${NG.thang.slice(0,4)}, xếp theo điểm thảo luận do ${e(NG.nguon[0])} chấm.</p>
<ol class="cd nguoi">${NG.bang.map(x=>`<li class="muc"><h3>${e(x.ten)}</h3><p class="so"><b>${vn(x.diem)}</b> điểm</p><p>${e(x.vi_sao)}</p>${nguon(x.nguon)}</li>`).join('')}</ol></div></section>
<section id="su-kien" class="xam"><div class="in"><h2>Sự kiện đang được chờ đợi</h2>
<ul class="sk-ds">${d.su_kien.map(x=>`<li class="muc"${den(x)}><p class="khi">${khoang(x)}${x.mien_phi?'<span>Miễn phí</span>':''}${x.nhan?`<span class="do">${e(x.nhan)}</span>`:''}</p><h3>${e(x.ten)}</h3><p class="noi">${e(x.noi)}</p><p>${e(x.vi_sao)}</p>${nguon(x.nguon)}</li>`).join('')}</ul><p class="trong" id="het-sk" hidden>Danh sách đang chờ cập nhật.</p><p class="nuts"><a class="nut" href="../su-kien/">Xem mọi sự kiện trong 10 ngày tới</a></p></div></section>
<section id="phim"><div class="in"><h2>Top phim chiếu rạp</h2><p class="lead">Xếp theo tiền vé cả nước trong ngày ${dm(P.ngay)}, MoMo ước tính.</p>
<ol class="ns">${P.chieu.map(x=>`<li class="muc"><div class="ai"><h3>${e(x.ten)}</h3>${cot(x.ngay_thu,mP)}<p class="so"><b>${tien(x.ngay_thu)}</b> trong ngày${x.tong?`, tổng ${vn(x.tong,1)} tỷ`:''}</p></div><div class="nd"><p class="loai">${x.viet?'<b>Phim Việt</b>':''}${e(x.loai)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</div></li>`).join('')}</ol><p class="lk"><a href="${e(P.nguon[1])}" target="_blank" rel="noopener">Nguồn doanh thu: ${e(P.nguon[0])}</a></p>
<div class="pre-khoi"><h3 class="phu-de">Premiere vừa diễn ra ở TP.HCM</h3><ul class="sk-ds ba">${P.premiere.map(x=>`<li class="muc" data-den="${them(x.ngay,45)}"><p class="khi">${dm(x.ngay)}</p><h3>${e(x.ten)}</h3><p class="noi">${e(x.noi)}</p><p class="khach"><span>Khách mời:</span> ${x.khach.map(e).join(', ')}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul></div>
<div class="sap-khoi"><h3 class="phu-de">Sắp ra rạp</h3><ul class="sk-ds">${P.sap.map(x=>`<li class="muc" data-den="${x.tu}"><p class="khi">${dm(x.tu)}${x.viet?'<span>Phim Việt</span>':''}</p><h3>${e(x.ten)}</h3><p class="noi">${e(x.loai)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul></div><p class="nuts"><a class="nut" href="../su-kien/?loai=ra-mat#sap-toi">Xem premiere sắp tới</a></p></div></section>
<section id="chia-se"><div class="in"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt="" loading="lazy"><div><h2>Gửi cho hội bạn hóng hớt</h2><p class="nuts"><a class="nut" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(U)}" target="_blank" rel="noopener">Chia sẻ lên Facebook</a><button type="button" class="nut sang gui">Chép link</button></p></div></div></section></main>
<footer><div class="in"><h2>Mèo Siêu Quậy</h2><details class="anh-cr"><summary>Nguồn ảnh</summary>${A.join('<br>')}<br>Ảnh chụp khu vực hoặc các mùa trước, không phải ảnh của chính tin đó. Các ảnh được cắt, chỉnh màu và nén lại từ bản gốc.</details>${require('../../nguon/do-luong.js').ghiChu}<p class="nuts"><a class="nut sang" href="../bao-cao/">Xem báo cáo lượt xem</a></p><p><a href="../">Trang du lịch Sài Gòn</a></p></div></footer>
<script src="${s('xh.js')}"></script>${require('../../hoi-meo/nguon/du-lieu.js').the('../')}</body></html>`);
// Ngày cập nhật trong sitemap.xml ở gốc kho (chỉ sửa dòng của trang này)
const sm=fs.readFileSync('sitemap.xml','utf8'),dong=`<url><loc>${U}</loc><lastmod>${c.slice(0,10)}</lastmod></url>`,cu=/<url><loc>[^<]*\/xu-huong\/<\/loc>.*?<\/url>/;
fs.writeFileSync('sitemap.xml',cu.test(sm)?sm.replace(cu,dong):sm.replace('</urlset>',dong+'\n</urlset>'));
console.log('OK,',d.chu_de.length,'chủ đề,',N.bang.length,'nghệ sĩ,',NG.bang.length,'người được bàn luận,',P.chieu.length,'phim đang chiếu,',d.su_kien.length,'sự kiện');
