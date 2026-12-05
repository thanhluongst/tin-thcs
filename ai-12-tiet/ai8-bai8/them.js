var THEM={acts:{
 'phan-x':{title:'Lời thoại tốt',tiet:1,ord:2.5,list:[{title:'Đọc hiểu: Bốn yêu cầu của lời thoại chatbot',hd:'Hoạt động',
  reading:'Lời thoại cần: <b>ngắn, rõ</b>; <b>lịch sự, phù hợp lứa tuổi</b>; <b>không hỏi dữ liệu cá nhân</b> khi không cần; có lối thoát <b>"không hiểu → hỏi lại / chuyển người thật"</b>.',
  tasks:{x1:M('Lời chào nào phù hợp cho chatbot thư viện học sinh?',['"Nhập họ tên, lớp, số điện thoại để bắt đầu."','"Chào bạn! Mình là trợ lí thư viện (máy). Bạn muốn tìm sách gì?"','"Hỏi nhanh lên."'],1,'Lịch sự, <b>nói rõ là máy</b>, không đòi dữ liệu cá nhân.'),
   x2:D('',[['Chatbot nên cho người dùng biết mình là máy.',1],['Khi không hiểu, chatbot nên đoán bừa một câu trả lời.',0],['Kịch bản cần có nhánh chuyển cho người thật.',1]],'Đúng: câu 1, 3.')}}],
  ghi:'<p class="gh">Lời thoại tốt</p><ul><li><b>Ngắn – Lịch sự – Không hỏi dữ liệu thừa – Có lối thoát</b>.</li></ul>'},
 'luyen-tap':[{title:'Sửa lời thoại',hd:'Luyện tập',tasks:{
   x3:O('Sửa câu thoại "Không biết." của chatbot thành câu tốt hơn.','Ví dụ: "Xin lỗi, mình chưa hiểu. Bạn hỏi lại theo cách khác hoặc gặp cô thủ thư ở bàn số 1 nhé!"'),
   x4:R('Sắp xếp một kịch bản hội thoại cơ bản.',['Chào, giới thiệu là chatbot','Hỏi nhu cầu','Trả lời theo nhánh','Không hiểu → hỏi lại / chuyển người thật','Chào kết thúc'],['b','a','d','c','e'],'Chào → Hỏi nhu cầu → Trả lời → Không hiểu/Chuyển → Kết thúc.')}}],
 'van-dung':[{title:'Thử kịch bản',hd:'Vận dụng',tasks:{
   x5:M('Người dùng gõ lời xúc phạm. Chatbot nên…',['Đáp trả bằng lời xúc phạm.','Nhắc nhở lịch sự, đề nghị quay lại câu hỏi.','Im lặng mãi.'],1,'Giữ <b>lịch sự</b>, hướng về nội dung.')}}]
}};
