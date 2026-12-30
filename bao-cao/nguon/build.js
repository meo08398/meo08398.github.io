// Tạo bao-cao/index.html. Chạy từ thư mục gốc của kho: node bao-cao/nguon/build.js
const fs=require('fs'),h=f=>f+'?v='+require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const g=f=>'../'+h(f),s=f=>h('bao-cao/'+f).replace('bao-cao/','');
const the=(id,t)=>`<section class="the" style="padding-block:20px"><h2>${t}</h2><div id="${id}"></div></section>`;
fs.writeFileSync('bao-cao/index.html',`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Báo cáo lượt xem - Mèo Siêu Quậy</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('bc.css')}"></head><body class="bc">
<div class="dau"><div class="in"><a class="ten" href="../"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt=""><span>Mèo Siêu Quậy</span></a><a href="../">Về trang chính</a></div></div>
<main class="in">
<div class="cong" id="cong"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt=""><h1>Báo cáo lượt xem</h1><p>Nhập mật khẩu để xem số liệu của trang du lịch và trang sự kiện.</p>
<form id="form"><label for="mk">Mật khẩu</label><input id="mk" type="password" autocomplete="current-password" aria-describedby="bao" required><button class="nut" id="mo">Xem báo cáo</button><p class="bao" id="bao" role="alert"></p></form><noscript><p>Trang này cần JavaScript để hiện báo cáo.</p></noscript></div>
<div class="so" id="so" hidden><div class="mo"><div><h1>Báo cáo lượt xem</h1><p class="phu" id="luc"></p></div><button type="button" class="thoat" id="thoat">Khóa báo cáo</button></div>
<div class="loc" id="ky" role="group" aria-label="Khoảng thời gian"><button type="button" data-n="7" aria-pressed="false">7 ngày</button><button type="button" data-n="28" aria-pressed="true">28 ngày</button><button type="button" data-n="90" aria-pressed="false">90 ngày</button></div>
<p class="bao" id="bao-so" role="alert"></p>
<dl class="o-so" id="o-so"></dl>
<div class="hai"><section class="the" style="padding-block:20px"><h2>Lượt xem theo ngày</h2><div class="do" id="xem-ngay"></div></section><section class="the" style="padding-block:20px"><h2>Người xem theo ngày</h2><div class="do" id="nguoi-ngay"></div></section></div>
<section class="the rong-ca" style="padding-block:20px"><h2>Giờ nào xem nhiều nhất</h2><div class="do" id="gio"></div></section>
<h2 class="nhom">Nội dung</h2><div class="hai">${the('trang','Trang được xem nhiều nhất')}${the('truc-tiep','Đang được xem, 30 phút qua')}${the('hanh-dong','Người xem làm gì trên trang')}</div>
<h2 class="nhom">Người xem đến từ đâu</h2><div class="hai">${the('kenh','Kênh')}${the('nguon','Nguồn cụ thể')}</div>
<h2 class="nhom">Người xem là ai</h2><div class="hai">${the('moi-cu','Người mới và người quay lại')}${the('noi','Thành phố')}${the('nuoc','Quốc gia')}${the('ngon-ngu','Ngôn ngữ')}</div>
<h2 class="nhom">Thiết bị</h2><div class="hai">${the('may','Loại máy')}${the('he-dh','Hệ điều hành')}${the('trinh-duyet','Trình duyệt')}</div>
<details class="the bang-so"><summary>Xem số từng ngày dạng bảng</summary><div><table><thead><tr><th scope="col">Ngày</th><th scope="col">Lượt xem</th><th scope="col">Người xem</th></tr></thead><tbody id="hang"></tbody></table></div></details>
<details class="the bang-so"><summary>Xem số từng giờ dạng bảng</summary><div><table><thead><tr><th scope="col">Giờ</th><th scope="col">Lượt xem</th><th scope="col">Người xem</th></tr></thead><tbody id="hang-gio"></tbody></table></div></details></div>
</main><script src="${s('bc.js')}"></script></body></html>`);
