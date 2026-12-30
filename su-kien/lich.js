// Lịch: đổi âm lịch Việt Nam (múi giờ 7), lễ Phục sinh và lịch Hồi giáo sang dương lịch.
// Thuật toán âm lịch theo Hồ Ngọc Đức. Tự tính cho mọi năm nên không cần sửa hằng năm.
(g=>{
const F=Math.floor,PI=Math.PI;
const ngay=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/864e5);           // số ngày từ 1/1/1970
const tach=n=>{const t=new Date(n*864e5);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),w:t.getUTCDay()}};
const J=2440588;                                                    // ngày Julius của 1/1/1970
const soc=k=>{const T=k/1236.85,T2=T*T,T3=T2*T,r=PI/180;
 const j=2415020.75933+29.53058868*k+.0001178*T2-.000000155*T3+.00033*Math.sin((166.56+132.87*T-.009173*T2)*r);
 const M=359.2242+29.10535608*k-.0000333*T2-.00000347*T3,P=306.0253+385.81691806*k+.0107306*T2+.00001236*T3,f=21.2964+390.67050646*k-.0016528*T2-.00000239*T3,s=x=>Math.sin(x*r);
 const c=(.1734-.000393*T)*s(M)+.0021*s(2*M)-.4068*s(P)+.0161*s(2*P)-.0004*s(3*P)+.0104*s(2*f)-.0051*s(M+P)-.0074*s(M-P)+.0004*s(2*f+M)-.0004*s(2*f-M)-.0006*s(2*f+P)+.001*s(2*f-P)+.0005*s(2*P+M);
 const dt=T<-11?.001+.000839*T+.0002261*T2-.00000845*T3-.000000081*T*T3:-.000278+.000265*T+.000262*T2;
 return F(j+c-dt+.5+7/24)};
const trungKhi=j=>{const T=(j-2451545.5-7/24)/36525,T2=T*T,r=PI/180,M=357.5291+35999.0503*T-.0001559*T2-.00000048*T*T2;
 let L=280.46645+36000.76983*T+.0003032*T2+(1.9146-.004817*T-.000014*T2)*Math.sin(r*M)+(.019993-.000101*T)*Math.sin(2*r*M)+.00029*Math.sin(3*r*M);
 L=L*r;L-=2*PI*F(L/(2*PI));return F(L/PI*6)};
const thang11=y=>{const k=F((ngay(y,12,31)+J-2415021)/29.530588853);let n=soc(k);if(trungKhi(n)>=9)n=soc(k-1);return n};
const nhuan=a=>{const k=F(.5+(a-2415021.076998695)/29.530588853);let i=1,l,c=trungKhi(soc(k+1));do{l=c;i++;c=trungKhi(soc(k+i))}while(c!==l&&i<14);return i-1};
// ngày d tháng m âm lịch (tháng thường) của năm âm y
const am=(d,m,y)=>{const a=m<11?thang11(y-1):thang11(y),b=m<11?thang11(y):thang11(y+1),k=F(.5+(a-2415021.076998695)/29.530588853);
 let o=m-11;if(o<0)o+=12;if(b-a>365){const l=nhuan(a);if(o>=l)o++}
 return soc(k+o)+d-1-J};
const phucSinh=y=>{const a=y%19,b=F(y/100),c=y%100,h=(19*a+b-F(b/4)-F((b-F((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*F(c/4)-h-c%4)%7,m=F((a+11*h+22*l)/451),x=h+l-7*m+114;return ngay(y,F(x/31),x%31+1)};
// Hồi lịch Umm al-Qura; ngày thật tùy kết quả ngắm trăng, có thể lệch một ngày
const hoi=(d,m,y)=>{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',timeZone:'UTC'});const r=[];
 for(let n=ngay(y,1,1);n<=ngay(y,12,31);n++){const p=Object.fromEntries(f.formatToParts(n*864e5).map(x=>[x.type,x.value]));if(+p.day===d&&+p.month===m)r.push(n)}return r};
// Các lần diễn ra trong năm y: [[từ, đến], ...]
const lan=(q,y)=>{const t=q.tu||0,e=q.den||0,mk=n=>[n+t,n+e];
 if(q.am)return[mk(am(q.am[0],q.am[1],y))];
 if(q.duong)return[mk(ngay(y,q.duong[1],q.duong[0]))];
 if(q.phucsinh)return[mk(phucSinh(y))];
 if(q.hoi)return hoi(q.hoi[0],q.hoi[1],y).map(mk);
 if(q.thang)return[[ngay(y,q.thang,1),q.han?ngay(y,q.thang,q.han):ngay(y,q.thang+1,0)]]; // han: sau ngày này trong tháng thì coi như đã xong, chuyển sang năm sau
 return[]};
const lanToi=(q,nay)=>{const y=tach(nay).y;for(const z of[y-1,y,y+1,y+2])for(const x of lan(q,z))if(x[1]>=nay)return x};
g.Lich={ngay,tach,am,phucSinh,hoi,lanToi};
if(typeof module!=='undefined')module.exports=g.Lich;
})(globalThis);
