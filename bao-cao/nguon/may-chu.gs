// Phần chạy trên Google Apps Script (tài khoản chủ trang), không chạy trên GitHub.
// Kiểm tra mật khẩu rồi mới đọc Google Analytics, nên kho công khai này không chứa mật khẩu hay số liệu.
// Mật khẩu nằm trong Cài đặt dự án > Thuộc tính tập lệnh, tên MAT_KHAU. Đổi ở đó, không cần sửa mã.
const TAI_SAN = 'properties/571984901';
const MUI_GIO = 'Asia/Ho_Chi_Minh';
const CHUA_DAT = 'CHUA-DAT';
const SAI_TOI_DA = 5, KHOA_GIAY = 15 * 60; // sai 5 lần thì khóa 15 phút
const SAI_MOI_NGAY = 20;                   // và tối đa 20 lần sai mỗi ngày, để không dò được mật khẩu
const PHIEN_GIAY = 6 * 3600;

function doGet() {
  return tra({ loi: 'khong-ho-tro' });
}

function doPost(e) {
  try {
    const y = JSON.parse(e.postData.contents);
    const ngay = [7, 28, 90].indexOf(y.ngay) < 0 ? 28 : y.ngay;
    let phien = String(y.phien || '');
    if (!phien || !CacheService.getScriptCache().get('phien-' + phien)) {
      if (y.mat_khau == null) return tra({ loi: 'het-phien' });
      const kq = moKhoa(String(y.mat_khau));
      if (kq.loi) return tra(kq);
      phien = kq.phien;
    }
    return tra({ phien: phien, so_lieu: soLieu(ngay) });
  } catch (err) {
    console.error(err);
    return tra({ loi: 'loi' });
  }
}

function moKhoa(nhap) {
  const khoa = LockService.getScriptLock();
  khoa.waitLock(10000);
  try {
    const kho = PropertiesService.getScriptProperties(), nho = CacheService.getScriptCache();
    const dung = kho.getProperty('MAT_KHAU');
    if (!dung || dung === CHUA_DAT) return { loi: 'chua-dat' };
    const homNay = Utilities.formatDate(new Date(), MUI_GIO, 'yyyy-MM-dd');
    let dem = JSON.parse(kho.getProperty('DEM_SAI') || '{}');
    if (dem.ngay !== homNay) dem = { ngay: homNay, sai: 0 };
    if (dem.sai >= SAI_MOI_NGAY) return { loi: 'khoa-ngay' };
    const gan = Number(nho.get('sai') || 0);
    if (gan >= SAI_TOI_DA) return { loi: 'khoa' };
    if (nhap !== dung) {
      dem.sai++;
      kho.setProperty('DEM_SAI', JSON.stringify(dem));
      nho.put('sai', String(gan + 1), KHOA_GIAY);
      return { loi: 'sai', con: Math.min(SAI_TOI_DA - gan - 1, SAI_MOI_NGAY - dem.sai) };
    }
    nho.remove('sai');
    const phien = Utilities.getUuid();
    nho.put('phien-' + phien, '1', PHIEN_GIAY);
    return { phien: phien };
  } finally {
    khoa.releaseLock();
  }
}

