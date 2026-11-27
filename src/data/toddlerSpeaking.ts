import { SpeakingUnit } from '../types';
import { EXTRA_SPEAKING_DATA } from './toddlerSpeakingExtra';

const BASE_SPEAKING_UNITS: SpeakingUnit[] = [
  {
    unit: 1,
    title: 'Leisure & Interests',
    titleVi: 'Giải trí & Sở thích',
    parts: 'Speaking Part 1 & 2',
    part1Title: 'Part 1 — Like or Dislike',
    part1Formulas: [
      { pattern: "I'm (not really) a big fan of V_ing / N", meaningVi: 'Tôi (không hẳn) là fan lớn của...', example: "I'm a big fan of reading. / I'm not a big fan of football." },
      { pattern: "I'm (not really) into V_ing / N", meaningVi: 'Tôi (không thực sự) thích thú với...', example: "I'm really into working out at the gym." },
      { pattern: "I'm (not too) crazy about V_ing / N", meaningVi: 'Tôi (không quá) mê mẩn...', example: "I'm not too crazy about horror movies." },
      { pattern: 'The thing I like (most) about ... is + N / the fact that S + V', meaningVi: 'Điều tôi thích (nhất) ở ... là...', example: 'The thing I like most about reading is the fact that it helps me expand my horizons.' },
      { pattern: 'When it comes to hobbies / Speaking of my pastimes, I would say S + V', meaningVi: 'Khi nói về sở thích, tôi sẽ nói rằng...', example: 'Speaking of my pastimes, I would say listening to music helps me unwind.' },
      { pattern: 'Given a choice, I would rather + V', meaningVi: 'Nếu được chọn, tôi thà...', example: 'Given a choice, I would rather stay home and read a book.' },
    ],
    part1Questions: [
      'What do you like to do when you are not working/studying?',
      'What kinds of movies do you like/dislike?',
      'How often do you read? (Why / Why not?)',
      'Are there any recreational activities that you like?',
    ],
    vocabFocus: {
      title: 'Từ vựng Frequency, Reasons & Subtopics',
      items: [
        { term: 'on a regular / weekly basis', meaningVi: 'thường xuyên / hàng tuần', category: 'Frequency' },
        { term: 'once in a while / every now and then', meaningVi: 'thỉnh thoảng', category: 'Frequency' },
        { term: 'hardly ever', meaningVi: 'hầu như không bao giờ', category: 'Frequency' },
        { term: 'enrich my knowledge / expand my horizons', meaningVi: 'làm giàu kiến thức / mở mang tầm mắt', category: 'Like Reasons' },
        { term: 'help me decompress / recharge / unwind', meaningVi: 'giúp tôi xả stress / nạp năng lượng / thư giãn', category: 'Like Reasons' },
        { term: 'stay in shape', meaningVi: 'giữ dáng', category: 'Like Reasons' },
        { term: 'be a waste of time / money', meaningVi: 'lãng phí thời gian / tiền bạc', category: 'Dislike Reasons' },
        { term: 'bores me to death / costs a ton of money', meaningVi: 'làm tôi chán chết / tốn cả đống tiền', category: 'Dislike Reasons' },
        { term: 'hit the gym / hectic schedule / heavy workload', meaningVi: 'đi tập gym / lịch trình bận rộn / khối lượng công việc nặng', category: 'Sample Vocab' },
      ],
    },
    part2CueCard: {
      topic: 'Describe a leisure activity that you usually do.',
      bullets: ['what you do', 'who you do it with', 'where you do it'],
      closing: 'and explain why you like to spend your free time this way.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in & Frequency',
            formulas: [
              "Well, I'd like to share with you my favorite pastime, which is ...",
              "You know, I'm someone who V, so as you can guess, I'm super into ...",
              'One thing I always / frequently do is to V, usually on [day] / in [time] because S + V.',
            ],
          },
          {
            heading: 'Where (Location)',
            formulas: [
              'In terms of where I + V, I usually ... in / at + [place]. The reason I do it here is because it is [peaceful, scenic, comfy, cozy, well-equipped].',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'Who (do you do it with?)',
            formulas: [
              'Because of N / Because S + V, I often feel stressed, so V-ing is a great way for me to unwind.',
              "Since S + V, I always ask [a person] to come along. He's / She's someone who ...",
            ],
          },
          {
            heading: 'How (do you do it?) — "would"',
            formulas: [
              'So when I get to [location], the first thing I would do is V. / I usually start off with N/V-ing.',
              'And then I would V.',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'How do you feel?',
            formulas: [
              'You know, ... can / could do wonders for your [physical and mental well-being, concentration, study, social relationships].',
              'After S + V, I always feel ADJ, and become more ADJ.',
              "Well, I guess that's all / that's (about / pretty much) it / that's all I've gotta say.",
            ],
          },
        ],
      },
    ],
    part2Sample: {
      fullText:
        "I would like to tell you about my pastime, which is **working out** at the gym. You know, I have a pretty **heavy workload** at school, so as you can guess, I don't have a lot of **spare time** for other activities. But one thing I always do is to **hit the gym** 3 times a week, usually in the morning because I feel more **energized** then, and also because I usually have afternoon classes. The gym is pretty near my dorm, so I can just walk there. It's super convenient.\n\nBecause of my **hectic schedule**, I often feel stressed, so working out is a great way for me to **unwind**. And since I don't really enjoy working out alone, I always ask my best buddy to **tag along**. He's my classmate too; we always study and **hang out** together. I ask my friend to **come along** so that we can **motivate** each other.\n\nSo, when I **get to** the gym, I usually start my workout with some **cardio exercises** such as running on the **treadmill**. And then I would **lift some weights** to **strengthen my muscles**, because I wanna get **buff** and look good in clothes. After my workout, I always **feel more refreshed**, and become more **productive** at school. Well, I guess that's about it!",
    },
    linkedCollocations1000: [8, 9, 10, 26, 46],
    linkedCollocations80: [5, 20, 47],
  },
  {
    unit: 2,
    title: 'Family & Friends',
    titleVi: 'Gia đình & Bạn bè',
    parts: 'Speaking Part 1 & 2',
    part1Title: 'Part 1 — Speed-dating Questions',
    part1Formulas: [
      { pattern: "He / She's the kind of person who [traits, preferences]", meaningVi: 'Anh ấy/Cô ấy là kiểu người mà...', example: "She's the kind of person who's warm-hearted and reliable." },
      { pattern: 'Back in the day / When I was a kid, S + used to + V / would + V', meaningVi: 'Hồi xưa / Khi tôi còn nhỏ, ... từng hay...', example: 'When I was little, I would pick a fight with kids in the neighborhood.' },
      { pattern: "If it hadn't been for him/her / Without him/her, I would V (now) / would have V3 (past)", meaningVi: 'Nếu không có anh ấy/cô ấy, tôi đã...', example: "Without her, I wouldn't be who I am right now." },
    ],
    part1Questions: [
      'Tell me something about your family.',
      'Who in your family do you feel closest to?',
      'Do you see your friends very often?',
      'What do you expect from a good friend?',
      'What kind of things do you normally talk about with your family/friends?',
    ],
    vocabFocus: {
      title: 'Từ vựng mô tả tính cách (Personality Adjectives)',
      items: [
        { term: 'sincere / genuine / reliable', meaningVi: 'chân thành / thật thà / đáng tin cậy', category: 'Honest' },
        { term: 'generous / warm-hearted', meaningVi: 'hào phóng / ấm áp, tốt bụng', category: 'Kind' },
        { term: 'sociable / extroverted', meaningVi: 'hòa đồng / hướng ngoại', category: 'Confident' },
        { term: 'arrogant', meaningVi: 'kiêu ngạo', category: 'Negative' },
        { term: 'withdrawn / introverted', meaningVi: 'khép kín / hướng nội', category: 'Shy' },
        { term: 'hot-tempered / impatient', meaningVi: 'nóng tính / thiếu kiên nhẫn', category: 'Angry' },
        { term: 'hilarious / humorous', meaningVi: 'cực kỳ hài hước', category: 'Funny' },
        { term: 'ups and downs / drift apart / get along well', meaningVi: 'thăng trầm / dần xa cách / hòa thuận', category: 'Relationships' },
      ],
    },
    part2CueCard: {
      topic: 'Describe a family member or a friend who you really admire.',
      bullets: ['who the person is', 'what your first memories of this person were', 'how often you see this person'],
      closing: 'and explain why you admire this person.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in & Basic Facts',
            formulas: [
              'Well, the ... I want to share with you is (called) ..., who [paraphrase "admire": look up to / respect].',
              'Add facts: relationship, occupation, social position.',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'Traits + Past Memories + Frequency',
            formulas: [
              "He/She's the kind of person who [traits].",
              'Back in the day / When I was very young, S + used to / would + V.',
              "We've basically known each other since / for ... Whenever we get the chance, ...",
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'Why & How I feel',
            formulas: [
              'The reason why I [respect / look up to] him/her is because ...',
              "Without him/her, I wouldn't be who I am today.",
            ],
          },
        ],
      },
    ],
    part2Sample: {
      instruction: 'Điền từ thích hợp dựa theo gợi ý trong ngoặc (từ vựng Unit 2):',
      fullText:
        "I'd like to talk about my older sister named My, who I **look up to** the most. Although she's only 3 years older than me, she always **takes good care of** our family together with my mom.\n\nShe's the kind of person who's **warm-hearted** and **reliable**. When I was little, I was a troublesome child who would **pick a fight with** every single kid in the **neighborhood**. As a big sister, she had to step in and protect me from **getting told off** by my parents. I **got along well** with her back then - we shared secrets and **gave each other advice**, especially when it comes to **puppy love**. But we kinda **drifted apart** as we grew up, because we both got busy with work. So now we try to meet up and **catch up** whenever we get the chance.\n\nThe reason why I respect her so much is because she never **criticizes** my choices, and I know I can depend on her through all the **ups and downs**. Without her, I wouldn't be who I am right now, as she's the one that believes in my vision while others don't. I know being the older **sibling** is not easy at all, but she's done a good job, though she **drives me insane** with her **bossy attitude** every now and then. Even so, I still **love her like crazy**.",
      blanks: [
        { clue: 'admire', answer: 'look up to' },
        { clue: 'kind + loving', answer: 'warm-hearted' },
        { clue: 'dependable', answer: 'reliable' },
        { clue: 'become less close', answer: 'drifted apart' },
        { clue: 'good and bad times', answer: 'ups and downs' },
      ],
    },
    linkedCollocations1000: [1, 2, 3, 4, 5, 41],
    linkedCollocations80: [21, 74],
  },
  {
    unit: 3,
    title: 'Places & Buildings',
    titleVi: 'Địa điểm & Kiến trúc',
    parts: 'Speaking Part 1 & 2',
    part1Title: 'Part 1 — How has X changed?',
    part1Formulas: [
      { pattern: '1. Present Perfect: In the last few years / past decade, my hometown has changed a great deal / has undergone a lot of changes.', meaningVi: 'Khẳng định có thay đổi bằng thì Hiện tại hoàn thành' },
      { pattern: '2. Past vs Present: S + used to be + ADJ / There used to be + N. Now / Today, ...', meaningVi: 'So sánh hồi xưa và bây giờ (dùng "there + be", không dùng "it + have")' },
      { pattern: '3. Comparatives: X is/are + (a lot/much) comparative ADJ + than (+ X + was/were) + time in the past.', meaningVi: 'Dùng tính từ so sánh hơn để đối chiếu', example: 'The streets are much wider and the traffic is heavier than before.' },
    ],
    part1Questions: [
      'Where is your hometown located?',
      'What is it like where you live?',
      'How has your hometown changed in recent years?',
      'How have shops changed in your city in the last five years?',
      'How have restaurants in your country changed since you were young?',
    ],
    vocabFocus: {
      title: 'Collocation Webs: City & Building',
      items: [
        { term: 'coastal city', meaningVi: 'thành phố ven biển (near the ocean)', category: 'City' },
        { term: 'provincial city', meaningVi: 'thành phố tỉnh lẻ (outside the capital)', category: 'City' },
        { term: 'bustling / metropolitan city', meaningVi: 'thành phố nhộn nhịp / đô thị lớn', category: 'City' },
        { term: 'cosmopolitan city', meaningVi: 'thành phố đa văn hóa (people from different countries)', category: 'City' },
        { term: 'high-rise building / skyscraper', meaningVi: 'tòa nhà cao tầng (tall)', category: 'Building' },
        { term: 'commercial building', meaningVi: 'tòa nhà thương mại (used for business)', category: 'Building' },
        { term: 'residential building', meaningVi: 'tòa nhà dân cư (used for living)', category: 'Building' },
        { term: 'historic building', meaningVi: 'tòa nhà lịch sử (from the past)', category: 'Building' },
        { term: 'traffic congestion / pace of life / panoramic view', meaningVi: 'ùn tắc giao thông / nhịp sống / tầm nhìn toàn cảnh', category: 'Sample Vocab' },
      ],
    },
    grammarRevision: {
      title: 'Ôn tập Ngữ pháp: Hiện tại hoàn thành, Quá khứ/Hiện tại & So sánh hơn',
      explanationVi: 'Dùng have/has + V3 cho sự thay đổi từ quá khứ đến nay; dùng Quá khứ đơn (Back in the day...) đối lập Hiện tại đơn (Now...); và dùng tính từ so sánh hơn (-er / -ier / more + ADJ). Ngoại lệ: narrower, cleverer, simpler, quieter.',
      exercises: [
        { prompt: 'In recent years, people ___ (cut) down a lot of trees in the Brazilian jungle.', answer: 'have cut', hint: 'Present Perfect' },
        { prompt: 'My university campus ___ (undergo) a lot of changes lately.', answer: 'has undergone', hint: 'Present Perfect' },
        { prompt: 'Back in the day, many people ___ (go) to small shops or markets.', answer: 'went', hint: 'Past Simple' },
        { prompt: 'Before, the suburbs ___ (not look) very attractive. Now the area ___ (look) very pleasant.', answer: "didn't look / looks", hint: 'Past Simple / Present Simple' },
        { prompt: 'The high-speed train is about five times ___ (fast) than the older train.', answer: 'faster', hint: 'Comparative' },
        { prompt: 'People are, in general, a lot ___ (fashionable) today than years ago.', answer: 'more fashionable', hint: 'Long adjective' },
      ],
    },
    part2CueCard: {
      topic: 'Describe your hometown.',
      bullets: ["where it's located", 'what you can do there', 'what problems your hometown faces'],
      closing: 'and explain what makes it special.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in',
            formulas: ["I'd like to talk about ..., which is very dear to me / where I was born and raised."],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'Location, Features, Activities & Problems',
            formulas: [
              "It's located/situated in [direction/region], which is very [bustling, tranquil, overcrowded].",
              "There's plenty to do here. You should definitely give ... a shot. It's a crime if you don't V.",
              'Linking: A as well as B || not only A but also B.',
              'Problems: After sundown, there is nothing to do. / N is a huge issue here.',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'Why special & Feelings',
            formulas: [
              'It always has a big/special place in my heart because ...',
              "It's well known / famous for + N / being ADJ.",
            ],
          },
        ],
      },
    ],
    part2Sample: {
      fullText:
        "I'd like to talk about Saigon, which is the coolest city in Vietnam. Located in the southern region of the country, it's a **metropolitan** area with millions of dwellers. I definitely love living here because there are a lot of high-end **facilities**, from medical and educational to recreational ones.\n\nSo basically, there's plenty to do here. Normally, whenever I **have time to spare**, I'd love to **hop on** my scooter and **meet up with** my girls, **chit chat** over a cup of coffee and then **grab a bite** from any **eateries** or **street vendors** nearby. You know, Saigon's pretty well known for its **picturesque** cafes as well as its **tasty** street food. It's a crime if you don't try it because the dishes are not only diverse but also **good value**.\n\nHowever, living in the most **bustling** city of Vietnam can also be tiring due to **overcrowded** roads. **Traffic congestion** is a huge issue for those who **reside** here, especially during rush hours. It can **take forever** just to **commute to** school or work under **the pouring rain** or **the scorching sun**. Despite that, Saigon always has a big place in my heart because whenever I want to **get away from** the fast **pace of life**, I can always **swing by** rooftop bars in **high-rise** buildings and enjoy **the panoramic view** of the city.",
      blanks: [
        { clue: 'm _ _ _ _ _ _ _ _ _ _ n (đô thị lớn)', answer: 'metropolitan' },
        { clue: 'f _ _ _ _ _ _ _ _ s (cơ sở vật chất)', answer: 'facilities' },
        { clue: 'T _ _ _ _ _ _  c _ _ _ _ _ _ _ _ n (tắc nghẽn giao thông)', answer: 'Traffic congestion' },
        { clue: 'p _ _ _  o _  l _ _ _ (nhịp sống)', answer: 'pace of life' },
      ],
    },
    linkedCollocations1000: [6, 19, 20, 21, 36],
    linkedCollocations80: [11, 55],
  },
  {
    unit: 4,
    title: 'Education & Employment',
    titleVi: 'Giáo dục & Việc làm',
    parts: 'Speaking Part 1 & 2',
    part1Title: 'Part 1 — Do you work or are you a student?',
    part1Formulas: [
      { pattern: "Study: I'm currently a [freshman/sophomore/junior/senior] at [uni], majoring in / specializing in [field].", meaningVi: 'Giới thiệu ngành học hiện tại' },
      { pattern: "Work: I've been working as a [job] for ... years / since ... for a [type] company.", meaningVi: 'Giới thiệu công việc hiện tại' },
      { pattern: 'The best / worst thing about it is + N / the fact that S + V.', meaningVi: 'Điều tuyệt nhất / tệ nhất về việc học hoặc việc làm' },
      { pattern: 'If I could, I would V. / I wish I could V.', meaningVi: 'Nếu có thể thay đổi một điều...' },
    ],
    part1Questions: [
      'What is your major? / What is your job?',
      'Why did you choose to study that / choose that job?',
      'Do you enjoy your study / current job?',
      'Do you get along with your classmates / coworkers?',
      'What is the most difficult part of your studying / job?',
      'What would you change about your study / job?',
    ],
    vocabFocus: {
      title: 'Từ vựng Học sinh / Sinh viên & Nghề nghiệp',
      items: [
        { term: '12th grader / high school senior', meaningVi: 'Học sinh lớp 12', category: 'Education' },
        { term: 'freshman / first-year student', meaningVi: 'Sinh viên năm I', category: 'Education' },
        { term: 'sophomore / second-year student', meaningVi: 'Sinh viên năm II', category: 'Education' },
        { term: 'junior / third-year student', meaningVi: 'Sinh viên năm III', category: 'Education' },
        { term: 'senior / final-year student', meaningVi: 'Sinh viên năm cuối', category: 'Education' },
        { term: 'fresh graduate', meaningVi: 'Sinh viên mới tốt nghiệp', category: 'Education' },
        { term: 'accountant / job seeker / blue-collar worker', meaningVi: 'Kế toán / Người tìm việc / Người lao động', category: 'Employment' },
        { term: 'office worker / shop assistant / manager', meaningVi: 'Nhân viên văn phòng / Nhân viên cửa hàng / Sếp', category: 'Employment' },
        { term: 'be cut out for / meet requirements / land a job / efforts pay off', meaningVi: 'phù hợp với / đáp ứng yêu cầu / trúng tuyển / nỗ lực được đền đáp', category: 'Idioms' },
      ],
    },
    part2CueCard: {
      topic: 'Describe a time when you had to look for information.',
      bullets: ['what you looked for', 'why you looked for it', 'how you did it'],
      closing: 'and explain how useful the information was.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in & Past Continuous context',
            formulas: [
              'If my memory serves me right, the time I [searched for / sought] information was when S + V.',
              'A while ago / At that time, I was V-ing when I V-past.',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'Why + What & How (Sequencing)',
            formulas: [
              'The reason why I ... was because S + V / to + V.',
              'So basically, what I did was + V. First ... Second ... Finally ... || To begin with ... Then ... After that ...',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'How useful was it?',
            formulas: [
              "Thanks to + N, ... What's more, ... Needless to say, ...",
              'In the future, I think I should / will V.',
            ],
          },
        ],
      },
    ],
    part2Sample: {
      fullText:
        "Okay so, **if my memory serves me right, the time** I had to go online and **seek** part-time work related to my **profession**, which is teaching.\n\nYou know, as a student I wanted to **earn** some extra money to support myself, so I decided to **look for** a part-time job as a teaching assistant. A couple years ago, I was on my laptop and I came across this **job posting** on the website of a well-known English center. After reading through the **job description**, I truly thought that I **was cut out for it** since I **met all the requirements**. So yeah, I decided to learn more about the firm so that I could **make a good impression on** the interviewers.\n\n**So basically, what I did was** use their website for something useful. **To begin with**, I searched for some articles to **have a better understanding of** their values. **After that**, I discovered a network where people were totally willing to share their experience and advice for the interviews, which I found super useful.\n\nAnyway, **my efforts** really **paid off**. **Thanks to the information**, I could thoroughly prepare for the application process. **Needless to say**, I performed really well and even **landed the job** during the interview.",
    },
    linkedCollocations1000: [13, 14, 15, 16, 39],
    linkedCollocations80: [3, 17, 37, 38, 49, 64],
  },
  {
    unit: 5,
    title: 'Food & Beverage',
    titleVi: 'Ẩm thực & Đồ uống',
    parts: 'Speaking Part 1 & 2',
    part1Title: 'Part 1 — Is X popular in your country?',
    part1Formulas: [
      { pattern: "1. Say it depends: Well, there's a wide range of ..., but I guess it depends on which group of people you belong to.", meaningVi: 'Trả lời còn tùy thuộc vào nhóm đối tượng' },
      { pattern: '2. Group A (Quantity words): Generally speaking, I think the majority of Vietnamese youths enjoy V-ing.', meaningVi: 'Nói chung đa số nhóm A thích...' },
      { pattern: '3. Compare/Contrast Group B: ... while the older generation tends to prefer to V. / As for ..., most of them would rather V.', meaningVi: 'Đối lập với nhóm B' },
      { pattern: 'Quantity words: most (không nói "almost people", dùng "almost everyone"), the majority of, (not) many, a small percentage of, very few.', meaningVi: 'Cẩn thận cách dùng lượng từ chính xác' },
    ],
    part1Questions: [
      'What kinds of food are popular in your country?',
      'What means of transportation are popular in your country?',
      'What TV programs are popular in your country?',
      'Do people in your country eat out a lot?',
    ],
    vocabFocus: {
      title: 'Từ vựng Ẩm thực & Nhà hàng',
      items: [
        { term: 'eatery / diner / hidden gem', meaningVi: 'quán ăn / quán nhỏ ẩn mình cực ngon', category: 'Restaurant' },
        { term: 'gives off an elegant vibe', meaningVi: 'mang lại cảm giác thanh lịch', category: 'Atmosphere' },
        { term: 'signature dish / to die for', meaningVi: 'món tủ của quán / ngon xuất sắc', category: 'Food' },
        { term: 'mouth-watering / have a sweet tooth', meaningVi: 'ngon chảy nước miếng / hảo ngọt', category: 'Food' },
        { term: 'eat out on a regular basis / frequent a place', meaningVi: 'đi ăn ngoài thường xuyên / hay lui tới', category: 'Habits' },
        { term: 'picky eater', meaningVi: 'người kén ăn', category: 'Habits' },
      ],
    },
    grammarRevision: {
      title: 'Luyện tập Quantity Words (Viết lại câu không tuyệt đối hóa)',
      explanationVi: 'Trong IELTS Speaking, tránh nói quá tuyệt đối như "No one..." hay "Every single person...". Hãy dùng các lượng từ tự nhiên hơn.',
      exercises: [
        { prompt: 'No rich people ever ride a bike. (a small percentage of)', answer: 'Only a small percentage of rich people ride a bike.' },
        { prompt: 'No women play golf in Vietnam. (not many)', answer: 'Not many women play golf in Vietnam.' },
        { prompt: 'Every single Vietnamese person likes to listen to music. (the majority of)', answer: 'The majority of Vietnamese people like to listen to music.' },
        { prompt: 'Nobody at my university plays table tennis. (very few)', answer: 'Very few students at my university play table tennis.' },
      ],
    },
    part2CueCard: {
      topic: 'Describe your favourite restaurant.',
      bullets: ['where it is', 'how often you go there', 'what it looks like inside and outside', 'what kinds of foods they serve'],
      closing: 'and explain what makes this restaurant so special to you and others.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in, How you found it, Location & Frequency',
            formulas: [
              "I'd like to talk about my favorite eatery called ..., which is absolutely famous around here.",
              "There's this one time when I was scrolling down my newsfeed, I came across an ad for this place.",
              'I pay a visit here on special occasions with ...',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'Appearance & Food',
            formulas: [
              'The exterior is a blend of [modern and vintage]. Once you step inside, the first thing you will see is ...',
              "This place offers a wide range of cuisines. Its [dish] is to die for. It's a crime if you don't give it a shot.",
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'Why special',
            formulas: [
              'It always has a special place in my heart because ...',
              "In the future, I'll definitely visit it again and recommend it to my buddies.",
            ],
          },
        ],
      },
    ],
    part2Sample: {
      fullText:
        'I would like to talk about my favorite eatery which is called "Never Ending Summer". It\'s located on a hectic small road in district 10, which is quite close to where I\'m living at the moment, so it normally takes me only 5 minutes to get there.\n\nNES is pretty small but it\'s truly **a hidden gem**. From the outside, it can be easily mistaken as a milk tea shop, but once you enter it, the first thing you\'ll see is the wooden interior that **gives off an elegant vibe**. And the people eating there are all dressed in casual but trendy clothing.\n\nYou know, this amazing place offers a wide range of Western **cuisines**, ranging from Italian to American **dishes**. Although pasta is the **signature dish**, for me, the American rib eye here is **to die for**. So it\'s definitely a crime if you come here and don\'t give the steak a shot. There are a bunch of **mouth-watering** desserts for those who have **a sweet tooth** as well.\n\nAnyway, I **frequent** this place on many occasions because, honestly, my cooking is terrible. I **eat out** on a regular basis and I come to NES at least once a week with my boyfriend. I must say NES always has a special place in my heart because every dish is prepared with **dedication**. The chefs **pay attention to** the smallest details, so I\'m very happy even though I\'m a **picky eater**. In the future, I\'ll definitely **recommend** it to all of my buddies.',
      blanks: [
        { clue: 'c _ _ _ _ _ _ s (nền ẩm thực)', answer: 'cuisines' },
        { clue: 'm _ _ _ _ - w _ _ _ _ _ _ g (ngon chảy nước miếng)', answer: 'mouth-watering' },
        { clue: 's _ _ _ _  t _ _ _ _ (hảo ngọt)', answer: 'sweet tooth' },
        { clue: 'p _ _ _ _  e _ _ _ _ (người kén ăn)', answer: 'picky eater' },
      ],
    },
    linkedCollocations1000: [7, 31, 32, 33],
    linkedCollocations80: [26, 62],
  },
  {
    unit: 6,
    title: 'Consumerism',
    titleVi: 'Tiêu dùng & Mua sắm',
    parts: 'Speaking Part 1 & 2',
    part1Title: 'Part 1 — Diversity ("There are many types of ...")',
    part1Formulas: [
      { pattern: 'There are a wide range of / a variety of [countable N], but my top pick / all-time favorite is N.', meaningVi: 'Có rất nhiều loại..., nhưng lựa chọn hàng đầu của tôi là...' },
      { pattern: 'Describing objects with Relative Clauses: It is a [ADJ] [object] which is made of [material] and comes in handy when ...', meaningVi: 'Dùng mệnh đề quan hệ để mô tả đồ vật' },
    ],
    part1Questions: [
      'Do you enjoy shopping?',
      'What do you shop for?',
      'Where do people in your country go shopping?',
      'Do you like shopping on the Internet?',
      'What sites do people in your country usually buy things on?',
    ],
    vocabFocus: {
      title: 'Từ vựng Mô tả Đồ vật & Mua sắm',
      items: [
        { term: 'comfortable / well-made / durable / high-quality', meaningVi: 'thoải mái / làm kỹ / bền / chất lượng cao', category: 'Quality' },
        { term: 'modern / stylish / sleek / luxurious', meaningVi: 'hiện đại / phong cách / bóng mượt / sang trọng', category: 'Design' },
        { term: 'economical / cost-effective / pricey', meaningVi: 'tiết kiệm / đáng đồng tiền / đắt đỏ', category: 'Price' },
        { term: 'light-weight / portable / spacious / responsive / fragrant', meaningVi: 'nhẹ / dễ mang theo / rộng / nhạy / thơm', category: 'Features' },
        { term: 'shopaholic / bargain / catch my eye / fall for / opt for', meaningVi: 'người nghiện mua sắm / mặc cả / lọt vào mắt xanh / mê mẩn / chọn mua', category: 'Shopping' },
      ],
    },
    part2CueCard: {
      topic: 'Describe something you have recently bought.',
      bullets: ['what it is', 'when and where you bought it', 'why you bought it'],
      closing: 'and explain how you felt about it.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in',
            formulas: [
              "I must be honest with you that I'm a [shopaholic / tech geek / bookworm].",
              "I've bought a lot of items lately, especially the ... I purchased from [where and when].",
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'When/Where + Appearance + Uses',
            formulas: [
              "There's this one time [past simple], [past continuous]. I came across ..., and it was hard to say no.",
              "Speaking of ..., it's a [trendy/high-tech] ... made of [material]. It comes in all sizes, in [light green / pastel orange].",
              'I normally use it for several purposes / on several occasions.',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'Why & Feelings',
            formulas: [
              'I absolutely adore my ... because it comes in handy / when I put it on I feel confident.',
              "In the future, I'll save up to get the latest design / model.",
            ],
          },
        ],
      },
    ],
    part2Sample: {
      fullText:
        "Okay so, first of all, to be honest, I'm a **shopaholic**, and I've bought quite a lot of items lately, including this shirt that I got from the company trip to Thailand last month.\n\nThere's this one time we paid a visit to a local market called Pratunam; we were choosing souvenirs for our friends and family. My trip buddies were busy **bargaining** at other stores when I came across this small shop selling **tailored shirts**. I wasn't looking for anything in particular, but there was one piece that **caught my eye** because it was **stunning**.\n\nSpeaking of the shirt, it's a short-sleeved one made of silk. It comes in all sizes, but the one I chose was a bit large because I wanted to **dress comfortably**. The shirt is super colorful with boho patterns **embroidered** on the neck, which is very **appealing** to me. I normally wear it on several occasions, for example, when I have fun at the beach **while on vacation**.\n\nWhen it comes to clothes, I guess I **am a sucker** for colorful stuff. It really **stood out from** the rest of the items there, which was why I **made up my mind** and **opted for** it right away. The lady was kind enough to **give me a discount**. I absolutely **adore** it and in the future, I'll save up for a trip back to Thailand!",
      blanks: [
        { clue: 'compulsive buyer', answer: 'shopaholic' },
        { clue: 'talking to get low prices', answer: 'bargaining' },
        { clue: 'made me notice', answer: 'caught my eye' },
        { clue: 'attractive', answer: 'appealing' },
      ],
    },
    linkedCollocations1000: [12, 17, 28, 30, 49],
    linkedCollocations80: [18, 52, 56],
  },
  {
    unit: 7,
    title: 'Fame & The Media',
    titleVi: 'Sự nổi tiếng & Truyền thông',
    parts: 'Speaking Part 2 & 3',
    part1Title: 'Vocabulary: Types of Famous People',
    part1Formulas: [
      { pattern: 'critically acclaimed actor', meaningVi: 'diễn viên được giới phê bình đánh giá cao' },
      { pattern: 'well-known philanthropist', meaningVi: 'nhà từ thiện nổi tiếng' },
      { pattern: 'influential public figure', meaningVi: 'nhân vật công chúng có sức ảnh hưởng' },
      { pattern: 'achieve international stardom / shoot to stardom', meaningVi: 'đạt đến đỉnh cao danh vọng quốc tế' },
      { pattern: 'hold someone in high esteem', meaningVi: 'vô cùng kính trọng ai đó' },
      { pattern: 'be in the spotlight', meaningVi: 'là tâm điểm chú ý của dư luận' },
    ],
    part1Questions: [
      'Do you think children should look up to celebrities as their role models?',
      "Do you think we should protect famous people's privacy?",
      'Some professional athletes are very well-paid. Do you think they deserve to be so well-paid?',
    ],
    vocabFocus: {
      title: 'Từ vựng Fame & Media (Part 2 & Part 3)',
      items: [
        { term: 'iconic character / rise to fame', meaningVi: 'nhân vật biểu tượng / trở nên nổi tiếng', category: 'Part 2' },
        { term: 'world-renowned / fashion icon / feminist', meaningVi: 'nổi tiếng thế giới / biểu tượng thời trang / nhà nữ quyền', category: 'Part 2' },
        { term: 'aura of confidence / attain her goal / visionary', meaningVi: 'thần thái tự tin / đạt mục tiêu / có tầm nhìn', category: 'Part 2' },
        { term: 'invade one’s privacy / paparazzi / leaked', meaningVi: 'xâm phạm đời tư / tay săn ảnh / bị rò rỉ', category: 'Part 3' },
        { term: 'trade privacy for fame / personal branding', meaningVi: 'đánh đổi sự riêng tư lấy danh tiếng / thương hiệu cá nhân', category: 'Part 3' },
      ],
    },
    part2CueCard: {
      topic: 'Describe a famous person that you really admire.',
      bullets: ['who this person is', 'how you knew this person', 'what this person is famous for'],
      closing: 'and explain why you admire this person.',
    },
    part2Structure: [
      {
        stepTitle: 'Step 1 — Intro',
        subSections: [
          {
            heading: 'Lead-in',
            formulas: [
              "You know, I'm a massive fan of ..., who rose to fame through [a role, song, show].",
              'He/She is not only ... but also ...',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 2 — Body',
        subSections: [
          {
            heading: 'How you knew them & Why admire',
            formulas: [
              'When I was a kid, I came across ... on TV and was drawn to ... / ... caught my eye right away.',
              'He/She shot to stardom super fast and is now one of the most prominent/influential ... worldwide.',
              'If I had to describe him/her in one word, it would be "...".',
            ],
          },
        ],
      },
      {
        stepTitle: 'Step 3 — Ending',
        subSections: [
          {
            heading: 'How you feel (Type 2 Conditional)',
            formulas: [
              "To tell you the truth, I find it [incredible/motivational] that ... ... is the kind of person who I'm striving to become.",
              'If I could meet him/her in person, I would ...',
            ],
          },
        ],
      },
    ],
    part2Sample: {
      fullText:
        'You know, whenever I **have time to spare**, I usually **binge-watch** Harry Potter, mostly because of an **iconic** character named Hermione Granger. So as you can guess, I\'m a massive fan of Emma Watson - the actress who **rose to fame** through that role. She\'s not only a **world-renowned** actress but also a **fashion icon** and a **feminist**.\n\nWhen I was a kid, I came across the Harry Potter series on TV and was immediately drawn to the magical fantasy of wizardry and witchcraft. Emma at that time was just a 9-year-old kid playing a bossy little girl, but she caught my eye right away with her professional acting and her **aura** of confidence. She shot to **stardom** super fast and now she\'s one of the most inspirational **public figures** that everyone looks up to.\n\nThe reason why I respect her so much is because she was very **determined** to achieve her goal. She **opted for** a university education that could help her **attain her goal**, which is to **support women\'s rights**. So if I had to describe her in one word, it would be "authentic". To tell you the truth, I find it absolutely incredible that she\'s using her influence for something good. Emma Watson\'s the kind of woman who I\'m striving to become - ambitious, **visionary** yet warm-hearted and modest. If I could meet her in person, I\'d make sure she knows that she\'s changed my perspective in life for the better.',
    },
    part3Section: {
      title: 'Part 3 — Giving Opinion (Công thức 4 bước)',
      steps: [
        {
          step: 'Step 1: Answer directly (Nêu quan điểm)',
          phrases: ['Well, actually, I believe that S + V', 'Honestly speaking, I would say S + V', 'Well, to be honest, I suppose S + V'],
        },
        {
          step: 'Step 2: Say there are reasons (Mở ý)',
          phrases: ['And there are a number of reasons for this.', 'And there are a host of reasons / explanations for this.'],
        },
        {
          step: 'Step 3: List 1–2 reasons (Đưa lý do)',
          phrases: ['First of all, it is because S + V / The first explanation is that S + V', 'Another reason / A second reason could be that S + V'],
        },
        {
          step: 'Step 4 (Optional): Compare / Contrast (So sánh mở rộng)',
          phrases: ['Unlike X, Y ...', 'On the other hand, Y ...'],
        },
      ],
      sampleAnswer:
        "Honestly speaking, I would say life in urban areas is not suitable for senior citizens, and there are a host of reasons for this. The first explanation is that the elderly tend to prefer peace and quiet, and the city is always too noisy because of the high number of vehicles on the road, so that's why it's not an ideal place for old people to live in. Another reason could be that the elderly may be sick of city life and want to live somewhere else for a change of scenery. Unlike the city, the countryside is much quieter and the air is fresher, so perhaps living there suits them better.",
      questions: [
        {
          question: 'Do you think children should look up to celebrities as their role models?',
          pros: ['Philanthropists donate to charities', 'Influencers promote equality, volunteer in NGOs', 'Motivate, encourage, inspire young people'],
          cons: ['Get obsessed with celebrities', 'Mimic inappropriate fashion/lifestyle/behaviors', 'Be hungry for fame, fish for attention'],
        },
        {
          question: "Do you think we should protect famous people's privacy?",
          pros: ['Anti-fans and paparazzi nose into personal life', 'Invade privacy, private info/photos leaked'],
          cons: ['Trade privacy for fame', 'Sacrifice private space to promote personal branding'],
        },
        {
          question: 'Some professional athletes are very well-paid. Do you think they deserve it?',
          pros: ['Face huge health risks', 'Short career span', 'Long grueling practice hours'],
          cons: ['Highly overpaid → income inequality', 'Other vital professions (doctors, firefighters) risk lives too'],
        },
      ],
    },
    linkedCollocations1000: [42, 43, 45, 47],
    linkedCollocations80: [2, 3, 58, 80],
  },
];

export const TODDLER_SPEAKING_UNITS: SpeakingUnit[] = BASE_SPEAKING_UNITS.map((u) => {
  const ext = EXTRA_SPEAKING_DATA[u.unit];
  if (!ext) return u;
  return {
    ...u,
    part1Questions: [...u.part1Questions, ...ext.extraPart1Questions],
    vocabFocus: {
      ...u.vocabFocus,
      items: [...u.vocabFocus.items, ...ext.extraVocab],
    },
    grammarRevision: u.grammarRevision
      ? {
          ...u.grammarRevision,
          exercises: [
            ...u.grammarRevision.exercises,
            ...(ext.extraGrammar?.exercises || []),
          ],
        }
      : ext.extraGrammar,
    part3Section: u.part3Section || ext.extraPart3,
  };
});
