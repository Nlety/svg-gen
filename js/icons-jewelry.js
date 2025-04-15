/**
 * 珠宝配饰图标集-珠宝首饰
 * 遵循彩色简约线条风格
 */

const JewelryIcons = {
    // 珠宝首饰图标集合
    icons: [
        {
            id: 'diamond-ring',
            title: '钻石戒指',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="45" r="10" fill="#E8F5E9" stroke="#2E7D32" stroke-width="1.5" opacity="0.8"/>
                <path d="M45 45l5-8 5 8-5 8-5-8z" fill="#C8E6C9" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M47 41l3-4 3 4M47 49l3 4 3-4" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45h16M50 37v16" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45c0-8 5-15 10-15s10 7 10 15-5 15-10 15-10-7-10-15z" fill="none" stroke="#FFC107" stroke-width="2"/>
                <path d="M38 45c0 0-3 5-3 10s3 10 3 10h24c0 0 3-5 3-10s-3-10-3-10H38z" fill="#FFC107" stroke="#FF8F00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 55v10h30V55" stroke="#FF8F00" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 55c0 0 3 5 8 5s8-5 8-5" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'gold-necklace',
            title: '黄金项链',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 30c-15 0-25 15-25 20s10 20 25 20 25-15 25-20-10-20-25-20z" fill="none" stroke="#FFC107" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M50 25v10M50 65v10" stroke="#FFC107" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M32 35c6 10 12 20 18 30M68 35c-6 10-12 20-18 30" stroke="#FFC107" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 42c5 5 10 8 20 8s15-3 20-8M30 58c5-5 10-8 20-8s15 3 20 8" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 25c0-2.8 2.2-5 5-5h6c2.8 0 5 2.2 5 5s-2.2 5-5 5h-6c-2.8 0-5-2.2-5-5z" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M42 75c0-2.8 2.2-5 5-5h6c2.8 0 5 2.2 5 5s-2.2 5-5 5h-6c-2.8 0-5-2.2-5-5z" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M47 25h6M47 75h6" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'platinum-bracelet',
            title: '白金手镯',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="20" ry="15" fill="none" stroke="#BDBDBD" stroke-width="2.5" stroke-linecap="round"/>
                <ellipse cx="50" cy="50" rx="17" ry="12" fill="none" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50c0 0 5-10 20-10s20 10 20 10" stroke="#F5F5F5" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 47c0 0 5-4 15-4s15 4 15 4" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50c0 0 5 10 20 10s20-10 20-10" stroke="#9E9E9E" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 53c0 0 5 4 15 4s15-4 15-4" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 42v16M60 42v16" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 2"/>
                <path d="M38 44l4-4M58 44l4-4M38 56l4 4M58 56l4 4" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#E0E0E0"/>
            </svg>`
        },
        {
            id: 'gold-earrings',
            title: 'K金耳环',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="35" cy="45" r="10" fill="none" stroke="#FFC107" stroke-width="2"/>
                <circle cx="65" cy="45" r="10" fill="none" stroke="#FFC107" stroke-width="2"/>
                <path d="M35 35v-10M65 35v-10" stroke="#FFC107" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 25h-5c0-2.8 2.2-5 5-5s5 2.2 5 5h-5z" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 25h-5c0-2.8 2.2-5 5-5s5 2.2 5 5h-5z" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h-10M65 45h10" stroke="#FFC107" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55c3-3 5-5 0-10M65 55c-3-3-5-5 0-10" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M30 22.5h10M60 22.5h10" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <circle cx="35" cy="45" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="65" cy="45" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'pearl-pendant',
            title: '珍珠吊坠',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="12" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M48 42c1.5-2.5 3-2.5 4 0s2.5 2.5 0 5-2.5 2.5-4 0-1.5-2.5 0-5z" fill="#FFFFFF" opacity="0.8"/>
                <path d="M50 38v-10M50 62v5" stroke="#BDBDBD" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="3" fill="#FFD54F" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M50 28l-4 8h8l-4-8z" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M46 36h8" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 50c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8-8-3.6-8-8z" stroke="#E0E0E0" stroke-width="1" stroke-dasharray="2 1"/>
                <path d="M50 67l-4 8h8l-4-8z" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M46 75h8" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 47c0 0 2.5 3 5 3s5-3 5-3" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'jade-pendant',
            title: '翡翠玉器',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v20H40V40z" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 40v20M55 40v20M40 45h20M40 55h20" stroke="#66BB6A" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v10M50 60v10" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M47 25h6" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 43l14 14M57 43l-14 14" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10" stroke="#66BB6A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2" fill="none"/>
                <path d="M47 70l3 5 3-5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'silver-jewelry',
            title: '银饰品',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0 0 5-10 20-10s20 10 20 10-5 10-20 10-20-10-20-10z" fill="none" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M35 50c0 0 3.75-5 15-5s15 5 15 5-3.75 5-15 5-15-5-15-5z" fill="#E0E0E0" stroke="#9E9E9E" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="2" fill="#9E9E9E"/>
                <path d="M36 46l28 8M36 54l28-8" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v10M50 60v10" stroke="#BDBDBD" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 30h10M45 70h10" stroke="#BDBDBD" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45c0 0 5-2 10-2s10 2 10 2M40 55c0 0 5 2 10 2s10-2 10-2" stroke="#F5F5F5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'crystal-jewelry',
            title: '水晶饰品',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 35l-10 10v20l10 10 10-10V45L50 35z" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 35v40M40 45h20M40 65h20" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40l10 10M45 70l10-10" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v10M50 75v-10" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="20" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M47 20h6" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 42l16 16M58 42l-16 16" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55c0 0 2.5-2.5 5-2.5s5 2.5 5 2.5-2.5 2.5-5 2.5-5-2.5-5-2.5z" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <path d="M45 45l5 5 5-5M45 65l5-5 5 5" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'amber-jewelry',
            title: '琥珀饰品',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 45c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5"/>
                <path d="M45 45c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5z" fill="#FFB74D" stroke="#E65100" stroke-width="1"/>
                <path d="M47 43c0 0 1.5-1 3-1s3 1 3 1-1.5 1-3 1-3-1-3-1zM47 47c0 0 1.5 1 3 1s3-1 3-1-1.5-1-3-1-3 1-3 1z" fill="#FFF3E0" stroke="#F57C00" stroke-width="0.75"/>
                <path d="M42 45h16M50 37v16" stroke="#F57C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v10M50 55v10" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M46 42l8 6M46 48l8-6" stroke="#FFCC80" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="20" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M47 20h6" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65l5 10 5-10z" fill="#FFB74D" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'colored-gemstone',
            title: '彩宝饰品',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l15-10 15 10-15 20-15-20z" fill="#E1BEE7" stroke="#6A1B9A" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30" stroke="#6A1B9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45l10 20M60 45l-10 20" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v30" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45l16-10M58 45l-16-10" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v10M50 65v10" stroke="#6A1B9A" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="20" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M47 20h6" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40l5-5 5 5M45 55l5 10 5-10" stroke="#9C27B0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 45l5-3M60 45l-5-3" stroke="#9C27B0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ruby',
            title: '红宝石',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l15-15 15 15-15 20-15-20z" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30" stroke="#B71C1C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45l10 20M60 45l-10 20" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v35" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45l8-15M58 45l-8-15" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#F44336" stroke="#B71C1C" stroke-width="1"/>
                <path d="M48 48l4 4M52 48l-4 4" stroke="#FFCDD2" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 40l20 10M40 50l20-10" stroke="#EF9A9A" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M50 20v10M50 65v10" stroke="#B71C1C" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 47c0 0 2.5-1.5 5-1.5s5 1.5 5 1.5-2.5 1.5-5 1.5-5-1.5-5-1.5z" fill="#FFEBEE" opacity="0.7"/>
            </svg>`
        },
        {
            id: 'sapphire',
            title: '蓝宝石',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l15-15 15 15-15 20-15-20z" fill="#BBDEFB" stroke="#0D47A1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30" stroke="#0D47A1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45l10 20M60 45l-10 20" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v35" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45l8-15M58 45l-8-15" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#2196F3" stroke="#0D47A1" stroke-width="1"/>
                <path d="M48 48l4 4M52 48l-4 4" stroke="#BBDEFB" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 40l20 10M40 50l20-10" stroke="#64B5F6" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M50 20v10M50 65v10" stroke="#0D47A1" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 47c0 0 2.5-1.5 5-1.5s5 1.5 5 1.5-2.5 1.5-5 1.5-5-1.5-5-1.5z" fill="#E3F2FD" opacity="0.7"/>
            </svg>`
        },
        {
            id: 'emerald',
            title: '绿宝石',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l15-15 15 15-15 20-15-20z" fill="#C8E6C9" stroke="#1B5E20" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30" stroke="#1B5E20" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45l10 20M60 45l-10 20" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v35" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45l8-15M58 45l-8-15" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#4CAF50" stroke="#1B5E20" stroke-width="1"/>
                <path d="M48 48l4 4M52 48l-4 4" stroke="#C8E6C9" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 40l20 10M40 50l20-10" stroke="#81C784" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M50 20v10M50 65v10" stroke="#1B5E20" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 47c0 0 2.5-1.5 5-1.5s5 1.5 5 1.5-2.5 1.5-5 1.5-5-1.5-5-1.5z" fill="#E8F5E9" opacity="0.7"/>
            </svg>`
        },
        {
            id: 'diamond-earrings',
            title: '钻石耳钉',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50l5-5 5 5-5 5-5-5z" fill="#E0F7FA" stroke="#0097A7" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 50l-5-5-5 5 5 5 5-5z" fill="#E0F7FA" stroke="#0097A7" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 40v10M65 40v10" stroke="#0097A7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50h10M60 50h10" stroke="#B2EBF2" stroke-width="1" stroke-linecap="round"/>
                <path d="M33 48l8 4M67 48l-8 4" stroke="#B2EBF2" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 40c0-2.8 2.2-5 5-5s5 2.2 5 5M65 40c0-2.8-2.2-5-5-5s-5 2.2-5 5" stroke="#0097A7" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M40 35h-10M60 35h10" stroke="#0097A7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 48l-2 4M60 48l2 4" stroke="#80DEEA" stroke-width="0.75" stroke-linecap="round"/>
                <circle cx="40" cy="50" r="2" fill="#26C6DA" stroke="#0097A7" stroke-width="0.75"/>
                <circle cx="60" cy="50" r="2" fill="#26C6DA" stroke="#0097A7" stroke-width="0.75"/>
                <path d="M38 47l4 6M62 47l-4 6" stroke="#E0F7FA" stroke-width="0.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bracelet',
            title: '手链',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-8 8-15 20-15s20 7 20 15-8 15-20 15-20-7-20-15z" fill="none" stroke="#FFC107" stroke-width="2"/>
                <path d="M32 50c0-6 8-12 18-12s18 6 18 12-8 12-18 12-18-6-18-12z" fill="none" stroke="#FFD54F" stroke-width="1.5"/>
                <circle cx="35" cy="50" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="45" cy="42" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="55" cy="42" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="65" cy="50" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="55" cy="58" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="45" cy="58" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <path d="M36 47l8-5M46 42h8M64 47l-8-5M64 53l-8 5M46 58h8M36 53l8 5" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 50c0-1 0-1 0.5-1.5s1-0.5 1.5-0.5 1 0 1.5 0.5 0.5 0.5 0.5 1.5-0 1-0.5 1.5-1 0.5-1.5 0.5-1-0-1.5-0.5-0.5-0.5-0.5-1.5z" fill="#FFFFFF" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'ankle-bracelet',
            title: '脚链',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 50c0-10 10-20 25-20s25 10 25 20-10 20-25 20-25-10-25-20z" fill="none" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M28 50c0-8 8-17 22-17s22 9 22 17-8 17-22 17-22-9-22-17z" fill="none" stroke="#E0E0E0" stroke-width="1.5"/>
                <circle cx="30" cy="50" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="38" cy="38" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="50" cy="33" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="62" cy="38" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="70" cy="50" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="62" cy="62" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="50" cy="67" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <circle cx="38" cy="62" r="2.5" fill="#BDBDBD" stroke="#757575" stroke-width="1"/>
                <path d="M31 48l6-10M39 38h10M61 38l8 10M69 52l-6 10M61 62h-10M39 62l-7-10" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#F5F5F5" stroke="#757575" stroke-width="1.5"/>
                <path d="M48 47l4 6M52 47l-4 6" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'brooch',
            title: '胸针',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50c0-8.3 6.7-15 15-15s15 6.7 15 15-6.7 15-15 15-15-6.7-15-15z" fill="#F8BBD0" stroke="#C2185B" stroke-width="2"/>
                <path d="M40 50c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10z" fill="#F48FB1" stroke="#C2185B" stroke-width="1.5"/>
                <path d="M45 50c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5z" fill="#FCE4EC" stroke="#C2185B" stroke-width="1"/>
                <path d="M47 47l6 6M53 47l-6 6" stroke="#E91E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v10M50 55v10M35 50h10M55 50h10" stroke="#FCE4EC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40l20 20M60 40l-20 20" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 35c0 0 5-5 20-5s20 5 20 5" stroke="#C2185B" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M30 35v-5h40v5" stroke="#C2185B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 30h30" stroke="#E91E63" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#FCE4EC" stroke="#C2185B" stroke-width="0.5"/>
            </svg>`
        },
        {
            id: 'tie-pin',
            title: '领针',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v40H40V30z" fill="#B39DDB" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30l10 10 10-10" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 35v30M55 35v30" stroke="#7E57C2" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45h10M45 55h10" stroke="#D1C4E9" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40h10M30 60h10" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
                <circle cx="33" cy="40" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <circle cx="33" cy="60" r="3" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M32 37l2 6M32 63l2-6" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v-5M50 70v5" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 25h10M45 75h10" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cufflinks',
            title: '袖扣',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="15" height="20" rx="2" fill="#CFD8DC" stroke="#37474F" stroke-width="1.5"/>
                <rect x="55" y="40" width="15" height="20" rx="2" fill="#CFD8DC" stroke="#37474F" stroke-width="1.5"/>
                <circle cx="37.5" cy="50" r="5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <circle cx="62.5" cy="50" r="5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <path d="M25 50h5M45 50h10M70 50h5" stroke="#37474F" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h5M35 55h5M60 45h5M60 55h5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 47l5 6M35 53l5-6M60 47l5 6M60 53l5-6" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
                <path d="M36 47c0 0 1.5 1.5 3 1.5s3-1.5 3-1.5-1.5-1.5-3-1.5-3 1.5-3 1.5zM61 47c0 0 1.5 1.5 3 1.5s3-1.5 3-1.5-1.5-1.5-3-1.5-3 1.5-3 1.5z" fill="#90A4AE" stroke="#455A64" stroke-width="0.75"/>
            </svg>`
        },
        {
            id: 'wedding-ring',
            title: '婚戒',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="none" stroke="#FFC107" stroke-width="3"/>
                <circle cx="50" cy="50" r="12" fill="none" stroke="#FFD54F" stroke-width="1.5"/>
                <path d="M40 42c5-4 15-4 20 0M40 58c5 4 15 4 20 0" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 42l16 16M58 42l-16 16" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v30" stroke="#FFD54F" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M35 50h30" stroke="#FFD54F" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <circle cx="50" cy="50" r="5" fill="none" stroke="#FFC107" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="2" fill="#FFC107"/>
                <path d="M40 50c0 0 5-3 10-3s10 3 10 3-5 3-10 3-10-3-10-3z" fill="#FFECB3" stroke="#FFC107" stroke-width="0.75" opacity="0.5"/>
                <path d="M45 43c0 0 2.5-1 5-1s5 1 5 1" stroke="#FFE082" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'couple-rings',
            title: '情侣对戒',
            category: 'jewelry',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="45" r="10" fill="none" stroke="#FFC107" stroke-width="2.5"/>
                <circle cx="60" cy="55" r="10" fill="none" stroke="#F06292" stroke-width="2.5"/>
                <circle cx="40" cy="45" r="7" fill="none" stroke="#FFD54F" stroke-width="1"/>
                <circle cx="60" cy="55" r="7" fill="none" stroke="#F8BBD0" stroke-width="1"/>
                <path d="M35 50l10-10M45 50l-10-10" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 60l10-10M65 60l-10-10" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M37 42c0 0 1.5 1.5 3 1.5s3-1.5 3-1.5-1.5-1.5-3-1.5-3 1.5-3 1.5z" fill="#FFECB3" stroke="#FFC107" stroke-width="0.75"/>
                <path d="M57 52c0 0 1.5 1.5 3 1.5s3-1.5 3-1.5-1.5-1.5-3-1.5-3 1.5-3 1.5z" fill="#FCE4EC" stroke="#F06292" stroke-width="0.75"/>
                <path d="M40 35v-5c0-2.8-2.2-5-5-5s-5 2.2-5 5 2.2 5 5 5h5" stroke="#FFC107" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <path d="M60 45v-5c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5h-5" stroke="#F06292" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <path d="M30 30h10M60 40h10" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <circle cx="40" cy="45" r="2" fill="#FFC107"/>
                <circle cx="60" cy="55" r="2" fill="#F06292"/>
            </svg>`
        }
    ],
    
    // 获取所有珠宝首饰图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有珠宝首饰图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个珠宝首饰图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加珠宝首饰图标');
        }
    }
};

// 页面加载时自动将珠宝首饰图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    JewelryIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JewelryIcons;
}
