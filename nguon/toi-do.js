// Câu "Tới đó" cho từng nơi, lấy từ nguon/di-bo.json. Dùng ở trang du lịch và trang đi lại.
const D=JSON.parse(require('fs').readFileSync('nguon/di-bo.json','utf8'));
const met=m=>m<975?Math.round(m/50)*50+' m':(Math.round(m/100)/10).toString().replace('.',',')+' km',phut=m=>Math.max(1,Math.round(m/75));
const chu=id=>{const b=D.bo[id],x=D.xe[id];return b?`Đi bộ khoảng ${met(b[1])}, chừng ${phut(b[1])} phút, từ ga metro ${D.ga[b[0]]}.`:x?x[0]:''};
module.exports={D,met,phut,chu};
