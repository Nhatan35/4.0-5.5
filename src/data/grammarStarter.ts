export interface GrammarTopic {
  id: string;
  category: 'tenses-core' | 'tenses-advanced' | 'core-rules';
  title: string;
  titleVi: string;
  whenToUseVi: string;
  formula: string;
  signalWords?: string[];
  examples: { en: string; vi: string }[];
  commonMistakeVi: string;
  quickQuiz: {
    prompt: string;
    options: string[];
    answer: string;
    explanationVi: string;
  }[];
}

export const GRAMMAR_CATEGORIES: { id: GrammarTopic['category']; label: string; descVi: string }[] = [
  {
    id: 'tenses-core',
    label: '6 Thì Giao tiếp Cốt lõi (85% đời sống)',
    descVi: 'Nắm chắc 6 thì này là đủ nói và viết tự tin trong phần lớn tình huống hàng ngày & IELTS Toddler',
  },
  {
    id: 'tenses-advanced',
    label: '6 Thì Nâng cao (IELTS & Kể chuyện sâu)',
    descVi: 'Giúp diễn đạt mốc thời gian chính xác, câu phức mượt mà và ăn điểm Grammar Range',
  },
  {
    id: 'core-rules',
    label: '6 Quy tắc Nền tảng cho Người mới',
    descVi: 'Trật tự câu SVO, Mạo từ a/an/the, Giới từ in/on/at, Bị động, Câu điều kiện & Mệnh đề quan hệ',
  },
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  // === 6 CORE TENSES ===
  {
    id: 'present-simple',
    category: 'tenses-core',
    title: '1. Present Simple',
    titleVi: 'Hiện tại đơn',
    whenToUseVi: 'Diễn tả thói quen hàng ngày, sự thật hiển nhiên, lịch trình cố định và sở thích (Speaking Part 1).',
    formula: '(+) S + V(s/es)  |  (-) S + do/does + not + V  |  (?) Do/Does + S + V?',
    signalWords: ['always', 'usually', 'often', 'sometimes', 'rarely', 'every day', 'on weekends'],
    examples: [
      { en: 'I usually wake up at 6:30 a.m. and drink black coffee.', vi: 'Tôi thường thức dậy lúc 6:30 sáng và uống cà phê đen.' },
      { en: 'She works as a business analyst in Ho Chi Minh City.', vi: 'Cô ấy làm chuyên viên phân tích nghiệp vụ tại TP.HCM.' },
      { en: 'Water boils at 100 degrees Celsius.', vi: 'Nước sôi ở 100 độ C.' },
    ],
    commonMistakeVi: 'Hay quên thêm -s/-es với chủ ngữ số ít (He/She/It): sai "She go" → đúng "She goes".',
    quickQuiz: [
      {
        prompt: 'My sister ___ English for 30 minutes every evening.',
        options: ['study', 'studies', 'studying'],
        answer: 'studies',
        explanationVi: 'Chủ ngữ "My sister" là ngôi thứ 3 số ít + "every evening" → chia hiện tại đơn "studies".',
      },
      {
        prompt: '___ your parents live near the city centre?',
        options: ['Do', 'Does', 'Are'],
        answer: 'Do',
        explanationVi: '"your parents" là số nhiều + động từ thường "live" → dùng trợ động từ "Do".',
      },
    ],
  },
  {
    id: 'present-continuous',
    category: 'tenses-core',
    title: '2. Present Continuous',
    titleVi: 'Hiện tại tiếp diễn',
    whenToUseVi: 'Hành động đang xảy ra ngay lúc nói, dự án/thói quen tạm thời hiện tại, hoặc kế hoạch chắc chắn trong tương lai gần.',
    formula: '(+) S + am/is/are + V-ing  |  (-) S + am/is/are + not + V-ing  |  (?) Am/Is/Are + S + V-ing?',
    signalWords: ['now', 'right now', 'at the moment', 'currently', 'these days'],
    examples: [
      { en: 'I am currently preparing for my IELTS exam.', vi: 'Hiện tại tôi đang ôn thi IELTS.' },
      { en: 'We are meeting the client at 3 p.m. tomorrow.', vi: 'Chúng tôi sẽ gặp khách hàng lúc 3 giờ chiều mai (đã chốt lịch).' },
    ],
    commonMistakeVi: 'Không dùng thì tiếp diễn với động từ chỉ trạng thái (know, like, want, believe): sai "I am knowing" → đúng "I know".',
    quickQuiz: [
      {
        prompt: 'Listen! Someone ___ at the front door.',
        options: ['knocks', 'is knocking', 'knocked'],
        answer: 'is knocking',
        explanationVi: 'Có từ "Listen!" báo hiệu hành động đang diễn ra ngay lúc nói → Hiện tại tiếp diễn.',
      },
    ],
  },
  {
    id: 'past-simple',
    category: 'tenses-core',
    title: '3. Past Simple',
    titleVi: 'Quá khứ đơn',
    whenToUseVi: 'Sự việc đã xảy ra và kết thúc hoàn toàn ở một mốc thời gian trong quá khứ (Speaking Part 2 kể chuyện & Writing Task 1 biểu đồ quá khứ).',
    formula: '(+) S + V2/V-ed  |  (-) S + did not + V  |  (?) Did + S + V?',
    signalWords: ['yesterday', 'last week/year', 'in 2020', 'two days ago', 'when I was a child'],
    examples: [
      { en: 'Last summer, we travelled to Da Nang and stayed near the beach.', vi: 'Mùa hè năm ngoái, chúng tôi đi Đà Nẵng và ở gần bãi biển.' },
      { en: 'Hamburger consumption rose sharply between 1970 and 1990.', vi: 'Lượng tiêu thụ hamburger đã tăng mạnh từ năm 1970 đến 1990.' },
    ],
    commonMistakeVi: 'Sau "did / didn’t", động từ PHẢI trở về nguyên mẫu: sai "Did you went?" → đúng "Did you go?".',
    quickQuiz: [
      {
        prompt: 'I ___ a really inspiring documentary last night.',
        options: ['watch', 'watched', 'have watched'],
        answer: 'watched',
        explanationVi: 'Có mốc thời gian quá khứ xác định "last night" → Quá khứ đơn.',
      },
    ],
  },
  {
    id: 'present-perfect',
    category: 'tenses-core',
    title: '4. Present Perfect',
    titleVi: 'Hiện tại hoàn thành',
    whenToUseVi: 'Hành động bắt đầu trong quá khứ và kéo dài đến hiện tại, trải nghiệm đời người (chưa rõ mốc giờ), hoặc sự thay đổi vừa xảy ra (Maps / Hometown changes).',
    formula: '(+) S + have/has + V3/V-ed  |  (-) S + have/has + not + V3  |  (?) Have/Has + S + V3?',
    signalWords: ['since', 'for', 'already', 'yet', 'ever', 'never', 'recently', 'over the past 5 years'],
    examples: [
      { en: 'I have lived in this neighbourhood for five years.', vi: 'Tôi đã sống ở khu phố này được 5 năm rồi.' },
      { en: 'My hometown has changed dramatically over the past decade.', vi: 'Quê hương tôi đã thay đổi đáng kể suốt thập kỷ qua.' },
    ],
    commonMistakeVi: 'Không dùng Present Perfect khi có mốc quá khứ cụ thể ("yesterday", "in 2019"): sai "I have gone there in 2019" → đúng "I went there in 2019".',
    quickQuiz: [
      {
        prompt: 'We have known each other ___ we were in high school.',
        options: ['for', 'since', 'ago'],
        answer: 'since',
        explanationVi: 'Đi với mốc thời gian/mệnh đề quá khứ dùng "since"; khoảng thời gian dùng "for".',
      },
    ],
  },
  {
    id: 'future-simple',
    category: 'tenses-core',
    title: '5. Future Simple (Will)',
    titleVi: 'Tương lai đơn (Will)',
    whenToUseVi: 'Quyết định ngay lúc nói, lời hứa/đề nghị giúp đỡ, và dự đoán dựa trên quan điểm cá nhân (I think / probably).',
    formula: '(+) S + will + V  |  (-) S + won’t + V  |  (?) Will + S + V?',
    signalWords: ['tomorrow', 'next week', 'in the future', 'I think', 'probably', 'I promise'],
    examples: [
      { en: 'Don’t worry, I will send you the report by 5 p.m.', vi: 'Đừng lo, tôi sẽ gửi báo cáo cho bạn trước 5 giờ chiều.' },
      { en: 'I believe renewable energy will replace fossil fuels eventually.', vi: 'Tôi tin năng lượng tái tạo rồi sẽ thay thế nhiên liệu hóa thạch.' },
    ],
    commonMistakeVi: 'Sau "will" luôn là động từ nguyên mẫu không "to": sai "will to go" → đúng "will go".',
    quickQuiz: [
      {
        prompt: 'That bag looks heavy. I ___ carry it for you!',
        options: ['will', 'am going to', 'carried'],
        answer: 'will',
        explanationVi: 'Đề nghị giúp đỡ tự phát ngay lúc nói → dùng "will".',
      },
    ],
  },
  {
    id: 'be-going-to',
    category: 'tenses-core',
    title: '6. Near Future (Be going to)',
    titleVi: 'Tương lai gần (Dự định đã lên kế hoạch)',
    whenToUseVi: 'Kế hoạch/dự định đã quyết định từ trước lúc nói, hoặc dự đoán có bằng chứng rõ ràng trước mắt.',
    formula: 'S + am/is/are + going to + V',
    signalWords: ['this weekend', 'next month', 'Look at those dark clouds!'],
    examples: [
      { en: 'I am going to take the IELTS test in six months.', vi: 'Tôi dự định sẽ thi IELTS trong 6 tháng nữa.' },
      { en: 'Look at those dark clouds—it is going to rain soon.', vi: 'Nhìn đám mây đen kìa—trời sắp mưa rồi.' },
    ],
    commonMistakeVi: 'Quên động từ to-be (am/is/are) trước "going to": sai "I going to travel" → đúng "I am going to travel".',
    quickQuiz: [
      {
        prompt: 'We have already booked the tickets. We ___ visit Japan next April.',
        options: ['are going to', 'will', 'visited'],
        answer: 'are going to',
        explanationVi: 'Đã đặt vé từ trước (có kế hoạch sẵn) → dùng "be going to".',
      },
    ],
  },

  // === 6 ADVANCED TENSES ===
  {
    id: 'past-continuous',
    category: 'tenses-advanced',
    title: '7. Past Continuous',
    titleVi: 'Quá khứ tiếp diễn',
    whenToUseVi: 'Hành động đang diễn ra tại 1 thời điểm quá khứ, hoặc làm nền cho 1 hành động quá khứ đơn xen vào (rất hay dùng khi kể chuyện Part 2).',
    formula: 'S + was/were + V-ing',
    signalWords: ['while', 'at 8 p.m. yesterday', 'when (xen vào)'],
    examples: [
      { en: 'While we were walking to the café, it suddenly started pouring.', vi: 'Trong lúc chúng tôi đang đi bộ tới quán cà phê thì trời bỗng đổ mưa như trút.' },
    ],
    commonMistakeVi: 'Nhầm was (I/he/she/it) với were (you/we/they).',
    quickQuiz: [
      {
        prompt: 'What ___ you doing when I called you last night?',
        options: ['was', 'were', 'did'],
        answer: 'were',
        explanationVi: 'Chủ ngữ "you" đi với "were" trong Quá khứ tiếp diễn.',
      },
    ],
  },
  {
    id: 'past-perfect',
    category: 'tenses-advanced',
    title: '8. Past Perfect',
    titleVi: 'Quá khứ hoàn thành',
    whenToUseVi: 'Diễn tả hành động đã xảy ra TRƯỚC một hành động/mốc thời gian khác trong quá khứ.',
    formula: 'S + had + V3/V-ed',
    signalWords: ['by the time', 'before', 'after', 'already (trong quá khứ)'],
    examples: [
      { en: 'By the time we arrived at the gate, the plane had already taken off.', vi: 'Lúc chúng tôi ra tới cổng thì máy bay đã cất cánh mất rồi.' },
    ],
    commonMistakeVi: 'Chỉ dùng Past Perfect khi có 2 sự kiện quá khứ cần phân rõ trước – sau.',
    quickQuiz: [
      {
        prompt: 'She felt confident because she ___ practiced her speech ten times.',
        options: ['has', 'had', 'was'],
        answer: 'had',
        explanationVi: 'Việc luyện tập xảy ra TRƯỚC cảm giác tự tin trong quá khứ (felt) → had + V3.',
      },
    ],
  },
  {
    id: 'present-perfect-continuous',
    category: 'tenses-advanced',
    title: '9. Present Perfect Continuous',
    titleVi: 'Hiện tại hoàn thành tiếp diễn',
    whenToUseVi: 'Nhấn mạnh tính LIÊN TỤC không ngừng nghỉ của hành động từ quá khứ kéo tới hiện tại.',
    formula: 'S + have/has + been + V-ing',
    signalWords: ['for hours', 'all morning', 'since 8 a.m.'],
    examples: [
      { en: 'I have been learning English for three months, and my listening is improving fast.', vi: 'Tôi đã học tiếng Anh liên tục được 3 tháng rồi và kỹ năng nghe đang tiến bộ rất nhanh.' },
    ],
    commonMistakeVi: 'Quên chữ "been" ở giữa: sai "I have working" → đúng "I have been working".',
    quickQuiz: [
      {
        prompt: 'He is exhausted because he ___ working since 7 a.m.',
        options: ['has been', 'is', 'was'],
        answer: 'has been',
        explanationVi: 'Hành động kéo dài liên tục từ 7h sáng tới hiện tại để lại kết quả mệt mỏi → has been working.',
      },
    ],
  },
  {
    id: 'future-continuous',
    category: 'tenses-advanced',
    title: '10. Future Continuous',
    titleVi: 'Tương lai tiếp diễn',
    whenToUseVi: 'Hành động sẽ ĐANG diễn ra tại một giờ cụ thể trong tương lai.',
    formula: 'S + will be + V-ing',
    signalWords: ['at this time tomorrow', 'at 9 a.m. next Monday'],
    examples: [
      { en: 'At this time next week, I will be flying to Singapore.', vi: 'Vào giờ này tuần sau, tôi sẽ đang bay sang Singapore.' },
    ],
    commonMistakeVi: 'Quên "be" sau "will": sai "will flying" → đúng "will be flying".',
    quickQuiz: [
      {
        prompt: 'Don’t call at 8 p.m. tonight—I ___ having dinner with my family.',
        options: ['will', 'will be', 'am'],
        answer: 'will be',
        explanationVi: 'Đang diễn ra tại đúng mốc 8 giờ tối nay → will be + V-ing.',
      },
    ],
  },
  {
    id: 'future-perfect',
    category: 'tenses-advanced',
    title: '11. Future Perfect',
    titleVi: 'Tương lai hoàn thành',
    whenToUseVi: 'Hành động sẽ HOÀN TẤT TRƯỚC một mốc thời gian trong tương lai (rất hay dùng trong Writing Task 1 dự báo tương lai).',
    formula: 'S + will have + V3/V-ed',
    signalWords: ['by 2030', 'by the end of this year', 'before next Friday'],
    examples: [
      { en: 'By the end of these 8 weeks, I will have completed all 50 collocation lessons.', vi: 'Trước khi kết thúc 8 tuần này, tôi sẽ đã hoàn thành trọn vẹn 50 bài collocation.' },
    ],
    commonMistakeVi: 'Nhớ cụm "by + mốc tương lai" là dấu hiệu vàng của Future Perfect.',
    quickQuiz: [
      {
        prompt: 'By 2030, electric cars ___ become much cheaper.',
        options: ['will have', 'will be', 'have'],
        answer: 'will have',
        explanationVi: '"By 2030" + V3 (become) → Future Perfect "will have become".',
      },
    ],
  },
  {
    id: 'past-perfect-continuous',
    category: 'tenses-advanced',
    title: '12. Past Perfect Continuous',
    titleVi: 'Quá khứ hoàn thành tiếp diễn',
    whenToUseVi: 'Nhấn mạnh hành động đã diễn ra LIÊN TỤC trong bao lâu TRƯỚC một sự kiện quá khứ khác.',
    formula: 'S + had been + V-ing',
    signalWords: ['for 2 hours before...', 'all day when...'],
    examples: [
      { en: 'They had been waiting for an hour before the bus finally arrived.', vi: 'Họ đã đứng đợi suốt một tiếng đồng hồ trước khi xe buýt cuối cùng cũng tới.' },
    ],
    commonMistakeVi: 'Chỉ cần dùng khi muốn nhấn mạnh độ dài thời gian chờ đợi/làm việc trước 1 mốc quá khứ.',
    quickQuiz: [
      {
        prompt: 'She ___ studying for three hours before she took a break.',
        options: ['had been', 'has been', 'was'],
        answer: 'had been',
        explanationVi: 'Kéo dài 3 tiếng trước khi nghỉ (took - quá khứ) → had been studying.',
      },
    ],
  },

  // === 6 CORE GRAMMAR RULES ===
  {
    id: 'sentence-svo',
    category: 'core-rules',
    title: '1. Cấu trúc câu chuẩn SVO',
    titleVi: 'Chủ ngữ + Động từ + Tân ngữ (+ Nơi chốn + Thời gian)',
    whenToUseVi: 'Mọi câu tiếng Anh hoàn chỉnh BẮT BUỘC có Chủ ngữ (S) và Động từ (V). Trạng từ nơi chốn đứng trước thời gian.',
    formula: 'Subject + Verb + Object + Place + Time',
    examples: [
      { en: 'I practice English at home every evening.', vi: 'Tôi luyện tiếng Anh ở nhà mỗi tối.' },
      { en: 'She is very diligent. (Khi không có động từ hành động, phải có to-be!)', vi: 'Cô ấy rất chăm chỉ.' },
    ],
    commonMistakeVi: 'Lỗi số 1 của người Việt mới học: thiếu động từ to-be trước tính từ ("I very happy" ❌ → "I am very happy" ✅).',
    quickQuiz: [
      {
        prompt: 'Chọn câu đúng ngữ pháp:',
        options: ['My city very crowded in rush hour.', 'My city is very crowded during rush hour.', 'Is very crowded my city.'],
        answer: 'My city is very crowded during rush hour.',
        explanationVi: 'Trước tính từ "crowded" bắt buộc phải có động từ to-be "is".',
      },
    ],
  },
  {
    id: 'articles-a-an-the',
    category: 'core-rules',
    title: '2. Mạo từ A / An / The',
    titleVi: 'Cách dùng mạo từ không bị trừ điểm Writing & Speaking',
    whenToUseVi: 'A/An cho danh từ đếm được số ít nhắc lần đầu ("An" trước âm nguyên âm u, e, o, a, i). "The" khi cả 2 người đều biết rõ vật nào, hoặc vật duy nhất (the sun, the internet), hoặc so sánh nhất (the best).',
    formula: 'a + phụ âm | an + âm nguyên âm | the + xác định | Ø + danh từ số nhiều nói chung',
    examples: [
      { en: 'I bought a laptop yesterday. The laptop is super lightweight.', vi: 'Hôm qua tôi mua một cái laptop. Cái laptop đó siêu nhẹ.' },
      { en: 'Books are a great source of knowledge. (Nói chung không dùng "The")', vi: 'Sách là nguồn tri thức tuyệt vời.' },
    ],
    commonMistakeVi: 'Chú ý dựa vào ÂM ĐỌC chứ không phải chữ cái: "an hour" (h câm), "a university" (đọc là /juː/).',
    quickQuiz: [
      {
        prompt: 'It takes about ___ hour to drive to the airport.',
        options: ['a', 'an', 'the'],
        answer: 'an',
        explanationVi: '"hour" có chữ h câm, phát âm bắt đầu bằng nguyên âm /aʊ/ → dùng "an".',
      },
    ],
  },
  {
    id: 'prepositions-in-on-at',
    category: 'core-rules',
    title: '3. Giới từ IN / ON / AT (Tam giác vàng)',
    titleVi: 'Quy tắc Từ Rộng → Vừa → Điểm Chính Xác',
    whenToUseVi: 'IN = Rộng nhất (thế kỷ, năm, tháng, mùa, thành phố, bên trong). ON = Vừa (ngày, thứ, ngày tháng, bề mặt, tên đường). AT = Điểm chính xác (giờ cụ thể, địa chỉ có số nhà, at night).',
    formula: 'IN (2026, May, Vietnam) → ON (Monday, May 5th, the table) → AT (7:30 p.m., 48 Maple St)',
    examples: [
      { en: 'The workshop starts at 9:00 a.m. on Monday in October.', vi: 'Hội thảo bắt đầu lúc 9 giờ sáng thứ Hai trong tháng Mười.' },
    ],
    commonMistakeVi: 'Sai "in Monday" → đúng "on Monday"; sai "at the morning" → đúng "in the morning" (nhưng "at night").',
    quickQuiz: [
      {
        prompt: 'My flight departs ___ 6:45 a.m. ___ Friday.',
        options: ['at / on', 'on / in', 'in / at'],
        answer: 'at / on',
        explanationVi: 'Giờ cụ thể dùng "at"; thứ trong tuần dùng "on".',
      },
    ],
  },
  {
    id: 'passive-voice',
    category: 'core-rules',
    title: '4. Câu Bị động (Passive Voice)',
    titleVi: 'Cực kỳ quan trọng cho Writing Task 1 (Maps & Process)',
    whenToUseVi: 'Khi nhấn mạnh vào hành động hoặc đối tượng chịu tác động hơn là ai làm (ví dụ: quy trình sản xuất, thay đổi bản đồ).',
    formula: 'S + be (chia theo thì) + V3/V-ed (+ by O)',
    examples: [
      { en: 'Coffee beans are harvested and dried under the sun. (Process - Hiện tại đơn)', vi: 'Hạt cà phê được thu hoạch và phơi khô dưới nắng.' },
      { en: 'The old factory was demolished to make way for a park. (Map - Quá khứ đơn)', vi: 'Nhà máy cũ đã bị phá bỏ để nhường chỗ cho công viên.' },
    ],
    commonMistakeVi: 'Quên động từ "be" hoặc quên chia V3: sai "The bridge built in 2010" → đúng "The bridge was built in 2010".',
    quickQuiz: [
      {
        prompt: 'After collection, plastic bottles ___ sorted by colour.',
        options: ['are', 'is', 'have'],
        answer: 'are',
        explanationVi: '"plastic bottles" là số nhiều + quy trình hiện tại đơn bị động → are sorted.',
      },
    ],
  },
  {
    id: 'conditionals',
    category: 'core-rules',
    title: '5. Câu Điều kiện (If — Loại 1 & Loại 2)',
    titleVi: 'Nêu hệ quả thực tế & giả định ăn điểm Writing Task 2 / Speaking Part 3',
    whenToUseVi: 'Loại 1: Có thật, có thể xảy ra ở hiện tại/tương lai. Loại 2: Giả định trái với thực tế hiện tại (ước/tưởng tượng).',
    formula: 'Loại 1: If + S + V(htđ), S + will/can + V  |  Loại 2: If + S + V2/were, S + would/could + V',
    examples: [
      { en: 'If governments invest in public transit, traffic congestion will decrease. (Loại 1)', vi: 'Nếu chính phủ đầu tư giao thông công cộng, tắc đường sẽ giảm.' },
      { en: 'If I had more free time, I would learn to play the guitar. (Loại 2)', vi: 'Nếu tôi có nhiều thời gian rảnh hơn, tôi sẽ học chơi guitar.' },
    ],
    commonMistakeVi: 'Không dùng "will" trong mệnh đề có "If": sai "If it will rain" → đúng "If it rains".',
    quickQuiz: [
      {
        prompt: 'If I ___ you, I would practice speaking aloud for 10 minutes every day.',
        options: ['am', 'was', 'were'],
        answer: 'were',
        explanationVi: 'Câu điều kiện loại 2 chuẩn dùng "were" cho mọi ngôi ("If I were you...").',
      },
    ],
  },
  {
    id: 'relative-clauses',
    category: 'core-rules',
    title: '6. Mệnh đề Quan hệ (Who / Which / That / Where)',
    titleVi: 'Nối 2 câu đơn thành câu phức mượt mà (Band 6.5+)',
    whenToUseVi: 'Bổ sung thông tin cho danh từ đứng trước mà không phải lặp lại từ: who (người), which (vật), that (người/vật), where (nơi chốn), whose (sở hữu).',
    formula: 'N (người) + who/that + V...  |  N (vật) + which/that + V...',
    examples: [
      { en: 'I admire my mentor, who always gives me constructive feedback.', vi: 'Tôi ngưỡng mộ người cố vấn, người luôn cho tôi phản hồi mang tính xây dựng.' },
      { en: 'This is the café where I usually study on Sunday mornings.', vi: 'Đây là quán cà phê nơi tôi thường học vào sáng Chủ nhật.' },
    ],
    commonMistakeVi: 'Không dùng "that" sau dấu phẩy (mệnh đề quan hệ không xác định).',
    quickQuiz: [
      {
        prompt: 'Remote work is a trend ___ has reshaped modern office culture.',
        options: ['who', 'which', 'where'],
        answer: 'which',
        explanationVi: '"a trend" là sự vật → dùng "which" (hoặc "that").',
      },
    ],
  },
];
