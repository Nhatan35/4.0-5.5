export interface IPASound {
  symbol: string;
  group: 'short-vowel' | 'long-vowel' | 'diphthong' | 'consonant';
  examples: string[];
  tipVi: string;
  commonMistakeVi?: string;
}

export const IPA_GROUPS: { id: IPASound['group']; label: string; descVi: string }[] = [
  { id: 'short-vowel', label: 'Nguyên âm ngắn (7)', descVi: 'Đọc ngắn, dứt khoát, thả lỏng cơ miệng' },
  { id: 'long-vowel', label: 'Nguyên âm dài (5)', descVi: 'Có dấu hai chấm (ː) — kéo dài hơi gấp đôi nguyên âm ngắn' },
  { id: 'diphthong', label: 'Nguyên âm đôi (8)', descVi: 'Trượt mượt từ âm đầu sang âm sau trong 1 nhịp hơi' },
  { id: 'consonant', label: 'Phụ âm trọng tâm (24)', descVi: 'Chú ý âm gió vô thanh và âm cuối (ending sounds)' },
];

export const IPA_SOUNDS: IPASound[] = [
  // Short vowels (7)
  { symbol: 'ɪ', group: 'short-vowel', examples: ['sit', 'ship', 'busy'], tipVi: 'Giữa âm "i" và "ê" ngắn, miệng thả lỏng.', commonMistakeVi: 'Hay đọc nhầm thành /iː/ khiến "ship" thành "sheep".' },
  { symbol: 'e', group: 'short-vowel', examples: ['bed', 'head', 'friend'], tipVi: 'Giống âm "e" tiếng Việt nhưng ngắn gọn hơn.' },
  { symbol: 'æ', group: 'short-vowel', examples: ['cat', 'bad', 'apple'], tipVi: 'Mở miệng rộng như sắp nói "a" nhưng phát âm nghiêng sang "e" (âm "e bẹt").', commonMistakeVi: 'Người Việt hay đọc thành "e" thường khiến "bad" giống "bed".' },
  { symbol: 'ʌ', group: 'short-vowel', examples: ['cup', 'love', 'money'], tipVi: 'Giống âm "ă" ngắn, dứt khoát từ giữa khoang miệng.' },
  { symbol: 'ɒ', group: 'short-vowel', examples: ['hot', 'stop', 'coffee'], tipVi: 'Mở miệng tròn, âm "o" ngắn gọn (giọng Anh-Anh; Anh-Mỹ mở rộng thành /ɑː/).' },
  { symbol: 'ʊ', group: 'short-vowel', examples: ['book', 'good', 'put'], tipVi: 'Giữa "u" và "ư" ngắn, môi chỉ hơi chu nhẹ.' },
  { symbol: 'ə', group: 'short-vowel', examples: ['about', 'teacher', 'sofa'], tipVi: 'Âm "ơ" rất nhẹ và lướt (Schwa) — âm xuất hiện nhiều nhất trong tiếng Anh!' },

  // Long vowels (5)
  { symbol: 'iː', group: 'long-vowel', examples: ['see', 'sheep', 'speak'], tipVi: 'Kéo khóe miệng sang hai bên như đang cười, kéo dài âm "i".' },
  { symbol: 'uː', group: 'long-vowel', examples: ['food', 'blue', 'school'], tipVi: 'Chu môi tròn nhỏ, kéo dài âm "u".' },
  { symbol: 'ɑː', group: 'long-vowel', examples: ['car', 'father', 'heart'], tipVi: 'Mở rộng hàm dưới, kéo dài âm "a" sâu trong họng.' },
  { symbol: 'ɔː', group: 'long-vowel', examples: ['more', 'water', 'talk'], tipVi: 'Tròn môi, kéo dài âm "o" sâu.' },
  { symbol: 'ɜː', group: 'long-vowel', examples: ['bird', 'work', 'learn'], tipVi: 'Âm "ơ" kéo dài, hơi cong đầu lưỡi nhẹ (đặc biệt rõ trong giọng Mỹ).' },

  // Diphthongs (8)
  { symbol: 'eɪ', group: 'diphthong', examples: ['day', 'make', 'rain'], tipVi: 'Trượt từ "ê" sang "i" (đừng đọc phẳng thành "ê").' },
  { symbol: 'aɪ', group: 'diphthong', examples: ['time', 'my', 'flight'], tipVi: 'Trượt từ "a" sang "i".' },
  { symbol: 'ɔɪ', group: 'diphthong', examples: ['boy', 'voice', 'choice'], tipVi: 'Trượt từ "o" sang "i".' },
  { symbol: 'aʊ', group: 'diphthong', examples: ['now', 'house', 'sound'], tipVi: 'Trượt từ "a" sang "u", khép tròn môi ở cuối.' },
  { symbol: 'əʊ', group: 'diphthong', examples: ['go', 'home', 'phone'], tipVi: 'Trượt từ "ơ/ô" sang "u" (tránh đọc cứng như "ô" tiếng Việt).' },
  { symbol: 'ɪə', group: 'diphthong', examples: ['here', 'near', 'idea'], tipVi: 'Trượt từ "i" ngắn sang "ơ".' },
  { symbol: 'eə', group: 'diphthong', examples: ['care', 'air', 'where'], tipVi: 'Trượt từ "e" sang "ơ".' },
  { symbol: 'ʊə', group: 'diphthong', examples: ['tour', 'pure', 'sure'], tipVi: 'Trượt từ "u" ngắn sang "ơ".' },

  // Consonants (24)
  { symbol: 'p', group: 'consonant', examples: ['pen', 'stop', 'happy'], tipVi: 'Âm bật vô thanh: mím 2 môi rồi bật hơi mạnh ra (cổ họng không rung).' },
  { symbol: 'b', group: 'consonant', examples: ['book', 'job', 'habit'], tipVi: 'Khẩu hình giống /p/ nhưng cổ họng rung mạnh (hữu thanh).' },
  { symbol: 't', group: 'consonant', examples: ['time', 'cat', 'water'], tipVi: 'Đầu lưỡi chạm lợi trên rồi bật hơi (vô thanh). Chú ý bật rõ âm /t/ ở cuối từ!' },
  { symbol: 'd', group: 'consonant', examples: ['day', 'good', 'need'], tipVi: 'Giống /t/ nhưng cổ họng rung.' },
  { symbol: 'k', group: 'consonant', examples: ['key', 'back', 'school'], tipVi: 'Cuống lưỡi chạm vòm mềm rồi bật hơi mạnh.' },
  { symbol: 'g', group: 'consonant', examples: ['go', 'big', 'green'], tipVi: 'Giống /k/ nhưng cổ họng rung.' },
  { symbol: 'f', group: 'consonant', examples: ['food', 'coffee', 'life'], tipVi: 'Răng trên chạm nhẹ môi dưới, thổi hơi ra.' },
  { symbol: 'v', group: 'consonant', examples: ['very', 'have', 'love'], tipVi: 'Răng trên chạm môi dưới giống /f/ nhưng rung cổ họng.' },
  { symbol: 'θ', group: 'consonant', examples: ['think', 'thank', 'both'], tipVi: 'Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ (vô thanh).', commonMistakeVi: 'Tuyệt đối không đọc thành chữ "th" tiếng Việt (đặt lưỡi sau răng)!' },
  { symbol: 'ð', group: 'consonant', examples: ['this', 'they', 'mother'], tipVi: 'Đầu lưỡi giữa 2 hàm răng giống /θ/ nhưng rung cổ họng (hữu thanh).' },
  { symbol: 's', group: 'consonant', examples: ['see', 'bus', 'nice'], tipVi: 'Xì hơi nhẹ qua khe răng (vô thanh). Cực quan trọng với số nhiều & ngôi 3 số ít!' },
  { symbol: 'z', group: 'consonant', examples: ['zoo', 'music', 'please'], tipVi: 'Giống /s/ nhưng rung cổ họng như tiếng ong vo ve.' },
  { symbol: 'ʃ', group: 'consonant', examples: ['she', 'shop', 'nation'], tipVi: 'Chu môi tròn, thổi hơi mạnh như ra hiệu "suỵt!".' },
  { symbol: 'ʒ', group: 'consonant', examples: ['vision', 'usually', 'measure'], tipVi: 'Chu môi giống /ʃ/ nhưng rung cổ họng.' },
  { symbol: 'tʃ', group: 'consonant', examples: ['chair', 'watch', 'future'], tipVi: 'Chu môi, bật dứt khoát âm "ch" có gió mạnh.' },
  { symbol: 'dʒ', group: 'consonant', examples: ['job', 'age', 'language'], tipVi: 'Chu môi bật giống /tʃ/ nhưng rung cổ họng.' },
  { symbol: 'h', group: 'consonant', examples: ['home', 'help', 'ahead'], tipVi: 'Thổi nhẹ luồng hơi từ cổ họng ra.' },
  { symbol: 'm', group: 'consonant', examples: ['make', 'time', 'summer'], tipVi: 'Mím hai môi, đẩy hơi rung qua mũi.' },
  { symbol: 'n', group: 'consonant', examples: ['name', 'sun', 'plan'], tipVi: 'Đầu lưỡi chạm lợi trên, hơi ra qua mũi.' },
  { symbol: 'ŋ', group: 'consonant', examples: ['sing', 'long', 'English'], tipVi: 'Âm "ng" cuối họng, không bật âm /g/ ở cuối từ "sing".' },
  { symbol: 'l', group: 'consonant', examples: ['like', 'feel', 'call'], tipVi: 'Đầu lưỡi chạm chân răng trên. Khi đứng cuối từ (dark L), uốn lưỡi lên chạm lợi trên!' },
  { symbol: 'r', group: 'consonant', examples: ['read', 'right', 'very'], tipVi: 'Cuộn nhẹ đầu lưỡi vào trong, KHÔNG chạm vào vòm miệng (khác chữ r rung tiếng Việt).' },
  { symbol: 'j', group: 'consonant', examples: ['yes', 'you', 'music'], tipVi: 'Giống âm "d/gi" lướt nhẹ (như "yét").' },
  { symbol: 'w', group: 'consonant', examples: ['we', 'work', 'water'], tipVi: 'Chu môi tròn như âm "u" rồi mở nhanh sang nguyên âm sau.' },
];
