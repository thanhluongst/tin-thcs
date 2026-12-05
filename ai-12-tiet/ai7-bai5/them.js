var THEM={acts:{
 'phan-x':{title:'Năm ý của một khai báo',ord:1.5,list:[{title:'Đọc hiểu: Mẫu khai báo',hd:'Hoạt động',
  reading:'<i>"Em dùng <b>[công cụ]</b> để <b>[việc gì]</b>, ở <b>[phần nào]</b>. Em đã <b>[kiểm tra / sửa ra sao]</b>. Phần còn lại do em <b>tự làm</b>."</i>',
  tasks:{x1:M('Khai báo nào đầy đủ nhất?',['"Em có dùng AI."','"Em dùng chatbot gợi ý dàn ý phần mở bài, em đã sửa lại theo ý mình, phần thân bài và kết bài em tự viết."','"Em không dùng gì."'],1,'Đủ: công cụ, việc gì, phần nào, đã sửa, phần tự làm.'),
   x2:R('Sắp xếp các ý trong một khai báo.',['Tên công cụ','Dùng để làm gì','Ở phần nào của sản phẩm','Em đã kiểm tra, sửa ra sao'],['c','a','d','b'],'Công cụ → Việc → Phần → Kiểm tra.')}}],
  ghi:'<p class="gh">Khai báo</p><ul><li><b>Công cụ – Việc – Phần – Đã sửa – Tự làm</b>.</li></ul>'},
 'luyen-tap':[{title:'Tình huống thêm',hd:'Luyện tập',tasks:{
   x3:D('',[['Dùng AI viết cả bài rồi ghi tên mình là trung thực.',0],['Khai báo giúp thầy cô đánh giá đúng phần em tự làm.',1],['Nhiệm vụ cấm dùng AI thì khai báo vẫn không làm việc dùng AI thành hợp lệ.',1]],'Đúng: câu 2, 3.'),
   x4:M('Bạn nhờ em gửi bài AI viết để chép. Em làm gì?',['Gửi ngay.','Từ chối, gợi ý bạn tự làm và hỏi thầy cô khi khó.','Gửi nhưng dặn bạn sửa vài chữ.'],1,'Không tiếp tay cho <b>gian lận</b>.')}}]
}};
