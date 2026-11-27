import { NavSection } from '../types';

export interface RoadmapTask {
  id: string;
  label: string;
  labelVi: string;
  section: NavSection;
  itemId?: number | string;
  durationMin: number;
  tag: 'Speaking' | 'Writing' | 'Listening' | 'Reading' | 'Collocations' | 'Fluency';
}

export interface RoadmapWeek {
  week: number;
  phase: string;
  title: string;
  goalVi: string;
  tasks: RoadmapTask[];
}

export const LEARNING_ROADMAP: RoadmapWeek[] = [
  {
    week: 1,
    phase: 'Giai đoạn 1: Khởi động nền tảng (Tuần 1–2)',
    title: 'Làm quen phát âm, sở thích & gia đình',
    goalVi: 'Nghe chuẩn chữ cái & số, tự tin giới thiệu bản thân, sở thích và gia đình bằng collocations tự nhiên.',
    tasks: [
      { id: 'rm-w1-0', label: 'Phát âm 44 âm IPA & Ngữ pháp Nền tảng (6 Thì cốt lõi)', labelVi: 'Nghe chỉnh khẩu hình 44 âm IPA + nắm vững 6 thì giao tiếp & cấu trúc câu SVO', section: 'fluency', durationMin: 20, tag: 'Fluency' },
      { id: 'rm-w1-1', label: 'Listening L1: Letters & Numbers (4 Tracks)', labelVi: 'Nghe chữ cái dễ nhầm, đánh vần, số đếm & bẫy tự sửa', section: 'listening', itemId: 1, durationMin: 20, tag: 'Listening' },
      { id: 'rm-w1-2', label: 'Speaking Unit 1: Leisure & Interests', labelVi: 'Nói Part 1, Part 2, bài tập ngữ pháp & mở rộng Part 3', section: 'speaking', itemId: 1, durationMin: 20, tag: 'Speaking' },
      { id: 'rm-w1-3', label: '1000 Collocations L1–L5', labelVi: 'Gia đình, Quan hệ, Ngoại hình, Tính cách, Cảm xúc (bấm cụm từ xem nghĩa VN)', section: 'collocations1000', itemId: 1, durationMin: 30, tag: 'Collocations' },
      { id: 'rm-w1-4', label: 'Reading L1: Sentence Completion (3 bài đọc)', labelVi: 'Đọc lướt tìm từ khóa (Practice 1, 2 & Homework)', section: 'reading', itemId: 1, durationMin: 25, tag: 'Reading' },
      { id: 'rm-w1-5', label: 'Roleplay Cấp 1: Small Talk, Restaurant & Clinic', labelVi: 'Nhập vai làm quen, gọi món & đi khám bệnh', section: 'fluency', itemId: 'sc-small-talk', durationMin: 15, tag: 'Fluency' },
    ],
  },
  {
    week: 2,
    phase: 'Giai đoạn 1: Khởi động nền tảng (Tuần 1–2)',
    title: 'Gia đình, nhà cửa & kỹ năng điền biểu mẫu',
    goalVi: 'Kể trôi chảy về người thân, mô tả nhà cửa/đồ ăn và nắm kỹ năng nghe điền Form/Table.',
    tasks: [
      { id: 'rm-w2-1', label: 'Speaking Unit 2: Family & Friends', labelVi: 'Mô tả người thân/bạn thân ngưỡng mộ', section: 'speaking', itemId: 2, durationMin: 20, tag: 'Speaking' },
      { id: 'rm-w2-2', label: 'Listening L2: Form & Table Completion', labelVi: 'Nghe đặt phòng khách sạn & điền bảng', section: 'listening', itemId: 2, durationMin: 20, tag: 'Listening' },
      { id: 'rm-w2-3', label: '1000 Collocations L6–L10', labelVi: 'Nhà cửa, Ăn uống, Phim/Sách, Âm nhạc, Thể thao', section: 'collocations1000', itemId: 6, durationMin: 30, tag: 'Collocations' },
      { id: 'rm-w2-4', label: '80 Writing Collocations (#1–#20)', labelVi: '20 cụm học thuật cốt lõi + Tham khảo', section: 'collocations80', itemId: 1, durationMin: 15, tag: 'Collocations' },
      { id: 'rm-w2-5', label: 'Roleplay: Renting an Apartment', labelVi: 'Nhập vai hỏi thuê căn hộ với chủ nhà', section: 'fluency', itemId: 'sc-rent-apartment', durationMin: 10, tag: 'Fluency' },
    ],
  },
  {
    week: 3,
    phase: 'Giai đoạn 2: Xây khung phản xạ (Tuần 3–4)',
    title: 'Quê hương, học tập & viết mở bài – kết bài',
    goalVi: 'Biết so sánh quá khứ – hiện tại, nắm 3 kỹ thuật Paraphrase cho Writing Task 2 và đọc Multiple Choice.',
    tasks: [
      { id: 'rm-w3-1', label: 'Speaking Unit 3: Places & Buildings', labelVi: 'Mô tả quê hương & sự thay đổi (Hiện tại hoàn thành)', section: 'speaking', itemId: 3, durationMin: 25, tag: 'Speaking' },
      { id: 'rm-w3-2', label: 'Writing Unit 1: Intro & Conclusion', labelVi: '3 kỹ thuật Paraphrase & viết Mở/Kết bài Task 2', section: 'writing', itemId: 1, durationMin: 25, tag: 'Writing' },
      { id: 'rm-w3-3', label: 'Reading L2: Multiple-choice Questions', labelVi: 'Đọc tìm ý chính (Globalisation of Education)', section: 'reading', itemId: 2, durationMin: 20, tag: 'Reading' },
      { id: 'rm-w3-4', label: '1000 Collocations L11–L17', labelVi: 'Sức khỏe, Máy tính, Học tập, Công việc, Tiền bạc', section: 'collocations1000', itemId: 11, durationMin: 35, tag: 'Collocations' },
      { id: 'rm-w3-5', label: 'Roleplay: Job Interview Basics', labelVi: 'Nhập vai phỏng vấn xin việc', section: 'fluency', itemId: 'sc-job-interview', durationMin: 10, tag: 'Fluency' },
    ],
  },
  {
    week: 4,
    phase: 'Giai đoạn 2: Xây khung phản xạ (Tuần 3–4)',
    title: 'Công việc, ẩm thực & đoạn văn Nguyên nhân – Hệ quả',
    goalVi: 'Luyện nghe bắt từ đồng nghĩa (Matching), viết đoạn Body Causes & Effects và giao tiếp tại nhà hàng.',
    tasks: [
      { id: 'rm-w4-1', label: 'Speaking Unit 4 & 5: Work & Food', labelVi: 'Học tập/Công việc & Review nhà hàng yêu thích', section: 'speaking', itemId: 4, durationMin: 25, tag: 'Speaking' },
      { id: 'rm-w4-2', label: 'Writing Unit 2: Causes & Effects', labelVi: 'Cấu trúc thân bài Nguyên nhân & Hệ quả', section: 'writing', itemId: 2, durationMin: 25, tag: 'Writing' },
      { id: 'rm-w4-3', label: 'Listening L3: Matching', labelVi: 'Nghe nối thông tin & nhận diện paraphrase', section: 'listening', itemId: 3, durationMin: 20, tag: 'Listening' },
      { id: 'rm-w4-4', label: 'Reading L3: Yes/No/Not Given (3 bài đọc)', labelVi: 'Phân biệt quan điểm tác giả + Homework Reading', section: 'reading', itemId: 3, durationMin: 25, tag: 'Reading' },
      { id: 'rm-w4-4b', label: '80 Writing Collocations (#21–#40)', labelVi: '20 cụm học thuật nhóm Nguyên nhân – Hệ quả & Cân bằng', section: 'collocations80', itemId: 21, durationMin: 15, tag: 'Collocations' },
      { id: 'rm-w4-5', label: 'Roleplay Cấp 2: Standup Meeting & Networking', labelVi: 'Họp cập nhật tiến độ & bắt chuyện sự kiện', section: 'fluency', itemId: 'rp-16-standup', durationMin: 15, tag: 'Fluency' },
    ],
  },
  {
    week: 5,
    phase: 'Giai đoạn 3: Làm chủ cấu trúc học thuật (Tuần 5–6)',
    title: 'Biểu đồ biến đổi theo thời gian & Mua sắm',
    goalVi: 'Mô tả biểu đồ đường Writing Task 1, mô tả đồ vật chi tiết và xử lý câu hỏi bẫy Multiple Choice.',
    tasks: [
      { id: 'rm-w5-1', label: 'Writing Unit 3: Changes Over Time', labelVi: 'Viết báo cáo biểu đồ đường (Line Graph)', section: 'writing', itemId: 3, durationMin: 25, tag: 'Writing' },
      { id: 'rm-w5-2', label: 'Speaking Unit 6: Consumerism', labelVi: 'Mô tả món đồ mới mua & thói quen mua sắm', section: 'speaking', itemId: 6, durationMin: 20, tag: 'Speaking' },
      { id: 'rm-w5-3', label: 'Listening L4: Multiple Choice', labelVi: 'Nhận diện bẫy (Distractors) & bài nói HeForShe', section: 'listening', itemId: 4, durationMin: 20, tag: 'Listening' },
      { id: 'rm-w5-4', label: '1000 Collocations L18–L26', labelVi: 'Du lịch, Thời tiết, Đô thị, Xã hội, Thời gian', section: 'collocations1000', itemId: 18, durationMin: 35, tag: 'Collocations' },
      { id: 'rm-w5-5', label: 'Roleplay: Airport & Travel Issues', labelVi: 'Nhập vai xử lý trễ chuyến bay & đặt phòng', section: 'fluency', itemId: 'sc-travel-airport', durationMin: 10, tag: 'Fluency' },
    ],
  },
  {
    week: 6,
    phase: 'Giai đoạn 3: Làm chủ cấu trúc học thuật (Tuần 5–6)',
    title: 'Bản đồ, Biểu đồ so sánh & Dạng bài Lợi – Hại',
    goalVi: 'Thành thạo chỉ đường Map Labelling, đọc Matching Headings & True/False/Not Given, viết bài Adv/Disadv.',
    tasks: [
      { id: 'rm-w6-1', label: 'Writing Unit 4 & 5: Adv/Disadv & Comparative Charts', labelVi: 'Viết bài Lợi/Hại & 7 cấu trúc so sánh số liệu', section: 'writing', itemId: 4, durationMin: 30, tag: 'Writing' },
      { id: 'rm-w6-2', label: 'Listening L5: Map Labelling', labelVi: 'Giới từ vị trí, la bàn 8 hướng & nghe chỉ đường', section: 'listening', itemId: 5, durationMin: 20, tag: 'Listening' },
      { id: 'rm-w6-3', label: 'Reading L4 & L5: Headings & TFNG', labelVi: 'Nối tiêu đề & chiến thuật True/False/Not Given', section: 'reading', itemId: 4, durationMin: 30, tag: 'Reading' },
      { id: 'rm-w6-4', label: '1000 Collocations L27–L36 & 80 Writing (#41–#60)', labelVi: '5 Giác quan, Số liệu, Tốc độ & 20 cụm Writing tiếp theo', section: 'collocations1000', itemId: 27, durationMin: 35, tag: 'Collocations' },
      { id: 'rm-w6-5', label: 'Roleplay Cấp 2: Airport, Hotel & Flight Delay', labelVi: 'Xử lý tình huống sân bay, nhận phòng & trễ chuyến', section: 'fluency', itemId: 'rp-9-airport', durationMin: 15, tag: 'Fluency' },
    ],
  },
  {
    week: 7,
    phase: 'Giai đoạn 4: Ứng dụng thực tế & Nói trôi chảy (Tuần 7–8)',
    title: 'Tranh luận Part 3, Discussion Essay & Nghe bài giảng',
    goalVi: 'Nêu quan điểm sắc bén trong Speaking Part 3 & bài luận Discussion, nghe ghi chú học thuật (Note Completion).',
    tasks: [
      { id: 'rm-w7-1', label: 'Speaking Unit 7: Fame, Media & Part 3', labelVi: 'Mô tả người nổi tiếng & công thức 4 bước Part 3', section: 'speaking', itemId: 7, durationMin: 25, tag: 'Speaking' },
      { id: 'rm-w7-2', label: 'Writing Unit 6: Discussion Essay', labelVi: 'Thảo luận 2 mặt vấn đề & nêu quan điểm cá nhân', section: 'writing', itemId: 6, durationMin: 25, tag: 'Writing' },
      { id: 'rm-w7-3', label: 'Listening L6: Note Completion', labelVi: 'Từ chuyển ý (Signposting) & điền ghi chú bài giảng', section: 'listening', itemId: 6, durationMin: 20, tag: 'Listening' },
      { id: 'rm-w7-4', label: 'Reading L6: Yes/No/Not Given', labelVi: 'Nhận diện quan điểm tác giả', section: 'reading', itemId: 6, durationMin: 20, tag: 'Reading' },
      { id: 'rm-w7-5', label: '1000 Collocations L37–L45', labelVi: 'Giao tiếp, Nguyên nhân, Đồng ý/Phản đối, Quyết định', section: 'collocations1000', itemId: 37, durationMin: 35, tag: 'Collocations' },
    ],
  },
  {
    week: 8,
    phase: 'Giai đoạn 4: Ứng dụng thực tế & Nói trôi chảy (Tuần 7–8)',
    title: 'Maps/Process, Động từ thông dụng & Tổng duyệt Giao tiếp',
    goalVi: 'Hoàn tất 100% giáo trình 4 tài liệu, phản xạ nhanh không cần dịch thầm và giao tiếp tự tin trong mọi tình huống.',
    tasks: [
      { id: 'rm-w8-1', label: 'Writing Unit 7: Maps & Process', labelVi: 'Mô tả biến đổi bản đồ & quy trình sản xuất', section: 'writing', itemId: 7, durationMin: 25, tag: 'Writing' },
      { id: 'rm-w8-2', label: 'Reading L7: Matching Sentence Endings', labelVi: 'Nối vế câu chuẩn ngữ pháp & ngữ nghĩa', section: 'reading', itemId: 7, durationMin: 20, tag: 'Reading' },
      { id: 'rm-w8-3', label: '1000 Collocations L46–L50 & 80 Writing (#61–#80)', labelVi: 'Hoàn tất 100% 50 bài Collocations & 80 Writing Collocations', section: 'collocations1000', itemId: 46, durationMin: 35, tag: 'Collocations' },
      { id: 'rm-w8-4', label: 'Fluency Studio: 50 Câu Phản xạ & Roleplay Cấp 3', labelVi: 'Thuyết trình Q&A, thương lượng deadline & tranh luận AI không gợi ý', section: 'fluency', itemId: 'rp-18-presentation', durationMin: 25, tag: 'Fluency' },
      { id: 'rm-w8-5', label: 'Flashcards SRS Final Review', labelVi: 'Tổng ôn toàn bộ thẻ từ vựng đến hạn', section: 'flashcards', durationMin: 15, tag: 'Collocations' },
    ],
  },
];
