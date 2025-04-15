/**
 * 汽车用品图标集-汽车维修
 * 遵循彩色简约线条风格
 */

const CarRepairIcons = {
    // 汽车维修图标集合
    icons: [
        {
            id: 'engine-oil',
            title: '机油',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v40H35V30z" fill="#FFC107" stroke="#F57F17" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30h20v5H40V30z" fill="#FFD54F" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 70l-5 10h40l-5-10H35z" fill="#F57F17" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 80h40" stroke="#F57F17" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 40h20M40 50h20M40 60h20" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35v30M55 35v30" stroke="#FFD54F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 25v5" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#F57F17" stroke-width="2" stroke-linecap="round"/>
                <path d="M37 65l26 5M37 75l26-5" stroke="#FFECB3" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="2.5" fill="#FFECB3"/>
            </svg>`
        },
        {
            id: 'antifreeze',
            title: '防冻液',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v35H35V35z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35h10v-5h-10v5z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 70l-5 10h40l-5-10H35z" fill="#29B6F6" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 80h40" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v25M55 40v25" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 35l-5-5h20l-5 5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 70l5 5h6l5-5" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 50l24-5M38 60l24 5" stroke="#E1F5FE" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2.5" fill="#E1F5FE" stroke="#81D4FA" stroke-width="0.5"/>
            </svg>`
        },
        {
            id: 'brake-fluid',
            title: '刹车油',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v35H40V35z" fill="#EF5350" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35h10v-5h-10v5z" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70l-5 10h30l-5-10H40z" fill="#D32F2F" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 80h30" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 40v25" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 35l-5-5h20l-5 5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 70l3 5h4l3-5" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M43 49l14 2M43 61l14-2" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="2.5" fill="#FFCDD2"/>
                <path d="M40 50l6-10M60 50l-6-10" stroke="#EF5350" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'transmission-fluid',
            title: '变速箱油',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v35H35V35z" fill="#7E57C2" stroke="#4527A0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35h10v-5h-10v5z" fill="#D1C4E9" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 70l-5 10h40l-5-10H35z" fill="#5E35B1" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 80h40" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#D1C4E9" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v25M55 40v25" stroke="#D1C4E9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 35l-5-5h20l-5 5" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 70l5 5h6l5-5" stroke="#B39DDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v5" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 50l24-5M38 60l24 5" stroke="#D1C4E9" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 47h5l3 6 3-6h5" stroke="#B39DDB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="55" r="2" fill="#D1C4E9"/>
            </svg>`
        },
        {
            id: 'air-filter',
            title: '空气滤芯',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="3" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="20" rx="2" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <path d="M35 45h30M35 50h30M35 55h30" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v20M45 40v20M50 40v20M55 40v20M60 40v20" stroke="#455A64" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M25 45h5M25 55h5M70 45h5M70 55h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M28 45c0-3 2-3 2-3M28 55c0 3 2 3 2 3M72 45c0-3-2-3-2-3M72 55c0 3-2 3-2 3" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M37 43l1-1M37 48l1-1M37 53l1-1M37 58l1-1" stroke="#ECEFF1" stroke-width="1" stroke-linecap="round"/>
                <path d="M47 43l1-1M47 48l1-1M47 53l1-1M47 58l1-1" stroke="#ECEFF1" stroke-width="1" stroke-linecap="round"/>
                <path d="M57 43l1-1M57 48l1-1M57 53l1-1M57 58l1-1" stroke="#ECEFF1" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'oil-filter',
            title: '机油滤芯',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v30H40V35z" fill="#FFA726" stroke="#EF6C00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35h10v-5h-10v5z" fill="#FFE0B2" stroke="#EF6C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 55h30" stroke="#EF6C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 35v30M48 35v30M54 35v30" stroke="#EF6C00" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 65l-5 10h30l-5-10H40z" fill="#EF6C00" stroke="#EF6C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 75h30" stroke="#EF6C00" stroke-width="2" stroke-linecap="round"/>
                <circle cx="45" cy="40" r="1.5" fill="#FFE0B2"/>
                <circle cx="45" cy="50" r="1.5" fill="#FFE0B2"/>
                <circle cx="45" cy="60" r="1.5" fill="#FFE0B2"/>
                <circle cx="55" cy="40" r="1.5" fill="#FFE0B2"/>
                <circle cx="55" cy="50" r="1.5" fill="#FFE0B2"/>
                <circle cx="55" cy="60" r="1.5" fill="#FFE0B2"/>
                <path d="M45 30l-5-5h20l-5 5" stroke="#EF6C00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 25v5" stroke="#EF6C00" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'spark-plug',
            title: '火花塞',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 30h12v25H44V30z" fill="#9E9E9E" stroke="#424242" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M46 30h8v5h-8v-5z" fill="#BDBDBD" stroke="#424242" stroke-width="1" stroke-linejoin="round"/>
                <path d="M44 55l-4 5v10h20V60l-4-5H44z" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 65h20M40 60h20" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30v25M55 30v25" stroke="#424242" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M44 55h12" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 20v10" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <path d="M46 22h8" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 70v5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M46 75h8" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="2" fill="#F44336" stroke="#D32F2F" stroke-width="1"/>
                <path d="M48 38h4M48 43h4M48 48h4" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-battery',
            title: '蓄电池',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v30H30V40z" fill="#37474F" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M34 30h8v10h-8V30zM58 30h8v10h-8V30z" fill="#455A64" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 50v10M45 55h10" stroke="#ECEFF1" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M35 45h5M35 55h5M35 65h5M60 45h5M60 55h5M60 65h5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M37 47l5 5M42 47l-5 5" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M58 47l5 5M63 47l-5 5" stroke="#2196F3" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50h40" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 2"/>
                <path d="M38 30v-5M62 30v-5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'wiper-blade',
            title: '雨刮器',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 55c0 0 15-15 50-15" fill="none" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 55l5 5" fill="none" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 55c0 0 5-2 5 0s-3 7 2 7" fill="none" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M75 40l5-5M75 40h-5" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M32 53l38-10" stroke="#78909C" stroke-width="6" stroke-linecap="round"/>
                <path d="M32 53l38-10" stroke="#CFD8DC" stroke-width="4" stroke-linecap="round"/>
                <path d="M33.5 52.5l36-9.5" stroke="#78909C" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 3"/>
                <path d="M30 60l10-10M35 65l10-10M40 70l10-10" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 35l10-10M65 35l5-5" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M37 48l-2 2M42 46l-2 2M47 45l-2 2M52 44l-2 2M57 42l-2 2M62 40l-2 2" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-light-bulb',
            title: '灯泡',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v15H40V40z" fill="#FFD54F" stroke="#FF9800" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 25c-8 0-15 7-15 15h30c0-8-7-15-15-15z" fill="#FFECB3" stroke="#FF9800" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="35" r="5" fill="#FFF9C4" stroke="#FF9800" stroke-width="1"/>
                <path d="M45 40v15M55 40v15" stroke="#FF9800" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 55l-2 10h24l-2-10H40z" fill="#FF9800" stroke="#EF6C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M38 65l-3 10h30l-3-10H38z" fill="#EF6C00" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 75h30" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M44 60h12M45 70h10" stroke="#FFCC80" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v-5" stroke="#FF9800" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 32l10 6M45 38l10-6" stroke="#FFEE58" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-tire',
            title: '轮胎',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#263238" stroke="#000000" stroke-width="2"/>
                <circle cx="50" cy="50" r="18" fill="#455A64" stroke="#000000" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="8" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <circle cx="50" cy="50" r="3" fill="#B0BEC5" stroke="#263238" stroke-width="0.75"/>
                <path d="M50 25v50M25 50h50" stroke="#37474F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M32 32l36 36M32 68l36-36" stroke="#37474F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 32l-4 4M50 68l4-4M32 50l4 4M68 50l-4-4" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M41 41l-2-2M59 41l2-2M41 59l-2 2M59 59l2 2" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 32c2-1 5-2 8-2M42 68c2 1 5 2 8 2M32 42c-1 2-2 5-2 8M68 42c1 2 2 5 2 8M58 32c-2-1-5-2-8-2M58 68c-2 1-5 2-8 2M32 58c-1-2-2-5-2-8M68 58c1-2 2-5 2-8" stroke="#757575" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'tire-repair-kit',
            title: '补胎工具',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M35 45h30M35 55h30" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 35v30M55 35v30" stroke="#37474F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 40h20" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <rect x="45" y="50" width="20" height="10" rx="1" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <path d="M60 40v-5h5" stroke="#78909C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 50v10M50 50v10M55 50v10M60 50v10" stroke="#263238" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <circle cx="65" cy="45" r="2.5" fill="#EF5350" stroke="#C62828" stroke-width="1"/>
                <path d="M35 65h30" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M48 55h14" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40l3 3M65 40l-3 3" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-tools',
            title: '随车工具',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="25" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M30 45h40M30 50h40M30 55h40" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <rect x="30" y="60" width="10" height="5" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <rect x="45" y="60" width="10" height="5" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <rect x="60" y="60" width="10" height="5" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <path d="M35 40v25M50 40v25M65 40v25" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M70 45l5-5M70 45l-5-5" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 48c0 0 2 2 4 0M48 48c0 0 2 2 4 0M63 48c0 0 2 2 4 0" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35v5M50 35v5M65 35v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 65h50" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-jack',
            title: '千斤顶',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 65h30v10H35V65z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 65V40h20v25" fill="none" stroke="#263238" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 40h30" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 50h20M40 60h20" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v25M55 40v25" stroke="#37474F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 65v10M55 65v10" stroke="#37474F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#263238" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M40 35h20" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="35" r="3" fill="#F44336" stroke="#C62828" stroke-width="1"/>
                <path d="M48 45h4M48 55h4" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'jumper-cables',
            title: '跨接线',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0 0 7.5-5 20 0s20 0 20 0" stroke="#F44336" stroke-width="6" stroke-linecap="round"/>
                <path d="M30 55c0 0 7.5-5 20 0s20 0 20 0" stroke="#2196F3" stroke-width="6" stroke-linecap="round"/>
                <circle cx="75" cy="45" r="5" fill="#E53935" stroke="#C62828" stroke-width="1.5"/>
                <circle cx="75" cy="55" r="5" fill="#1E88E5" stroke="#1565C0" stroke-width="1.5"/>
                <circle cx="25" cy="45" r="5" fill="#E53935" stroke="#C62828" stroke-width="1.5"/>
                <circle cx="25" cy="55" r="5" fill="#1E88E5" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M30 45h40M30 55h40" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M72 42h6M72 48h6M72 52h6M72 58h6" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M22 42h6M22 48h6M22 52h6M22 58h6" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M75 40v-5M75 60v-5M25 40v-5M25 60v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'emergency-starter',
            title: '应急启动电源',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M35 45h30M35 55h30" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 35v30M50 35v30M60 35v30" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="50" y="50" width="15" height="10" rx="1" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <rect x="53" y="52" width="9" height="6" rx="1" fill="#263238"/>
                <path d="M45 45l-5 5h10l-5 5" fill="none" stroke="#FFEB3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="35" cy="55" r="2.5" fill="#F44336" stroke="#C62828" stroke-width="1"/>
                <circle cx="45" cy="55" r="2.5" fill="#2196F3" stroke="#1565C0" stroke-width="1"/>
                <path d="M65 30v5M69 30v5" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M65 32h4" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 65h40" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M55 55h5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'warning-triangle',
            title: '警示三角牌',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 70h40L50 35 30 70z" fill="#FF5252" stroke="#D32F2F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 65h30L50 40 35 65z" fill="#FFCDD2" stroke="#D32F2F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 50v7" stroke="#D32F2F" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="60" r="1.5" fill="#D32F2F"/>
                <path d="M25 75h50" stroke="#D32F2F" stroke-width="2" stroke-linecap="round"/>
                <path d="M47 70h6" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 70v5M50 70v5M70 70v5" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55l20 0M38 60h24" stroke="#D32F2F" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v-5" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'safety-hammer',
            title: '安全锤',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l-10 10 10 10 10-10L35 45z" fill="#F44336" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 55l25-15" stroke="#455A64" stroke-width="3" stroke-linecap="round"/>
                <path d="M70 40l-5 7.5L75 55l7.5-5L70 40z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M60 47.5l5-5" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45l-5-5 5-5 10 10-10 0z" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 65l-5 5 5 5 10-10h-10z" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 55v-10" stroke="#C62828" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M30 50h10" stroke="#C62828" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55l20-12" stroke="#607D8B" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 45l5 5M45 45l-5 5M25 55l5-5M45 55l-5-5" stroke="#FF8A80" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 40l5 5M70 40l-5 5M75 55l5-5M75 55l-5-5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'fire-extinguisher',
            title: '灭火器',
            category: 'car-repair',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v5H45v-5z" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35h20v40H40V35z" fill="#F44336" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35l-5 5v30l5 5M55 35l5 5v30l-5 5" fill="#EF5350" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 25v5" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 30h10" stroke="#455A64" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M45 40h10M45 50h10M45 60h10" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v40" stroke="#C62828" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 75h20" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 65h10M45 70h10" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 25l5-5 5 5h-10z" fill="#FF8A80" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        }
    ],
    
    // 获取所有汽车维修图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有汽车维修图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个汽车维修图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加汽车维修图标');
        }
    }
};

// 页面加载时自动将汽车维修图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CarRepairIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarRepairIcons;
}
