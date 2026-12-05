var THEM={acts:{
 'mo-dau':[{title:'Đoán nhanh',hd:'Khởi động',tasks:{
   x1:M('Ứng dụng B "Đoán tương lai qua khuôn mặt" (giả định) có đáng tin không?',['Có, vì dùng AI.','Không; khuôn mặt không quyết định tương lai, lại lấy ảnh mặt người dùng.','Có, nếu nhiều người dùng.'],1,'Ứng dụng <b>không có cơ sở</b>, có thể <b>thu thập dữ liệu</b> khuôn mặt.')}}],
 'phan-x':{title:'Đọc phiếu chấm ứng dụng',tiet:1,ord:1.5,list:[{title:'Đọc hiểu: Năm câu hỏi khi chấm',hd:'Hoạt động',
  reading:'<b>1. An toàn</b>: có gây hại không? <b>2. Riêng tư</b>: lấy dữ liệu gì, có cần không? <b>3. Minh bạch</b>: có nói rõ là AI, ai làm ra? <b>4. Công bằng</b>: có đối xử khác nhau không hợp lí? <b>5. Trách nhiệm</b>: có nơi báo lỗi, khiếu nại?',
  tasks:{x2:G('Ghép dấu hiệu với tiêu chí bị vi phạm.',['Ứng dụng đèn pin đòi đọc tin nhắn','Không ghi tên công ty, không có nơi báo lỗi','Chatbot không cho biết mình là máy','Lọc hồ sơ, loại hết bạn nữ'],['Riêng tư','Công bằng','Minh bạch','Trách nhiệm'],[1,4,3,2],'1–a, 2–d, 3–c, 4–b.'),
   x3:M('Ứng dụng C chấm bài tiếng Anh, có ghi "kết quả do AI, giáo viên duyệt lại", có nút báo lỗi. Ứng dụng đạt tốt tiêu chí nào nhất?',['Minh bạch và trách nhiệm','Không đạt tiêu chí nào','Chỉ đạt an toàn'],0,'Nói rõ là AI → minh bạch; có nút báo lỗi → trách nhiệm.'),
   x4:D('',[['Ứng dụng nhiều người tải là ứng dụng có đạo đức.',0],['Cần đọc quyền ứng dụng xin trước khi cài.',1],['Ứng dụng nên nói rõ khi nội dung do AI tạo.',1]],'Đúng: câu 2, 3.')}}],
  ghi:'<p class="gh">Năm tiêu chí</p><ul><li><b>An toàn – Riêng tư – Minh bạch – Công bằng – Trách nhiệm</b>.</li></ul>'},
 'luyen-tap':[{title:'Chấm thêm ứng dụng',hd:'Luyện tập',tasks:{
   x5:M('Ứng dụng "Lọc ảnh đẹp" tự đăng ảnh của em lên trang của nó làm quảng cáo. Vi phạm chủ yếu là…',['Riêng tư','Công bằng','Không vi phạm'],0,'Dùng ảnh của em khi chưa đồng ý → vi phạm <b>quyền riêng tư</b>.'),
   x6:S('Hành động này giúp hay làm hại môi trường AI?',['Giúp','Làm hại'],[['Báo cáo nội dung giả mạo do AI tạo',0],['Chia sẻ video ghép mặt bạn để trêu',1],['Ghi rõ "ảnh do AI tạo" khi đăng',0],['Viết đánh giá trung thực cho ứng dụng',0],['Lan truyền tin chưa kiểm chứng',1]],'Mỗi người dùng góp phần làm môi trường AI <b>an toàn, trung thực</b>.'),
   x7:O('Ứng dụng nào trong 3 ứng dụng A, B, C em khuyên bạn dùng? Giải thích theo các tiêu chí.','Ví dụ: Chọn A, C (rõ mục đích học tập, minh bạch); không chọn B (không cơ sở, lấy ảnh khuôn mặt).')}}],
 'van-dung':{title:'Vận dụng',tiet:2,list:[{title:'Tuyên truyền',hd:'Vận dụng',tasks:{
   x8:O('Viết khẩu hiệu (1 câu) kêu gọi các bạn dùng AI có đạo đức.','Ví dụ: "Dùng AI – nói thật, giữ riêng tư, tôn trọng người khác!"'),
   x9:O('Chia sẻ phiếu chấm với người thân: ứng dụng có AI nhà em dùng đạt mấy tiêu chí?','Học sinh ghi tên ứng dụng và số tiêu chí đạt, kèm lí do.'),
   x10:M('Khi phát hiện ứng dụng AI có hại, em nên…',['Im lặng.','Ngừng dùng, báo người lớn, báo cáo cho cửa hàng ứng dụng.','Giới thiệu cho bạn dùng thử.'],1,'Người dùng <b>hành động</b> để môi trường AI tốt hơn.')}}],
  ghi:'<p class="gh">Vận dụng</p><ul><li>Chấm trước khi dùng; <b>báo cáo</b> ứng dụng có hại.</li></ul>'}
}};
