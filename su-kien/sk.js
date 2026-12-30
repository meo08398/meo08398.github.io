// Trang tự lọc theo ngày hôm nay (giờ Việt Nam) mỗi lần mở, nên sự kiện đã qua luôn tự ẩn.
{
const SO_NGAY=10,$=(s,r=document)=>r.querySelector(s),{ngay,tach,lanToi}=Lich;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const LOAI={'le-hoi':'Lễ hội','am-nhac':'Âm nhạc','san-khau':'Sân khấu, phim','trien-lam':'Triển lãm, sách','gia-dinh':'Gia đình','the-thao':'Thể thao','am-thuc':'Ẩm thực','mua-sam':'Mua sắm','ton-giao':'Tôn giáo'};
const NHOM={'dan-gian':'Lễ hội, ngày lễ lớn','chua':'Chùa, miếu','cong-giao':'Công giáo','hoi-giao':'Hồi giáo','an-giao':'Ấn giáo'};
const thu=new URLSearchParams(location.search).get('ngay');             // ?ngay=2027-02-01 để xem thử một ngày khác
const luc=()=>thu&&/^\d{4}-\d\d-\d\d$/.test(thu)?Date.parse(thu+'T08:00:00+07:00'):Date.now();
const homNay=()=>Math.floor((luc()+7*36e5)/864e5);
const so=s=>{const[y,m,d]=s.split('-').map(Number);return ngay(y,m,d)};
const dm=n=>{const t=tach(n);return t.d+'/'+t.m},dmy=n=>dm(n)+'/'+tach(n).y;
const web=u=>/^https:\/\//.test(u)?u:null;
const HIEN=8; // số sự kiện hiện sẵn ở mỗi khu, còn lại nằm sau nút Xem thêm
let nay=homNay(),ds=[],loc='';

const khoang=(a,b)=>a===b?THU[tach(a).w]+', '+dm(a):dm(a)+' – '+dm(b);
const nhan=(a,b)=>a>nay?(a-nay===1?'Ngày mai':'Còn '+(a-nay)+' ngày'):b===nay?(a===b?'Hôm nay':'Ngày cuối'):'Đang diễn ra';
const lien=(chu,url,c)=>{const a=el('a',c,chu);a.href=url;a.rel='noopener';a.target='_blank';return a};
const anh=(id,cho)=>{const m=ANH[id];if(!m)return;const i=el('img');i.src=m.s;i.width=m.w;i.height=m.h;i.alt=m.alt;i.loading='lazy';i.decoding='async';if(m.pos)i.style.objectPosition=m.pos;const k=el('div','hinh');k.append(i);cho.append(k)};

// Một sự kiện: ô ngày bên trái, nội dung bên phải
const muc=(e,kieu)=>{
  const li=el('li','sk '+kieu+(e.a<=nay?' dang':'')),t=tach(Math.max(e.a,nay));
  if(kieu==='to')anh(e.anh,li);
  const o=el('div','o');
  if(e.a<=nay&&e.chua_ro_den)o.append(el('small','','đang'),el('b','','mở'),el('small','','cửa'));
  else if(e.a<=nay&&e.b>nay){o.append(el('small','','đến'),el('b','',tach(e.b).d),el('small','','tháng '+tach(e.b).m))}
  else o.append(el('small','',e.a<=nay?'Hôm nay':THU[t.w]),el('b','',t.d),el('small','','tháng '+t.m));
  const n=el('div','nd');
  const tag=el('p','tag');tag.append(el('span','tt',nhan(e.a,e.b)),el('span','',LOAI[e.loai]||'Sự kiện'));if(e.mien_phi)tag.append(el('span','mp','Miễn phí'));
  if(e.nhan_hang)tag.append(el('span','','Tổ chức: '+e.nhan_hang));
  if(e.trang_thai==='doi')tag.append(el('span','bao','Đã đổi lịch'));
  n.append(tag,el('h3','',e.ten));
  const g=el('p','khi',(e.chua_ro_den?'Từ '+dmy(e.a):khoang(e.a,e.b))+(e.gio?' · '+e.gio:''));
  n.append(g,el('p','noi',e.dia_diem));
  if(e.gia)n.append(el('p','gia','Giá: '+e.gia));
  if(e.mo_ta)n.append(el('p','mt',e.mo_ta));
  const go=el('p','lk');
  go.append(lien('Chỉ đường','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.ban_do||e.dia_diem+', TP Hồ Chí Minh')));
  (e.nguon||[]).forEach(([a,u])=>web(u)&&go.append(lien('Nguồn: '+a,u)));
  n.append(go);li.append(o,n);return li;
};
const veSapToi=()=>{
  const het=nay+SO_NGAY,bay=luc();
  // Sự kiện báo chí công bố + lễ hội hàng năm rơi vào 10 ngày tới
  const co=ds.filter(e=>e.trang_thai!=='huy').map(e=>({...e,a:so(e.tu),b:so(e.den)})).filter(e=>e.b>=nay&&e.a<=het&&!(e.het&&Date.parse(e.het)<bay));
  const le=LE_HOI.filter(l=>!l.q.thang).map(l=>{const x=lanToi(l.q,nay);return{ten:l.ten,loai:l.nhom==='dan-gian'?'le-hoi':'ton-giao',khu:l.khu,a:x[0],b:x[1],gio:/âm|Giêng|Hồi/.test(l.khi)?l.khi:'',dia_diem:l.noi,ban_do:l.ban_do,mo_ta:l.mo_ta,nguon:l.nguon?[l.nguon]:[],anh:l.anh,noi_bat:!!l.lon}}).filter(e=>e.a<=het);
  // Triển lãm dài ngày đã mở từ trước xếp cuối, nhường chỗ cho sự kiện sắp hết hoặc sắp tới
  const moc=e=>e.a<nay&&e.b>het?het+1:Math.max(e.a,nay);
  const w=tach(nay).w,t7=w?nay+6-w:nay-1,cuoi=e=>e.b>=Math.max(nay,t7)&&e.a<=t7+1;
  const tat=[...co,...le].sort((x,y)=>moc(x)-moc(y)||x.b-y.b);
  const loai=[...new Set(tat.map(e=>e.loai))].sort((a,b)=>Object.keys(LOAI).indexOf(a)-Object.keys(LOAI).indexOf(b)),mp=tat.some(e=>e.mien_phi);
  const nh=tat.some(e=>e.nhan_hang);
  if(loc&&!['mp','hn','ct'].includes(loc)&&!(loc==='nh'&&nh)&&!loai.includes(loc))loc='';
  const L=$('#loc');L.replaceChildren(...[['','Tất cả'],['hn','Hôm nay'],['ct','Cuối tuần'],...(mp?[['mp','Miễn phí']]:[]),...(nh?[['nh','Nhãn hàng tổ chức']]:[]),...loai.map(x=>[x,LOAI[x]||'Khác'])].map(([v,c])=>{const b=el('button','',c);b.type='button';b.setAttribute('aria-pressed',v===loc);b.onclick=()=>{loc=v;veSapToi();[...$('#loc').children].find(x=>x.getAttribute('aria-pressed')==='true').focus({preventScroll:true})};return b}));
  const xem=tat.filter(e=>!loc||(loc==='hn'?e.a<=nay:loc==='ct'?cuoi(e):loc==='mp'?e.mien_phi:loc==='nh'?e.nhan_hang:e.loai===loc));
  const tt=xem.filter(e=>e.khu==='trung-tam'),to=[...co,...le].filter(e=>tt.includes(e)&&e.noi_bat&&ANH[e.anh]);
  // Ở trung tâm: tối đa ba sự kiện nổi bật có ảnh lớn, theo thứ tự trong su-kien.json; còn lại xếp thành danh sách
  const lon=to.slice(0,3),nho=tt.filter(e=>!lon.includes(e));
  const do_=(ul,xs,k)=>{
    const ms=xs.map(e=>muc(e,k));ul.replaceChildren(...ms);
    if(ul.nextElementSibling?.classList.contains('them'))ul.nextElementSibling.remove();
    if(ms.length<=HIEN+2)return;
    ms.forEach((x,i)=>x.hidden=i>=HIEN);const b=el('button','nut them','Xem thêm '+(ms.length-HIEN)+' sự kiện');b.type='button';
    b.onclick=()=>{b.remove();ms.forEach(x=>x.hidden=false);ms[HIEN].tabIndex=-1;ms[HIEN].focus({preventScroll:true})};ul.after(b)};
  const dat=(id,xs,k)=>{do_($('#'+id+' ul'),xs,k);$('#'+id).hidden=!xs.length};
  $('#tt-to').replaceChildren(...lon.map(e=>muc(e,'to')));$('#tt-to').hidden=!lon.length;$('#tt-to').dataset.n=lon.length;
  do_($('#tt-nho'),nho,'vua');$('#kv-tt').hidden=!tt.length;
  dat('kv-lc',xem.filter(e=>e.khu==='lan-can'),'vua');dat('kv-xa',xem.filter(e=>e.khu==='xa'),'gon');
  $('#trong').hidden=!!xem.length;
  $('#khoang').textContent='Từ '+dm(nay)+' đến '+dmy(het);
  $('#dem').textContent=xem.length+' sự kiện, trong đó '+tt.length+' ở trung tâm';
};
const veHangNam=()=>{
  const xs=LE_HOI.map(l=>{const x=lanToi(l.q,nay);return{...l,a:x[0],b:x[1]}}).sort((x,y)=>x.a-y.a);
  const the=l=>{const li=el('li','lh'),t=tach(l.a),o=el('div','o');
    if(l.q.thang)o.append(el('small','','tháng'),el('b','',l.q.thang),el('small','',t.y));else o.append(el('small','',THU[t.w]),el('b','',t.d),el('small','',t.m+'/'+t.y));
    const n=el('div','nd');n.append(el('p','tag',NHOM[l.nhom]),el('h3','',l.ten));
    n.append(el('p','khi',l.khi+(l.b>l.a&&!l.q.duong&&!l.q.thang?' (năm '+t.y+': '+dm(l.a)+' – '+dm(l.b)+')':'')),el('p','noi',l.noi),el('p','mt',l.mo_ta));
    const g=el('p','lk');g.append(lien('Chỉ đường','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(l.ban_do||l.noi+', TP Hồ Chí Minh')));if(l.nguon)g.append(lien('Nguồn: '+l.nguon[0],l.nguon[1]));n.append(g);li.append(o,n);return li};
  const loc2=k=>xs.filter(l=>l.khu===k||(k==='tp'&&l.khu!=='xa'));
  const tp=loc2('tp').map(the),nut=$('#them');tp.forEach((x,i)=>x.hidden=i>=8&&!nut.hidden);$('#hn-tp').replaceChildren(...tp);nut.textContent='Xem thêm '+(tp.length-8)+' ngày lễ trong năm';
  nut.onclick=()=>{nut.hidden=true;tp.forEach(x=>x.hidden=false);tp[8].tabIndex=-1;tp[8].focus({preventScroll:true})};$('#hn-xa').replaceChildren(...loc2('xa').map(the));
  // Băng ảnh: các lễ lớn sắp tới gần nhất
  const co=new Set();
  $('#bang').replaceChildren(...xs.filter(l=>l.lon&&ANH[l.anh]&&!co.has(l.anh)&&co.add(l.anh)).slice(0,8).map(l=>{const li=el('li'),k=el('div','the');anh(l.anh,k);const s=el('span');s.append(el('small','',l.q.thang?'Tháng '+l.q.thang+'/'+tach(l.a).y:khoang(l.a,l.b)+(l.a>nay?' · còn '+(l.a-nay)+' ngày':'')),l.ten);k.append(s);li.append(k);return li}));
};
const ve=()=>{nay=homNay();veSapToi();veHangNam()};
const tai=()=>fetch('su-kien.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{
  ds=d.su_kien;const t=Math.floor((Date.parse(d.cap_nhat)+7*36e5)/864e5);$('#moi').textContent='Danh sách cập nhật ngày '+dmy(t)+'.';ve();
}).catch(()=>{ve();$('#moi').textContent='Chưa tải được danh sách sự kiện mới. Bạn thử mở lại trang nhé.'});
tai();
// Để trang mở qua đêm thì khi quay lại sẽ tự vẽ theo ngày mới
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tai()});

const U=location.origin+location.pathname;
$('.gui').addEventListener('click',async e=>{const b=e.target,cu=b.textContent;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:document.title,url:U})}catch{}return}
  try{await navigator.clipboard.writeText(U);b.textContent='Đã chép link'}catch{b.textContent=U}setTimeout(()=>b.textContent=cu,2500)});
}
