import { ListeningLesson } from '../types';
import { EXTRA_LISTENING_TASKS } from './toddlerListeningExtra';

const BASE_LISTENING_LESSONS: ListeningLesson[] = [
  {
    lesson: 1,
    title: 'Letters and Numbers',
    titleVi: 'Chữ cái dễ nhầm & Số đếm',
    objectives: [
      'Hiểu cấu trúc bài thi IELTS Listening (40 câu, 4 Parts, nghe 1 lần duy nhất, 30 phút + 10 phút chép giấy / 2 phút máy tính)',
      'Phân biệt các cặp chữ cái dễ nghe nhầm: A/R, A/8/H, B/P, D/T, E/I, J/G, S/X/H, Z/C',
      'Nghe và chép chính xác tên riêng, địa chỉ, số thứ tự, ngày tháng và giá tiền',
    ],
    tipsVi: [
      'Tên phổ biến (như London, Edinburgh, Smith) thường KHÔNG được đánh vần trong bài thi IELTS.',
      'Tên dài hoặc tên đường khó sẽ được đánh vần từng chữ cái — hãy chú ý chữ lặp (double L, double S).',
      'Phân biệt trọng âm giữa đuôi -teen (17: seven-TEEN) và -ty (70: SE-ven-ty).',
    ],
    tasks: [
      {
        id: 'l1-t1',
        title: 'Task 1: Spelling & Confusing Letters (Đánh vần tên & địa chỉ)',
        instruction: 'Bấm Nghe và điền chính xác tên hoặc mã chữ cái bạn nghe được:',
        audioScript: [
          { speaker: 'Receptionist', text: 'Welcome to the language center. Could I take your surname please?' },
          { speaker: 'Student', text: 'Yes, it is Hargreaves. That is H, A, R, G, R, E, A, V, E, S.' },
          { speaker: 'Receptionist', text: 'Thank you. And what is your street address in London?' },
          { speaker: 'Student', text: 'I live at 42 Bingley Road. That is B, I, N, G, L, E, Y.' },
          { speaker: 'Receptionist', text: 'Great, and your postcode please?' },
          { speaker: 'Student', text: 'It is S, W, 6, 8, J, G.' },
        ],
        questions: [
          { id: 1, prompt: 'Surname (Họ của học viên):', type: 'fill', answer: 'Hargreaves', hintVi: 'Chú ý H-A-R-G-R-E-A-V-E-S' },
          { id: 2, prompt: 'Street name (Tên đường): 42 ___ Road', type: 'fill', answer: 'Bingley', hintVi: 'Chú ý B vs P, I vs E' },
          { id: 3, prompt: 'Postcode (Mã bưu điện):', type: 'fill', answer: 'SW6 8JG', hintVi: 'Chú ý S, 8, J và G' },
        ],
      },
      {
        id: 'l1-t2',
        title: 'Task 2: Numbers, Ordinals & Prices (Số đếm, Số thứ tự & Giá tiền)',
        instruction: 'Nghe đoạn thông báo và chọn đúng con số được nhắc đến:',
        audioScript: [
          { speaker: 'Announcer', text: 'Attention please. My office has moved to the 5th floor, room 17.' },
          { speaker: 'Announcer', text: 'The total ticket price is ten dollars fifty, and the final exam will take place on the 26th of June.' },
          { speaker: 'Announcer', text: 'At Heathrow Airport, the distance to central London is 15 miles, serving over 70 million passengers per year.' },
        ],
        questions: [
          { id: 1, prompt: 'My office is on the ___ floor.', type: 'choice', options: ['5th', '6th'], answer: '5th' },
          { id: 2, prompt: 'The room number is ___.', type: 'choice', options: ['17', '70'], answer: '17' },
          { id: 3, prompt: 'The ticket costs ___.', type: 'choice', options: ['$10.50', '$10.15'], answer: '$10.50' },
          { id: 4, prompt: 'The final exam is on the ___ of June.', type: 'choice', options: ['25th', '26th'], answer: '26th' },
          { id: 5, prompt: 'Heathrow serves over ___ million passengers per year.', type: 'choice', options: ['17', '70'], answer: '70' },
        ],
      },
    ],
  },
  {
    lesson: 2,
    title: 'Form and Table Completion',
    titleVi: 'Điền biểu mẫu & Điền bảng',
    objectives: [
      'Dự đoán loại thông tin cần điền trước khi nghe (tên, ngày tháng, giá tiền, danh từ số nhiều, tính từ...)',
      'Tuân thủ nghiêm ngặt giới hạn từ (NO MORE THAN TWO/THREE WORDS AND/OR A NUMBER)',
    ],
    tipsVi: [
      'Viết ngày và tháng đúng thứ tự bạn nghe; bỏ đuôi st, nd, rd, th (ví dụ: September 20) để tránh sai chính tả.',
      'Từ có dấu gạch nối (ví dụ: mother-in-law) được tính là MỘT từ.',
      'Nhìn thông tin cùng hàng và cùng cột trong bảng để đoán chính xác loại từ cần điền.',
    ],
    vocabNotes: [
      { term: 'suburb (n)', meaningVi: 'vùng ngoại ô (in the suburbs)' },
      { term: 'neighborhood (n)', meaningVi: 'khu phố, khu vực sinh sống' },
      { term: 'immigrate (v) to ... from ...', meaningVi: 'nhập cư đến ... từ ...' },
    ],
    tasks: [
      {
        id: 'l2-t1',
        title: 'Task 1: Silver Tulip Hotel Booking (Điền biểu mẫu đặt phòng)',
        instruction: 'Nghe hội thoại đặt phòng và điền KHÔNG QUÁ 2 TỪ VÀ/HOẶC 1 SỐ:',
        audioScript: [
          { speaker: 'Receptionist', text: 'Silver Tulip Hotel, how may I help you?' },
          { speaker: 'Guest', text: 'Hi, I would like to book a single room for one night, arriving on September 20.' },
          { speaker: 'Receptionist', text: 'Certainly. May I have your full name please?' },
          { speaker: 'Guest', text: 'Yes, it is Edward Collins. C, O, double L, I, N, S.' },
          { speaker: 'Receptionist', text: 'And your home address in Cambridge?' },
          { speaker: 'Guest', text: '14 Parkside Avenue, Cambridge. Postcode CB1 2RT.' },
          { speaker: 'Receptionist', text: 'How will you be arriving, and would you like breakfast included?' },
          { speaker: 'Guest', text: 'I am coming by train, and yes, please include breakfast.' },
        ],
        questions: [
          { id: 1, prompt: 'Type of room:', type: 'choice', options: ['single', 'double-twin beds', 'double-king-sized bed'], answer: 'single' },
          { id: 2, prompt: 'Guest Name:', type: 'fill', answer: 'Edward Collins' },
          { id: 3, prompt: 'Home address: 14 ___ Avenue, Cambridge', type: 'fill', answer: 'Parkside' },
          { id: 4, prompt: 'Transport:', type: 'fill', answer: 'train' },
          { id: 5, prompt: 'Meals included:', type: 'fill', answer: 'breakfast' },
          { id: 6, prompt: 'Date of arrival:', type: 'fill', answer: 'September 20' },
        ],
      },
      {
        id: 'l2-t2',
        title: 'Task 2: Borneo Trip Table Completion (Điền bảng lịch trình du lịch)',
        instruction: 'Nghe hướng dẫn viên nói về chuyến đi Borneo và điền tối đa 2 từ:',
        audioScript: [
          { speaker: 'Guide', text: 'On Day 1 in Kota Kinabalu, we visit the Mari-Mari Cultural Village to see how the local tribes live. Lunch is included, so please do not eat a big breakfast!' },
          { speaker: 'Guide', text: 'In the afternoon, we take a Gaya Island jungle trek where you can see rare birds and monkeys. Bring sunscreen and a swimsuit.' },
          { speaker: 'Guide', text: 'On Day 2 at Kinabalu National Park, we go on a park walk with a guide and visit a botanical garden. Do not miss the talk on history, geology, and ecology of the park.' },
          { speaker: 'Guide', text: 'On Days 3 and 4, we climb Mount Kinabalu to watch the sunrise at the mountain summit. Remember to bring warm clothes for the last part of the climb.' },
        ],
        questions: [
          { id: 1, prompt: 'See how the ___ live.', type: 'fill', answer: 'local tribes' },
          { id: 2, prompt: "Advice: don't eat a ___.", type: 'fill', answer: 'big breakfast' },
          { id: 3, prompt: 'Gaya Island trek: see birds and ___.', type: 'fill', answer: 'monkeys' },
          { id: 4, prompt: 'Kinabalu National Park: talk on history, ___ and ecology.', type: 'fill', answer: 'geology' },
          { id: 5, prompt: 'See sunrise at the mountain ___.', type: 'fill', answer: 'summit' },
        ],
      },
    ],
  },
  {
    lesson: 3,
    title: 'Matching',
    titleVi: 'Nối thông tin & Nhận diện từ đồng nghĩa',
    objectives: [
      'Nghe và nối thông tin theo thứ tự câu hỏi xuất hiện trong băng',
      'Nhận diện các cụm Paraphrase / Synonyms (đáp án đúng thường được diễn đạt lại thay vì đọc nguyên văn)',
    ],
    tipsVi: [
      'Đọc kỹ câu hỏi và danh sách chữ cái (A–G), gạch chân từ khóa và nghĩ nhanh từ đồng nghĩa.',
      'Bạn có thể nghe thấy NHIỀU lựa chọn được nhắc tới, nhưng chỉ MỘT lựa chọn đúng — đừng vội chọn từ đầu tiên nghe thấy.',
      'Nếu lỡ mất 1 câu, hãy bỏ qua và đi tiếp ngay vì đáp án luôn đi theo thứ tự.',
    ],
    tasks: [
      {
        id: 'l3-t1',
        title: 'Task 1: Talk of the Town — Restaurants in Ogdenville',
        instruction: 'Nghe chuyên gia ẩm thực Chris nhận xét 3 nhà hàng và nối đúng loại hình (A–G):',
        audioScript: [
          { speaker: 'Host', text: 'Welcome to Talk of the Town! Chris, which restaurants did you visit this week?' },
          { speaker: 'Chris', text: "Well, one restaurant I really enjoyed is Adam's on Town Square. I ordered a steak au poivre, a typical French dish. The chef is French, though it actually serves food from all over the world, so it has a huge variety of dishes." },
          { speaker: 'Host', text: 'What about your second recommendation?' },
          { speaker: 'Chris', text: "I can really recommend The Duke on Smith Street. I had lobster and it was tasty. It has a few vegetarian dishes, too, but it's really the seafood dishes that make it famous in town." },
          { speaker: 'Host', text: 'And what about people on a budget?' },
          { speaker: 'Chris', text: "Try The Tower on Market Street. I had a pizza, but it isn't a fast food restaurant — it specializes in all different types of food from Italy, and the lasagne is amazing." },
        ],
        questions: [
          { id: 1, prompt: "1. Adam's → Loại nhà hàng nào?", type: 'choice', options: ['French', 'steakhouse', 'international', 'Italian'], answer: 'international', hintVi: '"serves food from all over the world" = international' },
          { id: 2, prompt: '2. The Duke → Loại nhà hàng nào?', type: 'choice', options: ['vegetarian', 'seafood', 'fast food', 'French'], answer: 'seafood', hintVi: '"the seafood dishes make it famous"' },
          { id: 3, prompt: '3. The Tower → Loại nhà hàng nào?', type: 'choice', options: ['fast food', 'steakhouse', 'Italian', 'international'], answer: 'Italian', hintVi: '"food from Italy" = Italian' },
        ],
      },
      {
        id: 'l3-t2',
        title: 'Task 2: Food Cravings (Từ vựng & Nghe hiểu chi tiết)',
        instruction: 'Nghe đoạn giải thích khoa học về cơn thèm ăn (Food Cravings) và trả lời:',
        audioScript: [
          { speaker: 'Narrator', text: "It's 3 o'clock and you've been hard at work, when a strong desire for chocolate overcomes you. Or perhaps you are coming down with a cold and feel miserable, and all you want is a big bowl of chicken soup." },
          { speaker: 'Narrator', text: 'Scientists compare hunger and cravings this way: hunger is a simple connection between the stomach and the brain, called stomach hunger.' },
          { speaker: 'Narrator', text: 'A craving, however, is more complicated and involves the reward center of the brain. It can be tied to our emotional state and memory, so some scientists call food cravings mind hunger.' },
        ],
        questions: [
          { id: 1, prompt: 'What kind of food might you crave at work?', type: 'fill', answer: 'chocolate' },
          { id: 2, prompt: "What food might you crave when you're under the weather (sick)?", type: 'fill', answer: 'chicken soup' },
          { id: 3, prompt: 'What does the stomach connect with when we are hungry?', type: 'fill', answer: 'the brain' },
          { id: 4, prompt: 'What is another name scientists use for food cravings?', type: 'fill', answer: 'mind hunger' },
        ],
      },
    ],
  },
  {
    lesson: 4,
    title: 'Multiple Choice Questions',
    titleVi: 'Trắc nghiệm & Nhận diện bẫy (Distractors)',
    objectives: [
      'Nhận diện các phương án gây nhiễu (Distractors) — người nói thường nhắc tất cả các số/lựa chọn rồi mới chốt hoặc đổi ý',
      'Phân biệt vai trò từng người nói (2 người ở Part 1, 3–4 người ở Part 3)',
    ],
    tipsVi: [
      'Thứ tự câu hỏi luôn khớp thứ tự thông tin trong đoạn nghe.',
      'Hãy lắng nghe kỹ các từ báo hiệu sự đổi ý: "actually", "but", "instead", "I changed my mind", "that won\'t do".',
      'Đừng chọn đáp án ngay khi vừa nghe thấy từ khóa — hãy đợi hết câu thảo luận!',
    ],
    tasks: [
      {
        id: 'l4-t1',
        title: 'Task 1: Price & Wrapping Distractors (Bẫy con số khi mua hàng)',
        instruction: 'Nghe hội thoại mua bông tai và chọn đáp án đúng (chú ý các con số bẫy!):',
        audioScript: [
          { speaker: 'Customer', text: 'Oh really, those earrings are lovely! How much are they?' },
          { speaker: 'Assistant', text: "Well, they were 30 pounds, but actually we've got a sale on at the moment, so they're only 20 pounds. You save 10 pounds!" },
          { speaker: 'Customer', text: 'Great! Do you offer gift wrapping?' },
          { speaker: 'Assistant', text: 'For 4 pounds we give you a pretty box and wrapping paper. Or for 5 pounds you can have our luxury wrapping with a silver box and ribbon. And a card is 2 pounds extra, making it 7 pounds.' },
          { speaker: 'Customer', text: "It's a special birthday, so I'll take the luxury option. But I already have a card, thank you." },
        ],
        questions: [
          { id: 1, prompt: 'The price of the earrings NOW is...', type: 'choice', options: ['£10', '£20', '£30'], answer: '£20', hintVi: '£30 là giá cũ, £10 là số tiền tiết kiệm được.' },
          { id: 2, prompt: 'How much does the customer pay for wrapping?', type: 'choice', options: ['£4', '£5', '£7'], answer: '£5', hintVi: 'Khách chọn luxury (£5) và đã có sẵn thiệp nên không trả £7.' },
        ],
      },
      {
        id: 'l4-t2',
        title: 'Task 2: Science Tutor & Students (Lab Notebook Experiment)',
        instruction: 'Nghe giáo viên hướng dẫn Tessa và Vincent về sổ ghi chép thí nghiệm:',
        audioScript: [
          { speaker: 'Tutor', text: 'All observations must be recorded in a bound notebook.' },
          { speaker: 'Tessa', text: 'I use a spiral notebook.' },
          { speaker: 'Vincent', text: 'And I use a large notepad.' },
          { speaker: 'Tutor', text: "That won't do! Pages must not be easily torn out. Also write entries in complete sentences — brief notes are hard to decipher at a later date, whereas full sentences mean you are less likely to misinterpret data." },
          { speaker: 'Tessa', text: 'You want us to write the date next to each drawing?' },
          { speaker: 'Tutor', text: 'Yes, every sketch and every entry must be dated.' },
        ],
        questions: [
          { id: 1, prompt: 'Which student is currently using an appropriate notebook?', type: 'choice', options: ['Vincent', 'Tessa', 'Neither student'], answer: 'Neither student', hintVi: 'Giáo viên nói "That won\'t do!" với cả hai bạn.' },
          { id: 2, prompt: 'Writing observations in complete sentences...', type: 'choice', options: ['is not a good use of time', 'makes them easier to interpret later', 'means others can read them'], answer: 'makes them easier to interpret later' },
          { id: 3, prompt: 'The students must write dates...', type: 'choice', options: ['next to each drawing', 'next to each written section', 'next to each drawing and written section'], answer: 'next to each drawing and written section' },
        ],
      },
    ],
  },
  {
    lesson: 5,
    title: 'Map Labelling',
    titleVi: 'Định vị bản đồ & Chỉ đường',
    objectives: [
      'Thành thạo giới từ chỉ vị trí (opposite, next to, between, on the corner of, at the intersection of...)',
      'Nắm vững 8 hướng la bàn (North, South, East, West, NE, SE, SW, NW) và động từ chỉ đường',
    ],
    tipsVi: [
      'Luôn tìm ĐIỂM BẮT ĐẦU (Starting Point / Entrance / You are here) trước khi băng chạy.',
      'Phân biệt chữ cái nào chỉ tên đường (road) và chữ cái nào chỉ tòa nhà (building).',
      'Đi theo thứ tự số câu hỏi (1 → 2 → 3) và dùng tay/mắt dò theo đường đi người nói mô tả.',
    ],
    tasks: [
      {
        id: 'l5-t1',
        title: 'Task 1: Music Festival Map Labelling (Bản đồ tương tác)',
        instruction: 'Nghe mô tả khu lễ hội và chọn đúng vị trí (1, 2, 3) trên sơ đồ bên cạnh:',
        audioScript: [
          { speaker: 'Organizer', text: "Welcome to the Music Festival! Let's orient you from the Entrance on the right side." },
          { speaker: 'Organizer', text: 'To find the First Aid Tent, walk straight past the Bar and Visitors Toilets to the far top-left corner, directly above the Food Tent — that is spot number 1.' },
          { speaker: 'Organizer', text: 'If you need the Main Security Office, head to the center-left area right between the Food Tent and Campsite 1, just to the left of Disabled Viewing — that is spot number 2.' },
          { speaker: 'Organizer', text: "Finally, the Visitors' Meeting Point is located right below the Bar and to the right of Disabled Viewing, near the Entrance — that is spot number 3." },
        ],
        mapPins: [
          { id: '1', label: 'Spot 1 (Top-Left above Food Tent)', x: 18, y: 18 },
          { id: '2', label: 'Spot 2 (Between Food Tent & Campsite 1)', x: 25, y: 55 },
          { id: '3', label: 'Spot 3 (Below Bar, near Entrance)', x: 74, y: 56 },
        ],
        questions: [
          { id: 1, prompt: 'Spot 1 trên bản đồ là vị trí nào?', type: 'choice', options: ['small security office', 'main security office', 'first aid tent', "visitors' meeting point"], answer: 'first aid tent' },
          { id: 2, prompt: 'Spot 2 trên bản đồ là vị trí nào?', type: 'choice', options: ['small security office', 'main security office', 'first aid tent', 'staff toilets'], answer: 'main security office' },
          { id: 3, prompt: 'Spot 3 trên bản đồ là vị trí nào?', type: 'choice', options: ['staff meeting point', "visitors' meeting point", 'first aid tent', 'staff toilets'], answer: "visitors' meeting point" },
        ],
      },
    ],
  },
  {
    lesson: 6,
    title: 'Note Completion',
    titleVi: 'Điền ghi chú bài giảng (Part 4)',
    objectives: [
      'Nhận diện các cụm từ chuyển ý (Signposting phrases: Firstly, In addition, So now I\'m going to talk about, To sum up...)',
      'Dùng các tiêu đề (Headings) để theo dõi mạch bài giảng đại học',
    ],
    tipsVi: [
      'Chú ý Signposting phrases để biết chính xác khi nào diễn giả chuyển sang mục/tiêu đề tiếp theo.',
      'Thông tin trong băng thường đổi cấu trúc câu và thứ tự từ so với tờ ghi chú — hãy nghe theo nghĩa!',
    ],
    tasks: [
      {
        id: 'l6-t1',
        title: 'Task 1: The American Bullfrog (Ghi chú bài giảng sinh học)',
        instruction: 'Nghe bài giảng về Ếch bò Mỹ và điền MỘT TỪ VÀ/HOẶC MỘT SỐ:',
        audioScript: [
          { speaker: 'Lecturer', text: 'The American bullfrog comes from the east of America, and it was brought to Britain in the early 19th century.' },
          { speaker: 'Lecturer', text: 'Now, let me tell you about its appearance. Interestingly, female American bullfrogs are larger than males — they can weigh up to 750 grams. Take a look at its head: it is really broad and flat. And the male frog has a yellow throat, while the female has a white one.' },
          { speaker: 'Lecturer', text: "So, let's move on to why we dislike them. They eat insects, fish, birds, and even snakes! Thirdly, they carry a disease dangerous to other frogs. Finally, around 100,000 pounds has been spent monitoring them." },
        ],
        questions: [
          { id: 1, prompt: 'Introduced into the UK at the beginning of the ___ century.', type: 'fill', answer: '19th' },
          { id: 2, prompt: 'Female weighs up to ___ grams.', type: 'fill', answer: '750' },
          { id: 3, prompt: 'Has a flat ___.', type: 'fill', answer: 'head' },
          { id: 4, prompt: 'Male frog has a ___ colored throat.', type: 'fill', answer: 'yellow' },
          { id: 5, prompt: 'Eats insects, fish, birds and animals including ___.', type: 'fill', answer: 'snakes' },
          { id: 6, prompt: 'Financial costs: a total of £___ already spent on research.', type: 'fill', answer: '100,000/100000' },
        ],
      },
      {
        id: 'l6-t2',
        title: 'Task 2: The Box Jellyfish (Ghi chú ngắn)',
        instruction: 'Nghe thông tin về Sứa hộp và điền MỘT TỪ VÀ/HOẶC MỘT SỐ:',
        audioScript: [
          { speaker: 'Lecturer', text: 'The box jellyfish lives in warm seas not far from the coast, with the most dangerous species found in the sea near Australia.' },
          { speaker: 'Lecturer', text: 'It is light blue, shaped like a box, with tentacles growing up to 3 meters in length, and surprisingly it has 24 eyes.' },
          { speaker: 'Lecturer', text: 'When tentacles touch a human, they stick to them and deliver a strong sting. Swimmers may not reach shore because of such great pain. If stung, pour vinegar over the tentacles — or if unavailable, put sand on the skin.' },
        ],
        questions: [
          { id: 1, prompt: 'Most dangerous box jellyfish found in the sea near ___.', type: 'fill', answer: 'Australia' },
          { id: 2, prompt: 'Tentacles grow up to ___ meters in length.', type: 'fill', answer: '3' },
          { id: 3, prompt: 'Has ___ eyes.', type: 'fill', answer: '24' },
          { id: 4, prompt: 'When tentacles touch a human, they ___ to them.', type: 'fill', answer: 'stick' },
          { id: 5, prompt: 'If vinegar is not available, put ___ on the skin.', type: 'fill', answer: 'sand' },
        ],
      },
    ],
  },
];

export const TODDLER_LISTENING_LESSONS: ListeningLesson[] = BASE_LISTENING_LESSONS.map((lesson) => ({
  ...lesson,
  tasks: [...lesson.tasks, ...(EXTRA_LISTENING_TASKS[lesson.lesson] || [])],
}));
