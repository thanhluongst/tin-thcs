var THEM={acts:{
 'mo-dau':[{title:'Em để lại dấu vết gì?',hd:'Khởi động',tasks:{
   x1:O('Kể 2 thông tin về em mà người lạ có thể biết khi xem trang cá nhân của em (hoặc của bạn).','Ví dụ: tên trường (đồng phục, cổng trường), nơi ở (ảnh trước nhà), giờ đi học…')}}],
 'phan-x':{title:'Mật khẩu và quyền của ứng dụng',tiet:1,ord:2.5,list:[{title:'Đọc hiểu: Bảo vệ tài khoản',hd:'Hoạt động',
  reading:'<b>Mật khẩu mạnh</b>: dài (từ 8 kí tự), có chữ hoa, chữ thường, số, kí hiệu; <b>không</b> dùng ngày sinh, tên. <b>Không</b> cho ai biết mật khẩu, kể cả bạn thân. Ứng dụng chỉ nên được cấp <b>quyền cần thiết</b> (ví dụ: ứng dụng đèn pin không cần danh bạ).',
  tasks:{x2:M('Mật khẩu nào mạnh nhất?',['123456','lan2013','Ca#Phe9Sua!'],2,'Dài, có chữ hoa, thường, số, kí hiệu.'),
   x3:S('Ứng dụng "Đèn pin" xin các quyền sau. Quyền nào cần, quyền nào không cần?',['Cần','Không cần'],[['Bật đèn flash',0],['Đọc danh bạ',1],['Biết vị trí của em',1],['Xem ảnh trong máy',1]],'Đèn pin chỉ cần <b>bật đèn flash</b>.'),
   x4:D('',[['Có thể cho bạn thân biết mật khẩu.',0],['Nên đăng xuất khi dùng máy ở phòng máy chung.',1],['Ứng dụng xin nhiều quyền không cần thiết là dấu hiệu đáng ngờ.',1]],'Đúng: câu 2, 3.')}}],
  ghi:'<p class="gh">Bảo vệ tài khoản</p><ul><li>Mật khẩu <b>mạnh</b>, <b>giữ bí mật</b>.</li><li>Chỉ cấp <b>quyền cần thiết</b>.</li></ul>'},
 'luyen-tap':[{title:'Xử lí tình huống',hd:'Luyện tập',tasks:{
   x5:M('Một "trò chơi AI đoán tính cách" (giả định) yêu cầu nhập họ tên, ngày sinh, số điện thoại của bố mẹ. Em làm gì?',['Nhập đủ để được chơi.','Không nhập, hỏi bố mẹ hoặc thầy cô trước.','Nhập thông tin của bạn.'],1,'Đây là dữ liệu cá nhân → <b>không cung cấp</b>, hỏi người lớn.'),
   x6:R('Sắp xếp các bước khi bị kẻ lạ dùng ảnh của em để giả mạo.',['Bình tĩnh, không trả lời kẻ lạ','Báo ngay bố mẹ, thầy cô','Chụp màn hình làm bằng chứng','Báo cáo (report) tài khoản giả mạo'],['d','c','a','b'],'Bình tĩnh → báo người lớn → lưu bằng chứng → báo cáo tài khoản.')}}],
 'van-dung':[{title:'Chia sẻ với gia đình',hd:'Vận dụng',tasks:{
   x7:O('Viết 2 lời khuyên em sẽ nói với người thân về việc đăng ảnh của trẻ em lên mạng.','Ví dụ: Không đăng ảnh có tên trường, địa chỉ; để chế độ chỉ bạn bè xem; hỏi ý kiến người trong ảnh.'),
   x8:M('Trước khi đăng ảnh có bạn, em cần…',['Hỏi và được bạn đồng ý.','Đăng luôn vì ảnh do em chụp.','Chỉ cần che mặt mình.'],0,'Người trong ảnh có <b>quyền quyết định</b> về hình ảnh của mình.')}}]
}};
