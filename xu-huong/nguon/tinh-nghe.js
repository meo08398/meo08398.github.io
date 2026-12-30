// Cộng lượt nghe 7 ngày theo nghệ sĩ đứng tên chính. Chạy: node xu-huong/nguon/tinh-nghe.js bang.txt
// bang.txt: mỗi dòng "hạng | Nghệ sĩ - Tên bài | lượt ngày | lượt 7 ngày", chép từ kworb.net/spotify/country/vn_daily.html (100 dòng đầu)
const o={};let n=0;
for(const l of require('fs').readFileSync(process.argv[2],'utf8').split('\n')){
  const p=l.split('|').map(x=>x.trim());if(p.length<4||!/^\d+$/.test(p[0])||+p[0]>100)continue;n++;
  // "Jack - J97" có dấu gạch trong tên
  const t=p[1].replace(/^Jack - J97/,'Jack'),ai=t.split(' - ')[0],x=o[ai]??={luot:0,bai:0,ten:[]};x.luot+=+p[3].replace(/\D/g,'');x.bai++;x.ten.push(t.split(' - ').slice(1).join(' - '))}
if(n!==100)console.error(`Cảnh báo: đọc được ${n} dòng, cần đủ 100`);
for(const[k,x]of Object.entries(o).sort((a,b)=>b[1].luot-a[1].luot).slice(0,15))console.log(k,'|',x.luot,'|',x.bai,'bài |',x.ten.join('; '));
