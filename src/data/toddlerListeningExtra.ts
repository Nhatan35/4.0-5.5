import { ListeningTask } from '../types';

/**
 * Additional Practice, Exam Practice & Homework Listening Tracks
 * for all 6 Toddler Listening Lessons (bringing total to 24 complete tracks).
 */
export const EXTRA_LISTENING_TASKS: Record<number, ListeningTask[]> = {
  1: [
    {
      id: 'li-l1-t3',
      title: 'Practice 3: Library Membership Registration (Numbers & Spelling)',
      instruction: 'Listen carefully to the spelling of names, postcodes, and dates. Write ONE WORD AND/OR A NUMBER.',
      audioScript: [
        { speaker: 'Librarian', text: 'Good morning! Welcome to Riverside Central Library. Would you like to register for a free card?' },
        { speaker: 'Applicant', text: 'Yes, please. My surname is Whitaker—that is W-H-I-T-A-K-E-R. First name is Hannah.' },
        { speaker: 'Librarian', text: 'Thank you, Hannah. What is your current postcode and street address?' },
        { speaker: 'Applicant', text: 'I live at 48 Maple Avenue. The postcode is SW14 8LP.' },
        { speaker: 'Librarian', text: 'Great. And your date of birth, please?' },
        { speaker: 'Applicant', text: 'It is the 19th of November, 1998. Oh, and how many books can I borrow at once?' },
        { speaker: 'Librarian', text: 'Standard members can borrow up to 12 books for three weeks, and late returns cost 25 pence per day.' },
      ],
      questions: [
        { id: 1, prompt: 'Applicant Surname: ___', type: 'fill', answer: 'Whitaker', hintVi: 'Nghe kỹ đánh vần W-H-I-T-A-K-E-R' },
        { id: 2, prompt: 'Address: 48 ___ Avenue', type: 'fill', answer: 'Maple', hintVi: 'Tên đường trước từ Avenue' },
        { id: 3, prompt: 'Postcode: ___', type: 'fill', answer: 'SW14 8LP', hintVi: 'Mã bưu điện gồm chữ và số' },
        { id: 4, prompt: 'Maximum books borrowed at once: ___', type: 'fill', answer: '12', hintVi: 'Số sách tối đa mượn 1 lần' },
        { id: 5, prompt: 'Late fee per day: ___ pence', type: 'fill', answer: '25', hintVi: 'Phí trả muộn mỗi ngày' },
      ],
    },
    {
      id: 'li-l1-t4',
      title: 'Homework: Gym Induction Booking (Distractor Alert!)',
      instruction: 'Watch out for self-corrections (distractors). Write ONE WORD AND/OR A NUMBER.',
      audioScript: [
        { speaker: 'Receptionist', text: 'ActiveLife Fitness, how can I help?' },
        { speaker: 'Caller', text: 'Hi, I just signed up online and want to book my free gym induction. Is Tuesday at 6 p.m. available?' },
        { speaker: 'Receptionist', text: 'Let me check... Tuesday evening is fully booked, I am afraid. We have Wednesday at 7:15 p.m., or Thursday at 5:30 p.m.' },
        { speaker: 'Caller', text: 'Wednesday at 7:15 sounds good. Actually, wait—I have a dentist appointment on Wednesday. Let’s make it Thursday at 5:30 p.m.' },
        { speaker: 'Receptionist', text: 'No problem! Thursday 5:30 p.m. with trainer Marcus. Can I take your mobile number?' },
        { speaker: 'Caller', text: 'Sure, it is 07700 900482. Should I bring a padlock for the lockers?' },
        { speaker: 'Receptionist', text: 'Yes, please bring a small padlock, a towel, and clean indoor trainers.' },
      ],
      questions: [
        { id: 1, prompt: 'Confirmed induction day: ___', type: 'fill', answer: 'Thursday', hintVi: 'Bẫy tự sửa: bỏ Thứ 3 và Thứ 4 → chọn Thứ 5' },
        { id: 2, prompt: 'Confirmed time: ___ p.m.', type: 'fill', answer: '5:30', hintVi: 'Giờ tương ứng với ngày Thứ 5' },
        { id: 3, prompt: 'Trainer name: ___', type: 'fill', answer: 'Marcus', hintVi: 'Tên huấn luyện viên' },
        { id: 4, prompt: 'Item needed for lockers: a small ___', type: 'fill', answer: 'padlock', hintVi: 'Ổ khóa nhỏ cho tủ đồ' },
      ],
    },
  ],
  2: [
    {
      id: 'li-l2-t3',
      title: 'Practice 3: Community Cooking Classes (Table Completion)',
      instruction: 'Complete the schedule table with ONE WORD AND/OR A NUMBER.',
      audioScript: [
        { speaker: 'Coordinator', text: 'Hello everyone! Here is our autumn timetable for community cooking workshops. On Mondays, Chef Elena teaches Italian Pasta Making. The fee is 35 dollars, and ingredients are included.' },
        { speaker: 'Coordinator', text: 'On Wednesdays, we have a Vegetarian Curry class led by Chef Priya. It focuses on fresh spices and costs 30 dollars. Please bring an apron and a reusable container to take leftovers home.' },
        { speaker: 'Coordinator', text: 'Finally, on Saturday mornings, we run a Beginner Baking session—making sourdough bread and muffins. It costs 42 dollars and is limited to 10 participants, so book early!' },
      ],
      questions: [
        { id: 1, prompt: 'Monday class topic: Italian ___ Making ($35)', type: 'fill', answer: 'Pasta', hintVi: 'Món ăn Ý dạy vào Thứ Hai' },
        { id: 2, prompt: 'Wednesday class fee: $___', type: 'fill', answer: '30', hintVi: 'Học phí lớp Cà ri chay' },
        { id: 3, prompt: 'Students should bring an apron and a reusable ___.', type: 'fill', answer: 'container', hintVi: 'Hộp đựng tái sử dụng mang đồ thừa về' },
        { id: 4, prompt: 'Saturday Baking maximum class size: ___ participants', type: 'fill', answer: '10', hintVi: 'Giới hạn số học viên tối đa' },
      ],
    },
    {
      id: 'li-l2-t4',
      title: 'Homework: Eco-Hotel Guest Information Note',
      instruction: 'Complete the hotel notes with ONE WORD AND/OR A NUMBER.',
      audioScript: [
        { speaker: 'Manager', text: 'Welcome to GreenLeaf Eco-Hotel! Before you head to your room, here are a few helpful details. Organic breakfast is served in the Garden Conservatory from 7:00 to 10:30 a.m.' },
        { speaker: 'Manager', text: 'We offer complimentary electric bicycles at the front desk; you simply leave a refundable deposit of 20 pounds. Guided forest walks depart every afternoon at 3:00 p.m. from the main terrace.' },
        { speaker: 'Manager', text: 'Finally, to save water, we only replace towels if you place them on the bathroom floor. Check-out time is 11:00 a.m., though late check-out can be arranged.' },
      ],
      questions: [
        { id: 1, prompt: 'Breakfast location: the ___ Conservatory', type: 'fill', answer: 'Garden', hintVi: 'Tên khu ăn sáng' },
        { id: 2, prompt: 'Refundable bicycle deposit: £___', type: 'fill', answer: '20', hintVi: 'Tiền đặt cọc xe đạp điện' },
        { id: 3, prompt: 'Guided forest walks start from the main ___.', type: 'fill', answer: 'terrace', hintVi: 'Điểm xuất phát đi bộ trong rừng' },
        { id: 4, prompt: 'Standard check-out time: ___ a.m.', type: 'fill', answer: '11:00', hintVi: 'Giờ trả phòng tiêu chuẩn' },
      ],
    },
  ],
  3: [
    {
      id: 'li-l3-t3',
      title: 'Practice 3: Student Radio Interview — Choosing a University Club',
      instruction: 'Choose the correct letter A, B, or C.',
      audioScript: [
        { speaker: 'Host', text: 'Today I am talking to Daniel about joining clubs in your first year. Daniel, why did you choose the Photography Society over the Drama Club?' },
        { speaker: 'Daniel', text: 'Well, I loved acting in high school, and Drama is actually free to join, whereas Photography charges a small lab fee. Still, Photography holds weekend outdoor trips, which was the best way for me to explore the city and make friends.' },
        { speaker: 'Host', text: 'What advice would you give to shy freshmen?' },
        { speaker: 'Daniel', text: 'Don’t sign up for five clubs at once—you will burn out before midterms. Pick just one hobby club and one academic group, and attend at least three meetings before deciding.' },
      ],
      questions: [
        {
          id: 1,
          prompt: 'Why did Daniel join the Photography Society instead of Drama?',
          type: 'choice',
          options: [
            'A. It was cheaper to join',
            'B. It offered weekend trips to explore and socialise',
            'C. He had no experience with acting',
          ],
          answer: 'B. It offered weekend trips to explore and socialise',
          hintVi: 'Drama miễn phí (bẫy A), nhưng anh chọn Photography vì các chuyến đi cuối tuần.',
        },
        {
          id: 2,
          prompt: 'What does Daniel warn new students against?',
          type: 'choice',
          options: [
            'A. Joining too many societies at the start',
            'B. Choosing an academic group too early',
            'C. Missing the first midterm exam',
          ],
          answer: 'A. Joining too many societies at the start',
          hintVi: '"Don’t sign up for five clubs at once—you will burn out."',
        },
      ],
    },
    {
      id: 'li-l3-t4',
      title: 'Homework: Museum Audio Guide Announcement (MCQ)',
      instruction: 'Choose the correct option A, B, or C.',
      audioScript: [
        { speaker: 'Curator', text: 'Welcome to the Maritime History Museum! Please note that the Viking Ship Gallery on the second floor is temporarily closed until Friday for lighting upgrades.' },
        { speaker: 'Curator', text: 'However, our special exhibition on Pacific Navigation is now open in the East Wing, and admission is included in your standard ticket. Free 20-minute highlight tours begin on the hour at the Information Desk.' },
        { speaker: 'Curator', text: 'Photography without flash is permitted in all permanent galleries, though filming is prohibited inside the special exhibition.' },
      ],
      questions: [
        {
          id: 1,
          prompt: 'Why is the Viking Ship Gallery closed?',
          type: 'choice',
          options: [
            'A. A ship is being moved to another museum',
            'B. New lighting is being installed',
            'C. The floor is being repainted',
          ],
          answer: 'B. New lighting is being installed',
          hintVi: '"for lighting upgrades" = lắp đặt/nâng cấp hệ thống đèn.',
        },
        {
          id: 2,
          prompt: 'What is the rule regarding cameras in the permanent galleries?',
          type: 'choice',
          options: [
            'A. All photography is banned',
            'B. Photos are allowed if the flash is turned off',
            'C. Visitors must pay an extra camera fee',
          ],
          answer: 'B. Photos are allowed if the flash is turned off',
          hintVi: '"Photography without flash is permitted."',
        },
      ],
    },
  ],
  4: [
    {
      id: 'li-l4-t3',
      title: 'Practice 3: Academic Discussion — Renewable Energy Project (Matching)',
      instruction: 'What is the students’ opinion of each energy source? Choose A (Too expensive), B (Location dependent), or C (Best for their presentation).',
      audioScript: [
        { speaker: 'Maya', text: 'We need to decide which renewable energy source to focus on for our 10-minute seminar. What about offshore wind?' },
        { speaker: 'Liam', text: 'Offshore wind generates huge amounts of power, and it is the fastest-growing sector in the UK. I think it has the clearest charts for our presentation.' },
        { speaker: 'Maya', text: 'Agreed! What about geothermal energy? I read Iceland uses it everywhere.' },
        { speaker: 'Liam', text: 'True, but it only works efficiently in regions with volcanic activity, so it really depends on geography.' },
        { speaker: 'Maya', text: 'And tidal power? That sounds futuristic.' },
        { speaker: 'Liam', text: 'It is predictable, yes, but building underwater turbines currently costs far too much compared with solar or wind.' },
      ],
      questions: [
        {
          id: 1,
          prompt: 'Offshore wind',
          type: 'choice',
          options: ['A. Too expensive', 'B. Location dependent', 'C. Best for their presentation'],
          answer: 'C. Best for their presentation',
          hintVi: 'Liam nói biểu đồ rõ nhất cho bài thuyết trình và Maya đồng ý.',
        },
        {
          id: 2,
          prompt: 'Geothermal energy',
          type: 'choice',
          options: ['A. Too expensive', 'B. Location dependent', 'C. Best for their presentation'],
          answer: 'B. Location dependent',
          hintVi: 'Chỉ hiệu quả ở vùng có hoạt động núi lửa (depends on geography).',
        },
        {
          id: 3,
          prompt: 'Tidal power',
          type: 'choice',
          options: ['A. Too expensive', 'B. Location dependent', 'C. Best for their presentation'],
          answer: 'A. Too expensive',
          hintVi: 'Xây tua-bin dưới nước hiện quá đắt (costs far too much).',
        },
      ],
    },
    {
      id: 'li-l4-t4',
      title: 'Homework: Book Club Recommendations (Matching)',
      instruction: 'Match each book with the reviewer’s main comment.',
      audioScript: [
        { speaker: 'Reviewer', text: 'This month we read three non-fiction books. First, "Atomic Habits" is packed with practical daily checklists—every beginner can apply it immediately.' },
        { speaker: 'Reviewer', text: 'Second, "Sapiens" covers thousands of years of human history. It is fascinating, though a few readers felt some chapters moved a bit too fast over complex events.' },
        { speaker: 'Reviewer', text: 'Finally, "Quiet" explores the strengths of introverts. Almost everyone praised its warm, empathetic storytelling and well-researched psychology studies.' },
      ],
      questions: [
        {
          id: 1,
          prompt: 'Atomic Habits',
          type: 'choice',
          options: ['A. Easy to apply in daily life', 'B. Covers too much too quickly', 'C. Praised for warm storytelling'],
          answer: 'A. Easy to apply in daily life',
          hintVi: '"packed with practical daily checklists—apply it immediately."',
        },
        {
          id: 2,
          prompt: 'Sapiens',
          type: 'choice',
          options: ['A. Easy to apply in daily life', 'B. Covers too much too quickly', 'C. Praised for warm storytelling'],
          answer: 'B. Covers too much too quickly',
          hintVi: '"some chapters moved a bit too fast over complex events."',
        },
        {
          id: 3,
          prompt: 'Quiet',
          type: 'choice',
          options: ['A. Easy to apply in daily life', 'B. Covers too much too quickly', 'C. Praised for warm storytelling'],
          answer: 'C. Praised for warm storytelling',
          hintVi: '"praised its warm, empathetic storytelling."',
        },
      ],
    },
  ],
  5: [
    {
      id: 'li-l5-t2',
      title: 'Practice 2: University Campus Orientation (Direction Prepositions)',
      instruction: 'Listen carefully to directional phrases (opposite, adjacent to, beyond, on the corner of) and choose the right location.',
      audioScript: [
        { speaker: 'Guide', text: 'Welcome to Oakwood University! We are standing at the Main Gate facing North along University Drive.' },
        { speaker: 'Guide', text: 'Directly opposite the Main Library on the left is the Student Union—that is where you pick up your ID card.' },
        { speaker: 'Guide', text: 'If you walk past the Library and turn right at the fountain, you will see the Science Block adjacent to the Botanical Gardens.' },
        { speaker: 'Guide', text: 'For sports lovers, the Indoor Pool is located at the far northeast corner of the campus, just beyond the tennis courts.' },
      ],
      questions: [
        {
          id: 1,
          prompt: 'Where is the Student Union located?',
          type: 'choice',
          options: ['A. Opposite the Main Library', 'B. Behind the Tennis Courts', 'C. Inside the Botanical Gardens'],
          answer: 'A. Opposite the Main Library',
          hintVi: '"Directly opposite the Main Library on the left."',
        },
        {
          id: 2,
          prompt: 'Which building is adjacent to (next to) the Botanical Gardens?',
          type: 'choice',
          options: ['A. Student Union', 'B. Science Block', 'C. Main Gate'],
          answer: 'B. Science Block',
          hintVi: '"adjacent to" = ngay sát bên cạnh.',
        },
        {
          id: 3,
          prompt: 'Where is the Indoor Pool situated?',
          type: 'choice',
          options: ['A. Southwest corner', 'B. Next to the Fountain', 'C. Northeast corner, beyond the tennis courts'],
          answer: 'C. Northeast corner, beyond the tennis courts',
          hintVi: '"far northeast corner ... just beyond the tennis courts."',
        },
      ],
    },
    {
      id: 'li-l5-t3',
      title: 'Homework: City Park Redevelopment Plan (Map Vocabulary)',
      instruction: 'Write ONE WORD from the audio for each park feature.',
      audioScript: [
        { speaker: 'Planner', text: 'Let me walk you through the new layout of Meadow Park. Entering from the South Gate, the old car park on your immediate right has been replaced with a wildflower meadow.' },
        { speaker: 'Planner', text: 'Continuing straight ahead toward the central lake, we are building a wooden café overlooking the water on the western bank.' },
        { speaker: 'Planner', text: 'Finally, the children’s playground has been relocated away from the busy road to a quiet, fenced area behind the rose garden in the north.' },
      ],
      questions: [
        { id: 1, prompt: 'The old car park is now a wildflower ___.', type: 'fill', answer: 'meadow', hintVi: 'Thay thế bãi đỗ xe cũ' },
        { id: 2, prompt: 'A wooden ___ will overlook the western bank of the lake.', type: 'fill', answer: 'cafe', hintVi: 'Quán cà phê gỗ nhìn ra hồ' },
        { id: 3, prompt: 'The children’s playground moved behind the ___ garden.', type: 'fill', answer: 'rose', hintVi: 'Phía sau vườn hoa hồng ở phía bắc' },
      ],
    },
  ],
  6: [
    {
      id: 'li-l6-t3',
      title: 'Practice 3: Mini-Lecture — How Bilingual Brains Work (Section 4)',
      instruction: 'Follow the lecture signposts (Firstly, Furthermore, In conclusion). Write ONE WORD ONLY.',
      audioScript: [
        { speaker: 'Lecturer', text: 'Good afternoon. Today’s linguistics lecture explores how speaking two languages reshapes the human brain. Firstly, contrary to mid-20th-century myths, raising bilingual children does not cause language confusion.' },
        { speaker: 'Lecturer', text: 'Instead, constantly switching between two vocabularies strengthens the prefrontal cortex—the region responsible for executive control, such as ignoring distractions and multitasking.' },
        { speaker: 'Lecturer', text: 'Furthermore, medical studies show that lifelong bilinguals tend to delay the symptoms of dementia by an average of four to five years compared with monolinguals.' },
        { speaker: 'Lecturer', text: 'In conclusion, even adults who begin learning a second language later in life gain measurable improvements in memory and mental flexibility.' },
      ],
      questions: [
        { id: 1, prompt: 'Early myths falsely claimed bilingualism caused language ___.', type: 'fill', answer: 'confusion', hintVi: 'Nghe sau signpost "Firstly, contrary to..."' },
        { id: 2, prompt: 'Switching languages exercises the prefrontal cortex, improving executive ___.', type: 'fill', answer: 'control', hintVi: 'Khả năng kiểm soát điều hành' },
        { id: 3, prompt: 'Lifelong bilingualism can delay symptoms of ___ by 4–5 years.', type: 'fill', answer: 'dementia', hintVi: 'Chứng sa sút trí tuệ' },
        { id: 4, prompt: 'Adult learners still boost memory and mental ___.', type: 'fill', answer: 'flexibility', hintVi: 'Sự linh hoạt về tinh thần' },
      ],
    },
    {
      id: 'li-l6-t4',
      title: 'Homework: Lecture — The Science of Habit Formation (Section 4)',
      instruction: 'Complete the lecture notes with ONE WORD ONLY.',
      audioScript: [
        { speaker: 'Lecturer', text: 'Welcome back to Psychology 101. How do habits become automatic? Researchers describe a three-step habit loop: cue, routine, and reward.' },
        { speaker: 'Lecturer', text: 'The cue is a trigger—such as a specific time of day or an emotional state—that tells your brain to enter automatic mode. The routine is the physical or mental action itself, and the reward is the satisfaction that teaches your brain to repeat the loop.' },
        { speaker: 'Lecturer', text: 'A common mistake is relying purely on willpower. Instead, designing your environment—like placing your English textbook on your pillow—dramatically reduces friction and makes good habits effortless.' },
      ],
      questions: [
        { id: 1, prompt: 'The three stages of a habit loop are cue, ___, and reward.', type: 'fill', answer: 'routine', hintVi: 'Bước thứ hai trong vòng lặp thói quen' },
        { id: 2, prompt: 'A cue acts as a ___ that puts the brain into automatic mode.', type: 'fill', answer: 'trigger', hintVi: 'Tác nhân kích hoạt' },
        { id: 3, prompt: 'Rather than relying only on ___, learners should adjust their environment.', type: 'fill', answer: 'willpower', hintVi: 'Ý chí' },
        { id: 4, prompt: 'Good environment design lowers ___ so habits become easier.', type: 'fill', answer: 'friction', hintVi: 'Lực cản / sự ngại bắt đầu' },
      ],
    },
  ],
};
