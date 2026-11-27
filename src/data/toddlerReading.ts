import { ReadingLesson } from '../types';
import { EXTRA_READING_PASSAGES } from './toddlerReadingExtra';

const BASE_READING_LESSONS: ReadingLesson[] = [
  {
    lesson: 1,
    title: 'Sentence Completion',
    titleVi: 'Hoàn thành câu (Skimming & Paraphrasing)',
    objectives: [
      'Đọc lướt (Skim) để định vị đoạn văn chứa thông tin',
      'Xác định loại từ cần điền (danh từ, động từ nguyên mẫu, tính từ...)',
      'Nhận diện từ đồng nghĩa (Paraphrase) giữa câu hỏi và bài đọc',
    ],
    strategiesVi: [
      'Bước 1: Đọc kỹ giới hạn từ (ví dụ: NO MORE THAN TWO WORDS).',
      'Bước 2: Gạch chân từ khóa và đoán loại từ cần điền vào chỗ trống.',
      'Bước 3: Dò tìm đoạn chứa ý tương ứng (câu hỏi dạng này luôn đi THEO THỨ TỰ bài đọc).',
    ],
    passages: [
      {
        id: 'r1-p1',
        passageTitle: 'AMAZING HOMES',
        questionType: 'Sentence Completion (NO MORE THAN TWO WORDS)',
        instruction: 'Chọn KHÔNG QUÁ HAI TỪ từ bài đọc để điền vào mỗi chỗ trống:',
        paragraphs: [
          { label: '1', text: 'Most people live in a house or a flat. When they go on holiday they stay in a hotel or a guest house. But some places where you can live or stay are a bit different.' },
          { label: '2', text: 'One unusual place to live is a houseboat. Amsterdam in Holland is famous for its houseboats - there are about 2,500 of them. They have everything that a normal house has: a living room, bedroom, kitchen, bathroom and even sometimes a terrace on the roof. They are cheaper than houses and people who live on houseboats enjoy being close to nature. Some houseboats can be moved to other parts of the river, while others are permanently in one place.' },
          { label: '3', text: "In Tokyo, Japan, there is a see-through house. It is like a normal Japanese house but all the walls are made of glass. There is plenty of daylight but no privacy. Architect Sou Fujimoto designed it for a couple to make their home. He based his ideas on early man living in trees. It wouldn't suit everyone but the couple who live there love the feeling of being surrounded by the natural world." },
          { label: '4', text: 'All around the world, people live in homes made from shipping containers. Some use only one container, while others are made from several containers joined together. One house in Chile was built from 12 containers. They are cheap to buy and eco-friendly.' },
          { label: '5', text: 'In Germany, you can stay in a one-metre-square house, the smallest house in the world, called the House NA. Van Bo Le-Mentzel, a refugee from Laos, built it to draw attention to the world housing shortage. It is a wooden structure on wheels and weighs 40 kg.' },
          { label: '6', text: "For an unusual holiday you can stay in an igloo, a house made of ice. Jenny and Callum, visitors from Australia, told us, 'We slept in an igloo last night. It's so cold here - minus 5 degrees centigrade. We used reindeer skins to keep warm!'" },
          { label: '7', text: "Another couple, Shaun and Rachel from Manchester, enjoyed a recent holiday in a treehouse in Sussex, England. They said, 'It was right up in the trees and had everything we needed, even wifi! It was the perfect place to get away from our busy lives.'" },
        ],
        questions: [
          {
            id: 1,
            prompt: "The two people who live in the transparent house love it, but it wouldn't ___.",
            type: 'fill',
            answer: 'suit everyone',
            evidenceQuote: "It wouldn't suit everyone but the couple who live there love the feeling",
            explanationVi: '"transparent house" = see-through house (đoạn 3). Sau "wouldn\'t" cần động từ nguyên mẫu: suit everyone.',
          },
          {
            id: 2,
            prompt: 'The designer of the smallest house hopes to ___ the lack of houses all over the world.',
            type: 'fill',
            answer: 'draw attention to/draw attention',
            evidenceQuote: 'built it to draw attention to the world housing shortage',
            explanationVi: '"lack of houses" = housing shortage (đoạn 5). Cụm chính xác: draw attention (to).',
          },
          {
            id: 3,
            prompt: 'People who stay in igloos sometimes protect themselves from the cold by making use of ___.',
            type: 'fill',
            answer: 'reindeer skins',
            evidenceQuote: 'We used reindeer skins to keep warm!',
            explanationVi: '"making use of" = used; "protect from the cold" = keep warm (đoạn 6).',
          },
          {
            id: 4,
            prompt: 'People who have ___ would find a holiday in a treehouse ideal.',
            type: 'fill',
            answer: 'busy lives',
            evidenceQuote: 'It was the perfect place to get away from our busy lives.',
            explanationVi: '"ideal" = perfect (đoạn 7).',
          },
        ],
        vocabList: [
          { word: 'be famous for sth', meaningVi: 'nổi tiếng về điều gì' },
          { word: 'eco-friendly (adj)', meaningVi: 'thân thiện với môi trường' },
          { word: 'draw attention to sth', meaningVi: 'thu hút sự chú ý vào điều gì' },
          { word: 'get away from sth', meaningVi: 'tránh xa, thoát khỏi (cuộc sống bận rộn)' },
        ],
      },
      {
        id: 'r1-p2',
        passageTitle: "Cuba's Organic Revolution",
        questionType: 'Sentence Completion (NO MORE THAN THREE WORDS AND/OR A NUMBER)',
        instruction: 'Điền KHÔNG QUÁ 3 TỪ VÀ/HOẶC 1 SỐ từ bài đọc:',
        paragraphs: [
          { label: '1', text: 'Organic agriculture has been adopted as the official government strategy for all new agriculture in Cuba, after its highly successful introduction just seven years ago. In less than a decade the use of chemical pesticides has dropped by 80%.' },
          { label: '2', text: 'The catalyst which revolutionised the Cuban approach was the economic necessity after the collapse of the Soviet Union. Now the island is self-sufficient in organic fruit and vegetables, and organic livestock is also being reared successfully.' },
          { label: '3', text: 'Even cabbage, which could not be grown in the past, because it was impossible to control the diamond black moth, now has yields of 60 tonnes per hectare without using fertilisers or pesticides.' },
          { label: '4', text: 'To meet the demands of a more labour intensive system of agriculture, the Cuban government has increased rural wages and is providing favourable housing for farm workers which also helps solve the problem of severe housing shortages and overcrowding in the cities.' },
          { label: '5', text: 'Over 40 countries were represented at a recent Pesticide Action Network (PAN) conference in Cuba to challenge the view that pesticides are essential for agriculture. The Cuban experience added strength to their conviction that organic agriculture has a great deal to offer and has been unjustifiably ignored by agricultural researchers.' },
        ],
        questions: [
          { id: 1, prompt: 'Cuba has used organic farming for ___.', type: 'fill', answer: 'seven years/7 years', evidenceQuote: 'after its highly successful introduction just seven years ago', explanationVi: 'Đoạn 1 ghi rõ "just seven years ago".' },
          { id: 2, prompt: 'The fall of the Soviet Union created an ___ to grow food.', type: 'fill', answer: 'economic necessity', evidenceQuote: 'was the economic necessity after the collapse of the Soviet Union', explanationVi: '"fall" = collapse (đoạn 2).' },
          { id: 3, prompt: 'The cultivation of cabbage was made possible after the ___ was killed.', type: 'fill', answer: 'diamond black moth', evidenceQuote: 'impossible to control the diamond black moth', explanationVi: 'Đoạn 3 giải thích nhờ kiểm soát được diamond black moth.' },
          { id: 4, prompt: 'A conference in Cuba promoted the view that pesticides were not ___ in farming.', type: 'fill', answer: 'essential', evidenceQuote: 'challenge the view that pesticides are essential for agriculture', explanationVi: 'Đoạn 5: bác bỏ quan điểm rằng thuốc trừ sâu là "essential".' },
        ],
        vocabList: [
          { word: 'adopt (v)', meaningVi: 'áp dụng, thông qua' },
          { word: 'self-sufficient (adj)', meaningVi: 'tự cung tự cấp' },
          { word: 'challenge the view that...', meaningVi: 'thách thức / bác bỏ quan điểm rằng...' },
          { word: 'conviction (n)', meaningVi: 'niềm tin vững chắc' },
        ],
      },
    ],
  },
  {
    lesson: 2,
    title: 'Multiple-choice Questions',
    titleVi: 'Đọc hiểu Trắc nghiệm (MCQ)',
    objectives: [
      'Xác định ý chính của từng đoạn văn',
      'Loại trừ phương án bẫy (sai một chi tiết hoặc không được nhắc tới)',
    ],
    strategiesVi: [
      'Đọc câu hỏi trước (chưa cần vội đọc 4 đáp án A–D), gạch chân từ khóa để tìm đúng đoạn văn.',
      'Đọc kỹ đoạn văn đó rồi mới đối chiếu từng phương án A, B, C, D.',
      'Chú ý các từ hạn định như "mainly", "except", "only", "most".',
    ],
    passages: [
      {
        id: 'r2-p1',
        passageTitle: 'GLOBALISATION OF EDUCATION AND THE WORKPLACE',
        questionType: 'Multiple Choice (A, B, C or D)',
        instruction: 'Đọc bài và chọn đáp án đúng nhất A, B, C hoặc D:',
        paragraphs: [
          { label: 'A', text: "Globalisation has affected most aspects of our lives. One area which has changed is education. More and more people move to different countries for their studies. At the same time, more people stay at home and study by distance learning. 'Blended learning' means studying partly in a traditional way in the classroom and partly online or via email. These changes also mean that there is now more interest in 'lifelong learning'." },
          { label: 'B', text: 'Different countries have benefited from the globalisation of education in different ways. Many British, Australian and American universities run their degree programmes in countries throughout Asia. Students can get an internationally recognised degree at a much cheaper price than going abroad and so can improve their chances of getting a good job. At the same time, having international students enriches their universities.' },
          { label: 'C', text: 'However, it is not good news for everyone in some developing countries. It is usually the elite - or the richest people in the large cities - who have access to international education. Many people in rural areas have not even had a primary education.' },
          { label: 'D', text: "One concern people have about globalisation is that it can start to mean 'westernisation'. In other words, local knowledge can be lost and money seen as more important than culture. Education should treat every culture with respect; it should not be just learning about the West, but should include different ways of teaching and approaches from around the world." },
          { label: 'E', text: 'Educational institutions have changed their focus due to globalisation. There are so many benefits of having overseas students that universities are competing for them, using strategies from the world of business. For example, they visit Education Fairs all over the world and spend time and money creating publicity material and advertisements.' },
        ],
        questions: [
          { id: 1, prompt: 'Blended learning means...', type: 'choice', options: ['Continuing to learn throughout your life', 'Studying online or via email', 'Mixing traditional and modern methods', 'Learning in a classroom'], answer: 'Mixing traditional and modern methods', evidenceQuote: 'studying partly in a traditional way in the classroom and partly online or via email', explanationVi: 'Đoạn A: kết hợp học truyền thống trên lớp và học online/email.' },
          { id: 2, prompt: 'All of these are advantages of globalised education EXCEPT:', type: 'choice', options: ['Students in developing countries can get better jobs', 'Students can get a degree at a cheaper price', 'Universities benefit from international students', 'The elite get most of the opportunities'], answer: 'The elite get most of the opportunities', evidenceQuote: 'However, it is not good news for everyone... It is usually the elite', explanationVi: 'Đoạn C nêu đây là hạn chế (not good news), không phải lợi ích.' },
          { id: 3, prompt: 'Who benefits from globalised education in developing countries?', type: 'choice', options: ['Almost everyone in those countries', 'Mainly well-off people in big towns', 'Only those in developed countries', 'Only those who own a computer'], answer: 'Mainly well-off people in big towns', evidenceQuote: 'usually the elite - or the richest people in the large cities', explanationVi: '"well-off people in big towns" = the richest people in the large cities (Đoạn C).' },
          { id: 4, prompt: "What is the meaning of 'westernisation'?", type: 'choice', options: ['Learning only about the West', 'Learning local knowledge', 'Not learning about culture', 'Treating culture with respect'], answer: 'Learning only about the West', evidenceQuote: 'it should not be just learning about the West', explanationVi: 'Đoạn D cảnh báo westernisation làm mất kiến thức bản địa và chỉ học về phương Tây.' },
          { id: 5, prompt: 'How has the focus of educational institutions changed?', type: 'choice', options: ['They have become poor value for money', 'Staff are not committed to their students', 'They are focused on attracting students', 'They only want foreign students'], answer: 'They are focused on attracting students', evidenceQuote: 'universities are competing for them, using strategies from the world of business', explanationVi: 'Đoạn E: các trường cạnh tranh mạnh mẽ để thu hút sinh viên.' },
        ],
      },
    ],
  },
  {
    lesson: 3,
    title: 'Summary Completion & Matching Names',
    titleVi: 'Điền tóm tắt (có Wordlist) & Nối tên',
    objectives: [
      'Phân loại từ loại trong Wordlist (Nouns, Adjectives, Adverbs, Verbs) để loại trừ nhanh',
      'Quét nhanh (Scan) tên riêng viết hoa trong bài đọc để nối đúng quan điểm',
    ],
    strategiesVi: [
      'Summary with Wordlist: Tìm đáp án thực trong bài đọc TRƯỚC → sau đó mới tìm từ đồng nghĩa tương ứng trong Wordlist.',
      'Matching Names: Khoanh tròn TẤT CẢ các lần xuất hiện của tên riêng trong bài đọc rồi đọc kỹ câu trước và sau tên đó.',
    ],
    passages: [
      {
        id: 'r3-p1',
        passageTitle: 'The Siberian Tiger & The Meaning of Culture',
        questionType: 'Summary Completion + Matching Names',
        instruction: 'Hoàn thành tóm tắt về Hổ Siberia (chọn từ trong Wordlist) và nối tên học giả:',
        wordList: ['bigger', 'closely', 'protect', 'close', 'area', 'heavier', 'protecting', 'lighter', 'regions'],
        paragraphs: [
          { label: 'Siberian Tiger', text: 'The Siberian tiger can be found in what was the USSR and seems to live mainly in low mountainous areas. The male tiger weighs more than the female and is bigger than any other species of tiger. Genetically it is closely linked to the now extinct Caspian tiger. Russian conservatives are trying to protect Siberian tigers because they keep the wolf population under control.' },
          { label: 'Culture — B', text: "Anthropologists have proposed over one hundred different definitions. A number of these are variations on the idea that culture consists of 'shared patterns of behavior' as may be observed by the researcher. This is the definition put forward by Margaret Mead, for example, in her study of indigenous ritual in Samoa." },
          { label: 'Culture — C', text: "Accordingly, other anthropologists, such as Max Weber, speak of culture as consisting of systems of shared meaning; as he puts it, 'man is an animal suspended in webs of significance he himself has spun.' Similarly, Claude Levi-Strauss also speaks of culture as a product of the implicit beliefs which underlie it. As Chris Argyris and Donald Schon point out, what people say to explain their cultural behaviour and what really drives this behaviour are often widely different." },
        ],
        questions: [
          { id: 1, prompt: 'Summary 1: The main habitat of the Siberian tiger is in low mountainous ___.', type: 'choice', options: ['regions', 'area', 'close'], answer: 'regions', evidenceQuote: 'live mainly in low mountainous areas', explanationVi: '"areas" (số nhiều) đồng nghĩa với "regions" trong Wordlist.' },
          { id: 2, prompt: 'Summary 2: The female is ___ than the opposite sex.', type: 'choice', options: ['heavier', 'lighter', 'bigger'], answer: 'lighter', evidenceQuote: 'The male tiger weighs more than the female', explanationVi: 'Con đực nặng hơn → con cái nhẹ hơn (lighter).' },
          { id: 3, prompt: 'Summary 3: Russian conservatives are ___ the Siberian tiger.', type: 'choice', options: ['protect', 'protecting', 'closely'], answer: 'protecting', evidenceQuote: 'trying to protect Siberian tigers', explanationVi: 'Sau "are" cần V-ing → protecting.' },
          { id: 4, prompt: 'Matching Name 1: Culture is something embodied in the way groups behave.', type: 'choice', options: ['Margaret Mead', 'Max Weber', 'Claude Levi-Strauss', 'Chris Argyris & Donald Schon'], answer: 'Margaret Mead', evidenceQuote: "culture consists of 'shared patterns of behavior'... put forward by Margaret Mead", explanationVi: 'Margaret Mead định nghĩa văn hóa là "shared patterns of behavior".' },
          { id: 5, prompt: 'Matching Name 2: Societies create networks of meaning within which members live.', type: 'choice', options: ['Margaret Mead', 'Max Weber', 'Claude Levi-Strauss', 'Chris Argyris & Donald Schon'], answer: 'Max Weber', evidenceQuote: 'Max Weber, speak of culture as consisting of systems of shared meaning... webs of significance', explanationVi: '"networks of meaning" = webs of significance (Max Weber).' },
          { id: 6, prompt: "Matching Name 3: Culture arises from a group's implicit beliefs.", type: 'choice', options: ['Margaret Mead', 'Max Weber', 'Claude Levi-Strauss', 'Chris Argyris & Donald Schon'], answer: 'Claude Levi-Strauss', evidenceQuote: 'Claude Levi-Strauss also speaks of culture as a product of the implicit beliefs', explanationVi: 'Claude Levi-Strauss liên hệ văn hóa với niềm tin ngầm (implicit beliefs).' },
        ],
      },
    ],
  },
  {
    lesson: 4,
    title: 'Matching Headings',
    titleVi: 'Nối tiêu đề đoạn văn (Lưu ý: KHÔNG theo thứ tự)',
    objectives: [
      'Xác định câu chủ đề (Topic sentence — thường ở câu đầu hoặc câu cuối đoạn)',
      'Dùng phương pháp loại trừ (Elimination): làm đoạn dễ trước → quay lại đoạn khó',
    ],
    strategiesVi: [
      'Cẩn thận bẫy lặp từ khóa (Keyword trap): Một từ xuất hiện trong đoạn chưa chắc đã là Ý CHÍNH của cả đoạn.',
      'Đọc câu đầu tiên + câu cuối cùng + lướt nhanh câu giữa để tóm tắt cả đoạn trong 1 câu ngắn bằng tiếng Việt rồi mới chọn Heading.',
    ],
    passages: [
      {
        id: 'r4-p1',
        passageTitle: 'THE FUTURE OF MALLS',
        questionType: 'Matching Headings',
        instruction: 'Chọn tiêu đề (Heading) phù hợp nhất cho các đoạn B, C, D, E:',
        paragraphs: [
          { label: 'B', text: "Malls are already becoming bigger and better all over the world. Asia and not the US is now the 'mall capital' of the world and is home to the five largest malls in the world. China is home to the two largest. Some malls will only sell electrical items, or only fashion for young people." },
          { label: 'C', text: "Malls are becoming 'the new downtown', with cinemas, bowling alleys, climbing walls and even concert halls. Xanadu, a mall 30 km from Madrid, is a recreation centre for a family day out as well as a shopping centre. There are also going to be more apartments and office space so that more people can live, work, shop and be entertained in one location." },
          { label: 'D', text: "Mall owners are going to need to think of new ideas to remain in business. One growing trend is seasonal changes in the mall, with 'pop-ups' — temporary shops, stalls and kiosks — for other seasons and events. Brent Cross in North London has an 'urban beach' in summer." },
          { label: 'E', text: 'Malls will need to consider the environment too. There will be more open-air malls and more natural features. Mall designers will have to make sure people can get there by public transport. They will also need to use more natural sources of heat and light, with more plants, trees, grass and even waterfalls.' },
        ],
        questions: [
          { id: 1, prompt: 'Heading cho Paragraph B:', type: 'choice', options: ['i. Innovate and stay alive', 'ii. Fast food paradise', 'iii. Expanding and improving', 'iv. Malls and the natural world', 'v. A new city centre'], answer: 'iii. Expanding and improving', evidenceQuote: 'Malls are already becoming bigger and better all over the world.', explanationVi: 'bigger = expanding; better = improving.' },
          { id: 2, prompt: 'Heading cho Paragraph C:', type: 'choice', options: ['i. Innovate and stay alive', 'ii. Fast food paradise', 'iii. Expanding and improving', 'iv. Malls and the natural world', 'v. A new city centre'], answer: 'v. A new city centre', evidenceQuote: "Malls are becoming 'the new downtown'", explanationVi: '"downtown" đồng nghĩa với "city centre".' },
          { id: 3, prompt: 'Heading cho Paragraph D:', type: 'choice', options: ['i. Innovate and stay alive', 'ii. Fast food paradise', 'iii. Expanding and improving', 'iv. Malls and the natural world', 'v. A new city centre'], answer: 'i. Innovate and stay alive', evidenceQuote: 'need to think of new ideas to remain in business', explanationVi: '"think of new ideas" = innovate; "remain in business" = stay alive.' },
          { id: 4, prompt: 'Heading cho Paragraph E:', type: 'choice', options: ['i. Innovate and stay alive', 'ii. Fast food paradise', 'iii. Expanding and improving', 'iv. Malls and the natural world', 'v. A new city centre'], answer: 'iv. Malls and the natural world', evidenceQuote: 'consider the environment too... more natural features... plants, trees, grass', explanationVi: 'Đoạn E tập trung vào yếu tố môi trường và thiên nhiên.' },
        ],
      },
    ],
  },
  {
    lesson: 5,
    title: 'True / False / Not Given',
    titleVi: 'Đúng / Sai / Không có thông tin (TFNG)',
    objectives: [
      'Phân biệt rạch ròi giữa FALSE (trái ngược hẳn thông tin trong bài) và NOT GIVEN (không đủ thông tin / không so sánh)',
      'Gạch chân phần vị ngữ (Predicate) — phần thường bị kiểm tra độ đúng/sai',
    ],
    strategiesVi: [
      'TRUE: Thông tin trong câu hoàn toàn khớp nghĩa (thường được paraphrase) với bài đọc.',
      'FALSE: Bài đọc nêu thông tin MÂU THUẪN trực tiếp với câu hỏi.',
      'NOT GIVEN: Không có thông tin, hoặc chỉ có 1 vế so sánh mà không so sánh 2 đối tượng với nhau.',
    ],
    passages: [
      {
        id: 'r5-p1',
        passageTitle: 'UNUSUAL SPORTS',
        questionType: 'TRUE / FALSE / NOT GIVEN',
        instruction: 'Xác định các phát biểu sau là TRUE, FALSE hay NOT GIVEN:',
        paragraphs: [
          { label: 'A', text: 'Bossaball, for example, is a mix of football and volleyball, played on an inflatable pitch with a trampoline in the middle. To make it more exciting, it also has elements of Brazilian martial arts!' },
          { label: 'B', text: 'If you are very good at horse riding, you could try the national sport of Afghanistan, buzkashi. Many versions have been played in the Central Asian region for hundreds of years. The game involves players on horseback trying to get hold of a dead goat. The Afghan Buzkashi Federation wants the game to spread throughout the world and has finally written down the rules because they hope to get Olympic status for the sport.' },
          { label: 'C', text: "Kabaddi is popular in India and other parts of South Asia. It is similar to 'tag' which school children play. In some versions of the game, the raider must chant the word 'kabaddi' as he returns to his place. Kabaddi is good fun, good exercise and doesn't need any equipment. It is played at the Asian Games." },
          { label: 'D', text: "The game, called 'chess boxing', involves a round of chess and then a round of boxing. The first chess boxing world championship took place in 2003 in Amsterdam and was won by a Dutchman, Iepe Rubingh. It is a difficult sport, as players need to be very good at two very different activities." },
          { label: 'E', text: "Finally, roshambo began in China about 2000 years ago. Played by young and old, in the UK it is known as 'rock-paper-scissors'. It is surprising that it is called a sport and taken so seriously: there's a World Rock Paper Scissors Society and a league which holds championships every year." },
        ],
        questions: [
          { id: 1, prompt: 'People play bossaball on a soft surface.', type: 'tfng', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', evidenceQuote: 'played on an inflatable pitch with a trampoline in the middle', explanationVi: 'Sân bơm hơi (inflatable pitch) + bạt nhún là bề mặt mềm (soft surface).' },
          { id: 2, prompt: 'Buzkashi is an Olympic sport.', type: 'tfng', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', evidenceQuote: 'because they hope to get Olympic status for the sport', explanationVi: 'Họ mới chỉ "hy vọng" (hope to get) trở thành môn Olympic, hiện tại CHƯA phải → FALSE.' },
          { id: 3, prompt: 'Kabaddi is often played in schools.', type: 'tfng', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceQuote: "It is similar to 'tag' which school children play", explanationVi: 'Bài chỉ nói nó giống trò đuổi bắt học sinh chơi, KHÔNG nói Kabaddi hay được chơi ở trường → NOT GIVEN.' },
          { id: 4, prompt: 'Iepe Rubingh invented chess boxing.', type: 'tfng', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceQuote: 'first chess boxing world championship... was won by a Dutchman, Iepe Rubingh', explanationVi: 'Bài chỉ nói ông vô địch giải đầu tiên, không nói ông có phát minh ra nó hay không → NOT GIVEN.' },
          { id: 5, prompt: 'Iepe Rubingh is from Germany.', type: 'tfng', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'FALSE', evidenceQuote: 'won by a Dutchman, Iepe Rubingh', explanationVi: 'Ông là người Hà Lan (Dutchman), không phải người Đức → FALSE.' },
          { id: 6, prompt: 'People consider roshambo a serious sport.', type: 'tfng', options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: 'TRUE', evidenceQuote: 'called a sport and taken so seriously', explanationVi: 'Khớp trực tiếp với thông tin đoạn E → TRUE.' },
        ],
      },
    ],
  },
  {
    lesson: 6,
    title: 'Yes / No / Not Given',
    titleVi: 'Nhận diện quan điểm tác giả (YNNG)',
    objectives: [
      'Phân biệt quan điểm / lập luận của tác giả (Writer’s claims/views)',
      'Chú ý các trạng từ/tính từ định lượng (always, only, inevitably) và động từ khuyết thiếu (should, must, could)',
    ],
    strategiesVi: [
      'Cách làm giống TFNG nhưng tập trung vào QUAN ĐIỂM tác giả thay vì sự thật khách quan.',
      'Cực kỳ cảnh giác với từ tuyệt đối như "only", "all", "never" — chúng thường biến câu thành NO.',
    ],
    passages: [
      {
        id: 'r6-p1',
        passageTitle: 'FAMOUS ANIMALS',
        questionType: 'YES / NO / NOT GIVEN',
        instruction: 'Các phát biểu sau có đồng ý với quan điểm của tác giả bài đọc không?',
        paragraphs: [
          { label: 'A', text: 'Like people, animals each have their own personality and talents. Some animals achieve fame through films, TV or advertisements, and others through their work, for example rescuing people.' },
          { label: 'B', text: 'Hachiko, a dog remembered for his loyalty to his owner Hidesaburo Ueno, waited for Ueno at Shibuya station every day. One day in May 1925, Ueno died suddenly while he was at work. For the next nine years, nine months and 15 days, his faithful dog continued to meet the train. At first the station staff did not welcome him, but gradually people understood his loyalty and began giving him food and treats.' },
          { label: 'C', text: "Knut the polar bear was born in Berlin Zoo in 2006. Sadly, Knut was rejected by his mother and raised by zookeepers. Knut's story increased attendance at the zoo by about 30% and increased revenue by five million euros. There were even songs written about him. Poor Knut missed his favourite keeper and suffered in his short life without his mother, and later without human contact." },
          { label: 'D', text: "Elsa the lioness was raised by George and Joy Adamson after her mother was killed. In 1984, the actors who had starred in the film 'Born Free' started the Born Free Foundation, an organisation that protects wildlife in many ways. The Foundation's important work includes improving conditions in zoos and stopping hunting for sport." },
          { label: 'E', text: 'Many of us enjoy learning about famous animals. But in the end, it is humans and not the animals themselves who benefit from that fame.' },
        ],
        questions: [
          { id: 1, prompt: 'All animals are very much the same.', type: 'ynng', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceQuote: 'animals each have their own personality and talents', explanationVi: 'Mỗi con vật có tính cách và tài năng riêng → trái ngược với "all the same" → NO.' },
          { id: 2, prompt: 'Ueno died after a long illness.', type: 'ynng', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceQuote: 'Ueno died suddenly while he was at work', explanationVi: 'Ông qua đời đột ngột (died suddenly), không phải sau bệnh dài ngày → NO.' },
          { id: 3, prompt: 'After some time, the people who worked at the railway station were kind to Hachiko.', type: 'ynng', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'YES', evidenceQuote: 'gradually people understood his loyalty and began giving him food and treats', explanationVi: 'Dần dần mọi người hiểu và cho Hachiko thức ăn → YES.' },
          { id: 4, prompt: 'The songs written about Knut were very popular.', type: 'ynng', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NOT GIVEN', evidenceQuote: 'There were even songs written about him.', explanationVi: 'Bài chỉ nói có bài hát viết về Knut, không nói bài hát có nổi tiếng không → NOT GIVEN.' },
          { id: 5, prompt: 'Knut had a happy life because of his fame.', type: 'ynng', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceQuote: 'Poor Knut missed his favourite keeper and suffered in his short life', explanationVi: 'Knut đã chịu nhiều đau khổ (suffered) → NO.' },
          { id: 6, prompt: 'Famous animals get many advantages from their fame.', type: 'ynng', options: ['YES', 'NO', 'NOT GIVEN'], answer: 'NO', evidenceQuote: 'it is humans and not the animals themselves who benefit from that fame', explanationVi: 'Chính con người hưởng lợi chứ không phải động vật → NO.' },
        ],
      },
    ],
  },
  {
    lesson: 7,
    title: 'Matching Sentence Endings',
    titleVi: 'Nối vế câu (Ngữ pháp + Ngữ nghĩa)',
    objectives: [
      'Dự đoán vế kết câu dựa trên sự hòa hợp Chủ ngữ – Động từ và ngữ nghĩa',
      'Xác nhận chính xác qua dẫn chứng trong bài đọc (câu hỏi đi theo thứ tự bài đọc)',
    ],
    strategiesVi: [
      'Bước 1: Đọc vế đầu (1–5) trước, kiểm tra thì/số ít số nhiều của động từ ở các vế đuôi (A–G) để loại nhanh các đáp án sai ngữ pháp.',
      'Bước 2: Định vị từ khóa của vế đầu trong bài đọc rồi chọn vế đuôi khớp nghĩa nhất.',
    ],
    passages: [
      {
        id: 'r7-p1',
        passageTitle: 'COFFEE RUST',
        questionType: 'Matching Sentence Endings (A–G)',
        instruction: 'Đọc bài về bệnh gỉ sắt cà phê và chọn vế kết câu phù hợp nhất:',
        paragraphs: [
          { label: '1', text: 'Why do the British drink so much tea? The answer can be traced back to a humble fungus, hemileia vastatrix, causing a disease known as coffee rust. First reported in the British colony of Ceylon (now Sri Lanka) in 1867, coffee production in Asia and Africa was virtually wiped out over the next twenty years. Planters shifted to planting tea, and the British gradually became a nation of tea drinkers.' },
          { label: '2', text: 'With the destruction of the coffee plantations in Ceylon and subsequent arrival of coffee rust in Java and Sumatra, the world’s coffee production shifted to the Americas. Plantations were swiftly established in Brazil, Colombia and Central America.' },
          { label: '3', text: 'Coffee rust was successfully excluded from the Americas for over 100 years by careful quarantine measures. However, in 1970, the fungus was discovered in Brazil. Infected trees were isolated by creating an 80 km coffeeless safety zone, but within eighteen months the rust had jumped the gap in the direction of the prevailing winds.' },
          { label: '4', text: 'Fungicide applications are now part of the routine production practices on coffee plantations. Good cultural management, taking into account the density of planting and the climate, is also paramount.' },
        ],
        questions: [
          { id: 1, prompt: '1. The move of coffee production to the Americas was triggered by...', type: 'choice', options: ['the coffee rust devastation in Ceylon.', 'careful quarantine measures.', 'the prevailing winds.', 'the application of fungicide.', 'the density of planting and the climate.'], answer: 'the coffee rust devastation in Ceylon.', evidenceQuote: 'With the destruction of the coffee plantations in Ceylon... coffee production shifted to the Americas.', explanationVi: '"destruction" = devastation (Đoạn 2).' },
          { id: 2, prompt: '2. Before 1970, American plantations were protected through...', type: 'choice', options: ['the coffee rust devastation in Ceylon.', 'careful quarantine measures.', 'the prevailing winds.', 'the application of fungicide.', 'the density of planting and the climate.'], answer: 'careful quarantine measures.', evidenceQuote: 'excluded from the Americas for over 100 years by careful quarantine measures', explanationVi: 'Đoạn 3: các biện pháp kiểm dịch cẩn thận.' },
          { id: 3, prompt: '3. Attempts in the Americas to isolate the infected trees failed due to...', type: 'choice', options: ['the coffee rust devastation in Ceylon.', 'careful quarantine measures.', 'the prevailing winds.', 'the application of fungicide.', 'the density of planting and the climate.'], answer: 'the prevailing winds.', evidenceQuote: 'the rust had jumped the gap in the direction of the prevailing winds', explanationVi: 'Đoạn 3: nấm bệnh vượt qua vùng cách ly nhờ gió thịnh hành.' },
          { id: 4, prompt: '4. The coffee trees now have to be protected continuously by...', type: 'choice', options: ['the coffee rust devastation in Ceylon.', 'careful quarantine measures.', 'the prevailing winds.', 'the application of fungicide.', 'the density of planting and the climate.'], answer: 'the application of fungicide.', evidenceQuote: 'Fungicide applications are now part of the routine production practices', explanationVi: 'Đoạn 4: phun thuốc diệt nấm thường xuyên.' },
          { id: 5, prompt: '5. In the management of coffee crops, it is also important to consider...', type: 'choice', options: ['the coffee rust devastation in Ceylon.', 'careful quarantine measures.', 'the prevailing winds.', 'the application of fungicide.', 'the density of planting and the climate.'], answer: 'the density of planting and the climate.', evidenceQuote: 'taking into account the density of planting and the climate, is also paramount', explanationVi: '"taking into account" = consider; "paramount" = important.' },
        ],
      },
    ],
  },
];

export const TODDLER_READING_LESSONS: ReadingLesson[] = BASE_READING_LESSONS.map((lesson) => ({
  ...lesson,
  passages: [...lesson.passages, ...(EXTRA_READING_PASSAGES[lesson.lesson] || [])],
}));
