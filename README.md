# Đi chơi Sài Gòn cùng Mèo Siêu Quậy

Trang web tĩnh, không cần máy chủ, cơ sở dữ liệu hay gói trả phí. Địa chỉ: https://meo08398.github.io/

- `index.html`: toàn bộ nội dung
- `style.css`: màu sắc, bố cục
- `trang.js`: lọc địa điểm, khung chi tiết, băng ảnh, chia sẻ
- `anh/`: logo Mèo Siêu Quậy và ảnh địa điểm (bản `-nho` cho điện thoại)
- `chia-se.jpg`: ảnh hiện ra khi gửi link
- `fonts/`: phông chữ Fraunces và Be Vietnam Pro (giấy phép SIL OFL)
- `nguon/build.js`: nội dung và mã tạo trang. Sửa xong chạy `node nguon/build.js`
- `nguon/anh.json`: mô tả, tác giả, giấy phép và nguồn của từng ảnh
- `nguon/do-luong.js`: mã đo lượt xem Google Analytics cho cả hai trang. Sửa xong chạy lại cả hai tệp `build.js`

Ảnh địa điểm lấy từ Wikimedia Commons, đã cắt và nén lại. Mỗi ảnh giữ giấy phép riêng, ghi trên trang và trong `nguon/anh.json`.

## Trang sự kiện (`su-kien/`)

Địa chỉ: https://meo08398.github.io/su-kien/

- `su-kien.json`: danh sách sự kiện. Đây là tệp duy nhất cần sửa khi cập nhật hằng ngày
- `sk.js`: mỗi lần mở trang, chỉ hiện sự kiện đang và sắp diễn ra trong 10 ngày tới (giờ Việt Nam)
- `le-hoi.js`: lễ hội và ngày lễ tôn giáo hàng năm. `lich.js` tự đổi âm lịch, lễ Phục sinh và Hồi lịch sang ngày dương cho mọi năm
- `nguon/kiem-tra.js`: chạy `node su-kien/nguon/kiem-tra.js` trước khi đăng
- `nguon/build.js`: chạy `node su-kien/nguon/build.js` khi sửa giao diện, `sk.js`, `sk.css`, `le-hoi.js` hoặc `style.css`
- Xem thử một ngày khác: thêm `?ngay=2027-02-01` vào địa chỉ

Mỗi sự kiện có `id`, `ten`, `loai` (le-hoi, am-nhac, san-khau, trien-lam, gia-dinh, the-thao, am-thuc, mua-sam, ton-giao), `khu`, `tu`, `den`, `dia_diem`, `mo_ta`, `nguon` và tùy chọn `gio`, `gia`, `mien_phi`, `ban_do`, `anh`, `noi_bat`, `nhan_hang` (tên nhãn hàng hoặc trung tâm thương mại tổ chức, để lọc riêng), `chua_ro_den` (true khi chưa công bố ngày kết thúc: `den` chỉ là hạn phải kiểm tra lại, trang không hiện ngày đó), `het` (giờ kết thúc, sau đó tự ẩn), `trang_thai` (`doi` hoặc `huy`).
`khu` quyết định vị trí: `trung-tam` (Quận 1 cũ, nổi bật nhất), `lan-can` (phần còn lại của thành phố), `xa` (Bình Dương, Vũng Tàu, Cần Giờ, Côn Đảo, xếp phụ). Ba sự kiện `trung-tam` đầu tiên có `noi_bat` và `anh` được hiện ảnh lớn.
