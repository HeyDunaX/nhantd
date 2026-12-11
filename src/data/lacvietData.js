export const LACVIET_SUBSETS = [
  {
    id: 'cham_latin-vi',
    index: '01',
    hueVar: 'var(--hue-1)',
    name: 'Chăm (Latin / Rumi)',
    family: 'austronesian',
    familyLabel: { en: 'Austronesian', vi: 'Nam Đảo' },
    iso: 'cjm',
    script: 'Latin (Rumi)',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'South Central Coast (Ninh Thuận, Bình Thuận)', vi: 'Duyên hải Nam Trung Bộ (Ninh Thuận, Bình Thuận)' },
    license: 'CC-BY-4.0',
    licenseTier: 'open_commercial',
    train: 25556,
    val: 2332,
    test: 2429,
    total: 30317,
    summary: {
      en: 'Synchronized cross-script split with Akhar Thrah; combines Eastern Chăm dictionary glosses and illustrative examples.',
      vi: 'Chia tập đồng bộ với chữ Chăm Akhar Thrah; kết hợp từ điển Chăm Đông và các câu ví dụ minh họa.',
    },
    samples: [
      {
        src: 'paran raglai nan sa paran takik dalam aia Biet Nam',
        vi: 'dân tộc Raglai là một dân tộc thiểu số trong nước Việt Nam',
        note: 'Lexicon example · CC-BY-4.0',
      },
      {
        src: 'kuhria pathaoh rup lac nao raweng mik wa jang nao o hu',
        vi: 'tính thu xếp công việc để đi thăm bà con cũng đi không được',
        note: 'Sentence example · CC-BY-4.0',
      },
    ],
  },
  {
    id: 'cham_akhar-vi',
    index: '02',
    hueVar: 'var(--hue-2)',
    name: 'Chăm (Akhar Thrah)',
    family: 'austronesian',
    familyLabel: { en: 'Austronesian', vi: 'Nam Đảo' },
    iso: 'cjm',
    script: 'Akhar Thrah (Non-Latin)',
    scriptClass: 'script-cham',
    nonLatin: true,
    region: { en: 'South Central Coast (Ninh Thuận, Bình Thuận)', vi: 'Duyên hải Nam Trung Bộ (Ninh Thuận, Bình Thuận)' },
    license: 'CC-BY-4.0',
    licenseTier: 'open_commercial',
    train: 20330,
    val: 2254,
    test: 2420,
    total: 25004,
    summary: {
      en: 'Traditional Brahmic-derived Chăm script preserved in full Unicode without lossy Romanization, enabling cross-script NMT.',
      vi: 'Chữ Chăm cổ truyền thống Akhar Thrah được bảo toàn nguyên vẹn trong chuẩn Unicode, không làm mất nét chữ gốc.',
    },
    samples: [
      {
        src: 'ꨋꩇ ꨨꨟꨭꩩ ꨤꨪꨠ ꨚꨵꨭꩍ ꨚꨎꨰꩍ',
        vi: 'làm ruộng 50 giạ giống',
        note: 'Akhar Thrah Unicode · CC-BY-4.0',
      },
      {
        src: 'ꨝꩆ ꨘꩆ ꨚꨆꨪ ꨚꨆꨮꩃ ꨝꨳꩀ',
        vi: 'thằng đó phách lối thật!',
        note: 'Akhar Thrah Unicode · CC-BY-4.0',
      },
    ],
  },
  {
    id: 'tay-vi',
    index: '03',
    hueVar: 'var(--hue-3)',
    name: 'Tày',
    family: 'kra-dai',
    familyLabel: { en: 'Kra-Dai', vi: 'Thái–Kađai' },
    iso: 'tyz',
    script: 'Latin',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Northeast Highlands (Việt Bắc)', vi: 'Đông Bắc (Việt Bắc)' },
    license: 'CC-BY-NC-4.0',
    licenseTier: 'open_noncommercial',
    train: 13851,
    val: 2013,
    test: 2422,
    total: 18286,
    summary: {
      en: 'Compiled with native Tày teachers, blending everyday conversation, traditional folk proverbs, and dictionary entries.',
      vi: 'Thu thập cùng các thầy cô bản ngữ Tày, kết hợp câu giao tiếp đời thường, tục ngữ dân gian và mục từ điển.',
    },
    samples: [
      {
        src: 'Lỉn đá cầu, lỉn trốn tìm, lỉn đánh quay',
        vi: 'Chơi đá cầu, chơi trốn tìm, chơi đánh quay',
        note: 'Everyday sentence · CC-BY-NC-4.0',
      },
      {
        src: 'Cần chìm lông, bấu ai hăn',
        vi: 'Người nhổ lông, không ai thấy',
        note: 'Folk proverb · CC-BY-NC-4.0',
      },
    ],
  },
  {
    id: 'ede-vi',
    index: '04',
    hueVar: 'var(--hue-4)',
    name: 'Ê-đê (Rhade)',
    family: 'austronesian',
    familyLabel: { en: 'Austronesian', vi: 'Nam Đảo' },
    iso: 'rad',
    script: 'Latin',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Central Highlands (Đắk Lắk)', vi: 'Tây Nguyên (Đắk Lắk)' },
    license: 'CC-BY-NC-4.0',
    licenseTier: 'open_noncommercial',
    train: 13051,
    val: 903,
    test: 972,
    total: 14926,
    summary: {
      en: 'Rich sentence-level parallel data (~71% full sentences) from NIRVLab preserving upstream evaluation splits cleanly.',
      vi: 'Dữ liệu cấp độ câu phong phú (~71% câu hoàn chỉnh) từ NIRVLab, bảo toàn chuẩn các tập đánh giá gốc.',
    },
    samples: [
      {
        src: 'Tet kuall hôt bah chông knăng',
        vi: 'Chim kéc kêu từ ngọn cây knăng',
        note: 'Nature sentence · CC-BY-NC-4.0',
      },
      {
        src: 'Grăp čô mâo klei čang hmăng anei hlăm Krist bi doh ñu pô msĕ si Krist pô jing doh.',
        vi: 'Ai có niềm hi vọng như vậy nơi Ngài thì phải giữ mình thanh sạch, như Ngài là thanh sạch.',
        note: 'Full sentence · CC-BY-NC-4.0',
      },
    ],
  },
  {
    id: 'hre-vi',
    index: '05',
    hueVar: 'var(--hue-5)',
    name: 'Hrê',
    family: 'austroasiatic',
    familyLabel: { en: 'Austroasiatic', vi: 'Nam Á' },
    iso: 'hre',
    script: 'Latin',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Central Vietnam (Quảng Ngãi)', vi: 'Miền Trung (Quảng Ngãi)' },
    license: 'CC-BY-SA-4.0',
    licenseTier: 'open_commercial',
    train: 10198,
    val: 1422,
    test: 1692,
    total: 13312,
    summary: {
      en: 'High-integrity full-sentence corpus (99.7% sentences) aligned by book and verse from open CC-BY-SA texts.',
      vi: 'Tập câu hoàn chỉnh độ nhất quán cao (99,7% là câu đầy đủ), gióng hàng chặt chẽ theo chương mục từ nguồn CC-BY-SA.',
    },
    samples: [
      {
        src: 'Kan qngah xam kan clam wìa ka jah taqmùt ka dabau?',
        vi: 'Sự sáng với sự tối có thông đồng nhau được chăng?',
        note: 'Book-aligned sentence · CC-BY-SA-4.0',
      },
    ],
  },
  {
    id: 'khmer-vi',
    index: '06',
    hueVar: 'var(--hue-6)',
    name: 'Khmer',
    family: 'austroasiatic',
    familyLabel: { en: 'Austroasiatic', vi: 'Nam Á' },
    iso: 'khm',
    script: 'Khmer (Non-Latin)',
    scriptClass: 'script-khmer',
    nonLatin: true,
    region: { en: 'KH-Standard (Mekong Southern Khmer in reproducible_only/)', vi: 'Chuẩn KH-Standard (Khmer Nam Bộ ở reproducible_only/)' },
    license: 'CC-BY / SA / UDHR',
    licenseTier: 'open_commercial',
    train: 0,
    val: 0,
    test: 303,
    total: 303,
    summary: {
      en: 'Zero-shot evaluation set combining Wikimedia, Tatoeba, and UDHR; Southern Vietnamese Khmer news is tracked via SHA-256 scripts.',
      vi: 'Tập đánh giá zero-shot kết hợp Wikimedia, Tatoeba và UDHR; tin tức Khmer Nam Bộ được lưu riêng qua script tái lập SHA-256.',
    },
    samples: [
      {
        src: 'រីករាយ​ណាស់​ដែល​បាន​ជួប​អ្នក ។',
        vi: 'Hân hạnh được gặp bạn.',
        note: 'Tatoeba · CC-BY-2.0-FR',
      },
      {
        src: 'នឹង​មាន​ជុបលៀង​ពេល​ធ្វើការ​រួច ។',
        vi: 'Sẽ có một buổi tiệc khi hết giờ làm việc.',
        note: 'Tatoeba · CC-BY-2.0-FR',
      },
    ],
  },
  {
    id: 'hmong-vi',
    index: '07',
    hueVar: 'var(--hue-8)',
    name: "H'Mông",
    family: 'hmong-mien',
    familyLabel: { en: 'Hmong-Mien', vi: "H'Mông–Dao" },
    iso: 'hnj',
    script: 'Latin (Chuanqiandian)',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Northern Highlands / SEA Hmong', vi: 'Miền núi phía Bắc / H’Mông' },
    license: 'Unicode-UDHR-Public',
    licenseTier: 'open_commercial',
    train: 0,
    val: 0,
    test: 63,
    total: 63,
    summary: {
      en: 'Civic/legal UDHR evaluation benchmark in Chuanqiandian Romanized orthography. Open call for Vietnamese H’Mông (VN-1961) collaborators.',
      vi: 'Tập chuẩn đánh giá UDHR theo chính tả Latinh. Rất mong đón nhận cộng tác viên bổ sung tiếng H’Mông Việt Nam (VN-1961).',
    },
    samples: [
      {
        src: 'Lenx lenx muax ndos xangd sheuf ged jait baod fuf, guas caob drous zhangd dlot rel tab buad zhuak nad.',
        vi: 'Mọi người đều được pháp luật bảo vệ chống lại những hành vi can thiệp hoặc xâm phạm như vậy.',
        note: 'Unicode UDHR · Public',
      },
    ],
  },
  {
    id: 'thai_den-vi',
    index: '08',
    hueVar: 'var(--hue-7)',
    name: 'Thái Đen (Tai Dam)',
    family: 'kra-dai',
    familyLabel: { en: 'Kra-Dai', vi: 'Thái–Kađai' },
    iso: 'blt',
    script: 'Tai Viet (Non-Latin)',
    scriptClass: 'script-taiviet',
    nonLatin: true,
    region: { en: 'Northwest Vietnam (Sơn La, Điện Biên)', vi: 'Tây Bắc (Sơn La, Điện Biên)' },
    license: 'Unicode-UDHR-Public',
    licenseTier: 'open_commercial',
    train: 0,
    val: 0,
    test: 52,
    total: 52,
    summary: {
      en: 'Traditional Tai Viet script preserved in full Unicode as a rare non-Latin zero-shot evaluation benchmark.',
      vi: 'Chữ Thái Đen truyền thống (Tai Viet) được bảo toàn nguyên bản trong chuẩn Unicode làm tập đánh giá zero-shot quý giá.',
    },
    samples: [
      {
        src: 'ꪋꪴ ꫛ ꪝꪮꪣ ꪣꪲ ꪁꪫꪸꪙ ꪼꪒ ꪹꪄꪱ ꪹꪤꪸꪒ ꪕꪮꪥ ꪶꪢꪒ ꪹꪤꪸꪒ ꪀꪲꪙ ꪘꪰꪉ ꪀꪺꪉ ꪙꪾ ꪒꪲꪙ ꪚꪱꪙ ꪹꪣꪉ ꪹꪊꪱ ꪼꪒ ꪹꪋꪷꪉ ꪝꪸꪉ.',
        vi: 'Mọi người đều có quyền được hưởng các dịch vụ công cộng của đất nước mình một cách bình đẳng.',
        note: 'Tai Viet Unicode · UDHR',
      },
    ],
  },
];