function soLieu(n) {
  const nho = CacheService.getScriptCache(), cu = nho.get('so-lieu-3-' + n);
  if (cu) return JSON.parse(cu);
  const ky = [{ startDate: (n - 1) + 'daysAgo', endDate: 'today' }];
  const m = ds => ds.map(x => ({ name: x }));
  const top = (chieu, so, gioiHan) => ({ dateRanges: ky, dimensions: m(chieu), metrics: m(so), limit: gioiHan, orderBys: [{ metric: { metricName: so[0] }, desc: true }] });
  const TONG = ['activeUsers', 'screenPageViews', 'sessions', 'newUsers', 'averageSessionDuration', 'engagementRate'];
  const lo1 = AnalyticsData.Properties.batchRunReports({ requests: [
    { dateRanges: ky, metrics: m(TONG) },
    { dateRanges: [{ startDate: (2 * n - 1) + 'daysAgo', endDate: n + 'daysAgo' }], metrics: m(TONG) },
    { dateRanges: ky, dimensions: m(['date']), metrics: m(['screenPageViews', 'activeUsers']), limit: 100 },
    top(['pagePath'], ['screenPageViews', 'activeUsers', 'userEngagementDuration'], 10),
    top(['sessionSource'], ['sessions', 'engagementRate', 'averageSessionDuration'], 10)
  ] }, TAI_SAN).reports;
  const lo2 = AnalyticsData.Properties.batchRunReports({ requests: [
    top(['city', 'country'], ['activeUsers'], 10),
    top(['deviceCategory'], ['activeUsers'], 5),
    top(['newVsReturning'], ['activeUsers'], 5),
    { dateRanges: ky, dimensions: m(['hour']), metrics: m(['screenPageViews', 'activeUsers']), limit: 30 },
    top(['browser'], ['activeUsers'], 10)
  ] }, TAI_SAN).reports;
  const lo3 = AnalyticsData.Properties.batchRunReports({ requests: [
    top(['language'], ['activeUsers'], 10),
    top(['operatingSystem'], ['activeUsers'], 10),
    top(['country'], ['activeUsers'], 10),
    top(['sessionDefaultChannelGroup'], ['sessions', 'engagementRate', 'averageSessionDuration'], 10),
    top(['eventName'], ['eventCount'], 15)
  ] }, TAI_SAN).reports;
  const chi = (yc, ten) => Object.assign(yc, { dimensionFilter: { filter: { fieldName: 'eventName', stringFilter: { value: ten } } } });
  const lo4 = AnalyticsData.Properties.batchRunReports({ requests: [
    chi(top(['contentType', 'contentId'], ['eventCount'], 200), 'select_content'),
    chi(top(['method'], ['eventCount'], 10), 'share'),
    top(['sessionCampaignName', 'sessionSource'], ['sessions', 'engagementRate', 'averageSessionDuration'], 50),
    top(['pageReferrer'], ['screenPageViews'], 50),
    top(['dayOfWeek'], ['screenPageViews'], 7)
  ] }, TAI_SAN).reports;
  const truc = AnalyticsData.Properties.runRealtimeReport({ metrics: m(['activeUsers', 'screenPageViews']) }, TAI_SAN);
  const trucTrang = AnalyticsData.Properties.runRealtimeReport({ dimensions: m(['unifiedScreenName']), metrics: m(['screenPageViews']), limit: 5, orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }] }, TAI_SAN);
  const hang = r => (r.rows || []).map(x => ({ t: (x.dimensionValues || []).map(v => v.value), s: x.metricValues.map(v => Number(v.value)) }));
  const mot = r => { const h = hang(r)[0], o = {}; TONG.forEach((k, i) => o[k] = h ? h.s[i] : 0); return o; };
  const theoNgay = {};
  hang(lo1[2]).forEach(x => theoNgay[x.t[0]] = x.s);
  const ngay = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = Utilities.formatDate(new Date(Date.now() - i * 864e5), MUI_GIO, 'yyyyMMdd'), s = theoNgay[d] || [0, 0];
    ngay.push([d, s[0], s[1]]);
  }
  const theoGio = {};
  hang(lo2[3]).forEach(x => theoGio[Number(x.t[0])] = x.s);
  const gio = [];
  for (let i = 0; i < 24; i++) gio.push([i].concat(theoGio[i] || [0, 0]));
  const t = hang(truc)[0];
  const kq = {
    luc: new Date().toISOString(), so_ngay: n, truc_tiep: t ? t.s : [0, 0],
    tong: mot(lo1[0]), truoc: mot(lo1[1]), ngay: ngay,
    trang: hang(lo1[3]), nguon: hang(lo1[4]), noi: hang(lo2[0]), may: hang(lo2[1]),
    moi_cu: hang(lo2[2]), gio: gio, trinh_duyet: hang(lo2[4]), ngon_ngu: hang(lo3[0]), he_dieu_hanh: hang(lo3[1]),
    nuoc: hang(lo3[2]), kenh: hang(lo3[3]), hanh_dong: hang(lo3[4]), truc_tiep_trang: hang(trucTrang),
    bam: hang(lo4[0]), chia_se: hang(lo4[1]), bai: hang(lo4[2]), dan: hang(lo4[3]), thu: hang(lo4[4]),
    mui_gio: (lo2[3].metadata || {}).timeZone
  };
  nho.put('so-lieu-3-' + n, JSON.stringify(kq), 60);
  return kq;
}

function tra(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Chạy một lần trong trình soạn mã để cấp quyền đọc Analytics và thử lấy số liệu.
function thu() {
  console.log(JSON.stringify(soLieu(28)));
}
