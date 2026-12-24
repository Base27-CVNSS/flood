# Floodcaster Việt Nam

[Dashboard WebGIS](https://base27-cvnss.github.io/flood/) phục vụ nghiên cứu. Theo dõi bản tin của [Trung tâm Dự báo khí tượng thủy văn quốc gia](https://nchmf.gov.vn/) và chính quyền địa phương khi cần cảnh báo chính thức.

## Sử dụng

- Chọn một trong 9 hệ thống sông hoặc tìm địa danh có dấu hay không dấu. Bấm vào điểm trên bản đồ hoặc mở danh mục 45 điểm.
- Dự báo 7 ngày sử dụng lưu lượng trung bình ngày (m³/s) từ Open-Meteo / Copernicus GloFAS. Kiểm tra đơn vị, độ dài và ngày theo giờ Việt Nam. Nút tải lại bỏ qua bộ nhớ tạm 15 phút. Dữ liệu thiếu không được thay bằng số 0.
- Khi mất kết nối, quá 9 giây hoặc nhận dữ liệu sai kỳ, giao diện giải thích lý do và cho phép thử lại. Nếu đã có lịch sử trong bộ nhớ, trang báo rõ khi chuyển sang lịch sử. Trong Lịch sử, mở tệp `vietnam_floodcaster_data.zip` trên máy và chọn ngày phát hành của từng sự kiện để xem ngày đầu và 10 ngày tiếp theo. Có thể đổi biểu đồ sang bảng và xuất CSV UTF-8, phân tách bằng dấu chấm phẩy.
- Mực nước tham khảo (m) theo Quyết định 05/2020/QĐ-TTg chỉ có ở 43 điểm liên kết với trạm. Không dùng lưu lượng để kết luận cấp báo động. Ranh giới lưu vực không biểu diễn phạm vi ngập.

## Cài đặt và kiểm thử

GitHub Pages phục vụ nhánh main ở thư mục gốc. Không cần biên dịch hoặc tải dữ liệu bổ sung. Có thể chạy bằng `python -m http.server 8000`. Mở `http://localhost:8000/`. Các tệp dữ liệu, bản đồ vector, phông chữ và Leaflet nằm cùng ứng dụng. Chỉ API dự báo và lớp đường phố tùy chọn cần dịch vụ bên ngoài.

Chạy `node tests/data.test.cjs` và `node --check app.js`, `node --check map.js`. Trang [kiểm tra bố cục](tests/layout.html) mở cùng dashboard ở sáu độ rộng từ 320 đến 1920 px. Kiểm tra chọn điểm, đổi kỳ lịch sử, chế độ tối, lớp bản đồ, CSV và đường truyền gián đoạn.

## Dữ liệu và phạm vi

- `data/stations.js` chứa danh mục và ngưỡng đã có trên main. `history.js` chỉ đọc các tệp sample.json trên máy, không tải tệp lên mạng. Gói lịch sử được dùng khi kiểm thử có 74 kỳ theo lưu vực, 368 chuỗi lưu lượng dự báo lại. Bảng mùa lũ đếm số năm có đỉnh lưu lượng mô hình theo tháng năm 1981–2025.
- `data/atlas.js` là lớp hiển thị tích hợp, gồm nền Natural Earth và 9 ranh lưu vực khái quát hóa. Không trích xuất để phân phối độc lập. Xem [điều kiện và ghi công](NOTICE.txt).
- [Vietnam Floodcaster](https://vietnam-floodcaster.vercel.app/), Google Flood Forecasting, [Open-Meteo / Copernicus GloFAS](https://open-meteo.com/en/docs/flood-api), [HydroSHEDS](https://www.hydrosheds.org/), [Quyết định 05/2020/QĐ-TTg](https://vanban.chinhphu.vn/default.aspx?pageid=27160&docid=199001).
- Mô hình không thể hiện đầy đủ lịch điều tiết hồ, ảnh hưởng thủy triều, ngập cục bộ và nước dâng. Đây là các điểm mô hình, không phải mạng quan trắc thời gian thực.