export const MULTIWAY_UDHR = [
  {
    label: 'Article 15',
    vi: 'Mọi người đều có quyền nhập quốc tịch của một nước nào đó.',
    khmer: 'មនុស្សគ្រប់រូប មានសិទ្ធិទទួលបានសញ្ជាតិមួយ។',
    hmong: '(lb) Cuat lenx cuat dol muax ndos xangd sheuf gox jix.',
    thai_den: 'ꪋꪴ ꫛ ꪝꪮꪣ ꪼꪒ ꪣꪲ ꪁꪫꪸꪙ ꪹꪑꪷꪚ ꪹꪄꪱ ꪀꪺꪀ ꪕꪲꪀ ꪹꪣꪉ ꫜ ꪹꪣꪉ ꪻꪒ ꪽ.',
  },
  {
    label: 'Article 16',
    vi: 'Việc kết hôn chỉ được tiến hành khi có sự đồng ý hoàn toàn và tự nguyện của cả hai bên.',
    khmer: 'អាពាហ៍ពិពាហ៍នឹងអាចប្រព្រឹត្ដទៅបាន លុះត្រាតែមានការព្រមព្រៀងដោយសេរី និងពេញលេញពីអនាគតប្ដីប្រពន្ធ។',
    hmong: '(Aob) Zhos muax das dob ncaik box yeus aob fangb youx shab tab buad zil deb njoux, nit zhund uat chongb uat gol.',
    thai_den: 'ꪫꪸꪀ ꪹꪮꪱ ꪠꪺ ꪹꪮꪱ ꪣꪸ ꪼꪒ ꪹꪕꪸꪉ ꪎꪮꪉ ꪠꪱꪥ ꪣꪰꪀ ꪵꪣꪙ ꪶꪎꪣ ꪻꪊ ꪹꪮꪱ ꪀꪽ.',
  },
];

