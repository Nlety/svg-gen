/**
 * 美妆个护图标集 - 化妆品部分
 * 遵循彩色简约线条风格
 */

const CosmeticsIcons = {
    // 化妆品图标集合
    icons: [
        {
            id: 'foundation',
            title: '粉底液',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="30" width="30" height="50" rx="3" fill="#FFECB3" stroke="#FFA000" stroke-width="2" stroke-linejoin="round"/>
                <rect x="40" y="35" width="20" height="40" rx="2" fill="#FFF8E1" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M35 40h30M35 45h30M35 50h30" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 75l-5 10M55 75l5 10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 80h20" stroke="#FFA000" stroke-width="2" stroke-linecap="round"/>
                <path d="M42.5 30v-5h15v5" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M43 20h14v5H43z" fill="#FFD54F" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M45 60c0 0 5-10 10 0" stroke="#FFCA28" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="40" y="35" width="20" height="10" rx="2" fill="#FFFFFF" opacity="0.4"/>
            </svg>`
        },
        {
            id: 'concealer',
            title: '遮瑕膏',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 25h20v60H40V25z" fill="#F5F5F5" stroke="#616161" stroke-width="2" stroke-linejoin="round"/>
                <path d="M42 27h16v10H42V27z" fill="#EEEEEE" stroke="#616161" stroke-width="1.5"/>
                <path d="M42 37h16v43H42V37z" fill="#FFFFFF" stroke="#616161" stroke-width="1.5"/>
                <path d="M40 55h20M40 45h20M40 65h20" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 80v5M55 80v5" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 85h10" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="8" fill="#FFD54F" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M46 50c0 0 2-2 4-2s4 2 4 2" stroke="#FFA000" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 30h16" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'lipstick',
            title: '口红',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 70l-5-40h20l-5 40H45z" fill="#F44336" stroke="#B71C1C" stroke-width="2" stroke-linejoin="round"/>
                <rect x="42.5" y="70" width="15" height="15" rx="1" fill="#E53935" stroke="#B71C1C" stroke-width="1.5"/>
                <path d="M42.5 70h15M42.5 75h15M42.5 80h15" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30l-5 5v15h10V35l-5-5z" fill="#E57373" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 20v10M45 35h10" stroke="#B71C1C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M46 55c0 0 2-2 4-2s4 2 4 2" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30v40M55 30v40" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'eyeshadow',
            title: '眼影',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="30" rx="2" fill="#9E9E9E" stroke="#424242" stroke-width="2"/>
                <rect x="30" y="45" width="40" height="20" rx="1" fill="#EEEEEE" stroke="#424242" stroke-width="1.5"/>
                <circle cx="35" cy="50" r="5" fill="#9C27B0" stroke="#6A1B9A" stroke-width="1"/>
                <circle cx="35" cy="60" r="5" fill="#1E88E5" stroke="#0D47A1" stroke-width="1"/>
                <circle cx="45" cy="50" r="5" fill="#EF5350" stroke="#B71C1C" stroke-width="1"/>
                <circle cx="45" cy="60" r="5" fill="#66BB6A" stroke="#2E7D32" stroke-width="1"/>
                <circle cx="55" cy="50" r="5" fill="#FF9800" stroke="#E65100" stroke-width="1"/>
                <circle cx="55" cy="60" r="5" fill="#AB47BC" stroke="#6A1B9A" stroke-width="1"/>
                <circle cx="65" cy="50" r="5" fill="#FFD54F" stroke="#F57F17" stroke-width="1"/>
                <circle cx="65" cy="60" r="5" fill="#7E57C2" stroke="#4527A0" stroke-width="1"/>
                <line x1="30" y1="55" x2="70" y2="55" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="25" y="40" width="50" height="30" rx="2" fill="none" stroke="#424242" stroke-width="2"/>
                <path d="M45 35c0 0 5-5 10 0" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35h20" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'mascara',
            title: '睫毛膏',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="45" y="40" width="10" height="40" rx="2" fill="#212121" stroke="#000000" stroke-width="1.5"/>
                <path d="M45 50h10M45 60h10M45 70h10" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <rect x="40" y="20" width="20" height="20" rx="3" fill="#9C27B0" stroke="#6A1B9A" stroke-width="2"/>
                <path d="M40 25h20M40 30h20M40 35h20" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40v-20M55 40v-20" stroke="#BA68C8" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M47 20c0-1 1.5-3 3-3s3 2 3 3" stroke="#6A1B9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 80h20" stroke="#000000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 20c0 0 4-3 10-3s10 3 10 3" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 17v-5" stroke="#6A1B9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 10c-3 0-3 2 0 2s3 2 0 2" stroke="#6A1B9A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'eyebrow-pencil',
            title: '眉笔',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 65l5-45h20l5 45H35z" fill="#795548" stroke="#4E342E" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 65l-5 15h40l-5-15" fill="#8D6E63" stroke="#4E342E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 35h30M35 45h30M35 55h30" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 20h20" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 80h20" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M32 75l7.5-10M68 75l-7.5-10" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65v-45M55 65v-45" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 50c0 0 10-5 15-5s15 5 15 5" stroke="#A1887F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 15c0 0 0-2.5 5-2.5s5 2.5 5 2.5" stroke="#4E342E" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'blush',
            title: '腮红',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#FFECB3" stroke="#FF8A65" stroke-width="2"/>
                <circle cx="50" cy="50" r="20" fill="#FFCCBC" stroke="#FF8A65" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="15" fill="#FFAB91" stroke="#FF8A65" stroke-width="1"/>
                <path d="M40 45c1-1 3-2 5-2s4 1 5 2" stroke="#FF5722" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 45c1-1 3-2 5-2s4 1 5 2" stroke="#FF5722" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50c0 0 5 10 15 10s15-10 15-10" stroke="#FF8A65" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45h30M35 55h30" stroke="#FFCCBC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 45c0 0 5-5 20-5s20 5 20 5" stroke="#FF8A65" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v50" stroke="#FFCCBC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 50h50" stroke="#FFCCBC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'highlighter',
            title: '高光',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="3" fill="#E1F5FE" stroke="#0288D1" stroke-width="2"/>
                <rect x="35" y="35" width="30" height="30" rx="2" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M30 40h40M30 50h40M30 60h40" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 30v40M50 30v40M60 30v40" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35l30 30M65 35l-30 30" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50l5-5l5 5l5-5l5 5" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 70l-5 10h40l-5-10" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M38 75l2-5M62 75l-2-5" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50a15 15 0 0 0 30 0a15 15 0 0 0-30 0" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'contour',
            title: '修容',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="3" fill="#D7CCC8" stroke="#5D4037" stroke-width="2"/>
                <path d="M35 35h30v30H35V35z" fill="#BCAAA4" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 40h40M30 50h40M30 60h40" stroke="#A1887F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 30v40M50 30v40M60 30v40" stroke="#A1887F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35l30 30M65 35l-30 30" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 70l-5 10h40l-5-10" fill="#BCAAA4" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M37.5 75l2.5-5M62.5 75l-2.5-5" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50c0-5 5-10 15-10s15 5 15 10s-5 10-15 10s-15-5-15-10z" fill="#8D6E63" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M40 50c0-2.5 2.5-5 10-5s10 2.5 10 5s-2.5 5-10 5s-10-2.5-10-5z" fill="#A1887F" stroke="#5D4037" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'loose-powder',
            title: '散粉',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="60" r="20" fill="#FFEBEE" stroke="#E57373" stroke-width="2"/>
                <circle cx="50" cy="60" r="15" fill="#FFCDD2" stroke="#E57373" stroke-width="1.5"/>
                <path d="M35 60h30M50 45v30" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M36 46c5-5 10-6 14-6s9 1 14 6" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M36 74c5 5 10 6 14 6s9-1 14-6" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v-10" stroke="#E57373" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="40" y="20" width="20" height="10" rx="5" fill="#F8BBD0" stroke="#E57373" stroke-width="1.5"/>
                <path d="M42 25h16" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60c0-5 5-10 10-10s10 5 10 10s-5 10-10 10s-10-5-10-10z" fill="#FFFFFF" opacity="0.5"/>
                <path d="M37.5 52.5l2.5-2.5M42.5 47.5l2.5-2.5" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 47.5l2.5-2.5M60 52.5l2.5-2.5" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pressed-powder',
            title: '粉饼',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#FAFAFA" stroke="#757575" stroke-width="2"/>
                <circle cx="50" cy="50" r="20" fill="#FFEBEE" stroke="#757575" stroke-width="1.5"/>
                <path d="M35 50h30M50 35v30" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35l30 30M65 35l-30 30" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 50m-15 0a15 15 0 1 0 30 0a15 15 0 1 0 -30 0" stroke="#BDBDBD" stroke-width="1" stroke-dasharray="2 2"/>
                <circle cx="50" cy="50" r="10" fill="#FFCDD2" stroke="#EF9A9A" stroke-width="1"/>
                <path d="M35 25h30" stroke="#757575" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 25c0 0 0-5 15-5s15 5 15 5" stroke="#757575" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v-10" stroke="#757575" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 50h16M50 42v16" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'perfume',
            title: '香水',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="45" width="30" height="35" rx="5" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2"/>
                <rect x="40" y="50" width="20" height="25" rx="3" fill="#F3E5F5" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M40 60h20M35 60h5M65 60h-5" stroke="#BA68C8" stroke-width="1" stroke-linecap="round"/>
                <rect x="45" y="30" width="10" height="15" rx="1" fill="#9C27B0" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M45 40h10M45 35h10" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30V20h10v10" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M47.5 20v-5h5v5" stroke="#8E24AA" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 70c0 0 5-2.5 10 0s10 0 10-2.5" stroke="#CE93D8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 15c-2.5 0-2.5-2.5 0-2.5s2.5-2.5 0-2.5" stroke="#8E24AA" stroke-width="1" stroke-linecap="round"/>
                <path d="M44 65c-1-1-1-3 1-3s2 2 1 3" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 58c-1-1-1-3 1-3s2 2 1 3" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 63c-1-1-1-3 1-3s2 2 1 3" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'makeup-brush',
            title: '化妆刷',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 20L30 50l5 5L65 25l-5-5z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 55l-15 25l5 5l20-20l-10-10z" fill="#A1887F" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 25l10-10l-5-5l-10 10l5 5z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45l5 5M40 40l5 5M45 35l5 5M50 30l5 5M55 25l5 5" stroke="#FFA726" stroke-width="1" stroke-linecap="round"/>
                <path d="M20 80l5 5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50l-5 5M35 45l-5 5M40 40l-5 5M45 35l-5 5M50 30l-5 5M55 25l-5 5" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M65 25l5-5M70 20l5-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 60l-5 5M25 65l-5 5" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55l-15 25" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55l-5 5l-5 5l-3 8l-2 7l5 5l7-2l8-3l5-5l5-5" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'beauty-blender',
            title: '美妆蛋',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 30c8 0 15 5 15 15c0 10-7 25-15 25s-15-15-15-25c0-10 7-15 15-15z" fill="#F48FB1" stroke="#EC407A" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45c0-5 5-10 10-10s10 5 10 10" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 60c2 3 4 5 7 5s5-2 7-5" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h30M50 30v40" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <ellipse cx="50" cy="45" rx="8" ry="5" fill="#FFFFFF" opacity="0.5"/>
                <path d="M45 42c0 0 2-2 5-2s5 2 5 2" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 48c0 0 2 2 5 2s5-2 5-2" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 55c0 0 3-3 8-3s8 3 8 3" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'makeup-remover',
            title: '卸妆产品',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v50H35V30z" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30M35 50h30M35 60h30" stroke="#BA68C8" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="40" y="35" width="20" height="40" rx="2" fill="#F3E5F5" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#BA68C8" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 30v-5c0-5 5-5 10-5s10 0 10 5v5" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="20" r="3" fill="#CE93D8" stroke="#8E24AA" stroke-width="1"/>
                <path d="M45 50c0 0 2-2 5-2s5 2 5 2" stroke="#BA68C8" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 40c0 0 3-3 8-3s8 3 8 3" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 60c0 0 3 3 8 3s8-3 8-3" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 65c0-2 3-5 8-5s8 3 8 5" fill="#F5F5F5" opacity="0.3"/>
            </svg>`
        },
        {
            id: 'face-mask',
            title: '面膜',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 25h40v50H30V25z" fill="#B2EBF2" stroke="#00ACC1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 30h30v40H35V30z" fill="#E0F7FA" stroke="#00ACC1" stroke-width="1.5"/>
                <path d="M35 40h30M35 50h30M35 60h30" stroke="#4DD0E1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 35h20M40 45h20M40 55h20M40 65h20" stroke="#80DEEA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35v30M55 35v30" stroke="#4DD0E1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <ellipse cx="43" cy="45" rx="3" ry="5" fill="#26C6DA" stroke="#00ACC1" stroke-width="1"/>
                <ellipse cx="57" cy="45" rx="3" ry="5" fill="#26C6DA" stroke="#00ACC1" stroke-width="1"/>
                <path d="M45 55c0 0 2 2 5 2s5-2 5-2" stroke="#00ACC1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 70v5M50 20v5" stroke="#00ACC1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 75h26" stroke="#00ACC1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'face-cream',
            title: '面霜',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="60" r="20" fill="#FFEBEE" stroke="#E57373" stroke-width="2"/>
                <path d="M35 60h30M50 45v30" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50c-2.5 0-5 2.5-5 5s0 5 0 10c0 5 5 10 10 10s10-5 10-10c0-5 0-7.5 0-10s-2.5-5-5-5" fill="#FFCDD2" stroke="#E57373" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 35v-5" stroke="#E57373" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="40" y="20" width="20" height="10" rx="5" fill="#F8BBD0" stroke="#E57373" stroke-width="1.5"/>
                <path d="M42 25h16" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60c0-2 2-5 10-5s10 3 10 5" fill="#FFFFFF" opacity="0.5"/>
                <ellipse cx="50" cy="60" rx="10" ry="5" stroke="#EF9A9A" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M50 65c-5 0-7-2-7-5M50 65c5 0 7-2 7-5" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55c0 0 2-2 5-2s5 2 5 2" stroke="#E57373" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'toner',
            title: '爽肤水',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v45H35V35z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 40h20v35H40V40z" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M35 45h30M35 55h30M35 65h30" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M42.5 65c0 0 2.5 5 7.5 5s7.5-5 7.5-5" stroke="#42A5F5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 45h10M45 50h10M45 55h10M45 60h10" stroke="#42A5F5" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35c0-5 5-5 15-5s15 0 15 5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 30v-10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M46 20h8" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v35M60 40v35" stroke="#90CAF9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 70c0 0 1 2.5 5 2.5s5-2.5 5-2.5" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#FFFFFF" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'essence',
            title: '精华液',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="40" width="20" height="40" rx="3" fill="#FFF9C4" stroke="#FBC02D" stroke-width="2"/>
                <rect x="42.5" y="45" width="15" height="30" rx="2" fill="#FFFDE7" stroke="#FBC02D" stroke-width="1.5"/>
                <path d="M40 50h20M40 60h20M40 70h20" stroke="#FDD835" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#FFEE58" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40V25c0-2.5 2.5-5 5-5s5 2.5 5 5v15" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="25" r="3" fill="#FFF9C4" stroke="#FBC02D" stroke-width="1"/>
                <path d="M50 20v-5" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75c0 0 2 3 5 3s5-3 5-3" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="5" fill="#FFFFFF" opacity="0.3" stroke="#FDD835" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M45 45v30M55 45v30" stroke="#FFEE58" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'sunscreen',
            title: '防晒霜',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v35c0 5-5 5-15 5s-15 0-15-5V40z" fill="#FFE0B2" stroke="#FB8C00" stroke-width="2" stroke-linejoin="round"/>
                <rect x="40" y="45" width="20" height="30" rx="2" fill="#FFF3E0" stroke="#FB8C00" stroke-width="1.5"/>
                <path d="M35 50h30M35 60h30M35 70h30" stroke="#FFB74D" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5l5-15 5 15v5" fill="#FFCC80" stroke="#FB8C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 20l-5 15M50 20l5 15" stroke="#FB8C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 15c0 0 0-5 5-5M50 15c0 0 0-5-5-5" stroke="#FB8C00" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="60" r="5" fill="#FFFFFF" opacity="0.3"/>
                <path d="M46 60c0 0 1-2 4-2s4 2 4 2" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45v30M60 45v30" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'makeup-palette',
            title: '彩妆盘',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="35" rx="3" fill="#9E9E9E" stroke="#424242" stroke-width="2"/>
                <rect x="30" y="40" width="40" height="25" rx="2" fill="#F5F5F5" stroke="#424242" stroke-width="1.5"/>
                <circle cx="35" cy="45" r="4" fill="#F44336" stroke="#B71C1C" stroke-width="1"/>
                <circle cx="45" cy="45" r="4" fill="#FFEB3B" stroke="#F57F17" stroke-width="1"/>
                <circle cx="55" cy="45" r="4" fill="#4CAF50" stroke="#1B5E20" stroke-width="1"/>
                <circle cx="65" cy="45" r="4" fill="#2196F3" stroke="#0D47A1" stroke-width="1"/>
                <circle cx="35" cy="55" r="4" fill="#9C27B0" stroke="#4A148C" stroke-width="1"/>
                <circle cx="45" cy="55" r="4" fill="#FF9800" stroke="#E65100" stroke-width="1"/>
                <circle cx="55" cy="55" r="4" fill="#795548" stroke="#3E2723" stroke-width="1"/>
                <circle cx="65" cy="55" r="4" fill="#607D8B" stroke="#263238" stroke-width="1"/>
                <path d="M30 50h40" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 40v25M50 40v25M60 40v25" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="70" y="45" width="5" height="15" rx="1" fill="#BDBDBD" stroke="#424242" stroke-width="1"/>
                <path d="M72.5 45v15" stroke="#757575" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'nail-polish',
            title: '指甲油',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 60V40h10v20c0 5-2 10-5 10s-5-5-5-10z" fill="#E91E63" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 40l-5-5h20l-5 5" fill="#F8BBD0" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35l5-15h10l5 15" fill="#F06292" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 20v15M55 20v15" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 25h10M45 30h10" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45h10M45 50h10M45 55h10" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M47.5 60c0 0 1-3 2.5-3s2.5 3 2.5 3" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M47.5 40v10M52.5 40v10" stroke="#F06292" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="50" cy="40" r="2" fill="#FFFFFF" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'eyeliner',
            title: '眼线笔',
            category: 'cosmetics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="45" y="35" width="10" height="45" rx="2" fill="#212121" stroke="#000000" stroke-width="1.5"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35l-5-15h10L50 35z" fill="#9E9E9E" stroke="#424242" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 20h10" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 25h10M45 30h10" stroke="#757575" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 15v5" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 20l-2-5M53 20l2-5" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v45M55 35v45" stroke="#424242" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M47.5 75c0 0 1 3 2.5 3s2.5-3 2.5-3" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 35l-3-10M52 35l3-10" stroke="#757575" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有化妆品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有化妆品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个化妆品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加化妆品图标');
        }
    }
};

// 页面加载时自动将化妆品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CosmeticsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CosmeticsIcons;
}