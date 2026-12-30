// Phần trả lời của Mèo Siêu Quậy. Chạy ngay trong máy người xem, chỉ dùng dữ liệu của trang nên không bịa và không tốn phí.
// TraLoi.tao({dia,thich,lich_trinh,di_lai,su_kien,le_hoi,xu_huong,Lich}).hoi(câu, lúc) → {y, chu, the, goi, them}
(g=>{
const thanh=s=>s.normalize('NFC').toLowerCase().replace(/o([àáảãạ])/g,(_,x)=>'òóỏõọ'['àáảãạ'.indexOf(x)]+'a').replace(/o([èéẻẽẹ])/g,(_,x)=>'òóỏõọ'['èéẻẽẹ'.indexOf(x)]+'e').replace(/(^|[^q])u([ỳýỷỹỵ])/g,(_,t,x)=>t+'ùúủũụ'['ỳýỷỹỵ'.indexOf(x)]+'y');
const gon=s=>' '+thanh(s).replace(/(\d)[-.](?=\d)/g,'$1/').replace(/[^\p{L}\p{N}/]+/gu,' ').trim()+' ';
const bo=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
// Từ nối, bỏ qua khi tìm theo tên sự kiện
const NOI=new Set('có gì không ko k hông nào ở tại đâu là và các những cho với đi chơi xem mình tôi em anh chị bạn mèo ơi ạ nhé nha vậy thì được muốn hỏi về của khi bao giờ mấy sự kiện lễ hội diễn ra tổ chức sài gòn tphcm tp hcm hồ chí minh thành phố ngày tháng hôm nay mai tối chiều sáng đêm cuối tuần này sau tới sắp vui hay hot đang trong một nơi chỗ khu biết thông tin giá vé miễn phí năm mới nhất gần đây giao thừa bắn quận tổ chức công bố lịch nên thứ bảy sáu hai ba tư chủ nhật mốt kia rồi nữa thế mở cửa xin cần thích đẹp nhiều ít sắp hiện tại bây giờ trưa show trung tâm nghệ sĩ hát bài ca'.split(' '));
const NOI0=new Set([...NOI].map(bo));
const SK=['sự kiện','lễ hội','có gì vui','có gì hay','có gì chơi','gì hot','diễn ra','concert','ca nhạc','âm nhạc','hòa nhạc','nhạc hội','liveshow','biểu diễn','triển lãm','pháo hoa','countdown','đếm ngược','hội chợ','hội sách','festival','workshop','nhãn hàng','chạy bộ','marathon','giải chạy','sân khấu','vở kịch','xem kịch','kịch nói','tổ chức gì','liên hoan phim','honda','coca','pepsi','heineken','tiger'];
const LOAI=[['am-nhac',['concert','ca nhạc','âm nhạc','hòa nhạc','nhạc hội','liveshow','nhạc'],'âm nhạc'],['trien-lam',['triển lãm','hội sách','trưng bày'],'triển lãm, sách'],['san-khau',['sân khấu','vở kịch','xem kịch','kịch nói','!kịch','xiếc','múa rối'],'sân khấu'],['the-thao',['thể thao','chạy bộ','marathon','giải chạy','bóng đá'],'thể thao'],['am-thuc',['ẩm thực','món ngon','lễ hội ăn uống'],'ẩm thực'],['mua-sam',['mua sắm','hội chợ','khuyến mãi','giảm giá'],'mua sắm'],['gia-dinh',['trẻ em','trẻ nhỏ','em bé','cho bé','các bé','bé đi','bé nhà','con nít','thiếu nhi','gia đình','trẻ con','với bé','với con','cho con','bọn trẻ'],'gia đình'],['phim',['liên hoan phim'],'liên hoan phim']];
const THICH={'mien-phi':['miễn phí','không tốn tiền','không mất tiền','free','0 đồng'],'kien-truc':['kiến trúc','sống ảo','chụp ảnh','chụp hình','check in','checkin'],'lich-su':['lịch sử','bảo tàng','di tích','chiến tranh'],'chua':['!chùa','đi chùa','chùa nào','ngôi chùa','chùa đẹp','nhà thờ','tâm linh','cầu duyên','cầu an'],'cho':['!chợ','đi chợ','chợ nào','khu chợ','mua sắm','mua quà','đặc sản'],'tre':LOAI[6][1],'toi':['chiều tối','buổi tối','ban đêm','về đêm','hoàng hôn','ngắm cảnh','hẹn hò','người yêu'],'bien':['!biển','đi biển','tắm biển','bãi biển','thiên nhiên','ngoài trời','!đảo','ra đảo','!rừng']};
// Lễ hàng năm: id trong le-hoi.js và cách gọi thường gặp
const LE={'duong-sach-tet':['đường sách tết'],'tet':['tết','tết nguyên đán','tết âm','mùng 1 tết','đường hoa','tết ta'],'nguyen-tieu':['nguyên tiêu','rằm tháng giêng'],'khai-ha':['khai hạ','lăng ông'],'via-ngoc-hoang':['vía ngọc hoàng','vía trời'],'chua-ba-binh-duong':['lễ hội chùa bà bình dương','rước kiệu bà'],'dinh-co':['dinh cô'],'ao-dai':['áo dài'],'eid-fitr':['eid','ramadan'],'phuc-sinh':['phục sinh'],'gio-to':['giỗ tổ','hùng vương'],'via-ba':['vía bà'],'30-4':['30/4','1/5','giải phóng','thống nhất đất nước','quốc tế lao động'],'phap-hoa':['hoa đăng','chùa pháp hoa'],'phat-dan':['phật đản'],'viet-nhat':['lễ hội việt nhật','việt nhật'],'banh-mi':['lễ hội bánh mì'],'trai-cay':['lễ hội trái cây','trái cây nam bộ'],'ngay-hoi-du-lich':['ngày hội du lịch'],'mon-ngon-saigontourist':['món ngon saigontourist'],'ngay-van-hoa':['ngày văn hóa việt nam','24/11'],'cho-lon-food-story':['chợ lớn food story'],'ho-do':['hò dô','hozo'],'vu-lan':['vu lan'],'2-9':['2/9','quốc khánh'],'trung-thu':['trung thu','lồng đèn'],'nghinh-ong-can-gio':['nghinh ông'],'mariamman':['mariamman'],'phi-yen':['phi yến'],'noel':['noel','giáng sinh'],'gio-tran':['trần hưng đạo'],'gio-ta-quan':['tả quân','lê văn duyệt'],'trung-cuu':['trùng cửu','long sơn']};
const DUONG=['tết dương','tết dương lịch','tết tây'];
// Từ chỉ loại chung chung, không phải tên riêng của sự kiện
const CHUNG=[...LOAI.flatMap(x=>x[1]),...Object.values(THICH).flat(),'nhãn hàng','workshop','festival'].map(k=>thanh(k.replace('!',''))).sort((a,b)=>b.length-a.length);
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];

const tao=D=>{
const{ngay,tach,lanToi}=D.Lich,dm=n=>{const t=tach(n);return t.d+'/'+t.m},so=s=>ngay(...s.split('-').map(Number));
const khoang=(a,b)=>a===b?THU[tach(a).w]+', '+dm(a):dm(a)+' – '+dm(b);
const DIA=Object.fromEntries(D.dia.map(p=>[p.id,p]));
const traMot=(cau,luc,bodau)=>{
  const d=gon(cau),q=bodau?bo(d):d,nay=Math.floor((luc+7*36e5)/864e5);
  const vt=k=>{const chi=k[0]==='!';if(chi&&bodau)return -1;k=thanh(chi?k.slice(1):k);return q.indexOf(' '+(bodau?bo(k):k)+' ')};
  const co=(...ks)=>ks.flat().some(k=>vt(k)>=0);

  // ---- Thời gian được hỏi
  const thoiGian=()=>{
    if(co('âm lịch'))return;
    const w=tach(nay).w,cn=nay+(7-w)%7;let m;
    const Y=(d,m,y)=>{let n=ngay(y||tach(nay).y,m,d);if(!y&&n<nay)n=ngay(tach(nay).y+1,m,d);return n};
    if(m=q.match(/ (\d{1,2})\/(\d{1,2})(?:\/(\d{4}))? /)||q.match(/ (\d{1,2}) th[aá]ng (\d{1,2})(?: n[aă]m (\d{4}))? /)){
      if(+m[1]>=1&&+m[1]<=31&&+m[2]>=1&&+m[2]<=12){const n=Y(+m[1],+m[2],+m[3]);return[n,n,'ngày '+dm(n)]}}
    if(co('hôm nay','tối nay','chiều nay','sáng nay','đêm nay','bây giờ','trưa nay'))return[nay,nay,'hôm nay'];
    if(co('ngày mai','mai có','mai đi','mai ở','tối mai','sáng mai','chiều mai','đêm mai'))return[nay+1,nay+1,'ngày mai'];
    if(co('ngày mốt','ngày kia'))return[nay+2,nay+2,'ngày '+dm(nay+2)];
    if(co('cuối tuần sau','cuối tuần tới'))return[cn+6,cn+7,'cuối tuần sau'];
    if(co('cuối tuần'))return[Math.max(nay,cn-1),cn,'cuối tuần này'];
    if(co('tuần sau','tuần tới'))return[cn+1,cn+7,'tuần sau'];
    if(co('tuần này'))return[nay,cn,'tuần này'];
    const thu=[['chủ nhật'],['thứ hai','thứ 2'],['thứ ba','thứ 3'],['thứ tư','thứ 4'],['thứ năm','thứ 5'],['thứ sáu','thứ 6'],['thứ bảy','thứ bẩy','thứ 7']].findIndex(x=>co(x));
    if(thu>=0){const n=nay+(thu-w+7)%7;return[n,n,THU[thu]+' '+dm(n)]}
    const t=tach(nay),thang=(m,y)=>[Math.max(nay,ngay(y,m,1)),ngay(m===12?y+1:y,m%12+1,1)-1,'tháng '+m];
    if(co('tháng này'))return thang(t.m,t.y);
    if(co('tháng sau','tháng tới'))return thang(t.m%12+1,t.m===12?t.y+1:t.y);
    if((m=q.match(/ th[aá]ng (\d{1,2}) /))&&+m[1]>=1&&+m[1]<=12)return thang(+m[1],+m[1]<t.m?t.y+1:t.y);
  };
  const tg=thoiGian();

  // ---- Thẻ kết quả
  const theDia=p=>({loai:'dia',id:p.id,ten:p.ten,dong:[p.khu,p.tom],duong:p.duong});
  const theDu=p=>({loai:'dia',id:p.id,ten:p.ten,dong:[p.mo_ta],muc:[['Ở đâu',p.dc],['Giờ',p.gio],['Vé',p.ve]],duong:p.duong});
  const theSk=e=>({loai:'sk',ten:e.ten,dong:[(e.chua_ro_den?(e.a<=nay?'Đang mở cửa':'Từ '+dm(e.a)):e.q&&e.q.thang?'Tháng '+e.q.thang:khoang(e.a,e.b))+(e.gio?' · '+e.gio:''),e.nghe_si?'Nghệ sĩ: '+e.nghe_si.slice(0,5).join(', ')+(e.nghe_si.length>5?'...':''):'',e.dia_diem,e.mien_phi?'Miễn phí':e.gia?'Giá: '+e.gia:''].filter(Boolean),duong:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(e.ban_do||e.dia_diem+', TP Hồ Chí Minh'),nguon:(e.nguon||[])[0]});
  const le=D.le_hoi.map(l=>{const x=lanToi(l.q,nay);return{...l,dia_diem:l.noi,a:x[0],b:x[1],loai:/^(dan-gian|van-hoa)$/.test(l.nhom)?'le-hoi':'ton-giao',le:1,gio:'',nguon:l.nguon?[l.nguon]:[]}});
  const sk=[...D.su_kien.filter(e=>e.trang_thai!=='huy').map(e=>({...e,a:so(e.tu),b:so(e.den)})),...le.filter(l=>!l.q.thang)].filter(e=>e.b>=nay&&!(e.het&&Date.parse(e.het)<luc));
  const KHU={'trung-tam':0,'lan-can':1,'xa':2};
  const xep=(xs,a=nay)=>xs.sort((x,y)=>(KHU[x.khu]-KHU[y.khu])||(!!y.noi_bat-!!x.noi_bat)||((x.b-x.a>30)-(y.b-y.a>30))||((x.a<a)-(y.a<a))||x.b-y.b);
  const kq=(y,chu,the=[],goi=[],them)=>({y,chu,the,goi,them});
  const GOI=['Hôm nay có gì vui?','Cuối tuần đi đâu với bé?','Chỗ chơi miễn phí','Lịch trình một ngày'];
  const XEM=['Xem hết ở trang sự kiện','su-kien/'];

  // ---- Địa điểm được nhắc tên: lấy tên dài nhất, bỏ tên nằm lọt trong tên khác
  const trung=[];
  for(const p of D.dia)for(const k of p.goi){const i=vt(k);if(i>=0)trung.push({p,i,n:k.length})}
  trung.sort((a,b)=>b.n-a.n);
  const dia=[],che=[];
  for(const t of trung)if(!dia.includes(t.p)&&!che.some(([a,b])=>t.i<b&&t.i+t.n>a)){dia.push(t.p);che.push([t.i,t.i+t.n])}
  const loai=LOAI.find(x=>co(x[1])),free=co(THICH['mien-phi']),hoiSk=co(SK)||!!(tg&&dia.length&&co('có gì'));

  // ---- Tìm sự kiện theo tên, nhãn hàng, nơi tổ chức. Từ hiếm nặng hơn từ hay gặp
  const tu=s=>{const x=gon(s);return new Set((bodau?bo(x):x).trim().split(' '))};
  const ho=sk.map(e=>({e,t:tu(e.ten+' '+(e.nhan_hang||'')+' '+(e.nghe_si||[]).join(' ')),n:tu(e.dia_diem)}));
  const bo_=bodau?NOI0:NOI,con=CHUNG.reduce((s,k)=>s.replace(' '+(bodau?bo(k):k)+' ',' | '),q),chu=[...new Set(con.trim().split(' '))].filter(x=>x&&x!=='|'&&!bo_.has(x)&&!/^\d{1,2}(\/\d+)*$/.test(x));
  const nang=x=>Math.log(1+ho.length/(1+ho.filter(h=>h.t.has(x)||h.n.has(x)).length)),tong=chu.reduce((s,x)=>s+nang(x),0);
  // Hai chữ đi liền nhau (Quốc Thiên, Nguyễn Huệ) khớp thì bỏ các kết quả chỉ trùng từng chữ rời
  const doi=chu.slice(1).map((x,i)=>' '+chu[i]+' '+x+' ').filter(x=>q.includes(x)),cap=e=>{const x=gon(e.ten+' '+(e.nhan_hang||'')+' '+(e.nghe_si||[]).join(' , ')+' '+e.dia_diem),y=bodau?bo(x):x;return doi.some(k=>y.includes(k))};
  const tim=nguong=>!tong?[]:ho.map(h=>({e:h.e,d:chu.reduce((s,x)=>s+(h.t.has(x)?nang(x):h.n.has(x)?nang(x)*.97:0),0)/tong})).filter(x=>x.d>=nguong).sort((a,b)=>b.d-a.d).filter((x,_,xs)=>xs[0].d<.95||x.d>=.95).filter((x,_,xs)=>!xs.some(z=>cap(z.e))||cap(x.e));

  const danhSach=(xs,dau,het)=>{
    if(!xs.length)return kq('su-kien',het,[],GOI,XEM);
    return kq('su-kien',dau.replace('#',xs.length)+(xs.length>4?' Mèo chọn 4 cái trước nhé:':''),xs.slice(0,4).map(theSk),['Sự kiện miễn phí','Cuối tuần có gì vui?','Lễ hội sắp tới'],XEM);
  };

  // ---- Bắt đầu chọn câu trả lời
  if(co('cảm ơn','cám ơn','thank','thanks','tạm biệt','bye'))return kq('chao','Không có chi! Đi chơi vui nhé, nhớ mang nước và áo mưa. Meo!',[],GOI);
  // Trang không có tin tuyển dụng; chặn ở đây để không khớp nhầm tên người
  if(co('việc làm','tuyển dụng','tìm việc'))return kq('khong-ro','Mèo không có tin việc làm. Mình chỉ rành địa điểm, sự kiện ở Sài Gòn và chuyện đang hot thôi.',[],['Phim nào đang hot?','Hôm nay có gì vui?']);

  // Xu hướng: hỏi chung, hoặc gõ đủ tên một chủ đề đang hot
  const xh=(D.xu_huong?D.xu_huong.chu_de:[]).filter(x=>!x.den||so(x.den)>=nay),nghe=D.xu_huong?D.xu_huong.nghe_si.bang:[];
  const theXh=x=>({loai:'xh',ten:x.ten,dong:[x.vi_sao],nguon:(x.nguon||[])[0]}),XH=['Xem trang Top xu hướng','xu-huong/'],tuQ=new Set(q.trim().split(' '));
  if(D.xu_huong){
    // Người được bàn luận nhiều trên mạng xã hội, theo bảng tháng
    const NG=D.xu_huong.nguoi;
    if(NG&&!hoiSk&&co('bàn luận','bàn tán','được nhắc','nhắc tới nhiều','nhắc nhiều','thảo luận nhiều','người nổi tiếng','kol','influencer'))return kq('xu-huong','Người được bàn luận nhiều nhất tháng '+ +NG.thang.slice(5)+' theo '+NG.nguon[0]+': '+NG.bang.map(x=>x.ten).join(', ')+'.',NG.bang.slice(0,3).map(theXh),['Từ khóa đang hot','Nghệ sĩ nào đang hot?'],['Xem lý do từng người','xu-huong/#nguoi']);
    // Sáu mục cố định của trang xu hướng
    const X=D.xu_huong,the6=(t,...dong)=>({loai:'xh',ten:t.ten,dong:dong.filter(Boolean),nguon:(t.nguon||[])[0]}),toi=(chu,id)=>[chu,'xu-huong/#'+id],GX=['Bài hát nào đang hot?','Trend nào đang hot?','Quán nào đang hot?'];
    if(!hoiSk&&co('fan quan tâm','fandom','fan bầu','được bình chọn','fan yêu thích'))return kq('xu-huong','Ca sĩ được fan bầu chọn nhiều: '+X.fan.bang.map(x=>x.ten).join(', ')+'.',X.fan.bang.slice(0,3).map(x=>the6(x,x.danh,x.tom)),GX,toi('Xem ca sĩ được fan quan tâm','fan'));
    if(co('bài hát','bài nào','nhạc hot','nhạc trend','nghe bài','nhạc gì hot','mv'))return kq('xu-huong','Bài hát nghe nhiều nhất tuần qua trên Spotify Việt Nam: '+X.bai_hat.bang.slice(0,5).map((x,i)=>(i+1)+'. '+x.ten+' ('+x.ai+')').join('; ')+'.',[],['Nghệ sĩ nào đang hot?',...GX.slice(1)],toi('Xem đủ 10 bài','bai-hat'));
    if(co('tin nổi bật','tin tức','tin hot','tin mới','có tin gì','đọc tin'))return kq('xu-huong','Tin được đọc nhiều:',X.tin.slice(0,4).map(x=>the6(x,x.tom)),GX,toi('Xem mọi tin nổi bật','tin'));
    if(!hoiSk&&co('quán hot','món hot','quán nào','quán ăn','quán ngon','ăn gì','món ngon','đồ ăn','ăn ở đâu','trà sữa','cà phê','cafe','bánh mì','burger','bánh tằm','quán nước','món gì')&&!dia.length){const m=X.mon.filter(x=>[...tu(x.mon)].some(k=>k.length>2&&!['nước','món','nuoc','mon'].includes(k)&&tuQ.has(k)));return kq('an-uong',m.length?'Quán này đang hot nè:':'Mấy quán đang hot ở TP.HCM:',(m.length?m:X.mon).slice(0,4).map(x=>({...the6(x,x.mon+', '+x.gia,x.dc,x.gio?'Giờ: '+x.gio:'',x.tom),duong:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.ten+', '+x.dc+', TP Hồ Chí Minh')})),['Cuối tuần có gì vui?',...GX.slice(0,2)],toi('Xem món và quán hot','mon'))}
    if(co('gameshow','show nào','show gì','show hot','show truyền hình','phim truyền hình','phim bộ','xem tivi'))return kq('xu-huong','Show được bàn luận nhiều nhất tháng '+ +X.show.thang.slice(5)+' theo '+X.show.nguon[0]+': '+X.show.bang.slice(0,5).map(x=>x.ten).join(', ')+'. Đang chiếu:',X.show.dang_chieu.filter(x=>!x.den||so(x.den)>=nay).map(x=>the6(x,x.khi+', '+x.noi,x.tom)),['Phim nào đang hot?',...GX.slice(0,2)],toi('Xem show và phim truyền hình','show'));
    if(co('trend','bắt trend','trào lưu','hot trend','tiktok'))return kq('xu-huong','Mấy trend đang hot, làm theo được ngay:',X.trend.bang.map(x=>the6(x,x.tom,'Cách làm: '+x.cach)),['Từ khóa đang hot',...GX.slice(0,1)],toi('Xem trend mạng xã hội','trend'));
    if(!hoiSk&&!chu.length&&co('nghệ sĩ','ca sĩ','nghe nhiều','bài hát hot'))return kq('xu-huong','Nghệ sĩ Việt được nghe nhiều nhất tuần qua trên Spotify Việt Nam: '+nghe.slice(0,5).map(x=>x.ten).join(', ')+'.',nghe.slice(0,2).map(theXh),['Từ khóa đang hot','Cuối tuần có ca nhạc gì?'],XH);
    // Phim chiếu rạp: hỏi tên một phim, phim sắp chiếu, hoặc hỏi chung
    const P=D.xu_huong.phim;
    // Premiere: buổi sắp tới lấy ở trang sự kiện (không giới hạn 10 ngày), rồi tới các buổi vừa diễn ra
    if(P&&co('premiere','thảm đỏ','ra mắt phim','buổi công chiếu')){
      const toi=sk.filter(e=>e.loai==='ra-mat'&&e.b>=nay).sort((a,b)=>a.a-b.a),qua=P.premiere.map(x=>({loai:'xh',ten:x.ten,dong:[dm(so(x.ngay))+', '+x.noi,'Khách mời: '+x.khach.join(', '),x.tom],nguon:x.nguon[0]}));
      const dung=[...toi.map(e=>[e.ten.replace(/^.*“|”.*$/g,''),theSk(e)]),...qua.map(x=>[x.ten,x])].filter(([t])=>[...tu(t)].every(k=>tuQ.has(k))).map(x=>x[1]);
      return kq('phim',dung.length?'Buổi ra mắt phim này đây nhé:':toi.length?'Sắp tới có '+toi.length+' buổi premiere đã công bố ngày. Kèm theo là các buổi vừa diễn ra:':'Chưa có premiere sắp tới nào công bố ngày. Đây là các buổi vừa diễn ra:',(dung.length?dung:[...toi.map(theSk),...qua]).slice(0,4),['Phim nào đang hot?','Phim sắp chiếu'],['Xem các buổi premiere','xu-huong/#phim']);
    }
    if(P&&!hoiSk){
      const so1=(x,n)=>x.toLocaleString('vi-VN',{maximumFractionDigits:n}),thu=x=>x.ngay_thu>=1000?so1(x.ngay_thu/1000,2)+' tỷ':so1(x.ngay_thu,0)+' triệu',np=dm(so(P.ngay));
      const theP=x=>({loai:'xh',ten:x.ten,dong:[(x.viet?'Phim Việt. ':'')+x.loai,x.tom,x.tu?'Ra rạp '+dm(so(x.tu)):'Thu '+thu(x)+' ngày '+np+(x.tong?', tổng '+so1(x.tong,1)+' tỷ':'')],nguon:x.nguon[0]});
      const XP=['Xem top phim chiếu rạp','xu-huong/#phim'],sap0=P.sap.filter(x=>so(x.tu)>=nay),sapTet=co('phim tết')?sap0.filter(x=>x.loai.includes('Phim Tết')):[],sap=sapTet.length?sapTet:sap0,GP=['Sắp có buổi ra mắt phim nào?','Phim sắp chiếu','Phim nào đang hot?'];
      const f=[...P.chieu,...P.sap].filter(x=>[x.ten,x.ten.split(/[:–]/)[0]].some(c=>{const t=[...tu(c)];return(t.length>1||t[0].length>3)&&t.every(k=>tuQ.has(k))}));
      if(f.length)return kq('phim','Phim này đây nhé:',f.slice(0,2).map(theP),GP,XP);
      if(co('phim','phòng vé','chiếu rạp','!rạp'))return co('sắp chiếu','sắp ra','sắp tới','phim mới','khởi chiếu','phim tết','tháng sau','tuần sau')&&sap.length?kq('phim','Phim sắp ra rạp:',sap.slice(0,4).map(theP),[GP[0],GP[2]],XP):kq('phim','Mấy phim này đang bán vé tốt nhất, tính ngày '+np+':',P.chieu.slice(0,4).map(theP),GP.slice(0,2),XP);
    }
    if(co('xu hướng','hot trend','trending','trend','viral','từ khóa hot','đang hot','từ khóa đang hot'))return kq('xu-huong','Mọi người đang quan tâm:',xh.slice(0,4).map(theXh),['Phim nào đang hot?','Nghệ sĩ nào đang hot?','Hôm nay có gì vui?'],XH);
    const x=xh.find(x=>[x.ten,...x.tu_khoa].some(c=>{const t=[...tu(c)];return t.length>1&&t.every(k=>tuQ.has(k))}));
    if(x&&!hoiSk)return kq('xu-huong','Chuyện này đang được quan tâm:',[theXh(x)],['Từ khóa đang hot','Hôm nay có gì vui?'],XH);
  }

  const tet=co(DUONG),leId=!tet&&Object.keys(LE).find(k=>co(LE[k]));
  if(tet){const n=lanToi({duong:[1,1]},nay)[0];return danhSach(xep(sk.filter(e=>e.a<=n&&e.b>=n-1),n-1),'Tết Dương lịch là '+THU[tach(n).w]+', '+dm(n)+'. Có # sự kiện dịp này.','Tết Dương lịch là '+THU[tach(n).w]+', '+dm(n)+'. Mèo chưa thấy sự kiện nào được công bố cho dịp này.')}
  // Hỏi ngày lễ, trừ khi hỏi giờ hay vé của một địa điểm vào dịp đó
  if(leId&&!(dia.length&&co('giờ','mở cửa','!vé','giá vé'))){
    const l=le.find(x=>x.id===leId),con=l.a-nay;
    const khi=l.q.thang?'thường diễn ra trong tháng '+l.q.thang+', ngày cụ thể được công bố hằng năm':'rơi vào '+khoang(l.a,l.b)+'/'+tach(l.b).y+(con>0?', còn '+con+' ngày nữa':', đang diễn ra');
    const lq=xep(sk.filter(e=>!e.le&&(tim(.5).some(x=>x.e===e)||(l.a<=e.b&&l.b>=e.a&&!e.chua_ro_den&&e.b-e.a<30)))).slice(0,3);
    return kq('le-hoi',l.ten+' '+khi+'. '+l.mo_ta,[{...theSk({...l,gio:l.khi}),dong:[l.khi,l.noi]},...lq.map(theSk)],['Lễ hội sắp tới','Cuối tuần có gì vui?'],['Xem lễ hội cả năm','su-kien/#hang-nam']);
  }
  if(co('ngày hội văn hóa','lễ hội văn hóa','ngày hội'))
    return kq('le-hoi','Các ngày hội văn hóa trong năm, ngày cụ thể được công bố theo từng năm:',le.filter(l=>l.nhom==='van-hoa').sort((a,b)=>a.a-b.a).slice(0,5).map(l=>({...theSk({...l,gio:l.khi}),dong:[l.khi,l.noi]})),['Lễ hội sắp tới','Cuối tuần có gì vui?'],['Xem lễ hội cả năm','su-kien/#hang-nam']);
  if(co('lễ hội sắp tới','ngày lễ','lễ hội nào','lễ hội gì','lễ hội hàng năm','lễ lớn'))
    return kq('le-hoi','Các lễ lớn gần nhất:',le.filter(l=>l.lon).sort((a,b)=>a.a-b.a).slice(0,4).map(l=>theSk({...l,gio:l.khi})),['Tết là ngày nào?','Hôm nay có gì vui?'],['Xem lễ hội cả năm','su-kien/#hang-nam']);

  // Lịch trình
  if(co('lịch trình','kế hoạch','tour','mấy ngày','1 ngày','một ngày','2 ngày','hai ngày','3 ngày','ba ngày','nửa ngày')){
    const i=co('2 ngày','hai ngày','biển','vũng tàu','cần giờ')?2:co('củ chi','chợ lớn')?1:0,ba=co('3 ngày','ba ngày');
    const the=(ba?D.lich_trinh:[D.lich_trinh[i]]).map(t=>({loai:'lt',ten:t.ten,dong:[t.phu],muc:t.buoc}));
    return kq('lich-trinh',ba?'Ba ngày thì ghép thế này là vừa: một ngày trung tâm, một ngày Củ Chi và Chợ Lớn, phần còn lại ra biển.':'Mèo gợi ý thế này, giờ giấc chỉ để tham khảo:',the,['Một ngày Củ Chi và Chợ Lớn','Hai ngày ra biển','Đi metro thế nào?'].filter(x=>gon(x)!==d));
  }
  // Đi lại, thời tiết. Thứ tự theo phần Đi lại của trang: metro, phà, Côn Đảo, nên đi tháng mấy
  const dl=co('metro','tàu điện')?0:co('!phà','đi phà','phà biển','bến phà')?1:dia.includes(DIA['con-dao'])&&co('thế nào','bằng gì','đi bằng','di chuyển','ra côn đảo','máy bay','!tàu','tàu cao tốc','đi sao','cách đi')?2:co('thời tiết','mùa nào','tháng mấy','khi nào đi','nên đi khi nào','!mưa','mùa mưa','mùa khô')&&!hoiSk?3:-1;
  if(dl>=0&&!(dl===3&&dia.length)){const x=D.di_lai[dl];return kq('di-lai',(dl===3&&(tg||co('thời tiết'))?'Mèo không xem được thời tiết từng ngày, chỉ biết theo mùa. ':'')+x.chu,[{loai:'dl',ten:x.ten,dong:[],nguon:x.nguon}],['Lịch trình một ngày','Đi buýt sông','Hôm nay có gì vui?'],dl===3?['Hôm nay thời tiết thế nào? Xem trên Google','https://www.google.com/search?q='+encodeURIComponent('thời tiết TP Hồ Chí Minh')]:undefined)}

  // Địa điểm có tên, không hỏi sự kiện
  const manh=tim(.75);
  if(dia.length&&!hoiSk&&!(manh.length&&manh[0].d>=.95&&chu.length>4)){
    if(dia.length>1)return kq('dia-diem','Đây là những nơi bạn hỏi:',dia.slice(0,4).map(theDia),['Lịch trình một ngày']);
    const p=dia[0];
    const dau=co('!vé','giá vé','bao nhiêu','giá','tiền','mất phí','miễn phí')?'Vé '+p.ten+': '+p.ve+'.':co('mấy giờ','mở cửa','đóng cửa','giờ')?'Giờ mở cửa của '+p.ten+': '+p.gio+'.':co('ở đâu','địa chỉ','đường nào','chỉ đường','thế nào','đi sao','cách đi')?p.ten+' ở: '+p.dc+'. Bấm Chỉ đường để mở bản đồ.':p.ten+' đây nhé:';
    const gan=D.dia.filter(x=>x.kv===p.kv&&x!==p).slice(0,2).map(x=>x.ten);
    return kq('dia-diem',dau,[theDu(p)],[...gan,'Lịch trình một ngày']);
  }
  // Ăn uống, chỗ ở: trang chưa có danh sách riêng
  if(co('khách sạn','chỗ ở','homestay','nhà nghỉ','thuê phòng'))return kq('ngoai','Trang chưa có danh sách chỗ ở nên Mèo không dám gợi ý bừa. Ở gần chợ Bến Thành hoặc phố Nguyễn Huệ thì tiện đi bộ tới nhiều điểm nhất.',[],['Lịch trình một ngày','Đi metro thế nào?'],['Tìm khách sạn trên Google Maps','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('khách sạn gần chợ Bến Thành')]);
  if(!hoiSk&&co('!ăn','ăn gì','ăn uống','ăn trưa','ăn tối','ăn sáng','quán ăn','nhà hàng','món ngon','cà phê','cafe','ẩm thực','hải sản')){
    const an=xep(sk.filter(e=>e.loai==='am-thuc'&&e.a<=nay+10)).slice(0,2);
    return kq('an-uong','Trang chưa có danh sách quán ăn. Mèo biết hai khu chợ có đồ ăn'+(an.length?', và sự kiện ẩm thực đang có':'')+':',[theDia(DIA['ben-thanh']),theDia(DIA['binh-tay']),...an.map(theSk)],['Lịch trình một ngày'],['Tìm quán gần đây trên Google Maps','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('quán ăn ngon Quận 1 TP Hồ Chí Minh')]);
  }
  // Sự kiện
  const muon=hoiSk||tg||(loai&&loai[0]!=='gia-dinh'&&loai[0]!=='mua-sam');
  const[a,b,ten]=tg||[nay,nay+10,'trong 10 ngày tới'];
  const trongTg=e=>e.a<=b&&e.b>=a;
  const th=Object.keys(THICH).filter(k=>co(THICH[k])),noi=!hoiSk&&!manh.length&&th.some(k=>k!=='mien-phi'&&k!=='tre');
  if((muon||manh.length)&&!noi){
    // Có tên riêng (Tiger, Nguyễn Huệ, pháo hoa...) thì tìm theo tên trước
    const theoTen=tim(.5).map(x=>x.e).filter(e=>!tg||trongTg(e)).filter(e=>!free||e.mien_phi);
    if(theoTen.length)return danhSach(theoTen,theoTen.length===1?'Mèo tìm thấy rồi:':'Mèo tìm thấy # sự kiện.','');
    if(!hoiSk&&!loai&&chu.length)return null;
    if(muon){
      const la=chu.length?'Mèo chưa thấy sự kiện nào khớp với “'+chu.join(' ')+'”'+(tg?' '+ten:'')+'. ':'';
      const nh=co('nhãn hàng'),xa=co('bình dương','vũng tàu','cần giờ','côn đảo');
      let xs=sk.filter(trongTg);if(loai)xs=xs.filter(e=>e.loai===loai[0]);if(free)xs=xs.filter(e=>e.mien_phi);if(nh)xs=xs.filter(e=>e.nhan_hang);if(xa)xs=xs.filter(e=>e.khu==='xa');if(co('trung tâm','quận 1'))xs=xs.filter(e=>e.khu==='trung-tam');
      const mo=[loai?loai[2]:'',free?'miễn phí':'',nh?'do nhãn hàng tổ chức':''].filter(Boolean).join(' ');
      const tre=loai&&loai[0]==='gia-dinh',r=danhSach(xep(xs,a),'Có # sự kiện '+(mo?mo+' ':'')+ten+'.','Mèo chưa thấy sự kiện '+(mo?mo+' ':'')+'nào được công bố cho '+ten.replace('trong ','')+'.'+(b>nay+10?' Danh sách được cập nhật mỗi ngày nên bạn quay lại xem sau nhé.':''));
      if(tre){const x=D.thich.find(t=>t.id==='tre');r.the=[...r.the.slice(0,2),...x.ds.slice(0,3).map(i=>theDia(DIA[i]))];r.chu=(xs.length?'Có '+xs.length+' sự kiện gia đình '+ten+'. ':'')+'Mấy chỗ này hợp đi cùng trẻ nhỏ:'}
      if(la&&xs.length)r.chu=la+'Còn đây là các sự kiện khác '+ten+':';
      return r;
    }
  }
  // Theo sở thích
  if(th.length){
    const bs=th.map(k=>D.thich.find(t=>t.id===k)).filter(Boolean);
    let ds=bs[0].ds.filter(i=>bs.every(t=>t.ds.includes(i)));if(!ds.length)ds=bs[0].ds;
    return kq('so-thich',bs.map(t=>t.ten).join(', ')+' thì Mèo gợi ý '+(ds.length>4?'4 trong '+ds.length:ds.length)+' nơi:',ds.slice(0,4).map(i=>theDia(DIA[i])),[free?'Sự kiện miễn phí':'Hôm nay có gì vui?','Lịch trình một ngày'],['Xem tất cả địa điểm','#dia-diem']);
  }
  const kv=co('trung tâm','quận 1')?'trung-tam':co('vùng ven','ngoại thành','xa trung tâm')?'vung-ven':'';
  if(kv||co('đi đâu','chơi gì','chơi ở đâu','địa điểm','chỗ nào','nên đi','gợi ý','du lịch'))
    return kq('goi-y','Mới tới lần đầu thì nên đi mấy nơi này trước:',(kv?D.dia.filter(p=>p.kv===kv).map(p=>p.id):['dinh-doc-lap','buu-dien','bach-dang','cu-chi']).slice(0,4).map(i=>theDia(DIA[i])),GOI,['Xem tất cả địa điểm','#dia-diem']);
  if(co('chào','xin chào','hello','hi','alo','hey','!mèo ơi','mèo là ai','bạn là ai','giúp gì','làm được gì'))
    return kq('chao','Meo! Mình là robot Mèo Siêu Quậy. Bạn hỏi mình về địa điểm, giờ mở cửa, giá vé, lịch trình, sự kiện ở Sài Gòn hoặc phim đang chiếu nhé.',[],GOI);
};
return{hoi(cau,luc=Date.now()){
  cau=String(cau).slice(0,300);
  const dau=bo(thanh(cau))!==thanh(cau);
  return(dau&&traMot(cau,luc,false))||traMot(cau,luc,true)||{y:'khong-ro',chu:'Câu này Mèo chưa biết trả lời. Mình chỉ rành địa điểm, giờ mở cửa, giá vé, lịch trình, sự kiện ở Sài Gòn và phim chiếu rạp thôi.',the:[],goi:['Hôm nay có gì vui?','Chỗ chơi miễn phí','Lịch trình một ngày','Đi metro thế nào?'],them:['Tìm câu này trên Google','https://www.google.com/search?q='+encodeURIComponent(cau+' TP Hồ Chí Minh')]};
}}};
g.TraLoi={tao};
if(typeof module!=='undefined')module.exports=g.TraLoi;
})(globalThis);
