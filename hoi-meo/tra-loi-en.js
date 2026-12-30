// Phần trả lời tiếng Anh của Mèo, cùng cách dùng với tra-loi.js: TraLoi.tao(D).hoi(câu, lúc) → {y, chu, the, goi, them}.
// Dữ liệu: hoi-meo/du-lieu-en.json (tự tạo khi chạy nguon/build.js), sự kiện, lễ hội và quán đã có tiếng Anh.
(g=>{
const bo=s=>' '+s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9/:]+/g,' ').trim()+' ';
const THU=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],THANG=['january','february','march','april','may','june','july','august','september','october','november','december'],hoa=s=>s[0].toUpperCase()+s.slice(1);
const NOI=new Set('a an the is are there any what whats where when how who which can i me my we us you do does go going get to in on at for of and or with near from some something anything find show tell about want would like good best nice cool fun event events thing things today tonight tomorrow weekend this next week month day days evening morning night saigon ho chi minh city hcmc vietnam open close time price cost much ticket tickets please have has be it that visit see place places know new now happening live free years eve january february march april may june july august september october november december hotel hotels hostel where stay'.split(' '));
const LOAI=[['am-nhac',['music','concert','concerts','gig','gigs','band','singer','festival music','dj'],'live music'],['trien-lam',['exhibition','exhibitions','gallery','galleries','art show','books'],'exhibitions'],['san-khau',['theatre','theater','show','circus','puppet','puppets','musical'],'theatre and shows'],['the-thao',['sport','sports','running','marathon','football'],'sport'],['mua-sam',['night market','fair','bazaar'],'markets'],['gia-dinh',['kids','kid','children','child','family','families','toddler'],'families'],['am-thuc',['food festival','food fair'],'food']];
const LE={tet:['tet','lunar new year','chinese new year'],'nguyen-tieu':['lantern festival'],'phap-hoa':['floating lantern','lantern night','phap hoa'],'trung-thu':['mid autumn','moon festival'],'phat-dan':['vesak','buddhas birthday'],'30-4':['reunification day','labour day','labor day'],'2-9':['national day','independence day'],noel:['christmas','xmas'],'phuc-sinh':['easter'],'ao-dai':['ao dai festival'],'eid-fitr':['eid','ramadan'],mariamman:['mariamman','hindu festival'],'ho-do':['hozo'],'banh-mi':['banh mi festival'],'ngay-van-hoa':['culture day'],'nghinh-ong-can-gio':['whale festival'],'via-ngoc-hoang':['jade emperors day'],'gio-to':['hung kings']};
// Mẹo: [mục trong cam-nang.json, từ khóa, thẻ cần đưa ra (một phần tiêu đề), để trống là cả mục]
const MEO=[
['can-gap',['toilet','toilets','restroom','bathroom','wc'],['Toilets']],['can-gap',['pharmacy','pharmacies','chemist','drugstore','medicine','painkiller'],['pharmac']],['can-gap',['plug','plugs','socket','sockets','adapter','adaptor','voltage'],['sockets']],
['cu-xu',['vape','vaping','vapes','e cigarette','e cigarettes','iqos','heated tobacco'],['vape']],['san-bay',['sim','esim','sim card'],['SIM']],
['an-uong',['vegetarian','vegan','meat free','chay'],['Vegetarian','Fish sauce']],['an-uong',['allergy','allergic','allergies','peanut','peanuts','gluten','shellfish'],['allerg','Fish sauce']],['an-uong',['tap water','drink the water','water safe','drinking water','ice safe','bottled water'],['Water']],
['tien',['tip','tips for staff','tipping','gratuity'],['Tipping']],['tien',['atm','atms','cash machine','withdraw'],['Cash machines','Two blue']],['tien',['qr','alipay','wechat','kakao','promptpay'],['QR']],['tien',['bargain','haggle','haggling','bargaining'],['Ask the price']],['tien',['money','currency','exchange','exchange rate','dollar','dollars','usd','cash','credit card','card','cards','dong','vnd'],[]],
['tranh-mat-tien',['scam','scams','scammed','overcharged','overcharge','rip off','ripped off','safe','safety','dangerous','pickpocket','pickpockets','snatch','snatching','theft'],[]],
['qua-duong',['cross the road','cross the street','crossing the road','crossing the street','crossing','cross','traffic','rush hour'],[]],
['cu-xu',['temple','temples','pagoda rules','dress code','what to wear','wear','etiquette','manners','polite','photograph people','take photos of people'],[]],
['ngay-nghi',['closed','closing days','public holiday','public holidays','holiday','holidays'],[]],
['theo-troi',['raining','rainy','rain plan','it rains','too hot','heat','hot weather','sunburn'],[]]];
const PHRASE=['how do i say','how to say','say hello','say thank','phrase','phrases','speak vietnamese','in vietnamese','translate'];

