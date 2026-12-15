// LacViet-MT project page content (story, samples, acknowledgements).
// Numbers come from the released dataset via ./lacvietStats.js (regenerate after each release).
import { LACVIET_STATS } from './lacvietStats';

export { LACVIET_STATS };

export const HF_URL = 'https://huggingface.co/datasets/HeyDunaX/LacViet-MT';
export const HF_DISCUSS_URL = 'https://huggingface.co/datasets/HeyDunaX/LacViet-MT/discussions';

export const FAMILY_LABELS = {
  Austroasiatic: { en: 'Austroasiatic', vi: 'Nam Á' },
  Austronesian: { en: 'Austronesian', vi: 'Nam Đảo' },
  'Kra-Dai': { en: 'Kra-Dai', vi: 'Thái – Kađai' },
  'Hmong-Mien': { en: 'Hmong-Mien', vi: 'H’Mông – Dao' },
  'Sino-Tibetan': { en: 'Sino-Tibetan', vi: 'Hán – Tạng' },
};

// Real rows from the released dataset (source in `note`).
export const LACVIET_SAMPLES = {
  'thai_yo-vi': [
    { src: 'Mò xốm pang; nang xốm tão', vi: 'Nồi xứng vung; nàng xứng chàng.', note: 'Proverb · Pangloss' },
    { src: 'Hày xặc xẫy nà cảy ứn máy', vi: 'Khóc mãi đến sang canh gà gáy ướt giấc', note: 'Song · Pangloss' },
  ],
  'tay-vi': [
    { src: 'Sle ún lườn ún bản hết chin', vi: 'Để ấm nhà ấm bản làm ăn', note: 'Sentence · Tày corpus' },
    { src: 'Lỉn đá cầu, lỉn trốn tìm, lỉn đánh quay', vi: 'Chơi đá cầu, chơi trốn tìm, chơi đánh quay', note: 'Sentence · Tày corpus' },
  ],
  'ede-vi': [
    { src: 'Tet kuall hôt bah chông knăng', vi: 'Chim kéc kêu từ ngọn cây knăng', note: 'Sentence · Ê-đê corpus' },
    { src: 'Mdei bhiâo', vi: 'Nghỉ chốc lát.', note: 'Phrase · Ê-đê corpus' },
  ],
  'hre-vi': [
    { src: 'Tama hlài oe dèh hnim baq.', vi: 'Ta-ma bèn đi về ở nhà cha mình.', note: 'Verse · Hrê Bible' },
  ],
  'muong-vi': [
    { src: 'ảng mãi', vi: 'nơi, chỗ có thể tỏ tình với các cô gái', note: 'Dictionary · Wiktionary' },
  ],
  'xodang-vi': [
    { src: 'chêm pơlêng kơneăng a hbo plêng', vi: 'Con chim én lượn trên trời', note: 'Example · Wiktionary' },
    { src: "ro tơniâ 'nâng na aki mê hơdruê", vi: 'Chị ấy hát hay lắm!', note: 'Example · Wiktionary' },
  ],
  'giarai-vi': [
    { src: 'ruă hơtai pran an mă đôč', vi: 'âm thầm chịu đựng đau khổ', note: 'Example · Wiktionary' },
  ],
  'nung-vi': [
    { src: 'mảy nhừng', vi: 'bánh gạo tẻ cuộn vỏ măng', note: 'Dictionary · Wiktionary' },
    { src: 'xình làng', vi: 'một điệu lượn của người Nùng Cháo Lạng Sơn', note: 'Dictionary · Wiktionary' },
  ],
  'khmer-vi': [
    { src: 'ផ្ទះកញ្ចក់', vi: 'nhà kính', note: 'Dictionary · Wiktionary', scriptClass: 'script-khmer' },
    { src: 'ចៀម', vi: 'con cừu', note: 'Dictionary · Wiktionary', scriptClass: 'script-khmer' },
  ],
  'thai_den-vi': [
    { src: 'ꪹꪄꪸꪣ', vi: 'kim (đồ dùng để khâu hay thêu)', note: 'Tai Viet script · Wiktionary', scriptClass: 'script-taiviet' },
    { src: 'ꪅꪺꪀ', vi: 'nòng nọc', note: 'Tai Viet script · Wiktionary', scriptClass: 'script-taiviet' },
  ],
  'cham_tay-vi': [{ src: 'guan masup', vi: 'buổi sáng', note: 'Dictionary · Wiktionary' }],
  'bru-vi': [{ src: 'anứh', vi: 'tiếp đãi rộng lượng', note: 'Dictionary · Wiktionary' }],
  'choro-vi': [{ src: 'jăr', vi: 'chất độc trên mũi tên', note: 'Dictionary · Wiktionary' }],
  'hmong_do-vi': [{ src: 'tsiz đeik', vi: 'mật gấu', note: 'Dictionary · Wiktionary' }],
};