export const QUIZ_ROUNDS = [
  {
    prompt: 'ꨋꩇ ꨨꨟꨭꩩ ꨤꨪꨠ ꨚꨵꨭꩍ ꨚꨎꨰꩍ',
    scriptClass: 'script-cham',
    meaning: '“làm ruộng 50 giạ giống”',
    answer: 'cham_akhar',
    options: [
      { id: 'cham_akhar', label: 'Chăm (Akhar Thrah)' },
      { id: 'thai_den', label: 'Thái Đen (Tai Viet)' },
      { id: 'khmer', label: 'Khmer' },
      { id: 'tay', label: 'Tày' },
    ],
    fact: {
      en: 'This is Akhar Thrah — the ancient Brahmic-derived script of the Chăm people in Ninh Thuận & Bình Thuận, preserved in Unicode.',
      vi: 'Đây là chữ Akhar Thrah — hệ chữ cổ truyền của đồng bào Chăm tại Ninh Thuận & Bình Thuận, được lưu giữ nguyên vẹn trong chuẩn Unicode.',
    },
  },
  {
    prompt: 'Lỉn đá cầu, lỉn trốn tìm, lỉn đánh quay',
    scriptClass: '',
    meaning: '“Chơi đá cầu, chơi trốn tìm, chơi đánh quay”',
    answer: 'tay',
    options: [
      { id: 'ede', label: 'Ê-đê (Rhade)' },
      { id: 'tay', label: 'Tày (Việt Bắc)' },
      { id: 'hre', label: 'Hrê' },
      { id: 'hmong', label: "H'Mông" },
    ],
    fact: {
      en: 'In Tày (Kra-Dai family, Northeast Vietnam), “lỉn” means “to play”. This sentence comes from data compiled with native Tày teachers.',
      vi: 'Trong tiếng Tày (ngữ hệ Thái–Kađai, Việt Bắc), “lỉn” có nghĩa là “chơi”. Câu này nằm trong tập dữ liệu thu thập cùng giáo viên bản ngữ Tày.',
    },
  },
  {
    prompt: 'ꪋꪴ ꫛ ꪝꪮꪣ ꪣꪲ ꪁꪫꪸꪙ ꪼꪒ ꪹꪄꪱ ꪹꪤꪸꪒ ꪕꪮꪥ...',
    scriptClass: 'script-taiviet',
    meaning: '“Mọi người đều có quyền được hưởng các dịch vụ công cộng...”',
    answer: 'thai_den',
    options: [
      { id: 'khmer', label: 'Khmer' },
      { id: 'cham_akhar', label: 'Chăm (Akhar Thrah)' },
      { id: 'thai_den', label: 'Thái Đen (Tai Viet)' },
      { id: 'hre', label: 'Hrê' },
    ],
    fact: {
      en: 'Tai Viet (Chữ Thái cổ) is the living script of the Thái Đen (Tai Dam) community in Sơn La & Điện Biên, Northwest Vietnam.',
      vi: 'Chữ Thái Việt (Tai Viet) là hệ chữ truyền thống của đồng bào Thái Đen vùng Sơn La, Điện Biên (Tây Bắc Việt Nam).',
    },
  },
  {
    prompt: 'Tet kuall hôt bah chông knăng',
    scriptClass: '',
    meaning: '“Chim kéc kêu từ ngọn cây knăng”',
    answer: 'ede',
    options: [
      { id: 'ede', label: 'Ê-đê (Rhade)' },
      { id: 'tay', label: 'Tày' },
      { id: 'hmong', label: "H'Mông" },
      { id: 'cham_latin', label: 'Chăm (Latin)' },
    ],
    fact: {
      en: 'Ê-đê (Rhade) belongs to the Austronesian family in Vietnam’s Central Highlands (Đắk Lắk), famous for its epic Dam San oral poetry.',
      vi: 'Tiếng Ê-đê thuộc ngữ hệ Nam Đảo tại Tây Nguyên (Đắk Lắk), gắn liền với kho tàng sử thi Đam Săn và không gian văn hóa cồng chiêng.',
    },
  },
  {
    prompt: 'រីករាយ​ណាស់​ដែល​បាន​ជួប​អ្នក ។',
    scriptClass: 'script-khmer',
    meaning: '“Hân hạnh được gặp bạn.”',
    answer: 'khmer',
    options: [
      { id: 'thai_den', label: 'Thái Đen (Tai Viet)' },
      { id: 'khmer', label: 'Khmer' },
      { id: 'cham_akhar', label: 'Chăm (Akhar Thrah)' },
      { id: 'ede', label: 'Ê-đê' },
    ],
    fact: {
      en: 'Khmer (Austroasiatic family) uses the Khmer abugida script; LacViet-MT includes open zero-shot Khmer evaluation plus reproducible-only Southern Khmer news.',
      vi: 'Tiếng Khmer thuộc ngữ hệ Nam Á với hệ chữ Khmer riêng biệt; LacViet-MT cung cấp tập đánh giá mở và script tái lập báo chí Khmer Nam Bộ.',
    },
  },
];

