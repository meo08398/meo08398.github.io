// Hộ chiếu Sài Gòn, phần nhẹ có ở mọi trang: nút "Tôi đã đến" và kho lưu trên máy người xem.
// Mọi thứ nằm trong localStorage của trình duyệt, khóa "ho-chieu". Không gửi đi đâu, không ghi vào Google Analytics.
// Khung chấm sao, huy chương, hiệu ứng nằm ở dau.js, chỉ tải khi người xem bấm. Tệp này chạy được khi HTML còn là bản cũ: tự tạo nút, tự mang kiểu dáng.
{
const KHOA='ho-chieu',EN=document.documentElement.lang==='en',t=(vi,en)=>EN?en:vi;
const NHAN=['tt','an','vh','toi','le','xa','di'],NHOM=['noi','an','sk','di']; // nhãn dùng để tính huy chương, xem dau.js
const goc=document.currentScript?new URL(document.currentScript.src).origin:location.origin;
const vn=ms=>new Date((ms||Date.now())+7*36e5).toISOString(); // giờ Việt Nam, dù máy ở múi giờ nào
const homNay=()=>vn().slice(0,10);

// ---- Kho lưu
const chu=(x,n)=>typeof x==='string'?x.replace(/[\u0000-\u0008\u000b-\u001f]/g,'').trim().slice(0,n):'';
// Dọn dữ liệu đọc từ máy hoặc từ bản sao: chỉ giữ trường đã biết, đúng kiểu, đúng độ dài
const sachDau=x=>{
  if(!x||typeof x!=='object'||!/^[a-z0-9-]{1,90}$/.test(x.k||'')||!chu(x.ten,120)||!/^20\d\d-\d\d-\d\d$/.test(x.ngay||'')||isNaN(Date.parse(x.ngay)))return null;
  const td=Array.isArray(x.td)&&x.td.length===2&&x.td.every(Number.isFinite)&&Math.abs(x.td[0])<=90&&Math.abs(x.td[1])<=180?x.td:null,so=v=>Number.isFinite(v)&&v>0&&v<9e12?v:Date.now();
  return{k:x.k,ten:chu(x.ten,120),en:chu(x.en,120)||chu(x.ten,120),noi:chu(x.noi,120),nhom:NHOM.includes(x.nhom)?x.nhom:'noi',hinh:/^[a-z-]{1,20}$/.test(x.hinh||'')?x.hinh:'sao',td,nhan:(Array.isArray(x.nhan)?x.nhan:[]).filter(v=>NHAN.includes(v)),
    ngay:x.ngay,luc:so(x.luc),sua:so(x.sua||x.luc),sao:[1,2,3,4,5].includes(x.sao)?x.sao:0,ghi:chu(x.ghi,600),vang:x.vang===true}};
const sach=o=>{const co=new Set();return{v:1,nick:chu(o&&o.nick,24),am:!!(o&&o.am===true),dau:(Array.isArray(o&&o.dau)?o.dau:[]).map(sachDau).filter(x=>x&&!co.has(x.k)&&co.add(x.k)).slice(0,1000)}};
let nho=null,hong=''; // nho: bản giữ tạm trong trang khi máy không cho lưu. hong: 'chan' (trình duyệt chặn) hoặc 'day' (hết chỗ)
const doc=()=>{if(nho)return nho;let s=null;try{s=localStorage.getItem(KHOA)}catch{hong='chan'}
  if(!s)return sach(null);try{return sach(JSON.parse(s))}catch{try{localStorage.setItem(KHOA+'-hong',s)}catch{}return sach(null)}};
const ghi=o=>{o=sach(o);
  try{localStorage.setItem(KHOA,JSON.stringify(o));nho=null;hong=''}
  catch(e){nho=o;hong=e&&(e.name==='QuotaExceededError'||e.name==='NS_ERROR_DOM_QUOTA_REACHED')?'day':'chan'}
  document.dispatchEvent(new Event('ho-chieu'));return!hong};
const tim=k=>doc().dau.find(x=>x.k===k);
const doiDau=(k,moi)=>{const o=doc(),i=o.dau.findIndex(x=>x.k===k);if(i<0)return;o.dau[i]={...o.dau[i],...moi,sua:Date.now()};ghi(o);return o.dau[i]};
const boDau=k=>{const o=doc();o.dau=o.dau.filter(x=>x.k!==k);ghi(o)};
const themDau=(x,them)=>{const o=doc();if(o.dau.some(d=>d.k===x.k))return tim(x.k);o.dau.push({...x,ngay:homNay(),luc:Date.now(),...them});ghi(o);return tim(x.k)};

// ---- Danh sách nơi đóng dấu được: noi.json (tự tạo), quán ăn và sự kiện đọc thẳng từ dữ liệu cập nhật hằng ngày
const j=u=>fetch(goc+u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const mot=f=>{let p=null;return()=>p=p||f().catch(e=>{p=null;throw e})};
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80);
const noi=mot(()=>j('/ho-chieu/noi.json'));
const quan=mot(async()=>(await j('/xu-huong/xu-huong.json')).mon.map(m=>({k:'an-'+slug(m.ten),ten:m.ten,en:(m.en&&m.en.ten)||m.ten,noi:m.dc||'',nhom:'an',hinh:m.hinh||'to',td:m.toa_do||null,nhan:['an','tt'],gm:m.google||null})));
// Lúc sự kiện bắt đầu. Giờ gắn với một ngày cụ thể thì theo ngày đó; chưa công bố giờ thì tính từ đầu ngày mở cửa
const batDau=e=>{const g=e.gio||'',m=/(\d{1,2}):(\d\d)/.exec(g),dau=Date.parse(e.tu+'T00:00:00+07:00');if(!m||/(đến|tới)\s*$/i.test(g.slice(0,m.index)))return dau;
  const p=(+m[1]*60+ +m[2])*6e4,d=/^[^,;]*?(?:ngày|rạng sáng)\s*(\d{1,2})\/(\d{1,2})/.exec(g.slice(m.index));
  if(d){for(let n=0;n<3;n++){const x=vn(dau+n*864e5);if(+x.slice(8,10)===+d[1]&&+x.slice(5,7)===+d[2])return Date.parse(x.slice(0,10)+'T00:00:00+07:00')+p}return dau}
  return dau+p};
const suKien=mot(async()=>{const[d,n]=await Promise.all([j('/su-kien/su-kien.json'),j('/su-kien/noi.json').catch(()=>({}))]);
  const td=e=>{for(const s of[e.dia_diem,e.ban_do||''])for(const k in n)if(s.toLowerCase().includes(k.toLowerCase()))return n[k];return null};
  return d.su_kien.filter(e=>e.trang_thai!=='huy').map(e=>{const bd=batDau(e),gio=new Date(bd+7*36e5).getUTCHours(),gan=e.khu==='trung-tam'||!!e.gan;
    return{k:'sk-'+slug(e.id),ten:e.ten,en:(e.en&&e.en.ten)||e.ten,noi:e.dia_diem.split(',')[0],nhom:'sk',hinh:e.loai==='am-nhac'?'nhac':'su-kien',td:e.chua_ro_noi?null:td(e),coEn:!!(e.en&&e.en.ten),tu:e.tu,den:e.den,bd,
      nhan:['le',gan?'tt':'xa',...(/^(trien-lam|san-khau|ton-giao)$/.test(e.loai)?['vh']:[]),...(/\d:\d\d/.test(e.gio||'')&&(gio>=17||gio<5)&&bd>Date.parse(e.tu+'T00:00:00+07:00')||/tối/i.test(e.gio||'')?['toi']:[])]}})});
// Lễ hội hằng năm đang diễn ra (chỉ có ở trang đã nạp le-hoi.js)
const leHoi=async()=>{if(typeof LE_HOI==='undefined'||typeof Lich==='undefined')return[];const d=await noi(),nay=Math.floor((Date.now()+7*36e5)/864e5),s=n=>new Date(n*864e5).toISOString().slice(0,10);
  return LE_HOI.filter(l=>!l.q.thang).map(l=>{const x=Lich.lanToi(l.q,nay),v=(d.le||{})[l.id];if(!x||!v)return null;const gan=l.khu==='trung-tam'||!!l.gan;
    return{k:'le-'+l.id+'-'+s(x[0]).slice(0,4),ten:v[0],en:v[1],noi:l.noi.split(',')[0],nhom:'sk',hinh:'su-kien',td:null,coEn:true,tu:s(x[0]),den:s(x[1]),bd:Date.parse(s(x[0])+'T00:00:00+07:00'),nhan:['le','vh',gan?'tt':'xa']}}).filter(Boolean)};
const daBat=x=>!x.bd||x.bd<=Date.now();

// ---- Tải phần khung chấm sao và hiệu ứng khi cần
const the=document.currentScript;
const tai=mot(()=>window.HoChieu.hien?Promise.resolve():new Promise((ok,loi)=>{const s=document.createElement('script'),c=document.createElement('link');let n=2;const xong=()=>--n||ok();
  c.rel='stylesheet';c.href=the&&the.dataset.kieu||'/ho-chieu/dau.css';s.src=the&&the.dataset.dau||'/ho-chieu/dau.js';s.onload=c.onload=c.onerror=xong;s.onerror=()=>{s.remove();loi(Error('dau.js'))};document.head.append(c,s)}));
// Bấm một lần là dấu đã được lưu. Khung chấm sao mở sau, có hỏng cũng không mất dấu
const bam=async(x,them)=>{const co=tim(x.k),truoc=doc().dau;if(!co)themDau(x,them);
  try{await tai();window.HoChieu.hien(x.k,co?null:truoc)}catch(e){console.warn(e)}};

// ---- Gắn nút vào trang
const HINH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20.500h14M6.500 17h11v-2.200c0-1-.8-1.800-1.800-1.800h-1.500c-.5-1.500.8-2.800.8-5a3 3 0 0 0-6 0c0 2.200 1.300 3.500.8 5H8.300c-1 0-1.800.8-1.800 1.800z"/></svg>',XONG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
const nutCua=new Map();
const ve=(b,x)=>{const d=tim(x.k),ten=EN?x.en:x.ten;b.innerHTML=d?XONG:HINH;const s=document.createElement('span');s.textContent=d?t('Đã đến','Been here'):t('Tôi đã đến','I’ve been here');b.append(s);
  b.classList.toggle('co',!!d);b.setAttribute('aria-pressed',!!d);b.setAttribute('aria-label',d?t('Đã đến ','Been to ')+ten+t(', mở để sửa',', open to edit'):t('Tôi đã đến ','I’ve been to ')+ten)};
const nut=(x,lop='')=>{const b=document.createElement('button');b.type='button';b.className='hc-nut '+lop;b.dataset.hc=x.k;nutCua.set(b,x);ve(b,x);
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();bam(x)});return b};
const lai=()=>{for(const[b,x]of nutCua)b.isConnected?ve(b,x):nutCua.delete(b)};
const $$=(s,r=document)=>[...r.querySelectorAll(s)],chuCua=(o,s)=>{const h=o.querySelector(s);return h?h.textContent.trim():''};
let tuTen=null,dangQuet=false,conQuet=false;
const sua=async()=>{
  // Địa điểm: thẻ có ảnh và khung chi tiết
  const the=$$('article[id]').filter(a=>a.querySelector('.anh')&&!a.querySelector('.anh .hc-nut')),r=document.querySelector('#xem[open] .ruot'),muc=$$('#an-uong .muc,#buoi-toi .muc,#mon .muc').filter(l=>!l.querySelector('.hc-nut')),sk=$$('.sk.dang').filter(l=>!l.querySelector('.hc-nut')&&!l.dataset.hcKhong);
  if(the.length||muc.length||r){const d=await noi(),theo=Object.fromEntries(d.noi.map(x=>[x.k,x]));
    for(const a of the)if(theo[a.id]&&!a.querySelector('.anh .hc-nut'))a.querySelector('.anh').append(nut(theo[a.id],'hc-anh'));
    if(r){const x=theo[location.hash.slice(1)],cu=r.querySelector('.hc-nut'),go=r.querySelector('.more');if(x&&go&&(!cu||cu.dataset.hc!==x.k)){cu&&cu.remove();const dl=go.querySelector('dl');(dl||go).after(nut(x,'hc-to'))}}
    if(muc.length){if(!tuTen){const q=await quan().catch(()=>[]);tuTen={};for(const x of[...d.noi.filter(y=>y.muc),...q])for(const s of[x.ten,x.en,...(x.muc?x.muc:[])])tuTen[s]=x}
      for(const l of muc){const x=tuTen[chuCua(l,'h3')],lk=l.querySelector('.lk');if(x&&lk&&!l.querySelector('.hc-nut'))lk.append(nut(x))}}}
  // Sự kiện: chỉ gắn cho sự kiện đã bắt đầu
  if(sk.length){const ds=[...await suKien(),...await leHoi().catch(()=>[])],nay=homNay();
    for(const l of sk){if(l.querySelector('.hc-nut'))continue;const h=chuCua(l,'h3'),x=ds.find(e=>(e.ten===h||e.en===h)&&e.tu<=nay&&e.den>=nay),lk=l.querySelector('.lk');
      if(x&&lk&&daBat(x))lk.append(nut(x));else l.dataset.hcKhong='1'}}};
