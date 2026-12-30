// Dự báo thời tiết cho từng sự kiện và ký hiệu trên lịch. Trình duyệt của người xem tự tải từ Open-Meteo, dự phòng là MET Norway, đều không cần khóa.
// Trang vẫn chạy bình thường khi không tải được. Ngưỡng, nguồn và cách xem thử: README, phần Thời tiết.
(g=>{
const L=g.Lich||require('./lich.js'),CO=typeof document!=='undefined';
// Nơi xem dự báo: tọa độ cố định của khu tổ chức, không dùng vị trí của người xem
const NOI={'sai-gon':[10.776,106.703],'binh-duong':[11.053,106.679],'vung-tau':[10.346,107.084],'can-gio':[10.411,106.954],'con-dao':[8.683,106.607]};
const XA=[['vung-tau',/Vũng Tàu|Long Hải|Long Sơn|Thắng Tam|Hồ Tràm/],['binh-duong',/Bình Dương|Thủ Dầu Một|Đại Nam/],['can-gio',/Cần Giờ/],['con-dao',/Côn Đảo/]];
const noiCua=e=>e.khu!=='xa'?'sai-gon':(XA.find(([,r])=>r.test(e.dia_diem+' '+(e.ban_do||'')+' '+e.ten))||[null])[0];
const NGUONG={ngay:10,chac:5,nong:35,uvTo:8,uvGat:11,mua24:50,mua12:25,mua:1,kha:50,co:30,gio:62};
// ---- Chữ hiện trên trang, đủ hai ngôn ngữ ----
const VI={
 thu:['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],
 loai:{'mua-to':'Mưa to','dong':'Có thể có dông','mua':'Dễ có mưa','mua-nhe':'Có thể mưa','nang-gat':'Nắng gắt','nang':'Trời nắng','may':'Nhiều mây','dem':'Khô ráo'},
 kha:p=>'khả năng mưa '+p+'%',mm:m=>'khoảng '+m+' mm',do_:(a,b)=>a===b?b+'°C':a+'–'+b+'°C',gio:(a,b)=>a+'–'+b+' giờ',caNgay:'ban ngày',gioGiat:'gió giật mạnh',
 xa:'Còn xa, có thể đổi.',chua:d=>'Chưa có dự báo cho ngày này. Xem lại từ '+d+'.',dang:'Đang xem dự báo thời tiết…',
 meo:{trong:'Trong nhà, không lo nắng mưa.',trongMua:'Trong nhà, chỉ cần áo mưa lúc đi đường.',gio:'Gió giật mạnh, tránh đứng gần cây và biển quảng cáo.',dong:'Mang áo mưa. Nghe sấm thì vào nhà, tránh gốc cây.',muaTo:'Mang áo mưa, bọc điện thoại, hỏi lại ban tổ chức trước khi đi.',mua:'Nhớ mang ô hoặc áo mưa.',muaNhe:'Nên mang theo ô gấp.',nangMua:'Mang nón, nước uống và cả ô.',gat:'Đội nón, thoa kem chống nắng, mang nước, tránh nắng buổi trưa.',nang:'Nhớ mang nón và nước uống.',nong:'Trời nóng, nhớ uống đủ nước.',mat:'Trời mát, dễ đi bộ.',thuong:'Dễ đi bộ, không cần áo mưa.'},
 canh:'Xem tin bão, mưa lớn chính thức',
 ngay:'Thời tiết Sài Gòn cả ngày',
 kyNang:'Nắng gắt: từ 35°C hoặc chỉ số UV từ 11',kyMua:'Mưa to: trên 50 mm một ngày hoặc trên 25 mm trong 12 giờ',
 khong:n=>'Từ nay đến '+n+' chưa có ngày nào nắng gắt hay mưa to.',
 nguon:(t)=>['Dự báo tải lúc '+t+', có cho tối đa 10 ngày tới, càng xa càng dễ đổi. Số liệu: ',', Mèo gộp theo giờ sự kiện.'],
 bao:['Đây không phải tin cảnh báo bão. Tin bão chính thức: ','Trung tâm Dự báo Khí tượng Thủy văn Quốc gia','.'],
 loi:['Chưa tải được dự báo thời tiết. Xem tại ','Trung tâm Dự báo Khí tượng Thủy văn Quốc gia','.'],
 mau:'Số liệu mẫu để xem thử, không phải dự báo thật.',
 rieng:'Dự báo thời tiết tải thẳng từ Open-Meteo hoặc Viện Khí tượng Na Uy (MET Norway). Trang chỉ gửi tọa độ khu tổ chức sự kiện, không gửi vị trí của bạn. Như khi mở mọi trang web, các nơi này thấy địa chỉ mạng của máy bạn.',
 link:'https://www.nchmf.gov.vn/kttv/'};
const gioEn=h=>(h%12||12)+(h>=12&&h<24?' pm':' am');
const EN={
 thu:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
 loai:{'mua-to':'Heavy rain','dong':'Thunderstorms possible','mua':'Rain likely','mua-nhe':'Rain possible','nang-gat':'Strong sun','nang':'Sunny','may':'Cloudy','dem':'Mostly dry'},
 kha:p=>p+'% chance of rain',mm:m=>'about '+m+' mm',do_:VI.do_,gio:(a,b)=>gioEn(a)+'–'+gioEn(b),caNgay:'daytime',gioGiat:'strong gusts',
 xa:'Still far off, may change.',chua:d=>'No forecast for this day yet. Check again from '+d+'.',dang:'Checking the forecast…',
 meo:{trong:'Indoors, so no weather worries.',trongMua:'Indoors. Just bring a raincoat for the way there.',gio:'Strong gusts, so keep away from trees and billboards.',dong:'Bring a raincoat. If you hear thunder, go indoors and stay away from trees.',muaTo:'Bring a raincoat, keep your phone dry and check with the organiser before you go.',mua:'Bring an umbrella or raincoat.',muaNhe:'Pack a folding umbrella.',nangMua:'Bring a hat, water and an umbrella.',gat:'Wear a hat and sunscreen, carry water and avoid the midday sun.',nang:'Bring a hat and water.',nong:'It will be hot, so drink plenty of water.',mat:'Pleasantly cool for walking.',thuong:'Good for walking, no raincoat needed.'},
 canh:'See official storm and heavy rain bulletins',
 ngay:'Saigon weather, whole day',
 kyNang:'Strong sun: 35°C or more, or UV index 11 or more',kyMua:'Heavy rain: over 50 mm in a day, or over 25 mm in 12 hours',
 khong:n=>'No day of strong sun or heavy rain from now to '+n+'.',
 nguon:t=>['Forecast loaded at '+t+', covering up to the next 10 days. The further off, the less certain. Data: ',', combined by event hours for this site.'],
 bao:['This is not a storm warning. Official storm bulletins: ','National Centre for Hydro-Meteorological Forecasting','.'],
 loi:['The weather forecast could not be loaded. Check the ','National Centre for Hydro-Meteorological Forecasting','.'],
 mau:'Preview with sample figures, not a real forecast.',
 rieng:'The weather forecast comes straight from Open-Meteo or MET Norway. This site sends only the coordinates of the event area, never your location. As with any website you open, they see your network address.',
 link:'https://www.nchmf.gov.vn/KttvsiteE/en-US/2/index.html'};
const enCo=CO&&document.documentElement.lang==='en',C=enCo?EN:VI;
const dm=n=>{const t=L.tach(n);return enCo?t.d+' '+'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[t.m-1]:t.d+'/'+t.m};

// ---- Giờ của sự kiện: đọc trường gio, trả về [giờ bắt đầu, giờ kết thúc] tính từ 0 giờ ngày n; quá nửa đêm thì trên 24 ----
const NGAY=[8,18]; // chưa rõ giờ thì xem cả ban ngày
const gioCua=(e,n=e.a)=>{
  let s=(e.gio||'').replace(/(\d)h(\d\d)?/g,(_,a,b)=>a+':'+(b||'00'));
  const so=x=>{const m=/(\d{1,2}):(\d\d)/.exec(x);return+m[1]+m[2]/60};
  const mot=e.a===e.b;
  // "0:00–0:15 rạng sáng 1/1" của sự kiện bắt đầu 31/12: rạng sáng hôm sau
  const rs=/^(\d{1,2}:\d\d)\s*–\s*(\d{1,2}:\d\d) rạng sáng (\d{1,2})\/(\d{1,2})/.exec(s);
  if(rs){const t=L.tach(e.a),k=(e.a+(t.d===+rs[3]&&t.m===+rs[4]?0:1)-n)*24;return[so(rs[1])+k-1,so(rs[2])+k+1]}
  // Bỏ các vế chỉ đúng cho một ngày riêng trong chuỗi nhiều ngày
  if(!mot)s=s.split(/, (?=\D)/).filter(x=>!/\d{1,2}\/\d{1,2}/.test(x)).join(', ');
  const T='(\\d{1,2}:\\d\\d)',ds=s.match(/\d{1,2}:\d\d/g)||[];
  if(!ds.length)return/tối/i.test(s)?[18,23]:NGAY;
  if(/^Đến \d/.test(s))return[NGAY[0],so(ds[0])];
  const kh=[...s.matchAll(new RegExp(T+'\\s*–\\s*'+T,'g'))];
  if(kh.length){const a=so(kh[0][1]);let b=so(kh[kh.length-1][2]);if(b<=a)b+=24;return[a,b]}
  const den=new RegExp(T+'.*đến '+T).exec(s);if(den){const a=so(den[1]);let b=so(den[2]);if(b<=a)b+=24;return[a,b]}
  const xs=ds.map(so),a=Math.min(...xs),b=Math.max(...xs);
  if(/từ \d/i.test(s)&&xs.length===1)return[a,a>=17?a+4:Math.max(a+3,mot?18:21)];
  return[a,b+3]};
// Ngày nên xem cho sự kiện nhiều ngày: hôm nay nếu còn giờ, không thì ngày mở cửa kế tiếp
const ngayXem=(e,n,bay)=>{const nghi=/nghỉ thứ Hai/.test(e.gio||'');let x=Math.max(e.a,n);
  if(bay!==undefined&&x===Math.floor(bay/24)&&gioCua(e,x)[1]<=bay%24)x++;
  if(nghi&&L.tach(x).w===1)x++;return x>e.b?null:x};
// Trong nhà hay ngoài trời: ưu tiên trường cho trong su-kien.json, không có thì đoán theo tên nơi; không chắc thì null
const NGOAI=/Phố đi bộ|[Cc]ông viên|Quảng trường|Thảo Cầm Viên|bãi xe|Bãi |[Tt]ường|ngoài trời|Bến Bình Đông|Bến Bạch Đằng|[Đđ]ầu hầm|Trụ sở UBND|^Đường |Nhà thờ|Đại Nam|Vạn Phúc City|khắp thành phố/;
const TRONG=/Nhà hát|Phòng trà|Union Square|Nhà thi đấu|Bảo tàng|Flagship|Vincom|AEON|Gigamall|Parc Mall|Gallery|Concert Hall|SECC|Cat&Mouse|Galaxy|[Tt]ầng |Nhà Thiếu nhi|Nhà ga|Cung Văn hóa|Art Space|MO:MENT|Hội Mỹ thuật/;
const choCua=e=>e.cho||(NGOAI.test(e.dia_diem)||/ngoài trời/i.test(e.gio||'')?'ngoai-troi':TRONG.test(e.dia_diem)?'trong-nha':null);

// ---- Số liệu ----
let kho=null; // {luc: lúc tải, ngay: ngày đầu, d: {nơi: {nhiet, mua, kha, ma, uv, gio}}}
const BIEN={nhiet:'temperature_2m',mua:'precipitation',kha:'precipitation_probability',ma:'weather_code',uv:'uv_index',gio:'wind_gusts_10m'};
const doc=(ds,noi,luc)=>{ // câu trả lời của Open-Meteo thành kho; sai dạng thì ném lỗi
  const xs=Array.isArray(ds)?ds:[ds],m=/^(\d{4})-(\d\d)-(\d\d)T00:00/.exec(xs[0].hourly.time[0]),k={luc,ngay:L.ngay(+m[1],+m[2],+m[3]),d:{}};
  if(xs.length!==noi.length)throw Error('thiếu nơi');
  noi.forEach((n,i)=>{const h=xs[i].hourly;k.d[n]={};for(const b in BIEN){if(!Array.isArray(h[BIEN[b]]))throw Error('thiếu '+b);k.d[n][b]=h[BIEN[b]]}});
  return k};
// Nguồn dự phòng MET Norway: 60 giờ đầu theo từng giờ, sau đó 6 giờ một mốc, tới khoảng 9 ngày, không có khả năng mưa. Đổi về cùng dạng với Open-Meteo
const docMet=(xs,noi,luc)=>{
  const ngay=Math.floor((luc/36e5+7)/24),k={luc,ngay,nguon:'met',d:{}},n=(NGUONG.ngay+1)*24;
  const maCua=c=>!c?null:/thunder/.test(c)?95:/heavyrain/.test(c)?65:/rain|sleet/.test(c)?61:/fog/.test(c)?45:/clearsky|fair/.test(c)?1:/partlycloudy/.test(c)?2:3;
  noi.forEach((x,j)=>{const d=k.d[x]=Object.fromEntries(Object.keys(BIEN).map(b=>[b,Array(n).fill(null)])),ts=xs[j].properties.timeseries.map(t=>({h:Date.parse(t.time)/36e5+7-ngay*24,...t.data}));
    if(!ts.length)throw Error('trống');
    ts.forEach((t,i)=>{const sau=ts[i+1],i1=t.instant.details,m=t.next_1_hours||t.next_6_hours,dai=t.next_1_hours?1:6,buoc=sau?sau.h-t.h:1;
      for(let q=0;q<buoc;q++){const h=t.h+q;if(h<0||h>=n)continue;const u=sau?q/buoc:0,may=i1.cloud_area_fraction;
        d.nhiet[h]=i1.air_temperature+(sau?(sau.instant.details.air_temperature-i1.air_temperature)*u:0);
        d.ma[h]=maCua(m?.summary?.symbol_code);
        if(i1.ultraviolet_index_clear_sky!=null&&!(may>60))d.uv[h]=i1.ultraviolet_index_clear_sky;
        if(i1.wind_speed_of_gust!=null)d.gio[h]=i1.wind_speed_of_gust*3.6}
      if(m)for(let q=1;q<=Math.min(dai,buoc);q++){const h=t.h+q;if(h>=0&&h<n)d.mua[h]=(m.details?.precipitation_amount||0)/dai}});
    // Giờ đã qua trong ngày hôm nay không có trong câu trả lời: để trống
  });return k};
const to=x=>x.length?Math.max(...x):null;
// Tóm tắt từ giờ a tới giờ b của ngày n. Mưa, khả năng mưa và gió giật của Open-Meteo là của một giờ trước mốc
const tom=(noi,n,a,b)=>{
  const d=kho&&kho.d[noi];if(!d)return null;const o=(n-kho.ngay)*24;if(n<kho.ngay||n>kho.ngay+NGUONG.ngay)return null;
  const A=Math.floor(a),B=Math.max(Math.ceil(b),A+1),cat=(x,p,q)=>x.slice(o+p,o+q+1).filter(v=>v!=null);
  const T=cat(d.nhiet,A,B),R=cat(d.mua,A+1,B);if(T.length<(B-A)/2||!R.length)return null;
  const tong=R.reduce((x,y)=>x+y,0);let m12=0;for(let i=0;i<R.length;i++)m12=Math.max(m12,R.slice(i,i+12).reduce((x,y)=>x+y,0));
  const K=to(cat(d.kha,A+1,B)),uv=to(cat(d.uv,A,B))||0,ma=cat(d.ma,A,B),gio=to(cat(d.gio,A+1,B))||0,t1=Math.round(to(T)),t0=Math.round(-to(T.map(x=>-x)));
  const nangTo=uv>=NGUONG.uvTo||t1>=NGUONG.nong,muaTo=tong>NGUONG.mua24||m12>NGUONG.mua12;
  const ngayGio=uv>=1,quang=ma.filter(x=>x<=2).length>=ma.length/2;
  const loai=muaTo?'mua-to':ma.some(x=>x>=95)&&(tong>=NGUONG.mua||K>=NGUONG.co)?'dong':tong>=NGUONG.mua&&(K===null||K>=NGUONG.co)||K>=NGUONG.kha?'mua':K>=NGUONG.co||tong>=NGUONG.mua?'mua-nhe':t1>=NGUONG.nong||uv>=NGUONG.uvGat?'nang-gat':!ngayGio?'dem':quang||nangTo?'nang':'may';
  return{t0,t1,tong,m12,K,uv,gio,loai,nangTo,muaTo,ngayGio,chac:n-kho.ngay<=NGUONG.chac}};
// Ngày đáng chú ý trên lịch, ngưỡng cao hơn để chỉ ngày khác thường mới có ký hiệu
const dacBiet=n=>{const x=tom('sai-gon',n,0,24);return!x?null:x.muaTo?'mua-to':x.t1>=NGUONG.nong||x.uv>=NGUONG.uvGat?'nang-gat':null};
const meoCua=(x,cho)=>{const M=C.meo,uot=/^(mua|dong)/.test(x.loai);
  if(cho==='trong-nha')return uot||x.gio>=NGUONG.gio?M.trongMua:M.trong;
  if(x.loai==='mua-to')return M.muaTo;if(x.loai==='dong')return M.dong;
  if(x.gio>=NGUONG.gio)return M.gio;
  if(uot)return x.nangTo?M.nangMua:x.loai==='mua'?M.mua:M.muaNhe;
  return x.nangTo&&x.uv>=NGUONG.uvTo?M.gat:x.t1>=NGUONG.nong?M.nong:x.ngayGio&&x.uv>=3?M.nang:x.t1<=27?M.mat:M.thuong};

g.ThoiTiet={noiCua,gioCua,ngayXem,choCua,doc,docMet,tom,dacBiet,meoCua,NGUONG,VI,EN,nap:k=>{kho=k},NOI};
if(!CO){module.exports=g.ThoiTiet;return}

// ---- Vẽ ----
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const MAY='M7 17a4 4 0 0 1-.5-8A5.500 5.500 0 0 1 17 8.500a4 4 0 0 1 0 8.500z',MAYT='M7 14a4 4 0 0 1-.5-8A5.500 5.500 0 0 1 17 5.500a4 4 0 0 1 0 8.500z',TIA='M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800',MT='M12 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z';
const HINH={'nang-gat':[MT,TIA],'nang':[MT,TIA],'may':[MAY,''],'mua-to':[MAYT,'M7 16.500l-1.800 5M12 16.500l-1.800 5M17 16.500l-1.800 5'],'mua':[MAYT,'M8.500 17l-1 3M14.500 17l-1 3'],'mua-nhe':[MAYT,'M11.500 17l-1 3'],'dong':[MAYT,'M13 13l-3 4.500h4L11 22'],'dem':['M20 14.500A8.500 8.500 0 1 1 10.500 4a6.800 6.800 0 0 0 9.500 10.500z','']};
const hinh=k=>{const i=el('i','tm-h h-'+k);i.setAttribute('aria-hidden','true');i.innerHTML='<svg viewBox="0 0 24 24"><path class="tm-n" d="'+HINH[k][0]+'"/>'+(HINH[k][1]?'<path d="'+HINH[k][1]+'"/>':'')+'</svg>';return i};
const lien=(chu,u)=>{const a=el('a','',chu);a.href=u;a.target='_blank';a.rel='noopener';return a};
let trang='dang'; // dang tải, xong, loi
const cho=new Set(),can=new Set(['sai-gon']); // phần đang chờ số liệu; các nơi cần xem
const bayGio=()=>(Date.now()+7*36e5)/36e5; // giờ Việt Nam tính từ 1/1/1970
const chuKhung=([a,b])=>a===NGAY[0]&&b===NGAY[1]?C.caNgay:C.gio((Math.floor(a)+24)%24,Math.ceil(b)%24||24);
const chuChinh=x=>{const p=el('p','tm-c');p.append(el('b','',C.do_(x.t0,x.t1)),' · '+C.loai[x.loai]);
  const them=x.tong>=NGUONG.mua&&/^(mua|dong)/.test(x.loai)?C.mm(Math.round(x.tong)):null;
  const phu=[x.K!==null&&x.loai!=='mua-nhe'||x.K>=NGUONG.co?C.kha(x.K):null,them,x.gio>=NGUONG.gio?C.gioGiat:null].filter(Boolean).join(', ');if(phu)p.append(', '+phu);return p};
const nangNe=x=>x.muaTo||x.loai==='dong'||x.gio>=NGUONG.gio;
const dien=(o,ve)=>{const lam=()=>{const r=trang==='dang'?null:ve();
    if(trang==='dang'){o.replaceChildren(el('p','tm-p',C.dang));o.className=o.dataset.c+' tm-cho';o.hidden=false}
    else{o.replaceChildren(...(r||[]));o.className=o.dataset.c;o.hidden=!r}};
  if(cho.size>800)for(const x of[...cho])x.o.isConnected||cho.delete(x);
  cho.add({o,lam});lam();return o};
const khung=c=>{const o=el('div',c);o.dataset.c=c;return o};
// Dòng thời tiết của một sự kiện. n: ngày đang xem; nay: hôm nay; lich: true khi nằm trong bảng của một ngày
const suKien=(e,n,nay,lich)=>{
  const noi=noiCua(e),x=lich?n:ngayXem(e,n,n===nay&&Math.floor(bayGio()/24)===n?bayGio():undefined);if(!noi||x===null){const o=khung('tm');o.hidden=true;return o}
  if(x-nay<=NGUONG.ngay&&!can.has(noi)){can.add(noi);if(trang==='xong')setTimeout(tai,50)}
  return dien(khung('tm'),()=>{
    const k=gioCua(e,x),nayThat=Math.floor(bayGio()/24)===x,bd=nayThat?Math.max(k[0],Math.min(Math.floor(bayGio()%24),k[1]-1)):k[0];
    if(!kho||trang==='loi')return null;
    if(x>kho.ngay+NGUONG.ngay)return lich?null:[el('p','tm-p',C.chua(dm(x-NGUONG.ngay)))];
    const t=tom(noi,x,bd,k[1]);if(!t)return null;
    const d=el('div');d.append(chuChinh(t),el('p','tm-m',meoCua(t,choCua(e))));
    const p=el('p','tm-p',(lich?'':C.thu[L.tach(x).w]+' '+dm(x)+', ')+chuKhung([bd,k[1]])+'.'+(t.chac?'':' '+C.xa));
    if(lich)p.textContent=p.textContent.charAt(0).toUpperCase()+p.textContent.slice(1);
    if(nangNe(t))p.append(' ',lien(C.canh,C.link));if(mau)p.append(' ',el('b','',C.mau));
    d.append(p);return[hinh(t.loai),d]})};
// Cả ngày ở trung tâm thành phố, đầu bảng của ngày đang chọn
const caNgay=n=>dien(khung('tm tm-ngay'),()=>{
  if(!kho||trang==='loi')return null;if(n>kho.ngay+NGUONG.ngay)return[el('p','tm-p',C.chua(dm(n-NGUONG.ngay)))];
  const t=tom('sai-gon',n,0,24),b=dacBiet(n);if(!t)return null;const d=el('div');d.append(chuChinh(t));
  const p=el('p','tm-p',C.ngay+'.'+(t.chac?'':' '+C.xa));if(nangNe(t)||b==='mua-to')p.append(' ',lien(C.canh,C.link));if(mau)p.append(' ',el('b','',C.mau));d.append(p);return[hinh(b||t.loai),d]});
// Ký hiệu trong ô lịch
const oLich=(b,n)=>{const goc=b.getAttribute('aria-label'),lam=()=>{b.querySelector('.tm-h')?.remove();b.setAttribute('aria-label',goc);const k=trang==='xong'&&dacBiet(n);if(!k)return;
    let s=b.querySelector('small');if(!s){s=el('small');b.append(s)}s.append(hinh(k));b.setAttribute('aria-label',goc+', '+C.loai[k].toLowerCase())};
  cho.add({o:b,lam});lam()};
const veChung=()=>{
  const k=document.getElementById('tm-ky'),s=document.getElementById('tm-nguon'),r=document.getElementById('tm-rieng');if(!k)return;if(r)r.textContent=C.rieng;
  k.replaceChildren();s.replaceChildren();
  if(trang==='loi'){s.append(C.loi[0],lien(C.loi[1],C.link),C.loi[2]);return}
  const a=el('li'),b=el('li');a.append(hinh('nang-gat'),C.kyNang);b.append(hinh('mua-to'),C.kyMua);k.append(a,b);if(trang!=='xong')return;
  const xs=[...Array(NGUONG.ngay+1).keys()].map(i=>kho.ngay+i).filter(n=>tom('sai-gon',n,8,18)||tom('sai-gon',n,0,24));if(xs.length&&!xs.some(dacBiet))k.append(el('li','',C.khong(dm(xs[xs.length-1]))));
  const t=new Date(kho.luc+7*36e5),[x,y]=C.nguon(t.getUTCHours()+':'+String(t.getUTCMinutes()).padStart(2,'0')+', '+dm(Math.floor(t/864e5)));
  if(mau){s.append(el('b','',C.mau));return}
  s.append(x,kho.nguon==='met'?lien('MET Norway','https://www.met.no/en'):lien('Open-Meteo','https://open-meteo.com/'),' (',lien('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),')'+y+' ',C.bao[0],lien(C.bao[1],C.link),C.bao[2])};
const veLai=()=>{for(const x of[...cho])x.o.isConnected?x.lam():cho.delete(x);veChung()};

// ---- Tải: giữ trong máy người xem 3 giờ; quá 3 giờ mà mất mạng thì dùng tạm bản cũ tới 24 giờ ----
const KHOA='thoi-tiet-1',HAN=3*36e5,TOI_DA=24*36e5;
const mau=/^(mua|nang|loi)$/.exec(new URLSearchParams(location.search).get('thoi-tiet')||'')?.[0]; // ?thoi-tiet=mua để xem thử
const taoMau=()=>{const ngay=Math.floor(bayGio()/24),n=264,q=f=>Array.from({length:n},(_,i)=>f(i%24,Math.floor(i/24))),to_=mau==='mua',d={};
  for(const k in NOI)d[k]={nhiet:q((h,i)=>(to_?25:29)+(h>6&&h<18?7-Math.abs(12-h):0)+i%2),mua:q((h,i)=>to_&&i%3===1&&h>12&&h<22?7:0),kha:q((h,i)=>to_?i%3===1&&h>12?90:20:5),ma:q((h,i)=>to_&&i%3===1&&h>12?(i%2?65:95):1),uv:q(h=>h>6&&h<18?(to_?7:11.5)-1.500*Math.abs(12-h):0).map(x=>Math.max(0,x)),gio:q((h,i)=>to_&&i===4?70:20)};
  return{luc:Date.now(),ngay,d}};
let dangTai=null;
const dung=k=>{kho=k;trang='xong'};
const tai=()=>{
  if(mau){if(mau==='loi')trang='loi';else dung(taoMau());veLai();return}
  const nay=Math.floor(bayGio()/24),noi=[...can],du=k=>k&&k.d&&k.ngay===nay&&noi.every(x=>k.d[x]),moi=k=>Date.now()-k.luc<HAN;
  let cu=kho;if(!cu)try{cu=JSON.parse(localStorage.getItem(KHOA))}catch{}
  if(du(cu)&&moi(cu)){dung(cu);veLai();return}
  veLai();if(dangTai)return dangTai;
  const lay=(u,cho_,them)=>{const a=new AbortController(),h=setTimeout(()=>a.abort(),cho_);return fetch(u,{signal:a.signal,credentials:'omit',...them}).then(r=>{if(!r.ok)throw r.status;return r.json()}).finally(()=>clearTimeout(h))};
  const om=()=>lay('https://api.open-meteo.com/v1/forecast?latitude='+noi.map(x=>NOI[x][0])+'&longitude='+noi.map(x=>NOI[x][1])+'&hourly='+Object.values(BIEN)+'&forecast_days='+(NGUONG.ngay+1)+'&timezone=Asia%2FHo_Chi_Minh',7e3,{referrerPolicy:'no-referrer'}).then(j=>doc(j,noi,Date.now()));
  // Open-Meteo đếm lượt theo địa chỉ mạng, mạng di động nhiều người chung một địa chỉ có thể hết lượt: khi đó hỏi MET Norway
  const met=()=>Promise.all(noi.map(x=>lay('https://api.met.no/weatherapi/locationforecast/2.0/complete?lat='+NOI[x][0]+'&lon='+NOI[x][1],12e3))).then(j=>docMet(j,noi,Date.now()));
  dangTai=om().catch(met).then(k=>{dung(k);try{localStorage.setItem(KHOA,JSON.stringify(k))}catch{}})
    .catch(()=>{if(cu&&cu.d&&cu.d['sai-gon']&&Date.now()-cu.luc<TOI_DA)dung(cu);else trang='loi'}).finally(()=>{dangTai=null;veLai()});return dangTai};
// Ba giờ tới ở trung tâm, cho khung “Giờ này đi đâu?” của trang du lịch
const baGio=async()=>{await tai();if(!kho||trang!=='xong')return null;const h=bayGio(),n=Math.floor(h/24),t=tom('sai-gon',n,h%24,h%24+3);if(t&&t.loai==='nang'&&(h%24<6||h%24>=17))t.loai='dem';return t&&{...t,chu:C.loai[t.loai],nguon:kho.nguon==='met'?['MET Norway','https://www.met.no/en']:['Open-Meteo','https://open-meteo.com/']}};
Object.assign(g.ThoiTiet,{suKien,caNgay,oLich,tai,baGio});
})(globalThis);
