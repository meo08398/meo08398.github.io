// Nhãn ngôi sao "Gần trung tâm", dùng chung cho mọi trang. Sửa ở đây rồi chạy lại các tệp build.js.
// Quy tắc: trong Quận 1 cũ (nay là phường Sài Gòn, Bến Thành, Cầu Ông Lãnh, Tân Định), hoặc cách Nhà hát Thành phố không quá 2 km đường chim bay.
// Đo một nơi: node nguon/sao.js "10.7886,106.6914"   hoặc dùng Plus Code trên Google Maps: node nguon/sao.js "QMPR+9J"
const KM=2,GOC=[10.77663,106.70316];
const nhan='<em class="sao"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 17l-5.400 2.900 1.100-6.100-4.500-4.200 6.100-.8z"/></svg>Gần trung tâm</em>';
const giai=`${nhan} là nơi ở Quận 1 cũ hoặc cách Nhà hát Thành phố không quá ${KM} km.`;
const doc=x=>{const m=/^(\d+\.\d+)\s*,\s*(\d+\.\d+)$/.exec(x);if(m)return[+m[1],+m[2]];
  // Plus Code rút gọn quanh TP.HCM (vùng 7P28)
  const p=/^([2-9CFGHJMPQRVWX]{4})\+([2-9CFGHJMPQRVWX]{2})/.exec(x.trim().toUpperCase());if(!p)return null;
  const s=[...(p[1]+p[2])].map(c=>'23456789CFGHJMPQRVWX'.indexOf(c)),v=[1/20,1/400,1/8000];
  return[10+v.reduce((t,k,i)=>t+s[2*i]*k,0)+1/16000,106+v.reduce((t,k,i)=>t+s[2*i+1]*k,0)+1/16000]};
const km=([a,b])=>Math.hypot((a-GOC[0])*110.6,(b-GOC[1])*109.35);
module.exports={nhan,giai,km,doc,KM};
if(require.main===module){const d=doc(process.argv[2]||'');if(!d){console.error('Cần tọa độ "10.77,106.70" hoặc Plus Code "QMPR+9J"');process.exit(1)}
  const k=km(d);console.log(k.toFixed(2)+' km tới Nhà hát Thành phố: '+(k<=KM?'gắn sao':'không gắn sao, trừ khi thuộc Quận 1 cũ'))}
