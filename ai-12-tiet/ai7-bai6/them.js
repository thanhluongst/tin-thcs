var THEM={acts:{
 'phan-x':{title:'Dữ liệu tốt là dữ liệu thế nào?',tiet:1,ord:1.5,list:[{title:'Đọc hiểu: Đủ – Đúng – Đa dạng – Hợp pháp',hd:'Hoạt động',
  reading:'Dữ liệu huấn luyện tốt cần: <b>đủ nhiều</b>; <b>nhãn đúng</b>; <b>đa dạng</b> (nhiều màu lông, góc chụp, ánh sáng); <b>hợp pháp</b> (được phép sử dụng, không xâm phạm riêng tư).',
  tasks:{x1:G('Ghép lỗi dữ liệu với hậu quả.',['Chỉ có ảnh mèo trắng','Ghi nhầm nhãn chó thành mèo','Chỉ 5 ảnh mỗi loại','Lấy ảnh nhà người khác khi chưa xin phép'],['Máy học sai quy luật','Máy không nhận ra mèo đen','Vi phạm quyền riêng tư','Máy học chưa đủ, đoán lung tung'],[2,1,4,3],'1–b, 2–a, 3–d, 4–c.'),
   x2:D('',[['Càng nhiều ảnh giống hệt nhau thì càng tốt.',0],['Cần kiểm tra máy trên dữ liệu mới chưa từng học.',1],['Nhãn sai làm máy học sai.',1]],'Đúng: câu 2, 3.')}}],
  ghi:'<p class="gh">Dữ liệu tốt</p><ul><li><b>Đủ – Đúng nhãn – Đa dạng – Hợp pháp</b>.</li></ul>'},
 'phan-y':{title:'Ba cách học trong đời sống',tiet:2,ord:2.5,list:[{title:'Đọc hiểu: Học có nhãn, tự tìm quy luật, thử – sai',hd:'Hoạt động',
  reading:'<b>Học có giám sát</b>: học từ ví dụ có nhãn (ảnh ghi "chó/mèo"). <b>Học không giám sát</b>: tự chia nhóm theo điểm giống nhau. <b>Học tăng cường</b>: thử, được thưởng khi đúng, bị trừ khi sai (robot tập đi).',
  tasks:{x3:M('Robot hút bụi đâm vào tường thì bị "trừ điểm", đi được xa thì "được thưởng", dần dần biết tránh tường. Đây là…',['Học có giám sát','Học không giám sát','Học tăng cường'],2,'Thử – sai – nhận thưởng → <b>học tăng cường</b>.'),
   x4:M('Cửa hàng cho AI tự chia khách thành các nhóm có thói quen mua giống nhau (không có nhãn trước). Đây là…',['Học có giám sát','Học không giám sát','Học tăng cường'],1,'Không có nhãn, tự tìm nhóm → <b>học không giám sát</b>.')}}]},
 'luyen-tap':[{title:'Kiểm tra hiểu biết',hd:'Luyện tập',tasks:{
   x5:R('Sắp xếp các bước huấn luyện AI nhận biết lá bị sâu.',['Chụp, gán nhãn ảnh lá khoẻ / lá sâu','Cho máy học','Kiểm tra trên ảnh lá mới','Điều chỉnh: thêm ảnh, sửa nhãn'],['b','d','a','c'],'Thu thập, gán nhãn → Học → Kiểm tra → Điều chỉnh.'),
   x6:M('Tập ảnh khuôn mặt chỉ có người da sáng. Vấn đề đạo đức là…',['Thiếu đa dạng → nhận dạng kém, đối xử không công bằng với người da sẫm.','Không có vấn đề.','Ảnh quá nhiều.'],0,'Thiếu đa dạng → <b>thiên vị</b>.')}}],
 'van-dung':[{title:'Mở rộng',hd:'Vận dụng',tasks:{
   x7:O('Khi chụp ảnh lá cây trong vườn trường để làm dữ liệu, nhóm em cần chú ý gì để dữ liệu hợp pháp, không xâm phạm riêng tư?','Chỉ chụp lá, không chụp mặt người; xin phép nhà trường; ghi rõ nguồn; không lấy ảnh trên mạng khi chưa được phép.'),
   x8:M('Cách AI học giống cách em học tiếng Việt từ sách có đáp án là…',['Học có giám sát','Học không giám sát','Học tăng cường'],0,'Có ví dụ và đáp án → <b>học có giám sát</b>.')}}]
}};
