var THEM={acts:{
 'phan-x':{title:'Ba bước làm việc của AI',tiet:1,ord:2.5,list:[{title:'Đọc hiểu: Dữ liệu → Học → Đoán',hd:'Hoạt động',
  html:'<div class="flow5" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center"><span style="border:2px solid #26a69a;border-radius:20px;padding:4px 10px">📥 Dữ liệu có nhãn</span>→<span style="border:2px solid #26a69a;border-radius:20px;padding:4px 10px">🧠 Máy học quy luật</span>→<span style="border:2px solid #26a69a;border-radius:20px;padding:4px 10px">🔮 Đoán dữ liệu mới</span></div>',
  reading:'Người dạy đưa cho máy nhiều <b>ví dụ có nhãn</b> (ảnh táo ghi "táo"). Máy tự tìm <b>quy luật</b> (màu, hình dạng). Gặp quả mới, máy dùng quy luật để <b>đoán</b>. Dữ liệu ít hoặc sai → máy đoán sai.',
  tasks:{x1:R('Sắp xếp các bước khi dạy máy nhận biết chó và mèo.',['Thu thập nhiều ảnh chó, mèo','Ghi nhãn "chó" hoặc "mèo" cho từng ảnh','Cho máy học','Đưa ảnh mới để máy đoán','Kiểm tra, thêm ảnh nếu máy đoán sai'],['c','e','a','d','b'],'Thu thập → Gán nhãn → Học → Đoán → Kiểm tra, sửa.'),
   x2:M('Máy chỉ được học ảnh mèo lông trắng. Gặp mèo đen, máy có thể…',['Đoán đúng chắc chắn.','Đoán sai vì dữ liệu thiếu mèo đen.','Tự đi tìm ảnh mèo đen.'],1,'Dữ liệu cần <b>đủ và đa dạng</b>.')}}],
  ghi:'<p class="gh">AI học từ dữ liệu</p><ul><li><b>Dữ liệu có nhãn → Học → Đoán</b>.</li><li>Dữ liệu ít, sai, thiếu đa dạng → đoán sai.</li></ul>'},
 'luyen-tap':[{title:'Nhận ra dữ liệu huấn luyện',hd:'Luyện tập',tasks:{
   x3:G('Ghép công cụ AI với dữ liệu dùng để huấn luyện.',['Nhận dạng giọng nói','Dịch tiếng Anh – tiếng Việt','Lọc thư rác'],['Nhiều cặp câu tiếng Anh và bản dịch tiếng Việt','Nhiều đoạn ghi âm kèm chữ viết đúng','Nhiều thư đã đánh dấu "rác" hoặc "không rác"'],[2,1,3],'1–b, 2–a, 3–c.'),
   x4:D('',[['Máy học từ ví dụ giống như em học từ nhiều ví dụ.',1],['Nhãn sai không ảnh hưởng gì.',0],['Cần kiểm tra máy bằng dữ liệu mới.',1]],'Đúng: câu 1, 3.')}}],
 'van-dung':[{title:'Thiết kế bộ dữ liệu',hd:'Vận dụng',tasks:{
   x5:O('Em muốn dạy máy nhận biết lá cây khoẻ và lá bị bệnh. Em cần chuẩn bị dữ liệu thế nào?','Chụp nhiều ảnh lá khoẻ và lá bệnh, nhiều loại cây, nhiều góc, nhiều ánh sáng; ghi nhãn đúng; không chụp mặt người.'),
   x6:M('Khi góp ảnh để "dạy" một ứng dụng, em nên…',['Gửi cả ảnh khuôn mặt và địa chỉ nhà.','Chỉ gửi ảnh cần thiết (ảnh lá cây), hỏi người lớn trước.','Gửi ảnh của bạn khi chưa hỏi.'],1,'Chỉ chia sẻ dữ liệu <b>cần thiết</b>, bảo vệ dữ liệu cá nhân.')}}]
}};