export const ACKNOWLEDGEMENTS = [
  {
    who: { en: 'Native Tày teachers', vi: 'Các thầy cô người Tày' },
    what: {
      en: 'who wrote and checked the Tày sentences and proverbs with the author.',
      vi: 'đã cùng tác giả viết và rà soát các câu, tục ngữ tiếng Tày.',
    },
    url: 'https://huggingface.co/datasets/HeyDunaX/tay-vietnamese-nmt',
    license: 'CC BY-NC 4.0',
  },
  {
    who: { en: 'NIRVLab', vi: 'NIRVLab' },
    what: { en: 'for the Ê-đê – Vietnamese corpus.', vi: 'với kho ngữ liệu Ê-đê – Việt.' },
    url: 'https://huggingface.co/datasets/NIRVLab/rhade-vietnamese-mt',
    license: 'CC BY-NC 4.0',
  },
  {
    who: { en: 'Wiktionary tiếng Việt contributors', vi: 'Cộng đồng Wiktionary tiếng Việt' },
    what: {
      en: 'volunteers who have patiently written dictionary entries for dozens of ethnic languages.',
      vi: 'những tình nguyện viên đã kiên nhẫn soạn mục từ cho hàng chục ngôn ngữ dân tộc.',
    },
    url: 'https://vi.wiktionary.org/',
    license: 'CC BY-SA 4.0',
  },
  {
    who: { en: 'Pangloss Collection (LACITO, CNRS)', vi: 'Bộ sưu tập Pangloss (LACITO, CNRS)' },
    what: {
      en: 'and the Thái Yo speakers of Quỳ Châu, Nghệ An, whose proverbs and songs were recorded and transcribed.',
      vi: 'và những người Thái Yo ở Quỳ Châu, Nghệ An, những người đã để lại tục ngữ, bài hát được ghi âm và chép lại.',
    },
    url: 'https://pangloss.cnrs.fr/',
    license: 'CC BY-NC-SA 2.5',
  },
  {
    who: { en: 'Baq Thi and eBible.org', vi: 'Baq Thi và eBible.org' },
    what: {
      en: 'for the Hrê New Testament (2024), paired with the 1934 Vietnamese Bible.',
      vi: 'với bản Tân Ước tiếng Hrê (2024), ghép cùng Kinh Thánh tiếng Việt 1934.',
    },
    url: 'https://ebible.org/',
    license: 'CC BY-SA 4.0',
  },
  {
    who: { en: 'OHCHR and UDHR in Unicode', vi: 'OHCHR và dự án UDHR in Unicode' },
    what: {
      en: 'for the Universal Declaration of Human Rights in Khmer, H’Mông and Thái Đen.',
      vi: 'với Tuyên ngôn Quốc tế Nhân quyền bằng tiếng Khmer, H’Mông và Thái Đen.',
    },
    url: 'https://github.com/eric-muller/udhr',
    license: 'OHCHR',
  },
];

