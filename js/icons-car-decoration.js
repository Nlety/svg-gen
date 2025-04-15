/**
 * 汽车用品图标集-汽车装饰
 * 遵循彩色简约线条风格
 */

const CarDecorationIcons = {
    // 汽车装饰图标集合
    icons: [
        {
            id: 'steering-wheel-cover',
            title: '方向盘套',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="none" stroke="#37474F" stroke-width="6"/>
                <circle cx="50" cy="50" r="15" fill="none" stroke="#78909C" stroke-width="2"/>
                <circle cx="50" cy="50" r="25" fill="none" stroke="#78909C" stroke-width="2" stroke-dasharray="2 4"/>
                <path d="M50 25v10M50 65v10M25 50h10M65 50h10" stroke="#37474F" stroke-width="4" stroke-linecap="round"/>
                <path d="M36 36l5 5M59 36l-5 5M36 64l5-5M59 64l-5-5" stroke="#546E7A" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 50h20" stroke="#546E7A" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 2"/>
                <circle cx="50" cy="50" r="3" fill="#B0BEC5"/>
                <path d="M45 40c0 0 5-3 10 0M45 60c0 0 5 3 10 0" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-seat-cushion',
            title: '坐垫',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v35H30V35z" fill="#5D4037" stroke="#3E2723" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 45h40M30 55h40M30 65h40" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v35M50 35v35M60 35v35" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 35c0-5 10-10 20-10s20 5 20 10" fill="#8D6E63" stroke="#3E2723" stroke-width="2" stroke-linejoin="round"/>
                <path d="M33 38l-3-3M37 38l-3-3M43 38l-3-3M47 38l-3-3M53 38l-3-3M57 38l-3-3M63 38l-3-3M67 38l-3-3" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50c0 0 5 3 15 0s15 0 15 0" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 60c0 0 5 3 15 0s15 0 15 0" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-floor-mat',
            title: '脚垫',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="35" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M30 40h40M30 50h40M30 60h40" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35v35M45 35v35M55 35v35M65 35v35" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M28 38l4 4M38 38l4 4M48 38l4 4M58 38l4 4M68 38l4 4" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M28 48l4 4M38 48l4 4M48 48l4 4M58 48l4 4M68 48l4 4" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M28 58l4 4M38 58l4 4M48 58l4 4M58 58l4 4M68 58l4 4" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 70h50" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-perfume',
            title: '车用香水',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 35h10v30H45V35z" fill="#F48FB1" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h20v20H40V45z" fill="#F8BBD0" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 45v20M55 45v20" stroke="#F06292" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M45 35l-5 10h20l-5-10H45z" fill="#C2185B" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 65l-5 10h30l-5-10H40z" fill="#C2185B" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 75h30" stroke="#C2185B" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 35v-10" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 25h10" stroke="#C2185B" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 55h10M42 50h16" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45c5 1 5 5 0 6" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 65l16 5M42 70l16-5" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-sticker',
            title: '车贴',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35c0-5 5-5 5-5h40s5 0 5 5v30c0 5-5 5-5 5H30s-5 0-5-5V35z" fill="#E3F2FD" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45l10 10M55 45l10 10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55l10-10M55 55l10-10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="10" fill="none" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M32 60c0 0 5 5 18 5s18-5 18-5" stroke="#2196F3" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M32 40c0 0 5-5 18-5s18 5 18 5" stroke="#2196F3" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M50 40v20M40 50h20" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45l10 10M55 45l-10 10" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-pendant',
            title: '挂饰',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 20v15" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="15" fill="#FFC107" stroke="#FFA000" stroke-width="2"/>
                <path d="M43 45c0-2 3-4 7-4s7 2 7 4" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="43" cy="50" r="2" fill="#FFA000"/>
                <circle cx="57" cy="50" r="2" fill="#FFA000"/>
                <path d="M46 57c2 1 6 1 8 0" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 20c-8 0-15 2-15 5 0 2 7 5 15 5s15-3 15-5c0-3-7-5-15-5z" fill="#78909C" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M43 50l-5-5M57 50l5-5" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45l5 5M55 45l5 5" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 65v10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75h10" stroke="#FFA000" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-headrest',
            title: '车用头枕',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="25" rx="10" fill="#5D4037" stroke="#3E2723" stroke-width="2"/>
                <path d="M40 35v25M60 35v25" stroke="#3E2723" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h30M35 50h30" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60v15M60 60v15" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 37c0 0 5 3 10 0" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 57c0 0 5-3 10 0" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40h30M35 55h30" stroke="#A1887F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 35v25" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 3"/>
            </svg>`
        },
        {
            id: 'car-tissue-box',
            title: '车载纸巾盒',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#B0BEC5" stroke="#546E7A" stroke-width="2"/>
                <path d="M40 40v20" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="42" y="44" width="16" height="12" rx="1" fill="#ECEFF1" stroke="#546E7A" stroke-width="1"/>
                <path d="M46 48l8 4M54 48l-8 4" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 44v12" stroke="#78909C" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M43 52c0 0 3 2 7 0s7 0 7 0" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 48c0 0 3-2 7 0s7 0 7 0" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 45h5M60 50h5M60 55h5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-storage-box',
            title: '车载收纳箱',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v25H25V40z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 40l10-5h30l10 5" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 65l10 5h30l10-5" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 35v35M65 35v35" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45h40M30 55h40" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40h20M40 60h20" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45v15M55 45v15" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 70h30" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-sunshade',
            title: '车用遮阳挡',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v20H25V40z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 45h40M30 55h40" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#1976D2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 50h40" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 43l4 4M43 43l4 4M53 43l4 4M63 43l4 4" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M33 53l4 4M43 53l4 4M53 53l4 4M63 53l4 4" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <circle cx="25" cy="40" r="3" fill="#1976D2" stroke="#0D47A1" stroke-width="1"/>
                <circle cx="75" cy="40" r="3" fill="#1976D2" stroke="#0D47A1" stroke-width="1"/>
                <circle cx="25" cy="60" r="3" fill="#1976D2" stroke="#0D47A1" stroke-width="1"/>
                <circle cx="75" cy="60" r="3" fill="#1976D2" stroke="#0D47A1" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'car-body-decal',
            title: '车身贴纸',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30c-5 0-10 5-10 10v20c0 5 5 10 10 10h40c5 0 10-5 10-10V40c0-5-5-10-10-10H30z" fill="#ECEFF1" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40l10 10M30 60l10-10M70 40l-10 10M70 60l-10-10" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40l5 5M40 50l5 5M40 60l5-5M40 50l5-5" stroke="#2196F3" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 40l5 5M55 50l5 5M55 60l5-5M55 50l5-5" stroke="#4CAF50" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35l30 30M65 35l-30 30" stroke="#FFC107" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M25 50h50" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 35v30" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'license-plate-frame',
            title: '车牌架',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="20" rx="2" fill="#CFD8DC" stroke="#455A64" stroke-width="2"/>
                <rect x="30" y="45" width="40" height="10" rx="1" fill="#ECEFF1" stroke="#455A64" stroke-width="1.5"/>
                <path d="M35 45v10M45 45v10M55 45v10M65 45v10" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M30 50h40" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 48c0 0 1-1 3-1s2 1 2 1" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 48c0 0 1-1 3-1s2 1 2 1" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 48c0 0 1-1 3-1s2 1 2 1" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 52c0 0 1 1 3 1s2-1 2-1" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 52c0 0 1 1 3 1s2-1 2-1" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 52c0 0 1 1 3 1s2-1 2-1" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <circle cx="27" cy="42" r="1" fill="#455A64"/>
                <circle cx="27" cy="58" r="1" fill="#455A64"/>
                <circle cx="73" cy="42" r="1" fill="#455A64"/>
                <circle cx="73" cy="58" r="1" fill="#455A64"/>
            </svg>`
        },
        {
            id: 'wheel-rim-cover',
            title: '轮毂装饰',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#E0E0E0" stroke="#424242" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#9E9E9E" stroke="#424242" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#424242" stroke="#212121" stroke-width="1"/>
                <path d="M50 25v50M25 50h50" stroke="#424242" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M32 32l36 36M32 68l36-36" stroke="#424242" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="#424242" stroke-width="1.5" stroke-dasharray="2 3"/>
                <circle cx="50" cy="50" r="10" fill="none" stroke="#BDBDBD" stroke-width="1" stroke-dasharray="1 2"/>
                <path d="M45 30c0 0 5-2 10 0M45 70c0 0 5 2 10 0M30 45c0 0-2 5 0 10M70 45c0 0 2 5 0 10" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'door-sill-plate',
            title: '门槛条',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="45" width="50" height="10" rx="1" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <path d="M30 45v10M40 45v10M50 45v10M60 45v10M70 45v10" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 50h50" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 48h30" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 52h30" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M28 47l2 6M38 47l2 6M48 47l2 6M58 47l2 6M68 47l2 6" stroke="#B0BEC5" stroke-width="0.75" stroke-linecap="round"/>
                <rect x="25" y="42" width="50" height="3" rx="1" fill="#455A64" stroke="#263238" stroke-width="1"/>
                <rect x="25" y="55" width="50" height="3" rx="1" fill="#455A64" stroke="#263238" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'rearview-mirror-decor',
            title: '后视镜装饰',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v10H45V30z" fill="#90A4AE" stroke="#546E7A" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="35" y="40" width="30" height="15" rx="2" fill="#B0BEC5" stroke="#546E7A" stroke-width="1.5"/>
                <path d="M50 40v15" stroke="#546E7A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 47.5h20" stroke="#546E7A" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30h10" stroke="#546E7A" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 25v5" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 55v15" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="65" r="5" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M47 65h6M50 62v6" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M52 43l2 2M48 43l-2 2M52 52l2-2M48 52l-2-2" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 70l-3 5h10l-3-5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'car-dashboard-decor',
            title: '中控台装饰',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v30H30V35z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30v20H35V40z" fill="#455A64" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h20v10H40V45z" fill="#90A4AE" stroke="#455A64" stroke-width="1" stroke-linejoin="round"/>
                <path d="M30 45h5M30 55h5M65 45h5M65 55h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v20M55 40v20" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 50h20" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 47c0 0 2-1 4-1s4 1 4 1" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 53c0 0 0-2 2-2s2 0 2 0" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 65h30" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 40v20" stroke="#90A4AE" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 1"/>
                <circle cx="50" cy="62" r="2" fill="#CFD8DC"/>
            </svg>`
        },
        {
            id: 'car-interior-light',
            title: '车内氛围灯',
            category: 'car-decoration',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v5H30V40z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="45" width="30" height="10" rx="1" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M40 45v10M50 45v10M60 45v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M37 55c5 5 21 5 26 0" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M37 45c5-5 21-5 26 0" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M50 55v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有汽车装饰图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有汽车装饰图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个汽车装饰图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加汽车装饰图标');
        }
    }
};

// 页面加载时自动将汽车装饰图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CarDecorationIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarDecorationIcons;
}
