'use strict';

// English and Vietnamese editions, keyed by the matching study-note ID.
const noteEditions = {
  "mock-q1": {
    "en": {
      "title": "Museum reopening",
      "html": "<h1 id=\"museum-reopening\">Museum reopening</h1>\n<p>The museum reopens in <strong>8 weeks</strong>. The team works in <strong>2-week sprints</strong> and delivers about <strong>20 points per sprint</strong>. The first release must provide a bilingual QR audio guide that visitors can use in the basement without a signal. Regulations require transcripts and large text. Printed maps already exist.\n<a href=\"sources/01.png\">Original scenario</a> · <a href=\"sources/02.png\">Questions A–D</a></p>\n",
      "searchText": " Museum reopening \n The museum reopens in  8 weeks . The team works in  2-week sprints  and delivers about  20 points per sprint . The first release must provide a bilingual QR audio guide that visitors can use in the basement without a signal. Regulations require transcripts and large text. Printed maps already exist.\n Original scenario  ·  Questions A–D  \n"
    },
    "vi": {
      "title": "Bảo tàng mở cửa trở lại",
      "html": "<h1 id=\"bảo-tàng-mở-cửa-trở-lại\">Bảo tàng mở cửa trở lại</h1>\n<p>Bảo tàng mở cửa lại sau <strong>8 tuần</strong>. Nhóm làm việc theo <strong>sprint 2 tuần</strong> với velocity khoảng <strong>20 điểm mỗi sprint</strong>. Bản đầu tiên cần có hướng dẫn âm thanh qua mã QR bằng hai ngôn ngữ và dùng được dưới tầng hầm không có sóng. Quy định yêu cầu bản chép lời và chữ lớn. Bảo tàng đã có bản đồ giấy.\n<a href=\"sources/01.png\">Đề bài gốc</a> · <a href=\"sources/02.png\">Câu A–D</a></p>\n",
      "searchText": " Bảo tàng mở cửa trở lại \n Bảo tàng mở cửa lại sau  8 tuần . Nhóm làm việc theo  sprint 2 tuần  với velocity khoảng  20 điểm mỗi sprint . Bản đầu tiên cần có hướng dẫn âm thanh qua mã QR bằng hai ngôn ngữ và dùng được dưới tầng hầm không có sóng. Quy định yêu cầu bản chép lời và chữ lớn. Bảo tàng đã có bản đồ giấy.\n Đề bài gốc  ·  Câu A–D  \n"
    }
  },
  "mock-q1a": {
    "en": {
      "title": "Release capacity",
      "html": "<h1 id=\"release-capacity\">Release capacity</h1>\n<p><strong>Question:</strong> How many story points can be delivered before reopening?</p>\n<p><strong>Answer:</strong> 8 weeks ÷ 2 weeks per sprint = <strong>4 sprints</strong>. At 20 points per sprint, the team forecasts <strong>4 × 20 = 80 story points</strong>. Velocity is the amount the team has typically completed per sprint, so use 80 as a planning estimate.</p>\n",
      "searchText": " Release capacity \n  Question:  How many story points can be delivered before reopening? \n  Answer:  8 weeks ÷ 2 weeks per sprint =  4 sprints . At 20 points per sprint, the team forecasts  4 × 20 = 80 story points . Velocity is the amount the team has typically completed per sprint, so use 80 as a planning estimate. \n"
    },
    "vi": {
      "title": "Năng lực giao hàng",
      "html": "<h1 id=\"năng-lực-giao-hàng\">Năng lực giao hàng</h1>\n<p><strong>Câu hỏi:</strong> Nhóm có thể hoàn thành bao nhiêu story points trước ngày mở cửa?</p>\n<p><strong>Đáp án:</strong> 8 tuần ÷ 2 tuần mỗi sprint = <strong>4 sprint</strong>. Với 20 điểm mỗi sprint, năng lực dự kiến là <strong>4 × 20 = 80 story points</strong>. Velocity dựa trên lượng việc nhóm thường hoàn thành trong một sprint, vì vậy 80 điểm là con số dự báo.</p>\n",
      "searchText": " Năng lực giao hàng \n  Câu hỏi:  Nhóm có thể hoàn thành bao nhiêu story points trước ngày mở cửa? \n  Đáp án:  8 tuần ÷ 2 tuần mỗi sprint =  4 sprint . Với 20 điểm mỗi sprint, năng lực dự kiến là  4 × 20 = 80 story points . Velocity dựa trên lượng việc nhóm thường hoàn thành trong một sprint, vì vậy 80 điểm là con số dự báo. \n"
    }
  },
  "mock-q1b": {
    "en": {
      "title": "MoSCoW and release scope",
      "html": "<h1 id=\"moscow-and-release-scope\">MoSCoW and release scope</h1>\n<p><strong>Question:</strong> Classify the backlog, justify the Musts, and select a first release.</p>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Item</th>\n<th>Priority</th>\n<th>Reason</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01 QR audio guide (21)</td>\n<td>Must</td>\n<td>Required for reopening.</td>\n</tr>\n<tr>\n<td>02 Vietnamese and English content (13)</td>\n<td>Must</td>\n<td>Both languages are required.</td>\n</tr>\n<tr>\n<td>03 Transcripts and large text (8)</td>\n<td>Must</td>\n<td>Required for compliance.</td>\n</tr>\n<tr>\n<td>04 Offline mode (13)</td>\n<td>Must</td>\n<td>The basement has no signal.</td>\n</tr>\n<tr>\n<td>05 Interactive map (13)</td>\n<td>Should</td>\n<td>Useful, with paper maps as a fallback.</td>\n</tr>\n<tr>\n<td>06 Favourites (8)</td>\n<td>Could</td>\n<td>Useful extra.</td>\n</tr>\n<tr>\n<td>07 Social sharing (5)</td>\n<td>Could</td>\n<td>Useful extra.</td>\n</tr>\n<tr>\n<td>08 AR reconstruction (34)</td>\n<td>Won’t this release</td>\n<td>Optional and too large for the remaining capacity.</td>\n</tr>\n</tbody></table></div>\n<p>The Musts total <strong>55</strong>. Add the map (13) and favourites (8) for <strong>76 of 80 points</strong>. Both Coulds would bring the total to 81. Selecting sharing instead gives 73 points.</p>\n",
      "searchText": " MoSCoW and release scope \n  Question:  Classify the backlog, justify the Musts, and select a first release. \n  \n \n \n Item \n Priority \n Reason \n \n \n  \n 01 QR audio guide (21) \n Must \n Required for reopening. \n \n \n 02 Vietnamese and English content (13) \n Must \n Both languages are required. \n \n \n 03 Transcripts and large text (8) \n Must \n Required for compliance. \n \n \n 04 Offline mode (13) \n Must \n The basement has no signal. \n \n \n 05 Interactive map (13) \n Should \n Useful, with paper maps as a fallback. \n \n \n 06 Favourites (8) \n Could \n Useful extra. \n \n \n 07 Social sharing (5) \n Could \n Useful extra. \n \n \n 08 AR reconstruction (34) \n Won’t this release \n Optional and too large for the remaining capacity. \n \n   \n The Musts total  55 . Add the map (13) and favourites (8) for  76 of 80 points . Both Coulds would bring the total to 81. Selecting sharing instead gives 73 points. \n"
    },
    "vi": {
      "title": "MoSCoW và phạm vi phát hành",
      "html": "<h1 id=\"moscow-và-phạm-vi-phát-hành\">MoSCoW và phạm vi phát hành</h1>\n<p><strong>Câu hỏi:</strong> Phân loại backlog, giải thích các mục Must và chọn phạm vi bản đầu tiên.</p>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Hạng mục</th>\n<th>Ưu tiên</th>\n<th>Lý do</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01 Hướng dẫn âm thanh qua QR (21)</td>\n<td>Must</td>\n<td>Cần để mở cửa.</td>\n</tr>\n<tr>\n<td>02 Nội dung tiếng Việt và tiếng Anh (13)</td>\n<td>Must</td>\n<td>Phải có đủ hai ngôn ngữ.</td>\n</tr>\n<tr>\n<td>03 Bản chép lời và chữ lớn (8)</td>\n<td>Must</td>\n<td>Đáp ứng quy định.</td>\n</tr>\n<tr>\n<td>04 Chế độ ngoại tuyến (13)</td>\n<td>Must</td>\n<td>Tầng hầm không có sóng.</td>\n</tr>\n<tr>\n<td>05 Bản đồ tương tác (13)</td>\n<td>Should</td>\n<td>Hữu ích, đã có bản đồ giấy thay thế.</td>\n</tr>\n<tr>\n<td>06 Lưu hiện vật yêu thích (8)</td>\n<td>Could</td>\n<td>Tiện ích bổ sung.</td>\n</tr>\n<tr>\n<td>07 Chia sẻ mạng xã hội (5)</td>\n<td>Could</td>\n<td>Tiện ích bổ sung.</td>\n</tr>\n<tr>\n<td>08 Tái dựng bằng AR (34)</td>\n<td>Won’t trong bản này</td>\n<td>Không bắt buộc và vượt năng lực còn lại.</td>\n</tr>\n</tbody></table></div>\n<p>Bốn mục Must tốn <strong>55 điểm</strong>. Thêm bản đồ (13) và mục yêu thích (8) thì dùng <strong>76/80 điểm</strong>. Thêm cả hai mục Could sẽ thành 81. Nếu chọn chia sẻ thay cho mục yêu thích thì tổng là 73.</p>\n",
      "searchText": " MoSCoW và phạm vi phát hành \n  Câu hỏi:  Phân loại backlog, giải thích các mục Must và chọn phạm vi bản đầu tiên. \n  \n \n \n Hạng mục \n Ưu tiên \n Lý do \n \n \n  \n 01 Hướng dẫn âm thanh qua QR (21) \n Must \n Cần để mở cửa. \n \n \n 02 Nội dung tiếng Việt và tiếng Anh (13) \n Must \n Phải có đủ hai ngôn ngữ. \n \n \n 03 Bản chép lời và chữ lớn (8) \n Must \n Đáp ứng quy định. \n \n \n 04 Chế độ ngoại tuyến (13) \n Must \n Tầng hầm không có sóng. \n \n \n 05 Bản đồ tương tác (13) \n Should \n Hữu ích, đã có bản đồ giấy thay thế. \n \n \n 06 Lưu hiện vật yêu thích (8) \n Could \n Tiện ích bổ sung. \n \n \n 07 Chia sẻ mạng xã hội (5) \n Could \n Tiện ích bổ sung. \n \n \n 08 Tái dựng bằng AR (34) \n Won’t trong bản này \n Không bắt buộc và vượt năng lực còn lại. \n \n   \n Bốn mục Must tốn  55 điểm . Thêm bản đồ (13) và mục yêu thích (8) thì dùng  76/80 điểm . Thêm cả hai mục Could sẽ thành 81. Nếu chọn chia sẻ thay cho mục yêu thích thì tổng là 73. \n"
    }
  },
  "mock-q1c": {
    "en": {
      "title": "Split an oversized story",
      "html": "<h1 id=\"split-an-oversized-story\">Split an oversized story</h1>\n<p><strong>Question:</strong> Why can’t PBI-01 fit in one sprint? Give one smaller story and three tasks of at most one day each.</p>\n<p><strong>21 points exceeds the 20-point sprint forecast.</strong> Split the guide into smaller stories and estimate them again.</p>\n<p><strong>Story:</strong> As a visitor, I want to scan the QR code at one exhibit and play its audio so that I can learn about it while looking at it.</p>\n<ol>\n<li>Create the QR code linking to the exhibit page — ½ day.</li>\n<li>Add a player with a prepared recording — 1 day.</li>\n<li>Test scanning and playback on a phone — ½ day.</li>\n</ol>\n",
      "searchText": " Split an oversized story \n  Question:  Why can’t PBI-01 fit in one sprint? Give one smaller story and three tasks of at most one day each. \n  21 points exceeds the 20-point sprint forecast.  Split the guide into smaller stories and estimate them again. \n  Story:  As a visitor, I want to scan the QR code at one exhibit and play its audio so that I can learn about it while looking at it. \n \n Create the QR code linking to the exhibit page — ½ day. \n Add a player with a prepared recording — 1 day. \n Test scanning and playback on a phone — ½ day. \n \n"
    },
    "vi": {
      "title": "Chia nhỏ user story quá lớn",
      "html": "<h1 id=\"chia-nhỏ-user-story-quá-lớn\">Chia nhỏ user story quá lớn</h1>\n<p><strong>Câu hỏi:</strong> Vì sao PBI-01 không vừa một sprint? Viết một story nhỏ hơn và ba task, mỗi task tối đa một ngày.</p>\n<p><strong>21 điểm vượt mức dự báo 20 điểm mỗi sprint.</strong> Hãy chia tính năng hướng dẫn thành các story nhỏ rồi ước lượng lại.</p>\n<p><strong>Story:</strong> Là khách tham quan, tôi muốn quét mã QR tại một hiện vật để nghe thuyết minh trong khi xem hiện vật đó.</p>\n<ol>\n<li>Tạo mã QR dẫn đến trang hiện vật — ½ ngày.</li>\n<li>Thêm trình phát và bản thu sẵn — 1 ngày.</li>\n<li>Thử quét mã và phát âm thanh trên điện thoại — ½ ngày.</li>\n</ol>\n",
      "searchText": " Chia nhỏ user story quá lớn \n  Câu hỏi:  Vì sao PBI-01 không vừa một sprint? Viết một story nhỏ hơn và ba task, mỗi task tối đa một ngày. \n  21 điểm vượt mức dự báo 20 điểm mỗi sprint.  Hãy chia tính năng hướng dẫn thành các story nhỏ rồi ước lượng lại. \n  Story:  Là khách tham quan, tôi muốn quét mã QR tại một hiện vật để nghe thuyết minh trong khi xem hiện vật đó. \n \n Tạo mã QR dẫn đến trang hiện vật — ½ ngày. \n Thêm trình phát và bản thu sẵn — 1 ngày. \n Thử quét mã và phát âm thanh trên điện thoại — ½ ngày. \n \n"
    }
  },
  "mock-q1d": {
    "en": {
      "title": "Progressive elaboration",
      "html": "<h1 id=\"progressive-elaboration\">Progressive elaboration</h1>\n<p><strong>Question:</strong> What should be planned in detail now and what should be planned later?</p>\n<p><strong>Now:</strong> Set the reopening date, identify the Musts, outline four sprints and plan Sprint 1 in detail. Split the QR guide into stories, define acceptance criteria and test playback early in the basement.</p>\n<p><strong>Later:</strong> Refine upcoming sprint work as staff feedback and test results arrive. Update effort estimates and check whether the optional map and favourites still fit after the Musts.</p>\n",
      "searchText": " Progressive elaboration \n  Question:  What should be planned in detail now and what should be planned later? \n  Now:  Set the reopening date, identify the Musts, outline four sprints and plan Sprint 1 in detail. Split the QR guide into stories, define acceptance criteria and test playback early in the basement. \n  Later:  Refine upcoming sprint work as staff feedback and test results arrive. Update effort estimates and check whether the optional map and favourites still fit after the Musts. \n"
    },
    "vi": {
      "title": "Lập kế hoạch chi tiết dần",
      "html": "<h1 id=\"lập-kế-hoạch-chi-tiết-dần\">Lập kế hoạch chi tiết dần</h1>\n<p><strong>Câu hỏi:</strong> Cần lập chi tiết việc gì ngay và việc gì để sau?</p>\n<p><strong>Ngay:</strong> Chốt ngày mở cửa, xác định các mục Must, phác thảo bốn sprint và lập chi tiết Sprint 1. Chia hướng dẫn QR thành các story, viết tiêu chí chấp nhận và thử phát âm thanh sớm ở tầng hầm.</p>\n<p><strong>Sau:</strong> Làm rõ công việc của các sprint tới khi có phản hồi và kết quả thử nghiệm. Cập nhật ước lượng rồi kiểm tra xem bản đồ và mục yêu thích còn vừa sau các mục Must hay không.</p>\n",
      "searchText": " Lập kế hoạch chi tiết dần \n  Câu hỏi:  Cần lập chi tiết việc gì ngay và việc gì để sau? \n  Ngay:  Chốt ngày mở cửa, xác định các mục Must, phác thảo bốn sprint và lập chi tiết Sprint 1. Chia hướng dẫn QR thành các story, viết tiêu chí chấp nhận và thử phát âm thanh sớm ở tầng hầm. \n  Sau:  Làm rõ công việc của các sprint tới khi có phản hồi và kết quả thử nghiệm. Cập nhật ước lượng rồi kiểm tra xem bản đồ và mục yêu thích còn vừa sau các mục Must hay không. \n"
    }
  },
  "mock-q2a": {
    "en": {
      "title": "Remaining story points",
      "html": "<h1 id=\"remaining-story-points\">Remaining story points</h1>\n<p><strong>Question:</strong> Calculate the remaining work at Days 2, 4, 6, 8 and 10.</p>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Working day</th>\n<th align=\"right\">Completed since last checkpoint</th>\n<th align=\"right\">Remaining</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0</td>\n<td align=\"right\">—</td>\n<td align=\"right\">22</td>\n</tr>\n<tr>\n<td>2</td>\n<td align=\"right\">3</td>\n<td align=\"right\">19</td>\n</tr>\n<tr>\n<td>4</td>\n<td align=\"right\">5</td>\n<td align=\"right\">14</td>\n</tr>\n<tr>\n<td>6</td>\n<td align=\"right\">0</td>\n<td align=\"right\">14</td>\n</tr>\n<tr>\n<td>8</td>\n<td align=\"right\">8</td>\n<td align=\"right\">6</td>\n</tr>\n<tr>\n<td>10</td>\n<td align=\"right\">3</td>\n<td align=\"right\">3</td>\n</tr>\n</tbody></table></div>\n<p>Subtract from the <strong>previous remaining total</strong> each time. For example, Day 4 is 19 − 5 = 14. Only work meeting the Definition of Done counts.</p>\n",
      "searchText": " Remaining story points \n  Question:  Calculate the remaining work at Days 2, 4, 6, 8 and 10. \n  \n \n \n Working day \n Completed since last checkpoint \n Remaining \n \n \n  \n 0 \n — \n 22 \n \n \n 2 \n 3 \n 19 \n \n \n 4 \n 5 \n 14 \n \n \n 6 \n 0 \n 14 \n \n \n 8 \n 8 \n 6 \n \n \n 10 \n 3 \n 3 \n \n   \n Subtract from the  previous remaining total  each time. For example, Day 4 is 19 − 5 = 14. Only work meeting the Definition of Done counts. \n"
    },
    "vi": {
      "title": "Story points còn lại",
      "html": "<h1 id=\"story-points-còn-lại\">Story points còn lại</h1>\n<p><strong>Câu hỏi:</strong> Tính lượng việc còn lại ở ngày 2, 4, 6, 8 và 10.</p>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Ngày làm việc</th>\n<th align=\"right\">Hoàn thành từ mốc trước</th>\n<th align=\"right\">Còn lại</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0</td>\n<td align=\"right\">—</td>\n<td align=\"right\">22</td>\n</tr>\n<tr>\n<td>2</td>\n<td align=\"right\">3</td>\n<td align=\"right\">19</td>\n</tr>\n<tr>\n<td>4</td>\n<td align=\"right\">5</td>\n<td align=\"right\">14</td>\n</tr>\n<tr>\n<td>6</td>\n<td align=\"right\">0</td>\n<td align=\"right\">14</td>\n</tr>\n<tr>\n<td>8</td>\n<td align=\"right\">8</td>\n<td align=\"right\">6</td>\n</tr>\n<tr>\n<td>10</td>\n<td align=\"right\">3</td>\n<td align=\"right\">3</td>\n</tr>\n</tbody></table></div>\n<p>Mỗi lần, trừ vào <strong>số điểm còn lại ở mốc trước</strong>. Ví dụ, ngày 4 là 19 − 5 = 14. Chỉ tính công việc đạt Definition of Done.</p>\n",
      "searchText": " Story points còn lại \n  Câu hỏi:  Tính lượng việc còn lại ở ngày 2, 4, 6, 8 và 10. \n  \n \n \n Ngày làm việc \n Hoàn thành từ mốc trước \n Còn lại \n \n \n  \n 0 \n — \n 22 \n \n \n 2 \n 3 \n 19 \n \n \n 4 \n 5 \n 14 \n \n \n 6 \n 0 \n 14 \n \n \n 8 \n 8 \n 6 \n \n \n 10 \n 3 \n 3 \n \n   \n Mỗi lần, trừ vào  số điểm còn lại ở mốc trước . Ví dụ, ngày 4 là 19 − 5 = 14. Chỉ tính công việc đạt Definition of Done. \n"
    }
  },
  "mock-q2b": {
    "en": {
      "title": "Draw the burndown chart",
      "html": "<h1 id=\"draw-the-burndown-chart\">Draw the burndown chart</h1>\n<p><strong>Question:</strong> Sketch the actual and ideal lines and label both axes.</p>\n<p>Use <strong>working days</strong> on X and <strong>remaining story points</strong> on Y. Plot actual <strong>22, 19, 14, 14, 6, 3</strong> on Days <strong>0, 2, 4, 6, 8, 10</strong>. The ideal line in the question starts at <strong>21</strong>, so draw a straight line from <strong>(0, 21) to (10, 0)</strong>. Label both lines. Actual is flat between Days 4 and 6.</p>\n<p><img src=\"sources/question-2-burndown.png\" alt=\"Actual and ideal burndown lines with labelled axes\"></p>\n",
      "searchText": " Draw the burndown chart \n  Question:  Sketch the actual and ideal lines and label both axes. \n Use  working days  on X and  remaining story points  on Y. Plot actual  22, 19, 14, 14, 6, 3  on Days  0, 2, 4, 6, 8, 10 . The ideal line in the question starts at  21 , so draw a straight line from  (0, 21) to (10, 0) . Label both lines. Actual is flat between Days 4 and 6. \n   \n"
    },
    "vi": {
      "title": "Vẽ biểu đồ burndown",
      "html": "<h1 id=\"vẽ-biểu-đồ-burndown\">Vẽ biểu đồ burndown</h1>\n<p><strong>Câu hỏi:</strong> Vẽ đường thực tế, đường lý tưởng và ghi tên hai trục.</p>\n<p>Trục X là <strong>ngày làm việc</strong>, trục Y là <strong>story points còn lại</strong>. Chấm giá trị thực tế <strong>22, 19, 14, 14, 6, 3</strong> vào các ngày <strong>0, 2, 4, 6, 8, 10</strong>. Đề yêu cầu đường lý tưởng bắt đầu từ <strong>21</strong>: nối thẳng <strong>(0, 21) với (10, 0)</strong>. Ghi tên cả hai đường. Đường thực tế nằm ngang từ ngày 4 đến ngày 6.</p>\n<p><img src=\"sources/question-2-burndown.png\" alt=\"Biểu đồ burndown với hai đường và hai trục có nhãn\"></p>\n",
      "searchText": " Vẽ biểu đồ burndown \n  Câu hỏi:  Vẽ đường thực tế, đường lý tưởng và ghi tên hai trục. \n Trục X là  ngày làm việc , trục Y là  story points còn lại . Chấm giá trị thực tế  22, 19, 14, 14, 6, 3  vào các ngày  0, 2, 4, 6, 8, 10 . Đề yêu cầu đường lý tưởng bắt đầu từ  21 : nối thẳng  (0, 21) với (10, 0) . Ghi tên cả hai đường. Đường thực tế nằm ngang từ ngày 4 đến ngày 6. \n   \n"
    }
  },
  "mock-q2-numbers": {
    "en": {
      "title": "Draw a chart in Apple Numbers",
      "html": "<h1 id=\"draw-a-chart-in-apple-numbers\">Draw a chart in Apple Numbers</h1>\n<ol>\n<li>Create a <strong>Blank</strong> Numbers spreadsheet and paste this table into <strong>A1</strong>.</li>\n<li>Under <strong>Format → Table → Headers &amp; Footer</strong>, set <strong>one header row and one header column</strong>.</li>\n<li>Select <strong>A1:C7</strong>, then <strong>Chart → 2D Line</strong>. If the series are wrong, use <strong>Edit Data References → Plot Columns as Series</strong>.</li>\n<li>Under <strong>Format → Axis</strong>, enable Axis Name for both axes. Name them <strong>Working day</strong> and <strong>Remaining story points</strong>. Show the legend.</li>\n<li>If an Excel file is required and Numbers is permitted, use <strong>File → Export To → Excel</strong> and reopen the file to check it.</li>\n</ol>\n<pre><code class=\"language-text\">Working day\tActual remaining\tIdeal remaining\nDay 0\t22\t21\nDay 2\t19\t16.8\nDay 4\t14\t12.6\nDay 6\t14\t8.4\nDay 8\t6\t4.2\nDay 10\t3\t0\n</code></pre>\n",
      "searchText": " Draw a chart in Apple Numbers \n \n Create a  Blank  Numbers spreadsheet and paste this table into  A1 . \n Under  Format → Table → Headers   Footer , set  one header row and one header column . \n Select  A1:C7 , then  Chart → 2D Line . If the series are wrong, use  Edit Data References → Plot Columns as Series . \n Under  Format → Axis , enable Axis Name for both axes. Name them  Working day  and  Remaining story points . Show the legend. \n If an Excel file is required and Numbers is permitted, use  File → Export To → Excel  and reopen the file to check it. \n \n  Working day\tActual remaining\tIdeal remaining\nDay 0\t22\t21\nDay 2\t19\t16.8\nDay 4\t14\t12.6\nDay 6\t14\t8.4\nDay 8\t6\t4.2\nDay 10\t3\t0\n  \n"
    },
    "vi": {
      "title": "Vẽ biểu đồ trong Apple Numbers",
      "html": "<h1 id=\"vẽ-biểu-đồ-trong-apple-numbers\">Vẽ biểu đồ trong Apple Numbers</h1>\n<ol>\n<li>Mở bảng tính <strong>Blank</strong> trong Numbers và dán bảng dưới đây tại ô <strong>A1</strong>.</li>\n<li>Vào <strong>Format → Table → Headers &amp; Footer</strong> và chọn <strong>một hàng tiêu đề, một cột tiêu đề</strong>.</li>\n<li>Chọn <strong>A1:C7</strong>, rồi <strong>Chart → 2D Line</strong>. Nếu sai chuỗi dữ liệu, chọn <strong>Edit Data References → Plot Columns as Series</strong>.</li>\n<li>Trong <strong>Format → Axis</strong>, bật Axis Name cho cả hai trục. Đặt tên <strong>Working day</strong> và <strong>Remaining story points</strong>. Bật chú giải.</li>\n<li>Nếu cần nộp Excel và được phép dùng Numbers, chọn <strong>File → Export To → Excel</strong> rồi mở lại tệp để kiểm tra.</li>\n</ol>\n<pre><code class=\"language-text\">Working day\tActual remaining\tIdeal remaining\nDay 0\t22\t21\nDay 2\t19\t16.8\nDay 4\t14\t12.6\nDay 6\t14\t8.4\nDay 8\t6\t4.2\nDay 10\t3\t0\n</code></pre>\n",
      "searchText": " Vẽ biểu đồ trong Apple Numbers \n \n Mở bảng tính  Blank  trong Numbers và dán bảng dưới đây tại ô  A1 . \n Vào  Format → Table → Headers   Footer  và chọn  một hàng tiêu đề, một cột tiêu đề . \n Chọn  A1:C7 , rồi  Chart → 2D Line . Nếu sai chuỗi dữ liệu, chọn  Edit Data References → Plot Columns as Series . \n Trong  Format → Axis , bật Axis Name cho cả hai trục. Đặt tên  Working day  và  Remaining story points . Bật chú giải. \n Nếu cần nộp Excel và được phép dùng Numbers, chọn  File → Export To → Excel  rồi mở lại tệp để kiểm tra. \n \n  Working day\tActual remaining\tIdeal remaining\nDay 0\t22\t21\nDay 2\t19\t16.8\nDay 4\t14\t12.6\nDay 6\t14\t8.4\nDay 8\t6\t4.2\nDay 10\t3\t0\n  \n"
    }
  },
  "mock-q2c": {
    "en": {
      "title": "Is the team ahead or behind at Day 6?",
      "html": "<h1 id=\"is-the-team-ahead-or-behind-at-day-6\">Is the team ahead or behind at Day 6?</h1>\n<p><strong>Behind.</strong> The team still has <strong>14 points</strong>. The ideal line burns 21 ÷ 10 = 2.1 points per day, so the ideal remaining work is <strong>21 − 6 × 2.1 = 8.4 points</strong>. The team has <strong>5.6 points more work remaining</strong> than the ideal line.</p>\n",
      "searchText": " Is the team ahead or behind at Day 6? \n  Behind.  The team still has  14 points . The ideal line burns 21 ÷ 10 = 2.1 points per day, so the ideal remaining work is  21 − 6 × 2.1 = 8.4 points . The team has  5.6 points more work remaining  than the ideal line. \n"
    },
    "vi": {
      "title": "Ngày 6 đang nhanh hay chậm tiến độ?",
      "html": "<h1 id=\"ngày-6-đang-nhanh-hay-chậm-tiến-độ\">Ngày 6 đang nhanh hay chậm tiến độ?</h1>\n<p><strong>Chậm tiến độ.</strong> Nhóm còn <strong>14 điểm</strong>. Theo đường lý tưởng, mỗi ngày giảm 21 ÷ 10 = 2,1 điểm, nên ngày 6 cần còn <strong>21 − 6 × 2,1 = 8,4 điểm</strong>. Khối lượng thực tế còn lại nhiều hơn <strong>5,6 điểm</strong>.</p>\n",
      "searchText": " Ngày 6 đang nhanh hay chậm tiến độ? \n  Chậm tiến độ.  Nhóm còn  14 điểm . Theo đường lý tưởng, mỗi ngày giảm 21 ÷ 10 = 2,1 điểm, nên ngày 6 cần còn  21 − 6 × 2,1 = 8,4 điểm . Khối lượng thực tế còn lại nhiều hơn  5,6 điểm . \n"
    }
  },
  "mock-q2d": {
    "en": {
      "title": "Unfinished sprint work",
      "html": "<h1 id=\"unfinished-sprint-work\">Unfinished sprint work</h1>\n<p><strong>Question:</strong> What should the team do with unfinished work at the end of Sprint 1?</p>\n<p><strong>19 points are Done and 3 remain.</strong> Return unfinished items to the Product Backlog and count only Done items in velocity. The Product Owner can reorder the unfinished items. Developers can select them at the next Sprint Planning based on the next Sprint Goal and capacity.</p>\n",
      "searchText": " Unfinished sprint work \n  Question:  What should the team do with unfinished work at the end of Sprint 1? \n  19 points are Done and 3 remain.  Return unfinished items to the Product Backlog and count only Done items in velocity. The Product Owner can reorder the unfinished items. Developers can select them at the next Sprint Planning based on the next Sprint Goal and capacity. \n"
    },
    "vi": {
      "title": "Công việc chưa xong cuối sprint",
      "html": "<h1 id=\"công-việc-chưa-xong-cuối-sprint\">Công việc chưa xong cuối sprint</h1>\n<p><strong>Câu hỏi:</strong> Nhóm xử lý phần việc chưa hoàn thành cuối Sprint 1 thế nào?</p>\n<p><strong>19 điểm đạt Done và còn 3 điểm.</strong> Đưa các hạng mục chưa xong về Product Backlog và chỉ tính mục Done vào velocity. Product Owner có thể sắp xếp lại các mục đó. Developers có thể chọn chúng ở Sprint Planning tiếp theo dựa trên Sprint Goal và năng lực.</p>\n",
      "searchText": " Công việc chưa xong cuối sprint \n  Câu hỏi:  Nhóm xử lý phần việc chưa hoàn thành cuối Sprint 1 thế nào? \n  19 điểm đạt Done và còn 3 điểm.  Đưa các hạng mục chưa xong về Product Backlog và chỉ tính mục Done vào velocity. Product Owner có thể sắp xếp lại các mục đó. Developers có thể chọn chúng ở Sprint Planning tiếp theo dựa trên Sprint Goal và năng lực. \n"
    }
  },
  "mock-q2-overview": {
    "en": {
      "title": "Sprint burndown · A–D",
      "html": "<h1 id=\"sprint-burndown-·-ad\">Sprint burndown · A–D</h1>\n<ul>\n<li><strong>A:</strong> Actual remaining at Days 0/2/4/6/8/10 is <strong>22/19/14/14/6/3</strong>.</li>\n<li><strong>B:</strong> Put working days on X and remaining points on Y. Connect the actual values and draw the ideal line from <strong>21 to 0</strong>.</li>\n<li><strong>C:</strong> At Day 6, <strong>14 actual − 8.4 ideal = 5.6</strong> extra points remaining, so the team is behind.</li>\n<li><strong>D:</strong> Record <strong>19 Done points</strong>. Return unfinished items to the Product Backlog for reprioritisation.</li>\n</ul>\n<p><img src=\"sources/question-2-burndown.png\" alt=\"Mock sprint burndown chart\"></p>\n",
      "searchText": " Sprint burndown · A–D \n \n  A:  Actual remaining at Days 0/2/4/6/8/10 is  22/19/14/14/6/3 . \n  B:  Put working days on X and remaining points on Y. Connect the actual values and draw the ideal line from  21 to 0 . \n  C:  At Day 6,  14 actual − 8.4 ideal = 5.6  extra points remaining, so the team is behind. \n  D:  Record  19 Done points . Return unfinished items to the Product Backlog for reprioritisation. \n \n   \n"
    },
    "vi": {
      "title": "Burndown của sprint · Câu A–D",
      "html": "<h1 id=\"burndown-của-sprint-·-câu-ad\">Burndown của sprint · Câu A–D</h1>\n<ul>\n<li><strong>A:</strong> Điểm còn lại ở ngày 0/2/4/6/8/10 là <strong>22/19/14/14/6/3</strong>.</li>\n<li><strong>B:</strong> Trục X là ngày làm việc, trục Y là điểm còn lại. Nối các điểm thực tế và vẽ đường lý tưởng từ <strong>21 xuống 0</strong>.</li>\n<li><strong>C:</strong> Ngày 6 còn dư <strong>14 thực tế − 8,4 lý tưởng = 5,6 điểm</strong>, nên nhóm chậm tiến độ.</li>\n<li><strong>D:</strong> Ghi nhận <strong>19 điểm Done</strong>. Đưa phần việc chưa xong về Product Backlog để sắp xếp lại.</li>\n</ul>\n<p><img src=\"sources/question-2-burndown.png\" alt=\"Biểu đồ burndown trong đề thử\"></p>\n",
      "searchText": " Burndown của sprint · Câu A–D \n \n  A:  Điểm còn lại ở ngày 0/2/4/6/8/10 là  22/19/14/14/6/3 . \n  B:  Trục X là ngày làm việc, trục Y là điểm còn lại. Nối các điểm thực tế và vẽ đường lý tưởng từ  21 xuống 0 . \n  C:  Ngày 6 còn dư  14 thực tế − 8,4 lý tưởng = 5,6 điểm , nên nhóm chậm tiến độ. \n  D:  Ghi nhận  19 điểm Done . Đưa phần việc chưa xong về Product Backlog để sắp xếp lại. \n \n   \n"
    }
  },
  "mock-q3a": {
    "en": {
      "title": "Split an epic into user stories",
      "html": "<h1 id=\"split-an-epic-into-user-stories\">Split an epic into user stories</h1>\n<p><strong>Question:</strong> Why is “manage my class bookings” an epic? Split it into three stories.</p>\n<p>It bundles several outcomes. Smaller stories make each outcome easier to estimate, deliver and test.</p>\n<ol>\n<li>As a FitZone member, I want to view the timetable and book an available class so that I can reserve a suitable spot.</li>\n<li>As a member, I want to cancel my booking so that I can change plans and free the spot.</li>\n<li>As a member, I want to join a full class’s waiting list so that I can attend if a spot opens.</li>\n</ol>\n",
      "searchText": " Split an epic into user stories \n  Question:  Why is “manage my class bookings” an epic? Split it into three stories. \n It bundles several outcomes. Smaller stories make each outcome easier to estimate, deliver and test. \n \n As a FitZone member, I want to view the timetable and book an available class so that I can reserve a suitable spot. \n As a member, I want to cancel my booking so that I can change plans and free the spot. \n As a member, I want to join a full class’s waiting list so that I can attend if a spot opens. \n \n"
    },
    "vi": {
      "title": "Chia epic thành user story",
      "html": "<h1 id=\"chia-epic-thành-user-story\">Chia epic thành user story</h1>\n<p><strong>Câu hỏi:</strong> Vì sao “quản lý đặt lớp” là một epic? Hãy tách thành ba story.</p>\n<p>Cụm này gồm nhiều mục tiêu. Tách ra giúp nhóm dễ ước lượng, bàn giao và kiểm thử từng mục tiêu.</p>\n<ol>\n<li>Là hội viên FitZone, tôi muốn xem lịch và đặt lớp còn chỗ để giữ được suất phù hợp.</li>\n<li>Là hội viên, tôi muốn huỷ lượt đặt để thay đổi kế hoạch và nhường chỗ.</li>\n<li>Là hội viên, tôi muốn vào danh sách chờ của lớp đã đầy để có thể tham gia khi có chỗ trống.</li>\n</ol>\n",
      "searchText": " Chia epic thành user story \n  Câu hỏi:  Vì sao “quản lý đặt lớp” là một epic? Hãy tách thành ba story. \n Cụm này gồm nhiều mục tiêu. Tách ra giúp nhóm dễ ước lượng, bàn giao và kiểm thử từng mục tiêu. \n \n Là hội viên FitZone, tôi muốn xem lịch và đặt lớp còn chỗ để giữ được suất phù hợp. \n Là hội viên, tôi muốn huỷ lượt đặt để thay đổi kế hoạch và nhường chỗ. \n Là hội viên, tôi muốn vào danh sách chờ của lớp đã đầy để có thể tham gia khi có chỗ trống. \n \n"
    }
  },
  "mock-q3b": {
    "en": {
      "title": "Cancellation acceptance criteria",
      "html": "<h1 id=\"cancellation-acceptance-criteria\">Cancellation acceptance criteria</h1>\n<p><strong>Question:</strong> Write two acceptance criteria for cancelling a booking.</p>\n<ol>\n<li><strong>Given</strong> a confirmed booking, <strong>when</strong> the member cancels at least two hours before the class, <strong>then</strong> mark it cancelled and deduct no credit as a penalty.</li>\n<li><strong>Given</strong> a confirmed booking, <strong>when</strong> the member cancels less than two hours before the class, <strong>then</strong> mark it cancelled and deduct exactly one credit.</li>\n</ol>\n<p>Exactly two hours belongs to the first case. One hour and 59 minutes belongs to the second.</p>\n",
      "searchText": " Cancellation acceptance criteria \n  Question:  Write two acceptance criteria for cancelling a booking. \n \n  Given  a confirmed booking,  when  the member cancels at least two hours before the class,  then  mark it cancelled and deduct no credit as a penalty. \n  Given  a confirmed booking,  when  the member cancels less than two hours before the class,  then  mark it cancelled and deduct exactly one credit. \n \n Exactly two hours belongs to the first case. One hour and 59 minutes belongs to the second. \n"
    },
    "vi": {
      "title": "Tiêu chí chấp nhận khi huỷ",
      "html": "<h1 id=\"tiêu-chí-chấp-nhận-khi-huỷ\">Tiêu chí chấp nhận khi huỷ</h1>\n<p><strong>Câu hỏi:</strong> Viết hai tiêu chí chấp nhận cho chức năng huỷ lượt đặt.</p>\n<ol>\n<li><strong>Cho trước</strong> một lượt đặt đã xác nhận, <strong>khi</strong> hội viên huỷ trước giờ học ít nhất hai tiếng, <strong>thì</strong> đánh dấu đã huỷ và không trừ lượt học để phạt.</li>\n<li><strong>Cho trước</strong> một lượt đặt đã xác nhận, <strong>khi</strong> hội viên huỷ trước giờ học ít hơn hai tiếng, <strong>thì</strong> đánh dấu đã huỷ và trừ đúng một lượt học.</li>\n</ol>\n<p>Đúng hai tiếng thuộc trường hợp đầu. Một giờ 59 phút thuộc trường hợp thứ hai.</p>\n",
      "searchText": " Tiêu chí chấp nhận khi huỷ \n  Câu hỏi:  Viết hai tiêu chí chấp nhận cho chức năng huỷ lượt đặt. \n \n  Cho trước  một lượt đặt đã xác nhận,  khi  hội viên huỷ trước giờ học ít nhất hai tiếng,  thì  đánh dấu đã huỷ và không trừ lượt học để phạt. \n  Cho trước  một lượt đặt đã xác nhận,  khi  hội viên huỷ trước giờ học ít hơn hai tiếng,  thì  đánh dấu đã huỷ và trừ đúng một lượt học. \n \n Đúng hai tiếng thuộc trường hợp đầu. Một giờ 59 phút thuộc trường hợp thứ hai. \n"
    }
  },
  "mock-q3c": {
    "en": {
      "title": "Definition of Done vs. acceptance criteria",
      "html": "<h1 id=\"definition-of-done-vs-acceptance-criteria\">Definition of Done vs. acceptance criteria</h1>\n<p><strong>Question:</strong> Give two DoD checks and explain how they differ from acceptance criteria.</p>\n<p><strong>DoD:</strong> Code has been peer-reviewed, and all relevant automated tests pass. These shared quality checks apply across stories. <strong>Acceptance criteria</strong> describe what one story must do. Deducting exactly one credit for a late cancellation is an acceptance criterion. The behaviour may work while the story still needs code review to meet the DoD.</p>\n",
      "searchText": " Definition of Done vs. acceptance criteria \n  Question:  Give two DoD checks and explain how they differ from acceptance criteria. \n  DoD:  Code has been peer-reviewed, and all relevant automated tests pass. These shared quality checks apply across stories.  Acceptance criteria  describe what one story must do. Deducting exactly one credit for a late cancellation is an acceptance criterion. The behaviour may work while the story still needs code review to meet the DoD. \n"
    },
    "vi": {
      "title": "Definition of Done và tiêu chí chấp nhận",
      "html": "<h1 id=\"definition-of-done-và-tiêu-chí-chấp-nhận\">Definition of Done và tiêu chí chấp nhận</h1>\n<p><strong>Câu hỏi:</strong> Nêu hai điều kiện DoD và phân biệt với tiêu chí chấp nhận.</p>\n<p><strong>DoD:</strong> Mã đã được đồng nghiệp rà soát và các bài kiểm thử tự động liên quan đều đạt. Đây là chuẩn chất lượng chung. <strong>Tiêu chí chấp nhận</strong> mô tả hành vi của một story cụ thể. Huỷ muộn bị trừ đúng một lượt học là tiêu chí chấp nhận. Hành vi có thể chạy đúng nhưng story vẫn cần rà soát mã để đạt DoD.</p>\n",
      "searchText": " Definition of Done và tiêu chí chấp nhận \n  Câu hỏi:  Nêu hai điều kiện DoD và phân biệt với tiêu chí chấp nhận. \n  DoD:  Mã đã được đồng nghiệp rà soát và các bài kiểm thử tự động liên quan đều đạt. Đây là chuẩn chất lượng chung.  Tiêu chí chấp nhận  mô tả hành vi của một story cụ thể. Huỷ muộn bị trừ đúng một lượt học là tiêu chí chấp nhận. Hành vi có thể chạy đúng nhưng story vẫn cần rà soát mã để đạt DoD. \n"
    }
  },
  "mock-q3d": {
    "en": {
      "title": "Planning Poker",
      "html": "<h1 id=\"planning-poker\">Planning Poker</h1>\n<p><strong>Question:</strong> The waiting-list story receives 3, 5, 5 and 13. What should the team do?</p>\n<p>Ask the <strong>3 and 13</strong> voters to explain their assumptions. One may assume joining the queue only; the other may include automatic notifications. Clarify the scope with the Product Owner and vote again. If uncertainty remains high, discuss or split the story.</p>\n",
      "searchText": " Planning Poker \n  Question:  The waiting-list story receives 3, 5, 5 and 13. What should the team do? \n Ask the  3 and 13  voters to explain their assumptions. One may assume joining the queue only; the other may include automatic notifications. Clarify the scope with the Product Owner and vote again. If uncertainty remains high, discuss or split the story. \n"
    },
    "vi": {
      "title": "Planning Poker",
      "html": "<h1 id=\"planning-poker\">Planning Poker</h1>\n<p><strong>Câu hỏi:</strong> Story danh sách chờ nhận các phiếu 3, 5, 5 và 13. Nhóm nên làm gì?</p>\n<p>Mời người chọn <strong>3 và 13</strong> giải thích giả định. Một người có thể chỉ tính việc vào hàng chờ; người kia có thể tính cả thông báo tự động. Làm rõ phạm vi với Product Owner rồi bỏ phiếu lại. Nếu còn nhiều điều chưa rõ, thảo luận tiếp hoặc chia nhỏ story.</p>\n",
      "searchText": " Planning Poker \n  Câu hỏi:  Story danh sách chờ nhận các phiếu 3, 5, 5 và 13. Nhóm nên làm gì? \n Mời người chọn  3 và 13  giải thích giả định. Một người có thể chỉ tính việc vào hàng chờ; người kia có thể tính cả thông báo tự động. Làm rõ phạm vi với Product Owner rồi bỏ phiếu lại. Nếu còn nhiều điều chưa rõ, thảo luận tiếp hoặc chia nhỏ story. \n"
    }
  },
  "mock-q3e": {
    "en": {
      "title": "Velocity and Sprint Planning",
      "html": "<h1 id=\"velocity-and-sprint-planning\">Velocity and Sprint Planning</h1>\n<p><strong>Question:</strong> With 150 points left and a velocity of 24 points per two-week sprint, how long is needed? Who orders and selects backlog items?</p>\n<p>Six sprints cover <strong>144 points</strong>, leaving <strong>6</strong>. Round <strong>150 ÷ 24 = 6.25</strong> up to <strong>7 sprints</strong>, or <strong>14 weeks</strong>. The <strong>Product Owner</strong> orders the Product Backlog. <strong>Developers</strong> select sprint items in discussion with the Product Owner during <strong>Sprint Planning</strong>.</p>\n",
      "searchText": " Velocity and Sprint Planning \n  Question:  With 150 points left and a velocity of 24 points per two-week sprint, how long is needed? Who orders and selects backlog items? \n Six sprints cover  144 points , leaving  6 . Round  150 ÷ 24 = 6.25  up to  7 sprints , or  14 weeks . The  Product Owner  orders the Product Backlog.  Developers  select sprint items in discussion with the Product Owner during  Sprint Planning . \n"
    },
    "vi": {
      "title": "Velocity và Sprint Planning",
      "html": "<h1 id=\"velocity-và-sprint-planning\">Velocity và Sprint Planning</h1>\n<p><strong>Câu hỏi:</strong> Còn 150 điểm, velocity 24 điểm mỗi sprint hai tuần. Cần bao lâu? Ai sắp xếp và chọn hạng mục?</p>\n<p>Sáu sprint hoàn thành <strong>144 điểm</strong>, còn <strong>6</strong>. Làm tròn lên từ <strong>150 ÷ 24 = 6,25</strong> thành <strong>7 sprint</strong>, tức <strong>14 tuần</strong>. <strong>Product Owner</strong> sắp xếp Product Backlog. <strong>Developers</strong> trao đổi với Product Owner để chọn mục trong <strong>Sprint Planning</strong>.</p>\n",
      "searchText": " Velocity và Sprint Planning \n  Câu hỏi:  Còn 150 điểm, velocity 24 điểm mỗi sprint hai tuần. Cần bao lâu? Ai sắp xếp và chọn hạng mục? \n Sáu sprint hoàn thành  144 điểm , còn  6 . Làm tròn lên từ  150 ÷ 24 = 6,25  thành  7 sprint , tức  14 tuần .  Product Owner  sắp xếp Product Backlog.  Developers  trao đổi với Product Owner để chọn mục trong  Sprint Planning . \n"
    }
  },
  "mock-q4a": {
    "en": {
      "title": "Project or ongoing operations?",
      "html": "<h1 id=\"project-or-ongoing-operations\">Project or ongoing operations?</h1>\n<p>The second clinic booking-system attempt is a <strong>project</strong>: it has a defined start and finish and creates a specific deliverable for three branches. Answering booking calls every day is <strong>ongoing operations</strong>, because the clinic repeats that activity to provide its normal service.</p>\n",
      "searchText": " Project or ongoing operations? \n The second clinic booking-system attempt is a  project : it has a defined start and finish and creates a specific deliverable for three branches. Answering booking calls every day is  ongoing operations , because the clinic repeats that activity to provide its normal service. \n"
    },
    "vi": {
      "title": "Dự án hay vận hành thường xuyên?",
      "html": "<h1 id=\"dự-án-hay-vận-hành-thường-xuyên\">Dự án hay vận hành thường xuyên?</h1>\n<p>Lần hai xây dựng hệ thống đặt lịch là một <strong>dự án</strong>: có thời điểm bắt đầu, kết thúc và tạo sản phẩm cụ thể cho ba chi nhánh. Trả lời cuộc gọi đặt lịch hằng ngày là <strong>vận hành thường xuyên</strong>, vì phòng khám lặp lại công việc đó để duy trì dịch vụ.</p>\n",
      "searchText": " Dự án hay vận hành thường xuyên? \n Lần hai xây dựng hệ thống đặt lịch là một  dự án : có thời điểm bắt đầu, kết thúc và tạo sản phẩm cụ thể cho ba chi nhánh. Trả lời cuộc gọi đặt lịch hằng ngày là  vận hành thường xuyên , vì phòng khám lặp lại công việc đó để duy trì dịch vụ. \n"
    }
  },
  "mock-q4b": {
    "en": {
      "title": "Three causes of project failure",
      "html": "<h1 id=\"three-causes-of-project-failure\">Three causes of project failure</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Cause</th>\n<th>Evidence</th>\n<th>Preventive action</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Poor stakeholder involvement</td>\n<td>Receptionists and doctors were not consulted</td>\n<td>Hold a requirements workshop with clinic staff</td>\n</tr>\n<tr>\n<td>Late feedback</td>\n<td>First demonstration was in month 12, after the planned month 8 finish</td>\n<td>Demonstrate working features each iteration</td>\n</tr>\n<tr>\n<td>Scope creep</td>\n<td>Video consultation was added without schedule or budget adjustment</td>\n<td>Assess and approve the impact of each change before adding it</td>\n</tr>\n</tbody></table></div>\n",
      "searchText": " Three causes of project failure \n  \n \n \n Cause \n Evidence \n Preventive action \n \n \n  \n Poor stakeholder involvement \n Receptionists and doctors were not consulted \n Hold a requirements workshop with clinic staff \n \n \n Late feedback \n First demonstration was in month 12, after the planned month 8 finish \n Demonstrate working features each iteration \n \n \n Scope creep \n Video consultation was added without schedule or budget adjustment \n Assess and approve the impact of each change before adding it \n \n   \n"
    },
    "vi": {
      "title": "Ba nguyên nhân khiến dự án thất bại",
      "html": "<h1 id=\"ba-nguyên-nhân-khiến-dự-án-thất-bại\">Ba nguyên nhân khiến dự án thất bại</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Nguyên nhân</th>\n<th>Bằng chứng</th>\n<th>Cách phòng ngừa</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Thiếu sự tham gia của bên liên quan</td>\n<td>Không hỏi ý kiến lễ tân và bác sĩ</td>\n<td>Tổ chức buổi thu thập yêu cầu với nhân viên phòng khám</td>\n</tr>\n<tr>\n<td>Phản hồi quá muộn</td>\n<td>Demo đầu ở tháng 12, sau mốc dự kiến tháng 8</td>\n<td>Demo tính năng chạy được sau mỗi vòng lặp</td>\n</tr>\n<tr>\n<td>Phạm vi tăng mất kiểm soát</td>\n<td>Thêm tư vấn video mà không điều chỉnh thời gian hay ngân sách</td>\n<td>Đánh giá và duyệt tác động trước khi nhận thay đổi</td>\n</tr>\n</tbody></table></div>\n",
      "searchText": " Ba nguyên nhân khiến dự án thất bại \n  \n \n \n Nguyên nhân \n Bằng chứng \n Cách phòng ngừa \n \n \n  \n Thiếu sự tham gia của bên liên quan \n Không hỏi ý kiến lễ tân và bác sĩ \n Tổ chức buổi thu thập yêu cầu với nhân viên phòng khám \n \n \n Phản hồi quá muộn \n Demo đầu ở tháng 12, sau mốc dự kiến tháng 8 \n Demo tính năng chạy được sau mỗi vòng lặp \n \n \n Phạm vi tăng mất kiểm soát \n Thêm tư vấn video mà không điều chỉnh thời gian hay ngân sách \n Đánh giá và duyệt tác động trước khi nhận thay đổi \n \n   \n"
    }
  },
  "mock-q4c": {
    "en": {
      "title": "Project manager competencies",
      "html": "<h1 id=\"project-manager-competencies\">Project manager competencies</h1>\n<ul>\n<li><strong>Technical project management:</strong> Manage schedule, cost, scope and risks. Estimate the impact of adding video consultation.</li>\n<li><strong>Leadership:</strong> Bring clinic staff and developers together to discuss how booking actually works.</li>\n<li><strong>Strategic and business management:</strong> Prioritise core booking and check whether staff adopt the system in daily work.</li>\n</ul>\n",
      "searchText": " Project manager competencies \n \n  Technical project management:  Manage schedule, cost, scope and risks. Estimate the impact of adding video consultation. \n  Leadership:  Bring clinic staff and developers together to discuss how booking actually works. \n  Strategic and business management:  Prioritise core booking and check whether staff adopt the system in daily work. \n \n"
    },
    "vi": {
      "title": "Năng lực của quản lý dự án",
      "html": "<h1 id=\"năng-lực-của-quản-lý-dự-án\">Năng lực của quản lý dự án</h1>\n<ul>\n<li><strong>Quản lý dự án về kỹ thuật:</strong> Quản lý tiến độ, chi phí, phạm vi và rủi ro. Ví dụ, đánh giá tác động của việc thêm tư vấn video.</li>\n<li><strong>Lãnh đạo:</strong> Kết nối nhân viên phòng khám và lập trình viên để bàn về quy trình đặt lịch thực tế.</li>\n<li><strong>Quản lý chiến lược và kinh doanh:</strong> Ưu tiên đặt lịch cốt lõi và kiểm tra xem nhân viên có dùng hệ thống hằng ngày không.</li>\n</ul>\n",
      "searchText": " Năng lực của quản lý dự án \n \n  Quản lý dự án về kỹ thuật:  Quản lý tiến độ, chi phí, phạm vi và rủi ro. Ví dụ, đánh giá tác động của việc thêm tư vấn video. \n  Lãnh đạo:  Kết nối nhân viên phòng khám và lập trình viên để bàn về quy trình đặt lịch thực tế. \n  Quản lý chiến lược và kinh doanh:  Ưu tiên đặt lịch cốt lõi và kiểm tra xem nhân viên có dùng hệ thống hằng ngày không. \n \n"
    }
  },
  "mock-q4d": {
    "en": {
      "title": "Recommend a project approach",
      "html": "<h1 id=\"recommend-a-project-approach\">Recommend a project approach</h1>\n<p><strong>Recommendation: Hybrid.</strong> Agree on the initial scope, budget and date, then build the core booking features in short iterations.</p>\n<ol>\n<li>Regular demonstrations let staff correct the booking workflow early, avoiding a first review in month 12.</li>\n<li>Change control lets managers decide whether additions such as video consultation fit the budget and date.</li>\n</ol>\n<p><strong>Limitation:</strong> Extra approval and coordination can slow adjustments after sprint feedback.</p>\n",
      "searchText": " Recommend a project approach \n  Recommendation: Hybrid.  Agree on the initial scope, budget and date, then build the core booking features in short iterations. \n \n Regular demonstrations let staff correct the booking workflow early, avoiding a first review in month 12. \n Change control lets managers decide whether additions such as video consultation fit the budget and date. \n \n  Limitation:  Extra approval and coordination can slow adjustments after sprint feedback. \n"
    },
    "vi": {
      "title": "Đề xuất phương pháp cho dự án",
      "html": "<h1 id=\"đề-xuất-phương-pháp-cho-dự-án\">Đề xuất phương pháp cho dự án</h1>\n<p><strong>Đề xuất: Hybrid.</strong> Thống nhất phạm vi, ngân sách và thời hạn ban đầu, rồi xây tính năng đặt lịch cốt lõi theo các vòng lặp ngắn.</p>\n<ol>\n<li>Demo thường xuyên giúp nhân viên sửa quy trình đặt lịch sớm, tránh đợi đến tháng 12 mới xem hệ thống.</li>\n<li>Kiểm soát thay đổi giúp quản lý quyết định tư vấn video có vừa ngân sách và tiến độ không.</li>\n</ol>\n<p><strong>Hạn chế:</strong> Việc phê duyệt và phối hợp thêm có thể làm chậm các điều chỉnh sau khi nhận phản hồi.</p>\n",
      "searchText": " Đề xuất phương pháp cho dự án \n  Đề xuất: Hybrid.  Thống nhất phạm vi, ngân sách và thời hạn ban đầu, rồi xây tính năng đặt lịch cốt lõi theo các vòng lặp ngắn. \n \n Demo thường xuyên giúp nhân viên sửa quy trình đặt lịch sớm, tránh đợi đến tháng 12 mới xem hệ thống. \n Kiểm soát thay đổi giúp quản lý quyết định tư vấn video có vừa ngân sách và tiến độ không. \n \n  Hạn chế:  Việc phê duyệt và phối hợp thêm có thể làm chậm các điều chỉnh sau khi nhận phản hồi. \n"
    }
  },
  "mock-q51": {
    "en": {
      "title": "Assumption, dependency and risk",
      "html": "<h1 id=\"assumption-dependency-and-risk\">Assumption, dependency and risk</h1>\n<ul>\n<li><strong>Business assumption:</strong> City hospital specialists will set aside appointment slots for rural video consultations.</li>\n<li><strong>Dependency:</strong> Patient reminders rely on the SMS gateway.</li>\n<li><strong>Business risk:</strong> Unreliable rural internet may interrupt consultations, forcing patients to miss or reschedule appointments.</li>\n</ul>\n",
      "searchText": " Assumption, dependency and risk \n \n  Business assumption:  City hospital specialists will set aside appointment slots for rural video consultations. \n  Dependency:  Patient reminders rely on the SMS gateway. \n  Business risk:  Unreliable rural internet may interrupt consultations, forcing patients to miss or reschedule appointments. \n \n"
    },
    "vi": {
      "title": "Giả định, phụ thuộc và rủi ro",
      "html": "<h1 id=\"giả-định-phụ-thuộc-và-rủi-ro\">Giả định, phụ thuộc và rủi ro</h1>\n<ul>\n<li><strong>Giả định nghiệp vụ:</strong> Bác sĩ chuyên khoa ở bệnh viện thành phố sẽ dành khung giờ tư vấn video cho bệnh nhân vùng nông thôn.</li>\n<li><strong>Phụ thuộc:</strong> Tin nhắn nhắc lịch phụ thuộc vào cổng SMS.</li>\n<li><strong>Rủi ro nghiệp vụ:</strong> Internet không ổn định có thể làm gián đoạn buổi tư vấn, khiến bệnh nhân lỡ lịch hoặc phải đặt lại.</li>\n</ul>\n",
      "searchText": " Giả định, phụ thuộc và rủi ro \n \n  Giả định nghiệp vụ:  Bác sĩ chuyên khoa ở bệnh viện thành phố sẽ dành khung giờ tư vấn video cho bệnh nhân vùng nông thôn. \n  Phụ thuộc:  Tin nhắn nhắc lịch phụ thuộc vào cổng SMS. \n  Rủi ro nghiệp vụ:  Internet không ổn định có thể làm gián đoạn buổi tư vấn, khiến bệnh nhân lỡ lịch hoặc phải đặt lại. \n \n"
    }
  },
  "mock-q52": {
    "en": {
      "title": "Legal feasibility",
      "html": "<h1 id=\"legal-feasibility\">Legal feasibility</h1>\n<p><strong>One question to ask:</strong> What patient consent, if any, is legally required before the telehealth system sends appointment reminders through the SMS gateway?</p>\n<p>This asks the team to investigate whether consent is required and, if so, what kind. It is the question to investigate, rather than a legal conclusion.</p>\n",
      "searchText": " Legal feasibility \n  One question to ask:  What patient consent, if any, is legally required before the telehealth system sends appointment reminders through the SMS gateway? \n This asks the team to investigate whether consent is required and, if so, what kind. It is the question to investigate, rather than a legal conclusion. \n"
    },
    "vi": {
      "title": "Tính khả thi pháp lý",
      "html": "<h1 id=\"tính-khả-thi-pháp-lý\">Tính khả thi pháp lý</h1>\n<p><strong>Một câu hỏi cần đặt ra:</strong> Nếu pháp luật yêu cầu, hệ thống khám từ xa phải xin loại đồng ý nào từ bệnh nhân trước khi gửi tin nhắn nhắc lịch qua cổng SMS?</p>\n<p>Câu này giúp nhóm xác định có cần xin đồng ý hay không và, nếu cần, phải xin theo hình thức nào.</p>\n",
      "searchText": " Tính khả thi pháp lý \n  Một câu hỏi cần đặt ra:  Nếu pháp luật yêu cầu, hệ thống khám từ xa phải xin loại đồng ý nào từ bệnh nhân trước khi gửi tin nhắn nhắc lịch qua cổng SMS? \n Câu này giúp nhóm xác định có cần xin đồng ý hay không và, nếu cần, phải xin theo hình thức nào. \n"
    }
  },
  "exam-q1a": {
    "en": {
      "title": "Choose a development methodology",
      "html": "<h1 id=\"choose-a-development-methodology\">Choose a development methodology</h1>\n<p><strong>Scenario:</strong> A mental healthcare system must support appointment booking and staff permissions. Staff are still clarifying which roles need access to which information.</p>\n<p><strong>Answer:</strong> Use <strong>iterative and incremental development</strong>. Build a small working booking feature with role-based access controls, test it with clinic staff and refine it before expanding the system.</p>\n",
      "searchText": " Choose a development methodology \n  Scenario:  A mental healthcare system must support appointment booking and staff permissions. Staff are still clarifying which roles need access to which information. \n  Answer:  Use  iterative and incremental development . Build a small working booking feature with role-based access controls, test it with clinic staff and refine it before expanding the system. \n"
    },
    "vi": {
      "title": "Chọn phương pháp phát triển",
      "html": "<h1 id=\"chọn-phương-pháp-phát-triển\">Chọn phương pháp phát triển</h1>\n<p><strong>Tình huống:</strong> Hệ thống chăm sóc sức khoẻ tâm thần cần hỗ trợ đặt lịch và phân quyền. Nhân viên vẫn đang làm rõ vai trò nào cần xem dữ liệu nào.</p>\n<p><strong>Đáp án:</strong> Chọn phương pháp <strong>lặp và tăng dần</strong>. Xây trước một phần đặt lịch chạy được với phân quyền theo vai trò, thử với nhân viên và điều chỉnh trước khi mở rộng.</p>\n",
      "searchText": " Chọn phương pháp phát triển \n  Tình huống:  Hệ thống chăm sóc sức khoẻ tâm thần cần hỗ trợ đặt lịch và phân quyền. Nhân viên vẫn đang làm rõ vai trò nào cần xem dữ liệu nào. \n  Đáp án:  Chọn phương pháp  lặp và tăng dần . Xây trước một phần đặt lịch chạy được với phân quyền theo vai trò, thử với nhân viên và điều chỉnh trước khi mở rộng. \n"
    }
  },
  "exam-q1b": {
    "en": {
      "title": "Two reasons for the methodology",
      "html": "<h1 id=\"two-reasons-for-the-methodology\">Two reasons for the methodology</h1>\n<ol>\n<li><strong>The workflow is still unclear.</strong> A working booking demo lets receptionists and clinicians point out missing steps early.</li>\n<li><strong>Patient information is sensitive.</strong> Test permissions in each increment. For example, verify with test data that receptionists can book appointments and only authorised staff can view clinical notes.</li>\n</ol>\n",
      "searchText": " Two reasons for the methodology \n \n  The workflow is still unclear.  A working booking demo lets receptionists and clinicians point out missing steps early. \n  Patient information is sensitive.  Test permissions in each increment. For example, verify with test data that receptionists can book appointments and only authorised staff can view clinical notes. \n \n"
    },
    "vi": {
      "title": "Hai lý do chọn phương pháp",
      "html": "<h1 id=\"hai-lý-do-chọn-phương-pháp\">Hai lý do chọn phương pháp</h1>\n<ol>\n<li><strong>Quy trình còn chưa rõ.</strong> Demo đặt lịch chạy được giúp lễ tân và bác sĩ phát hiện bước còn thiếu từ sớm.</li>\n<li><strong>Thông tin bệnh nhân nhạy cảm.</strong> Kiểm tra quyền truy cập ở từng phần bàn giao. Ví dụ, dùng dữ liệu thử để xác nhận lễ tân có thể đặt lịch và chỉ người được cấp quyền mới xem được ghi chú lâm sàng.</li>\n</ol>\n",
      "searchText": " Hai lý do chọn phương pháp \n \n  Quy trình còn chưa rõ.  Demo đặt lịch chạy được giúp lễ tân và bác sĩ phát hiện bước còn thiếu từ sớm. \n  Thông tin bệnh nhân nhạy cảm.  Kiểm tra quyền truy cập ở từng phần bàn giao. Ví dụ, dùng dữ liệu thử để xác nhận lễ tân có thể đặt lịch và chỉ người được cấp quyền mới xem được ghi chú lâm sàng. \n \n"
    }
  },
  "exam-q1c": {
    "en": {
      "title": "One methodology risk",
      "html": "<h1 id=\"one-methodology-risk\">One methodology risk</h1>\n<p><strong>Scope creep</strong> is a realistic risk. Frequent demonstrations can generate requests such as automated reminders. Adding them to the first release without checking effort may delay core booking and permission testing.</p>\n",
      "searchText": " One methodology risk \n  Scope creep  is a realistic risk. Frequent demonstrations can generate requests such as automated reminders. Adding them to the first release without checking effort may delay core booking and permission testing. \n"
    },
    "vi": {
      "title": "Một rủi ro của phương pháp",
      "html": "<h1 id=\"một-rủi-ro-của-phương-pháp\">Một rủi ro của phương pháp</h1>\n<p><strong>Phạm vi tăng mất kiểm soát (scope creep)</strong> là một rủi ro thực tế. Demo thường xuyên có thể làm phát sinh yêu cầu như tin nhắn nhắc lịch. Đưa thêm vào bản đầu mà chưa tính khối lượng có thể làm chậm chức năng đặt lịch và kiểm thử phân quyền.</p>\n",
      "searchText": " Một rủi ro của phương pháp \n  Phạm vi tăng mất kiểm soát (scope creep)  là một rủi ro thực tế. Demo thường xuyên có thể làm phát sinh yêu cầu như tin nhắn nhắc lịch. Đưa thêm vào bản đầu mà chưa tính khối lượng có thể làm chậm chức năng đặt lịch và kiểm thử phân quyền. \n"
    }
  },
  "exam-q1-scope-creep": {
    "en": {
      "title": "What is scope creep?",
      "html": "<h1 id=\"what-is-scope-creep\">What is scope creep?</h1>\n<p>Scope creep is the uncontrolled expansion of agreed work. <strong>Booking and access controls</strong> are planned. Staff request SMS reminders. The request becomes scope creep if the team adds it without assessing effort and schedule impact or revising the release plan.</p>\n",
      "searchText": " What is scope creep? \n Scope creep is the uncontrolled expansion of agreed work.  Booking and access controls  are planned. Staff request SMS reminders. The request becomes scope creep if the team adds it without assessing effort and schedule impact or revising the release plan. \n"
    },
    "vi": {
      "title": "Scope creep là gì?",
      "html": "<h1 id=\"scope-creep-là-gì\">Scope creep là gì?</h1>\n<p>Scope creep là việc mở rộng phạm vi đã thống nhất mà không kiểm soát. Ví dụ, bản đầu đã lên kế hoạch <strong>đặt lịch và phân quyền</strong>. Nhân viên đề nghị nhắc lịch qua SMS. Việc thêm yêu cầu này vào bản đầu mà không đánh giá khối lượng, tiến độ hoặc cập nhật kế hoạch sẽ dẫn đến scope creep.</p>\n",
      "searchText": " Scope creep là gì? \n Scope creep là việc mở rộng phạm vi đã thống nhất mà không kiểm soát. Ví dụ, bản đầu đã lên kế hoạch  đặt lịch và phân quyền . Nhân viên đề nghị nhắc lịch qua SMS. Việc thêm yêu cầu này vào bản đầu mà không đánh giá khối lượng, tiến độ hoặc cập nhật kế hoạch sẽ dẫn đến scope creep. \n"
    }
  },
  "exam-q1d": {
    "en": {
      "title": "Reduce the risk of scope creep",
      "html": "<h1 id=\"reduce-the-risk-of-scope-creep\">Reduce the risk of scope creep</h1>\n<p>Use a <strong>release change-control process</strong>. Record the new feature in the backlog, estimate development and testing effort, and have the Product Owner approve it for the release only after reviewing the impact. Defer SMS reminders if they would delay booking or permission testing.</p>\n",
      "searchText": " Reduce the risk of scope creep \n Use a  release change-control process . Record the new feature in the backlog, estimate development and testing effort, and have the Product Owner approve it for the release only after reviewing the impact. Defer SMS reminders if they would delay booking or permission testing. \n"
    },
    "vi": {
      "title": "Giảm rủi ro scope creep",
      "html": "<h1 id=\"giảm-rủi-ro-scope-creep\">Giảm rủi ro scope creep</h1>\n<p>Dùng <strong>quy trình kiểm soát thay đổi bản phát hành</strong>. Ghi yêu cầu vào backlog, ước lượng công phát triển và kiểm thử. Product Owner chỉ duyệt đưa vào bản phát hành sau khi xem tác động. Hoãn nhắc lịch SMS nếu nó làm chậm đặt lịch hoặc kiểm thử phân quyền.</p>\n",
      "searchText": " Giảm rủi ro scope creep \n Dùng  quy trình kiểm soát thay đổi bản phát hành . Ghi yêu cầu vào backlog, ước lượng công phát triển và kiểm thử. Product Owner chỉ duyệt đưa vào bản phát hành sau khi xem tác động. Hoãn nhắc lịch SMS nếu nó làm chậm đặt lịch hoặc kiểm thử phân quyền. \n"
    }
  },
  "exam-q2a": {
    "en": {
      "title": "Identify the critical path",
      "html": "<h1 id=\"identify-the-critical-path\">Identify the critical path</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Task</th>\n<th align=\"right\">Duration</th>\n<th>Predecessor</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A Requirements</td>\n<td align=\"right\">2 weeks</td>\n<td>—</td>\n</tr>\n<tr>\n<td>B Build booking</td>\n<td align=\"right\">4 weeks</td>\n<td>A</td>\n</tr>\n<tr>\n<td>C Build access control</td>\n<td align=\"right\">3 weeks</td>\n<td>A</td>\n</tr>\n<tr>\n<td>D Combined testing</td>\n<td align=\"right\">2 weeks</td>\n<td>B and C</td>\n</tr>\n<tr>\n<td>E Prepare release</td>\n<td align=\"right\">1 week</td>\n<td>D</td>\n</tr>\n</tbody></table></div>\n<p><strong>A → B → D → E = 9 weeks.</strong> A → C → D → E = 8 weeks. D waits for both B and C, so the longer branch through B determines the project finish.</p>\n",
      "searchText": " Identify the critical path \n  \n \n \n Task \n Duration \n Predecessor \n \n \n  \n A Requirements \n 2 weeks \n — \n \n \n B Build booking \n 4 weeks \n A \n \n \n C Build access control \n 3 weeks \n A \n \n \n D Combined testing \n 2 weeks \n B and C \n \n \n E Prepare release \n 1 week \n D \n \n   \n  A → B → D → E = 9 weeks.  A → C → D → E = 8 weeks. D waits for both B and C, so the longer branch through B determines the project finish. \n"
    },
    "vi": {
      "title": "Xác định đường găng",
      "html": "<h1 id=\"xác-định-đường-găng\">Xác định đường găng</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Công việc</th>\n<th align=\"right\">Thời lượng</th>\n<th>Tiền nhiệm</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A Xác định yêu cầu</td>\n<td align=\"right\">2 tuần</td>\n<td>—</td>\n</tr>\n<tr>\n<td>B Xây chức năng đặt lịch</td>\n<td align=\"right\">4 tuần</td>\n<td>A</td>\n</tr>\n<tr>\n<td>C Xây phân quyền</td>\n<td align=\"right\">3 tuần</td>\n<td>A</td>\n</tr>\n<tr>\n<td>D Kiểm thử kết hợp</td>\n<td align=\"right\">2 tuần</td>\n<td>B và C</td>\n</tr>\n<tr>\n<td>E Chuẩn bị phát hành</td>\n<td align=\"right\">1 tuần</td>\n<td>D</td>\n</tr>\n</tbody></table></div>\n<p><strong>A → B → D → E = 9 tuần.</strong> A → C → D → E = 8 tuần. D chờ cả B và C, nên nhánh qua B dài hơn sẽ quyết định ngày hoàn thành.</p>\n",
      "searchText": " Xác định đường găng \n  \n \n \n Công việc \n Thời lượng \n Tiền nhiệm \n \n \n  \n A Xác định yêu cầu \n 2 tuần \n — \n \n \n B Xây chức năng đặt lịch \n 4 tuần \n A \n \n \n C Xây phân quyền \n 3 tuần \n A \n \n \n D Kiểm thử kết hợp \n 2 tuần \n B và C \n \n \n E Chuẩn bị phát hành \n 1 tuần \n D \n \n   \n  A → B → D → E = 9 tuần.  A → C → D → E = 8 tuần. D chờ cả B và C, nên nhánh qua B dài hơn sẽ quyết định ngày hoàn thành. \n"
    }
  },
  "exam-q2b": {
    "en": {
      "title": "Calculate the minimum duration",
      "html": "<h1 id=\"calculate-the-minimum-duration\">Calculate the minimum duration</h1>\n<p><strong>Minimum duration: 9 weeks.</strong> A finishes in Week 2. B and C start together. B finishes at Week 6, C at Week 5. D starts at <strong>max(6, 5) = Week 6</strong>, finishes at Week 8, then E ends at Week 9.</p>\n",
      "searchText": " Calculate the minimum duration \n  Minimum duration: 9 weeks.  A finishes in Week 2. B and C start together. B finishes at Week 6, C at Week 5. D starts at  max(6, 5) = Week 6 , finishes at Week 8, then E ends at Week 9. \n"
    },
    "vi": {
      "title": "Tính thời lượng tối thiểu",
      "html": "<h1 id=\"tính-thời-lượng-tối-thiểu\">Tính thời lượng tối thiểu</h1>\n<p><strong>Thời lượng tối thiểu: 9 tuần.</strong> A xong ở tuần 2. B và C bắt đầu cùng lúc. B xong ở tuần 6, C ở tuần 5. D bắt đầu tại <strong>max(6, 5) = tuần 6</strong>, xong ở tuần 8, rồi E xong ở tuần 9.</p>\n",
      "searchText": " Tính thời lượng tối thiểu \n  Thời lượng tối thiểu: 9 tuần.  A xong ở tuần 2. B và C bắt đầu cùng lúc. B xong ở tuần 6, C ở tuần 5. D bắt đầu tại  max(6, 5) = tuần 6 , xong ở tuần 8, rồi E xong ở tuần 9. \n"
    }
  },
  "exam-q2c": {
    "en": {
      "title": "Explain parallel dependencies",
      "html": "<h1 id=\"explain-parallel-dependencies\">Explain parallel dependencies</h1>\n<p>A takes 2 weeks. B (4 weeks) and C (3 weeks) run in parallel after A. D must wait for both, so the longer branch takes 4 weeks before D can start. D and E then run in sequence. <strong>2 + max(4, 3) + 2 + 1 = 9 weeks.</strong></p>\n",
      "searchText": " Explain parallel dependencies \n A takes 2 weeks. B (4 weeks) and C (3 weeks) run in parallel after A. D must wait for both, so the longer branch takes 4 weeks before D can start. D and E then run in sequence.  2 + max(4, 3) + 2 + 1 = 9 weeks.  \n"
    },
    "vi": {
      "title": "Giải thích phụ thuộc song song",
      "html": "<h1 id=\"giải-thích-phụ-thuộc-song-song\">Giải thích phụ thuộc song song</h1>\n<p>A mất 2 tuần. B (4 tuần) và C (3 tuần) chạy song song sau A. D phải đợi cả hai, nên nhánh dài hơn cần 4 tuần trước khi D bắt đầu. Sau đó D và E chạy nối tiếp. <strong>2 + max(4, 3) + 2 + 1 = 9 tuần.</strong></p>\n",
      "searchText": " Giải thích phụ thuộc song song \n A mất 2 tuần. B (4 tuần) và C (3 tuần) chạy song song sau A. D phải đợi cả hai, nên nhánh dài hơn cần 4 tuần trước khi D bắt đầu. Sau đó D và E chạy nối tiếp.  2 + max(4, 3) + 2 + 1 = 9 tuần.  \n"
    }
  },
  "exam-q3a": {
    "en": {
      "title": "Two signs of delay",
      "html": "<h1 id=\"two-signs-of-delay\">Two signs of delay</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>End of Week 4</th>\n<th align=\"right\">Planned</th>\n<th align=\"right\">Actual</th>\n<th align=\"right\">Shortfall</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Appointment booking</td>\n<td align=\"right\">100%</td>\n<td align=\"right\">65%</td>\n<td align=\"right\">35 percentage points</td>\n</tr>\n<tr>\n<td>Staff access control</td>\n<td align=\"right\">80%</td>\n<td align=\"right\">40%</td>\n<td align=\"right\">40 percentage points</td>\n</tr>\n<tr>\n<td>SMS reminders</td>\n<td align=\"right\">30%</td>\n<td align=\"right\">30%</td>\n<td align=\"right\">0</td>\n</tr>\n</tbody></table></div>\n<p>Booking missed its planned completion date. Access control missed its planned progress target. Cite the same-date <strong>planned and actual</strong> values as evidence.</p>\n",
      "searchText": " Two signs of delay \n  \n \n \n End of Week 4 \n Planned \n Actual \n Shortfall \n \n \n  \n Appointment booking \n 100% \n 65% \n 35 percentage points \n \n \n Staff access control \n 80% \n 40% \n 40 percentage points \n \n \n SMS reminders \n 30% \n 30% \n 0 \n \n   \n Booking missed its planned completion date. Access control missed its planned progress target. Cite the same-date  planned and actual  values as evidence. \n"
    },
    "vi": {
      "title": "Hai dấu hiệu chậm tiến độ",
      "html": "<h1 id=\"hai-dấu-hiệu-chậm-tiến-độ\">Hai dấu hiệu chậm tiến độ</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Cuối tuần 4</th>\n<th align=\"right\">Kế hoạch</th>\n<th align=\"right\">Thực tế</th>\n<th align=\"right\">Chênh lệch</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Đặt lịch</td>\n<td align=\"right\">100%</td>\n<td align=\"right\">65%</td>\n<td align=\"right\">35 điểm phần trăm</td>\n</tr>\n<tr>\n<td>Phân quyền nhân viên</td>\n<td align=\"right\">80%</td>\n<td align=\"right\">40%</td>\n<td align=\"right\">40 điểm phần trăm</td>\n</tr>\n<tr>\n<td>Nhắc lịch SMS</td>\n<td align=\"right\">30%</td>\n<td align=\"right\">30%</td>\n<td align=\"right\">0</td>\n</tr>\n</tbody></table></div>\n<p>Đặt lịch trễ mốc hoàn thành. Phân quyền chưa đạt mức tiến độ dự kiến. Dùng số <strong>kế hoạch và thực tế ở cùng thời điểm</strong> làm bằng chứng.</p>\n",
      "searchText": " Hai dấu hiệu chậm tiến độ \n  \n \n \n Cuối tuần 4 \n Kế hoạch \n Thực tế \n Chênh lệch \n \n \n  \n Đặt lịch \n 100% \n 65% \n 35 điểm phần trăm \n \n \n Phân quyền nhân viên \n 80% \n 40% \n 40 điểm phần trăm \n \n \n Nhắc lịch SMS \n 30% \n 30% \n 0 \n \n   \n Đặt lịch trễ mốc hoàn thành. Phân quyền chưa đạt mức tiến độ dự kiến. Dùng số  kế hoạch và thực tế ở cùng thời điểm  làm bằng chứng. \n"
    }
  },
  "exam-q3b": {
    "en": {
      "title": "Two likely causes of delay",
      "html": "<h1 id=\"two-likely-causes-of-delay\">Two likely causes of delay</h1>\n<ol>\n<li><strong>Booking:</strong> Testing found a double-booking defect. Fixing and testing it again added work.</li>\n<li><strong>Access control:</strong> The clinical lead has not confirmed staff permissions. Testers cannot complete the final permission checks until the rules are confirmed.</li>\n</ol>\n",
      "searchText": " Two likely causes of delay \n \n  Booking:  Testing found a double-booking defect. Fixing and testing it again added work. \n  Access control:  The clinical lead has not confirmed staff permissions. Testers cannot complete the final permission checks until the rules are confirmed. \n \n"
    },
    "vi": {
      "title": "Hai nguyên nhân có thể gây chậm",
      "html": "<h1 id=\"hai-nguyên-nhân-có-thể-gây-chậm\">Hai nguyên nhân có thể gây chậm</h1>\n<ol>\n<li><strong>Đặt lịch:</strong> Kiểm thử phát hiện lỗi cho phép hai người đặt cùng khung giờ. Nhóm phải sửa và kiểm thử lại.</li>\n<li><strong>Phân quyền:</strong> Trưởng bộ phận lâm sàng chưa xác nhận quyền của từng vai trò. Nhóm kiểm thử chưa thể chốt các bài kiểm tra quyền.</li>\n</ol>\n",
      "searchText": " Hai nguyên nhân có thể gây chậm \n \n  Đặt lịch:  Kiểm thử phát hiện lỗi cho phép hai người đặt cùng khung giờ. Nhóm phải sửa và kiểm thử lại. \n  Phân quyền:  Trưởng bộ phận lâm sàng chưa xác nhận quyền của từng vai trò. Nhóm kiểm thử chưa thể chốt các bài kiểm tra quyền. \n \n"
    }
  },
  "exam-q3c": {
    "en": {
      "title": "Prioritise two work packages",
      "html": "<h1 id=\"prioritise-two-work-packages\">Prioritise two work packages</h1>\n<ol>\n<li><strong>Appointment booking:</strong> It is essential for the first release. Fix and retest double-booking so one slot can be booked only once.</li>\n<li><strong>Staff access control:</strong> The system handles sensitive records. Confirm permissions with the clinical lead and verify that each role can access only authorised data.</li>\n</ol>\n",
      "searchText": " Prioritise two work packages \n \n  Appointment booking:  It is essential for the first release. Fix and retest double-booking so one slot can be booked only once. \n  Staff access control:  The system handles sensitive records. Confirm permissions with the clinical lead and verify that each role can access only authorised data. \n \n"
    },
    "vi": {
      "title": "Ưu tiên hai gói công việc",
      "html": "<h1 id=\"ưu-tiên-hai-gói-công-việc\">Ưu tiên hai gói công việc</h1>\n<ol>\n<li><strong>Đặt lịch:</strong> Đây là chức năng cốt lõi của bản đầu. Sửa và kiểm thử lại lỗi đặt trùng để mỗi khung giờ chỉ nhận một lượt đặt.</li>\n<li><strong>Phân quyền:</strong> Hệ thống xử lý dữ liệu nhạy cảm. Xác nhận với trưởng bộ phận lâm sàng và kiểm tra mỗi vai trò chỉ xem được dữ liệu được phép.</li>\n</ol>\n",
      "searchText": " Ưu tiên hai gói công việc \n \n  Đặt lịch:  Đây là chức năng cốt lõi của bản đầu. Sửa và kiểm thử lại lỗi đặt trùng để mỗi khung giờ chỉ nhận một lượt đặt. \n  Phân quyền:  Hệ thống xử lý dữ liệu nhạy cảm. Xác nhận với trưởng bộ phận lâm sàng và kiểm tra mỗi vai trò chỉ xem được dữ liệu được phép. \n \n"
    }
  },
  "exam-q3d": {
    "en": {
      "title": "What can be deferred?",
      "html": "<h1 id=\"what-can-be-deferred\">What can be deferred?</h1>\n<p>Move <strong>SMS reminders</strong> to a later release. Staff can still book appointments without them. The team can spend that time fixing booking and verifying staff permissions before Week 6.</p>\n",
      "searchText": " What can be deferred? \n Move  SMS reminders  to a later release. Staff can still book appointments without them. The team can spend that time fixing booking and verifying staff permissions before Week 6. \n"
    },
    "vi": {
      "title": "Hạng mục nào có thể hoãn?",
      "html": "<h1 id=\"hạng-mục-nào-có-thể-hoãn\">Hạng mục nào có thể hoãn?</h1>\n<p>Chuyển <strong>nhắc lịch SMS</strong> sang bản sau. Nhân viên vẫn đặt lịch được. Nhóm có thể dành thời gian đó sửa lỗi đặt lịch và kiểm tra phân quyền trước tuần 6.</p>\n",
      "searchText": " Hạng mục nào có thể hoãn? \n Chuyển  nhắc lịch SMS  sang bản sau. Nhân viên vẫn đặt lịch được. Nhóm có thể dành thời gian đó sửa lỗi đặt lịch và kiểm tra phân quyền trước tuần 6. \n"
    }
  },
  "exam-q3e": {
    "en": {
      "title": "Two corrective actions",
      "html": "<h1 id=\"two-corrective-actions\">Two corrective actions</h1>\n<ol>\n<li><strong>Reassign relevant staff</strong> from reminders to fix and retest the booking defect.</li>\n<li><strong>Book an early Week 5 permissions review</strong> with the clinical lead. Confirm the role rules so testers can finish the access-control checks before release.</li>\n</ol>\n",
      "searchText": " Two corrective actions \n \n  Reassign relevant staff  from reminders to fix and retest the booking defect. \n  Book an early Week 5 permissions review  with the clinical lead. Confirm the role rules so testers can finish the access-control checks before release. \n \n"
    },
    "vi": {
      "title": "Hai biện pháp khắc phục",
      "html": "<h1 id=\"hai-biện-pháp-khắc-phục\">Hai biện pháp khắc phục</h1>\n<ol>\n<li><strong>Điều chuyển người có kỹ năng phù hợp</strong> từ phần nhắc lịch sang sửa lỗi đặt lịch và kiểm thử lại.</li>\n<li><strong>Hẹn duyệt quyền vào đầu tuần 5</strong> với trưởng bộ phận lâm sàng. Chốt quyền từng vai trò để nhóm hoàn tất kiểm thử trước khi phát hành.</li>\n</ol>\n",
      "searchText": " Hai biện pháp khắc phục \n \n  Điều chuyển người có kỹ năng phù hợp  từ phần nhắc lịch sang sửa lỗi đặt lịch và kiểm thử lại. \n  Hẹn duyệt quyền vào đầu tuần 5  với trưởng bộ phận lâm sàng. Chốt quyền từng vai trò để nhóm hoàn tất kiểm thử trước khi phát hành. \n \n"
    }
  },
  "exam-q3-earlier": {
    "en": {
      "title": "Earlier example: schedule shortfalls",
      "html": "<h1 id=\"earlier-example-schedule-shortfalls\">Earlier example: schedule shortfalls</h1>\n<p>At the end of Week 4, booking was <strong>65% against 100% planned</strong> and access control was <strong>40% against 80% planned</strong>. The shortfalls are <strong>35 and 40 percentage points</strong>. SMS reminders were on plan at 30%.</p>\n",
      "searchText": " Earlier example: schedule shortfalls \n At the end of Week 4, booking was  65% against 100% planned  and access control was  40% against 80% planned . The shortfalls are  35 and 40 percentage points . SMS reminders were on plan at 30%. \n"
    },
    "vi": {
      "title": "Ví dụ trước: thiếu hụt tiến độ",
      "html": "<h1 id=\"ví-dụ-trước-thiếu-hụt-tiến-độ\">Ví dụ trước: thiếu hụt tiến độ</h1>\n<p>Cuối tuần 4, đặt lịch đạt <strong>65% so với kế hoạch 100%</strong>, phân quyền đạt <strong>40% so với kế hoạch 80%</strong>. Mức thiếu hụt là <strong>35 và 40 điểm phần trăm</strong>. Nhắc lịch SMS đúng kế hoạch ở mức 30%.</p>\n",
      "searchText": " Ví dụ trước: thiếu hụt tiến độ \n Cuối tuần 4, đặt lịch đạt  65% so với kế hoạch 100% , phân quyền đạt  40% so với kế hoạch 80% . Mức thiếu hụt là  35 và 40 điểm phần trăm . Nhắc lịch SMS đúng kế hoạch ở mức 30%. \n"
    }
  },
  "exam-q4a": {
    "en": {
      "title": "Float in the original schedule",
      "html": "<h1 id=\"float-in-the-original-schedule\">Float in the original schedule</h1>\n<p><strong>Task B has 0 weeks of float.</strong> It finishes at Week 6 when D needs to start. <strong>Task C has 1 week of float.</strong> It finishes at Week 5 and can finish at Week 6 without moving D or the Week 9 finish. Use <strong>latest finish − earliest finish</strong>.</p>\n",
      "searchText": " Float in the original schedule \n  Task B has 0 weeks of float.  It finishes at Week 6 when D needs to start.  Task C has 1 week of float.  It finishes at Week 5 and can finish at Week 6 without moving D or the Week 9 finish. Use  latest finish − earliest finish . \n"
    },
    "vi": {
      "title": "Độ dự trữ trong lịch ban đầu",
      "html": "<h1 id=\"độ-dự-trữ-trong-lịch-ban-đầu\">Độ dự trữ trong lịch ban đầu</h1>\n<p><strong>B có độ dự trữ 0 tuần.</strong> B xong ở tuần 6, đúng lúc D cần bắt đầu. <strong>C có độ dự trữ 1 tuần.</strong> C có thể xong ở tuần 5 và lùi đến tuần 6 mà không dời D hay mốc kết thúc tuần 9. Dùng <strong>thời điểm kết thúc muộn nhất − sớm nhất</strong>.</p>\n",
      "searchText": " Độ dự trữ trong lịch ban đầu \n  B có độ dự trữ 0 tuần.  B xong ở tuần 6, đúng lúc D cần bắt đầu.  C có độ dự trữ 1 tuần.  C có thể xong ở tuần 5 và lùi đến tuần 6 mà không dời D hay mốc kết thúc tuần 9. Dùng  thời điểm kết thúc muộn nhất − sớm nhất . \n"
    }
  },
  "exam-q4b": {
    "en": {
      "title": "Calculate the new minimum duration",
      "html": "<h1 id=\"calculate-the-new-minimum-duration\">Calculate the new minimum duration</h1>\n<p>B now takes <strong>5 weeks</strong> and finishes at Week 7. C takes <strong>6 weeks</strong> and finishes at Week 8. D waits until Week 8, takes 2 weeks, and E takes 1 more. <strong>New finish: Week 11</strong>, two weeks later than the original Week 9.</p>\n",
      "searchText": " Calculate the new minimum duration \n B now takes  5 weeks  and finishes at Week 7. C takes  6 weeks  and finishes at Week 8. D waits until Week 8, takes 2 weeks, and E takes 1 more.  New finish: Week 11 , two weeks later than the original Week 9. \n"
    },
    "vi": {
      "title": "Tính thời lượng tối thiểu mới",
      "html": "<h1 id=\"tính-thời-lượng-tối-thiểu-mới\">Tính thời lượng tối thiểu mới</h1>\n<p>B mất <strong>5 tuần</strong>, xong ở tuần 7. C mất <strong>6 tuần</strong>, xong ở tuần 8. D đợi đến tuần 8, làm 2 tuần, rồi E mất thêm 1 tuần. <strong>Mốc kết thúc mới: tuần 11</strong>, chậm 2 tuần so với mốc cũ.</p>\n",
      "searchText": " Tính thời lượng tối thiểu mới \n B mất  5 tuần , xong ở tuần 7. C mất  6 tuần , xong ở tuần 8. D đợi đến tuần 8, làm 2 tuần, rồi E mất thêm 1 tuần.  Mốc kết thúc mới: tuần 11 , chậm 2 tuần so với mốc cũ. \n"
    }
  },
  "exam-q4c": {
    "en": {
      "title": "Which delay matters more?",
      "html": "<h1 id=\"which-delay-matters-more\">Which delay matters more?</h1>\n<p><strong>C has the greater impact.</strong> Its three-week delay consumes one week of float and delays the finish by two weeks. B’s one-week delay alone would move the finish by one week. With both delays, D waits for C and the new critical path is <strong>A → C → D → E</strong>, ending in Week 11.</p>\n",
      "searchText": " Which delay matters more? \n  C has the greater impact.  Its three-week delay consumes one week of float and delays the finish by two weeks. B’s one-week delay alone would move the finish by one week. With both delays, D waits for C and the new critical path is  A → C → D → E , ending in Week 11. \n"
    },
    "vi": {
      "title": "Độ trễ nào ảnh hưởng nhiều hơn?",
      "html": "<h1 id=\"độ-trễ-nào-ảnh-hưởng-nhiều-hơn\">Độ trễ nào ảnh hưởng nhiều hơn?</h1>\n<p><strong>C ảnh hưởng nhiều hơn.</strong> C trễ ba tuần, dùng hết một tuần dự trữ và làm dự án trễ hai tuần. Nếu chỉ B trễ một tuần, dự án trễ một tuần. Khi cả hai cùng trễ, D phải đợi C; đường găng mới là <strong>A → C → D → E</strong>, kết thúc ở tuần 11.</p>\n",
      "searchText": " Độ trễ nào ảnh hưởng nhiều hơn? \n  C ảnh hưởng nhiều hơn.  C trễ ba tuần, dùng hết một tuần dự trữ và làm dự án trễ hai tuần. Nếu chỉ B trễ một tuần, dự án trễ một tuần. Khi cả hai cùng trễ, D phải đợi C; đường găng mới là  A → C → D → E , kết thúc ở tuần 11. \n"
    }
  },
  "exam-q4d": {
    "en": {
      "title": "Two schedule-control actions",
      "html": "<h1 id=\"two-schedule-control-actions\">Two schedule-control actions</h1>\n<ol>\n<li>Bring forward the permission review for <strong>C</strong>, and prepare test cases ahead of approval. If C finishes at Week 7 as B does, the finish can move to Week 10.</li>\n<li>Track B and C’s forecast finish dates twice a week. Recalculate the critical path when estimates change and report the new finish date.</li>\n</ol>\n",
      "searchText": " Two schedule-control actions \n \n Bring forward the permission review for  C , and prepare test cases ahead of approval. If C finishes at Week 7 as B does, the finish can move to Week 10. \n Track B and C’s forecast finish dates twice a week. Recalculate the critical path when estimates change and report the new finish date. \n \n"
    },
    "vi": {
      "title": "Hai biện pháp kiểm soát tiến độ",
      "html": "<h1 id=\"hai-biện-pháp-kiểm-soát-tiến-độ\">Hai biện pháp kiểm soát tiến độ</h1>\n<ol>\n<li>Đẩy sớm buổi duyệt quyền của <strong>C</strong> và chuẩn bị bài kiểm thử trước khi duyệt. Nếu C xong ở tuần 7 như B, dự án có thể xong ở tuần 10.</li>\n<li>Kiểm tra ngày dự kiến xong của B và C hai lần mỗi tuần. Tính lại đường găng khi ước lượng đổi và thông báo mốc mới.</li>\n</ol>\n",
      "searchText": " Hai biện pháp kiểm soát tiến độ \n \n Đẩy sớm buổi duyệt quyền của  C  và chuẩn bị bài kiểm thử trước khi duyệt. Nếu C xong ở tuần 7 như B, dự án có thể xong ở tuần 10. \n Kiểm tra ngày dự kiến xong của B và C hai lần mỗi tuần. Tính lại đường găng khi ước lượng đổi và thông báo mốc mới. \n \n"
    }
  },
  "exam-q5a": {
    "en": {
      "title": "Three priorities for the public demo",
      "html": "<h1 id=\"three-priorities-for-the-public-demo\">Three priorities for the public demo</h1>\n<p>Prioritise <strong>staff sign-in and role-based access</strong>, <strong>appointment booking</strong>, and <strong>the clinician’s appointment view</strong>. With fictional data, show reception creating a booking, the assigned clinician seeing it, and each role staying within its permitted access.</p>\n",
      "searchText": " Three priorities for the public demo \n Prioritise  staff sign-in and role-based access ,  appointment booking , and  the clinician’s appointment view . With fictional data, show reception creating a booking, the assigned clinician seeing it, and each role staying within its permitted access. \n"
    },
    "vi": {
      "title": "Ba ưu tiên cho buổi demo công khai",
      "html": "<h1 id=\"ba-ưu-tiên-cho-buổi-demo-công-khai\">Ba ưu tiên cho buổi demo công khai</h1>\n<p>Ưu tiên <strong>đăng nhập và phân quyền nhân viên</strong>, <strong>đặt lịch</strong> và <strong>màn hình lịch hẹn của bác sĩ</strong>. Dùng dữ liệu giả để trình diễn lễ tân đặt lịch, bác sĩ được phân công thấy lịch hẹn và mỗi vai trò chỉ xem dữ liệu được phép.</p>\n",
      "searchText": " Ba ưu tiên cho buổi demo công khai \n Ưu tiên  đăng nhập và phân quyền nhân viên ,  đặt lịch  và  màn hình lịch hẹn của bác sĩ . Dùng dữ liệu giả để trình diễn lễ tân đặt lịch, bác sĩ được phân công thấy lịch hẹn và mỗi vai trò chỉ xem dữ liệu được phép. \n"
    }
  },
  "exam-q5b": {
    "en": {
      "title": "Justify the three priorities",
      "html": "<h1 id=\"justify-the-three-priorities\">Justify the three priorities</h1>\n<ul>\n<li><strong>Booking</strong> lets receptionists verify that they can reserve an available slot.</li>\n<li><strong>Clinician view</strong> shows that the same appointment reaches the assigned clinician’s schedule.</li>\n<li><strong>Role-based access</strong> lets clinical staff and managers confirm that accounts only see authorised information.</li>\n</ul>\n",
      "searchText": " Justify the three priorities \n \n  Booking  lets receptionists verify that they can reserve an available slot. \n  Clinician view  shows that the same appointment reaches the assigned clinician’s schedule. \n  Role-based access  lets clinical staff and managers confirm that accounts only see authorised information. \n \n"
    },
    "vi": {
      "title": "Giải thích ba ưu tiên",
      "html": "<h1 id=\"giải-thích-ba-ưu-tiên\">Giải thích ba ưu tiên</h1>\n<ul>\n<li><strong>Đặt lịch</strong> giúp lễ tân xác nhận có thể giữ một khung giờ còn trống.</li>\n<li><strong>Màn hình của bác sĩ</strong> cho thấy lượt đặt xuất hiện đúng lịch của bác sĩ được phân công.</li>\n<li><strong>Phân quyền</strong> giúp nhân viên và quản lý kiểm tra mỗi tài khoản chỉ thấy thông tin được phép.</li>\n</ul>\n",
      "searchText": " Giải thích ba ưu tiên \n \n  Đặt lịch  giúp lễ tân xác nhận có thể giữ một khung giờ còn trống. \n  Màn hình của bác sĩ  cho thấy lượt đặt xuất hiện đúng lịch của bác sĩ được phân công. \n  Phân quyền  giúp nhân viên và quản lý kiểm tra mỗi tài khoản chỉ thấy thông tin được phép. \n \n"
    }
  },
  "exam-q5c": {
    "en": {
      "title": "Choose two items to delay or simulate",
      "html": "<h1 id=\"choose-two-items-to-delay-or-simulate\">Choose two items to delay or simulate</h1>\n<p><strong>Simulate SMS reminders</strong> with a clearly labelled message preview for a fictional patient. <strong>Defer the reporting dashboard</strong> until after the demo. The core booking-to-clinician flow can run without them. Keep privacy and access controls in place.</p>\n",
      "searchText": " Choose two items to delay or simulate \n  Simulate SMS reminders  with a clearly labelled message preview for a fictional patient.  Defer the reporting dashboard  until after the demo. The core booking-to-clinician flow can run without them. Keep privacy and access controls in place. \n"
    },
    "vi": {
      "title": "Chọn hai hạng mục để hoãn hoặc mô phỏng",
      "html": "<h1 id=\"chọn-hai-hạng-mục-để-hoãn-hoặc-mô-phỏng\">Chọn hai hạng mục để hoãn hoặc mô phỏng</h1>\n<p><strong>Mô phỏng SMS</strong> bằng bản xem trước có nhãn rõ ràng và dữ liệu bệnh nhân giả. <strong>Hoãn bảng báo cáo</strong> đến sau demo. Quy trình từ đặt lịch tới bác sĩ vẫn chạy được. Duy trì quyền truy cập và bảo vệ dữ liệu.</p>\n",
      "searchText": " Chọn hai hạng mục để hoãn hoặc mô phỏng \n  Mô phỏng SMS  bằng bản xem trước có nhãn rõ ràng và dữ liệu bệnh nhân giả.  Hoãn bảng báo cáo  đến sau demo. Quy trình từ đặt lịch tới bác sĩ vẫn chạy được. Duy trì quyền truy cập và bảo vệ dữ liệu. \n"
    }
  },
  "exam-q5d": {
    "en": {
      "title": "Control the demo schedule",
      "html": "<h1 id=\"control-the-demo-schedule\">Control the demo schedule</h1>\n<ol>\n<li><strong>Rehearse two working days before the demo.</strong> Test booking, clinician view and role permissions end to end. Leave time to repair and retest.</li>\n<li><strong>Check essential work daily.</strong> Update expected finish dates and assign available staff to blockers threatening the rehearsal.</li>\n</ol>\n",
      "searchText": " Control the demo schedule \n \n  Rehearse two working days before the demo.  Test booking, clinician view and role permissions end to end. Leave time to repair and retest. \n  Check essential work daily.  Update expected finish dates and assign available staff to blockers threatening the rehearsal. \n \n"
    },
    "vi": {
      "title": "Kiểm soát lịch chuẩn bị demo",
      "html": "<h1 id=\"kiểm-soát-lịch-chuẩn-bị-demo\">Kiểm soát lịch chuẩn bị demo</h1>\n<ol>\n<li><strong>Diễn tập trước demo hai ngày làm việc.</strong> Kiểm tra từ đầu đến cuối chức năng đặt lịch, màn hình bác sĩ và quyền truy cập. Chừa thời gian sửa và kiểm thử lại.</li>\n<li><strong>Kiểm tra phần việc thiết yếu hằng ngày.</strong> Cập nhật ngày dự kiến xong và bố trí người xử lý trở ngại có thể làm trễ buổi diễn tập.</li>\n</ol>\n",
      "searchText": " Kiểm soát lịch chuẩn bị demo \n \n  Diễn tập trước demo hai ngày làm việc.  Kiểm tra từ đầu đến cuối chức năng đặt lịch, màn hình bác sĩ và quyền truy cập. Chừa thời gian sửa và kiểm thử lại. \n  Kiểm tra phần việc thiết yếu hằng ngày.  Cập nhật ngày dự kiến xong và bố trí người xử lý trở ngại có thể làm trễ buổi diễn tập. \n \n"
    }
  },
  "exam-q5e": {
    "en": {
      "title": "Communicate the revised demo scope",
      "html": "<h1 id=\"communicate-the-revised-demo-scope\">Communicate the revised demo scope</h1>\n<blockquote>\n<p>We will show a receptionist booking for a fictional patient and the assigned clinician seeing that appointment. We will use separate accounts to demonstrate the permissions for each role. SMS will be a labelled preview. Live messaging and management reports are planned for after the demo, giving the team time to verify the booking workflow and permissions.</p>\n</blockquote>\n",
      "searchText": " Communicate the revised demo scope \n \n We will show a receptionist booking for a fictional patient and the assigned clinician seeing that appointment. We will use separate accounts to demonstrate the permissions for each role. SMS will be a labelled preview. Live messaging and management reports are planned for after the demo, giving the team time to verify the booking workflow and permissions. \n \n"
    },
    "vi": {
      "title": "Thông báo phạm vi demo đã điều chỉnh",
      "html": "<h1 id=\"thông-báo-phạm-vi-demo-đã-điều-chỉnh\">Thông báo phạm vi demo đã điều chỉnh</h1>\n<blockquote>\n<p>Chúng tôi sẽ trình diễn lễ tân đặt lịch cho bệnh nhân giả và bác sĩ được phân công xem lịch hẹn đó. Hai vai trò dùng tài khoản riêng để thể hiện quyền truy cập. SMS chỉ là bản xem trước có nhãn. Gửi SMS thật và báo cáo quản lý được lên kế hoạch sau demo để nhóm có thời gian kiểm tra quy trình đặt lịch và phân quyền.</p>\n</blockquote>\n",
      "searchText": " Thông báo phạm vi demo đã điều chỉnh \n \n Chúng tôi sẽ trình diễn lễ tân đặt lịch cho bệnh nhân giả và bác sĩ được phân công xem lịch hẹn đó. Hai vai trò dùng tài khoản riêng để thể hiện quyền truy cập. SMS chỉ là bản xem trước có nhãn. Gửi SMS thật và báo cáo quản lý được lên kế hoạch sau demo để nhóm có thời gian kiểm tra quy trình đặt lịch và phân quyền. \n \n"
    }
  },
  "exam-quick-review": {
    "en": {
      "title": "Weeks 1–7 exam quick review",
      "html": "<h1 id=\"weeks-17-exam-quick-review\">Weeks 1–7 exam quick review</h1>\n<h3 id=\"exam-priorities\">Exam priorities</h3>\n<ol>\n<li><strong>Methodology:</strong> Choose an approach, give two scenario-based reasons, name one risk and one way to reduce it.</li>\n<li><strong>Critical path:</strong> Show dependencies, longest path or paths, and minimum duration.</li>\n<li><strong>Progress monitoring:</strong> Two signs, two likely causes, two priorities, one deferral, two corrective actions.</li>\n<li><strong>Float:</strong> Calculate original float, recompute the schedule after delays and give two actions.</li>\n<li><strong>Public demo:</strong> Choose three priorities, two deferrals or simulations, and two controls. Explain the scope to stakeholders. Keep privacy and access controls.</li>\n</ol>\n<h3 id=\"formula-sheet\">Formula sheet</h3>\n<ul>\n<li><strong>CPM:</strong> ES = max predecessor EF; EF = ES + duration; LF = min successor LS; LS = LF − duration; total float = LS − ES = LF − EF. Minimum duration = longest path. Delay = new duration − original duration.</li>\n<li><strong>Velocity:</strong> Sum points for stories meeting DoD. Average velocity = total Done points ÷ number of sprints. Sprints needed = round up (remaining points ÷ average velocity). Weeks = sprints × weeks per sprint. Capacity = full sprints available × velocity.</li>\n<li><strong>Burndown:</strong> Actual remaining = previous remainder − newly Done points when scope stays fixed. Ideal at day d = starting points × (1 − d ÷ total working days). If actual is above ideal, more work remains than planned. <a href=\"#lecture-w5-burndown-exercise\">Try the exercise</a>.</li>\n<li><strong>Other:</strong> Shortfall = planned % − actual % (percentage points). Risk score = likelihood × impact. Reduction % = (baseline − new value) ÷ baseline × 100. Basic COCOMO: effort = a × KLOC^b; duration = c × effort^d. ROI = (benefit − cost) ÷ cost × 100.</li>\n</ul>\n<p><img src=\"sources/critical-path-float.png\" alt=\"The path through B takes 8 weeks. Task C has one week of float.\"></p>\n<h3 id=\"week-by-week-recap\">Week-by-week recap</h3>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Week</th>\n<th>Key concepts</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><a href=\"#lecture-w1-project\">1</a></td>\n<td>Temporary project vs. ongoing operations; five process groups; PM competencies.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w2-initiation\">2</a></td>\n<td>Charter authorises; vision is the desired outcome; scope is what is included. Feasibility: technical, economic, operational, schedule and legal.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w3-overview\">3</a></td>\n<td>WBS and Gantt; critical path and float; estimate effort and prioritise risk.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w4-overview\">4</a></td>\n<td>User story, epic, INVEST, acceptance criteria, DoD and Planning Poker.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w5-overview\">5</a></td>\n<td>Burndown, MoSCoW, Five Whys, rolling wave planning.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w6-overview\">6</a></td>\n<td>Product Owner orders the backlog. Developers select sprint work. Review inspects the product; Retro improves the process.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w7-overview\">7</a></td>\n<td>Formal change control, backlog ordering in Scrum, mitigation, contingency and spikes.</td>\n</tr>\n</tbody></table></div>\n<p><strong>Power/interest:</strong> High/high → manage closely; high/low → keep satisfied; low/high → keep informed; low/low → monitor.</p>\n",
      "searchText": " Weeks 1–7 exam quick review \n Exam priorities \n \n  Methodology:  Choose an approach, give two scenario-based reasons, name one risk and one way to reduce it. \n  Critical path:  Show dependencies, longest path or paths, and minimum duration. \n  Progress monitoring:  Two signs, two likely causes, two priorities, one deferral, two corrective actions. \n  Float:  Calculate original float, recompute the schedule after delays and give two actions. \n  Public demo:  Choose three priorities, two deferrals or simulations, and two controls. Explain the scope to stakeholders. Keep privacy and access controls. \n \n Formula sheet \n \n  CPM:  ES = max predecessor EF; EF = ES + duration; LF = min successor LS; LS = LF − duration; total float = LS − ES = LF − EF. Minimum duration = longest path. Delay = new duration − original duration. \n  Velocity:  Sum points for stories meeting DoD. Average velocity = total Done points ÷ number of sprints. Sprints needed = round up (remaining points ÷ average velocity). Weeks = sprints × weeks per sprint. Capacity = full sprints available × velocity. \n  Burndown:  Actual remaining = previous remainder − newly Done points when scope stays fixed. Ideal at day d = starting points × (1 − d ÷ total working days). If actual is above ideal, more work remains than planned.  Try the exercise . \n  Other:  Shortfall = planned % − actual % (percentage points). Risk score = likelihood × impact. Reduction % = (baseline − new value) ÷ baseline × 100. Basic COCOMO: effort = a × KLOC^b; duration = c × effort^d. ROI = (benefit − cost) ÷ cost × 100. \n \n   \n Week-by-week recap \n  \n \n \n Week \n Key concepts \n \n \n  \n  1  \n Temporary project vs. ongoing operations; five process groups; PM competencies. \n \n \n  2  \n Charter authorises; vision is the desired outcome; scope is what is included. Feasibility: technical, economic, operational, schedule and legal. \n \n \n  3  \n WBS and Gantt; critical path and float; estimate effort and prioritise risk. \n \n \n  4  \n User story, epic, INVEST, acceptance criteria, DoD and Planning Poker. \n \n \n  5  \n Burndown, MoSCoW, Five Whys, rolling wave planning. \n \n \n  6  \n Product Owner orders the backlog. Developers select sprint work. Review inspects the product; Retro improves the process. \n \n \n  7  \n Formal change control, backlog ordering in Scrum, mitigation, contingency and spikes. \n \n   \n  Power/interest:  High/high → manage closely; high/low → keep satisfied; low/high → keep informed; low/low → monitor. \n"
    },
    "vi": {
      "title": "Ôn thi nhanh tuần 1–7",
      "html": "<h1 id=\"ôn-thi-nhanh-tuần-17\">Ôn thi nhanh tuần 1–7</h1>\n<h3 id=\"các-chủ-đề-ưu-tiên\">Các chủ đề ưu tiên</h3>\n<ol>\n<li><strong>Phương pháp:</strong> Chọn một cách làm, nêu hai lý do gắn với đề, một rủi ro và một cách giảm.</li>\n<li><strong>Đường găng:</strong> Chỉ ra phụ thuộc, một hoặc nhiều đường dài nhất và thời lượng tối thiểu.</li>\n<li><strong>Theo dõi tiến độ:</strong> Hai dấu hiệu, hai nguyên nhân có thể, hai ưu tiên, một mục hoãn và hai biện pháp khắc phục.</li>\n<li><strong>Độ dự trữ:</strong> Tính độ dự trữ ban đầu, tính lại lịch sau chậm trễ và nêu hai biện pháp.</li>\n<li><strong>Demo công khai:</strong> Chọn ba ưu tiên, hai mục hoãn hoặc mô phỏng và hai cách kiểm soát lịch. Giải thích phạm vi cho bên liên quan. Giữ quyền truy cập và bảo vệ dữ liệu.</li>\n</ol>\n<h3 id=\"bảng-công-thức\">Bảng công thức</h3>\n<ul>\n<li><strong>CPM:</strong> ES = EF lớn nhất của các công việc tiền nhiệm; EF = ES + thời lượng; LF = LS nhỏ nhất của công việc kế tiếp; LS = LF − thời lượng; độ dự trữ = LS − ES = LF − EF. Thời lượng tối thiểu = đường dài nhất. Độ trễ = thời lượng mới − thời lượng gốc.</li>\n<li><strong>Velocity:</strong> Cộng điểm các story đạt DoD. Velocity trung bình = tổng điểm Done ÷ số sprint. Sprint cần = làm tròn lên (điểm còn lại ÷ velocity trung bình). Số tuần = số sprint × số tuần mỗi sprint. Năng lực = số sprint trọn vẹn × velocity.</li>\n<li><strong>Burndown:</strong> Còn lại thực tế = điểm còn trước đó − điểm vừa Done khi phạm vi giữ nguyên. Còn lại lý tưởng ngày d = điểm ban đầu × (1 − d ÷ tổng ngày làm việc). Thực tế nằm trên đường lý tưởng nghĩa là còn nhiều việc hơn kế hoạch. <a href=\"#lecture-w5-burndown-exercise\">Làm bài tập</a>.</li>\n<li><strong>Khác:</strong> Thiếu hụt = % kế hoạch − % thực tế (điểm phần trăm). Điểm rủi ro = khả năng × tác động. % giảm = (mức gốc − mức mới) ÷ mức gốc × 100. COCOMO cơ bản: công sức = a × KLOC^b; thời lượng = c × công sức^d. ROI = (lợi ích − chi phí) ÷ chi phí × 100.</li>\n</ul>\n<p><img src=\"sources/critical-path-float.png\" alt=\"Đường qua B mất 8 tuần. C có độ dự trữ một tuần.\"></p>\n<h3 id=\"tóm-tắt-theo-tuần\">Tóm tắt theo tuần</h3>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Tuần</th>\n<th>Khái niệm chính</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><a href=\"#lecture-w1-project\">1</a></td>\n<td>Dự án có thời hạn và vận hành thường xuyên; năm nhóm quy trình; năng lực quản lý.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w2-initiation\">2</a></td>\n<td>Charter phê duyệt; tầm nhìn là đích; phạm vi là phần được làm. Khả thi về kỹ thuật, kinh tế, vận hành, tiến độ và pháp lý.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w3-overview\">3</a></td>\n<td>WBS, Gantt, đường găng, độ dự trữ; ước lượng và xếp hạng rủi ro.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w4-overview\">4</a></td>\n<td>User story, epic, INVEST, tiêu chí chấp nhận, DoD và Planning Poker.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w5-overview\">5</a></td>\n<td>Burndown, MoSCoW, Five Whys và lập kế hoạch cuốn chiếu.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w6-overview\">6</a></td>\n<td>Product Owner sắp backlog, Developers chọn việc sprint. Review xem sản phẩm; Retro cải thiện cách làm.</td>\n</tr>\n<tr>\n<td><a href=\"#lecture-w7-overview\">7</a></td>\n<td>Quy trình thay đổi chính thức, xếp backlog trong Scrum, giảm thiểu, dự phòng và spike.</td>\n</tr>\n</tbody></table></div>\n<p><strong>Quyền lực/mức quan tâm:</strong> Cao/cao → quản lý sát; cao/thấp → giữ hài lòng; thấp/cao → cập nhật thường xuyên; thấp/thấp → theo dõi.</p>\n",
      "searchText": " Ôn thi nhanh tuần 1–7 \n Các chủ đề ưu tiên \n \n  Phương pháp:  Chọn một cách làm, nêu hai lý do gắn với đề, một rủi ro và một cách giảm. \n  Đường găng:  Chỉ ra phụ thuộc, một hoặc nhiều đường dài nhất và thời lượng tối thiểu. \n  Theo dõi tiến độ:  Hai dấu hiệu, hai nguyên nhân có thể, hai ưu tiên, một mục hoãn và hai biện pháp khắc phục. \n  Độ dự trữ:  Tính độ dự trữ ban đầu, tính lại lịch sau chậm trễ và nêu hai biện pháp. \n  Demo công khai:  Chọn ba ưu tiên, hai mục hoãn hoặc mô phỏng và hai cách kiểm soát lịch. Giải thích phạm vi cho bên liên quan. Giữ quyền truy cập và bảo vệ dữ liệu. \n \n Bảng công thức \n \n  CPM:  ES = EF lớn nhất của các công việc tiền nhiệm; EF = ES + thời lượng; LF = LS nhỏ nhất của công việc kế tiếp; LS = LF − thời lượng; độ dự trữ = LS − ES = LF − EF. Thời lượng tối thiểu = đường dài nhất. Độ trễ = thời lượng mới − thời lượng gốc. \n  Velocity:  Cộng điểm các story đạt DoD. Velocity trung bình = tổng điểm Done ÷ số sprint. Sprint cần = làm tròn lên (điểm còn lại ÷ velocity trung bình). Số tuần = số sprint × số tuần mỗi sprint. Năng lực = số sprint trọn vẹn × velocity. \n  Burndown:  Còn lại thực tế = điểm còn trước đó − điểm vừa Done khi phạm vi giữ nguyên. Còn lại lý tưởng ngày d = điểm ban đầu × (1 − d ÷ tổng ngày làm việc). Thực tế nằm trên đường lý tưởng nghĩa là còn nhiều việc hơn kế hoạch.  Làm bài tập . \n  Khác:  Thiếu hụt = % kế hoạch − % thực tế (điểm phần trăm). Điểm rủi ro = khả năng × tác động. % giảm = (mức gốc − mức mới) ÷ mức gốc × 100. COCOMO cơ bản: công sức = a × KLOC^b; thời lượng = c × công sức^d. ROI = (lợi ích − chi phí) ÷ chi phí × 100. \n \n   \n Tóm tắt theo tuần \n  \n \n \n Tuần \n Khái niệm chính \n \n \n  \n  1  \n Dự án có thời hạn và vận hành thường xuyên; năm nhóm quy trình; năng lực quản lý. \n \n \n  2  \n Charter phê duyệt; tầm nhìn là đích; phạm vi là phần được làm. Khả thi về kỹ thuật, kinh tế, vận hành, tiến độ và pháp lý. \n \n \n  3  \n WBS, Gantt, đường găng, độ dự trữ; ước lượng và xếp hạng rủi ro. \n \n \n  4  \n User story, epic, INVEST, tiêu chí chấp nhận, DoD và Planning Poker. \n \n \n  5  \n Burndown, MoSCoW, Five Whys và lập kế hoạch cuốn chiếu. \n \n \n  6  \n Product Owner sắp backlog, Developers chọn việc sprint. Review xem sản phẩm; Retro cải thiện cách làm. \n \n \n  7  \n Quy trình thay đổi chính thức, xếp backlog trong Scrum, giảm thiểu, dự phòng và spike. \n \n   \n  Quyền lực/mức quan tâm:  Cao/cao → quản lý sát; cao/thấp → giữ hài lòng; thấp/cao → cập nhật thường xuyên; thấp/thấp → theo dõi. \n"
    }
  },
  "lecture-w1-project": {
    "en": {
      "title": "What is a project?",
      "html": "<h1 id=\"what-is-a-project\">What is a project?</h1>\n<p>A project is a <strong>temporary endeavour that creates a unique product, service or result</strong>. Building an online store has a defined start and finish and produces an application for the retailer. The team hands over the app at the end of the project. The retailer can keep using it for years.</p>\n",
      "searchText": " What is a project? \n A project is a  temporary endeavour that creates a unique product, service or result . Building an online store has a defined start and finish and produces an application for the retailer. The team hands over the app at the end of the project. The retailer can keep using it for years. \n"
    },
    "vi": {
      "title": "Dự án là gì?",
      "html": "<h1 id=\"dự-án-là-gì\">Dự án là gì?</h1>\n<p>Dự án là <strong>nỗ lực có thời hạn để tạo ra một sản phẩm, dịch vụ hoặc kết quả riêng biệt</strong>. Việc xây cửa hàng trực tuyến có điểm bắt đầu, kết thúc và tạo ứng dụng cho nhà bán lẻ. Nhóm bàn giao ứng dụng khi kết thúc dự án. Nhà bán lẻ có thể tiếp tục dùng nhiều năm.</p>\n",
      "searchText": " Dự án là gì? \n Dự án là  nỗ lực có thời hạn để tạo ra một sản phẩm, dịch vụ hoặc kết quả riêng biệt . Việc xây cửa hàng trực tuyến có điểm bắt đầu, kết thúc và tạo ứng dụng cho nhà bán lẻ. Nhóm bàn giao ứng dụng khi kết thúc dự án. Nhà bán lẻ có thể tiếp tục dùng nhiều năm. \n"
    }
  },
  "lecture-w1-project-causes": {
    "en": {
      "title": "Why start a project?",
      "html": "<h1 id=\"why-start-a-project\">Why start a project?</h1>\n<p>Organisations start projects to <strong>meet regulations</strong>, <strong>satisfy stakeholder needs</strong>, <strong>put a business or technology strategy into action</strong>, or <strong>create, improve or fix a product, process or service</strong>. Examples: add accessible transcripts, offer online booking, expand sales online, or fix duplicate reservations.</p>\n",
      "searchText": " Why start a project? \n Organisations start projects to  meet regulations ,  satisfy stakeholder needs ,  put a business or technology strategy into action , or  create, improve or fix a product, process or service . Examples: add accessible transcripts, offer online booking, expand sales online, or fix duplicate reservations. \n"
    },
    "vi": {
      "title": "Vì sao bắt đầu dự án?",
      "html": "<h1 id=\"vì-sao-bắt-đầu-dự-án\">Vì sao bắt đầu dự án?</h1>\n<p>Tổ chức khởi động dự án để <strong>đáp ứng quy định</strong>, <strong>đáp ứng nhu cầu bên liên quan</strong>, <strong>triển khai chiến lược kinh doanh hoặc công nghệ</strong>, hoặc <strong>tạo, cải thiện hay sửa sản phẩm, quy trình hoặc dịch vụ</strong>. Ví dụ: thêm bản chép lời, mở đặt lịch trực tuyến, mở rộng bán hàng online hoặc sửa lỗi đặt trùng.</p>\n",
      "searchText": " Vì sao bắt đầu dự án? \n Tổ chức khởi động dự án để  đáp ứng quy định ,  đáp ứng nhu cầu bên liên quan ,  triển khai chiến lược kinh doanh hoặc công nghệ , hoặc  tạo, cải thiện hay sửa sản phẩm, quy trình hoặc dịch vụ . Ví dụ: thêm bản chép lời, mở đặt lịch trực tuyến, mở rộng bán hàng online hoặc sửa lỗi đặt trùng. \n"
    }
  },
  "lecture-w1-project-management": {
    "en": {
      "title": "What is project management?",
      "html": "<h1 id=\"what-is-project-management\">What is project management?</h1>\n<p>Project management applies <strong>knowledge, skills, tools and techniques</strong> to meet project requirements. For a clinic booking system, the manager plans development and testing, coordinates staff feedback and tracks whether the work meets the agreed requirements.</p>\n",
      "searchText": " What is project management? \n Project management applies  knowledge, skills, tools and techniques  to meet project requirements. For a clinic booking system, the manager plans development and testing, coordinates staff feedback and tracks whether the work meets the agreed requirements. \n"
    },
    "vi": {
      "title": "Quản lý dự án là gì?",
      "html": "<h1 id=\"quản-lý-dự-án-là-gì\">Quản lý dự án là gì?</h1>\n<p>Quản lý dự án áp dụng <strong>kiến thức, kỹ năng, công cụ và kỹ thuật</strong> để đáp ứng yêu cầu dự án. Với hệ thống đặt lịch, quản lý dự án lập kế hoạch xây dựng và kiểm thử, điều phối phản hồi của nhân viên và theo dõi việc đáp ứng yêu cầu đã thống nhất.</p>\n",
      "searchText": " Quản lý dự án là gì? \n Quản lý dự án áp dụng  kiến thức, kỹ năng, công cụ và kỹ thuật  để đáp ứng yêu cầu dự án. Với hệ thống đặt lịch, quản lý dự án lập kế hoạch xây dựng và kiểm thử, điều phối phản hồi của nhân viên và theo dõi việc đáp ứng yêu cầu đã thống nhất. \n"
    }
  },
  "lecture-w1-success-criteria": {
    "en": {
      "title": "Project and project management success",
      "html": "<h1 id=\"project-and-project-management-success\">Project and project management success</h1>\n<p>Assess the delivered project against <strong>time, cost, scope and quality</strong>. For example, check the date, budget, agreed booking features and protection against double-booking. Also assess <strong>how the work was managed</strong>: did the team estimate the schedule and cost impact before approving video consultation?</p>\n",
      "searchText": " Project and project management success \n Assess the delivered project against  time, cost, scope and quality . For example, check the date, budget, agreed booking features and protection against double-booking. Also assess  how the work was managed : did the team estimate the schedule and cost impact before approving video consultation? \n"
    },
    "vi": {
      "title": "Thành công của dự án và công tác quản lý",
      "html": "<h1 id=\"thành-công-của-dự-án-và-công-tác-quản-lý\">Thành công của dự án và công tác quản lý</h1>\n<p>Đánh giá kết quả bàn giao theo <strong>thời gian, chi phí, phạm vi và chất lượng</strong>. Ví dụ, kiểm tra hạn bàn giao, ngân sách, các chức năng đặt lịch đã cam kết và khả năng ngăn đặt trùng. Cũng đánh giá <strong>cách quản lý công việc</strong>: nhóm có đánh giá tác động lên thời gian và chi phí trước khi duyệt tư vấn video không?</p>\n",
      "searchText": " Thành công của dự án và công tác quản lý \n Đánh giá kết quả bàn giao theo  thời gian, chi phí, phạm vi và chất lượng . Ví dụ, kiểm tra hạn bàn giao, ngân sách, các chức năng đặt lịch đã cam kết và khả năng ngăn đặt trùng. Cũng đánh giá  cách quản lý công việc : nhóm có đánh giá tác động lên thời gian và chi phí trước khi duyệt tư vấn video không? \n"
    }
  },
  "lecture-w1-software-challenges": {
    "en": {
      "title": "Why software projects are challenging",
      "html": "<h1 id=\"why-software-projects-are-challenging\">Why software projects are challenging</h1>\n<ul>\n<li><strong>Intangibility:</strong> Demo and test a working feature to see progress.</li>\n<li><strong>Uniqueness:</strong> Two booking systems can have different users and rules, so their estimates can differ.</li>\n<li><strong>Process variability:</strong> Choose a process that fits the requirements. When staff are uncertain, deliver and review one small feature first.</li>\n</ul>\n",
      "searchText": " Why software projects are challenging \n \n  Intangibility:  Demo and test a working feature to see progress. \n  Uniqueness:  Two booking systems can have different users and rules, so their estimates can differ. \n  Process variability:  Choose a process that fits the requirements. When staff are uncertain, deliver and review one small feature first. \n \n"
    },
    "vi": {
      "title": "Vì sao dự án phần mềm khó quản lý?",
      "html": "<h1 id=\"vì-sao-dự-án-phần-mềm-khó-quản-lý\">Vì sao dự án phần mềm khó quản lý?</h1>\n<ul>\n<li><strong>Tính vô hình:</strong> Demo và kiểm thử tính năng chạy được để thấy tiến độ.</li>\n<li><strong>Tính riêng biệt:</strong> Hai hệ thống đặt lịch có thể khác người dùng và quy tắc, nên ước lượng cũng khác.</li>\n<li><strong>Quy trình thay đổi theo dự án:</strong> Chọn cách làm phù hợp với yêu cầu. Nếu nhân viên chưa chắc quy trình, hãy làm một phần nhỏ rồi cùng xem lại.</li>\n</ul>\n",
      "searchText": " Vì sao dự án phần mềm khó quản lý? \n \n  Tính vô hình:  Demo và kiểm thử tính năng chạy được để thấy tiến độ. \n  Tính riêng biệt:  Hai hệ thống đặt lịch có thể khác người dùng và quy tắc, nên ước lượng cũng khác. \n  Quy trình thay đổi theo dự án:  Chọn cách làm phù hợp với yêu cầu. Nếu nhân viên chưa chắc quy trình, hãy làm một phần nhỏ rồi cùng xem lại. \n \n"
    }
  },
  "lecture-w1-pm-competencies": {
    "en": {
      "title": "Project manager competencies",
      "html": "<h1 id=\"project-manager-competencies\">Project manager competencies</h1>\n<p><strong>Technical project management</strong> covers scope, time, cost and risks. <strong>Leadership</strong> helps staff and developers work together. <strong>Strategic and business management</strong> connects the work to business goals, such as reducing the need to call a clinic to make appointments.</p>\n",
      "searchText": " Project manager competencies \n  Technical project management  covers scope, time, cost and risks.  Leadership  helps staff and developers work together.  Strategic and business management  connects the work to business goals, such as reducing the need to call a clinic to make appointments. \n"
    },
    "vi": {
      "title": "Năng lực quản lý dự án",
      "html": "<h1 id=\"năng-lực-quản-lý-dự-án\">Năng lực quản lý dự án</h1>\n<p><strong>Quản lý dự án về kỹ thuật</strong> bao gồm phạm vi, thời gian, chi phí và rủi ro. <strong>Lãnh đạo</strong> giúp nhân viên và lập trình viên phối hợp. <strong>Quản lý chiến lược và kinh doanh</strong> gắn dự án với mục tiêu, ví dụ giảm số lần bệnh nhân phải gọi điện đặt lịch.</p>\n",
      "searchText": " Năng lực quản lý dự án \n  Quản lý dự án về kỹ thuật  bao gồm phạm vi, thời gian, chi phí và rủi ro.  Lãnh đạo  giúp nhân viên và lập trình viên phối hợp.  Quản lý chiến lược và kinh doanh  gắn dự án với mục tiêu, ví dụ giảm số lần bệnh nhân phải gọi điện đặt lịch. \n"
    }
  },
  "lecture-w1-process-groups": {
    "en": {
      "title": "Five project management process groups",
      "html": "<h1 id=\"five-project-management-process-groups\">Five project management process groups</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Group</th>\n<th>Clinic example</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Initiating</td>\n<td>Confirm the need and authorise through the charter.</td>\n</tr>\n<tr>\n<td>Planning</td>\n<td>Break down and schedule development and testing.</td>\n</tr>\n<tr>\n<td>Executing</td>\n<td>Build and test the booking feature.</td>\n</tr>\n<tr>\n<td>Monitoring and Controlling</td>\n<td>Compare actual progress with the plan and act on delays.</td>\n</tr>\n<tr>\n<td>Closing</td>\n<td>Obtain acceptance, hand over the system and record lessons learned.</td>\n</tr>\n</tbody></table></div>\n<p>Executing and monitoring can happen at the same time.</p>\n",
      "searchText": " Five project management process groups \n  \n \n \n Group \n Clinic example \n \n \n  \n Initiating \n Confirm the need and authorise through the charter. \n \n \n Planning \n Break down and schedule development and testing. \n \n \n Executing \n Build and test the booking feature. \n \n \n Monitoring and Controlling \n Compare actual progress with the plan and act on delays. \n \n \n Closing \n Obtain acceptance, hand over the system and record lessons learned. \n \n   \n Executing and monitoring can happen at the same time. \n"
    },
    "vi": {
      "title": "Năm nhóm quy trình quản lý dự án",
      "html": "<h1 id=\"năm-nhóm-quy-trình-quản-lý-dự-án\">Năm nhóm quy trình quản lý dự án</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Nhóm</th>\n<th>Ví dụ ở phòng khám</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Khởi tạo (Initiating)</td>\n<td>Xác nhận nhu cầu và phê duyệt bằng project charter.</td>\n</tr>\n<tr>\n<td>Lập kế hoạch (Planning)</td>\n<td>Chia nhỏ và lên lịch xây dựng, kiểm thử.</td>\n</tr>\n<tr>\n<td>Thực hiện (Executing)</td>\n<td>Xây và thử chức năng đặt lịch.</td>\n</tr>\n<tr>\n<td>Giám sát và kiểm soát</td>\n<td>So sánh tiến độ thực với kế hoạch và xử lý chậm trễ.</td>\n</tr>\n<tr>\n<td>Kết thúc (Closing)</td>\n<td>Nghiệm thu, bàn giao và ghi lại bài học.</td>\n</tr>\n</tbody></table></div>\n<p>Thực hiện và giám sát có thể diễn ra đồng thời.</p>\n",
      "searchText": " Năm nhóm quy trình quản lý dự án \n  \n \n \n Nhóm \n Ví dụ ở phòng khám \n \n \n  \n Khởi tạo (Initiating) \n Xác nhận nhu cầu và phê duyệt bằng project charter. \n \n \n Lập kế hoạch (Planning) \n Chia nhỏ và lên lịch xây dựng, kiểm thử. \n \n \n Thực hiện (Executing) \n Xây và thử chức năng đặt lịch. \n \n \n Giám sát và kiểm soát \n So sánh tiến độ thực với kế hoạch và xử lý chậm trễ. \n \n \n Kết thúc (Closing) \n Nghiệm thu, bàn giao và ghi lại bài học. \n \n   \n Thực hiện và giám sát có thể diễn ra đồng thời. \n"
    }
  },
  "lecture-w1-traditional-agile": {
    "en": {
      "title": "Traditional vs. Agile",
      "html": "<h1 id=\"traditional-vs-agile\">Traditional vs. Agile</h1>\n<p><strong>Traditional:</strong> Define most requirements upfront and plan design, development and testing in stages. It suits stable requirements.</p>\n<p><strong>Agile:</strong> Build small working parts, review them regularly with users and adapt the backlog based on feedback. It suits a clinic workflow that staff are still defining.</p>\n",
      "searchText": " Traditional vs. Agile \n  Traditional:  Define most requirements upfront and plan design, development and testing in stages. It suits stable requirements. \n  Agile:  Build small working parts, review them regularly with users and adapt the backlog based on feedback. It suits a clinic workflow that staff are still defining. \n"
    },
    "vi": {
      "title": "Traditional và Agile",
      "html": "<h1 id=\"traditional-và-agile\">Traditional và Agile</h1>\n<p><strong>Traditional:</strong> Xác định phần lớn yêu cầu từ đầu và lên kế hoạch thiết kế, lập trình, kiểm thử theo giai đoạn. Phù hợp khi yêu cầu ổn định.</p>\n<p><strong>Agile:</strong> Làm từng phần nhỏ chạy được, thường xuyên cho người dùng xem và điều chỉnh backlog theo phản hồi. Phù hợp khi nhân viên vẫn đang làm rõ quy trình phòng khám.</p>\n",
      "searchText": " Traditional và Agile \n  Traditional:  Xác định phần lớn yêu cầu từ đầu và lên kế hoạch thiết kế, lập trình, kiểm thử theo giai đoạn. Phù hợp khi yêu cầu ổn định. \n  Agile:  Làm từng phần nhỏ chạy được, thường xuyên cho người dùng xem và điều chỉnh backlog theo phản hồi. Phù hợp khi nhân viên vẫn đang làm rõ quy trình phòng khám. \n"
    }
  },
  "lecture-w2-initiation": {
    "en": {
      "title": "Project initiation",
      "html": "<h1 id=\"project-initiation\">Project initiation</h1>\n<p>Initiation defines a project at a high level and obtains formal permission to proceed.</p>\n<ol>\n<li>State the goal: patients can book online.</li>\n<li>Identify stakeholders: patients, receptionists, doctors and the director.</li>\n<li>Prepare a project charter covering scope, deliverables and responsibilities.</li>\n<li>Assess feasibility: integration, cost and staff adoption.</li>\n<li>Obtain sponsor authorisation.</li>\n</ol>\n",
      "searchText": " Project initiation \n Initiation defines a project at a high level and obtains formal permission to proceed. \n \n State the goal: patients can book online. \n Identify stakeholders: patients, receptionists, doctors and the director. \n Prepare a project charter covering scope, deliverables and responsibilities. \n Assess feasibility: integration, cost and staff adoption. \n Obtain sponsor authorisation. \n \n"
    },
    "vi": {
      "title": "Khởi tạo dự án",
      "html": "<h1 id=\"khởi-tạo-dự-án\">Khởi tạo dự án</h1>\n<p>Khởi tạo là xác định dự án ở mức tổng quát và xin phê duyệt chính thức.</p>\n<ol>\n<li>Nêu mục tiêu: bệnh nhân đặt lịch trực tuyến.</li>\n<li>Xác định bên liên quan: bệnh nhân, lễ tân, bác sĩ và giám đốc.</li>\n<li>Soạn project charter nêu phạm vi, kết quả bàn giao và trách nhiệm.</li>\n<li>Đánh giá khả thi: tích hợp, chi phí và khả năng nhân viên tiếp nhận.</li>\n<li>Xin nhà tài trợ dự án phê duyệt.</li>\n</ol>\n",
      "searchText": " Khởi tạo dự án \n Khởi tạo là xác định dự án ở mức tổng quát và xin phê duyệt chính thức. \n \n Nêu mục tiêu: bệnh nhân đặt lịch trực tuyến. \n Xác định bên liên quan: bệnh nhân, lễ tân, bác sĩ và giám đốc. \n Soạn project charter nêu phạm vi, kết quả bàn giao và trách nhiệm. \n Đánh giá khả thi: tích hợp, chi phí và khả năng nhân viên tiếp nhận. \n Xin nhà tài trợ dự án phê duyệt. \n \n"
    }
  },
  "lecture-w2-vision-scope": {
    "en": {
      "title": "Vision and scope",
      "html": "<h1 id=\"vision-and-scope\">Vision and scope</h1>\n<p>A <strong>Vision &amp; Scope document</strong> explains the business need and what the product should achieve. <strong>Vision</strong> is the desired long-term outcome: patients manage appointments online. <strong>Scope</strong> defines the current boundary: Release 1 lets patients view slots and book. Rescheduling and cancellation are planned for later.</p>\n",
      "searchText": " Vision and scope \n A  Vision   Scope document  explains the business need and what the product should achieve.  Vision  is the desired long-term outcome: patients manage appointments online.  Scope  defines the current boundary: Release 1 lets patients view slots and book. Rescheduling and cancellation are planned for later. \n"
    },
    "vi": {
      "title": "Tầm nhìn và phạm vi",
      "html": "<h1 id=\"tầm-nhìn-và-phạm-vi\">Tầm nhìn và phạm vi</h1>\n<p>Tài liệu <strong>Vision &amp; Scope</strong> nêu nhu cầu nghiệp vụ và kết quả mong muốn. <strong>Tầm nhìn</strong> là đích dài hạn: bệnh nhân tự quản lý lịch hẹn trực tuyến. <strong>Phạm vi</strong> xác định ranh giới hiện tại: bản 1 cho xem khung giờ và đặt lịch. Đổi và huỷ lịch để cho bản sau.</p>\n",
      "searchText": " Tầm nhìn và phạm vi \n Tài liệu  Vision   Scope  nêu nhu cầu nghiệp vụ và kết quả mong muốn.  Tầm nhìn  là đích dài hạn: bệnh nhân tự quản lý lịch hẹn trực tuyến.  Phạm vi  xác định ranh giới hiện tại: bản 1 cho xem khung giờ và đặt lịch. Đổi và huỷ lịch để cho bản sau. \n"
    }
  },
  "lecture-w2-background-opportunity": {
    "en": {
      "title": "Background and business opportunity",
      "html": "<h1 id=\"background-and-business-opportunity\">Background and business opportunity</h1>\n<p><strong>Background</strong> describes the current situation. Patients call the clinic; receptionists manually check and record appointments, and busy phone lines can cause waits.</p>\n<p><strong>Business opportunity</strong> describes the potential improvement. Let patients view slots and book online to reduce waiting and routine calls.</p>\n",
      "searchText": " Background and business opportunity \n  Background  describes the current situation. Patients call the clinic; receptionists manually check and record appointments, and busy phone lines can cause waits. \n  Business opportunity  describes the potential improvement. Let patients view slots and book online to reduce waiting and routine calls. \n"
    },
    "vi": {
      "title": "Bối cảnh và cơ hội nghiệp vụ",
      "html": "<h1 id=\"bối-cảnh-và-cơ-hội-nghiệp-vụ\">Bối cảnh và cơ hội nghiệp vụ</h1>\n<p><strong>Bối cảnh</strong> mô tả hiện trạng. Bệnh nhân gọi phòng khám; lễ tân kiểm tra và ghi lịch thủ công. Khi đường dây bận, bệnh nhân phải chờ.</p>\n<p><strong>Cơ hội nghiệp vụ</strong> nêu điều có thể cải thiện. Cho bệnh nhân xem khung giờ và đặt trực tuyến để giảm thời gian chờ và số cuộc gọi thông thường.</p>\n",
      "searchText": " Bối cảnh và cơ hội nghiệp vụ \n  Bối cảnh  mô tả hiện trạng. Bệnh nhân gọi phòng khám; lễ tân kiểm tra và ghi lịch thủ công. Khi đường dây bận, bệnh nhân phải chờ. \n  Cơ hội nghiệp vụ  nêu điều có thể cải thiện. Cho bệnh nhân xem khung giờ và đặt trực tuyến để giảm thời gian chờ và số cuộc gọi thông thường. \n"
    }
  },
  "lecture-w2-objectives-metrics": {
    "en": {
      "title": "Business objectives and success criteria",
      "html": "<h1 id=\"business-objectives-and-success-criteria\">Business objectives and success criteria</h1>\n<p><strong>Objective:</strong> Reduce booking calls by <strong>30% within three months</strong> of launch. <strong>Metric:</strong> Average booking calls per week. <strong>Baseline:</strong> 100 calls per week. <strong>Success criterion:</strong> At the end of month 3, the average is <strong>70 or fewer</strong>. The metric says what to measure; the criterion sets the passing threshold.</p>\n",
      "searchText": " Business objectives and success criteria \n  Objective:  Reduce booking calls by  30% within three months  of launch.  Metric:  Average booking calls per week.  Baseline:  100 calls per week.  Success criterion:  At the end of month 3, the average is  70 or fewer . The metric says what to measure; the criterion sets the passing threshold. \n"
    },
    "vi": {
      "title": "Mục tiêu nghiệp vụ và tiêu chí thành công",
      "html": "<h1 id=\"mục-tiêu-nghiệp-vụ-và-tiêu-chí-thành-công\">Mục tiêu nghiệp vụ và tiêu chí thành công</h1>\n<p><strong>Mục tiêu:</strong> Giảm cuộc gọi đặt lịch <strong>30% trong ba tháng</strong> sau triển khai. <strong>Chỉ số:</strong> Số cuộc gọi đặt lịch trung bình mỗi tuần. <strong>Mức ban đầu:</strong> 100 cuộc/tuần. <strong>Tiêu chí thành công:</strong> Cuối tháng thứ ba, trung bình còn <strong>70 cuộc hoặc ít hơn</strong>. Chỉ số xác định thứ cần đo; tiêu chí xác định ngưỡng đạt.</p>\n",
      "searchText": " Mục tiêu nghiệp vụ và tiêu chí thành công \n  Mục tiêu:  Giảm cuộc gọi đặt lịch  30% trong ba tháng  sau triển khai.  Chỉ số:  Số cuộc gọi đặt lịch trung bình mỗi tuần.  Mức ban đầu:  100 cuộc/tuần.  Tiêu chí thành công:  Cuối tháng thứ ba, trung bình còn  70 cuộc hoặc ít hơn . Chỉ số xác định thứ cần đo; tiêu chí xác định ngưỡng đạt. \n"
    }
  },
  "lecture-w2-assumptions-dependencies-risks": {
    "en": {
      "title": "Assumptions, dependencies and risks",
      "html": "<h1 id=\"assumptions-dependencies-and-risks\">Assumptions, dependencies and risks</h1>\n<ul>\n<li><strong>Assumption:</strong> Doctors will make slots available online each week. The plan treats this as true until confirmed.</li>\n<li><strong>Dependency:</strong> The site needs live slot information from the existing appointment system.</li>\n<li><strong>Business risk:</strong> Patients may keep calling and the clinic may miss the 30% call-reduction target.</li>\n</ul>\n",
      "searchText": " Assumptions, dependencies and risks \n \n  Assumption:  Doctors will make slots available online each week. The plan treats this as true until confirmed. \n  Dependency:  The site needs live slot information from the existing appointment system. \n  Business risk:  Patients may keep calling and the clinic may miss the 30% call-reduction target. \n \n"
    },
    "vi": {
      "title": "Giả định, phụ thuộc và rủi ro",
      "html": "<h1 id=\"giả-định-phụ-thuộc-và-rủi-ro\">Giả định, phụ thuộc và rủi ro</h1>\n<ul>\n<li><strong>Giả định:</strong> Bác sĩ sẽ dành khung giờ đặt online mỗi tuần. Kế hoạch tạm coi điều này là đúng trong khi chờ xác nhận.</li>\n<li><strong>Phụ thuộc:</strong> Website cần dữ liệu khung giờ cập nhật từ hệ thống đặt lịch hiện tại.</li>\n<li><strong>Rủi ro nghiệp vụ:</strong> Bệnh nhân có thể tiếp tục gọi điện, khiến phòng khám không đạt mục tiêu giảm 30% cuộc gọi.</li>\n</ul>\n",
      "searchText": " Giả định, phụ thuộc và rủi ro \n \n  Giả định:  Bác sĩ sẽ dành khung giờ đặt online mỗi tuần. Kế hoạch tạm coi điều này là đúng trong khi chờ xác nhận. \n  Phụ thuộc:  Website cần dữ liệu khung giờ cập nhật từ hệ thống đặt lịch hiện tại. \n  Rủi ro nghiệp vụ:  Bệnh nhân có thể tiếp tục gọi điện, khiến phòng khám không đạt mục tiêu giảm 30% cuộc gọi. \n \n"
    }
  },
  "lecture-w2-vision-statement": {
    "en": {
      "title": "Write a vision statement",
      "html": "<h1 id=\"write-a-vision-statement\">Write a vision statement</h1>\n<p>Use <strong>For → Who → The → Is → That → Unlike → Our product</strong>.</p>\n<blockquote>\n<p>For clinic patients who want to book without waiting on the phone, the Clinic Online Booking System is a web service that lets patients find and reserve available slots. Unlike booking by phone, it can be used outside the clinic’s opening hours.</p>\n</blockquote>\n",
      "searchText": " Write a vision statement \n Use  For → Who → The → Is → That → Unlike → Our product . \n \n For clinic patients who want to book without waiting on the phone, the Clinic Online Booking System is a web service that lets patients find and reserve available slots. Unlike booking by phone, it can be used outside the clinic’s opening hours. \n \n"
    },
    "vi": {
      "title": "Viết tuyên bố tầm nhìn",
      "html": "<h1 id=\"viết-tuyên-bố-tầm-nhìn\">Viết tuyên bố tầm nhìn</h1>\n<p>Dùng khung <strong>Dành cho ai → Có nhu cầu gì → Sản phẩm nào → Thuộc loại gì → Làm được gì → So với cách hiện tại → Có lợi thế gì</strong>.</p>\n<blockquote>\n<p>Dành cho bệnh nhân muốn đặt lịch mà không phải chờ điện thoại, hệ thống đặt lịch trực tuyến là dịch vụ web cho phép tìm và giữ khung giờ còn trống. So với việc gọi điện, dịch vụ dùng được cả ngoài giờ mở cửa.</p>\n</blockquote>\n",
      "searchText": " Viết tuyên bố tầm nhìn \n Dùng khung  Dành cho ai → Có nhu cầu gì → Sản phẩm nào → Thuộc loại gì → Làm được gì → So với cách hiện tại → Có lợi thế gì . \n \n Dành cho bệnh nhân muốn đặt lịch mà không phải chờ điện thoại, hệ thống đặt lịch trực tuyến là dịch vụ web cho phép tìm và giữ khung giờ còn trống. So với việc gọi điện, dịch vụ dùng được cả ngoài giờ mở cửa. \n \n"
    }
  },
  "lecture-w2-major-features": {
    "en": {
      "title": "Major features",
      "html": "<h1 id=\"major-features\">Major features</h1>\n<p>Describe what users can do in plain language: <strong>view available dates and times</strong>, <strong>book an appointment</strong>, and <strong>move a booking to another available slot</strong>. The first two can go into Release 1. Rescheduling can follow in Release 2.</p>\n",
      "searchText": " Major features \n Describe what users can do in plain language:  view available dates and times ,  book an appointment , and  move a booking to another available slot . The first two can go into Release 1. Rescheduling can follow in Release 2. \n"
    },
    "vi": {
      "title": "Các tính năng chính",
      "html": "<h1 id=\"các-tính-năng-chính\">Các tính năng chính</h1>\n<p>Mô tả bằng ngôn ngữ người dùng: <strong>xem ngày và giờ còn trống</strong>, <strong>đặt lịch hẹn</strong>, và <strong>chuyển lịch đã đặt sang khung giờ khác</strong>. Hai tính năng đầu có thể vào bản 1. Đổi lịch có thể thêm ở bản 2.</p>\n",
      "searchText": " Các tính năng chính \n Mô tả bằng ngôn ngữ người dùng:  xem ngày và giờ còn trống ,  đặt lịch hẹn , và  chuyển lịch đã đặt sang khung giờ khác . Hai tính năng đầu có thể vào bản 1. Đổi lịch có thể thêm ở bản 2. \n"
    }
  },
  "lecture-w2-feature-tree": {
    "en": {
      "title": "Feature tree",
      "html": "<h1 id=\"feature-tree\">Feature tree</h1>\n<p>A feature tree groups related capabilities under the product name.</p>\n<pre><code class=\"language-text\">Clinic Online Booking System\n├── Make an appointment\n│   ├── View available slots\n│   └── Book an appointment\n└── Manage an existing appointment\n    ├── Reschedule an appointment\n    └── Cancel an appointment\n</code></pre>\n",
      "searchText": " Feature tree \n A feature tree groups related capabilities under the product name. \n  Clinic Online Booking System\n├── Make an appointment\n│   ├── View available slots\n│   └── Book an appointment\n└── Manage an existing appointment\n    ├── Reschedule an appointment\n    └── Cancel an appointment\n  \n"
    },
    "vi": {
      "title": "Cây tính năng",
      "html": "<h1 id=\"cây-tính-năng\">Cây tính năng</h1>\n<p>Cây tính năng nhóm các chức năng liên quan dưới tên sản phẩm.</p>\n<pre><code class=\"language-text\">Hệ thống đặt lịch phòng khám\n├── Đặt lịch mới\n│   ├── Xem khung giờ còn trống\n│   └── Đặt lịch hẹn\n└── Quản lý lịch đã đặt\n    ├── Đổi lịch hẹn\n    └── Huỷ lịch hẹn\n</code></pre>\n",
      "searchText": " Cây tính năng \n Cây tính năng nhóm các chức năng liên quan dưới tên sản phẩm. \n  Hệ thống đặt lịch phòng khám\n├── Đặt lịch mới\n│   ├── Xem khung giờ còn trống\n│   └── Đặt lịch hẹn\n└── Quản lý lịch đã đặt\n    ├── Đổi lịch hẹn\n    └── Huỷ lịch hẹn\n  \n"
    }
  },
  "lecture-w2-release-scope": {
    "en": {
      "title": "Scope of each release",
      "html": "<h1 id=\"scope-of-each-release\">Scope of each release</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Release</th>\n<th>Deliver</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>View available slots and book an appointment</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Reschedule and cancel appointments online</td>\n</tr>\n</tbody></table></div>\n<p>Release 1 meets the core goal of booking without a call. Patients can still phone the clinic to change or cancel until Release 2.</p>\n",
      "searchText": " Scope of each release \n  \n \n \n Release \n Deliver \n \n \n  \n 1 \n View available slots and book an appointment \n \n \n 2 \n Reschedule and cancel appointments online \n \n   \n Release 1 meets the core goal of booking without a call. Patients can still phone the clinic to change or cancel until Release 2. \n"
    },
    "vi": {
      "title": "Phạm vi từng bản phát hành",
      "html": "<h1 id=\"phạm-vi-từng-bản-phát-hành\">Phạm vi từng bản phát hành</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Bản phát hành</th>\n<th>Bàn giao</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>Xem khung giờ trống và đặt lịch</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Đổi và huỷ lịch trực tuyến</td>\n</tr>\n</tbody></table></div>\n<p>Bản 1 đạt mục tiêu chính là đặt lịch mà không cần gọi điện. Bệnh nhân có thể gọi để đổi hoặc huỷ lịch cho tới khi có bản 2.</p>\n",
      "searchText": " Phạm vi từng bản phát hành \n  \n \n \n Bản phát hành \n Bàn giao \n \n \n  \n 1 \n Xem khung giờ trống và đặt lịch \n \n \n 2 \n Đổi và huỷ lịch trực tuyến \n \n   \n Bản 1 đạt mục tiêu chính là đặt lịch mà không cần gọi điện. Bệnh nhân có thể gọi để đổi hoặc huỷ lịch cho tới khi có bản 2. \n"
    }
  },
  "lecture-w2-context-diagram": {
    "en": {
      "title": "Context diagram",
      "html": "<h1 id=\"context-diagram\">Context diagram</h1>\n<p>Place the <strong>online booking system</strong> inside a circle. Place the <strong>patient</strong> and <strong>existing appointment system</strong> outside it, in rectangles. Label arrows by the data being sent: the patient sends booking details; the online system sends them to the existing system; the existing system returns a result; the patient receives confirmation.</p>\n<p><img src=\"sources/clinic-context-diagram.png\" alt=\"Context diagram showing the patient, booking system and existing appointment system\"></p>\n",
      "searchText": " Context diagram \n Place the  online booking system  inside a circle. Place the  patient  and  existing appointment system  outside it, in rectangles. Label arrows by the data being sent: the patient sends booking details; the online system sends them to the existing system; the existing system returns a result; the patient receives confirmation. \n   \n"
    },
    "vi": {
      "title": "Sơ đồ ngữ cảnh",
      "html": "<h1 id=\"sơ-đồ-ngữ-cảnh\">Sơ đồ ngữ cảnh</h1>\n<p>Đặt <strong>hệ thống đặt lịch trực tuyến</strong> trong một vòng tròn. Đặt <strong>bệnh nhân</strong> và <strong>hệ thống đặt lịch hiện tại</strong> bên ngoài, trong hình chữ nhật. Ghi dữ liệu trên mũi tên: bệnh nhân gửi yêu cầu đặt; hệ thống mới gửi chi tiết sang hệ thống hiện tại; hệ thống hiện tại trả kết quả; bệnh nhân nhận xác nhận.</p>\n<p><img src=\"sources/clinic-context-diagram.png\" alt=\"Sơ đồ ngữ cảnh gồm bệnh nhân, hệ thống đặt lịch online và hệ thống hiện tại\"></p>\n",
      "searchText": " Sơ đồ ngữ cảnh \n Đặt  hệ thống đặt lịch trực tuyến  trong một vòng tròn. Đặt  bệnh nhân  và  hệ thống đặt lịch hiện tại  bên ngoài, trong hình chữ nhật. Ghi dữ liệu trên mũi tên: bệnh nhân gửi yêu cầu đặt; hệ thống mới gửi chi tiết sang hệ thống hiện tại; hệ thống hiện tại trả kết quả; bệnh nhân nhận xác nhận. \n   \n"
    }
  },
  "lecture-w2-limitations-exclusions": {
    "en": {
      "title": "Limitations and exclusions",
      "html": "<h1 id=\"limitations-and-exclusions\">Limitations and exclusions</h1>\n<p>A <strong>limitation</strong> restricts a feature that exists: patients can book online up to 30 days ahead. An <strong>exclusion</strong> is outside this project: the booking system will not provide video calls.</p>\n",
      "searchText": " Limitations and exclusions \n A  limitation  restricts a feature that exists: patients can book online up to 30 days ahead. An  exclusion  is outside this project: the booking system will not provide video calls. \n"
    },
    "vi": {
      "title": "Giới hạn và phần loại trừ",
      "html": "<h1 id=\"giới-hạn-và-phần-loại-trừ\">Giới hạn và phần loại trừ</h1>\n<p><strong>Giới hạn</strong> thu hẹp cách dùng một tính năng đã có: bệnh nhân chỉ đặt online tối đa 30 ngày trước. <strong>Phần loại trừ</strong> nằm ngoài phạm vi dự án: hệ thống đặt lịch không cung cấp gọi video.</p>\n",
      "searchText": " Giới hạn và phần loại trừ \n  Giới hạn  thu hẹp cách dùng một tính năng đã có: bệnh nhân chỉ đặt online tối đa 30 ngày trước.  Phần loại trừ  nằm ngoài phạm vi dự án: hệ thống đặt lịch không cung cấp gọi video. \n"
    }
  },
  "lecture-w2-stakeholder-profile": {
    "en": {
      "title": "Stakeholder profile",
      "html": "<h1 id=\"stakeholder-profile\">Stakeholder profile</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Receptionists</th>\n<th>Example</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Benefit</td>\n<td>Fewer routine booking calls.</td>\n</tr>\n<tr>\n<td>Attitude</td>\n<td>May welcome reduced call volume and worry about having to check separate schedules.</td>\n</tr>\n<tr>\n<td>Feature of interest</td>\n<td>One appointment list for online and phone bookings.</td>\n</tr>\n<tr>\n<td>Constraint</td>\n<td>The front desk must stay staffed, so training is staggered.</td>\n</tr>\n</tbody></table></div>\n",
      "searchText": " Stakeholder profile \n  \n \n \n Receptionists \n Example \n \n \n  \n Benefit \n Fewer routine booking calls. \n \n \n Attitude \n May welcome reduced call volume and worry about having to check separate schedules. \n \n \n Feature of interest \n One appointment list for online and phone bookings. \n \n \n Constraint \n The front desk must stay staffed, so training is staggered. \n \n   \n"
    },
    "vi": {
      "title": "Hồ sơ bên liên quan",
      "html": "<h1 id=\"hồ-sơ-bên-liên-quan\">Hồ sơ bên liên quan</h1>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Nhân viên lễ tân</th>\n<th>Ví dụ</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Lợi ích</td>\n<td>Ít cuộc gọi đặt lịch thông thường hơn.</td>\n</tr>\n<tr>\n<td>Thái độ</td>\n<td>Có thể ủng hộ việc giảm cuộc gọi, nhưng lo phải xem nhiều lịch riêng.</td>\n</tr>\n<tr>\n<td>Tính năng quan tâm</td>\n<td>Một danh sách chung cho lịch đặt online và lịch đặt qua điện thoại.</td>\n</tr>\n<tr>\n<td>Ràng buộc</td>\n<td>Quầy phải luôn có người, nên đào tạo theo nhóm nhỏ vào các thời điểm khác nhau.</td>\n</tr>\n</tbody></table></div>\n",
      "searchText": " Hồ sơ bên liên quan \n  \n \n \n Nhân viên lễ tân \n Ví dụ \n \n \n  \n Lợi ích \n Ít cuộc gọi đặt lịch thông thường hơn. \n \n \n Thái độ \n Có thể ủng hộ việc giảm cuộc gọi, nhưng lo phải xem nhiều lịch riêng. \n \n \n Tính năng quan tâm \n Một danh sách chung cho lịch đặt online và lịch đặt qua điện thoại. \n \n \n Ràng buộc \n Quầy phải luôn có người, nên đào tạo theo nhóm nhỏ vào các thời điểm khác nhau. \n \n   \n"
    }
  },
  "lecture-w2-operating-environment": {
    "en": {
      "title": "Operating environment",
      "html": "<h1 id=\"operating-environment\">Operating environment</h1>\n<p><strong>Where:</strong> Patients use a web browser outside the clinic; reception uses clinic computers. <strong>When:</strong> Patients can book after hours; reception uses the system on shifts. <strong>Data:</strong> The existing appointment system supplies current slots and stores new bookings.</p>\n",
      "searchText": " Operating environment \n  Where:  Patients use a web browser outside the clinic; reception uses clinic computers.  When:  Patients can book after hours; reception uses the system on shifts.  Data:  The existing appointment system supplies current slots and stores new bookings. \n"
    },
    "vi": {
      "title": "Môi trường vận hành",
      "html": "<h1 id=\"môi-trường-vận-hành\">Môi trường vận hành</h1>\n<p><strong>Ở đâu:</strong> Bệnh nhân dùng trình duyệt bên ngoài phòng khám; lễ tân dùng máy tính tại quầy. <strong>Khi nào:</strong> Bệnh nhân có thể đặt ngoài giờ; lễ tân dùng trong ca trực. <strong>Dữ liệu:</strong> Hệ thống đặt lịch hiện tại cấp khung giờ trống và lưu các lượt đặt mới.</p>\n",
      "searchText": " Môi trường vận hành \n  Ở đâu:  Bệnh nhân dùng trình duyệt bên ngoài phòng khám; lễ tân dùng máy tính tại quầy.  Khi nào:  Bệnh nhân có thể đặt ngoài giờ; lễ tân dùng trong ca trực.  Dữ liệu:  Hệ thống đặt lịch hiện tại cấp khung giờ trống và lưu các lượt đặt mới. \n"
    }
  },
  "lecture-w2-project-charter": {
    "en": {
      "title": "Project charter",
      "html": "<h1 id=\"project-charter\">Project charter</h1>\n<p>The charter <strong>formally authorises the project</strong> and establishes the project manager’s authority. It can state the <strong>purpose</strong> (fewer calls), <strong>scope</strong> (view and book slots), <strong>milestones</strong> (demo in Week 4; release in Week 6) and <strong>responsibilities</strong> (director approves; manager coordinates; staff test).</p>\n",
      "searchText": " Project charter \n The charter  formally authorises the project  and establishes the project manager’s authority. It can state the  purpose  (fewer calls),  scope  (view and book slots),  milestones  (demo in Week 4; release in Week 6) and  responsibilities  (director approves; manager coordinates; staff test). \n"
    },
    "vi": {
      "title": "Project Charter",
      "html": "<h1 id=\"project-charter\">Project Charter</h1>\n<p>Project charter <strong>chính thức phê duyệt dự án</strong> và xác lập thẩm quyền của quản lý dự án. Có thể ghi <strong>mục đích</strong> (giảm cuộc gọi), <strong>phạm vi</strong> (xem và đặt khung giờ), <strong>mốc</strong> (demo tuần 4; phát hành tuần 6) và <strong>trách nhiệm</strong> (giám đốc duyệt, quản lý điều phối, nhân viên thử).</p>\n",
      "searchText": " Project Charter \n Project charter  chính thức phê duyệt dự án  và xác lập thẩm quyền của quản lý dự án. Có thể ghi  mục đích  (giảm cuộc gọi),  phạm vi  (xem và đặt khung giờ),  mốc  (demo tuần 4; phát hành tuần 6) và  trách nhiệm  (giám đốc duyệt, quản lý điều phối, nhân viên thử). \n"
    }
  },
  "lecture-w2-charter-vision-scope": {
    "en": {
      "title": "Charter vs. Vision & Scope",
      "html": "<h1 id=\"charter-vs-vision--scope\">Charter vs. Vision &amp; Scope</h1>\n<p>The <strong>charter</strong> gives authority to start and can record roles and milestones. <strong>Vision &amp; Scope</strong> explains the business need, intended product and boundaries of each release. Both may describe scope. The charter is the formal authorisation.</p>\n",
      "searchText": " Charter vs. Vision   Scope \n The  charter  gives authority to start and can record roles and milestones.  Vision   Scope  explains the business need, intended product and boundaries of each release. Both may describe scope. The charter is the formal authorisation. \n"
    },
    "vi": {
      "title": "Project Charter và Vision & Scope",
      "html": "<h1 id=\"project-charter-và-vision--scope\">Project Charter và Vision &amp; Scope</h1>\n<p><strong>Charter</strong> chính thức cho phép bắt đầu và có thể ghi vai trò, mốc tiến độ. <strong>Vision &amp; Scope</strong> nêu nhu cầu nghiệp vụ, sản phẩm mong muốn và ranh giới mỗi bản phát hành. Cả hai có thể mô tả phạm vi. Charter là văn bản phê duyệt chính thức.</p>\n",
      "searchText": " Project Charter và Vision   Scope \n  Charter  chính thức cho phép bắt đầu và có thể ghi vai trò, mốc tiến độ.  Vision   Scope  nêu nhu cầu nghiệp vụ, sản phẩm mong muốn và ranh giới mỗi bản phát hành. Cả hai có thể mô tả phạm vi. Charter là văn bản phê duyệt chính thức. \n"
    }
  },
  "lecture-w2-traditional-agile-wbs": {
    "en": {
      "title": "Traditional and Agile work breakdown",
      "html": "<h1 id=\"traditional-and-agile-work-breakdown\">Traditional and Agile work breakdown</h1>\n<p>A <strong>traditional WBS</strong> groups work by phases such as requirements, design, implementation and testing. An <strong>Agile release plan</strong> can group by features, such as booking and cancellation, then break them into stories and sprint tasks as the work approaches.</p>\n",
      "searchText": " Traditional and Agile work breakdown \n A  traditional WBS  groups work by phases such as requirements, design, implementation and testing. An  Agile release plan  can group by features, such as booking and cancellation, then break them into stories and sprint tasks as the work approaches. \n"
    },
    "vi": {
      "title": "Chia công việc theo Traditional và Agile",
      "html": "<h1 id=\"chia-công-việc-theo-traditional-và-agile\">Chia công việc theo Traditional và Agile</h1>\n<p><strong>WBS truyền thống</strong> chia công việc theo giai đoạn như yêu cầu, thiết kế, xây dựng và kiểm thử. <strong>Kế hoạch phát hành Agile</strong> có thể chia theo tính năng như đặt và huỷ lịch, rồi tách thành story và task khi gần đến sprint thực hiện.</p>\n",
      "searchText": " Chia công việc theo Traditional và Agile \n  WBS truyền thống  chia công việc theo giai đoạn như yêu cầu, thiết kế, xây dựng và kiểm thử.  Kế hoạch phát hành Agile  có thể chia theo tính năng như đặt và huỷ lịch, rồi tách thành story và task khi gần đến sprint thực hiện. \n"
    }
  },
  "lecture-w2-wbs-duration": {
    "en": {
      "title": "Duration of sequential tasks",
      "html": "<h1 id=\"duration-of-sequential-tasks\">Duration of sequential tasks</h1>\n<p>A user guide’s first draft takes <strong>2 weeks</strong>. The final version takes <strong>1 week</strong> and can start only after the draft. Set the draft as the final version’s predecessor. The work package takes <strong>2 + 1 = 3 weeks</strong>.</p>\n",
      "searchText": " Duration of sequential tasks \n A user guide’s first draft takes  2 weeks . The final version takes  1 week  and can start only after the draft. Set the draft as the final version’s predecessor. The work package takes  2 + 1 = 3 weeks . \n"
    },
    "vi": {
      "title": "Thời lượng công việc nối tiếp",
      "html": "<h1 id=\"thời-lượng-công-việc-nối-tiếp\">Thời lượng công việc nối tiếp</h1>\n<p>Bản nháp tài liệu hướng dẫn mất <strong>2 tuần</strong>. Bản cuối mất <strong>1 tuần</strong> và chỉ bắt đầu sau bản nháp. Đặt bản nháp làm công việc tiền nhiệm. Gói công việc mất <strong>2 + 1 = 3 tuần</strong>.</p>\n",
      "searchText": " Thời lượng công việc nối tiếp \n Bản nháp tài liệu hướng dẫn mất  2 tuần . Bản cuối mất  1 tuần  và chỉ bắt đầu sau bản nháp. Đặt bản nháp làm công việc tiền nhiệm. Gói công việc mất  2 + 1 = 3 tuần . \n"
    }
  },
  "lecture-w2-risk-contingency": {
    "en": {
      "title": "Risk and contingency plan",
      "html": "<h1 id=\"risk-and-contingency-plan\">Risk and contingency plan</h1>\n<p><strong>Risk:</strong> Integration may take longer than planned and delay online booking. <strong>Trigger:</strong> Integration tests have not passed one week before launch. <strong>Contingency:</strong> Keep phone booking available, notify patients and launch online booking after the integration passes its tests.</p>\n",
      "searchText": " Risk and contingency plan \n  Risk:  Integration may take longer than planned and delay online booking.  Trigger:  Integration tests have not passed one week before launch.  Contingency:  Keep phone booking available, notify patients and launch online booking after the integration passes its tests. \n"
    },
    "vi": {
      "title": "Rủi ro và phương án dự phòng",
      "html": "<h1 id=\"rủi-ro-và-phương-án-dự-phòng\">Rủi ro và phương án dự phòng</h1>\n<p><strong>Rủi ro:</strong> Tích hợp lâu hơn dự kiến và làm chậm chức năng đặt lịch online. <strong>Điều kiện kích hoạt:</strong> Một tuần trước ngày ra mắt, kiểm thử tích hợp vẫn chưa đạt. <strong>Dự phòng:</strong> Duy trì đặt lịch qua điện thoại, thông báo cho bệnh nhân và mở đặt trực tuyến khi tích hợp đạt kiểm thử.</p>\n",
      "searchText": " Rủi ro và phương án dự phòng \n  Rủi ro:  Tích hợp lâu hơn dự kiến và làm chậm chức năng đặt lịch online.  Điều kiện kích hoạt:  Một tuần trước ngày ra mắt, kiểm thử tích hợp vẫn chưa đạt.  Dự phòng:  Duy trì đặt lịch qua điện thoại, thông báo cho bệnh nhân và mở đặt trực tuyến khi tích hợp đạt kiểm thử. \n"
    }
  },
  "lecture-w3-overview": {
    "en": {
      "title": "Project planning",
      "html": "<h1 id=\"project-planning\">Project planning</h1>\n<h3 id=\"scope-wbs-and-schedule\">Scope, WBS and schedule</h3>\n<p>Define deliverables and exclusions. <strong>Scope creep</strong> is uncontrolled growth. A <strong>WBS</strong> breaks work into trackable <strong>work packages</strong>. A <strong>Gantt chart</strong> shows dates and overlap. <strong>CPM</strong> uses dependencies to identify the longest path and project finish.</p>\n<p><strong>Example:</strong> Design = 2 days, booking = 4 and permissions = 3 in parallel, testing = 2 after both. <strong>2 + max(4, 3) + 2 = 8 days</strong>. The booking branch is critical; permissions have <strong>1 day of float</strong>.</p>\n<h3 id=\"estimation-and-risks\">Estimation and risks</h3>\n<p>Use Planning Poker for relative estimates and <strong>COCOMO</strong> for estimates based on code size and project type. Score risks by <strong>likelihood × impact</strong>. Avoid, reduce, transfer or accept risks. A potential integration failure is a risk; an integration failure that has happened is an issue.</p>\n",
      "searchText": " Project planning \n Scope, WBS and schedule \n Define deliverables and exclusions.  Scope creep  is uncontrolled growth. A  WBS  breaks work into trackable  work packages . A  Gantt chart  shows dates and overlap.  CPM  uses dependencies to identify the longest path and project finish. \n  Example:  Design = 2 days, booking = 4 and permissions = 3 in parallel, testing = 2 after both.  2 + max(4, 3) + 2 = 8 days . The booking branch is critical; permissions have  1 day of float . \n Estimation and risks \n Use Planning Poker for relative estimates and  COCOMO  for estimates based on code size and project type. Score risks by  likelihood × impact . Avoid, reduce, transfer or accept risks. A potential integration failure is a risk; an integration failure that has happened is an issue. \n"
    },
    "vi": {
      "title": "Lập kế hoạch dự án",
      "html": "<h1 id=\"lập-kế-hoạch-dự-án\">Lập kế hoạch dự án</h1>\n<h3 id=\"phạm-vi-wbs-và-tiến-độ\">Phạm vi, WBS và tiến độ</h3>\n<p>Xác định kết quả bàn giao và phần loại trừ. <strong>Scope creep</strong> là phạm vi tăng không kiểm soát. <strong>WBS</strong> chia việc thành <strong>gói công việc</strong> có thể theo dõi. <strong>Gantt</strong> cho thấy ngày bắt đầu, kết thúc và phần chồng lấp. <strong>CPM</strong> dùng phụ thuộc để tìm đường dài nhất và mốc hoàn thành.</p>\n<p><strong>Ví dụ:</strong> Thiết kế 2 ngày, đặt lịch 4 ngày và phân quyền 3 ngày chạy song song, kiểm thử 2 ngày sau cả hai. <strong>2 + max(4, 3) + 2 = 8 ngày</strong>. Nhánh đặt lịch nằm trên đường găng; phân quyền có <strong>1 ngày dự trữ</strong>.</p>\n<h3 id=\"ước-lượng-và-rủi-ro\">Ước lượng và rủi ro</h3>\n<p>Dùng Planning Poker để ước lượng tương đối, <strong>COCOMO</strong> để ước lượng theo kích thước mã và loại dự án. Chấm rủi ro theo <strong>khả năng × tác động</strong>. Có thể tránh, giảm, chuyển giao hoặc chấp nhận. Tích hợp có thể hỏng là rủi ro; đã hỏng là vấn đề hiện tại.</p>\n",
      "searchText": " Lập kế hoạch dự án \n Phạm vi, WBS và tiến độ \n Xác định kết quả bàn giao và phần loại trừ.  Scope creep  là phạm vi tăng không kiểm soát.  WBS  chia việc thành  gói công việc  có thể theo dõi.  Gantt  cho thấy ngày bắt đầu, kết thúc và phần chồng lấp.  CPM  dùng phụ thuộc để tìm đường dài nhất và mốc hoàn thành. \n  Ví dụ:  Thiết kế 2 ngày, đặt lịch 4 ngày và phân quyền 3 ngày chạy song song, kiểm thử 2 ngày sau cả hai.  2 + max(4, 3) + 2 = 8 ngày . Nhánh đặt lịch nằm trên đường găng; phân quyền có  1 ngày dự trữ . \n Ước lượng và rủi ro \n Dùng Planning Poker để ước lượng tương đối,  COCOMO  để ước lượng theo kích thước mã và loại dự án. Chấm rủi ro theo  khả năng × tác động . Có thể tránh, giảm, chuyển giao hoặc chấp nhận. Tích hợp có thể hỏng là rủi ro; đã hỏng là vấn đề hiện tại. \n"
    }
  },
  "lecture-w4-overview": {
    "en": {
      "title": "User stories, backlogs and estimation",
      "html": "<h1 id=\"user-stories-backlogs-and-estimation\">User stories, backlogs and estimation</h1>\n<ul>\n<li><strong>User story:</strong> Role + goal + benefit. <strong>INVEST</strong> means Independent, Negotiable, Valuable, Estimable, Small and Testable. Split epics into stories that can fit a sprint.</li>\n<li><strong>Backlogs:</strong> The Product Owner orders the Product Backlog. Refinement clarifies, splits and estimates items. The Sprint Backlog contains the goal, selected work and a plan.</li>\n<li><strong>Quality:</strong> Acceptance criteria describe one story’s behaviour. <strong>DoD</strong> sets shared quality checks. A usable <strong>Increment</strong> includes Done work.</li>\n<li><strong>Estimation:</strong> Story points compare effort and uncertainty; a 5-point booking story may be larger than a 2-point slot view. Discuss outlier votes in Planning Poker. Use T-shirt sizes for a rough first estimate.</li>\n</ul>\n",
      "searchText": " User stories, backlogs and estimation \n \n  User story:  Role + goal + benefit.  INVEST  means Independent, Negotiable, Valuable, Estimable, Small and Testable. Split epics into stories that can fit a sprint. \n  Backlogs:  The Product Owner orders the Product Backlog. Refinement clarifies, splits and estimates items. The Sprint Backlog contains the goal, selected work and a plan. \n  Quality:  Acceptance criteria describe one story’s behaviour.  DoD  sets shared quality checks. A usable  Increment  includes Done work. \n  Estimation:  Story points compare effort and uncertainty; a 5-point booking story may be larger than a 2-point slot view. Discuss outlier votes in Planning Poker. Use T-shirt sizes for a rough first estimate. \n \n"
    },
    "vi": {
      "title": "User story, backlog và ước lượng",
      "html": "<h1 id=\"user-story-backlog-và-ước-lượng\">User story, backlog và ước lượng</h1>\n<ul>\n<li><strong>User story:</strong> Vai trò + mục tiêu + lợi ích. <strong>INVEST</strong> là độc lập, thương lượng được, có giá trị, ước lượng được, đủ nhỏ và kiểm thử được. Chia epic thành story vừa với một sprint.</li>\n<li><strong>Backlog:</strong> Product Owner sắp xếp Product Backlog. Refinement làm rõ, chia nhỏ và ước lượng. Sprint Backlog chứa mục tiêu, việc đã chọn và kế hoạch thực hiện.</li>\n<li><strong>Chất lượng:</strong> Tiêu chí chấp nhận mô tả hành vi của một story. <strong>DoD</strong> là chuẩn chất lượng chung. <strong>Increment</strong> dùng được gồm những phần việc đạt Done.</li>\n<li><strong>Ước lượng:</strong> Story points so sánh khối lượng và độ không chắc chắn. Đặt lịch 5 điểm có thể lớn hơn xem khung giờ 2 điểm. Thảo luận các phiếu chênh lệch trong Planning Poker. Có thể dùng cỡ áo để ước lượng sơ bộ.</li>\n</ul>\n",
      "searchText": " User story, backlog và ước lượng \n \n  User story:  Vai trò + mục tiêu + lợi ích.  INVEST  là độc lập, thương lượng được, có giá trị, ước lượng được, đủ nhỏ và kiểm thử được. Chia epic thành story vừa với một sprint. \n  Backlog:  Product Owner sắp xếp Product Backlog. Refinement làm rõ, chia nhỏ và ước lượng. Sprint Backlog chứa mục tiêu, việc đã chọn và kế hoạch thực hiện. \n  Chất lượng:  Tiêu chí chấp nhận mô tả hành vi của một story.  DoD  là chuẩn chất lượng chung.  Increment  dùng được gồm những phần việc đạt Done. \n  Ước lượng:  Story points so sánh khối lượng và độ không chắc chắn. Đặt lịch 5 điểm có thể lớn hơn xem khung giờ 2 điểm. Thảo luận các phiếu chênh lệch trong Planning Poker. Có thể dùng cỡ áo để ước lượng sơ bộ. \n \n"
    }
  },
  "lecture-w5-overview": {
    "en": {
      "title": "Burndown and Agile planning",
      "html": "<h1 id=\"burndown-and-agile-planning\">Burndown and Agile planning</h1>\n<p><strong>Burndown:</strong> X shows working days, Y shows remaining points. At Day 6, <strong>13 actual vs. 8 ideal</strong> means 5 extra points remain. A flat line means no progress was counted in that interval.</p>\n<p><img src=\"sources/lecture-burndown.png\" alt=\"Day 6: 13 actual points and 8 ideal points\"></p>\n<p><strong>Planning:</strong> Rolling wave planning details near-term work first. Progressive elaboration adds detail as evidence arrives. <strong>MoSCoW</strong> orders Must, Should, Could and Won’t-have-this-release work. <strong>Five Whys</strong> traces a problem to a root cause. Planning goes from product vision and roadmap to release, sprint and daily work.</p>\n",
      "searchText": " Burndown and Agile planning \n  Burndown:  X shows working days, Y shows remaining points. At Day 6,  13 actual vs. 8 ideal  means 5 extra points remain. A flat line means no progress was counted in that interval. \n   \n  Planning:  Rolling wave planning details near-term work first. Progressive elaboration adds detail as evidence arrives.  MoSCoW  orders Must, Should, Could and Won’t-have-this-release work.  Five Whys  traces a problem to a root cause. Planning goes from product vision and roadmap to release, sprint and daily work. \n"
    },
    "vi": {
      "title": "Burndown và lập kế hoạch Agile",
      "html": "<h1 id=\"burndown-và-lập-kế-hoạch-agile\">Burndown và lập kế hoạch Agile</h1>\n<p><strong>Burndown:</strong> Trục X là ngày làm việc, trục Y là điểm còn lại. Ngày 6 <strong>thực tế còn 13, lý tưởng còn 8</strong>, tức còn nhiều hơn 5 điểm. Đường ngang nghĩa là không có thêm điểm được ghi nhận hoàn thành trong khoảng đó.</p>\n<p><img src=\"sources/lecture-burndown.png\" alt=\"Ngày 6: thực tế còn 13 điểm và lý tưởng còn 8 điểm\"></p>\n<p><strong>Lập kế hoạch:</strong> Rolling wave lập chi tiết việc gần trước. Progressive elaboration bổ sung chi tiết khi có thêm thông tin. <strong>MoSCoW</strong> chia việc thành bắt buộc, nên có, có thể có và chưa có ở bản này. <strong>Five Whys</strong> truy tìm nguyên nhân gốc. Kế hoạch đi từ tầm nhìn và lộ trình đến bản phát hành, sprint và công việc hằng ngày.</p>\n",
      "searchText": " Burndown và lập kế hoạch Agile \n  Burndown:  Trục X là ngày làm việc, trục Y là điểm còn lại. Ngày 6  thực tế còn 13, lý tưởng còn 8 , tức còn nhiều hơn 5 điểm. Đường ngang nghĩa là không có thêm điểm được ghi nhận hoàn thành trong khoảng đó. \n   \n  Lập kế hoạch:  Rolling wave lập chi tiết việc gần trước. Progressive elaboration bổ sung chi tiết khi có thêm thông tin.  MoSCoW  chia việc thành bắt buộc, nên có, có thể có và chưa có ở bản này.  Five Whys  truy tìm nguyên nhân gốc. Kế hoạch đi từ tầm nhìn và lộ trình đến bản phát hành, sprint và công việc hằng ngày. \n"
    }
  },
  "lecture-w5-burndown-exercise": {
    "en": {
      "title": "Burndown Chart Exercise",
      "html": "<div lang=\"en\" class=\"burndown-lesson\">\n<h1>Burndown Chart Exercise</h1>\n<p>Use this 10-day sprint to practise turning completed work into a burndown chart and explaining what the chart shows.</p>\n<h2>1. Calculate the remaining work</h2>\n<p>The sprint starts with <strong>20 story points</strong>. The table gives the points completed <strong>since the previous checkpoint</strong>. For each day, subtract those points from the amount that was still remaining at the previous checkpoint.</p>\n<form class=\"burndown-exercise\" id=\"burndown-exercise\" lang=\"en\">\n  <div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Sprint checkpoint data\">\n    <table>\n      <thead>\n        <tr><th scope=\"col\">Working day</th><th scope=\"col\">Points completed since last checkpoint</th><th scope=\"col\">Points remaining</th></tr>\n      </thead>\n      <tbody>\n        <tr><th scope=\"row\">Day 0</th><td>—</td><td>20</td></tr>\n        <tr><th scope=\"row\">Day 2</th><td>3</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-2\" aria-label=\"Points remaining at Day 2\" aria-describedby=\"day-2-feedback\" data-answer=\"17\"><span class=\"field-feedback\" id=\"day-2-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Day 4</th><td>4</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-4\" aria-label=\"Points remaining at Day 4\" aria-describedby=\"day-4-feedback\" data-answer=\"13\"><span class=\"field-feedback\" id=\"day-4-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Day 6</th><td>0</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-6\" aria-label=\"Points remaining at Day 6\" aria-describedby=\"day-6-feedback\" data-answer=\"13\"><span class=\"field-feedback\" id=\"day-6-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Day 8</th><td>8</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-8\" aria-label=\"Points remaining at Day 8\" aria-describedby=\"day-8-feedback\" data-answer=\"5\"><span class=\"field-feedback\" id=\"day-8-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Day 10</th><td>5</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-10\" aria-label=\"Points remaining at Day 10\" aria-describedby=\"day-10-feedback\" data-answer=\"0\"><span class=\"field-feedback\" id=\"day-10-feedback\"></span></td></tr>\n      </tbody>\n    </table>\n  </div>\n  <h2>2. Sketch the chart and read Day 6</h2>\n  <p>On paper, label the X-axis <strong>Working day</strong> and the Y-axis <strong>Remaining story points</strong>. Plot and connect your answers for the actual line. Draw the ideal line straight from <strong>(0, 20)</strong> to <strong>(10, 0)</strong>.</p>\n  <label for=\"burndown-day-6\"><strong>At Day 6, is the team ahead of or behind the ideal line?</strong></label>\n  <select id=\"burndown-day-6\" name=\"day-6-status\" aria-describedby=\"day-6-status-feedback\" data-answer=\"behind\">\n    <option value=\"\">Choose an answer</option>\n    <option value=\"ahead\">Ahead</option>\n    <option value=\"on-track\">On track</option>\n    <option value=\"behind\">Behind</option>\n  </select>\n  <span class=\"field-feedback\" id=\"day-6-status-feedback\"></span>\n  <div class=\"exercise-actions\">\n    <button type=\"submit\">Check answers</button>\n    <button type=\"reset\">Clear</button>\n  </div>\n  <p class=\"exercise-result\" role=\"status\" aria-live=\"polite\"></p>\n</form>\n<details class=\"exercise-solution\">\n  <summary>Show worked solution and chart</summary>\n  <ol>\n    <li><strong>Actual remaining:</strong> 20 → 17 → 13 → 13 → 5 → 0. At Day 6, the line is flat because zero points were completed after Day 4.</li>\n    <li><strong>Ideal remaining at Day 6:</strong> Start at 20 and subtract 2 points per day. After six days, <code>20 − (2 × 6) = 8</code> points should remain.</li>\n    <li><strong>Day 6 interpretation:</strong> The team is <strong>behind</strong> because 13 points actually remain and only 8 should remain on the ideal line. That is 5 extra points of work left.</li>\n  </ol>\n  <a href=\"sources/lecture-burndown.png\"><img src=\"sources/lecture-burndown.png\" width=\"1360\" height=\"646\" alt=\"Sprint burndown chart. At Day 6 the actual line is at 13 points, above the ideal line at 8 points.\"></a>\n</details>\n</div>",
      "searchText": " \n Burndown Chart Exercise \n Use this 10-day sprint to practise turning completed work into a burndown chart and explaining what the chart shows. \n 1. Calculate the remaining work \n The sprint starts with  20 story points . The table gives the points completed  since the previous checkpoint . For each day, subtract those points from the amount that was still remaining at the previous checkpoint. \n \n   \n     \n       \n          Working day  Points completed since last checkpoint  Points remaining  \n       \n       \n          Day 0  —  20  \n          Day 2  3       \n          Day 4  4       \n          Day 6  0       \n          Day 8  8       \n          Day 10  5       \n       \n     \n   \n   2. Sketch the chart and read Day 6 \n   On paper, label the X-axis  Working day  and the Y-axis  Remaining story points . Plot and connect your answers for the actual line. Draw the ideal line straight from  (0, 20)  to  (10, 0) . \n    At Day 6, is the team ahead of or behind the ideal line?  \n   \n     Choose an answer \n     Ahead \n     On track \n     Behind \n   \n    \n   \n     Check answers \n     Clear \n   \n    \n \n \n   Show worked solution and chart \n   \n      Actual remaining:  20 → 17 → 13 → 13 → 5 → 0. At Day 6, the line is flat because zero points were completed after Day 4. \n      Ideal remaining at Day 6:  Start at 20 and subtract 2 points per day. After six days,  20 − (2 × 6) = 8  points should remain. \n      Day 6 interpretation:  The team is  behind  because 13 points actually remain and only 8 should remain on the ideal line. That is 5 extra points of work left. \n   \n     \n \n "
    },
    "vi": {
      "title": "Bài tập biểu đồ burndown",
      "html": "<div lang=\"vi\" class=\"burndown-lesson\">\n<h1>Bài tập biểu đồ burndown</h1>\n<p>Dùng sprint 10 ngày này để luyện chuyển số điểm đã hoàn thành thành biểu đồ burndown và giải thích kết quả.</p>\n<h2>1. Tính khối lượng công việc còn lại</h2>\n<p>Sprint bắt đầu với <strong>20 story points</strong>. Bảng cho biết số điểm hoàn thành <strong>kể từ mốc trước</strong>. Ở mỗi mốc, lấy số điểm còn lại ở mốc trước trừ số vừa hoàn thành.</p>\n<form class=\"burndown-exercise\" id=\"burndown-exercise\" lang=\"vi\">\n  <div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Dữ liệu tại các mốc sprint\">\n    <table>\n      <thead>\n        <tr><th scope=\"col\">Ngày làm việc</th><th scope=\"col\">Điểm hoàn thành từ mốc trước</th><th scope=\"col\">Điểm còn lại</th></tr>\n      </thead>\n      <tbody>\n        <tr><th scope=\"row\">Ngày 0</th><td>—</td><td>20</td></tr>\n        <tr><th scope=\"row\">Ngày 2</th><td>3</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-2\" aria-label=\"Điểm còn lại ở ngày 2\" aria-describedby=\"day-2-feedback\" data-answer=\"17\"><span class=\"field-feedback\" id=\"day-2-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Ngày 4</th><td>4</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-4\" aria-label=\"Điểm còn lại ở ngày 4\" aria-describedby=\"day-4-feedback\" data-answer=\"13\"><span class=\"field-feedback\" id=\"day-4-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Ngày 6</th><td>0</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-6\" aria-label=\"Điểm còn lại ở ngày 6\" aria-describedby=\"day-6-feedback\" data-answer=\"13\"><span class=\"field-feedback\" id=\"day-6-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Ngày 8</th><td>8</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-8\" aria-label=\"Điểm còn lại ở ngày 8\" aria-describedby=\"day-8-feedback\" data-answer=\"5\"><span class=\"field-feedback\" id=\"day-8-feedback\"></span></td></tr>\n        <tr><th scope=\"row\">Ngày 10</th><td>5</td><td><input type=\"number\" min=\"0\" step=\"1\" inputmode=\"numeric\" name=\"day-10\" aria-label=\"Điểm còn lại ở ngày 10\" aria-describedby=\"day-10-feedback\" data-answer=\"0\"><span class=\"field-feedback\" id=\"day-10-feedback\"></span></td></tr>\n      </tbody>\n    </table>\n  </div>\n  <h2>2. Vẽ biểu đồ và đọc kết quả ngày 6</h2>\n  <p>Trên giấy, đặt tên trục X là <strong>Ngày làm việc</strong> và trục Y là <strong>Story points còn lại</strong>. Chấm các giá trị đã tính rồi nối thành đường thực tế. Vẽ đường lý tưởng nối thẳng <strong>(0, 20)</strong> với <strong>(10, 0)</strong>.</p>\n  <label for=\"burndown-day-6\"><strong>Ở ngày 6, nhóm đang nhanh hay chậm so với đường lý tưởng?</strong></label>\n  <select id=\"burndown-day-6\" name=\"day-6-status\" aria-describedby=\"day-6-status-feedback\" data-answer=\"behind\">\n    <option value=\"\">Chọn đáp án</option>\n    <option value=\"ahead\">Nhanh hơn</option>\n    <option value=\"on-track\">Đúng tiến độ</option>\n    <option value=\"behind\">Chậm hơn</option>\n  </select>\n  <span class=\"field-feedback\" id=\"day-6-status-feedback\"></span>\n  <div class=\"exercise-actions\">\n    <button type=\"submit\">Kiểm tra đáp án</button>\n    <button type=\"reset\">Xoá đáp án</button>\n  </div>\n  <p class=\"exercise-result\" role=\"status\" aria-live=\"polite\"></p>\n</form>\n<details class=\"exercise-solution\">\n  <summary>Xem lời giải và biểu đồ</summary>\n  <ol>\n    <li><strong>Điểm thực tế còn lại:</strong> 20 → 17 → 13 → 13 → 5 → 0. Từ ngày 4 đến ngày 6, đường nằm ngang vì không có thêm điểm hoàn thành.</li>\n    <li><strong>Điểm còn lại lý tưởng ở ngày 6:</strong> Bắt đầu từ 20, giảm 2 điểm mỗi ngày. Sau sáu ngày còn <code>20 − (2 × 6) = 8</code> điểm.</li>\n    <li><strong>Đọc kết quả ngày 6:</strong> Nhóm <strong>chậm tiến độ</strong> vì thực tế còn 13 điểm, trong khi lý tưởng chỉ còn 8. Nhóm còn nhiều hơn 5 điểm công việc.</li>\n  </ol>\n  <a href=\"sources/lecture-burndown.png\"><img src=\"sources/lecture-burndown.png\" width=\"1360\" height=\"646\" alt=\"Biểu đồ burndown. Ngày 6, đường thực tế ở 13 điểm, cao hơn đường lý tưởng ở 8 điểm.\"></a>\n</details>\n</div>",
      "searchText": " \n Bài tập biểu đồ burndown \n Dùng sprint 10 ngày này để luyện chuyển số điểm đã hoàn thành thành biểu đồ burndown và giải thích kết quả. \n 1. Tính khối lượng công việc còn lại \n Sprint bắt đầu với  20 story points . Bảng cho biết số điểm hoàn thành  kể từ mốc trước . Ở mỗi mốc, lấy số điểm còn lại ở mốc trước trừ số vừa hoàn thành. \n \n   \n     \n       \n          Ngày làm việc  Điểm hoàn thành từ mốc trước  Điểm còn lại  \n       \n       \n          Ngày 0  —  20  \n          Ngày 2  3       \n          Ngày 4  4       \n          Ngày 6  0       \n          Ngày 8  8       \n          Ngày 10  5       \n       \n     \n   \n   2. Vẽ biểu đồ và đọc kết quả ngày 6 \n   Trên giấy, đặt tên trục X là  Ngày làm việc  và trục Y là  Story points còn lại . Chấm các giá trị đã tính rồi nối thành đường thực tế. Vẽ đường lý tưởng nối thẳng  (0, 20)  với  (10, 0) . \n    Ở ngày 6, nhóm đang nhanh hay chậm so với đường lý tưởng?  \n   \n     Chọn đáp án \n     Nhanh hơn \n     Đúng tiến độ \n     Chậm hơn \n   \n    \n   \n     Kiểm tra đáp án \n     Xoá đáp án \n   \n    \n \n \n   Xem lời giải và biểu đồ \n   \n      Điểm thực tế còn lại:  20 → 17 → 13 → 13 → 5 → 0. Từ ngày 4 đến ngày 6, đường nằm ngang vì không có thêm điểm hoàn thành. \n      Điểm còn lại lý tưởng ở ngày 6:  Bắt đầu từ 20, giảm 2 điểm mỗi ngày. Sau sáu ngày còn  20 − (2 × 6) = 8  điểm. \n      Đọc kết quả ngày 6:  Nhóm  chậm tiến độ  vì thực tế còn 13 điểm, trong khi lý tưởng chỉ còn 8. Nhóm còn nhiều hơn 5 điểm công việc. \n   \n     \n \n "
    }
  },
  "lecture-w6-overview": {
    "en": {
      "title": "Tracking progress",
      "html": "<h1 id=\"tracking-progress\">Tracking progress</h1>\n<p><strong>Velocity</strong> sums only stories that meet DoD: 5 + 8 = <strong>13</strong> points. A story that is 80% implemented and still awaiting required tests counts as unfinished.</p>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Data table\"><table>\n<thead>\n<tr>\n<th>Scrum activity</th>\n<th>Purpose</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Sprint Planning</td>\n<td>Set the Sprint Goal and plan selected work.</td>\n</tr>\n<tr>\n<td>Daily Scrum</td>\n<td>Inspect progress toward the goal and adapt the plan.</td>\n</tr>\n<tr>\n<td>Sprint Review</td>\n<td>Inspect the product with stakeholders and adapt the backlog.</td>\n</tr>\n<tr>\n<td>Retrospective</td>\n<td>Improve how the team works.</td>\n</tr>\n</tbody></table></div>\n<p>Keep Jira statuses up to date. Use burndown and velocity as planning signals. A Daily Scrum that turns into reporting only to the Scrum Master misses its purpose.</p>\n",
      "searchText": " Tracking progress \n  Velocity  sums only stories that meet DoD: 5 + 8 =  13  points. A story that is 80% implemented and still awaiting required tests counts as unfinished. \n  \n \n \n Scrum activity \n Purpose \n \n \n  \n Sprint Planning \n Set the Sprint Goal and plan selected work. \n \n \n Daily Scrum \n Inspect progress toward the goal and adapt the plan. \n \n \n Sprint Review \n Inspect the product with stakeholders and adapt the backlog. \n \n \n Retrospective \n Improve how the team works. \n \n   \n Keep Jira statuses up to date. Use burndown and velocity as planning signals. A Daily Scrum that turns into reporting only to the Scrum Master misses its purpose. \n"
    },
    "vi": {
      "title": "Theo dõi tiến độ",
      "html": "<h1 id=\"theo-dõi-tiến-độ\">Theo dõi tiến độ</h1>\n<p><strong>Velocity</strong> chỉ cộng story đạt DoD: 5 + 8 = <strong>13</strong> điểm. Story đã viết 80% nhưng còn thiếu kiểm thử bắt buộc vẫn chưa hoàn thành.</p>\n<div class=\"table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Bảng dữ liệu\"><table>\n<thead>\n<tr>\n<th>Hoạt động Scrum</th>\n<th>Mục đích</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Sprint Planning</td>\n<td>Đặt Sprint Goal và lập kế hoạch cho việc đã chọn.</td>\n</tr>\n<tr>\n<td>Daily Scrum</td>\n<td>Kiểm tra tiến độ hướng tới mục tiêu và điều chỉnh kế hoạch.</td>\n</tr>\n<tr>\n<td>Sprint Review</td>\n<td>Xem sản phẩm với bên liên quan và điều chỉnh backlog.</td>\n</tr>\n<tr>\n<td>Retrospective</td>\n<td>Cải thiện cách làm việc của nhóm.</td>\n</tr>\n</tbody></table></div>\n<p>Cập nhật trạng thái trên Jira. Dùng burndown và velocity để hỗ trợ lập kế hoạch. Daily Scrum bị biến thành buổi chỉ báo cáo cho Scrum Master sẽ mất mục đích chính.</p>\n",
      "searchText": " Theo dõi tiến độ \n  Velocity  chỉ cộng story đạt DoD: 5 + 8 =  13  điểm. Story đã viết 80% nhưng còn thiếu kiểm thử bắt buộc vẫn chưa hoàn thành. \n  \n \n \n Hoạt động Scrum \n Mục đích \n \n \n  \n Sprint Planning \n Đặt Sprint Goal và lập kế hoạch cho việc đã chọn. \n \n \n Daily Scrum \n Kiểm tra tiến độ hướng tới mục tiêu và điều chỉnh kế hoạch. \n \n \n Sprint Review \n Xem sản phẩm với bên liên quan và điều chỉnh backlog. \n \n \n Retrospective \n Cải thiện cách làm việc của nhóm. \n \n   \n Cập nhật trạng thái trên Jira. Dùng burndown và velocity để hỗ trợ lập kế hoạch. Daily Scrum bị biến thành buổi chỉ báo cáo cho Scrum Master sẽ mất mục đích chính. \n"
    }
  },
  "lecture-w7-overview": {
    "en": {
      "title": "Managing change and risk",
      "html": "<h1 id=\"managing-change-and-risk\">Managing change and risk</h1>\n<p><strong>Traditional change control:</strong> Submit a request → assess impact → approve, reject or defer → update the plan, implement, verify and record.</p>\n<p><strong>Scrum:</strong> Add requests to the Product Backlog. The Product Owner orders them and the team protects the current Sprint Goal.</p>\n<p><strong>Risk:</strong> A risk register can track likelihood, impact and response. A <strong>spike</strong> is a time-boxed investigation, such as testing whether two systems can integrate. <strong>Mitigation</strong> reduces likelihood or impact; <strong>contingency</strong> is the agreed fallback if it happens.</p>\n",
      "searchText": " Managing change and risk \n  Traditional change control:  Submit a request → assess impact → approve, reject or defer → update the plan, implement, verify and record. \n  Scrum:  Add requests to the Product Backlog. The Product Owner orders them and the team protects the current Sprint Goal. \n  Risk:  A risk register can track likelihood, impact and response. A  spike  is a time-boxed investigation, such as testing whether two systems can integrate.  Mitigation  reduces likelihood or impact;  contingency  is the agreed fallback if it happens. \n"
    },
    "vi": {
      "title": "Quản lý thay đổi và rủi ro",
      "html": "<h1 id=\"quản-lý-thay-đổi-và-rủi-ro\">Quản lý thay đổi và rủi ro</h1>\n<p><strong>Kiểm soát thay đổi truyền thống:</strong> Gửi yêu cầu → đánh giá tác động → duyệt, từ chối hoặc hoãn → cập nhật kế hoạch, thực hiện, kiểm tra và ghi lại.</p>\n<p><strong>Scrum:</strong> Thêm yêu cầu vào Product Backlog. Product Owner sắp xếp ưu tiên; nhóm bảo vệ Sprint Goal hiện tại.</p>\n<p><strong>Rủi ro:</strong> Sổ rủi ro theo dõi khả năng, tác động và cách ứng phó. <strong>Spike</strong> là nghiên cứu có giới hạn thời gian, ví dụ thử xem hai hệ thống tích hợp được không. <strong>Giảm thiểu</strong> làm giảm khả năng hoặc tác động; <strong>dự phòng</strong> là cách ứng phó đã chuẩn bị nếu rủi ro xảy ra.</p>\n",
      "searchText": " Quản lý thay đổi và rủi ro \n  Kiểm soát thay đổi truyền thống:  Gửi yêu cầu → đánh giá tác động → duyệt, từ chối hoặc hoãn → cập nhật kế hoạch, thực hiện, kiểm tra và ghi lại. \n  Scrum:  Thêm yêu cầu vào Product Backlog. Product Owner sắp xếp ưu tiên; nhóm bảo vệ Sprint Goal hiện tại. \n  Rủi ro:  Sổ rủi ro theo dõi khả năng, tác động và cách ứng phó.  Spike  là nghiên cứu có giới hạn thời gian, ví dụ thử xem hai hệ thống tích hợp được không.  Giảm thiểu  làm giảm khả năng hoặc tác động;  dự phòng  là cách ứng phó đã chuẩn bị nếu rủi ro xảy ra. \n"
    }
  }
};