export const LACVIET_I18N = {
  en: {
    title: 'LacViet-MT',
    subtitle: 'Giving the languages of Vietnam a place in machine translation',
    ctaHf: 'Dataset on Hugging Face ↗',
    ctaHelp: 'Speak one of these languages?',

    storyHeading: 'The story',
    story1:
      'Vietnam has 54 ethnic groups. Besides Vietnamese, they speak dozens of languages: Tày and Nùng in the northern mountains, Ê-đê, Gia Rai and Xơ Đăng in the Central Highlands, Khmer in the Mekong Delta, Thái along the rivers of the northwest. Some have scripts of their own, older than the Latin alphabet in Vietnam.',
    story2:
      'Many of these languages are spoken by only a few thousand people. Their children go to school in Vietnamese, and translation apps have never heard of them. When the last speakers of a village grow old, the proverbs and songs go quiet with them.',
    story3:
      'LacViet-MT is named after the Lạc Việt, the ancient people of the Red River delta. It brings together what can be shared openly, such as proverbs, songs, dictionary entries, scripture and everyday sentences, and pairs each one with its Vietnamese meaning. It is a first step towards translation tools, spell-checkers and learning apps for languages that have had none.',
    quoteNote: 'A Thái Yo proverb from Quỳ Châu, Nghệ An, one of the lines in LacViet-MT.',
    quoteGloss: 'A pot finds its lid; a maiden finds her man.',

    numbersHeading: 'By the numbers',
    sPairs: 'translation pairs',
    sPairsSub: (s) => `${s.sentences.toLocaleString('en')} full sentences`,
    sLangs: 'languages of Vietnam',
    sLangsSub: 'each paired with Vietnamese',
    sFamilies: 'language families',
    sFamiliesSub: 'from Austroasiatic to Sino-Tibetan',
    sScripts: 'writing systems',
    sScriptsSub: 'Latin · Khmer · Tai Viet',
    langsHint: 'Tap a language to hear it in its own words.',
    pairsWord: 'pairs',
    nextSample: 'Next example',
    sampleEmpty: 'More examples in the dataset.',

    claimsHeading: 'What LacViet-MT brings',
    claims: [
      [
        'One open home for many languages.',
        'To our knowledge, one of the widest open translation datasets for the languages of Vietnam, from Tày and Ê-đê with tens of thousands of lines to languages like Ơ Đu and Rơ Măm with a few dozen words.',
      ],
      [
        'Collected, not generated.',
        'Every pair comes from people: teachers, translators, dictionary volunteers, storytellers. No line was written by AI.',
      ],
      ['Native scripts kept as they are.', 'Khmer and Tai Viet stay in their own letters, not romanised.'],
      ['Rights respected.', 'Every line keeps its source and licence. Material that is not ours to share stays out.'],
    ],

    callHeading: 'A call to native speakers',
    call1:
      'Everything here was gathered and checked by machines and one student. It certainly has mistakes, and it is missing your language, your village’s words, your grandmother’s proverbs.',
    call2:
      'If you speak, teach or love one of these languages, a single correction or one new sentence matters more than anything a computer can do. Your name will be credited in the next release.',
    callBtn: 'Leave a note on Hugging Face ↗',

    ackHeading: 'Thank you',
    ackIntro:
      'LacViet-MT stands on the work of many people who wrote these languages down long before this project existed.',
    footerBack: 'Back to portfolio',
  },
  vi: {
    title: 'LacViet-MT',
    subtitle: 'Đưa tiếng nói các dân tộc Việt Nam vào máy dịch',
    ctaHf: 'Dữ liệu trên Hugging Face ↗',
    ctaHelp: 'Bạn nói tiếng dân tộc?',

    storyHeading: 'Câu chuyện',
    story1:
      'Việt Nam có 54 dân tộc. Ngoài tiếng Việt, đồng bào nói hàng chục thứ tiếng khác: Tày, Nùng nơi núi rừng Việt Bắc; Ê-đê, Gia Rai, Xơ Đăng trên cao nguyên; Khmer ở miền Tây Nam Bộ; Thái dọc những dòng sông Tây Bắc. Có những dân tộc còn giữ chữ viết riêng, có tuổi đời lâu hơn cả chữ Quốc ngữ.',
    story2:
      'Nhiều thứ tiếng chỉ còn vài nghìn người nói. Con trẻ đến trường học bằng tiếng Việt, còn các ứng dụng dịch thì chưa từng biết đến những thứ tiếng ấy. Khi lớp người già trong bản không còn nữa, câu tục ngữ, lời hát cũng lặng dần theo.',
    story3:
      'LacViet-MT mang tên người Lạc Việt xưa của đồng bằng sông Hồng. Dự án gom lại những gì có thể chia sẻ công khai: tục ngữ, bài hát, mục từ điển, kinh sách, câu nói thường ngày. Mỗi câu được ghép với nghĩa tiếng Việt. Đây là bước đầu để có máy dịch, bộ soát chính tả và ứng dụng học tiếng cho những ngôn ngữ chưa từng có.',
    quoteNote: 'Tục ngữ Thái Yo ở Quỳ Châu, Nghệ An, một trong những câu có trong LacViet-MT.',
    quoteGloss: 'Nồi xứng vung; nàng xứng chàng.',

    numbersHeading: 'Những con số',
    sPairs: 'cặp câu song ngữ',
    sPairsSub: (s) => `${s.sentences.toLocaleString('vi')} câu hoàn chỉnh`,
    sLangs: 'ngôn ngữ ở Việt Nam',
    sLangsSub: 'mỗi thứ tiếng đều ghép với tiếng Việt',
    sFamilies: 'ngữ hệ',
    sFamiliesSub: 'từ Nam Á đến Hán – Tạng',
    sScripts: 'hệ chữ viết',
    sScriptsSub: 'Latinh · Khmer · Thái (Tai Viet)',
    langsHint: 'Chạm vào một thứ tiếng để nghe nó nói bằng chính lời mình.',
    pairsWord: 'cặp',
    nextSample: 'Mẫu khác',
    sampleEmpty: 'Còn nhiều câu khác trong bộ dữ liệu.',

    claimsHeading: 'LacViet-MT mang lại gì',
    claims: [
      [
        'Một mái nhà chung cho nhiều thứ tiếng.',
        'Theo hiểu biết của chúng tôi, đây là một trong những bộ dữ liệu dịch mở bao phủ nhiều ngôn ngữ Việt Nam nhất: từ Tày, Ê-đê với hàng chục nghìn câu, đến Ơ Đu, Rơ Măm chỉ vài chục từ.',
      ],
      [
        'Sưu tầm, không sinh ra.',
        'Mỗi cặp câu đều đến từ con người: thầy cô, dịch giả, người soạn từ điển, người kể chuyện. Không câu nào do AI viết.',
      ],
      ['Giữ nguyên chữ viết bản địa.', 'Chữ Khmer và chữ Thái (Tai Viet) được giữ đúng mặt chữ, không phiên âm Latinh.'],
      ['Tôn trọng bản quyền.', 'Mỗi dòng đều ghi rõ nguồn và giấy phép. Những gì không được phép chia sẻ thì không đưa vào.'],
    ],

    callHeading: 'Lời mời gửi người bản ngữ',
    call1:
      'Mọi thứ ở đây được gom và kiểm tra bằng máy và sức của một sinh viên. Chắc chắn còn sai sót, và còn thiếu tiếng của bạn, từ ngữ của bản bạn, câu tục ngữ của bà bạn.',
    call2:
      'Nếu bạn nói, dạy hay yêu một trong những thứ tiếng này, một chỗ sửa hay một câu mới cũng quý hơn mọi thứ máy móc làm được. Tên bạn sẽ được ghi nhận ở bản phát hành sau.',
    callBtn: 'Để lại lời nhắn trên Hugging Face ↗',

    ackHeading: 'Lời tri ân',
    ackIntro:
      'LacViet-MT được dựng lên trên công sức của rất nhiều người đã ghi chép những thứ tiếng này từ trước khi dự án ra đời.',
    footerBack: 'Quay lại trang cá nhân',
  },
};
