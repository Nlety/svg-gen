/**
 * 纸制品图标集
 * 遵循彩色简约线条风格
 */

const PaperProductsIcons = {
    // 纸制品图标集合
    icons: [
        {
            id: 'printing-paper',
            title: '打印纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 25h40v50H30V25z" fill="#FFFFFF" stroke="#90A4AE" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35h30M35 45h30M35 55h30M35 65h20" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 30h24M38 40h24M38 50h24M38 60h15" stroke="#ECEFF1" stroke-width="3" stroke-linecap="round"/>
                <path d="M30 25l5-5h30l5 5" fill="#E3F2FD" stroke="#90A4AE" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M70 25v50l-5 5H35l-5-5" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M65 75l5-5M35 75l-5-5" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'envelope',
            title: '信封',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h50v30H25V35z" fill="#FFF8E1" stroke="#FFA000" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 35l25 15 25-15" fill="#FFECB3" stroke="#FFA000" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 65l15-10M75 65l-15-10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 40h40M30 45h40M30 50h20" stroke="#FFD54F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M70 42l-3 3M30 42l3 3" stroke="#FFC107" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55l-10 5M60 55l10 5" stroke="#FFA000" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'letter-paper',
            title: '信纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 25h40v50H30V25z" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35h30M35 40h30M35 45h20" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55h30M35 60h25M35 65h20" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30h20" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <circle cx="40" cy="50" r="2" fill="#9E9E9E"/>
                <path d="M30 25l3-3h34l3 3" fill="#EEEEEE" stroke="#9E9E9E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 25v50M70 25v50" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 2"/>
            </svg>`
        },
        {
            id: 'copy-paper',
            title: '复印纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h40v40H25V35z" fill="#FFFFFF" stroke="#78909C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45h20M35 55h20M35 65h15" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 30h40v40H30V30z" fill="#ECEFF1" stroke="#78909C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 40h20M40 50h20M40 60h15" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 25h40v40H35V25z" fill="#FFFFFF" stroke="#78909C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35h20M45 45h20M45 55h15" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="65" cy="35" r="2" fill="#78909C"/>
                <path d="M55 25v-5h10l5 5" fill="#CFD8DC" stroke="#78909C" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'photo-paper',
            title: '相片纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="30" width="50" height="40" fill="#FFFFFF" stroke="#5D4037" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 65l10-15 10 8 15-18 10 25H30z" fill="#A5D6A7" stroke="#388E3C" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="40" cy="40" r="5" fill="#FFC107" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M25 30l5-5h40l5 5" fill="#D7CCC8" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 35h40M30 40h5M65 40h5" stroke="#BCAAA4" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 47l5-7" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 40l5 5" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 30v40" stroke="#5D4037" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'sticky-note-pad',
            title: '便签纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v40H30V30z" fill="#FFF9C4" stroke="#FBC02D" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30M35 50h30M35 60h20" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 30v30l-10 10H30" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M60 60v10H30V30" stroke="#FBC02D" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M60 70l10-10" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75h30" stroke="#FBC02D" stroke-width="3" stroke-linecap="round"/>
                <path d="M35 35l5-5M45 35l5-5M55 35l5-5" stroke="#FDD835" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 70v5M55 70v5" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'poster-paper',
            title: '海报纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 25h50v50H25V25z" fill="#FFFFFF" stroke="#5C6BC0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30h20v10H30V30z" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 30h15v5H55v-5z" fill="#F44336" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 40h15v10H55V40z" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 45h20v20H30V45z" fill="#FFECB3" stroke="#FFA000" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50l5 5M40 55l5-5" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 55h15v15H55V55z" fill="#C8E6C9" stroke="#388E3C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35l-5-1M65 35h-5M60 45h5M40 55v5" stroke="#5C6BC0" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 30v40M30 70h40" stroke="#5C6BC0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'colored-paper',
            title: '彩纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 25h40v50H30V25z" fill="#E3F2FD" stroke="#1E88E5" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 30h30v40H35V30z" fill="#FFCDD2" stroke="#E53935" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35h20v30H40V35z" fill="#DCEDC8" stroke="#7CB342" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 40h10v20H45V40z" fill="#FFF9C4" stroke="#FDD835" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70v-5h20v5" stroke="#7CB342" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 75v-5h30v5" stroke="#E53935" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 75h40" stroke="#1E88E5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 50h6M50 47v6" stroke="#FDD835" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 35l5-5M65 35l5-5" stroke="#1E88E5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'card',
            title: '卡片',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="3" fill="#FFFFFF" stroke="#009688" stroke-width="2"/>
                <path d="M35 45h30M35 55h20" stroke="#4DB6AC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 55h5" stroke="#4DB6AC" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="65" cy="40" r="2.5" fill="#E0F2F1" stroke="#009688" stroke-width="1"/>
                <circle cx="35" cy="40" r="2.5" fill="#E0F2F1" stroke="#009688" stroke-width="1"/>
                <circle cx="35" cy="60" r="2.5" fill="#E0F2F1" stroke="#009688" stroke-width="1"/>
                <circle cx="65" cy="60" r="2.5" fill="#E0F2F1" stroke="#009688" stroke-width="1"/>
                <path d="M40 40h20" stroke="#B2DFDB" stroke-width="3" stroke-linecap="round"/>
                <path d="M40 60h15" stroke="#B2DFDB" stroke-width="3" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#009688" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'greeting-card',
            title: '贺卡',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h50v30H25V35z" fill="#FFEBEE" stroke="#E53935" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 35v30" stroke="#E53935" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 40h15M30 45h15M30 55h15" stroke="#EF9A9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 45h10M60 55h10" stroke="#EF9A9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 50c0 3.5-3 6-6 6 3-1.5 4.5-6 4.5-6s1.5 4.5 4.5 6c-3 0-6-2.5-6-6" fill="#F44336" stroke="#E53935" stroke-width="1"/>
                <path d="M67 50c0 3.5-3 6-6 6 3-1.5 4.5-6 4.5-6s1.5 4.5 4.5 6c-3 0-6-2.5-6-6" fill="#F44336" stroke="#E53935" stroke-width="1"/>
                <path d="M35 60h-5l-5 5v-30l5 5h5" stroke="#E53935" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 60h5l5 5v-30l-5 5h-5" stroke="#E53935" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'wrapping-paper',
            title: '包装纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 30h50v40H25V30z" fill="#E8F5E9" stroke="#43A047" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="35" cy="40" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="55" cy="40" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="75" cy="40" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="45" cy="50" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="65" cy="50" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="35" cy="60" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="55" cy="60" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <circle cx="75" cy="60" r="3" fill="#A5D6A7" stroke="#43A047" stroke-width="1"/>
                <path d="M35 40l10 10M55 40l10 10M75 40l-10 10M45 50l-10 10M65 50l-10 10M35 60l10-10M55 60l10-10" stroke="#66BB6A" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M30 35l-5-5v40l5-5M70 35l5-5v40l-5-5" stroke="#43A047" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 40h50M25 60h50" stroke="#43A047" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'kraft-paper-bag',
            title: '牛皮纸袋',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v40H30V35z" fill="#D7CCC8" stroke="#795548" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35v-10h30v10" fill="#D7CCC8" stroke="#795548" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M38 40h24M38 50h24M38 60h24" stroke="#A1887F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35h30M35 45h30M35 55h30M35 65h30" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 35v-7M60 35v-7" stroke="#795548" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35l-5 5v35l5-5M65 35l5 5v35l-5-5" stroke="#795548" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 25h20" stroke="#795548" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'newspaper',
            title: '报纸',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 30h50v40H25V30z" fill="#F5F5F5" stroke="#757575" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 30v40" stroke="#757575" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 35h15v10H30V35z" fill="#E0E0E0" stroke="#757575" stroke-width="1.5"/>
                <path d="M30 50h15M30 55h15M30 60h15" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 35h15M55 40h15M55 45h15M55 50h15M55 55h15M55 60h15" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 38h9M33 42h9" stroke="#BDBDBD" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65h5M55 65h5" stroke="#757575" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#757575" stroke-width="2" stroke-linecap="round"/>
                <path d="M28 33l-3-3v40l3-3M72 33l3-3v40l-3-3" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'magazine',
            title: '杂志',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v40H30V30z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30h40v15H30V30z" fill="#29B6F6" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 55h10v10H35V55z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M50 55h15M50 60h15M50 65h10" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 47h30M35 50h20" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 35h-25v5h25V35z" fill="#FFFFFF" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M40 35h15" stroke="#B3E5FC" stroke-width="3" stroke-linecap="round"/>
                <path d="M40 60h-1M40 63h-1" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40h10M50 40h15" stroke="#E1F5FE" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'book',
            title: '图书',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v40H30V30z" fill="#FFEBEE" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30l-5 5v40l5-5" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M70 30l5 5v40l-5-5" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40h20M40 45h20M40 50h20M40 55h20M40 60h15" stroke="#EF9A9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 30v40M70 30v40" stroke="#C62828" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35h30M35 65h30" stroke="#EF9A9A" stroke-width="3" stroke-linecap="round"/>
                <path d="M25 35h5M25 70h5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 35h5M70 70h5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'manual',
            title: '手册',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h35v40H35V30z" fill="#E8EAF6" stroke="#3949AB" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 30l-5 5v40l5-5" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 35h5M30 70h5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40h25M40 45h25M40 50h25M40 55h25M40 60h20" stroke="#7986CB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30v40" stroke="#3949AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 35h20" stroke="#C5CAE9" stroke-width="3" stroke-linecap="round"/>
                <path d="M42 65h20" stroke="#C5CAE9" stroke-width="3" stroke-linecap="round"/>
                <circle cx="65" cy="35" r="2" fill="#3949AB"/>
                <circle cx="65" cy="65" r="2" fill="#3949AB"/>
                <path d="M70 75H40c-3 0-5-2-5-5V35" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'certificate',
            title: '证书',
            category: 'paper-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v40H30V30z" fill="#FFF8E1" stroke="#FFA000" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35h30v30H35V35z" fill="#FFFDE7" stroke="#FFA000" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40h20M40 45h20M40 50h10" stroke="#FFECB3" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 57h10" stroke="#FFECB3" stroke-width="2" stroke-linecap="round"/>
                <path d="M63 55c0 3.87-3.13 7-7 7s-7-3.13-7-7 3.13-7 7-7 7 3.13 7 7z" fill="#FFD54F" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M56 65v10l-5-3 5-7z" fill="#FFC107" stroke="#FFA000" stroke-width="1" stroke-linejoin="round"/>
                <path d="M56 65v10l5-3-5-7z" fill="#FFC107" stroke="#FFA000" stroke-width="1" stroke-linejoin="round"/>
                <path d="M35 35l-5-5M65 35l5-5M35 65l-5 5M65 65l5 5" stroke="#FFA000" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 30l5-5h30l5 5" fill="#FFECB3" stroke="#FFA000" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M56 52v6M53 55h6" stroke="#FFA000" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有纸制品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有纸制品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个纸制品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加纸制品图标');
        }
    }
};

// 页面加载时自动将纸制品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    PaperProductsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PaperProductsIcons;
}