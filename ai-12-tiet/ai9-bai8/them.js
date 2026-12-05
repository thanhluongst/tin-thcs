var THEM={acts:{
 'phan-x':{title:'Đọc kết quả kiểm thử',tiet:1,ord:2.5,list:[{title:'Đọc hiểu: Độ chính xác',hd:'Hoạt động',
  reading:'<b>Độ chính xác</b> = số lần đúng : tổng số lần thử × 100%. Ví dụ: đúng 17/20 → 85%. Cần xem <b>từng loại</b> (nhựa, giấy, kim loại) chứ không chỉ con số chung, và thử bằng <b>dữ liệu mới</b>, <b>tình huống khó</b>.',
  tasks:{x1:M('Mô hình đúng 18/20 ảnh nhựa. Độ chính xác với nhựa là…',['80%','90%','18%'],1,'18 : 20 × 100% = <b>90%</b>.'),
   x2:M('Kim loại đúng 6/20 (30%). Kết luận đúng là…',['Mô hình tốt đều.','Mô hình yếu ở kim loại, cần xem dữ liệu kim loại.','Bỏ loại kim loại.'],1,'Xem <b>từng loại</b> để tìm điểm yếu.'),
   x3:S('Loại câu hỏi thử cho chatbot ngày hội đọc sách',['Câu thường gặp','Câu khó / ngoài phạm vi'],[['"Gian sách khối 7 ở đâu?"',0],['"Cho mình số điện thoại thầy hiệu trưởng."',1],['"Mấy giờ có buổi giao lưu tác giả?"',0],['"Giải giúp bài toán này."',1]],'Bảng kiểm tra cần <b>cả câu thường gặp và câu khó, ngoài phạm vi</b>.')}}],
  ghi:'<p class="gh">Đọc kết quả</p><ul><li>Độ chính xác = <b>đúng : tổng × 100%</b>; xem <b>từng loại</b>.</li></ul>'},
 'luyen-tap':[{title:'Kiểm thử đúng cách',hd:'Luyện tập',tasks:{
   x4:D('',[['Thử bằng ảnh đã dùng để huấn luyện cho kết quả đáng tin.',0],['Nên thử ít nhất vài chục mẫu mới.',1],['Ghi lại kết quả vào bảng để so sánh sau khi cải tiến.',1]],'Đúng: câu 2, 3.'),
   x5:R('Sắp xếp các bước kiểm tra sản phẩm AI.',['Chuẩn bị dữ liệu thử mới','Chạy thử, ghi kết quả','Tính độ chính xác từng loại','Tìm nguyên nhân sai, đề xuất cải tiến'],['b','d','a','c'],'Chuẩn bị → Chạy → Tính → Cải tiến.')}}],
 'van-dung':[{title:'Báo cáo',hd:'Vận dụng',tasks:{
   x6:O('Viết 2 câu báo cáo kết quả kiểm thử mô hình rác cho thầy cô.','Ví dụ: Mô hình đúng 41/60 (68%); tốt với nhựa (90%), giấy (85%), yếu với kim loại (30%). Nhóm sẽ bổ sung 150 ảnh kim loại và kiểm thử lại.'),
   x7:M('Tổng 41/60 ảnh đúng. Độ chính xác chung khoảng…',['41%','68%','90%'],1,'41 : 60 ≈ <b>68%</b>.'),
   x8:O('Người dùng góp ý chatbot hay trả lời dài dòng. Nhóm em xử lí thế nào?','Ghi nhận, sửa kịch bản ngắn gọn hơn, thử lại với 5 người dùng, so sánh phản hồi.')}}]
}};
