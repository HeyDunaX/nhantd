export const LACVIET_SUBSETS = [
  {
    id: 'cham_latin-vi',
    name: 'Chăm (Latin / Rumi)',
    familyLabel: { en: 'Austronesian', vi: 'Nam Đảo' },
    iso: 'cjm',
    script: 'Latin (Rumi)',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Ninh Thuận, Bình Thuận', vi: 'Ninh Thuận, Bình Thuận' },
    license: 'CC-BY-4.0',
    licenseTier: 'open_commercial',
    train: 25556,
    val: 2332,
    test: 2429,
    total: 30317,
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
    name: 'Chăm (Akhar Thrah)',
    familyLabel: { en: 'Austronesian', vi: 'Nam Đảo' },
    iso: 'cjm',
    script: 'Akhar Thrah',
    scriptClass: 'script-cham',
    nonLatin: true,
    region: { en: 'Ninh Thuận, Bình Thuận', vi: 'Ninh Thuận, Bình Thuận' },
    license: 'CC-BY-4.0',
    licenseTier: 'open_commercial',
    train: 20330,
    val: 2254,
    test: 2420,
    total: 25004,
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
    name: 'Tày',
    familyLabel: { en: 'Kra-Dai', vi: 'Thái–Kađai' },
    iso: 'tyz',
    script: 'Latin',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Northeast (Việt Bắc)', vi: 'Đông Bắc (Việt Bắc)' },
    license: 'CC-BY-NC-4.0',
    licenseTier: 'open_noncommercial',
    train: 13851,
    val: 2013,
    test: 2422,
    total: 18286,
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
    name: 'Ê-đê (Rhade)',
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
    samples: [
      {
        src: 'Tet kuall hôt bah chông knăng',
        vi: 'Chim kéc kêu từ ngọn cây knăng',
        note: 'Sentence · CC-BY-NC-4.0',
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
    name: 'Hrê',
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
    name: 'Khmer',
    familyLabel: { en: 'Austroasiatic', vi: 'Nam Á' },
    iso: 'khm',
    script: 'Khmer',
    scriptClass: 'script-khmer',
    nonLatin: true,
    region: { en: 'KH-Standard (eval)', vi: 'Chuẩn KH-Standard (eval)' },
    license: 'CC-BY / SA / UDHR',
    licenseTier: 'open_commercial',
    train: 0,
    val: 0,
    test: 303,
    total: 303,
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
    name: "H'Mông",
    familyLabel: { en: 'Hmong-Mien', vi: "H'Mông–Dao" },
    iso: 'hnj',
    script: 'Latin (Chuanqiandian)',
    scriptClass: '',
    nonLatin: false,
    region: { en: 'Northern Highlands (eval)', vi: 'Miền núi phía Bắc (eval)' },
    license: 'Unicode-UDHR-Public',
    licenseTier: 'open_commercial',
    train: 0,
    val: 0,
    test: 63,
    total: 63,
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
    name: 'Thái Đen (Tai Dam)',
    familyLabel: { en: 'Kra-Dai', vi: 'Thái–Kađai' },
    iso: 'blt',
    script: 'Tai Viet',
    scriptClass: 'script-taiviet',
    nonLatin: true,
    region: { en: 'Northwest (Sơn La, Điện Biên)', vi: 'Tây Bắc (Sơn La, Điện Biên)' },
    license: 'Unicode-UDHR-Public',
    licenseTier: 'open_commercial',
    train: 0,
    val: 0,
    test: 52,
    total: 52,
    samples: [
      {
        src: 'ꪋꪴ ꫛ ꪝꪮꪣ ꪣꪲ ꪁꪫꪸꪙ ꪼꪒ ꪹꪄꪱ ꪹꪤꪸꪒ ꪕꪮꪥ ꪶꪢꪒ ꪹꪤꪸꪒ ꪀꪲꪙ ꪘꪰꪉ ꪀꪺꪉ ꪙꪾ ꪒꪲꪙ ꪚꪱꪙ ꪹꪣꪉ ꪹꪊꪱ ꪼꪒ ꪹꪋꪷꪉ ꪝꪸꪉ.',
        vi: 'Mọi người đều có quyền được hưởng các dịch vụ công cộng của đất nước mình một cách bình đẳng.',
        note: 'Tai Viet Unicode · UDHR',
      },
    ],
  },
];

export const OPEN_UPSTREAM_SOURCES = [
  {
    creator: 'DiepLuu',
    repo: 'DiepLuu/cham-viet-dictionary',
    url: 'https://huggingface.co/datasets/DiepLuu/cham-viet-dictionary',
    subsets: 'cham_latin-vi, cham_akhar-vi',
    license: 'CC-BY-4.0',
    pairs: '55,321',
  },
  {
    creator: 'HeyDunaX / Nhan D. Tran & Native Tày Teachers',
    repo: 'HeyDunaX/tay-vietnamese-nmt',
    url: 'https://huggingface.co/datasets/HeyDunaX/tay-vietnamese-nmt',
    subsets: 'tay-vi',
    license: 'CC-BY-NC-4.0',
    pairs: '18,286',
  },
  {
    creator: 'NIRVLab Research Group',
    repo: 'NIRVLab/rhade-vietnamese-mt',
    url: 'https://huggingface.co/datasets/NIRVLab/rhade-vietnamese-mt',
    subsets: 'ede-vi',
    license: 'CC-BY-NC-4.0',
    pairs: '14,926',
  },
  {
    creator: 'eBible.org & Hrê Translators',
    repo: 'Hrê Baq Thi 2024 & Vietnamese 1934',
    url: 'https://ebible.org/Scriptures/hrebt_usfm.zip',
    subsets: 'hre-vi',
    license: 'CC-BY-SA-4.0',
    pairs: '13,312',
  },
  {
    creator: 'OPUS / Univ. of Helsinki (Wikimedia & Tatoeba)',
    repo: 'OPUS km-vi',
    url: 'https://opus.nlpl.eu/',
    subsets: 'khmer-vi',
    license: 'CC-BY-SA-3.0 / CC-BY-2.0-FR',
    pairs: '238',
  },
  {
    creator: 'Unicode Consortium & UDHR Translators',
    repo: 'unicode-org/udhr',
    url: 'https://github.com/unicode-org/udhr',
    subsets: 'khmer-vi, hmong-vi, thai_den-vi, multiway_eval',
    license: 'Unicode-UDHR-Public',
    pairs: '180 (+44 4-way)',
  },
];

export const REPRODUCIBLE_SOURCES = [
  'NgThTy (Bahnar–Vietnamese, MIT)',
  'cuong06 (Bahnar–Vietnamese, CC-BY-NC-4.0)',
  'nhatkhangdtp (EAAI-24 Bahnar)',
  'FiveC (Bahnaric–Vietnamese)',
  'LKAusagi (VietMuong)',
  '21uyennt (Jarai–Vietnamese)',
  'Wycliffe / eBible restricted USFM (Bru, Mnông, Pacoh, Thái Đen)',
  'TTXVN (Southern Khmer news)',
  'VOV4 (9 Ethnic Channels)',
  'OPUS Restricted / Copyleft (TED2020, QED, KDE4, GNOME)',
];

export const PYTHON_SNIPPET = `from datasets import load_dataset

# Default multilingual corpus (7 open languages, 8 subsets, 102,263 pairs)
ds = load_dataset("HeyDunaX/LacViet-MT")

# Commercial-only subset (69,051 pairs) or sentence-only evaluation
ds_comm = ds.filter(lambda x: x["license_tier"] == "open_commercial")
test_sent = ds["test"].filter(lambda x: x["unit_type"] == "sentence")

# Individual script-specific configs & 4-way UDHR benchmark
ds_akhar = load_dataset("HeyDunaX/LacViet-MT", "cham_akhar-vi")
ds_multi = load_dataset("HeyDunaX/LacViet-MT", "multiway_eval")`;

export const BIBTEX = `@dataset{tran2026lacvietmt,
  title     = {LacViet-MT: Multilingual Parallel Corpus for Vietnamese Ethnic Languages},
  author    = {Nhan D. Tran},
  year      = {2026},
  publisher = {Hugging Face},
  url       = {https://huggingface.co/datasets/HeyDunaX/LacViet-MT}
}`;

export const LACVIET_I18N = {
  en: {
    eyebrow: 'Open Community Dataset · Vietnamese Ethnic Languages',
    title: 'LacViet-MT',
    lead: 'An open, script-aware, leakage-free multilingual parallel corpus uniting public translation resources across 7 Vietnamese ethnic minority languages and 4 living scripts (Latin, Chăm Akhar Thrah, Tai Viet, and Khmer).',
    ctaHf: 'Hugging Face Dataset ↗',
    ctaCite: 'Usage & Citation',
    m1Label: 'Open Pairs',
    m1Sub: '69,051 commercial · 33,212 NC',
    m2Label: '7 Languages · 8 Subsets',
    m2Sub: '4 families · 4 scripts',
    m3Label: 'Cross-Split Leaks',
    m3Sub: '20,691 duplicates removed',
    m4Label: 'Reproducible-Only',
    m4Sub: '9 restricted sources (SHA-256)',

    sec1Title: 'Motivation & Transparency',
    whyHeading: 'Why this resource',
    whyBody:
      'Vietnam is home to 54 ethnic groups across five language families, yet public parallel data remains fragmented across isolated dictionaries and scripts. LacViet-MT unifies verifiable public sources with document-level atomic splitting (seed=20261211), preserving native Unicode for Chăm Akhar Thrah, Tai Viet, and Khmer without lossy Romanization.',
    honestHeading: 'Automation limits & native-speaker review',
    honestBody:
      'LacViet-MT was compiled via a strictly deterministic pipeline with zero LLM-synthesized translations. Automated normalization and deduplication cannot replace human linguistic judgment — native speakers, local teachers, and researchers are warmly invited to audit translations, flag dialectal errors, and help expand coverage beyond the initial 7 languages.',

    sec2Title: 'Open Subsets & Sample Preview',
    sec2Note: 'Click any row below to inspect a verified test-split parallel sample.',
    filterAll: 'All (8)',
    filterNonLatin: 'Non-Latin Scripts (3)',
    colSubset: 'Subset',
    colLang: 'Language & Script',
    colSplits: 'Train / Val / Test',
    colTotal: 'Total',
    colLicense: 'License',
    sampleHeading: 'Test-Split Sample',
    nextSample: 'Next sample',
    compositionNote:
      'Composition note: Chăm subsets are largely dictionary glosses (~93% ≤ 3 words + ~8.5k longer examples), Tày mixes ~70% lexicon entries with ~30% sentences/proverbs, and open Khmer reflects KH-Standard. Filter unit_type == "sentence" for sentence-level MT evaluation.',

    sec3Title: 'Quick Start & Citation',
    copy: 'Copy',
    copied: 'Copied',

    sec4Title: 'Acknowledgements & Licensing',
    sec4Intro:
      'LacViet-MT exists only because educators, linguists, native speakers, and open-source maintainers published their corpora first. All upstream license boundaries are strictly respected across three tiers: open_commercial (69,051 pairs), open_noncommercial (33,212 pairs), and reproducible_only (+181,450 pairs, never redistributed).',
    colCreator: 'Upstream Creator & Repository',
    colSubsets: 'Subset(s)',
    colPairs: 'Pairs',
    reproTitle: 'Reproducible-only & ecosystem gratitude (+181,450 pairs via local SHA-256 scripts):',

    footerBack: 'Back to Portfolio',
  },
  vi: {
    eyebrow: 'Kho Dữ Liệu Mở Cộng Đồng · Ngôn Ngữ Dân Tộc Việt Nam',
    title: 'LacViet-MT',
    lead: 'Kho ngữ liệu song song đa ngôn ngữ mở, bảo toàn hệ chữ viết và không rò rỉ dữ liệu, quy tụ các nguồn công khai thuộc 7 ngôn ngữ dân tộc thiểu số Việt Nam trên 4 hệ chữ (Latinh, Chăm Akhar Thrah, Thái Việt và Khmer).',
    ctaHf: 'Xem trên Hugging Face ↗',
    ctaCite: 'Cách dùng & Trích dẫn',
    m1Label: 'Cặp câu mở',
    m1Sub: '69.051 thương mại · 33.212 phi TM',
    m2Label: '7 Ngôn ngữ · 8 Tập',
    m2Sub: '4 ngữ hệ · 4 hệ chữ viết',
    m3Label: 'Rò rỉ giữa các tập',
    m3Sub: 'Đã lọc 20.691 trùng lặp',
    m4Label: 'Nguồn tái lập riêng',
    m4Sub: '9 nguồn hạn chế (SHA-256)',

    sec1Title: 'Mục Tiêu & Minh Bạch Dữ Liệu',
    whyHeading: 'Lý do xây dựng',
    whyBody:
      'Việt Nam có 54 dân tộc thuộc 5 ngữ hệ, nhưng dữ liệu song ngữ mở vẫn còn phân tán. LacViet-MT chuẩn hóa các nguồn công khai minh bạch với cơ chế chia tập nguyên tử theo tài liệu (seed=20261211), giữ nguyên chuẩn Unicode cho chữ Chăm Akhar Thrah, Thái Việt và Khmer mà không làm mất chữ viết gốc.',
    honestHeading: 'Giới hạn tự động hóa & lời mời thẩm định',
    honestBody:
      'LacViet-MT được xây dựng qua quy trình tự động tất định, hoàn toàn không dùng LLM dịch tổng hợp. Tuy nhiên, chuẩn hóa tự động không thể thay thế cảm thức ngôn ngữ của người bản ngữ — rất mong các thầy cô, nhà nghiên cứu và đồng bào địa phương cùng rà soát, góp ý sửa lỗi và mở rộng thêm nhiều ngôn ngữ khác.',

    sec2Title: 'Các Tập Dữ Liệu Mở & Mẫu Song Ngữ',
    sec2Note: 'Chọn một dòng trong bảng để xem mẫu câu song ngữ thực tế từ tập kiểm thử.',
    filterAll: 'Tất cả (8)',
    filterNonLatin: 'Chữ phi Latinh (3)',
    colSubset: 'Tập con',
    colLang: 'Ngôn ngữ & Chữ viết',
    colSplits: 'Train / Val / Test',
    colTotal: 'Tổng',
    colLicense: 'Giấy phép',
    sampleHeading: 'Mẫu Câu Thực Tế',
    nextSample: 'Xem mẫu khác',
    compositionNote:
      'Lưu ý thành phần: tập Chăm chủ yếu là mục từ điển (~93% ≤ 3 từ + ~8,5 nghìn câu ví dụ), Tày gồm ~70% mục từ điển và ~30% câu/tục ngữ, còn Khmer mở theo chuẩn KH-Standard. Nên lọc unit_type == "sentence" khi đánh giá dịch máy cấp độ câu.',

    sec3Title: 'Sử Dụng Nhanh & Trích Dẫn',
    copy: 'Sao chép',
    copied: 'Đã chép',

    sec4Title: 'Lời Tri Ân & Bản Quyền Nguồn',
    sec4Intro:
      'LacViet-MT chỉ có thể hình thành nhờ các nhà nghiên cứu, thầy cô bản ngữ và cộng đồng mã nguồn mở đã công bố dữ liệu trước đó. Dự án tuân thủ chặt ranh giới giấy phép theo 3 tầng: open_commercial (69.051 cặp), open_noncommercial (33.212 cặp) và reproducible_only (+181.450 cặp, không tái phân phối).',
    colCreator: 'Tác giả & Kho nguồn',
    colSubsets: 'Tập con',
    colPairs: 'Số cặp',
    reproTitle: 'Tri ân các nguồn nghiên cứu hạn chế (+181.450 cặp chỉ hỗ trợ tái lập cục bộ qua SHA-256):',

    footerBack: 'Quay lại Portfolio',
  },
};
