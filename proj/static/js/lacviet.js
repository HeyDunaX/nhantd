(function () {
    'use strict';

    /**
     * Mathematical SVG generator for the traditional 14-ray Dong Son Bronze Drum
     * (Trong Dong Ngoc Lu motif) with radiant center star, concentric sawtooth
     * bands, circlets, and counterclockwise flying Chim Lac birds.
     */
    function buildDongSonDrumSvg() {
        const cx = 250;
        const cy = 250;
        const rays = 14;
        const parts = [];

        // 1. Center radiant 14-pointed sun star + alternating peacock-feather chevrons
        const starPts = [];
        for (let i = 0; i < rays * 2; i += 1) {
            const angle = (i * Math.PI) / rays - Math.PI / 2;
            const r = i % 2 === 0 ? 74 : 26;
            starPts.push((cx + r * Math.cos(angle)).toFixed(1) + ',' + (cy + r * Math.sin(angle)).toFixed(1));
        }
        parts.push('<circle cx="250" cy="250" r="19" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.3"/>');
        parts.push('<polygon points="' + starPts.join(' ') + '" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.2"/>');

        for (let i = 0; i < rays; i += 1) {
            const mid = ((i + 0.5) * 2 * Math.PI) / rays - Math.PI / 2;
            const a1 = mid - 0.12;
            const a2 = mid + 0.12;
            const x1 = (cx + 42 * Math.cos(a1)).toFixed(1);
            const y1 = (cy + 42 * Math.sin(a1)).toFixed(1);
            const xm = (cx + 68 * Math.cos(mid)).toFixed(1);
            const ym = (cy + 68 * Math.sin(mid)).toFixed(1);
            const x2 = (cx + 42 * Math.cos(a2)).toFixed(1);
            const y2 = (cy + 42 * Math.sin(a2)).toFixed(1);
            parts.push('<polyline points="' + x1 + ',' + y1 + ' ' + xm + ',' + ym + ' ' + x2 + ',' + y2 + '" fill="none" stroke="currentColor" stroke-width="1" opacity="0.85"/>');
        }

        // 2. Concentric structural rings
        [78, 92, 108, 126, 178, 196, 214, 232, 242].forEach(function (r) {
            parts.push('<circle cx="250" cy="250" r="' + r + '" fill="none" stroke="currentColor" stroke-width="1.15"/>');
        });

        // 3. Inner sawtooth (rang cua) band between r=78 and r=92
        const innerTeeth = 48;
        const innerPts = [];
        for (let i = 0; i < innerTeeth * 2; i += 1) {
            const ang = (i * Math.PI) / innerTeeth;
            const r = i % 2 === 0 ? 91 : 79;
            innerPts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
        }
        parts.push('<polygon points="' + innerPts.join(' ') + '" fill="none" stroke="currentColor" stroke-width="0.95"/>');

        // 4. Tangential concentric circlets between r=92 and r=108
        const circlets = 28;
        for (let i = 0; i < circlets; i += 1) {
            const ang = (i * 2 * Math.PI) / circlets;
            const x = (cx + 100 * Math.cos(ang)).toFixed(1);
            const y = (cy + 100 * Math.sin(ang)).toFixed(1);
            parts.push('<circle cx="' + x + '" cy="' + y + '" r="4.6" fill="none" stroke="currentColor" stroke-width="0.9"/>');
            parts.push('<circle cx="' + x + '" cy="' + y + '" r="1.4" fill="currentColor"/>');
        }

        // 5. Radial fine comb ticks between r=108 and r=126
        const combCount = 96;
        for (let i = 0; i < combCount; i += 1) {
            const ang = (i * 2 * Math.PI) / combCount;
            const x1 = (cx + 110 * Math.cos(ang)).toFixed(1);
            const y1 = (cy + 110 * Math.sin(ang)).toFixed(1);
            const x2 = (cx + 124 * Math.cos(ang)).toFixed(1);
            const y2 = (cy + 124 * Math.sin(ang)).toFixed(1);
            parts.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="currentColor" stroke-width="0.85"/>');
        }

        // 6. Band of 12 stylized flying Chim Lac birds (counterclockwise) between r=126 and r=178
        const birds = 12;
        for (let i = 0; i < birds; i += 1) {
            const deg = (i * 360) / birds;
            parts.push(
                '<g transform="rotate(' +
                    deg +
                    ' 250 250) translate(250 97)">' +
                    // Stylized Lac bird silhouette: long beak, crest, arched wings, forked tail
                    '<path d="M -26,2 L -11,-1 L -5,-7 L 2,-5 L 14,-11 L 9,-2 L 24,1 L 12,5 L 22,9 L 4,6 L -6,11 L -9,4 L -26,2 Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round"/>' +
                    '<path d="M -9,-3 C -13,-10 -5,-12 -2,-8" fill="none" stroke="currentColor" stroke-width="1"/>' +
                    '<circle cx="-8" cy="-1.5" r="1.2" fill="currentColor"/>' +
                    '</g>'
            );
        }

        // 7. Outer dotted circlets between r=178 and r=196
        const outerDots = 44;
        for (let i = 0; i < outerDots; i += 1) {
            const ang = (i * 2 * Math.PI) / outerDots;
            const x = (cx + 187 * Math.cos(ang)).toFixed(1);
            const y = (cy + 187 * Math.sin(ang)).toFixed(1);
            parts.push('<circle cx="' + x + '" cy="' + y + '" r="4.8" fill="none" stroke="currentColor" stroke-width="0.9"/>');
            parts.push('<circle cx="' + x + '" cy="' + y + '" r="1.4" fill="currentColor"/>');
        }

        // 8. Outer sawtooth band between r=196 and r=214
        const outerTeeth = 72;
        const outerPts = [];
        for (let i = 0; i < outerTeeth * 2; i += 1) {
            const ang = (i * Math.PI) / outerTeeth;
            const r = i % 2 === 0 ? 213 : 197;
            outerPts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
        }
        parts.push('<polygon points="' + outerPts.join(' ') + '" fill="none" stroke="currentColor" stroke-width="0.95"/>');

        // 9. Outermost geometric hatch rim between r=214 and r=232
        const rimTicks = 120;
        for (let i = 0; i < rimTicks; i += 1) {
            const ang = (i * 2 * Math.PI) / rimTicks;
            const x1 = (cx + 216 * Math.cos(ang)).toFixed(1);
            const y1 = (cy + 216 * Math.sin(ang)).toFixed(1);
            const x2 = (cx + 230 * Math.cos(ang)).toFixed(1);
            const y2 = (cy + 230 * Math.sin(ang)).toFixed(1);
            parts.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="currentColor" stroke-width="0.9"/>');
        }

        return '<svg viewBox="0 0 500 500" width="100%" height="100%" aria-hidden="true">' + parts.join('') + '</svg>';
    }

    document.querySelectorAll('[data-dongson-drum]').forEach(function (el) {
        el.innerHTML = buildDongSonDrumSvg();
    });

    /**
     * Bilingual Copy Dictionary (EN / VI)
     * Lets both international NLP researchers and local Vietnamese speakers read smoothly.
     */
    const I18N = {
        en: {
            eyebrow: 'Community Open Dataset · Vietnamese Ethnic Languages',
            subtitle: 'Multilingual Parallel Corpus for Vietnam\u2019s Ethnic Minority Languages',
            manifesto: '\u201cLanguage is not merely text \u2014 it is the living memory of a community.\u201d',
            ctaHf: 'Explore on Hugging Face',
            ctaExplore: 'Browse 7 Languages',
            ctaCommunity: 'Review & Contribute',
            statPairsLabel: 'Open Parallel Pairs',
            statPairsSub: '69,051 Commercial · 33,212 Non-Commercial',
            statLangLabel: '7 Languages · 8 Subsets',
            statLangSub: '4 Language Families · 4 Writing Systems',
            statLeakLabel: 'Cross-Split Overlaps',
            statLeakSub: '20,691 duplicates decontaminated · 17 checks',
            statReproLabel: 'Reproducible-Only Pairs',
            statReproSub: '9 restricted sources via SHA-256 scripts',

            ch1Tag: 'Chapter I · The Story',
            ch1Title: 'A Humble First Step Across Vietnam\u2019s Linguistic Mosaic',
            ch1Lead: 'Why we united scattered open bilingual resources into a single transparent, script-aware home.',
            storyP1: 'Vietnam is home to <strong>54 officially recognized ethnic groups</strong> spanning <strong>five major language families</strong> (Austroasiatic, Austronesian, Kra-Dai, Hmong-Mien, and Sino-Tibetan) and multiple writing systems \u2014 from Latin-based orthographies to living traditional scripts such as Ch\u0103m <strong>Akhar Thrah</strong>, <strong>Tai Viet</strong>, and <strong>Khmer</strong>.',
            storyP2: 'While machine translation and LLMs have advanced rapidly for standard Vietnamese (<em>Qu\u1ed1c ng\u1eef</em>), ethnic minority languages remain severely under-resourced and fragmented across separate dictionaries, community repos, and archives. <strong>LacViet-MT</strong> (named after <em>L\u1ea1c Vi\u1ec7t</em>) is an open community effort to bring verifiable public corpora together cleanly with full provenance and zero synthetic translation.',
            storyP3: 'We want to be deeply honest about scope: <strong>today\u2019s release covers 7 open languages (8 subsets)</strong> \u2014 not yet all 54 ethnic groups. Think of LacViet-MT as an open foundation stone laid for researchers, educators, and ethnic communities to verify, grow, and carry forward together.',
            milestoneKicker: 'The Long Horizon · 54 Ethnic Groups',
            milestoneTitle: '7 Open Languages Packaged \u2014 47+ Communities Still Ahead',
            milestoneText: 'Inspired by cultural preservation initiatives like \u0110\u1ed3ng B\u00e0o Vi\u1ec7t Ph\u1ee5c, LacViet-MT preserves linguistic heritage in the digital age. Beyond the 7 open languages, 9 additional restricted sources (including Ba Na, Gia Rai, Bru, M\u01b0\u1eddng, Mn\u00f4ng, Pacoh) are documented with reproducible SHA-256 scripts.',
            progressLeft: '7 open languages packaged',
            progressRight: '54 ethnic groups in Vietnam',
            progressCaption: 'Every newly reviewed or contributed language pair brings Vietnam\u2019s voices closer to digital equity.',
            famActive: 'In Open Release',
            famSeeking: 'Seeking Contributors',
            famSinoDesc: 'H\u00e0 Nh\u00ec, La H\u1ee7, L\u00f4 L\u00f4, Hoa, Ph\u00f9 L\u00e1, C\u1ed1ng, Si La \u2014 open invitation for community datasets',
            famSinoCount: '0 open pairs yet',

            ch2Tag: 'Chapter II · Radical Transparency',
            ch2Title: 'Built Automatically \u2014 Now Waiting for Native Voices',
            ch2Lead: 'Honest science means being upfront about what automation can verify and where human community wisdom is irreplaceable.',
            honestBadge: 'Transparency Notice',
            honestTitle: 'Automated pipeline, zero LLM synthesis \u2014 human review still needed',
            honestP1: 'LacViet-MT was assembled through a <strong>strictly deterministic, automated pipeline</strong>: crawling public sources, Unicode & script normalization, whole-document then sentence alignment, rule-based filtering, and global cross-lingual decontamination. Not a single sentence was generated by an LLM.',
            honestP2: 'While automated checks and a stratified audit confirmed high alignment consistency, <strong>automation cannot replace native speakers and local linguists</strong>. Dialectal nuances, orthography preferences, and dictionary-vs-conversational phrasing (e.g., ~93% lexicon glosses in Ch\u0103m, ~70% dictionary/illustrative entries in T\u00e0y, KH-Standard in open Khmer) need local eyes to refine.',
            pipe1: '<strong>Deterministic Ingestion & Provenance:</strong> Every row preserves exact <code>source_id</code>, <code>source_url</code>, <code>license_spdx</code>, and <code>doc_id</code>.',
            pipe2: '<strong>Script-Aware Normalization:</strong> Keeps Ch\u0103m Akhar Thrah, Tai Viet, and Khmer intact without destructive transliteration.',
            pipe3: '<strong>Zero-Leakage Splitting:</strong> Whole-document atomic splits + synchronized cross-script splits + global target decontamination (<code>20,691</code> overlaps removed).',
            pipe4: '<strong>Open for Native Audit:</strong> Community flags and corrections directly shape future verified releases.',

            ch3Tag: 'Chapter III · Living Voices & Scripts',
            ch3Title: 'Explore the 7 Languages & 4 Writing Systems',
            ch3Lead: 'Filter by language family or non-Latin script. Every card features an authentic sample directly from the LacViet-MT test splits.',
            fAll: 'All Subsets (8)',
            fAustronesian: 'Austronesian (3)',
            fKraDai: 'Kra-Dai (2)',
            fAustroasiatic: 'Austroasiatic (2)',
            fHmongMien: 'Hmong-Mien (1)',
            fNonLatin: 'Non-Latin Scripts (3)',
            sampleLabel: 'Authentic Corpus Sample',
            multiTitle: 'Multi-Way Parallel Evaluation (multiway_eval)',
            multiSub: '44 complete FLORES-style four-way parallel UDHR rows comparing Vietnamese, Khmer, H\u2019M\u00f4ng, and Th\u00e1i \u0110en side-by-side.',

            ch4Tag: 'Chapter IV · Data Ethics & Gratitude',
            ch4Title: 'Standing on the Shoulders of Open Contributors',
            ch4Lead: 'Every record honors its original creators and enforces strict license boundaries \u2014 restricted data is never redistributed without permission.',
            tierCommTitle: 'Open Commercial',
            tierCommDesc: 'CC-BY-4.0, CC-BY-SA-4.0/3.0, CC-BY-2.0-FR, and Unicode UDHR Public. Filter <code>license_tier == "open_commercial"</code> for commercial products.',
            tierNcTitle: 'Open Non-Commercial',
            tierNcDesc: 'CC-BY-NC-4.0 corpora for T\u00e0y (collected with native T\u00e0y teachers) and \u00ca-\u0111\u00ea (NIRVLab). Open for academic & community preservation.',
            tierReproTitle: 'Reproducible-Only (Excluded)',
            tierReproDesc: '9 copyrighted or restricted sources (TTXVN Southern Khmer, VOV4, Wycliffe eBibles, Ba Na, Gia Rai, Bru, M\u01b0\u1eddng...) tracked only via SHA-256 scripts \u2014 zero restricted text in Parquet.',
            thSource: 'Upstream Creator & Source',
            thSubset: 'Subset(s)',
            thLicense: 'License',
            thPairs: 'Pairs',

            ch5Tag: 'Chapter V · Build Together',
            ch5Title: 'Join the Community Preservation Effort',
            ch5Lead: 'Whether you are a native speaker, ethnic-language teacher, linguist, or ML engineer \u2014 your contribution makes LacViet stronger.',
            act1Title: '1. Native-Speaker Review',
            act1Desc: 'Spot a mistranslation, archaic spelling, or dialect mismatch in T\u00e0y, \u00ca-\u0111\u00ea, Hr\u00ea, Ch\u0103m, Khmer, H\u2019M\u00f4ng, or Th\u00e1i \u0110en? Open a discussion thread on Hugging Face so we can fix and credit you.',
            act1Link: 'Open Community Discussions \u2192',
            act2Title: '2. Contribute New Languages',
            act2Desc: 'Speak or teach M\u01b0\u1eddng, Ba Na, Gia Rai, N\u00f9ng, Dao, Th\u00e1i, C\u01a1 Tu, or Sino-Tibetan languages? Reach out to collaborate on open-licensed sentences, proverbs, or human evaluation benchmarks.',
            act2Link: 'Collaborate via Email \u2192',
            act3Title: '3. Research & Benchmark Openly',
            act3Desc: 'Load any bilingual config, filter full sentences with <code>unit_type == "sentence"</code>, or test zero-shot transfer across non-Latin scripts in 2 lines of Python.',
            act3Link: 'Browse Dataset Card on HF \u2192',
            footerSub: 'An open community effort preserving Vietnam\u2019s ethnic minority languages for future generations.'
        },
        vi: {
            eyebrow: 'D\u1eef li\u1ec7u m\u1edf c\u1ed9ng \u0111\u1ed3ng \u00b7 Ng\u00f4n ng\u1eef c\u00e1c d\u00e2n t\u1ed9c Vi\u1ec7t Nam',
            subtitle: 'Kho ng\u1eef li\u1ec7u song ng\u1eef \u0111a ng\u00f4n ng\u1eef m\u1edf cho c\u00e1c d\u00e2n t\u1ed9c thi\u1ec3u s\u1ed1 Vi\u1ec7t Nam',
            manifesto: '\u201cNg\u00f4n ng\u1eef kh\u00f4ng ch\u1ec9 l\u00e0 nh\u1eefng con ch\u1eef \u2014 \u0111\u00f3 l\u00e0 k\u00fd \u1ee9c s\u1ed1ng c\u1ee7a c\u1ea3 m\u1ed9t c\u1ed9ng \u0111\u1ed3ng.\u201d',
            ctaHf: 'Kh\u00e1m ph\u00e1 tr\u00ean Hugging Face',
            ctaExplore: 'Xem 7 ng\u00f4n ng\u1eef',
            ctaCommunity: '\u0110\u00e1nh gi\u00e1 & \u0110\u00f3ng g\u00f3p',
            statPairsLabel: 'C\u1eb7p c\u00e2u m\u1edf tr\u1ef1c ti\u1ebfp',
            statPairsSub: '69.051 Th\u01b0\u01a1ng m\u1ea1i \u00b7 33.212 Phi th\u01b0\u01a1ng m\u1ea1i',
            statLangLabel: '7 Ng\u00f4n ng\u1eef \u00b7 8 T\u1eadp con',
            statLangSub: '4 Ng\u1eef h\u1ec7 \u00b7 4 H\u1ec7 ch\u1eef vi\u1ebft',
            statLeakLabel: 'Tr\u00f9ng l\u1eb7p gi\u1eefa c\u00e1c t\u1eadp',
            statLeakSub: '\u0110\u00e3 l\u1ecdc 20.691 c\u1eb7p tr\u00f9ng \u00b7 17 b\u01b0\u1edbc ki\u1ec3m \u0111\u1ecbnh',
            statReproLabel: 'C\u1eb7p t\u00e1i l\u1eadp qua script',
            statReproSub: '9 ngu\u1ed3n b\u1ea3n quy\u1ec1n x\u00e1c th\u1ef1c SHA-256',

            ch1Tag: 'Ch\u01b0\u01a1ng I \u00b7 C\u00e2u chuy\u1ec7n d\u1ef1 \u00e1n',
            ch1Title: 'B\u01b0\u1edbc kh\u1edfi \u0111\u1ea7u khi\u00eam t\u1ed1n gi\u1eefa b\u1ee9c tranh 54 d\u00e2n t\u1ed9c anh em',
            ch1Lead: 'V\u00ec sao ch\u00fang m\u00ecnh g\u00f3p nh\u1eb7t c\u00e1c ngu\u1ed3n ng\u1eef li\u1ec7u m\u1edf r\u1eddi r\u1ea1c v\u1ec1 chung m\u1ed9t m\u00e1i nh\u00e0 minh b\u1ea1ch, t\u00f4n tr\u1ecdng nguy\u00ean b\u1ea3n ch\u1eef vi\u1ebft.',
            storyP1: 'Vi\u1ec7t Nam l\u00e0 ng\u00f4i nh\u00e0 chung c\u1ee7a <strong>54 d\u00e2n t\u1ed9c anh em</strong> thu\u1ed9c <strong>5 ng\u1eef h\u1ec7 l\u1edbn</strong> (Nam \u00c1, Nam \u0110\u1ea3o, Th\u00e1i\u2013Ka\u0111ai, H\u2019M\u00f4ng\u2013Dao v\u00e0 H\u00e1n\u2013T\u1ea1ng), s\u1edf h\u1eefu c\u1ea3 ch\u1eef Latinh l\u1eabn nh\u1eefng h\u1ec7 ch\u1eef c\u1ed5 truy\u1ec1n th\u1ed1ng \u0111\u1ea7y gi\u00e1 tr\u1ecb nh\u01b0 ch\u1eef Ch\u0103m <strong>Akhar Thrah</strong>, ch\u1eef <strong>Th\u00e1i Vi\u1ec7t</strong> v\u00e0 ch\u1eef <strong>Khmer</strong>.',
            storyP2: 'Trong khi c\u00f4ng ngh\u1ec7 d\u1ecbch m\u00e1y v\u00e0 AI cho ti\u1ebfng Vi\u1ec7t ph\u1ed5 th\u00f4ng ph\u00e1t tri\u1ec3n nh\u01b0 v\u0169 b\u00e3o, ng\u00f4n ng\u1eef c\u00e1c d\u00e2n t\u1ed9c thi\u1ec3u s\u1ed1 v\u1eabn thi\u1ebfu h\u1ee5t d\u1eef li\u1ec7u tr\u1ea7m tr\u1ecdng v\u00e0 n\u1eb1m r\u1ea3i r\u00e1c \u1edf nhi\u1ec1u kho l\u01b0u tr\u1eef kh\u00e1c nhau. <strong>LacViet-MT</strong> (l\u1ea5y t\u00ean t\u1eeb c\u1ed9i ngu\u1ed3n <em>L\u1ea1c Vi\u1ec7t</em>) ra \u0111\u1eddi nh\u01b0 m\u1ed9t n\u1ed7 l\u1ef1c c\u1ed9ng \u0111\u1ed3ng nh\u1eb1m quy t\u1ee5 c\u00e1c b\u1ed9 song ng\u1eef c\u00f4ng khai th\u00e0nh m\u1ed9t chu\u1ea9n m\u1edf s\u1ea1ch s\u1ebd, r\u00f5 ngu\u1ed3n g\u1ed1c v\u00e0 kh\u00f4ng h\u1ec1 sinh gi\u1ea3 b\u1eb1ng LLM.',
            storyP3: 'Ch\u00fang m\u00ecnh mu\u1ed1n chia s\u1ebb r\u1ea5t th\u1eb3ng th\u1eafn: <strong>phi\u00ean b\u1ea3n hi\u1ec7n t\u1ea1i m\u1edbi ch\u1ec9 bao ph\u1ee7 7 ng\u00f4n ng\u1eef m\u1edf (8 t\u1eadp con)</strong> \u2014 ch\u01b0a th\u1ec3 \u0111\u1ea1i di\u1ec7n cho t\u1ea5t c\u1ea3 54 d\u00e2n t\u1ed9c. H\u00e3y xem LacViet-MT nh\u01b0 vi\u00ean g\u1ea1ch n\u1ec1n \u0111\u1ea7u ti\u00ean \u0111\u1ec3 nh\u00e0 nghi\u00ean c\u1ee9u, th\u1ea7y c\u00f4 v\u00e0 b\u00e0 con c\u00e1c d\u00e2n t\u1ed9c c\u00f9ng chung tay ki\u1ec3m \u0111\u1ecbnh v\u00e0 b\u1ed3i \u0111\u1eafp th\u00eam.',
            milestoneKicker: 'H\u00e0nh tr\u00ecnh d\u00e0i h\u01a1i \u00b7 54 d\u00e2n t\u1ed9c Vi\u1ec7t Nam',
            milestoneTitle: '7 Ng\u00f4n ng\u1eef m\u1edf \u0111\u1ea7u ti\u00ean \u2014 C\u00f2n 47+ c\u1ed9ng \u0111\u1ed3ng ph\u00eda tr\u01b0\u1edbc',
            milestoneText: 'L\u1ea5y c\u1ea3m h\u1ee9ng t\u1eeb nh\u1eefng d\u1ef1 \u00e1n g\u00ecn gi\u1eef di s\u1ea3n nh\u01b0 \u0110\u1ed3ng B\u00e0o Vi\u1ec7t Ph\u1ee5c, LacViet-MT mong mu\u1ed1n l\u01b0u gi\u1eef ti\u1ebfng n\u00f3i \u0111\u1ed3ng b\u00e0o trong k\u1ef7 nguy\u00ean s\u1ed1. Ngo\u00e0i 7 ng\u00f4n ng\u1eef m\u1edf, 9 ngu\u1ed3n b\u1ea3n quy\u1ec1n kh\u00e1c (Ba Na, Gia Rai, Bru, M\u01b0\u1eddng, Mn\u00f4ng, Pacoh...) c\u0169ng \u0111\u01b0\u1ee3c ghi nh\u1eadn b\u1eb1ng script t\u00e1i l\u1eadp SHA-256.',
            progressLeft: '7 ng\u00f4n ng\u1eef m\u1edf \u0111\u00e3 \u0111\u00f3ng g\u00f3i',
            progressRight: '54 d\u00e2n t\u1ed9c Vi\u1ec7t Nam',
            progressCaption: 'M\u1ed7i c\u1eb7p c\u00e2u \u0111\u01b0\u1ee3c b\u00e0 con ch\u1ec9nh s\u1eeda v\u00e0 \u0111\u00f3ng g\u00f3p l\u00e0 th\u00eam m\u1ed9t nh\u1ecbp c\u1ea7u g\u00ecn gi\u1eef ti\u1ebfng m\u1eb9 \u0111\u1ebb.',
            famActive: '\u0110\u00e3 c\u00f3 trong b\u1ea3n m\u1edf',
            famSeeking: 'C\u1ea7n c\u1ed9ng \u0111\u1ed3ng \u0111\u00f3ng g\u00f3p',
            famSinoDesc: 'H\u00e0 Nh\u00ec, La H\u1ee7, L\u00f4 L\u00f4, Hoa, Ph\u00f9 L\u00e1, C\u1ed1ng, Si La \u2014 r\u1ea5t mong nh\u1eadn \u0111\u01b0\u1ee3c ngu\u1ed3n d\u1eef li\u1ec7u m\u1edf t\u1eeb c\u1ed9ng \u0111\u1ed3ng',
            famSinoCount: 'Ch\u01b0a c\u00f3 c\u1eb7p m\u1edf',

            ch2Tag: 'Ch\u01b0\u01a1ng II \u00b7 Minh b\u1ea1ch quy tr\u00ecnh',
            ch2Title: 'X\u00e2y d\u1ef1ng t\u1ef1 \u0111\u1ed9ng h\u00f3a \u2014 R\u1ea5t c\u1ea7n ng\u01b0\u1eddi b\u1ea3n \u0111\u1ecba th\u1ea9m \u0111\u1ecbnh',
            ch2Lead: 'L\u00e0m d\u1eef li\u1ec7u c\u1ed9ng \u0111\u1ed3ng tr\u01b0\u1edbc h\u1ebft c\u1ea7n trung th\u1ef1c: m\u00e1y m\u00f3c c\u00f3 th\u1ec3 l\u1ecdc s\u1ea1ch k\u1ef9 thu\u1eadt, nh\u01b0ng kh\u00f4ng th\u1ec3 thay th\u1ebf ng\u01b0\u1eddi b\u1ea3n x\u1ee9.',
            honestBadge: 'L\u1eddi ng\u1ecf minh b\u1ea1ch',
            honestTitle: 'Quy tr\u00ecnh t\u1ef1 \u0111\u1ed9ng t\u1ea5t \u0111\u1ecbnh, 0 c\u00e2u d\u1ecbch gi\u1ea3 LLM \u2014 nh\u01b0ng v\u1eabn c\u1ea7n con ng\u01b0\u1eddi r\u00e0 so\u00e1t',
            honestP1: 'LacViet-MT \u0111\u01b0\u1ee3c x\u00e2y d\u1ef1ng b\u1eb1ng <strong>pipeline t\u1ef1 \u0111\u1ed9ng ho\u00e0n to\u00e0n t\u1ea5t \u0111\u1ecbnh</strong>: thu th\u1eadp ngu\u1ed3n c\u00f4ng khai, chu\u1ea9n h\u00f3a Unicode v\u00e0 h\u1ec7 ch\u1eef vi\u1ebft, gi\u00f3ng h\u00e0ng t\u00e0i li\u1ec7u \u2192 c\u00e2u, l\u1ecdc nhi\u1ec5u v\u00e0 kh\u1eed tr\u00f9ng to\u00e0n c\u1ee5c. Kh\u00f4ng m\u1ed9t b\u1ea3n ghi n\u00e0o \u0111\u01b0\u1ee3c sinh gi\u1ea3 t\u1eeb LLM.',
            honestP2: 'D\u00f9 \u0111\u00e3 qua ki\u1ec3m th\u1eed t\u1ef1 \u0111\u1ed9ng v\u00e0 ch\u1ea5m m\u1eabu ph\u00e2n t\u1ea7ng, <strong>h\u1ec7 th\u1ed1ng t\u1ef1 \u0111\u1ed9ng kh\u00f4ng bao gi\u1edd thay th\u1ebf \u0111\u01b0\u1ee3c ng\u01b0\u1eddi d\u00e2n b\u1ea3n \u0111\u1ecba v\u00e0 nh\u00e0 ng\u00f4n ng\u1eef h\u1ecdc</strong>. S\u1eafc th\u00e1i ph\u01b0\u01a1ng ng\u1eef, ch\u00ednh t\u1ea3 \u0111\u1ecba ph\u01b0\u01a1ng hay s\u1ef1 kh\u00e1c bi\u1ec7t gi\u1eefa m\u1ee5c t\u1eeb \u0111i\u1ec3n v\u00e0 c\u00e2u giao ti\u1ebfp (~93% m\u1ee5c t\u1eeb \u0111i\u1ec3n \u1edf ti\u1ebfng Ch\u0103m, ~70% \u1edf ti\u1ebfng T\u00e0y, b\u1ea3n Khmer m\u1edf theo chu\u1ea9n KH-Standard) r\u1ea5t c\u1ea7n c\u1ed9ng \u0111\u1ed3ng c\u00f9ng \u0111\u00e1nh gi\u00e1 v\u00e0 ho\u00e0n thi\u1ec7n.',
            pipe1: '<strong>Truy xu\u1ea5t ngu\u1ed3n g\u1ed1c tuy\u1ec7t \u0111\u1ed1i:</strong> M\u1ed7i d\u00f2ng d\u1eef li\u1ec7u l\u01b0u r\u00f5 <code>source_id</code>, <code>source_url</code>, <code>license_spdx</code> v\u00e0 <code>doc_id</code>.',
            pipe2: '<strong>B\u1ea3o to\u00e0n nguy\u00ean b\u1ea3n ch\u1eef vi\u1ebft:</strong> Gi\u1eef tr\u1ecdn v\u1eb9n ch\u1eef Ch\u0103m Akhar Thrah, ch\u1eef Th\u00e1i Vi\u1ec7t v\u00e0 ch\u1eef Khmer, kh\u00f4ng l\u00e0m m\u1ea5t d\u1ea5u/k\u00fd t\u1ef1 g\u1ed1c.',
            pipe3: '<strong>Chia t\u1eadp kh\u00f4ng r\u00f2 r\u1ec9 (0 Overlaps):</strong> Chia nguy\u00ean v\u0103n b\u1ea3n, \u0111\u1ed3ng b\u1ed9 gi\u1eefa 2 h\u1ec7 ch\u1eef Ch\u0103m v\u00e0 lo\u1ea1i b\u1ecf <code>20.691</code> c\u1eb7p tr\u00f9ng l\u1eb7p.',
            pipe4: '<strong>M\u1edf c\u1eeda \u0111\u00f3n ph\u1ea3n h\u1ed3i b\u1ea3n \u0111\u1ecba:</strong> M\u1ecdi g\u00f3p \u00fd s\u1eeda l\u1ed7i v\u00e0 b\u1ed5 sung t\u1eeb c\u1ed9ng \u0111\u1ed3ng s\u1ebd \u0111\u01b0\u1ee3c c\u1eadp nh\u1eadt v\u00e0 ghi danh tr\u00e2n tr\u1ecdng.',

            ch3Tag: 'Ch\u01b0\u01a1ng III \u00b7 Ti\u1ebfng n\u00f3i & Ch\u1eef vi\u1ebft s\u1ed1ng',
            ch3Title: 'Kh\u00e1m ph\u00e1 7 Ng\u00f4n ng\u1eef & 4 H\u1ec7 ch\u1eef vi\u1ebft',
            ch3Lead: 'L\u1ecdc theo ng\u1eef h\u1ec7 ho\u1eb7c h\u1ec7 ch\u1eef phi Latinh. M\u1ed7i th\u1ebb tr\u00edch d\u1eabn c\u00e2u song ng\u1eef th\u1ef1c t\u1ebf t\u1eeb t\u1eadp ki\u1ec3m th\u1eed c\u1ee7a LacViet-MT.',
            fAll: 'T\u1ea5t c\u1ea3 (8 t\u1eadp con)',
            fAustronesian: 'Nam \u0110\u1ea3o (3)',
            fKraDai: 'Th\u00e1i\u2013Ka\u0111ai (2)',
            fAustroasiatic: 'Nam \u00c1 (2)',
            fHmongMien: 'H\u2019M\u00f4ng\u2013Dao (1)',
            fNonLatin: 'Ch\u1eef c\u1ed5 / Phi Latinh (3)',
            sampleLabel: 'M\u1eabu song ng\u1eef th\u1ef1c t\u1ebf t\u1eeb d\u1eef li\u1ec7u',
            multiTitle: 'T\u1eadp \u0111\u1ed1i chi\u1ebfu \u0111a ng\u00f4n ng\u1eef (multiway_eval)',
            multiSub: '44 d\u00f2ng song ng\u1eef 4 chi\u1ec1u theo chu\u1ea9n FLORES (UDHR) \u0111\u1eb7t c\u1ea1nh nhau Ti\u1ebfng Vi\u1ec7t, Khmer, H\u2019M\u00f4ng v\u00e0 Th\u00e1i \u0110en.',

            ch4Tag: 'Ch\u01b0\u01a1ng IV \u00b7 \u0110\u1ea1o \u0111\u1ee9c d\u1eef li\u1ec7u & Tri \u00e2n',
            ch4Title: 'Tri \u00e2n c\u00e1c t\u00e1c gi\u1ea3 ngu\u1ed3n & Minh b\u1ea1ch b\u1ea3n quy\u1ec1n',
            ch4Lead: 'M\u1ed7i b\u1ea3n ghi \u0111\u1ec1u ghi nh\u1eadn \u0111\u1ea7y \u0111\u1ee7 t\u00e1c gi\u1ea3 g\u1ed1c v\u00e0 t\u00f4n tr\u1ecdng tuy\u1ec7t \u0111\u1ed1i gi\u1ea5y ph\u00e9p \u2014 d\u1eef li\u1ec7u gi\u1edbi h\u1ea1n b\u1ea3n quy\u1ec1n tuy\u1ec7t \u0111\u1ed1i kh\u00f4ng ph\u00e1t t\u00e1n l\u1ea1i.',
            tierCommTitle: 'M\u1edf cho Th\u01b0\u01a1ng m\u1ea1i',
            tierCommDesc: 'CC-BY-4.0, CC-BY-SA-4.0/3.0, CC-BY-2.0-FR v\u00e0 Unicode UDHR Public. L\u1ecdc <code>license_tier == "open_commercial"</code> khi \u1ee9ng d\u1ee5ng th\u01b0\u01a1ng m\u1ea1i.',
            tierNcTitle: 'M\u1edf Phi th\u01b0\u01a1ng m\u1ea1i',
            tierNcDesc: 'Gi\u1ea5y ph\u00e9p CC-BY-NC-4.0 cho ti\u1ebfng T\u00e0y (thu th\u1eadp c\u00f9ng gi\u00e1o vi\u00ean b\u1ea3n ng\u1eef T\u00e0y) v\u00e0 ti\u1ebfng \u00ca-\u0111\u00ea (NIRVLab), m\u1edf cho nghi\u00ean c\u1ee9u v\u00e0 b\u1ea3o t\u1ed3n.',
            tierReproTitle: 'T\u00e1i l\u1eadp c\u1ee5c b\u1ed9 (Kh\u00f4ng \u0111\u00f3ng g\u00f3i)',
            tierReproDesc: '9 ngu\u1ed3n c\u00f3 b\u1ea3n quy\u1ec1n (TTXVN Khmer Nam B\u1ed9, VOV4, Wycliffe eBibles, Ba Na, Gia Rai, Bru, M\u01b0\u1eddng...) ch\u1ec9 cung c\u1ea5p script t\u00e1i l\u1eadp k\u00e8m m\u00e3 SHA-256.',
            thSource: 'T\u00e1c gi\u1ea3 & Ngu\u1ed3n g\u1ed1c',
            thSubset: 'T\u1eadp con',
            thLicense: 'Gi\u1ea5y ph\u00e9p',
            thPairs: 'S\u1ed1 c\u1eb7p',

            ch5Tag: 'Ch\u01b0\u01a1ng V \u00b7 Chung tay x\u00e2y d\u1ef1ng',
            ch5Title: 'C\u00f9ng c\u1ed9ng \u0111\u1ed3ng g\u00ecn gi\u1eef ti\u1ebfng n\u00f3i \u0111\u1ed3ng b\u00e0o',
            ch5Lead: 'D\u00f9 b\u1ea1n l\u00e0 ng\u01b0\u1eddi d\u00e2n b\u1ea3n \u0111\u1ecba, gi\u00e1o vi\u00ean d\u1ea1y ti\u1ebfng d\u00e2n t\u1ed9c, nh\u00e0 ng\u00f4n ng\u1eef h\u1ecdc hay k\u1ef9 s\u01b0 AI \u2014 s\u1ef1 \u0111\u1ed3ng h\u00e0nh c\u1ee7a b\u1ea1n \u0111\u1ec1u v\u00f4 c\u00f9ng qu\u00fd gi\u00e1.',
            act1Title: '1. R\u00e0 so\u00e1t c\u00f9ng ng\u01b0\u1eddi b\u1ea3n \u0111\u1ecba',
            act1Desc: 'Ph\u00e1t hi\u1ec7n c\u00e2u d\u1ecbch ch\u01b0a t\u1ef1 nhi\u00ean, sai ch\u00ednh t\u1ea3 ho\u1eb7c kh\u00e1c bi\u1ec7t ph\u01b0\u01a1ng ng\u1eef \u1edf T\u00e0y, \u00ca-\u0111\u00ea, Hr\u00ea, Ch\u0103m, Khmer, H\u2019M\u00f4ng, Th\u00e1i \u0110en? H\u00e3y m\u1edf th\u1ea3o lu\u1eadn tr\u00ean Hugging Face \u0111\u1ec3 nh\u00f3m s\u1eeda v\u00e0 ghi danh b\u1ea1n.',
            act1Link: 'M\u1edf th\u1ea3o lu\u1eadn c\u1ed9ng \u0111\u1ed3ng \u2192',
            act2Title: '2. \u0110\u00f3ng g\u00f3p th\u00eam ng\u00f4n ng\u1eef m\u1edbi',
            act2Desc: 'B\u1ea1n n\u00f3i ho\u1eb7c gi\u1ea3ng d\u1ea1y ti\u1ebfng M\u01b0\u1eddng, Ba Na, Gia Rai, N\u00f9ng, Dao, Th\u00e1i, C\u01a1 Tu hay c\u00e1c ng\u00f4n ng\u1eef H\u00e1n\u2013T\u1ea1ng? H\u00e3y li\u00ean h\u1ec7 \u0111\u1ec3 c\u00f9ng x\u00e2y d\u1ef1ng b\u1ed9 c\u00e2u m\u1edf, t\u1ee5c ng\u1eef v\u00e0 b\u1ed9 \u0111\u00e1nh gi\u00e1 chu\u1ea9n con ng\u01b0\u1eddi.',
            act2Link: 'Li\u00ean h\u1ec7 h\u1ee3p t\u00e1c qua Email \u2192',
            act3Title: '3. S\u1eed d\u1ee5ng & \u0110\u00e1nh gi\u00e1 m\u1edf',
            act3Desc: 'T\u1ea3i nhanh m\u1ecdi t\u1eadp song ng\u1eef, l\u1ecdc ri\u00eang c\u00e2u ho\u00e0n ch\u1ec9nh v\u1edbi <code>unit_type == "sentence"</code> ho\u1eb7c th\u1eed nghi\u1ec7m zero-shot \u0111a h\u1ec7 ch\u1eef ch\u1ec9 trong 2 d\u00f2ng Python.',
            act3Link: 'Xem t\u00e0i li\u1ec7u tr\u00ean Hugging Face \u2192',
            footerSub: 'N\u1ed7 l\u1ef1c d\u1eef li\u1ec7u m\u1edf c\u1ed9ng \u0111\u1ed3ng g\u00ecn gi\u1eef ti\u1ebfng n\u00f3i c\u00e1c d\u00e2n t\u1ed9c Vi\u1ec7t Nam cho mai sau.'
        }
    };

    const langButtons = document.querySelectorAll('.lv-lang-btn');
    function applyLanguage(lang) {
        const dict = I18N[lang] || I18N.en;
        document.documentElement.lang = lang === 'vi' ? 'vi' : 'en';
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });
        langButtons.forEach(function (btn) {
            const active = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        try {
            localStorage.setItem('lacviet-lang', lang);
        } catch (_) {}
    }

    langButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            applyLanguage(btn.getAttribute('data-lang') || 'en');
        });
    });

    const savedLang = (function () {
        try {
            return localStorage.getItem('lacviet-lang');
        } catch (_) {
            return null;
        }
    })();
    if (savedLang === 'vi' || savedLang === 'en') {
        applyLanguage(savedLang);
    }

    /**
     * Interactive Language Family & Script Filter
     */
    const filterButtons = document.querySelectorAll('.lv-filter-btn');
    const langCards = document.querySelectorAll('.lv-lang-card');
    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach(function (b) {
                b.classList.toggle('is-active', b === btn);
            });
            langCards.forEach(function (card) {
                const fam = card.getAttribute('data-family');
                const nonLatin = card.getAttribute('data-nonlatin') === 'true';
                const show =
                    filter === 'all' ||
                    (filter === 'non-latin' ? nonLatin : fam === filter);
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    /**
     * Multi-Way UDHR Example Switcher (authentic rows from multiway_eval)
     */
    const MULTIWAY_SAMPLES = [
        {
            vi: 'M\u1ecdi ng\u01b0\u1eddi \u0111\u1ec1u c\u00f3 quy\u1ec1n nh\u1eadp qu\u1ed1c t\u1ecbch c\u1ee7a m\u1ed9t n\u01b0\u1edbc n\u00e0o \u0111\u00f3.',
            khmer: '\u1798\u1793\u17bb\u179f\u17d2\u179f\u1782\u17d2\u179a\u1794\u17cb\u179a\u17bc\u1794 \u1798\u17b6\u1793\u179f\u17b7\u1791\u17d2\u1792\u17b7\u1791\u1791\u17bd\u179b\u1794\u17b6\u1793\u179f\u1789\u17d2\u1787\u17b6\u178f\u17b7\u1798\u17bd\u1799\u17d4',
            hmong: '(lb) Cuat lenx cuat dol muax ndos xangd sheuf gox jix.',
            thai_den: '\uaa8b\uaab4 \uaadb \uaa9d\uaaac\uaaa3 \uaabc\uaa92 \uaaa3\uaab2 \uaa81\uaaab\uaab8\uaa99 \uaab9\uaaa1\uaab7\uaa9a \uaab9\uaa84\uaab1 \uaaa7\uaaba\uaaa7 \uaa95\uaab2\uaaa7 \uaaa3\uaab7\uaa89 \uaadc \uaab9\uaaa3\uaab7\uaa89 \uaabb\uaa92 \uaadd.'
        },
        {
            vi: 'Vi\u1ec7c k\u1ebft h\u00f4n ch\u1ec9 \u0111\u01b0\u1ee3c ti\u1ebfn h\u00e0nh khi c\u00f3 s\u1ef1 \u0111\u1ed3ng \u00fd ho\u00e0n to\u00e0n v\u00e0 t\u1ef1 nguy\u1ec7n c\u1ee7a c\u1ea3 hai b\u00ean.',
            khmer: '\u17a2\u17b6\u1796\u17b6\u17a0\u17cd\u1796\u17b7\u1796\u17b6\u17a0\u17cd\u1793\u17b9\u1784\u17a2\u17b6\u1785\u1794\u17d2\u179a\u1796\u17d2\u179a\u17b9\u178f\u17d2\u178f\u1791\u17c5\u1794\u17b6\u1793 \u179b\u17bb\u17c7\u178f\u17d2\u179a\u17b6\u178f\u17c2\u1798\u17b6\u1793\u1780\u17b6\u179a\u1796\u17d2\u179a\u1798\u1796\u17d2\u179a\u17c0\u1784\u178a\u17c4\u1799\u179f\u17c1\u179a\u17b8 \u1793\u17b7\u1784\u1796\u17c1\u1789\u179b\u17c1\u1789\u1796\u17b8\u17a2\u1793\u17b6\u1782\u178f\u1794\u17d2\u178f\u17b8\u1794\u17d2\u179a\u1796\u1793\u17d2\u1792\u17d4',
            hmong: '(Aob) Zhos muax das dob ncaik box yeus aob fangb youx shab tab buad zil deb njoux, nit zhund uat chongb uat gol.',
            thai_den: '\uaaab\uaab8\uaaa7 \uaab9\uaaa8\uaab1 \uaaa0\uaaba \uaab9\uaaa8\uaab1 \uaaa3\uaab8 \uaabc\uaa92 \uaab9\uaa95\uaab8\uaa89 \uaa8e\uaaac\uaa89 \uaaa0\uaab1\uaaa5 \uaaa3\uaab0\uaaa7 \uaab5\uaaa3\uaa99 \uaab6\uaa8e\uaaa3 \uaabb\uaa8a \uaab9\uaaa8\uaab1 \uaaa7\uaadd.'
        }
    ];

    const multiBtns = document.querySelectorAll('.lv-multiway-btn');
    function renderMultiway(idx) {
        const s = MULTIWAY_SAMPLES[idx] || MULTIWAY_SAMPLES[0];
        const elVi = document.getElementById('mw-vi');
        const elKm = document.getElementById('mw-khmer');
        const elHm = document.getElementById('mw-hmong');
        const elTd = document.getElementById('mw-thaiden');
        if (elVi) elVi.textContent = s.vi;
        if (elKm) elKm.textContent = s.khmer;
        if (elHm) elHm.textContent = s.hmong;
        if (elTd) elTd.textContent = s.thai_den;
        multiBtns.forEach(function (b, i) {
            b.classList.toggle('is-active', i === idx);
        });
    }
    multiBtns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
            renderMultiway(idx);
        });
    });
    renderMultiway(0);

    /**
     * Quick-Start Code Snippet Tabs + 1-Click Copy Buttons
     */
    const CODE_SNIPPETS = {
        multilingual: [
            'from datasets import load_dataset',
            '',
            '# Load all 7 open languages (8 subsets, 102,263 pairs)',
            'ds = load_dataset("HeyDunaX/LacViet-MT")',
            '',
            '# Optional: full sentences only for BLEU / chrF evaluation',
            'test_sent = ds["test"].filter(lambda x: x["unit_type"] == "sentence")'
        ].join('\n'),
        commercial: [
            'from datasets import load_dataset',
            '',
            '# Filter strictly to commercial-compatible open licenses',
            '# (CC-BY-4.0, CC-BY-SA, Unicode UDHR — 69,051 pairs)',
            'ds = load_dataset("HeyDunaX/LacViet-MT")',
            'ds_comm = ds.filter(lambda x: x["license_tier"] == "open_commercial")'
        ].join('\n'),
        bilingual: [
            'from datasets import load_dataset',
            '',
            '# Load clean individual bilingual subsets',
            'ds_tay = load_dataset("HeyDunaX/LacViet-MT", "tay-vi")',
            'ds_ede = load_dataset("HeyDunaX/LacViet-MT", "ede-vi")',
            'ds_cham_akhar = load_dataset("HeyDunaX/LacViet-MT", "cham_akhar-vi")',
            '',
            '# Multi-way FLORES-style UDHR benchmark (vi, khmer, hmong, thai_den)',
            'ds_multi = load_dataset("HeyDunaX/LacViet-MT", "multiway_eval")'
        ].join('\n')
    };

    const codeTarget = document.getElementById('lv-quickstart-code');
    const codeTabs = document.querySelectorAll('.lv-code-tab');
    codeTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            const key = tab.getAttribute('data-snippet');
            if (codeTarget && CODE_SNIPPETS[key]) {
                codeTarget.textContent = CODE_SNIPPETS[key];
            }
            codeTabs.forEach(function (t) {
                t.classList.toggle('is-active', t === tab);
            });
        });
    });

    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const targetId = btn.getAttribute('data-copy-target');
            const target = document.getElementById(targetId);
            if (!target || !navigator.clipboard) return;
            navigator.clipboard.writeText(target.textContent || '').then(function () {
                const prev = btn.textContent;
                btn.textContent = 'Copied!';
                window.setTimeout(function () {
                    btn.textContent = prev;
                }, 1700);
            });
        });
    });

    /**
     * Gentle Scroll Reveal Observer
     */
    const revealEls = document.querySelectorAll('.lv-reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        revealEls.forEach(function (el) {
            io.observe(el);
        });
    } else {
        revealEls.forEach(function (el) {
            el.classList.add('is-visible');
        });
    }
})();