export const OPEN_UPSTREAM_SOURCES = [
  {
    creator: 'DiepLuu',
    repo: 'DiepLuu/cham-viet-dictionary',
    url: 'https://huggingface.co/datasets/DiepLuu/cham-viet-dictionary',
    subsets: 'cham_latin-vi, cham_akhar-vi',
    license: 'CC-BY-4.0',
    tier: 'open_commercial',
    pairs: '55,321',
    thanks: {
      en: 'Curating and openly sharing the Eastern Chăm–Vietnamese dictionary preserving both Rumi Latin and Akhar Thrah scripts.',
      vi: 'Biên soạn và chia sẻ công khai từ điển Chăm Đông–Việt giữ trọn vẹn cả chữ Latinh Rumi lẫn chữ cổ Akhar Thrah.',
    },
  },
  {
    creator: 'HeyDunaX / Nhan D. Tran & Native Tày Teachers',
    repo: 'HeyDunaX/tay-vietnamese-nmt',
    url: 'https://huggingface.co/datasets/HeyDunaX/tay-vietnamese-nmt',
    subsets: 'tay-vi',
    license: 'CC-BY-NC-4.0',
    tier: 'open_noncommercial',
    pairs: '18,286',
    thanks: {
      en: 'Native Tày educators and collaborators who patiently taught, translated, and verified everyday Tày sentences & proverbs.',
      vi: 'Các thầy cô bản ngữ Tày và cộng sự đã kiên nhẫn giảng dạy, biên dịch và hiệu đính câu giao tiếp, tục ngữ tiếng Tày.',
    },
  },
  {
    creator: 'NIRVLab Research Group',
    repo: 'NIRVLab/rhade-vietnamese-mt',
    url: 'https://huggingface.co/datasets/NIRVLab/rhade-vietnamese-mt',
    subsets: 'ede-vi',
    license: 'CC-BY-NC-4.0',
    tier: 'open_noncommercial',
    pairs: '14,926',
    thanks: {
      en: 'Pioneering open Ê-đê (Rhade)–Vietnamese parallel translation data with clean train/validation/test splits.',
      vi: 'Tiên phong công bố kho song ngữ Ê-đê–Việt với các tập huấn luyện/đánh giá rõ ràng cho cộng đồng nghiên cứu.',
    },
  },
  {
    creator: 'eBible.org & Hrê Translators',
    repo: 'Hrê Baq Thi 2024 & Vietnamese 1934',
    url: 'https://ebible.org/Scriptures/hrebt_usfm.zip',
    subsets: 'hre-vi',
    license: 'CC-BY-SA-4.0',
    tier: 'open_commercial',
    pairs: '13,312',
    thanks: {
      en: 'Publishing openly licensed Hrê parallel USFM texts enabling clean book- and verse-level alignment.',
      vi: 'Phát hành bản dịch tiếng Hrê theo giấy phép mở CC-BY-SA-4.0 giúp gióng hàng chính xác từng câu văn.',
    },
  },
  {
    creator: 'OPUS / University of Helsinki (Wikimedia & Tatoeba)',
    repo: 'OPUS Wikimedia & Tatoeba km-vi',
    url: 'https://opus.nlpl.eu/',
    subsets: 'khmer-vi',
    license: 'CC-BY-SA-3.0 / CC-BY-2.0-FR',
    tier: 'open_commercial',
    pairs: '238',
    thanks: {
      en: 'Maintaining decades of open multilingual parallel archives and volunteer Tatoeba/Wikimedia translations.',
      vi: 'Duy trì hạ tầng dữ liệu song ngữ mở OPUS cùng cộng đồng tình nguyện viên Wikimedia & Tatoeba.',
    },
  },
  {
    creator: 'Unicode Consortium & UDHR Translators',
    repo: 'unicode-org/udhr',
    url: 'https://github.com/unicode-org/udhr',
    subsets: 'khmer-vi, hmong-vi, thai_den-vi, multiway_eval',
    license: 'Unicode-UDHR-Public',
    tier: 'open_commercial',
    pairs: '180 (+44 4-way)',
    thanks: {
      en: 'Preserving Universal Declaration of Human Rights translations in Khmer, H’Mông, and traditional Tai Viet Unicode.',
      vi: 'Lưu giữ bản dịch Tuyên ngôn Quốc tế Nhân quyền bằng chữ Khmer, H’Mông và chữ Thái Việt chuẩn Unicode.',
    },
  },
];