const quet=()=>{if(dangQuet){conQuet=true;return}dangQuet=true;setTimeout(()=>{conQuet=false;sua().catch(e=>console.warn('ho-chieu:',e)).finally(()=>{dangQuet=false;if(conQuet)quet()})},60)};

const css=document.createElement('style');css.textContent=`.hc-nut{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:5px 14px 5px 10px;border:1.500px dashed #a51812;border-radius:99px;background:#fff;color:#a51812;font:700 14px/1.3 "Be Vietnam Pro",system-ui,sans-serif;white-space:nowrap;cursor:pointer}.hc-nut:hover{background:#fde5e2}.hc-nut svg{display:block;width:19px;height:19px;stroke-width:1.900}.hc-nut.co{border-style:solid;background:#a51812;color:#fff}
.hc-anh{position:absolute;right:8px;bottom:8px;z-index:1;min-height:40px;box-shadow:0 2px 10px #061a2b59}.hc-to{margin:18px 0 0;min-height:50px;padding:8px 24px 8px 18px;font-size:16.500px}.hc-to svg{width:24px;height:24px}.lk .hc-nut{margin:4px 0;align-self:center}
@media(max-width:640px){.hc-anh{font-size:13px;padding:4px 11px 4px 8px;right:6px;bottom:6px}.hc-to{width:100%;justify-content:center}.hc-nut{min-height:42px}}`;
document.head.append(css);
window.HoChieu=Object.assign(window.HoChieu||{},{EN,t,goc,doc,ghi,tim,sach,doiDau,boDau,themDau,bam,nut,tai,noi,quan,suKien,leHoi,daBat,batDau,homNay,vn,slug,hong:()=>hong,HINH,XONG});
document.addEventListener('ho-chieu',lai);
addEventListener('storage',e=>{if(e.key===KHOA||e.key===null)document.dispatchEvent(new Event('ho-chieu'))}); // sửa ở thẻ khác
addEventListener('hashchange',quet);
new MutationObserver(quet).observe(document.body||document.documentElement,{childList:true,subtree:true});quet();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){$$('[data-hc-khong]').forEach(l=>delete l.dataset.hcKhong);lai();quet()}});
}
