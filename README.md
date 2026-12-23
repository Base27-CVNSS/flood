# Vietnam Floodcaster

WebGIS nghiên cứu dự báo lũ Việt Nam. Không phải hệ thống cảnh báo chính thức.

## Cài đặt
Giải nén `vietnam_floodcaster_data.zip`, đổi tên thư mục `vietnam_floodcaster_data` thành `data` ở cạnh index.html. Chạy `python -m http.server 8000` hoặc bật GitHub Pages từ main / root. Ứng dụng ưu tiên dữ liệu cục bộ, thử nguồn tham chiếu khi thiếu; nguồn từ xa chưa được xác minh CORS.

## Nguồn và giới hạn
Google Flood Forecasting CC BY 4.0; HydroSHEDS; Open-Meteo / Copernicus GloFAS CC BY 4.0; Quyết định 05/2020/QĐ-TTg. Kiểm tra giấy phép từng lớp trước khi phân phối lại. Dữ liệu mẫu không phải dự báo hiện tại. Lưu lượng GloFAS không so trực tiếp với ngưỡng Google. Không mô phỏng vận hành hồ chứa, ngập đô thị hay nước dâng. Tham chiếu https://vietnam-floodcaster.vercel.app/ . Theo dõi cảnh báo chính thức tại https://nchmf.gov.vn/ .

## Chưa triển khai
Ảnh Himawari-9, lớp lịch sử ngập, xác suất ensemble, bảng tổng hợp mưa và đánh giá sai số. Cần kiểm thử trình duyệt và API thực tế.
