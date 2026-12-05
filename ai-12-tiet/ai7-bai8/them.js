var THEM={acts:{
 'phan-x':{title:'Mẫu kế hoạch dự án',tiet:1,ord:2.5,list:[{title:'Đọc hiểu: Kế hoạch mẫu "Chatbot hỏi đáp nội quy"',hd:'Hoạt động',
  reading:'<b>Mục tiêu:</b> giúp học sinh khối 6 tra cứu nội quy, lịch học. <b>AI làm:</b> trả lời câu hỏi thường gặp. <b>Dữ liệu:</b> 30 câu hỏi – đáp từ sổ tay học sinh. <b>Cách làm:</b> tuần 1 thu thập câu hỏi; tuần 2 nhập dữ liệu, chạy thử; tuần 3 cho 10 bạn dùng thử, sửa. <b>Kiểm tra:</b> trả lời đúng ít nhất 8/10 câu thử. <b>Rủi ro:</b> trả lời sai → giáo viên duyệt câu trả lời.',
  tasks:{x1:G('Ghép mục kế hoạch với nội dung.',['Mục tiêu','Dữ liệu','Tiêu chí thành công','Biện pháp xử lí rủi ro'],['Đúng ít nhất 8/10 câu thử','Giáo viên duyệt câu trả lời','Giúp học sinh khối 6 tra cứu nội quy','30 câu hỏi – đáp từ sổ tay học sinh'],[3,4,1,2],'1–c, 2–d, 3–a, 4–b.'),
   x2:R('Sắp xếp các việc theo tuần.',['Thu thập câu hỏi thường gặp','Nhập dữ liệu, chạy thử','Cho 10 bạn dùng thử, sửa lỗi','Báo cáo kết quả'],['c','a','d','b'],'Tuần 1 → 2 → 3 → báo cáo.'),
   x3:M('Tiêu chí nào <b>đo được</b>?',['Chatbot thật hay.','Trả lời đúng ít nhất 8/10 câu thử.','Mọi người thích.'],1,'Có <b>con số</b> để kiểm tra.')}}],
  ghi:'<p class="gh">Kế hoạch</p><ul><li><b>Mục tiêu – Cách làm (dữ liệu, thời gian) – Kiểm tra (tiêu chí đo được)</b>.</li></ul>'},
 'luyen-tap':[{title:'Nhận diện rủi ro',hd:'Luyện tập',tasks:{
   x4:S('Đây là rủi ro hay biện pháp?',['Rủi ro','Biện pháp'],[['Chatbot trả lời sai giờ học',0],['Giáo viên duyệt câu trả lời trước khi dùng',1],['Bạn nhập thông tin cá nhân vào chatbot',0],['Ghi chú: "Không nhập họ tên, số điện thoại"',1]],'Mỗi rủi ro cần <b>một biện pháp cụ thể</b>.'),
   x5:D('',[['Kế hoạch không cần phân công người phụ trách.',0],['Mỗi mục trong kế hoạch nên có thời hạn.',1],['Góp ý của nhóm bạn giúp kế hoạch tốt hơn.',1]],'Đúng: câu 2, 3.'),
   x6:M('Rủi ro "dữ liệu lấy trên mạng không rõ nguồn" nên xử lí bằng…',['Vẫn dùng.','Chỉ dùng dữ liệu có nguồn rõ ràng, được phép.','Xoá dự án.'],1,'Dữ liệu phải <b>hợp pháp</b>.'),
   x7:O('Nhóm em dự kiến rủi ro lớn nhất của dự án là gì? Biện pháp?','Học sinh nêu 1 rủi ro + 1 biện pháp cụ thể, có người phụ trách.')}}],
 'van-dung':[{title:'Góp ý chéo',hd:'Vận dụng',tasks:{
   x8:O('Góp ý cho nhóm bạn theo mẫu: 1 điểm mạnh – 1 điều cần làm rõ – 1 đề xuất.','Ví dụ: Mạnh: mục tiêu rõ. Cần rõ: dữ liệu lấy ở đâu. Đề xuất: thêm tiêu chí đo được.'),
   x9:M('Khi nhận góp ý chưa đúng, nhóm em nên…',['Bỏ qua mọi góp ý.','Kiểm tra lại, trao đổi lịch sự, sửa phần hợp lí.','Tranh cãi.'],1,'Góp ý cũng phải <b>kiểm</b>.'),
   x10:O('Phân công: ai phụ trách dữ liệu, ai chạy thử, ai báo cáo?','Học sinh ghi tên/vai trò từng thành viên.')}}]
}};
