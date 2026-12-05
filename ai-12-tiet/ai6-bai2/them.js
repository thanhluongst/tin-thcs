/* Bổ sung viết tay cho bài kiểu SGK (tao-sgk.js đọc). */
var THEM={acts:{
 'phan-x':{title:'Kiểm chứng bằng nhiều nguồn',tiet:1,ord:1.5,list:[{title:'Đọc hiểu: Ba nguồn kiểm chứng',hd:'Hoạt động',
  reading:'Khi AI trả lời, em đối chiếu với <b>sách giáo khoa</b>, <b>thầy cô, người lớn</b> và <b>trang web tin cậy</b> (của trường, cơ quan nhà nước). Nếu các nguồn <b>không khớp</b>, em <b>không dùng</b> câu trả lời của AI.',
  tasks:{x1:M('AI trả lời "Thủ đô của Việt Nam là Thành phố Hồ Chí Minh". Em làm gì?',['Chép ngay vào vở.','Đối chiếu SGK Địa lí, thấy sai nên không dùng.','Hỏi lại AI đến khi nó nói giống bạn.'],1,'Đối chiếu với SGK: Thủ đô là Hà Nội → AI trả lời sai.'),
   x2:D('',[['Câu trả lời của AI nghe rất chắc chắn thì chắc chắn đúng.',0],['SGK là một nguồn để kiểm chứng.',1],['Hỏi thầy cô cũng là cách kiểm chứng.',1],['Các nguồn không khớp thì cần tìm hiểu thêm.',1]],'Đúng: câu 2, 3, 4. AI nói chắc chắn vẫn có thể sai.')}}],
  ghi:'<p class="gh">Kiểm chứng</p><ul><li>Đối chiếu <b>SGK – thầy cô – trang tin cậy</b>.</li><li>Không khớp → <b>không dùng</b>.</li></ul>'},
 'luyen-tap':[{title:'Học cùng AI hay để AI làm thay?',hd:'Luyện tập',tasks:{
   x3:M('Cách nào là dùng AI để <b>học</b>?',['Nhờ AI làm hết bài tập rồi chép.','Nhờ AI giải thích lại một khái niệm em chưa hiểu, rồi tự làm bài.','Nhờ AI viết bài văn để nộp.'],1,'AI giải thích, em <b>tự làm</b> → em tiến bộ.'),
   x4:R('Sắp xếp 3 bước ra quyết định khi có gợi ý của AI.',['Nêu lại gợi ý của AI','Cân nhắc: đúng không, có hợp với mình không?','Lựa chọn và nêu lí do'],['c','a','b'],'<b>Nêu lại → Cân nhắc → Lựa chọn</b>.')}}],
 'van-dung':{title:'Vận dụng',tiet:2,list:[{title:'Làm thẻ "Kiểm chứng trước khi dùng"',hd:'Vận dụng',tasks:{
   x5:O('Nhóm em viết 3 câu hỏi tự kiểm tra trước khi dùng một câu trả lời của AI.','Ví dụ: Câu này có trong SGK không? Thầy cô nói giống vậy không? Mình có hiểu để tự giải thích lại không?'),
   x6:O('Kể một lần em (hoặc người thân) suýt tin một thông tin sai. Em đã/sẽ kiểm chứng thế nào?','Học sinh kể; nêu được ít nhất một nguồn kiểm chứng.')}}],
  ghi:'<p class="gh">Vận dụng</p><ul><li>Hỏi – <b>kiểm chứng</b> – rồi mới <b>dùng</b>.</li></ul>'}
}};