export const ECOSYSTEM_REPRO_SOURCES = [
  {
    name: 'NgThTy',
    repo: 'NgThTy/bahnar-vietnamese-parallel-sentence-retrieval',
    detail: 'Bahnar–Vietnamese parallel corpus & lexicon (MIT)',
  },
  {
    name: 'cuong06',
    repo: 'cuong06/Bahnar_Vietnamese',
    detail: 'Bahnar–Vietnamese human validation & test splits (CC-BY-NC-4.0)',
  },
  {
    name: 'nhatkhangdtp (EAAI-24)',
    repo: 'nhatkhangdtp/EAAI24-viet-bahnar-sentences-aligned',
    detail: 'EAAI-24 Bình Định Bahnar–Vietnamese parallel corpus',
  },
  {
    name: 'FiveC',
    repo: 'FiveC/bahnaric_vietnamese',
    detail: 'Bahnaric–Vietnamese parallel dataset (reproducible_only)',
  },
  {
    name: 'LKAusagi',
    repo: 'LKAusagi/VietMuong',
    detail: 'Mường–Vietnamese sentence & word pairs (reproducible_only)',
  },
  {
    name: '21uyennt',
    repo: '21uyennt/jarai_vie_bible',
    detail: 'Jarai (Gia Rai)–Vietnamese parallel corpus (reproducible_only)',
  },
  {
    name: 'Wycliffe / eBible Translators',
    repo: 'ebible_restricted (Bru, Mnông, Pacoh, Thái Đen, Hrê)',
    detail: 'Restricted USFM scriptures respected via SHA-256 local scripts only',
  },
  {
    name: 'TTXVN (Báo Tin Tức)',
    repo: 'km-dantocmiennui.baotintuc.vn',
    detail: 'Southern Vietnamese Khmer news articles (reproducible_only, never redistributed)',
  },
  {
    name: 'VOV4 (Đài Tiếng nói Việt Nam)',
    repo: 'vov4.vov.vn (9 Ethnic Channels)',
    detail: 'Tày-Nùng, Dao, Mông, Bahnar, Ê-đê, Jarai, K’Ho, Mnông, Xơ Đăng headings (reproducible_only)',
  },
  {
    name: 'OPUS (TED2020, QED, KDE4, GNOME)',
    repo: 'OPUS Restricted / Copyleft km-vi',
    detail: 'Educational talks & localization sets tracked strictly via reproduction manifest',
  },
];

export const CODE_SNIPPETS = {
  multilingual: `from datasets import load_dataset

# Default multilingual subset (7 open languages, 8 subsets, 102,263 pairs)
ds = load_dataset("HeyDunaX/LacViet-MT")

# Full sentences only for BLEU / chrF evaluation
test_sent = ds["test"].filter(lambda x: x["unit_type"] == "sentence")`,
  commercial: `from datasets import load_dataset

# Commercial-compatible open subset only (69,051 pairs)
# Licenses: CC-BY-4.0, CC-BY-SA-4.0/3.0, CC-BY-2.0-FR, Unicode-UDHR-Public
ds = load_dataset("HeyDunaX/LacViet-MT")
ds_comm = ds.filter(lambda x: x["license_tier"] == "open_commercial")`,
  bilingual: `from datasets import load_dataset

# Clean individual bilingual configs
ds_tay = load_dataset("HeyDunaX/LacViet-MT", "tay-vi")
ds_ede = load_dataset("HeyDunaX/LacViet-MT", "ede-vi")
ds_cham_akhar = load_dataset("HeyDunaX/LacViet-MT", "cham_akhar-vi")

# FLORES-style 4-way parallel UDHR benchmark (vi, khmer, hmong, thai_den)
ds_multi = load_dataset("HeyDunaX/LacViet-MT", "multiway_eval")`,
};

