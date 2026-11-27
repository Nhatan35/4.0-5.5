import { WritingUnit } from '../types';
import { EXTRA_WRITING_DATA } from './toddlerWritingExtra';

const BASE_WRITING_UNITS: WritingUnit[] = [
  {
    unit: 1,
    taskType: 'Task 2',
    title: 'Introduction & Conclusion',
    titleVi: 'Mở bài & Kết bài Essay (3 Kỹ thuật Paraphrase)',
    essayPrompt: 'Today, more and more people are overweight than ever before. What are the primary causes and main effects of this epidemic?',
    structureOverview: [
      'Essay Task 2 (250+ words): Introduction (~50w) → Body 1 (~100w) → Body 2 (~100w) → Conclusion (~50w)',
      'Introduction gồm 2 câu: (1) Paraphrase câu dẫn đề bài + (2) Trả lời câu hỏi đề bài ("This essay will attempt to elaborate on...")',
      'Conclusion gồm 3 bước: Tìm câu dẫn (C) → Biến C thành Cụm danh từ (V-ing) → Lắp vào công thức Kết bài theo dạng đề.',
    ],
    techniques: [
      {
        title: 'Kỹ thuật 1: Dùng từ đồng nghĩa (Synonyms)',
        explanationVi: 'Thay thế từng từ khóa trong đề bài bằng từ đồng nghĩa trang trọng hơn.',
        formulas: [
          'today → in this day and age / nowadays / in recent years',
          'more and more → an increasing number of / a growing number of',
          'people → individuals / citizens',
          'overweight → obese / suffering from obesity',
          'ever before → compared to the past',
        ],
        examples: ['In this day and age, an increasing number of individuals are obese compared to the past.'],
      },
      {
        title: 'Kỹ thuật 2: Đổi loại từ (Change Word Forms)',
        explanationVi: 'Biến tính từ/động từ thành danh từ hoặc ngược lại để câu tự nhiên hơn.',
        formulas: [
          'increasing (adj) → an increase (n)',
          'are obese (adj) → suffer from obesity (n)',
          'compare (v) → in comparison with (n)',
        ],
        examples: ['Nowadays, there has been a rise in the number of people suffering from obesity in comparison with the past.'],
      },
      {
        title: 'Kỹ thuật 3: Đổi cấu trúc câu (Passive / Active / Reorder Clauses)',
        explanationVi: 'Chuyển chủ động ↔ bị động hoặc đảo trật tự mệnh đề thời gian/nguyên nhân.',
        formulas: [
          'Passive: Today, fast food is being consumed by more and more workers than ever before.',
          'Reorder clauses: After it received monetary aid, the council developed the public transportation system.',
        ],
        examples: ['This essay will attempt to elaborate on the main reasons and the possible impacts of this trend.'],
      },
      {
        title: 'Công thức Kết bài (Conclusion)',
        explanationVi: 'Biến câu dẫn (C) thành cụm danh từ (thêm -ing vào động từ chính) rồi lắp vào khung:',
        formulas: [
          'Advantages & Disadvantages: In conclusion / To sum up, it is evident that [Noun Clause C] will have numerous advantages as well as drawbacks.',
          'Causes & Effects: In conclusion / To sum up, there are a number of reasons for [Noun Clause C], and this has led to several (un)desirable outcomes.',
        ],
        examples: ['In conclusion, it is evident that many students pursuing an education abroad will have numerous advantages as well as drawbacks.'],
      },
    ],
    exercises: [
      {
        title: 'Task 3: Paraphrase các câu sau',
        instruction: 'Viết lại câu bằng Synonyms, Word Form hoặc đổi cấu trúc:',
        items: [
          { prompt: 'Nowadays, a lot of people choose to study overseas.', hint: 'Synonyms / structures', sampleAnswer: 'In this day and age, an increasing number of students opt to pursue an education abroad.' },
          { prompt: 'Today, there are many people who decide to quit school.', hint: 'Synonyms / word form', sampleAnswer: 'In recent years, a growing number of students have made the decision to drop out of school.' },
          { prompt: 'Today, many people tend to live a passive life.', hint: 'Synonym / word form', sampleAnswer: 'Nowadays, a large proportion of individuals tend to lead a sedentary lifestyle.' },
        ],
      },
      {
        title: 'Task 4 & 6: Trả lời câu hỏi & Biến thành Noun Clause',
        instruction: 'Dùng mẫu "This essay will..." và chuyển mệnh đề thành V-ing Noun Clause:',
        items: [
          { prompt: 'What are the advantages and disadvantages of studying abroad?', sampleAnswer: 'This essay will attempt to elaborate on the main benefits and potential drawbacks of pursuing higher education overseas.' },
          { prompt: 'Chuyển thành Noun Clause: Today, more and more students are attending classes late.', sampleAnswer: 'an increasing number of students arriving at class late' },
          { prompt: 'Chuyển thành Noun Clause: Many people have chosen to work from home instead of going to their offices.', sampleAnswer: 'many employees opting for telecommuting rather than working at their offices' },
        ],
      },
    ],
    modelAnswer:
      'Introduction: In this day and age, an increasing number of parents are taking on full-time jobs, which leaves their offspring at home unattended or under the supervision of others. This essay will attempt to elaborate on the main reasons and the possible impacts of this trend.\n\nConclusion: In conclusion, there are a number of reasons for more parents working full-time and leaving their children unattended, and this has led to several undesirable outcomes.',
    homeworkPrompt: 'Nowadays more and more parents are working full time, leaving their children at home alone or under the care of someone else. What are the causes of this and what are the effects? (Viết Introduction & Conclusion)',
    linkedCollocations80: [1, 2, 54, 65],
    linkedCollocations1000: [14, 40],
  },
  {
    unit: 2,
    taskType: 'Task 2',
    title: 'Causes & Effects',
    titleVi: 'Thân bài Nguyên nhân & Hệ quả',
    essayPrompt: 'Nowadays more and more parents are working full time, leaving their children at home alone or under the care of someone else. What are the causes of this and what are the effects?',
    structureOverview: [
      'Body 1: Câu 1 (Cause 1) → Câu 2 (Explanation) → Câu 3 (Effect 1) → Câu 4 (Result of Effect 1)',
      'Body 2: Câu 5 (Cause 2) → Câu 6 (Explanation) → Câu 7 (Effect 2) + Câu 8 (Result — mệnh đề quan hệ ", which could V")',
    ],
    techniques: [
      {
        title: 'Khung công thức Body 1',
        explanationVi: 'Triển khai mạch lạc 4 câu theo chuỗi Nguyên nhân → Giải thích → Hệ quả → Hậu quả sâu hơn.',
        formulas: [
          'Cause 1: One of the major causes of the problem is + N / is that S + V.',
          'Explanation: This is because + S + V + O.',
          'Effect 1: S + lead to / result in + Noun / [sb/sth + V_ing].',
          'Result: This in turn could give rise to + N / V_ing.',
        ],
        examples: [
          'One of the major causes of the problem is that parents have to work hard to make ends meet. This is because the cost of living is increasingly high. Parents spending little time at home could lead to children turning to technologies to entertain themselves. This in turn could give rise to addiction and social isolation.',
        ],
      },
      {
        title: 'Khung công thức Body 2',
        explanationVi: 'Đa dạng cấu trúc bằng "cause sb to V", "due to the fact that" và mệnh đề quan hệ nối tiếp ", which could V".',
        formulas: [
          'Cause 2: S + also cause(s) + sb/sth + to V_infinitive (trang trọng hơn "make sb do sth").',
          'Explanation: This is due to the fact that + S + V.',
          'Effect 2 + Result: [Effect] S + V, which could V [Result].',
        ],
        examples: [
          'The fact that parents have to work overtime has led to feelings of loneliness in children, which could cause them to display problematic behaviors.',
        ],
      },
    ],
    exercises: [
      {
        title: 'Task 1–6: Dịch Việt → Anh theo đúng công thức',
        instruction: 'Áp dụng các cấu trúc Cause, Explanation, Effect, Result để dịch các câu sau:',
        items: [
          { prompt: 'Một trong những lý do chính của vấn đề là việc ba mẹ phải chu cấp cho gia đình của họ.', sampleAnswer: 'One of the major causes of the problem is that parents have to provide for their families.' },
          { prompt: 'Điều này là do chi phí sinh hoạt ngày càng tăng cao.', sampleAnswer: 'This is because the cost of living is increasingly high.' },
          { prompt: 'Làm việc theo ca thường có thể dẫn đến tình trạng mất ngủ và sức khỏe tệ hơn.', sampleAnswer: 'Working shifts can often lead to insomnia and poorer health.' },
          { prompt: 'Điều này có thể dẫn tới sự sụt giảm trong năng suất làm việc.', sampleAnswer: 'This in turn could give rise to a decline in work productivity.' },
          { prompt: 'Việc thiếu sự hướng dẫn của cha mẹ cũng đã làm nhiều đứa trẻ có những hành vi lệch lạc.', sampleAnswer: 'The lack of parental guidance has also caused many children to display problematic behaviors.' },
          { prompt: 'Điều này là bởi vì khí thải từ các phương tiện giao thông có thể gây ra biến đổi khí hậu.', sampleAnswer: 'This is due to the fact that exhaust fumes from vehicles can cause climate change.' },
        ],
      },
    ],
    modelAnswer:
      'One of the major causes of parents working full-time is that they need to earn enough money to make ends meet. This is because living expenses such as housing, food, and bills are increasingly high in modern cities. As a result, leaving children alone at home could lead to them turning to digital devices to entertain themselves. This in turn could give rise to screen addiction, social isolation, and a lack of communication skills.\n\nThe desire to invest in their children’s future also causes many parents to work long hours. This is due to the fact that quality education and healthcare are becoming more expensive. Consequently, children often lack parental guidance, which could cause them to develop problematic behaviors or neglect their studies.',
    homeworkPrompt: 'Viết 2 đoạn Body hoàn chỉnh cho đề bài: "Nowadays more and more parents are working full time, leaving their children at home alone or under the care of someone else. What are the causes of this and what are the effects?"',
    homeworkHints: ['Body 1: Make ends meet → Turn to technologies → addiction, isolation', 'Body 2: Invest in children’s future → Lack parental guidance → problematic behaviors'],
    linkedCollocations80: [2, 25, 26, 27, 56, 64, 79],
    linkedCollocations1000: [1, 17, 40],
  },
  {
    unit: 3,
    taskType: 'Task 1',
    title: 'Changes Over Time (COT)',
    titleVi: 'Biểu đồ biến đổi theo thời gian (Line Graph)',
    essayPrompt: 'The line graph below shows the average number of UK commuters travelling each day by car, bus or train between 1970 and 2010.',
    structureOverview: [
      'Report Task 1 (150+ words): Introduction (~20w) → Overview (~30w) → Body 1 (~50w) → Body 2 (~50w)',
      'Introduction Formula: The given / provided + [chart name A] + [illustrates/highlights B] + information about + [paraphrased C] + [time D].',
      'Overview gồm 2 câu: (1) Trend (xu hướng tăng/giảm) + (2) Rank (cao nhất đầu kỳ vs cuối kỳ).',
    ],
    techniques: [
      {
        title: 'Từ vựng mô tả xu hướng & mức độ',
        explanationVi: 'Kết hợp Động từ + Trạng từ (V + ADV) hoặc Tính từ + Danh từ (ADJ + N).',
        formulas: [
          'Tăng: rise (rose) / increase / go up (went up) — by [chênh lệch] / from X to Y | a rise / an increase of [chênh lệch]',
          'Giảm: fall (fell) / decrease / go down (went down) | a fall / a decrease',
          'Ổn định: remain(ed) / stay(ed) stable / unchanged at X',
          'Mức độ: Big (dramatic/considerable), Small (slight/minimal), Slow (steady/gradual)',
        ],
        examples: [
          'Structure 1 (V + ADV): The number of cars went up dramatically.',
          'Structure 2 (There + be + ADJ + N): There was a dramatic rise in the number of cars.',
          'Structure 3 (S + saw/experienced/witnessed + ADJ + N): The number of cars experienced a dramatic increase.',
        ],
      },
      {
        title: 'Từ nối diễn tiến thời gian (Linking Phrases)',
        explanationVi: 'Nối mượt các mốc thời gian từ đầu kỳ → giữa kỳ → cuối kỳ.',
        formulas: [
          'Đầu kỳ: At/In the beginning, / At the start of the period,',
          'Giữa kỳ: S + V, and then S + V | However, | Then, / Next, / Afterwards, / Over the next 5 years,',
          'Cuối kỳ: In the final year / month of the period, / Finally,',
        ],
        examples: ['Overall, it can be seen that while the figures for the US saw a downward trend, the data for Japan had a reverse pattern.'],
      },
    ],
    chartData: {
      title: 'Consumption of Fast Food in Grams (1970 – 1990)',
      chartType: 'line',
      unitLabel: 'grams',
      seriesKeys: ['Fish & Chips', 'Pizza', 'Hamburger'],
      data: [
        { label: '1970', 'Fish & Chips': 80, Pizza: 300, Hamburger: 25 },
        { label: '1975', 'Fish & Chips': 100, Pizza: 280, Hamburger: 50 },
        { label: '1980', 'Fish & Chips': 150, Pizza: 220, Hamburger: 90 },
        { label: '1985', 'Fish & Chips': 300, Pizza: 200, Hamburger: 110 },
        { label: '1990', 'Fish & Chips': 500, Pizza: 210, Hamburger: 290 },
      ],
    },
    exercises: [
      {
        title: 'Task 1 & 7: Paraphrase & Biến đổi 3 cấu trúc mô tả xu hướng',
        instruction: 'Viết lại câu dùng "There was..." và "experienced/saw...":',
        items: [
          { prompt: 'Paraphrase: the number of cars per person (past tense)', sampleAnswer: 'how many cars each person owned' },
          { prompt: 'The proportion of women getting married decreased slightly. (There was...)', sampleAnswer: 'There was a slight decrease in the proportion of women getting married.' },
          { prompt: 'Sales of audio cassettes fell steadily. (experienced...)', sampleAnswer: 'Sales of audio cassettes experienced a steady fall.' },
          { prompt: 'The total school budget increased considerably. (There was...)', sampleAnswer: 'There was a considerable increase in the total school budget.' },
        ],
      },
    ],
    modelAnswer:
      'The provided line graph illustrates how much fast food (pizza, fish and chips, and hamburgers) was consumed from 1970 to 1990. Overall, while the consumption of fish and chips and hamburgers saw an upward trend, pizza had a reverse pattern. Furthermore, pizza was the most popular in 1970, but by 1990 fish and chips had taken the lead.\n\nIn terms of pizza, 300 grams was consumed in 1970. By 1980, the amount of pizza sold saw a gradual decrease to just over 200 grams. Over the next 5 years, it fell slightly to 200 grams, and then rose minimally to nearly 210 grams in the final year of the period.\n\nAs for fish and chips, the figure began at approximately 100 grams, followed by a steady rise of 50 grams in 1980. After this, there was a dramatic increase to 300 grams in 1985, and this figure continued climbing to reach a peak of 500 grams in 1990. Regarding hamburgers, the figure started at around 25 grams in 1970, witnessed a gradual rise to nearly 100 grams after a decade, remained stable over the next 5 years, and finally peaked at almost 300 grams.',
    homeworkPrompt: 'Write a full report describing the graph: "Number of visitors per month in summer 2013 (British Museum, Science Museum, Natural History Museum from June to September)".',
    homeworkHints: ['Body 1: British Museum (600k → 750k → 500k → 650k)', 'Body 2: Natural History Museum & Science Museum'],
    linkedCollocations80: [55],
    linkedCollocations1000: [28, 34, 35],
  },
  {
    unit: 4,
    taskType: 'Task 2',
    title: 'Advantages & Disadvantages',
    titleVi: 'Dạng bài Lợi ích & Bất lợi',
    essayPrompt: 'Nowadays an increasing number of people have the option of working from home. What are the advantages and disadvantages of this trend?',
    structureOverview: [
      'Body 1 (Advantages): Topic sentence → Advantage 1 + Supporting (Explanation/Result/Example) → Advantage 2 + Supporting',
      'Body 2 (Disadvantages): Topic sentence → Disadvantage 1 + Supporting → Disadvantage 2 + Supporting',
    ],
    techniques: [
      {
        title: 'Từ vựng đồng nghĩa & Công thức Advantages',
        explanationVi: 'Paraphrase linh hoạt để không lặp từ advantage/disadvantage.',
        formulas: [
          'advantage (n) = plus point / benefit / positive aspect',
          'disadvantage (n) = drawback / downside / negative aspect',
          'Topic sentence 1: It is undeniable that N / V_ing offers / brings numerous benefits.',
          'Advantage 1: One of the main plus points of V_ing is that S + V.',
          'Advantage 2: Another major / main benefit of V_ing is that S + V.',
        ],
        examples: ['It is undeniable that working from home offers numerous benefits. One of the main plus points of working from home is that it allows people to have flexible working hours.'],
      },
      {
        title: 'Công thức Disadvantages & Supporting Sentences',
        explanationVi: 'Phát triển ý sâu bằng Giải thích, Kết quả và Ví dụ thực tế.',
        formulas: [
          'Topic sentence 2: However, there are obvious disadvantages to N / V_ing.',
          'Disadvantage 1: One major drawback / downside of V_ing is that S + V.',
          'Explanation: This is because S + V / This is due to the fact that S + V.',
          'Result: ..., which could/would V. / This could/would V.',
          'Example: For example, S + V.',
        ],
        examples: ['One major drawback of telecommuting is that people tend to get distracted easily. This is because the comfortable environment at home may tempt them to use social media or watch videos, which could lead to lower productivity.'],
      },
    ],
    exercises: [
      {
        title: 'Task 1–5: Dịch Việt → Anh theo công thức Lợi & Hại',
        instruction: 'Dịch các câu sau dùng đúng khung câu của Unit 4:',
        items: [
          { prompt: 'Không thể chối cãi rằng việc theo học đại học đem đến nhiều lợi ích.', sampleAnswer: 'It is undeniable that attending university brings numerous benefits.' },
          { prompt: 'Làm việc tại nhà: tiết kiệm tiền hơn vì người ta không phải trả tiền cho việc đi lại.', sampleAnswer: 'One of the main plus points of working from home is that people can save money since they do not have to pay for commuting.' },
          { prompt: 'Tuy nhiên, việc ăn thức ăn nhanh cũng có một vài bất lợi.', sampleAnswer: 'However, there are obvious disadvantages to eating fast food.' },
          { prompt: 'Ăn nhiều thức ăn nhanh: có nguy cơ mắc bệnh tim (cardiovascular diseases) cao hơn.', sampleAnswer: 'One major drawback of consuming fast food is that people face a higher risk of cardiovascular diseases.' },
        ],
      },
    ],
    modelAnswer:
      'It is undeniable that working from home offers numerous benefits. One of the main plus points of telecommuting is that it allows employees to have flexible working hours. This is because they can arrange their own schedules, which could help them become more productive. For example, a freelance designer who feels more creative at night can work during late hours and produce better designs. Another major benefit of working remotely is that it saves a significant amount of time. Instead of spending two hours commuting during rush hours in Saigon, workers can use this time to exercise or spend quality time with their families.\n\nHowever, there are obvious disadvantages to working from home. One major drawback is that the boundary between work and personal life becomes unclear. Employees often have to answer emails or calls at night, which could negatively affect their personal rest time. Another downside is that people tend to get distracted easily at home, where a comfortable atmosphere might encourage them to browse social media or play games, resulting in lower productivity.',
    homeworkPrompt: 'Viết 2 đoạn thân bài (Paragraph of advantages & Paragraph of disadvantages) cho đề: "Nowadays an increasing number of people have the option of working from home. What are the advantages and disadvantages of this trend?"',
    linkedCollocations80: [8, 15, 19, 20, 21, 62],
    linkedCollocations1000: [15, 26],
  },
  {
    unit: 5,
    taskType: 'Task 1',
    title: 'Comparative Charts',
    titleVi: 'Biểu đồ So sánh (Bar Chart, Pie Chart, Table)',
    essayPrompt: 'The bar chart below shows the division of household tasks by gender in Great Britain (minutes per person per day).',
    structureOverview: [
      'Stage 1 (Planning): Xác định Group (ít hơn → chọn Gender) & Category (Activities). Tìm số cao nhất và thấp nhất của từng Group.',
      'Stage 2 (Writing): Intro → Overview (cao nhất & thấp nhất của mỗi nhóm) → Body 1 (Male > Female) → Body 2 (Female > Male).',
    ],
    techniques: [
      {
        title: '7 Cấu trúc So sánh & So sánh nhất cốt lõi',
        explanationVi: 'Luân phiên dùng các cấu trúc khác nhau cho 2 câu liên tiếp để ăn điểm Grammar Range.',
        formulas: [
          '[1] NOUN 1 + is + (almost) as [large/high] as + NOUN 2.',
          '[2] In contrast to / In comparison with NOUN 1, NOUN 2 is larger/smaller by [number].',
          '[3] NOUN 1 is higher/lower than NOUN 2, at X and Y respectively.',
          '[4] NOUN 1 is [under/over] twice / three times as large/high as NOUN 2.',
          '[5] NOUN 1 + VERB + more/less (uncountable) / more/fewer (countable) + than NOUN 2.',
          '[6] NOUN 1 is the largest / smallest / most popular [category].',
          '[7] NOUN 1 + VERB + the highest/lowest proportion/amount/number of [category].',
        ],
        examples: [
          'The number of males is higher than that of females, at 25 and 15 respectively.',
          'In contrast to men who spend 21 minutes on gardening, women spend less than half that amount.',
        ],
      },
    ],
    chartData: {
      title: 'Division of Household Tasks by Gender — Great Britain (min/day)',
      chartType: 'bar',
      unitLabel: 'min/day',
      seriesKeys: ['Males', 'Females'],
      data: [
        { label: 'Cooking', Males: 30, Females: 74 },
        { label: 'Cleaning', Males: 13, Females: 58 },
        { label: 'Gardening', Males: 49.5, Females: 21 },
        { label: 'Childcare', Males: 20, Females: 45 },
        { label: 'Maintenance', Males: 26, Females: 9.5 },
        { label: 'Clothes', Males: 2, Females: 25 },
      ],
    },
    exercises: [
      {
        title: 'Task 1 & 2: Viết câu so sánh theo cấu trúc chỉ định',
        instruction: 'Áp dụng số hiệu cấu trúc [1]–[7] ở trên:',
        items: [
          { prompt: 'A (14%), B (30%) → dùng cấu trúc [2] và [4]', sampleAnswer: 'In comparison with A, B is larger by 16%. / B is over twice as high as A.' },
          { prompt: 'mobile phones (15 devices), tablets (15 devices) → cấu trúc [1]', sampleAnswer: 'The number of mobile phones is as high as that of tablets, at 15 devices each.' },
          { prompt: 'basketball (5%), volleyball (52%), yoga (45%) → cấu trúc [6]', sampleAnswer: 'Volleyball is the most popular sport, whereas basketball is the least popular.' },
          { prompt: 'children (50 tons of meat), teenagers (40), adults (20) → cấu trúc [7]', sampleAnswer: 'Children consumed the largest amount of meat, at 50 tons.' },
        ],
      },
    ],
    modelAnswer:
      'The bar chart compares the average amount of time British men and women spend on six different household tasks each day. Overall, it can be seen that while males spend the most time on gardening and pet care, they spend the least time on clothes washing and ironing. As for females, most of their time is spent on cooking and baking, whereas the least time is devoted to maintenance odd jobs.\n\nLooking at tasks dominated by men, in contrast to females who spend 21 minutes a day on gardening and pet care, males devote 49.5 minutes — more than twice as much. In terms of maintenance odd jobs, men spend 26 minutes per day, which is nearly three times higher than the figure for women (9.5 minutes).\n\nRegarding activities where women take the lead, females spend 74 minutes daily on cooking and washing up, compared to only 30 minutes for males. When it comes to cleaning and house tidying, women devote 58 minutes, over four times as much as men (13 minutes). Similarly, it takes women 45 minutes to care for children versus 20 minutes for men, and the gap is widest in clothes care, at 25 minutes and just 2 minutes respectively.',
    homeworkPrompt: 'Viết báo cáo so sánh cho 2 biểu đồ Pie Chart: "Average household expenditures in Japan and Malaysia in 2010" (Housing, Transport, Food, Health care, Other goods).',
    linkedCollocations80: [41],
    linkedCollocations1000: [28, 34],
  },
  {
    unit: 6,
    taskType: 'Task 2',
    title: 'Discussion Essay',
    titleVi: 'Thảo luận 2 quan điểm & Nêu ý kiến cá nhân',
    essayPrompt: "Some people believe it's better to study at local universities while others believe it is more beneficial to study overseas. Discuss both views and give your opinion.",
    structureOverview: [
      'Introduction: It is believed by some that SV while others are of the belief that SV. From my perspective, SV.',
      'Body 1 (View 1 — quan điểm bạn KHÔNG nghiêng về hơn): Topic sentence 1 → Reason 1.1 + Ex/Exp → Reason 1.2 + Ex/Exp',
      'Body 2 (View 2 — quan điểm bạn ỦNG HỘ): Topic sentence 2 → Reason 2.1 + Ex/Exp → Reason 2.2 + Ex/Exp',
      'Conclusion: In conclusion, while SV, I wholeheartedly believe that SV.',
    ],
    techniques: [
      {
        title: 'Khung công thức Body 1 & Body 2',
        explanationVi: 'Tách bạch rõ ràng hai luồng ý kiến và khẳng định rõ lập trường của mình ở Body 2.',
        formulas: [
          'Topic sentence 1: It is understandable why some people support / advocate + N / V_ing.',
          'Reason 1: The first rationale is that + S + V + O.',
          'Reason 2: Another reason is that + S + V + O.',
          'Explanation: This could be because + S + V + O.',
          'Example: For instance / For example / To illustrate, S + V + O.',
          'Topic sentence 2: However, I (strongly) believe that + N / V_ing + will be more beneficial to + N.',
        ],
        examples: [
          'It is understandable why some people support studying in their home country. The first rationale is that college tuition is far more affordable.',
          'However, I strongly believe that studying abroad will be more beneficial to students.',
        ],
      },
    ],
    exercises: [
      {
        title: 'Task 1–5: Dịch Việt → Anh dạng bài Discussion',
        instruction: 'Dịch các câu sau theo đúng cấu trúc Unit 6:',
        items: [
          { prompt: 'Cũng dễ hiểu tại sao một vài người lại ủng hộ việc bảo vệ môi trường.', sampleAnswer: 'It is understandable why some people advocate protecting the environment.' },
          { prompt: 'Lý do đầu tiên là vì học phí đại học tại nước nhà phải chăng hơn rất nhiều so với ở nước ngoài.', sampleAnswer: 'The first rationale is that college tuition in one’s home country is much more affordable than at overseas universities.' },
          { prompt: 'Điều này là bởi vì hệ thống giáo dục đang tập trung quá nhiều vào lý thuyết.', sampleAnswer: 'This could be because the education system is focusing too heavily on theory.' },
          { prompt: 'Tuy nhiên, tôi tin rằng làm bài tập về nhà sẽ có lợi cho học sinh hơn.', sampleAnswer: 'However, I believe that doing homework will be more beneficial to students.' },
        ],
      },
    ],
    modelAnswer:
      'It is believed by some that attending local universities is a better choice, while others are of the belief that pursuing an education overseas brings greater advantages. From my perspective, studying abroad is far more beneficial for young people.\n\nIt is understandable why some people support studying in their home country. The first rationale is that domestic college tuition is much more affordable. For instance, university tuition in Vietnam costs around $300–$1,000 per year compared to roughly $40,000 in the US, which means only families with strong financial capability can afford overseas study. Another reason is that local students do not have to experience culture shock, as they already understand the living conditions and learning environment.\n\nHowever, I strongly believe that pursuing an education overseas will be more beneficial to students. The first reason is that international graduates enjoy better career prospects, since internationally recognized degrees help them secure well-paid jobs and get promoted faster. Furthermore, studying abroad enables students to broaden their horizons by meeting people from diverse cultural backgrounds, making them more open-minded and knowledgeable.\n\nIn conclusion, while local universities offer lower costs and comfort, I wholeheartedly believe that studying overseas provides superior long-term opportunities.',
    homeworkPrompt: 'Viết bài essay Discussion hoàn chỉnh (~250 từ) cho đề: "Some people believe it is better to study at local universities while others believe it is more beneficial to study overseas. Discuss both views and give your opinion."',
    linkedCollocations80: [3, 17, 49, 51, 58],
    linkedCollocations1000: [13, 14, 42, 44],
  },
  {
    unit: 7,
    taskType: 'Task 1',
    title: 'Maps & Process',
    titleVi: 'Bản đồ (Maps) & Quy trình (Process Diagrams)',
    essayPrompt: 'Maps: The maps show changes in Youngsville (1980 to present). | Process: The diagram shows how energy is produced from coal.',
    structureOverview: [
      'MAPS: Intro ("main changes that took place/occurred") → Overview ("undergone significant changes and become more urbanized/modernized") → Body (Past: used to / Simple Past → Present: Present Perfect Passive "have been + V3").',
      'PROCESS: Intro ("various stages in the production of...") → Overview ("a number of stages, starting with [V-ing] and finishing with [V-ing]") → Body (Passive Voice cho quy trình nhân tạo, Active Voice cho quy trình tự nhiên + từ nối trình tự).',
    ],
    techniques: [
      {
        title: 'Maps: Ngôn ngữ mô tả vị trí & sự thay đổi',
        explanationVi: 'Luôn xác định phương hướng (north, south, east, west, northeast...) trước khi tả thay đổi.',
        formulas: [
          'Mở rộng: enlarge / expand / extend (nối dài)',
          'Đập đi / Chặt bỏ: demolish / knock down / pull down / remove | cut down / chop down (trees) / clear (forests)',
          'Xây dựng: build / develop / construct',
          'Biến thành: be replaced by / be turned into / be converted into + N',
          'Nhường chỗ: A has been [demolished/cut down] to make way for / to make space for B.',
        ],
        examples: [
          'In 1980 there used to be a lot of trees to the south of River Alanah, but now they have been cut down to make way for skyscrapers, factories, and a warehouse.',
        ],
      },
      {
        title: 'Process: Bị động (Man-made) vs Chủ động (Natural) & Từ nối',
        explanationVi: 'Quy trình sản xuất dùng Hiện tại đơn Bị động (is mined, is heated, is cooled); quy trình tự nhiên dùng Chủ động (warm air reaches, cools, condenses).',
        formulas: [
          'First steps: First of all, S V. / The first step is that S V.',
          'Middle steps: Then, / After that, / Following this, / At this point, / The next step is that S V.',
          'Final steps: Finally, S V. / The final step is that S V.',
          'Joining 2 steps: After S V, S V. | When S V, S V. | S V, and then S V.',
        ],
        examples: ['First of all, the coal is mined in deep pits underground and then carried along a conveyor belt to a power plant, where it is burned in a furnace with oxygen.'],
      },
    ],
    mapOrProcessSteps: {
      title: 'Tóm tắt trực quan: Youngsville (1980 → Present) & Coal Energy Process',
      mode: 'map',
      beforeOrStages: [
        '1980 (North of River Alanah): Hospital, Woodland/Trees around a lake, residential houses in the northeast.',
        '1980 (South of River Alanah): School, Airport, Woodland in the southwest, houses along the railway.',
        'Coal Process (Step 1–3): Coal mined → Furnace (+ Oxygen) → Raw syngas → Removal (CO2, Mercury, Sulphur) → Purified syngas.',
      ],
      afterOrNotes: [
        'Present (North): Trees cleared for a Park, Car Park & Stadium; Railway extended north; Marina built on the east coast.',
        'Present (South): Woodland & houses knocked down to make way for Factories, a Warehouse, and Skyscrapers.',
        'Coal Process (Step 4–6): Purified syngas → Gas turbine → Generator (Electricity) + Hot exhaust gases → Heat recovery steam generator → Steam turbine → Generator (Electricity).',
      ],
    },
    exercises: [
      {
        title: 'Luyện tập Maps & Process (Passive Voice + Linking)',
        instruction: 'Hoàn thành các câu mô tả Bản đồ và Quy trình:',
        items: [
          { prompt: 'Maps: In 1980, to the south of River Alanah, there used to be many trees. (Nối với hiện tại: bị chặt để nhường chỗ cho nhà máy)', sampleAnswer: 'In 1980, to the south of River Alanah, there used to be many trees, but at present they have been cut down to make way for factories and a warehouse.' },
          { prompt: 'Process (Man-made): Limestone firstly ___ (extract) from the ground, then it ___ (heat) at the factory.', sampleAnswer: 'is extracted / is heated' },
          { prompt: 'Process (Natural): When warm air ___ (reach) high ground, it cools and moisture ___ (condense) to form rain.', sampleAnswer: 'reaches / condenses' },
          { prompt: 'Nối 2 câu dùng "and then": The paper is collected. It is sent for recycling.', sampleAnswer: 'The paper is collected, and then it is sent for recycling.' },
        ],
      },
    ],
    modelAnswer:
      'MAPS SAMPLE: The maps show the main changes that occurred in the coastal town of Youngsville between 1980 and 2005. Overall, the town of Youngsville has undergone significant changes, and it has become more urbanized with more facilities added. In 1980, the town was a much greener residential area with trees and houses, but over 25 years it experienced dramatic developments. The most noticeable change is that all the trees to the south of River Alanah have been cut down and replaced by factories, a warehouse, and skyscrapers. In the north, trees have been cleared to make space for a stadium, golf course, and car park, while a new marina and railway extension were constructed in the east.\n\nPROCESS SAMPLE: The diagram shows the various stages in the production of energy from coal. Overall, this process has a number of steps, starting with mining the coal and finishing with producing electricity. First of all, coal is mined underground and carried along a conveyor belt to a power plant, where it is burned in a furnace with oxygen. At this point, raw syngas is produced and harmful substances like CO2, mercury, and sulphur are removed. Following that, purified gas drives a gas turbine, which in turn powers a generator to produce electricity. Hot exhaust gases are then piped to a heat recovery steam generator to create steam, which subsequently powers a steam turbine to generate additional electricity.',
    homeworkPrompt: 'Maps Homework: Mô tả sự thay đổi của thành phố Castellón (2000 → today). | Process Homework: Mô tả quy trình tái chế lon nhôm (Recycling process of aluminium cans — 150+ words).',
    linkedCollocations80: [55, 70],
    linkedCollocations1000: [20, 36, 38],
  },
];

export const TODDLER_WRITING_UNITS: WritingUnit[] = BASE_WRITING_UNITS.map((u) => {
  const ext = EXTRA_WRITING_DATA[u.unit];
  if (!ext) return u;
  return {
    ...u,
    exercises: [...u.exercises, ...ext.extraExercises],
    homeworkHints: [...(u.homeworkHints || []), ...ext.extraHomeworkHints],
  };
});