const tao=D=>{
const{ngay,tach,lanToi}=D.Lich,T3=THANG.map(x=>hoa(x).slice(0,3)),dm=n=>{const t=tach(n);return t.d+' '+T3[t.m-1]},so=s=>ngay(...s.split('-').map(Number));
const khoang=(a,b)=>a===b?THU[tach(a).w]+', '+dm(a):dm(a)+' – '+dm(b),DIA=Object.fromEntries(D.dia.map(p=>[p.id,p])),TH=Object.fromEntries(D.thich.map(t=>[t.id,t.ds])),XE=Object.fromEntries(D.xe.map(x=>[x.id,x])),M=Object.fromEntries(D.meo.map(x=>[x.id,x]));
const hoi=(cau,luc=Date.now())=>{
  const q=bo(cau),nay=Math.floor((luc+7*36e5)/864e5),hn=new Date((nay)*864e5).toISOString().slice(0,10),co=(...ks)=>ks.flat().some(k=>q.includes(' '+k+' '));
  const SAO=' ★ Near the centre',gan=e=>e.khu==='trung-tam'||!!e.gan;
  const GOI=['What’s on today?','Free things to do','How do I get from the airport?','One day in the centre'],kq=(y,chu,the=[],goi=GOI,them)=>({y,chu,the,goi:goi.filter(x=>bo(x)!==q),them}),GUIDE=(id,t='See all the tips')=>[t,'cam-nang/#'+id];
  const theDia=p=>({loai:'dia',id:p.id,ten:p.ten,dong:[p.khu+(p.gan?SAO:''),p.tom],duong:p.duong}),theDu=p=>({loai:'dia',id:p.id,ten:p.ten,dong:[p.mo_ta],muc:[['Where',p.dc],['Hours',p.gio],['Tickets',p.ve]],duong:p.duong});
  const theSk=e=>({loai:'sk',ten:e.ten,dong:[(e.chua_ro_den?(e.a<=nay?'Open now':'From '+dm(e.a)):e.q&&e.q.thang?'Usually in '+hoa(THANG[e.q.thang-1]):khoang(e.a,e.b))+(e.gio?' · '+e.gio:''),e.nghe_si?'With '+e.nghe_si.slice(0,5).join(', ')+(e.nghe_si.length>5?'...':''):'',e.dia_diem+(gan(e)?SAO:''),e.mien_phi?'Free':e.gia?'Price: '+e.gia:''].filter(Boolean),duong:'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(e.ban_do||e.dia_diem),nguon:(e.nguon||[])[0]});
  const theMeo=([t,x])=>({loai:'meo',ten:t,dong:[x]}),theXe=x=>({loai:'dl',ten:x.ten,dong:[x.tom,...(x.xe||[]).slice(0,4).map(b=>'Bus '+b[0]+': '+b[1])],muc:x.y.slice(0,5)});

  // ---- Việc gấp luôn trả lời trước
  if(co('emergency','police','ambulance','fire brigade','hospital','doctor','clinic','sick','injured','accident','stolen','robbed','lost my','help me','passport stolen','hotline','emergency number','emergency numbers'))
    return kq('khan-cap',D.so.slice(0,5).map(([n,t])=>n+' '+t.toLowerCase()).join(' · ')+'. '+(co('hospital','doctor','clinic','sick','injured')?'There’s also a 24-hour clinic below.':D.tro_giup),M['can-gap']?M['can-gap'].the.filter(t=>/clinic|pharmac/i.test(t[0])).map(theMeo):[],['24-hour pharmacy','Is it safe?'],GUIDE('khan-cap','Open the emergency numbers'));
  if(co('thank you','thanks','thank','bye','goodbye','cheers'))return kq('chao','Any time! Have fun out there, and take some water with you. Meow!');
  if(/^ (hi|hello|hey|xin chao|good (morning|afternoon|evening))( there| cat)? $/.test(q))return kq('chao','Meow, hello! Tell me what you feel like: food, a sight, a show, or just somewhere to sit.');
  if(co(...PHRASE))return kq('cau-noi','I have cards for that: tap a phrase, hold up your phone and let it do the talking.',[],['How do I cross the road?','I’m vegetarian'],['Open the phrase cards','cam-nang/#cau-noi']);

  // ---- Thời gian được hỏi
  const tg=(()=>{const w=tach(nay).w,cn=nay+(7-w)%7;let m;const Y=(d,t)=>{const y=tach(nay).y,n=ngay(y,t,d);return n<nay?ngay(y+1,t,d):n},mot=n=>[n,n,'on '+THU[tach(n).w]+' '+dm(n)];
    const tt='(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*',i=x=>T3.findIndex(y=>y.toLowerCase()===x.slice(0,3))+1;
    if(co('new years eve','countdown','nye'))return mot(Y(31,12));if(co('new years day'))return mot(Y(1,1));
    if((m=q.match(new RegExp(' (\\d{1,2})(?:st|nd|rd|th)? (?:of )?'+tt+' ')))&&+m[1]<32)return mot(Y(+m[1],i(m[2])));
    if((m=q.match(new RegExp(' '+tt+' (\\d{1,2})(?:st|nd|rd|th)? ')))&&+m[2]<32&&+m[2]>0)return mot(Y(+m[2],i(m[1])));
    if((m=q.match(/ (?:in|for|during|this) (january|february|march|april|may|june|july|august|september|october|november|december) /))){const t=THANG.indexOf(m[1])+1,y=tach(nay).y+(t<tach(nay).m?1:0);return[Math.max(nay,ngay(y,t,1)),ngay(t===12?y+1:y,t%12+1,1)-1,'in '+hoa(m[1])]}
    if(co('today','tonight','right now','this evening','this afternoon','now'))return[nay,nay,co('tonight','this evening')?'tonight':'today'];
    if(co('tomorrow'))return[nay+1,nay+1,'tomorrow'];
    if(co('next weekend'))return[cn+6,cn+7,'next weekend'];if(co('weekend'))return[Math.max(nay,cn-1),cn,'this weekend'];
    if(co('next week'))return[cn+1,cn+7,'next week'];if(co('this week'))return[nay,cn,'this week'];
    const t=THU.findIndex(x=>co(x.toLowerCase(),x.toLowerCase()+'s'));if(t>=0)return mot(nay+(t-w+7)%7)})();
  const le=D.le_hoi.map(l=>{const x=lanToi(l.q,nay);return{...l,dia_diem:l.noi,a:x[0],b:x[1],loai:'le-hoi',le:1,gio:'',nguon:l.nguon?[l.nguon]:[]}});
  const sk=[...D.su_kien.filter(e=>e.trang_thai!=='huy').map(e=>({...e,a:so(e.tu),b:so(e.den)})),...le.filter(l=>!l.q.thang)].filter(e=>e.b>=nay&&!(e.het&&Date.parse(e.het)<luc));
  const KHU={'trung-tam':0,'lan-can':1,'xa':2},xep=(xs,a=nay)=>xs.sort((x,y)=>(KHU[x.khu]-KHU[y.khu])||(!!y.noi_bat-!!x.noi_bat)||((x.b-x.a>30)-(y.b-y.a>30))||((x.a<a)-(y.a<a))||x.b-y.b);
  const XEM=['See the full calendar','su-kien/'],danh=(xs,dau,het)=>xs.length?kq('su-kien',dau.replace('#',xs.length+(xs.length===1?' event':' events'))+(xs.length>4?' My first four:':''),xs.slice(0,4).map(theSk),['Free events','This weekend','Next festivals'],XEM):kq('su-kien',het,[],GOI,XEM);

  // ---- Lễ hội
  const lid=Object.keys(LE).find(k=>co(LE[k]));if(lid){const l=le.find(x=>x.id===lid);if(l){const con=l.a-nay,the=[{...theSk({...l,gio:l.khi}),dong:[l.khi,l.noi]}];if(lid==='tet'&&M['ngay-nghi'])the.push(...M['ngay-nghi'].the.filter(t=>/Tết/.test(t[0])&&(!t[2]||t[2]>=hn)).map(theMeo));
    return kq('le-hoi',l.ten+(l.q.thang?' is usually in '+hoa(THANG[l.q.thang-1])+'. ':' falls on '+khoang(l.a,l.b)+' '+tach(l.b).y+(con>0?', '+con+(con===1?' day':' days')+' from now. ':', which is now! '))+l.mo_ta,the,['Next festivals','What’s on today?'],['See all yearly festivals','su-kien/#hang-nam'])}}
  if(co('festival','festivals'))return kq('le-hoi','The next big ones:',le.filter(l=>l.lon).sort((a,b)=>a.a-b.a).slice(0,4).map(l=>theSk({...l,gio:l.khi})),['When is Tết?','What’s on today?'],['See all yearly festivals','su-kien/#hang-nam']);

  // ---- Đi lại
  const xe=(id,chu,goi)=>XE[id]&&kq('di-lai',chu,[theXe(XE[id])],goi||['From the airport','Water bus','One day in the centre'],['See times and stops','di-lai/#'+id]);
  if(co('airport','tan son nhat','landed','arrive','arriving','long thanh')&&M['san-bay'])return kq('san-bay',M['san-bay'].tom,(co('bus','buses')?M['san-bay'].the.filter(t=>/bus/i.test(t[0])):co('sim','esim')?M['san-bay'].the.filter(t=>/SIM/.test(t[0])):M['san-bay'].the.slice(1,5)).map(theMeo),['Which bus from the airport?','Where can I get a SIM card?'].filter(x=>!co(/bus/.test(x)?'bus':'sim')),GUIDE('san-bay','See all airport tips'));
  if(co('metro','subway','train','underground'))return xe('metro','The metro is the easy one: clean, cool and three stations right in the centre.');
  if(co('water bus','waterbus','river bus','boat','ferry','cruise'))return xe('buyt-song','The water bus is the cheapest river trip in town. Aim for sunset.');
  if(co('bus','buses'))return xe('xe-buyt','City buses are free for everyone for now. You still tap in.');
  if(co('bike','bikes','bicycle','cycling','scooter rental'))return xe('xe-dap','Public bikes suit the distances that are just too long to walk.');
  if(co('taxi','taxis','grab','uber','xanh sm','ride app'))return kq('di-lai','Book Grab or Xanh SM in the app and check the number plate, or take Vinasun or Mai Linh from an official rank.',M['tranh-mat-tien']?M['tranh-mat-tien'].the.filter(t=>/taxi/i.test(t[0])).map(theMeo):[],['From the airport','Metro'],GUIDE('san-bay'));
  if(co('getting around','get around','public transport','transport','how to move'))return kq('di-lai','In the centre you’ll mostly walk. For longer hops:',['metro','xe-buyt','buyt-song'].map(k=>XE[k]).filter(Boolean).map(x=>({loai:'dl',ten:x.ten,dong:[x.tom]})),['Metro','Free buses','From the airport'],['Open Getting around','di-lai/']);

  // ---- Mẹo
  const meo=MEO.find(x=>co(x[1]));const troi=co('weather','forecast','rainy season','dry season','best time to visit','best month','when to visit','when to come');
  if(troi&&!meo)return kq('thoi-tiet',D.mua,[],['It’s raining, now what?','What’s on today?'],['See the 10-day forecast on the calendar','su-kien/#lich']);

  // ---- Lịch trình
  if(co('itinerary','plan','one day','1 day','two days','2 days','half day','half a day','one hour','1 hour','two hours','2 hours','few hours','layover','walking route','walk','walking tour'))
    {if(co('one hour','1 hour','two hours','2 hours','half day','half a day','few hours','layover','walk','walking route','walking tour'))return kq('lich-trinh','I’ve mapped walks for 1 hour, 2 hours, half a day and an evening, each starting and ending at a metro station.',[],['One day in the centre','What’s on today?'],['Pick a walk','#tuyen']);
     const i=co('two days','2 days','beach')?2:co('cu chi','chinatown')?1:0,t=D.lich_trinh[i]||D.lich_trinh[0];return kq('lich-trinh','Here’s an easy plan. The times are only a guide:',[{loai:'lt',ten:t.ten,dong:[t.phu],muc:t.buoc}],['Two days by the sea','I only have 1 hour','Metro'])}

  // ---- Địa điểm có tên
  const dia=[];for(const p of D.dia){const k=p.goi.filter(k=>co(k)).sort((a,b)=>b.length-a.length)[0];if(k)dia.push([p,k.length])}dia.sort((a,b)=>b[1]-a[1]);
  if(dia.length&&!(tg&&co('event','events','whats on'))){
    if(dia.length>1&&dia[0][1]-dia[1][1]<3)return kq('dia-diem','These are the ones you mean:',dia.slice(0,4).map(x=>theDia(x[0])),['One day in the centre']);
    const p=dia[0][0],dau=co('price','cost','how much','ticket','tickets','fee','free')?p.ten+': '+p.ve+'.':co('open','close','closes','hours','what time','when')?p.ten+': '+p.gio+'.':co('where','address','get to','directions')?'It’s at '+p.dc+'. Tap Directions to open the map.':'Here you go:';
    return kq('dia-diem',dau,[theDu(p)],[...D.dia.filter(x=>x.kv===p.kv&&x!==p).slice(0,2).map(x=>x.ten.replace(/ \(.*|,.*/,'')),'One day in the centre'])}

  // ---- Tìm sự kiện theo tên
  const tu=[...new Set(q.trim().split(' '))].filter(x=>x.length>2&&!NOI.has(x)&&!/^\d+$/.test(x)&&!LOAI.some(l=>l[1].includes(x))),loai=LOAI.find(x=>co(x[1])),free=co('free','no cost','for nothing');
  const tim=tu.length?sk.filter(e=>{const t=bo(e.ten+' '+(e.nghe_si||[]).join(' ')+' '+e.dia_diem+' '+(e.nhan_hang||''));return tu.every(x=>t.includes(' '+x+' '))}):[];
  if(meo){const[id,,loc]=meo,m=M[id]||(id==='theo-troi'&&M['nang-mua']);if(m){const xs=m.the.filter(t=>(!t[2]||t[2]>=hn)&&(!loc.length||loc.some(k=>t[0].toLowerCase().includes(k.toLowerCase()))));
    if(id==='theo-troi')return kq('thoi-tiet','Head indoors: these stay open through lunch and keep you dry.',['chung-tich','my-thuat','ben-thanh'].map(k=>DIA[k]).filter(Boolean).map(theDia),['Weather by month','What’s on today?'],GUIDE('theo-troi','See rain and heat plans'));
    return kq('meo-'+id,loc.length?'Good question. Here’s the short answer:':m.tom,xs.slice(0,4).map(theMeo),['Is it safe?','How do I cross the road?','Money and ATMs'],GUIDE(id))}}
  // ---- Ăn uống
  if(co('food','eat','eating','restaurant','restaurants','breakfast','lunch','dinner','pho','banh mi','coffee','cafe','cafes','hungry','noodle','noodles','rice','crab','seafood','street food','drink','drinks','michelin')&&D.xu_huong&&!(tim.length&&co('festival','fair','event','events'))){
    const X=D.xu_huong.mon,m=X.filter(x=>{const t=bo(x.mon+' '+x.ten+' '+x.tom);return['pho','banh mi','coffee','crab','michelin','rice'].some(k=>co(k)&&t.includes(' '+k+' '))}),ds=m.length?m:X;
    return kq('an-uong',m.length?'Try this one:':'Popular right now, all near the centre:',ds.slice(0,4).map(x=>({loai:'xh',ten:x.ten,dong:[x.mon+', '+x.gia,x.dc+SAO,x.gio?'Hours: '+x.gio:'',x.tom].filter(Boolean),nguon:(x.nguon||[])[0],duong:'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(x.ten+', '+x.dcVi+', TP Hồ Chí Minh')})),['I’m vegetarian','Is the tap water safe?','Evenings out'],['See all the food picks','#an-uong'])}
  if(tim.length&&tim.length<12)return danh(xep(tim),'Found #.','');

  if(co('hotel','hotels','hostel','where to stay','accommodation','airbnb'))return kq('ngoai','I don’t list hotels, so I won’t guess. Staying near Bến Thành Market or Nguyễn Huệ Street puts most sights within a walk.',[],['One day in the centre','Metro'],['Search hotels on Google Maps','https://www.google.com/maps/search/?api=1&query=hotels+near+Ben+Thanh+Market']);
  if(co('visa','immigration'))return kq('ngoai','Visa rules change, so please check the official immigration site rather than a cat.',[],GOI);

  // ---- Sự kiện theo ngày, theo loại
  const hs=co('event','events','whats on','what is on','what to do','things to do','happening','going on')||tg||loai;
  if(!tg&&!loai&&free)return kq('dia-diem','Free and worth it:',(TH['mien-phi']||[]).map(i=>DIA[i]).filter(Boolean).slice(0,4).map(theDia),['Free events this weekend','What’s on today?'],['See every free place','#loc-mien-phi']);
  if(!tg&&co('kids','children','family','child'))return kq('dia-diem','Good with little ones:',(TH.tre||[]).map(i=>DIA[i]).filter(Boolean).slice(0,4).map(theDia),['Family events this weekend'],['See places for kids','#loc-tre']);
  if(!tg&&co('museum','museums','history','war'))return kq('dia-diem','For history:',(TH['lich-su']||[]).map(i=>DIA[i]).filter(Boolean).slice(0,4).map(theDia));
  if(!tg&&co('market','markets','shopping','souvenir','souvenirs'))return kq('dia-diem','For browsing and souvenirs:',(TH.cho||[]).map(i=>DIA[i]).filter(Boolean).map(theDia),['Can I bargain?','Money and ATMs']);
  if(!tg&&co('pagoda','pagodas','church','churches'))return kq('dia-diem','Beautiful, and all still in use, so dress modestly:',(TH.chua||[]).map(i=>DIA[i]).filter(Boolean).slice(0,4).map(theDia),['What should I wear at a temple?']);
  if(!tg&&co('beach','beaches','sea','island','islands','nature'))return kq('dia-diem','Closest sea and green:',(TH.bien||[]).map(i=>DIA[i]).filter(Boolean).slice(0,4).map(theDia),['Two days by the sea']);
  if(!tg&&co('nightlife','bar','bars','club','clubs','evening','evenings','night','party'))return kq('buoi-toi','After dark, start on Nguyễn Huệ Walking Street, go up the Skydeck before 8:45 pm, and end on Bùi Viện if you like it loud.',(TH.toi||[]).map(i=>DIA[i]).filter(Boolean).slice(0,2).map(theDia),['Live music tonight','What’s on today?'],['See evening ideas','#buoi-toi']);
  if(hs){const[a,b,t]=tg||[nay,nay+10,'in the next 10 days'];let xs=sk.filter(e=>e.a<=b&&e.b>=a);if(loai)xs=xs.filter(e=>e.loai===loai[0]);if(free)xs=xs.filter(e=>e.mien_phi);
    const la=(free?'free ':'')+(loai?loai[2]:'');return danh(xep(xs,a),'# '+t+(la?' ('+la.trim()+')':'')+'.','Nothing announced '+t+(la?' for '+la.trim():'')+' yet. The calendar is updated every evening.')}
  return kq('khong-ro','I’m only a cat, and that one’s beyond me. I’m good at sights, events, food, getting around and staying out of trouble in central Saigon.',[],GOI,['Read my tips for visitors','cam-nang/'])};
return{hoi}};
g.TraLoi={tao};if(typeof module!=='undefined')module.exports=g.TraLoi;
})(globalThis);
