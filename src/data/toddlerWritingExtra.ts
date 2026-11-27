import { WritingUnit } from '../types';

export interface WritingUnitExtension {
  extraExercises: WritingUnit['exercises'];
  extraHomeworkHints: string[];
}

export const EXTRA_WRITING_DATA: Record<number, WritingUnitExtension> = {
  1: {
    extraExercises: [
      {
        title: 'Drill mở rộng: Error Correction & Band 6.5+ Sentence Upgrade (Task 2)',
        instruction: 'Sửa lỗi ngữ pháp/từ vựng và nâng cấp các câu viết đơn giản thành câu học thuật chuẩn IELTS.',
        items: [
          {
            prompt: 'Sửa & nâng cấp: "Many people think technology is very good for study because it help students learn fast."',
            hint: 'Dùng "It is widely believed that..." + "facilitate learning"',
            sampleAnswer: 'It is widely believed that modern technology greatly facilitates learning by enabling students to access information rapidly.',
          },
          {
            prompt: 'Sửa & nâng cấp: "Government should spend money for education instead of build big sports stadium."',
            hint: 'spend money ON + V-ing / allocate funding to',
            sampleAnswer: 'Governments should allocate public funding to education rather than constructing massive sports stadiums.',
          },
          {
            prompt: 'Paraphrase: "Some people believe that children should start learning a foreign language at primary school."',
            hint: 'young learners / acquire a second language / early age',
            sampleAnswer: 'There is a common argument that young learners ought to begin acquiring a second language during their primary school years.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Luôn viết Introduction gồm đúng 2 câu: Câu 1 Paraphrase đề bài + Câu 2 Thesis Statement nêu rõ quan điểm.',
      'Mỗi đoạn Body áp dụng công thức PEEL: Point (Luận điểm) → Explain (Giải thích) → Example (Ví dụ) → Link (Chốt ý).',
    ],
  },
  2: {
    extraExercises: [
      {
        title: 'Drill mở rộng: Cause–Effect & Solution Connectors (Task 2)',
        instruction: 'Viết lại câu sử dụng cấu trúc Nguyên nhân – Kết quả và Giải pháp học thuật.',
        items: [
          {
            prompt: 'Nối 2 ý thành 1 câu học thuật: "Urban traffic is increasing. Air quality is getting worse."',
            hint: 'Dùng "lead to" hoặc "result in" + V-ing / danh từ',
            sampleAnswer: 'The rapid rise in urban traffic has led to a severe deterioration in air quality.',
          },
          {
            prompt: 'Viết câu giải pháp dùng Collocation #61 (address the issue): "Chính phủ cần giải quyết vấn đề thất nghiệp ở giới trẻ bằng cách mở rộng đào tạo nghề."',
            hint: 'address the issue of youth unemployment by expanding vocational training',
            sampleAnswer: 'Governments need to address the issue of youth unemployment by expanding accessible vocational training programmes.',
          },
          {
            prompt: 'Viết câu nêu hệ quả: "Thiếu ngủ kéo dài có thể gây hại nghiêm trọng đến sức khỏe tinh thần."',
            hint: 'have a detrimental impact on mental health',
            sampleAnswer: 'Chronic sleep deprivation can have a detrimental impact on individuals’ mental health and productivity.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Body 1 tập trung tối đa 2 nguyên nhân rõ ràng; Body 2 đưa ra 2 giải pháp tương ứng trực tiếp với từng nguyên nhân.',
      'Tránh liệt kê 4–5 ý vụn vặt mà không giải thích sâu.',
    ],
  },
  3: {
    extraExercises: [
      {
        title: 'Drill mở rộng: 3 Cách viết câu mô tả xu hướng (Task 1 Changes Over Time)',
        instruction: 'Chuyển đổi câu mô tả số liệu theo 3 công thức khác nhau (Verb+Adv / There was a Adj+Noun / Time witnessed).',
        items: [
          {
            prompt: 'Chuyển sang công thức "There was a + Adj + Noun": "The consumption of hamburgers rose dramatically from 100g to 500g between 1970 and 1990."',
            hint: 'There was a dramatic rise in...',
            sampleAnswer: 'There was a dramatic rise in hamburger consumption, from 100g in 1970 to 500g in 1990.',
          },
          {
            prompt: 'Chuyển sang công thức "The period witnessed...": "Fish and chips consumption fell steadily over the 20-year period."',
            hint: 'The 20-year period witnessed a steady decline in...',
            sampleAnswer: 'The 20-year period witnessed a steady decline in the consumption of fish and chips.',
          },
          {
            prompt: 'Viết câu Overview cho biểu đồ đường: "Hamburger và Pizza tăng mạnh, trong khi Fish & Chips giảm đều."',
            hint: 'Overall, while ... experienced an upward trend, ... saw a downward trend.',
            sampleAnswer: 'Overall, while the consumption of hamburgers and pizza experienced a marked upward trend, fish and chips saw a steady decline over the period shown.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Overview tuyệt đối KHÔNG đưa số liệu cụ thể — chỉ nêu xu hướng chính (tăng/giảm) và đối tượng cao nhất/thấp nhất.',
      'Đa dạng hóa giới từ số liệu: rise FROM X TO Y (tăng từ X lên Y) vs rise BY Z (tăng thêm Z).',
    ],
  },
  4: {
    extraExercises: [
      {
        title: 'Drill mở rộng: Balanced Discussion & Concession Clauses (Task 2)',
        instruction: 'Luyện cấu trúc nhượng bộ (Although / While / Admittedly) để bài Discussion thuyết phục và khách quan.',
        items: [
          {
            prompt: 'Viết câu nhượng bộ: "Mặc dù làm việc từ xa tiết kiệm thời gian đi lại, nó có thể làm giảm sự gắn kết nhóm."',
            hint: 'While working remotely..., it can weaken team cohesion.',
            sampleAnswer: 'While working remotely saves considerable commuting time, it can gradually weaken team cohesion and informal collaboration.',
          },
          {
            prompt: 'Viết câu mở đoạn Body 2 (chuyển hướng sang quan điểm mình ủng hộ): "Tuy nhiên, tôi tin rằng lợi ích của học trực tuyến vượt trội hơn bất lợi."',
            hint: 'Nevertheless, I am convinced that the advantages ... outweigh the drawbacks.',
            sampleAnswer: 'Nevertheless, I am convinced that the long-term advantages of online education far outweigh its drawbacks.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Với dạng "Discuss both views and give your opinion", hãy trình bày quan điểm bạn KHÔNG ủng hộ ở Body 1, rồi trình bày quan điểm bạn ỦNG HỘ ở Body 2 để kết bài tự nhiên.',
    ],
  },
  5: {
    extraExercises: [
      {
        title: 'Drill mở rộng: Comparative & Superlative Structures (Task 1 Static Charts)',
        instruction: 'Viết câu so sánh số liệu không có yếu tố thời gian bằng cấu trúc gấp lần, tỷ lệ và mệnh đề tương phản.',
        items: [
          {
            prompt: 'So sánh gấp đôi: "Chi tiêu cho thực phẩm ở quốc gia A là 30%, gấp đôi quốc gia B (15%)."',
            hint: 'twice as high as / double that of',
            sampleAnswer: 'Spending on food in Country A stood at 30%, which was twice as high as the figure for Country B (15%).',
          },
          {
            prompt: 'Dùng "whereas": "Học sinh nam thích thể thao (45%), trong khi học sinh nữ chuộng âm nhạc (40%)."',
            hint: 'accounted for ... whereas ...',
            sampleAnswer: 'Sports accounted for 45% of male students’ preferences, whereas 40% of female students favoured music.',
          },
          {
            prompt: 'Dùng "followed closely by": "Nhà ở chiếm tỷ trọng cao nhất (35%), theo sát là giao thông (31%)."',
            hint: 'represented the largest share ... followed closely by ...',
            sampleAnswer: 'Housing represented the largest share of household expenditure at 35%, followed closely by transport at 31%.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Với biểu đồ tĩnh (Static Chart), tuyệt đối KHÔNG dùng từ chỉ xu hướng tăng/giảm (increase/decrease) — chỉ dùng ngôn ngữ so sánh!',
    ],
  },
  6: {
    extraExercises: [
      {
        title: 'Drill mở rộng: Advantages/Disadvantages & Hedging Language (Task 2)',
        instruction: 'Tránh viết quá cực đoan (always, everyone, completely) bằng ngôn ngữ giảm nhẹ học thuật (tend to, may, arguably).',
        items: [
          {
            prompt: 'Giảm nhẹ câu cực đoan: "Social media destroys all real-life friendships."',
            hint: 'excessive use of social media / may undermine',
            sampleAnswer: 'Excessive reliance on social media may undermine face-to-face communication and weaken real-life friendships.',
          },
          {
            prompt: 'Viết câu nêu lợi ích: "Du lịch quốc tế giúp thúc đẩy nền kinh tế địa phương và giao lưu văn hóa."',
            hint: 'boost the local economy / foster cultural exchange',
            sampleAnswer: 'International tourism plays a pivotal role in boosting local economies and fostering cross-cultural understanding.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Nếu đề hỏi "Do the advantages outweigh the disadvantages?", bạn PHẢI trả lời rõ bên nào lớn hơn ngay từ Introduction và Conclusion.',
    ],
  },
  7: {
    extraExercises: [
      {
        title: 'Drill mở rộng: Passive Voice for Maps & Process Diagrams (Task 1)',
        instruction: 'Chuyển các câu mô tả bản đồ và quy trình sản xuất sang thể bị động chuẩn Task 1.',
        items: [
          {
            prompt: 'Map Change (Past → Present): "Họ đã phá bỏ nhà máy cũ ở phía bắc để xây một công viên công cộng."',
            hint: 'was demolished to make way for...',
            sampleAnswer: 'The old factory in the north was demolished to make way for a public park.',
          },
          {
            prompt: 'Map Change (Replacement): "Khu đất nông nghiệp phía tây đã được chuyển đổi thành khu dân cư."',
            hint: 'has been converted into a residential area',
            sampleAnswer: 'The farmland in the west has been converted into a modern residential area.',
          },
          {
            prompt: 'Process Step (Sequencing + Passive): "Sau khi thu hoạch, hạt cà phê được rửa sạch và phơi khô dưới ánh nắng mặt trời."',
            hint: 'Once harvested, ... are washed and dried...',
            sampleAnswer: 'Once harvested, the coffee beans are thoroughly washed and laid out to dry under the sun.',
          },
        ],
      },
    ],
    extraHomeworkHints: [
      'Với Map: luôn dùng phương hướng (to the north of, in the southeast corner) và động từ thay đổi (demolished, replaced, relocated, expanded).',
      'Với Process: luôn mở đầu Overview bằng tổng số bước, điểm bắt đầu và sản phẩm cuối cùng; chia thì Hiện tại đơn bị động.',
    ],
  },
};
