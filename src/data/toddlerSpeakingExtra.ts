import { SpeakingUnit } from '../types';

export interface SpeakingUnitExtension {
  extraPart1Questions: string[];
  extraVocab: { term: string; meaningVi: string; category?: string }[];
  extraGrammar?: {
    title: string;
    explanationVi: string;
    exercises: { prompt: string; answer: string; hint?: string }[];
  };
  extraPart3?: SpeakingUnit['part3Section'];
}

export const EXTRA_SPEAKING_DATA: Record<number, SpeakingUnitExtension> = {
  1: {
    extraPart1Questions: [
      'Do you prefer spending your free time indoors or outdoors?',
      'Have your hobbies changed since you were a child?',
      'Is there a new skill or hobby you would like to take up in the future?',
    ],
    extraVocab: [
      { term: 'unwind after a long day', meaningVi: 'thư giãn sau một ngày dài', category: 'Collocation' },
      { term: 'take up a hobby', meaningVi: 'bắt đầu một sở thích mới', category: 'Phrasal Verb' },
      { term: 'be a big fan of', meaningVi: 'rất hâm mộ / thích cái gì', category: 'Expression' },
      { term: 'recharge my batteries', meaningVi: 'nạp lại năng lượng', category: 'Idiom' },
      { term: 'quality time', meaningVi: 'thời gian chất lượng bên người thân', category: 'Collocation' },
      { term: 'sedentary lifestyle', meaningVi: 'lối sống ít vận động', category: 'Topic Vocab' },
    ],
    extraGrammar: {
      title: 'Grammar Drill: Present Simple vs Present Continuous & Gerunds (Like/Enjoy + V-ing)',
      explanationVi: 'Người mới hay quên thêm -ing sau enjoy/keen on/fond of hoặc quên chia động từ ngôi thứ 3 số ít.',
      exercises: [
        { prompt: 'I am really keen on (listen) ___ to acoustic music before bed.', answer: 'listening', hint: 'Sau giới từ (on) dùng V-ing' },
        { prompt: 'My brother rarely (go) ___ out on weekdays because he works late.', answer: 'goes', hint: 'Chủ ngữ số ít + Hiện tại đơn' },
        { prompt: 'I find (cook) ___ at home much healthier than eating fast food.', answer: 'cooking', hint: 'find + V-ing + adj' },
        { prompt: 'Right now, I (try) ___ to build a daily reading habit.', answer: 'am trying', hint: 'Hành động đang diễn ra tạm thời' },
      ],
    },
    extraPart3: {
      title: 'Homework & Part 3 Extension: Hobbies & Free Time in Modern Society',
      steps: [
        { step: 'Step 1: Direct Answer', phrases: ['In my view, modern hobbies have shifted heavily toward screens...', 'I believe having a hobby is essential because...'] },
        { step: 'Step 2: Explain & Example', phrases: ['For instance, many young adults...', 'The main reason is that...'] },
      ],
      sampleAnswer: 'In my view, modern hobbies have shifted heavily toward digital entertainment compared with twenty years ago. The main reason is that smartphones make games and short videos instantly accessible. However, I still think outdoor hobbies like cycling or gardening are vital because they help people relieve stress and stay physically active.',
      questions: [
        {
          question: 'Why is it important for adults to have hobbies outside of work?',
          pros: ['Relieves work-related stress and prevents burnout', 'Helps build social connections outside the office'],
          cons: ['Some hobbies can be expensive or time-consuming if not balanced'],
        },
        {
          question: 'Do young people today have different hobbies from older generations?',
          pros: ['Technology enables gaming, vlogging, and online communities', 'Easier access to global tutorials (e.g. YouTube)'],
          cons: ['Less face-to-face interaction and physical exercise than traditional pastimes'],
        },
      ],
    },
  },
  2: {
    extraPart1Questions: [
      'Who do you look like most in your family?',
      'Do you think it is easy to make true friends as an adult?',
      'What qualities do you admire most in a teacher or mentor?',
    ],
    extraVocab: [
      { term: 'have a lot in common', meaningVi: 'có rất nhiều điểm chung', category: 'Expression' },
      { term: 'get on like a house on fire', meaningVi: 'hợp nhau ngay lập tức', category: 'Idiom' },
      { term: 'down-to-earth', meaningVi: 'thực tế, giản dị, dễ gần', category: 'Personality' },
      { term: 'a great sense of humour', meaningVi: 'khiếu hài hước tuyệt vời', category: 'Collocation' },
      { term: 'shoulder to cry on', meaningVi: 'bờ vai để tựa vào lúc buồn', category: 'Idiom' },
      { term: 'role model', meaningVi: 'hình mẫu lý tưởng để noi theo', category: 'Topic Vocab' },
    ],
    extraGrammar: {
      title: 'Grammar Drill: Relative Clauses (Who / Whose / That) Describing People',
      explanationVi: 'Dùng mệnh đề quan hệ giúp câu miêu tả người mượt mà và đạt điểm Grammar Range cao hơn.',
      exercises: [
        { prompt: 'She is the kind of person ___ always listens without judging.', answer: 'who', hint: 'Chỉ người làm chủ ngữ' },
        { prompt: 'I have an uncle ___ advice completely changed my career path.', answer: 'whose', hint: 'Chỉ sự sở hữu (lời khuyên của bác ấy)' },
        { prompt: 'We have known each other (since / for) ___ more than ten years.', answer: 'for', hint: 'Khoảng thời gian dùng for' },
        { prompt: 'He is much more (patient) ___ than anyone else in my family.', answer: 'patient', hint: 'So sánh hơn với tính từ dài' },
      ],
    },
    extraPart3: {
      title: 'Homework & Part 3 Extension: Friendship & Role Models',
      steps: [
        { step: 'Step 1: Opinion', phrases: ['Personally, I think trustworthiness matters far more than...', 'From my perspective...'] },
        { step: 'Step 2: Contrast', phrases: ['While online friends can be fun, close real-life friends...', 'On the other hand...'] },
      ],
      sampleAnswer: 'Personally, I think trustworthiness and empathy matter far more than having identical hobbies. Even if two friends enjoy different activities, knowing that someone will stand by you during tough times is what keeps a friendship strong for decades.',
      questions: [
        {
          question: 'What qualities make a good leader or role model?',
          pros: ['Integrity, clear communication, and leading by example', 'Willingness to admit mistakes and support others'],
          cons: ['Being overly strict or chasing fame rather than helping people'],
        },
      ],
    },
  },
  3: {
    extraPart1Questions: [
      'Has your hometown changed much over the last ten years?',
      'Do you prefer living in a bustling city centre or a quiet suburb?',
      'What kind of public facilities would you like to see added in your neighbourhood?',
    ],
    extraVocab: [
      { term: 'hustle and bustle', meaningVi: 'sự hối hả nhộn nhịp của đô thị', category: 'Collocation' },
      { term: 'within walking distance', meaningVi: 'trong khoảng cách đi bộ được', category: 'Location' },
      { term: 'picturesque scenery', meaningVi: 'phong cảnh đẹp như tranh vẽ', category: 'Collocation' },
      { term: 'off the beaten track', meaningVi: 'nơi ít khách du lịch, hoang sơ', category: 'Idiom' },
      { term: 'cost of living', meaningVi: 'chi phí sinh hoạt', category: 'Topic Vocab' },
      { term: 'lively atmosphere', meaningVi: 'bầu không khí sôi động', category: 'Collocation' },
    ],
    extraGrammar: {
      title: 'Grammar Drill: Used to / There is-are / Present Perfect for Place Changes',
      explanationVi: 'Khi tả sự thay đổi của thành phố/quê hương, kết hợp "used to" (trước kia) và Hiện tại hoàn thành (đã thay đổi).',
      exercises: [
        { prompt: 'My neighbourhood used to (be) ___ very quiet, but now it is crowded.', answer: 'be', hint: 'used to + V nguyên mẫu' },
        { prompt: 'Several modern shopping malls (be built) ___ here over the past five years.', answer: 'have been built', hint: 'Hiện tại hoàn thành bị động' },
        { prompt: 'The café is located right (in / on) ___ the heart of the old town.', answer: 'in', hint: 'in the heart of...' },
      ],
    },
    extraPart3: {
      title: 'Homework & Part 3 Extension: Urbanisation & Tourism',
      steps: [
        { step: 'Step 1: Balanced View', phrases: ['Tourism is definitely a double-edged sword for local towns...', 'There are both clear benefits and hidden costs...'] },
      ],
      sampleAnswer: 'Tourism is definitely a double-edged sword for historic towns. On the positive side, it creates jobs and brings revenue that funds heritage restoration. However, uncontrolled visitor numbers can push up housing prices and harm the local environment.',
      questions: [
        {
          question: 'Why do so many young people move from the countryside to big cities?',
          pros: ['Better job opportunities, higher salaries, and top universities', 'Richer entertainment and healthcare facilities'],
          cons: ['High rent, air pollution, and traffic congestion'],
        },
      ],
    },
  },
  4: {
    extraPart1Questions: [
      'Do you prefer buying things online or in physical shops?',
      'Are you the kind of person who keeps old items for sentimental value?',
      'What piece of technology could you not live without?',
    ],
    extraVocab: [
      { term: 'value for money', meaningVi: 'đáng đồng tiền bát gạo', category: 'Collocation' },
      { term: 'sentimental value', meaningVi: 'giá trị tinh thần / kỷ niệm', category: 'Collocation' },
      { term: 'user-friendly interface', meaningVi: 'giao diện thân thiện dễ dùng', category: 'Tech' },
      { term: 'save up for', meaningVi: 'tiết kiệm tiền để mua', category: 'Phrasal Verb' },
      { term: 'built to last', meaningVi: 'làm rất bền, dùng lâu dài', category: 'Expression' },
      { term: 'impulse buying', meaningVi: 'mua sắm bốc đồng', category: 'Topic Vocab' },
    ],
    extraGrammar: {
      title: 'Grammar Drill: Passive Voice & Adjective Order Describing Objects',
      explanationVi: 'Khi miêu tả đồ vật, dùng bị động ("It is made of...", "It was given to me by...") giúp câu tự nhiên hơn.',
      exercises: [
        { prompt: 'This watch (give) ___ to me by my grandfather on my 18th birthday.', answer: 'was given', hint: 'Quá khứ đơn bị động' },
        { prompt: 'The backpack is made (of / from) ___ waterproof recycled nylon.', answer: 'of', hint: 'be made of (nhìn thấy chất liệu)' },
        { prompt: 'It is compact enough (fit) ___ into any small handbag.', answer: 'to fit', hint: 'adj + enough + to V' },
      ],
    },
    extraPart3: {
      title: 'Homework & Part 3 Extension: Consumerism & Technology',
      steps: [
        { step: 'Step 1: Cause & Effect', phrases: ['Targeted online ads strongly encourage people to...', 'As a result, many consumers...'] },
      ],
      sampleAnswer: 'Targeted online advertisements and one-click checkout strongly encourage impulse buying. As a result, many consumers end up owning gadgets they barely use, which wastes money and creates massive electronic waste.',
      questions: [
        {
          question: 'Why do people often want to buy the latest version of smartphones?',
          pros: ['Better cameras, faster processors, and social status', 'Aggressive marketing and trade-in deals'],
          cons: ['Financial waste and environmental impact of e-waste'],
        },
      ],
    },
  },
  5: {
    extraPart1Questions: [
      'Do you prefer celebrating special occasions with a big crowd or a small group?',
      'Have you ever had a trip that did not go as planned?',
      'How do you usually capture memories of important events?',
    ],
    extraVocab: [
      { term: 'a once-in-a-lifetime experience', meaningVi: 'trải nghiệm chỉ có một lần trong đời', category: 'Collocation' },
      { term: 'etched in my memory', meaningVi: 'khắc sâu trong ký ức tôi', category: 'Idiom' },
      { term: 'take someone by surprise', meaningVi: 'khiến ai đó bất ngờ', category: 'Collocation' },
      { term: 'turn out to be', meaningVi: 'hóa ra lại là', category: 'Phrasal Verb' },
      { term: 'over the moon', meaningVi: 'vui sướng tột độ', category: 'Idiom' },
      { term: 'learn a valuable lesson', meaningVi: 'học được bài học quý giá', category: 'Collocation' },
    ],
    extraGrammar: {
      title: 'Grammar Drill: Past Simple vs Past Continuous vs Past Perfect (Storytelling)',
      explanationVi: 'Kể chuyện sự kiện quá khứ (Unit 5) bắt buộc nắm vững phối hợp 3 thì quá khứ để kể mạch lạc.',
      exercises: [
        { prompt: 'While we (walk) ___ to the beach, it suddenly started to pour.', answer: 'were walking', hint: 'Hành động đang diễn ra trong quá khứ' },
        { prompt: 'By the time we arrived at the station, the train (already / leave) ___.', answer: 'had already left', hint: 'Quá khứ hoàn thành (xảy ra trước)' },
        { prompt: 'I (feel) ___ nervous at first, but everyone was super welcoming.', answer: 'felt', hint: 'Quá khứ đơn của feel' },
      ],
    },
    extraPart3: {
      title: 'Homework & Part 3 Extension: Festivals & Memorable Events',
      steps: [
        { step: 'Step 1: Cultural Meaning', phrases: ['Traditional festivals play a crucial role in preserving...', 'They give families a rare chance to...'] },
      ],
      sampleAnswer: 'Traditional festivals play a crucial role in preserving cultural identity and strengthening family bonds. In our busy modern lives, holidays like Tet give relatives a rare chance to gather under one roof and pass stories down to younger generations.',
      questions: [
        {
          question: 'Do you think people spend too much money on weddings and parties today?',
          pros: ['Celebrates milestones memorably and supports local event businesses'],
          cons: ['Creates financial pressure and unnecessary debt for young couples'],
        },
      ],
    },
  },
  6: {
    extraPart1Questions: [
      'How do you usually get your daily news—from TV, social media, or news apps?',
      'Do you like reading physical books or e-books?',
      'Have you ever watched a documentary that changed your mind about something?',
    ],
    extraVocab: [
      { term: 'binge-watch a series', meaningVi: 'cày phim nhiều tập liên tục', category: 'Collocation' },
      { term: 'thought-provoking', meaningVi: 'gợi nhiều suy ngẫm', category: 'Adjective' },
      { term: 'page-turner', meaningVi: 'cuốn sách hấp dẫn không thể đặt xuống', category: 'Idiom' },
      { term: 'stay up to date with', meaningVi: 'cập nhật thông tin mới nhất về', category: 'Expression' },
      { term: 'spread misinformation', meaningVi: 'lan truyền thông tin sai lệch', category: 'Collocation' },
      { term: 'broaden one’s horizons', meaningVi: 'mở mang tầm nhìn', category: 'Collocation' },
    ],
    extraGrammar: {
      title: 'Grammar Drill: -ED vs -ING Adjectives (Bored/Boring, Fascinated/Fascinating)',
      explanationVi: 'Lỗi kinh điển khi review phim/sách: tính từ -ING mô tả bản chất vật/phim, tính từ -ED mô tả cảm xúc người xem.',
      exercises: [
        { prompt: 'The plot twist at the end of the film was truly (shock) ___.', answer: 'shocking', hint: 'Mô tả tình tiết phim → -ing' },
        { prompt: 'I was completely (fascinate) ___ by the cinematography.', answer: 'fascinated', hint: 'Mô tả cảm xúc của tôi → -ed' },
        { prompt: 'It is one of the most (inspire) ___ books I have ever read.', answer: 'inspiring', hint: 'Mô tả cuốn sách → -ing' },
      ],
    },
    extraPart3: {
      title: 'Homework & Part 3 Extension: Media, News & Reading Habits',
      steps: [
        { step: 'Step 1: Evaluate Trend', phrases: ['Social media has transformed how we consume news, but...', 'Fact-checking has become more crucial than ever...'] },
      ],
      sampleAnswer: 'Social media has made breaking news instantaneous, which is great during emergencies. However, algorithms often promote sensational headlines over verified facts, so readers must learn to cross-check reliable sources.',
      questions: [
        {
          question: 'Will printed books eventually disappear completely?',
          pros: ['E-books are portable, searchable, and save paper'],
          cons: ['Many readers love the tactile feel of paper and less eye strain'],
        },
      ],
    },
  },
  7: {
    extraPart1Questions: [
      'Do you prefer working alone or as part of a team?',
      'What skills do you think will be most valuable in the next ten years?',
    ],
    extraVocab: [
      { term: 'weigh up the pros and cons', meaningVi: 'cân nhắc lợi và hại', category: 'Part 3 Phrase' },
      { term: 'strike a balance between', meaningVi: 'đạt được sự cân bằng giữa', category: 'Collocation' },
      { term: 'in the long run', meaningVi: 'về lâu dài', category: 'Idiom' },
      { term: 'a double-edged sword', meaningVi: 'con dao hai lưỡi', category: 'Idiom' },
      { term: 'from a broader perspective', meaningVi: 'xét từ góc độ rộng hơn', category: 'Part 3 Phrase' },
    ],
  },
};
