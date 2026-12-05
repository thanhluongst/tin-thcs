var THEM={acts:{
 'phan-x':{title:'Soát dữ liệu',ord:1.5,list:[{title:'Đọc hiểu: Bốn lỗi dữ liệu hay gặp',hd:'Hoạt động',
  reading:'<b>Nhãn sai</b> (ảnh lon ghi "giấy"); <b>mất cân bằng</b> (800 ảnh nhựa, 50 ảnh kim loại); <b>trùng lặp</b> (một ảnh chép 30 lần); <b>thiếu đa dạng</b> (chỉ chụp nền trắng, ánh sáng tốt). Sửa: <b>sửa nhãn, bổ sung lớp ít, xoá trùng, chụp đa dạng</b>.',
  tasks:{x1:M('Bộ dữ liệu: nhựa 800 ảnh, giấy 600, kim loại 50. Mô hình hay nhận sai kim loại. Cách sửa hợp lí nhất?',['Thêm ảnh nhựa.','Bổ sung ảnh kim loại cho cân bằng.','Xoá hết ảnh kim loại.'],1,'Lỗi <b>mất cân bằng</b> → bổ sung lớp ít.'),
   x2:D('',[['Nên xem lại nhãn trước khi thêm ảnh mới.',1],['Ảnh trùng lặp làm mô hình học tốt hơn.',0],['Chụp ở nhiều nền, ánh sáng giúp mô hình dùng được ngoài thực tế.',1]],'Đúng: câu 1, 3.')}}],
  ghi:'<p class="gh">Lỗi dữ liệu</p><ul><li><b>Nhãn sai – Mất cân bằng – Trùng lặp – Thiếu đa dạng</b>.</li></ul>'},
 'van-dung':{title:'Vận dụng',list:[{title:'Kế hoạch cải thiện',hd:'Vận dụng',tasks:{
   x3:R('Sắp xếp quy trình cải thiện dữ liệu.',['Kiểm tra, thống kê bộ dữ liệu','Tìm lỗi (nhãn, cân bằng, trùng, đa dạng)','Sửa dữ liệu','Huấn luyện lại','Kiểm thử bằng dữ liệu mới, so sánh'],['c','a','e','b','d'],'Thống kê → Tìm lỗi → Sửa → Huấn luyện lại → Kiểm thử.'),
   x4:M('Sau khi sửa dữ liệu, cách biết mô hình có tốt hơn là…',['Tin vào cảm giác.','So sánh độ chính xác trên cùng bộ kiểm thử mới trước và sau.','Hỏi mô hình.'],1,'Đo bằng <b>số liệu kiểm thử</b>.'),
   x5:O('Chatbot lớp trả lời sai lịch kiểm tra cũ. Nêu việc cần làm định kì để dữ liệu luôn đúng.','Cập nhật lịch mới, xoá câu trả lời cũ, phân công người kiểm tra hằng tuần, ghi ngày cập nhật.')}}]}
}};