export const BIBTEX = `@dataset{tran2026lacvietmt,
  title     = {LacViet-MT: Multilingual Parallel Corpus for Vietnamese Ethnic Languages},
  author    = {Nhan D. Tran},
  year      = {2026},
  publisher = {Hugging Face},
  url       = {https://huggingface.co/datasets/HeyDunaX/LacViet-MT}
}`;

export const LACVIET_I18N = {
  en: {
    eyebrow: 'Community Open Dataset · Vietnam Ethnic Languages',
    heroLine1: 'LacViet-MT',
    heroLine2: 'Voices of Vietnam',
    heroLead:
      'A transparent, script-aware, leakage-free multilingual parallel corpus uniting open resources for Vietnam’s ethnic minority languages.',
    quoteBefore: '“Language is not merely text — it is ',
    quoteHighlight: 'the living memory of a community',
    quoteAfter: '.”',
    quoteAuthor: 'LacViet Open Initiative · Built for collaborative preservation',
    ctaHf: 'Explore on Hugging Face',
    ctaPlay: 'Enter Sân Chơi →',
    bannerCap: 'Official Hugging Face Banner · Available at HeyDunaX/LacViet-MT',
    m1Label: 'Open Parallel Pairs',
    m1Sub: '69,051 Commercial · 33,212 Non-Commercial',
    m2Label: '7 Languages · 8 Subsets',
    m2Sub: '4 Language Families · 4 Writing Systems',
    m3Label: 'Cross-Split Overlaps',
    m3Sub: '20,691 duplicates removed · 17 audit checks',
    m4Label: 'Reproducible-Only Pairs',
    m4Sub: '9 restricted sources via SHA-256 scripts',

    ch1Eyebrow: 'Về Dự Án · The Story',
    ch1Title1: 'Why we built ',
    ch1Title2: 'LacViet-MT?',
    storyHeading: 'A humble first stone across Vietnam’s 54 ethnic communities.',
    storyP1:
      'Vietnam is home to 54 officially recognized ethnic groups across five language families (Austroasiatic, Austronesian, Kra-Dai, Hmong-Mien, and Sino-Tibetan), spanning Latin orthographies and living traditional scripts such as Chăm Akhar Thrah, Tai Viet, and Khmer.',
    storyP2:
      'Today’s release honestly covers 7 open languages (8 subsets) — not yet all 54 ethnic groups. Instead of letting scattered dictionaries and community corpora remain siloed, LacViet-MT unifies verifiable public work into one clean, open foundation.',
    storyP3:
      'Transparency Notice: LacViet-MT was built via a strictly deterministic, automated pipeline with zero LLM-synthesized translations. Automated sanity checks cannot replace native speakers — local educators, ethnic communities, and linguists are warmly invited to review, correct, and grow this corpus together.',
    why1Title: 'Deterministic Pipeline · Zero Synthetic Data',
    why1Text: 'Crawling, Unicode/script normalization, document-then-sentence alignment, filtering, and global decontamination — zero LLM translation synthesis.',
    why2Title: 'Living Non-Latin Scripts Preserved',
    why2Text: 'Chăm Akhar Thrah, Tai Viet, and Khmer stay intact in native Unicode with synchronized cross-script splits.',
    why3Title: 'Zero Leakage (0 Overlaps Across 17 Checks)',
    why3Text: 'Whole-document atomic splitting (seed=20261211) removed 20,691 exact and near-duplicate overlaps.',
    why4Title: 'Open Call for Local Human Evaluation',
    why4Text: 'Automation cannot capture every regional nuance (e.g., lexicon vs. spoken registers) — native-speaker feedback directly shapes future releases.',
    horizonKicker: 'The Long Horizon · 54 Ethnic Groups',
    horizonTitle: '7 Open Languages Packaged — 47+ Communities Ahead',
    horizonText:
      'Inspired by the heartfelt cultural storytelling of Đồng Bào Việt Phục, LacViet-MT focuses on preserving linguistic heritage. Beyond 7 open languages, 9 restricted sources (Ba Na, Gia Rai, Bru, Mường, Mnông, Pacoh, Southern Khmer, VOV4) are documented solely via SHA-256 reproduction scripts.',
    famActive: 'In Open Release',
    famSeeking: 'Seeking Contributors',
    famSino: 'Hà Nhì, La Hủ, Lô Lô, Hoa, Phù Lá, Cống, Si La — open invitation for community datasets',

    ch2Bar1: 'SUBSETS',
    ch2Bar2: 'OPEN PAIRS',
    ch2Bar3: 'SCRIPTS',
    ch2BarRight: 'CORPUS CATALOG · LACVIET-MT',
    ch2Masthead: 'DẤU ẤN DỮ LIỆU',
    carouselDisclaimerLead: 'Honest note:',
    carouselDisclaimer:
      'Chăm subsets are predominantly dictionary glosses (~93% ≤ 3 words + ~8.5k longer examples), Tày blends ~70% dictionary/illustrative entries with ~30% sentences/proverbs, and open Khmer reflects KH-Standard. Filter unit_type == "sentence" for sentence-level MT evaluation.',
    allSubsetsEyebrow: 'Corpus Collection',
    allSubsetsTitle: 'All 8 Open Subsets',
    allSubsetsNote: 'Filter by language family or non-Latin script. Every card shows exact verified split counts and a real sample from the test split.',

    ch3Eyebrow: 'Sân Chơi · Interactive Playground',
    ch3Title: 'Sân Chơi Ngôn Ngữ',
    ch3Lead: 'Explore Vietnam’s living ethnic scripts, compare 4-way parallel UDHR translations side-by-side, or try guessing the language from real corpus sentences.',
    tabExplorer: 'Multi-Script Explorer',
    tabMultiway: '4-Way Parallel UDHR',
    tabQuiz: 'Guess the Language',
    badgeNew: '✦ NEW',
    quizPromptLabel: 'Which Vietnamese ethnic language & script is this?',
    quizNext: 'Next Round →',
    quizRestart: 'Play Again',

    ch4Eyebrow: 'Lời Tri Ân · Acknowledgements',
    ch4Title1: 'Deep Gratitude to ',
    ch4Title2: 'Every Upstream Creator',
    ch4Lead:
      'LacViet-MT exists only because generous educators, linguists, native speakers, and open-source maintainers published their datasets first. We gratefully credit every source in sources.yaml and strictly enforce every license boundary.',
    reproHeading: 'Additional Ecosystem & Reproducible-Only Creators (Never Redistributed in Parquet)',
    reproSub:
      'These 9 restricted, copyleft, state-media, or unspecified-license sources (+181,450 pairs) are deeply appreciated and respected: zero restricted text is redistributed; only SHA-256 verification manifests & local reproduction scripts are provided.',

    ctaEyebrow: 'Cùng Gìn Giữ Tiếng Nói Đồng Bào',
    ctaTitle: 'Speak an ethnic language of Vietnam or want to review LacViet-MT?',
    ctaSub:
      'Join Hugging Face Community Discussions to flag mistranslations, share dialect insights, or collaborate on adding new open-licensed languages.',
    ctaPrimary: 'Open HF Discussions',
    ctaSecondary: 'Collaborate via Email',
  },
  vi: {
    eyebrow: 'Dữ liệu mở cộng đồng · Ngôn ngữ các dân tộc Việt Nam',
    heroLine1: 'LacViet-MT',
    heroLine2: 'Tiếng Nói Muôn Phương',
    heroLead:
      'Kho ngữ liệu song ngữ mở, bảo toàn hệ chữ viết và khử rò rỉ dữ liệu, kết nối các nguồn ngôn ngữ dân tộc thiểu số Việt Nam cho cộng đồng nghiên cứu.',
    quoteBefore: '“Ngôn ngữ không chỉ là những con chữ — đó là ',
    quoteHighlight: 'ký ức sống của cả một cộng đồng',
    quoteAfter: '.”',
    quoteAuthor: 'Sáng kiến mở Lạc Việt · Xây dựng cùng cộng đồng',
    ctaHf: 'Khám phá trên Hugging Face',
    ctaPlay: 'Vào Sân Chơi →',
    bannerCap: 'Banner chính thức cho Hugging Face · HeyDunaX/LacViet-MT',
    m1Label: 'Cặp câu mở trực tiếp',
    m1Sub: '69.051 Thương mại · 33.212 Phi thương mại',
    m2Label: '7 Ngôn ngữ · 8 Tập con',
    m2Sub: '4 Ngữ hệ · 4 Hệ chữ viết',
    m3Label: 'Trùng lặp giữa các tập',
    m3Sub: 'Đã lọc 20.691 cặp trùng · 17 bước kiểm định',
    m4Label: 'Cặp tái lập qua script',
    m4Sub: '9 nguồn bản quyền xác thực SHA-256',

    ch1Eyebrow: 'Về Dự Án · Câu Chuyện',
    ch1Title1: 'Vì sao chúng mình xây dựng ',
    ch1Title2: 'LacViet-MT?',
    storyHeading: 'Viên gạch nền khiêm tốn đầu tiên giữa bức tranh 54 dân tộc anh em.',
    storyP1:
      'Việt Nam là ngôi nhà chung của 54 dân tộc thuộc 5 ngữ hệ lớn (Nam Á, Nam Đảo, Thái–Kađai, H’Mông–Dao và Hán–Tạng), lưu giữ cả chữ Latinh lẫn những hệ chữ cổ truyền quý giá như chữ Chăm Akhar Thrah, chữ Thái Việt và chữ Khmer.',
    storyP2:
      'Chúng mình xin chia sẻ thẳng thắn: phiên bản mở hiện tại mới bao phủ 7 ngôn ngữ (8 tập con) — chưa thể đại diện cho toàn bộ 54 dân tộc. LacViet-MT mong muốn quy tụ các bộ dữ liệu công khai rời rạc về chung một mái nhà sạch sẽ, minh bạch nguồn gốc để cộng đồng cùng bồi đắp.',
    storyP3:
      'Lời ngỏ minh bạch: LacViet-MT được chuẩn hóa bằng quy trình tự động tất định, tuyệt đối không dùng LLM dịch giả. Kiểm định tự động không bao giờ thay thế được người bản địa — chúng mình trân trọng mời bà con, giáo viên và nhà ngôn ngữ học cùng rà soát, chỉnh sửa và đóng góp thêm.',
    why1Title: 'Pipeline tất định · 0 câu dịch giả LLM',
    why1Text: 'Thu thập, chuẩn hóa Unicode/chữ viết, gióng hàng tài liệu → câu, lọc nhiễu và khử trùng toàn cục hoàn toàn minh bạch.',
    why2Title: 'Bảo toàn nguyên bản chữ viết cổ',
    why2Text: 'Giữ trọn vẹn chữ Chăm Akhar Thrah, chữ Thái Việt và chữ Khmer trong chuẩn Unicode, chia tập đồng bộ liên chữ viết.',
    why3Title: '0 rò rỉ dữ liệu qua 17 bước kiểm định',
    why3Text: 'Chia tách nguyên tài liệu (seed=20261211), loại bỏ 20.691 cặp trùng lặp chính xác và gần trùng trên toàn kho.',
    why4Title: 'Rất cần sự thẩm định của người địa phương',
    why4Text: 'Sắc thái phương ngữ, chính tả và ngữ cảnh đời sống cần đôi mắt bản xứ rà soát để hoàn thiện các phiên bản kế tiếp.',
    horizonKicker: 'Hành trình dài hơi · 54 dân tộc Việt Nam',
    horizonTitle: '7 Ngôn ngữ mở đầu tiên — 47+ cộng đồng phía trước',
    horizonText:
      'Lấy cảm hứng từ tinh thần kể chuyện di sản chân thành của Đồng Bào Việt Phục, LacViet-MT hướng tới bảo tồn tiếng nói đồng bào trên không gian số. Ngoài 7 ngôn ngữ mở, 9 nguồn hạn chế bản quyền (Ba Na, Gia Rai, Bru, Mường, Mnông, Pacoh, Khmer Nam Bộ, VOV4) chỉ được lưu dưới dạng script tái lập SHA-256.',
    famActive: 'Đã có trong bản mở',
    famSeeking: 'Cần cộng đồng đóng góp',
    famSino: 'Hà Nhì, La Hủ, Lô Lô, Hoa, Phù Lá, Cống, Si La — rộng mở đón nhận nguồn dữ liệu từ cộng đồng',

    ch2Bar1: 'TẬP CON',
    ch2Bar2: 'CẶP CÂU MỞ',
    ch2Bar3: 'HỆ CHỮ VIẾT',
    ch2BarRight: 'DANH MỤC NGỮ LIỆU · LACVIET-MT',
    ch2Masthead: 'DẤU ẤN DỮ LIỆU',
    carouselDisclaimerLead: 'Lưu ý trung thực:',
    carouselDisclaimer:
      'Tập tiếng Chăm chủ yếu là mục từ điển (~93% ≤ 3 từ + ~8,5 nghìn ví dụ dài), tiếng Tày kết hợp ~70% mục từ điển/minh họa với ~30% câu/tục ngữ, và tập Khmer mở theo chuẩn KH-Standard. Hãy lọc unit_type == "sentence" khi đánh giá dịch câu.',
    allSubsetsEyebrow: 'Bộ sưu tập dữ liệu',
    allSubsetsTitle: 'Tất cả 8 tập con mở',
    allSubsetsNote: 'Lọc theo ngữ hệ hoặc chữ viết phi Latinh. Mỗi thẻ hiển thị đúng số lượng chia tập và mẫu câu thực tế từ tập test.',

    ch3Eyebrow: 'Sân Chơi · Tương Tác Trực Tiếp',
    ch3Title: 'Sân Chơi Ngôn Ngữ',
    ch3Lead: 'Khám phá trực tiếp 4 hệ chữ viết sống động của Việt Nam, đối chiếu câu song ngữ 4 chiều (UDHR) hoặc thử tài đoán tiếng đồng bào qua các mẫu câu thật.',
    tabExplorer: 'Khám phá Đa chữ viết',
    tabMultiway: 'Đối chiếu 4 ngôn ngữ (UDHR)',
    tabQuiz: 'Đoán Tiếng Đồng Bào',
    badgeNew: '✦ MỚI',
    quizPromptLabel: 'Câu trích từ LacViet-MT dưới đây thuộc ngôn ngữ & hệ chữ nào?',
    quizNext: 'Câu tiếp theo →',
    quizRestart: 'Chơi lại từ đầu',

    ch4Eyebrow: 'Lời Tri Ân · Acknowledgements',
    ch4Title1: 'Tri ân sâu sắc tới ',
    ch4Title2: 'các tác giả & nguồn dữ liệu gốc',
    ch4Lead:
      'LacViet-MT chỉ có thể được chuẩn hóa và xây dựng nhờ những giáo viên bản ngữ, nhà ngôn ngữ học, nhóm nghiên cứu và cộng đồng nguồn mở đã hào phóng công bố dữ liệu trước đó. Chúng mình trân trọng ghi nhận toàn bộ các nguồn trong sources.yaml và tuân thủ tuyệt đối bản quyền.',
    reproHeading: 'Tri ân các nguồn hệ sinh thái & nguồn tái lập cục bộ (Không đóng gói lại trong Parquet)',
    reproSub:
      '9 nguồn có bản quyền riêng, báo chí nhà nước hoặc giấy phép hạn chế (+181.450 cặp) được ghi nhận đầy đủ và tôn trọng tuyệt đối: không phát tán lại văn bản gốc, chỉ cung cấp script xác thực SHA-256.',

    ctaEyebrow: 'Cùng Gìn Giữ Tiếng Nói Đồng Bào',
    ctaTitle: 'Bạn nói tiếng dân tộc Việt Nam hoặc muốn cùng rà soát LacViet-MT?',
    ctaSub:
      'Tham gia mục Thảo luận cộng đồng trên Hugging Face để góp ý câu dịch, chia sẻ phương ngữ địa phương hoặc hợp tác bổ sung ngôn ngữ mở mới.',
    ctaPrimary: 'Mở Thảo luận Hugging Face',
    ctaSecondary: 'Liên hệ cộng tác qua Email',
  },
};
