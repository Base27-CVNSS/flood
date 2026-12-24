# Floodcaster Việt Nam

[Dashboard WebGIS](https://base27-cvnss.github.io/flood/) phục vụ nghiên cứu. Theo dõi bản tin của [Trung tâm Dự báo khí tượng thủy văn quốc gia](https://nchmf.gov.vn/) và chính quyền địa phương khi cần cảnh báo chính thức.

## Sử dụng

- Chọn một trong 9 hệ thống sông hoặc tìm địa danh có dấu hay không dấu. Bấm vào điểm trên bản đồ hoặc mở danh mục 45 điểm.
- Dự báo 7 ngày sử dụng lưu lượng trung bình ngày (m³/s) từ Open-Meteo / Copernicus GloFAS. Giữ ngày mô hình theo UTC và chọn 7 ngày bắt đầu từ ngày lịch hiện tại tại Việt Nam. Hiển thị thời điểm truy xuất theo giờ Việt Nam. Ô lưới khoảng 5 km có thể lệch nhánh sông so với điểm tra cứu. Tọa độ ô và liên kết dữ liệu gốc cho phép kiểm tra lại. Nút tải lại bỏ qua bộ nhớ tạm 15 phút. Dữ liệu thiếu không được thay bằng số 0.
- Khi mất kết nối, quá 9 giây hoặc nhận dữ liệu sai kỳ, giao diện chuyển sang Lịch sử kèm thông báo. Bấm Dự báo 7 ngày để thử lại. Trong Lịch sử, chọn ngày phát hành của từng sự kiện để xem ngày đầu và 10 ngày tiếp theo. Biểu tượng thư mục cho phép mở tệp ZIP Floodcaster khác trong bộ nhớ trình duyệt, chỉ cho phiên hiện tại. Có thể đổi biểu đồ sang bảng và xuất CSV UTF-8, phân tách bằng dấu chấm phẩy.
- Mực nước tham khảo (m) theo Quyết định 05/2020/QĐ-TTg chỉ có ở 43 điểm liên kết với trạm. Không dùng lưu lượng để kết luận cấp báo động. Ranh giới lưu vực không biểu diễn phạm vi ngập.

## Cài đặt và kiểm thử

GitHub Pages phục vụ nhánh main ở thư mục gốc. Không cần biên dịch hoặc tải dữ liệu bổ sung. Có thể chạy bằng `python -m http.server 8000`. Mở `http://localhost:8000/`. Các tệp dữ liệu, bản đồ vector, phông chữ và Leaflet nằm cùng ứng dụng. Chỉ API dự báo và lớp đường phố tùy chọn cần dịch vụ bên ngoài.

Chạy `node tests/data.test.cjs` và `node --check app.js`, `node --check map.js`. Trang [kiểm tra bố cục](tests/layout.html) mở cùng dashboard ở sáu độ rộng từ 320 đến 1920 px. Kiểm tra chọn điểm, đổi kỳ lịch sử, chế độ tối, lớp bản đồ, CSV và đường truyền gián đoạn.

## Dữ liệu và phạm vi

- `data/stations.js` ghép danh mục tọa độ và ngưỡng đã Việt hóa với region.json và 9 bộ sample.json từ Vietnam Floodcaster. Bao gồm 74 kỳ theo lưu vực, 368 chuỗi lưu lượng dự báo lại. Bảng mùa lũ đếm số năm có đỉnh lưu lượng mô hình theo tháng năm 1981–2025.
- `data/atlas.js` là lớp hiển thị tích hợp, gồm nền Natural Earth và 9 ranh lưu vực khái quát hóa. Không trích xuất để phân phối độc lập. Xem [điều kiện và ghi công](NOTICE.txt).
- [Vietnam Floodcaster](https://vietnam-floodcaster.vercel.app/), Google Flood Forecasting, [Open-Meteo / Copernicus GloFAS](https://open-meteo.com/en/docs/flood-api), [HydroSHEDS](https://www.hydrosheds.org/), [Quyết định 05/2020/QĐ-TTg](https://vanban.chinhphu.vn/default.aspx?pageid=27160&docid=199001).
- Mô hình không thể hiện đầy đủ lịch điều tiết hồ, ảnh hưởng thủy triều, ngập cục bộ và nước dâng. Đây là các điểm mô hình, không phải mạng quan trắc thời gian thực.
