/**
 * 清洁工具图标集
 * 遵循彩色简约线条风格
 */

const CleaningToolsIcons = {
    // 清洁工具图标集合
    icons: [
        {
            id: 'broom',
            title: '扫把',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M55 20l-10 60" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M40 80h10M40 75h10M40 70h10" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 20c0 0 15-5 40 0" stroke="#8D6E63" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 15c0 0 20-5 50 0l-5 10c0 0-30-5-40 0L30 15z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 15c0 0 5 0 10 1M80 15c0 0-5 0-10 1" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 25c0 0 30-5 40 0" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'mop',
            title: '拖把',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 20v50" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M50 30c0 0-15-5-15 5s15 5 15 5" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 70h20v10H40V70z" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 80h30" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70c0 0 0-5 10-5s10 5 10 5" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 80c0 5 5 10 15 10s15-5 15-10" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 85c0 0 10 5 15 0s15 0 15-5M40 80v5M60 80v5" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 80v10M55 80v10" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M40 75h20M40 85h20" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cleaning-cloth',
            title: '抹布',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40c0-5 5-5 10-5h30c5 0 10 0 10 5v20c0 5-5 5-10 5H35c-5 0-10 0-10-5V40z" fill="#FFE0B2" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 45h50M25 55h50" stroke="#F57C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40v20M40 40v20M50 40v20M60 40v20M70 40v20" stroke="#F57C00" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 40c0 0 0-3 5-3s5 3 5 3M50 40c0 0 0-3 5-3s5 3 5 3" stroke="#F57C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 60c0 0 0 3 5 3s5-3 5-3M50 60c0 0 0 3 5 3s5-3 5-3" stroke="#F57C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 40c0 0 0-1.5 2.5-1.5S40 40 40 40M55 40c0 0 0-1.5 2.5-1.5S60 40 60 40M35 60c0 0 0 1.5 2.5 1.5S40 60 40 60M55 60c0 0 0 1.5 2.5 1.5S60 60 60 60" fill="#FFE0B2" stroke="#F57C00" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sponge',
            title: '海绵',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="25" rx="5" fill="#FFF59D" stroke="#FBC02D" stroke-width="1.5"/>
                <rect x="30" y="40" width="40" height="10" rx="3" fill="#FFEB3B" stroke="#FBC02D" stroke-width="1"/>
                <path d="M30 45h40M30 50h40M30 55h40M30 60h40" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v25M50 40v25M60 40v25" stroke="#FBC02D" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40c0-2.5 2.5-5 5-5s5 2.5 5 5M55 40c0-2.5 2.5-5 5-5s5 2.5 5 5" fill="none" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 65c0 2.5 2.5 5 5 5s5-2.5 5-5M55 65c0 2.5 2.5 5 5 5s5-2.5 5-5" fill="none" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <circle cx="35" cy="45" r="1.5" fill="#FBC02D"/>
                <circle cx="45" cy="55" r="1.5" fill="#FBC02D"/>
                <circle cx="55" cy="45" r="1.5" fill="#FBC02D"/>
                <circle cx="65" cy="55" r="1.5" fill="#FBC02D"/>
            </svg>`
        },
        {
            id: 'cleaning-brush',
            title: '刷子',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 30L40 70" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <rect x="30" y="70" width="20" height="10" rx="2" fill="#FFCC80" stroke="#E65100" stroke-width="1.5"/>
                <path d="M30 75h20" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 70v10M45 70v10" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 80v-5c0 0 0-5 10-5s10 5 10 5v5" stroke="#E65100" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 80c0 5 5 5 10 5s10 0 10-5" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M32 80l2 3M38 80l2 3M44 80l2 3M35 80l2 3M41 80l2 3M47 80l2 3" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dustpan',
            title: '簸箕',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50h40l10 25H40L30 50z" fill="#90A4AE" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 50v-5h40v5" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 50l7.5 25M45 50l5 25M55 50l2.5 25M65 50l5 25" stroke="#607D8B" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45h30" stroke="#607D8B" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 2"/>
                <path d="M70 50l-5-20" stroke="#455A64" stroke-width="3" stroke-linecap="round"/>
                <path d="M65 30h10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 75h30" stroke="#607D8B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60c0 0 15 5 30 0" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'trash-bin',
            title: '垃圾桶',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v40H35V40z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40h40v5H30v-5z" fill="#90A4AE" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 30h30v10H35V30z" fill="#B0BEC5" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30v-5h20v5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 50v20M50 50v20M60 50v20" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40v40M65 40v40" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 60h30" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'vacuum-cleaner',
            title: '吸尘器',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v30H45V30z" fill="#F48FB1" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 60h20v10H40V60z" fill="#F8BBD0" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 70h30v5c0 0-5 5-15 5s-15-5-15-5V70z" fill="#F48FB1" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30c0-5 5-10 5-10s5 5 5 10" fill="#FCE4EC" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 75c0 0 5 5 15 5s15-5 15-5" stroke="#C2185B" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35h10M45 45h10M45 55h10" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65h10" stroke="#FCE4EC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 60v10" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="50" cy="20" r="3" fill="#FCE4EC" stroke="#C2185B" stroke-width="1"/>
                <path d="M65 70c5 0 10 0 10 5s-5 5-10 5" fill="#F8BBD0" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'floor-robot',
            title: '拖地机器人',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#90A4AE" stroke="#455A64" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <path d="M50 40v5M45 50h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#455A64"/>
                <path d="M50 35c-8.28 0-15 6.72-15 15s6.72 15 15 15 15-6.72 15-15-6.72-15-15-15z" stroke="#78909C" stroke-width="1" stroke-dasharray="2 1"/>
                <path d="M60 50c0-5.52-4.48-10-10-10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h5M60 45h5M35 55h5M60 55h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50c0-5.52 4.48-10 10-10s10 4.48 10 10" stroke="#78909C" stroke-width="1" stroke-dasharray="3 1.5"/>
                <circle cx="43" cy="43" r="2" fill="#455A64"/>
                <circle cx="57" cy="43" r="2" fill="#455A64"/>
            </svg>`
        },
        {
            id: 'water-bucket',
            title: '压水桶',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40c0-5 5-5 15-5s15 0 15 5v30c0 5-5 5-15 5s-15 0-15-5V40z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 50h30" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v30M50 40v30M60 40v30" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40c0 0 5-2.5 15-2.5S65 40 65 40" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 70c0 0 5 2.5 15 2.5S65 70 65 70" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 70v-20M45 60h10" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 40c0 0 0-10-5-10s-5 10-5 10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="45" y="25" width="10" height="5" rx="2" fill="#90CAF9" stroke="#0288D1" stroke-width="1"/>
                <path d="M40 40c0 0 5-5 10-5s10 5 10 5" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'laundry-brush',
            title: '洗衣刷',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="15" rx="3" fill="#8D6E63" stroke="#5D4037" stroke-width="1.5"/>
                <rect x="30" y="55" width="40" height="10" rx="2" fill="#FFCC80" stroke="#E65100" stroke-width="1.5"/>
                <path d="M35 40v15M45 40v15M55 40v15M65 40v15" stroke="#5D4037" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 65v-10M45 65v-10M55 65v-10M65 65v-10" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 47.5h40M30 57.5h40" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v-5M60 40v-5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35h20" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65l-2 5M45 65l-2 5M55 65l-2 5M65 65l-2 5" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dishcloth',
            title: '洗碗布',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0 0 0-5 5-5h30c5 0 5 5 5 5v15c0 0 0 5-5 5H35c-5 0-5-5-5-5V40z" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 45h40M30 50h40M30 55h40" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40c0 0 0-2.5 2.5-2.5S40 40 40 40M55 40c0 0 0-2.5 2.5-2.5S60 40 60 40" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 60c0 0 0 2.5 2.5 2.5S40 60 40 60M55 60c0 0 0 2.5 2.5 2.5S60 60 60 60" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40c0 0 5-2.5 10 0s10-2.5 10 0" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60c0 0 5 2.5 10 0s10 2.5 10 0" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'washboard',
            title: '洗衣板',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="25" width="30" height="50" rx="2" fill="#D7CCC8" stroke="#5D4037" stroke-width="1.5"/>
                <rect x="38" y="30" width="24" height="40" rx="1" fill="#EFEBE9" stroke="#5D4037" stroke-width="1"/>
                <path d="M38 35h24M38 40h24M38 45h24M38 50h24M38 55h24M38 60h24M38 65h24" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30v40M50 30v40M55 30v40" stroke="#8D6E63" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M38 32.5l24 5M38 37.5l24 5M38 42.5l24 5M38 47.5l24 5M38 52.5l24 5M38 57.5l24 5M38 62.5l24 5" stroke="#A1887F" stroke-width="0.75" stroke-linecap="round"/>
                <rect x="35" y="75" width="30" height="5" rx="1" fill="#8D6E63" stroke="#5D4037" stroke-width="1"/>
                <circle cx="40" cy="77.5" r="1.5" fill="#5D4037"/>
                <circle cx="60" cy="77.5" r="1.5" fill="#5D4037"/>
            </svg>`
        },
        {
            id: 'cleaning-gloves',
            title: '清洁手套',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45c0-5 0-10 5-10s5 0 5 5v10l10 10v10c0 5-5 5-10 5s-10 0-10-5V45z" fill="#FFF176" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 40v10M40 50l-5 5M40 60v5" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45v15M25 45v15" stroke="#FFF176" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M30 65h-5" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45c0 0-5-5-5-10s2-5 5-5 5 0 5 5-5 10-5 10z" fill="#FFF9C4" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 45c0-5 0-10 5-10s5 0 5 5v10l10 10v10c0 5-5 5-10 5s-10 0-10-5V45z" fill="#FFF176" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 40v10M70 50l-5 5M70 60v5" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 45v15M55 45v15" stroke="#FFF176" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M60 65h-5" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M65 45c0 0-5-5-5-10s2-5 5-5 5 0 5 5-5 10-5 10z" fill="#FFF9C4" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'ladder',
            title: '梯子',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 25l-5 55M65 25l5 55" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M35 30h30M35 40h30M35 50h30M35 60h30M35 70h30" stroke="#8D6E63" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 35h30M35 45h30M35 55h30M35 65h30" stroke="#A1887F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 30v40M60 30v40" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 25h30M35 80h30" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'window-cleaner',
            title: '窗户清洁器',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 20v60" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <rect x="30" y="35" width="40" height="15" rx="2" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M30 42.5h40" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35v15M45 35v15M55 35v15M65 35v15" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="30" y="50" width="40" height="5" fill="#90CAF9" stroke="#0288D1" stroke-width="1"/>
                <path d="M30 55c0 2.5 5 2.5 20 2.5s20 0 20-2.5" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 55v-5" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 38c0 0 5 2 10 0s10 0 10-2" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 47c0 0 5-2 10 0s10 0 10 2" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'floor-wiper',
            title: '地板刮水器',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 20v55" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M30 75h40v5H30v-5z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 75h50" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 75c0-2 5-5 20-5s20 3 20 5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 80c0 2 5 5 20 5s20-3 20-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 75v5M45 75v5M55 75v5M65 75v5" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 70c0 0 5 3 10 0s10 0 10 0" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 85c0 0 5-3 10 0s10 0 10 0" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#A1887F"/>
            </svg>`
        },
        {
            id: 'toilet-brush',
            title: '厕所刷',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M55 20L40 50" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M40 50v30" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M30 50h20v10H30V50z" fill="#F5F5F5" stroke="#616161" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 55h20" stroke="#616161" stroke-width="1" stroke-linecap="round"/>
                <path d="M32 60c0 0 3 10 8 10s8-10 8-10" fill="#E0E0E0" stroke="#616161" stroke-width="1" stroke-linejoin="round"/>
                <path d="M35 50v10M45 50v10" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M32 70c0 0 3 10 8 10s8-10 8-10" fill="#F5F5F5" stroke="#616161" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M34 70l2 5M39 70l1 7M45 70l-1 7" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 80c0 0 0-3 5-3s5 3 5 3" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'duster',
            title: '鸡毛掸子',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 20v30" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/>
                <path d="M40 50h20v10H40V50z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 55h20" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 50v10M55 50v10" stroke="#FFD8A8" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 60c0 10 5 20 20 20s20-10 20-20" fill="#FFECB3" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 60c0 0 5 15 15 15s15-15 15-15" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M32 65l3 10M38 65l2 10M44 65l1 10M50 65v10M56 65l-1 10M62 65l-2 10M68 65l-3 10" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75c0 0 5 5 15 0s15 0 15 0" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'mosquito-killer',
            title: '灭蚊器',
            category: 'cleaning-tools',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="3" fill="#E1BEE7" stroke="#8E24AA" stroke-width="1.5"/>
                <rect x="35" y="35" width="30" height="30" rx="2" fill="#F3E5F5" stroke="#8E24AA" stroke-width="1"/>
                <path d="M40 40h20v20H40V40z" fill="#CE93D8" stroke="#8E24AA" stroke-width="1"/>
                <path d="M35 50h30M50 35v30" stroke="#AB47BC" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 35v30M60 35v30M35 40h30M35 60h30" stroke="#AB47BC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 45l10 10M55 45l-10 10" stroke="#F3E5F5" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#8E24AA"/>
                <path d="M50 70v5c0 0 0 5 10 5" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M60 80h10" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="70" cy="80" r="2" fill="#E1BEE7" stroke="#8E24AA" stroke-width="1"/>
            </svg>`
        }
    ],
    
    // 获取所有清洁工具图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有清洁工具图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个清洁工具图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加清洁工具图标');
        }
    }
};

// 页面加载时自动将清洁工具图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CleaningToolsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CleaningToolsIcons;
}