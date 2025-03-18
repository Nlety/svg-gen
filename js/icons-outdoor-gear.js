/**
 * 户外装备图标集
 * 遵循彩色简约线条风格
 */

const OutdoorGearIcons = {
    // 户外装备图标集合
    icons: [
        {
            id: 'tent',
            title: '帐篷',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 70h60L50 30 20 70z" fill="#A5D6A7" stroke="#388E3C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 30v40" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 70L50 40 65 70" fill="#C8E6C9" stroke="#388E3C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 50h30M30 60h40" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 70v-5M70 70v-5" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70l15-30 15 30" fill="none" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M15 70h70" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sleeping-bag',
            title: '睡袋',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v50c0 5-5 5-10 5H30c-5 0-10 0-10-5V40c0-5 5-10 10-10z" fill="#5C6BC0" stroke="#283593" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30c5 0 5 5 5 10v40c0 5-5 5-5 5" stroke="#283593" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 85c10 0 20-5 30-5 5 0 10 0 10-5V30" fill="none" stroke="#283593" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 40h30M35 50h30M35 60h30M35 70h30" stroke="#7986CB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 35c10 0 20-5 30-5 5 0 10 0 10 5" fill="none" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 30v50" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 85l-5-15M60 85l5-15" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'hiking-stick',
            title: '登山杖',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 20L40 80" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/>
                <circle cx="60" cy="20" r="5" fill="#FFCC80" stroke="#FF9800" stroke-width="1.5"/>
                <path d="M40 80l-10 5M40 80H30" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <rect x="38" y="30" width="4" height="10" rx="2" fill="#7B5E57"/>
                <rect x="37" y="45" width="6" height="5" rx="2.5" fill="#7B5E57"/>
                <rect x="36" y="65" width="8" height="5" rx="2.5" fill="#7B5E57"/>
                <path d="M65 20c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5 5-2.24 5-5z" stroke="#FF9800" stroke-width="1" stroke-dasharray="2 1"/>
                <path d="M60 15v-5M55 20h-5M60 25v5M65 20h5" stroke="#FFCC80" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'hiking-backpack',
            title: '登山包',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v45H30V35z" fill="#FF7043" stroke="#E64A19" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 35c0-5 5-15 20-15s20 10 20 15" stroke="#E64A19" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 35v45M65 35v45" stroke="#E64A19" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h30M35 55h30M35 65h30" stroke="#FFAB91" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="40" y="40" width="20" height="15" rx="2" fill="#FFCCBC" stroke="#E64A19" stroke-width="1.5"/>
                <path d="M35 25c0 0 5-5 15-5s15 5 15 5" stroke="#E64A19" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75v5h40v-5" fill="#FFCCBC" stroke="#E64A19" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35l-5-10M60 35l5-10" stroke="#E64A19" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 25v-10M65 25v-10" stroke="#E64A19" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'outdoor-light',
            title: '户外照明',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 40h10v40H45V40z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 80h20v5H40v-5z" fill="#78909C" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 40h40v-5c0-5-5-15-20-15s-20 10-20 15v5z" fill="#FFE082" stroke="#FFA000" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40h40" stroke="#FFA000" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40v-5c0-3 5-10 15-10s15 7 15 10v5" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 20v-5" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 25l-5-5M60 25l5-5" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 50v20M45 45h10M45 75h10" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40l20-15 20 15" fill="none" stroke="#FFECB3" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'compass',
            title: '指南针',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <path d="M50 25v5M50 70v5M25 50h5M70 50h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35l3 3M65 35l-3 3M35 65l3-3M65 65l-3-3" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="#78909C" stroke-width="1.5" stroke-dasharray="2 2"/>
                <path d="M50 35v15l10 10" stroke="#F44336" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 35v-15" stroke="#2196F3" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#FFFFFF" stroke="#455A64" stroke-width="1.5"/>
                <text x="48" y="30" font-family="Arial" font-size="8" font-weight="bold" fill="#2196F3">N</text>
                <text x="48" y="73" font-family="Arial" font-size="8" font-weight="bold" fill="#455A64">S</text>
                <text x="28" y="53" font-family="Arial" font-size="8" font-weight="bold" fill="#455A64">W</text>
                <text x="69" y="53" font-family="Arial" font-size="8" font-weight="bold" fill="#455A64">E</text>
            </svg>`
        },
        {
            id: 'binoculars',
            title: '望远镜',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40c-5 0-10 5-10 10v10c0 5 5 10 10 10s10-5 10-10V50c0-5-5-10-10-10z" fill="#5D4037" stroke="#3E2723" stroke-width="2" stroke-linejoin="round"/>
                <path d="M65 40c5 0 10 5 10 10v10c0 5-5 10-10 10s-10-5-10-10V50c0-5 5-10 10-10z" fill="#5D4037" stroke="#3E2723" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 50h10" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40l5-10h20l5 10" fill="#8D6E63" stroke="#3E2723" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="35" cy="55" r="7" fill="#90A4AE" stroke="#3E2723" stroke-width="1.5"/>
                <circle cx="65" cy="55" r="7" fill="#90A4AE" stroke="#3E2723" stroke-width="1.5"/>
                <path d="M35 55l-15-5M65 55l15-5" stroke="#3E2723" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 48v14M65 48v14" stroke="#3E2723" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zM59 55c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z" fill="#263238"/>
                <path d="M50 40v-5M40 31h20" stroke="#3E2723" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'camping-light',
            title: '露营灯',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v30H40V40z" fill="#FFE082" stroke="#F57F17" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="35" width="30" height="5" rx="2.5" fill="#F9A825" stroke="#F57F17" stroke-width="1.5"/>
                <rect x="35" y="70" width="30" height="5" rx="2.5" fill="#F9A825" stroke="#F57F17" stroke-width="1.5"/>
                <path d="M35 40v30M65 40v30" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45h20M40 50h20M40 55h20M40 60h20M40 65h20" stroke="#FFF176" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v-5M55 35v-5" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 75v5h20v-5" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 80v5M55 80v5" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="25" width="10" height="5" rx="2.5" fill="#F9A825" stroke="#F57F17" stroke-width="1.5"/>
                <path d="M45 25h10" stroke="#FFECB3" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'folding-chair',
            title: '折叠椅',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v15H30V40z" fill="#81C784" stroke="#388E3C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 55l-5 25M65 55l5 25" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 40l-10-20M70 40l10-20" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
                <path d="M20 20h60" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h30M35 50h30" stroke="#C8E6C9" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 40l5-20M70 40l-5-20" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 20h30" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55l-3 15M60 55l3 15" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v15M60 40v15" stroke="#81C784" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'folding-table',
            title: '折叠桌',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="5" rx="2" fill="#A1887F" stroke="#5D4037" stroke-width="2"/>
                <path d="M30 45l-5 30M70 45l5 30" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 75h50" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40v-15M65 40v-15" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 25h40" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 25l-5 15M65 25l5 15" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45l-2 10M70 45l2 10" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 40h50" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 30v-5M65 30v-5" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M28 55l-3 20M72 55l3 20" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'camping-mat',
            title: '防潮垫',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h50v40H25V35z" fill="#7986CB" stroke="#303F9F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 40h50M25 45h50M25 50h50M25 55h50M25 60h50M25 65h50M25 70h50" stroke="#303F9F" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 35v40M35 35v40M40 35v40M45 35v40M50 35v40M55 35v40M60 35v40M65 35v40M70 35v40" stroke="#9FA8DA" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 35l-5-5v40l5 5" fill="#9FA8DA" stroke="#303F9F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M75 35l5-5v40l-5 5" fill="#9FA8DA" stroke="#303F9F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 35l-5-5h50l5 5" fill="none" stroke="#303F9F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M20 45v10M80 45v10" stroke="#C5CAE9" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'thermos',
            title: '保温杯',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v50H40V30z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 80h30v5H35v-5z" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30h20v-5H40v5z" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 25h10v-5H45v5z" fill="#29B6F6" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h20M40 60h20" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35h10M45 50h10M45 65h10M45 75h10" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 20c0 0 0-5 5-5s5 5 5 5" stroke="#0288D1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'sun-screen',
            title: '防晒霜',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="40" rx="3" fill="#FFF59D" stroke="#FBC02D" stroke-width="2"/>
                <path d="M35 50h30M35 60h30M35 70h30" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v40M50 40v40M60 40v40" stroke="#FFF9C4" stroke-width="1" stroke-linecap="round"/>
                <rect x="40" y="30" width="20" height="10" rx="2" fill="#FFA726" stroke="#EF6C00" stroke-width="1.5"/>
                <path d="M40 35h20" stroke="#EF6C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40v-10M55 40v-10" stroke="#EF6C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 30h16v-5H42v5z" fill="#FFB74D" stroke="#EF6C00" stroke-width="1"/>
                <path d="M47 25h6v-5a3 3 0 00-6 0v5z" fill="#FFB74D" stroke="#EF6C00" stroke-width="1" stroke-linejoin="round"/>
                <path d="M45 50l5-5 5 5M45 60l5-5 5 5M45 70l5-5 5 5" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <text x="39" y="75" font-family="Arial" font-size="6" font-weight="bold" fill="#FBC02D">SPF30</text>
            </svg>`
        },
        {
            id: 'insect-repellent',
            title: '防蚊液',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v40a5 5 0 01-5 5h-10a5 5 0 01-5-5V35z" fill="#AED581" stroke="#689F38" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35l-5-5h30l-5 5" fill="#C5E1A5" stroke="#689F38" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 30v-5h30v5" fill="#7CB342" stroke="#689F38" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="45" y="30" width="10" height="5" fill="#DCEDC8" stroke="#689F38" stroke-width="1"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#689F38" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 50l5-2M65 44l-5 3M65 56l-5-3" stroke="#689F38" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M72 48c1.5 1 1.5 3 0 4s-4 1-5.5 0-1.5-3 0-4 4-1 5.5 0z" fill="#AED581" stroke="#689F38" stroke-width="1"/>
                <path d="M42 50l-5-2M35 44l5 3M35 56l5-3" stroke="#689F38" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M28 48c-1.5 1-1.5 3 0 4s4 1 5.5 0 1.5-3 0-4-4-1-5.5 0z" fill="#AED581" stroke="#689F38" stroke-width="1"/>
                <text x="42" y="42" font-family="Arial" font-size="6" font-weight="bold" fill="#689F38">OFF!</text>
            </svg>`
        },
        {
            id: 'first-aid-kit',
            title: '应急救援包',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="35" rx="2" fill="#EF5350" stroke="#C62828" stroke-width="2"/>
                <rect x="35" y="30" width="30" height="10" rx="2" fill="#EF5350" stroke="#C62828" stroke-width="2"/>
                <path d="M45 30v-5h10v5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 50h50M25 65h50" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50v25M50 50v25M65 50v25" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 57.5h20M50 47.5v20" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
                <path d="M35 30h30" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'camping-stove',
            title: '户外炉具',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="60" width="50" height="10" rx="2" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#90A4AE" stroke="#455A64" stroke-width="2"/>
                <circle cx="50" cy="50" r="12" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <path d="M43 50c1-4 6-5 7-1s6 3 7-1" stroke="#FF5722" stroke-width="2" stroke-linecap="round"/>
                <path d="M47 48c0-2 3-2 3 0M47 52c0 2 3 2 3 0" stroke="#FF9800" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h5M35 55h5M60 45h5M60 55h5" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="35" y="70" width="30" height="5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <path d="M40 60v5M60 60v5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 65h50" stroke="#ECEFF1" stroke-width="1" stroke-linecap="round"/>
                <circle cx="65" cy="45" r="3" fill="#FFEB3B" stroke="#FFA000" stroke-width="1"/>
                <path d="M65 42l2-2M65 42l-2-2" stroke="#FF9800" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'water-bladder',
            title: '水袋',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30c0-5 5-10 15-10s15 5 15 10v40c0 5-5 10-15 10s-15-5-15-10V30z" fill="#B3E5FC" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30c0-2.5 2.5-5 10-5s10 2.5 10 5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 25v-10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 15h6v-5a3 3 0 00-6 0v5z" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 40h30M35 50h30M35 60h30" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v40M50 30v45M60 35v40" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 70c0 3 3 6 10 6s10-3 10-6" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'picnic-mat',
            title: '野餐垫',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 40h60v20H20V40z" fill="#C5E1A5" stroke="#689F38" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40v20M40 40v20M50 40v20M60 40v20M70 40v20" stroke="#689F38" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M20 45h60M20 55h60" stroke="#7CB342" stroke-width="1" stroke-linecap="round"/>
                <path d="M20 40l-3-5h66l-3 5" fill="#7CB342" stroke="#689F38" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M20 60l-3 5h66l-3-5" fill="#7CB342" stroke="#689F38" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 65l-3 10M75 65l3 10" stroke="#689F38" stroke-width="1" stroke-linecap="round"/>
                <path d="M22 75h56" stroke="#689F38" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 50c2-2 5-1 6 1M75 50c-2-2-5-1-6 1" stroke="#8BC34A" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45l5 10M55 45l5 10M45 55l5-10M65 55l5-10" stroke="#8BC34A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'swiss-knife',
            title: '军刀',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="15" rx="5" fill="#E53935" stroke="#B71C1C" stroke-width="2"/>
                <path d="M35 40v-10l10-5v15" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 40v-15l-5-5v20" fill="#EF9A9A" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 40v-10l5-5v15" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 40v-8l-5-7v15" fill="#EF9A9A" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="35" cy="47.5" r="2" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1"/>
                <circle cx="50" cy="47.5" r="2" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1"/>
                <circle cx="65" cy="47.5" r="2" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1"/>
                <path d="M35 55l5 15M50 55v15M65 55l-5 15" stroke="#B71C1C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#B71C1C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 47.5h20" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'fishing-gear',
            title: '渔具',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 20v60" stroke="#795548" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 25c10 0 20 5 20 15" stroke="#795548" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 40c0-5-5-5-5-5" stroke="#795548" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30c0 0 15 0 15 10" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40c-10 0-15 5-15 10s5 10 15 10c5 0 10-5 10-10s-5-10-10-10z" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5"/>
                <circle cx="35" cy="50" r="2" fill="#1976D2"/>
                <circle cx="45" cy="50" r="2" fill="#1976D2"/>
                <path d="M35 45c0-1.66 1.34-3 3-3s3 1.34 3 3" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55c0 1.66 1.34 3 3 3s3-1.34 3-3" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v-10M40 60v10" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 70l5 10M40 70l-5 10" stroke="#795548" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="35" y="80" width="10" height="5" rx="2.5" fill="#8D6E63" stroke="#5D4037" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'outdoor-watch',
            title: '户外手表',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <circle cx="50" cy="50" r="17" fill="none" stroke="#90A4AE" stroke-width="1" stroke-dasharray="2 1"/>
                <path d="M50 35v15l10 5" stroke="#455A64" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 33v-8M50 67v-8M33 50h-8M67 50h-8" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30l-2-6M60 30l2-6M40 70l-2 6M60 70l2 6" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="20" width="10" height="5" rx="2.5" fill="#78909C" stroke="#455A64" stroke-width="1"/>
                <rect x="45" y="75" width="10" height="5" rx="2.5" fill="#78909C" stroke="#455A64" stroke-width="1"/>
                <path d="M50 50c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z" fill="#FFA726"/>
                <path d="M42 42l3 3M58 42l-3 3M42 58l3-3" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <text x="47" y="54" font-family="Arial" font-size="5" font-weight="bold" fill="#455A64">24</text>
            </svg>`
        },
        {
            id: 'sun-hat',
            title: '太阳帽',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 50c0-13.81 11.19-25 25-25s25 11.19 25 25" fill="#FFE0B2" stroke="#FB8C00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M20 50h60" stroke="#FB8C00" stroke-width="2" stroke-linecap="round"/>
                <ellipse cx="50" cy="50" rx="15" ry="10" fill="#FFCC80" stroke="#FB8C00" stroke-width="1.5"/>
                <path d="M40 50c0-5 5-10 10-10s10 5 10 10" fill="none" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 37c5 3 10 3 15 3s10 0 15-3" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 43c5 2 10 2 20 2s15 0 20-2" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 50c15 3 30 3 50 0" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 60v10" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="70" r="2" fill="#FB8C00"/>
            </svg>`
        },
        {
            id: 'raincoat',
            title: '防水衣',
            category: 'outdoor-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30c0-5 5-10 10-10s10 5 10 10v10H40V30z" fill="#FFB300" stroke="#F57F17" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40l-10 40h50l-10-40H35z" fill="#FFD54F" stroke="#F57F17" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40l-5 20h40l-5-20H35z" fill="#FFECB3" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40v40M60 40v40" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 3"/>
                <path d="M50 40v40" stroke="#F57F17" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 60h20M30 60h10M60 60h10" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30M32.5 70h35" stroke="#FFB300" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#FFECB3"/>
                <path d="M45 35h10M45 45h10M45 55h10M45 65h10M45 75h10" stroke="#FFECB3" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 80h5v-5M75 80h-5v-5" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 30c0-2.5 2.5-5 5-5M60 30c0-2.5-2.5-5-5-5" stroke="#FFB300" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有球类运动图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有球类运动图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个球类运动图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加球类运动图标');
        }
    }
};

// 页面加载时自动将球类运动图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    OutdoorGearIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OutdoorGearIcons;
}