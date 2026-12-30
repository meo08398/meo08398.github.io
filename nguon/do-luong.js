// Mã đo lượt xem Google Analytics, dùng chung cho hai trang. Để trống MA thì trang không đo gì.
// Chỉ đo trên trang thật, không đo khi xem thử ở nơi khác. Tắt tín hiệu quảng cáo của Google.
const MA='G-8Y5FKGYDS3';
module.exports=MA?`<script>if(location.hostname==='meo08398.github.io'){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${MA}';document.head.append(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${MA}',{allow_google_signals:false,allow_ad_personalization_signals:false})}</script>`:'';
// Điều khoản Google Analytics yêu cầu báo cho người xem biết trang có dùng công cụ này.
module.exports={the:module.exports,ghiChu:MA?'<p>Trang dùng Google Analytics và cookie để đếm lượt xem, không hỏi tên hay số điện thoại của bạn. <a href="https://policies.google.com/technologies/partner-sites?hl=vi" rel="noopener">Google dùng dữ liệu này thế nào</a>.</p>':''};
