/**
 * 汽车用品图标集-汽车清洁
 * 遵循彩色简约线条风格
 */

const CarCleaningIcons = {
    // 汽车清洁图标集合
    icons: [
        {
            id: 'car-shampoo',
            title: '洗车液',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v45H40V30z" fill="#29B6F6" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30l-5 10v30l5 5M60 30l5 10v30l-5 5" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 40h10v25H45V40z" fill="#81D4FA" stroke="#0288D1" stroke-width="1" stroke-linejoin="round"/>
                <path d="M40 40h20M40 50h20M40 60h20" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 75h20" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 30v-5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 25h10" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 80c0 0 5 3 10 0" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45c-3 0-5 2-5 5s2 5 5 5" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M65 45c3 0 5 2 5 5s-2 5-5 5" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'car-wax',
            title: '汽车蜡',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v30H40V35z" fill="#FFB74D" stroke="#EF6C00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35c0-2.5 4.5-5 10-5s10 2.5 10 5" fill="#FFCC80" stroke="#EF6C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 45h10v10H45V45z" fill="#FFE0B2" stroke="#EF6C00" stroke-width="1" stroke-linejoin="round"/>
                <path d="M40 65l-5 10h30l-5-10H40z" fill="#F57C00" stroke="#EF6C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40h20M40 55h20" stroke="#EF6C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#EF6C00" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 35v-5" stroke="#EF6C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30h10" stroke="#EF6C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 70l4-5h8l4 5" stroke="#FFCC80" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 50h10" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 45v10" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'windshield-washer-fluid',
            title: '玻璃水',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M38 30h24v45H38V30z" fill="#5C6BC0" stroke="#303F9F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M38 30l-3 5v35l3 5M62 30l3 5v35l-3 5" fill="#7986CB" stroke="#303F9F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 35h10v35H45V35z" fill="#C5CAE9" stroke="#303F9F" stroke-width="1" stroke-linejoin="round"/>
                <path d="M38 45h24M38 60h24" stroke="#303F9F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 75h24" stroke="#303F9F" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 25c0-3 5-5 5-5s5 2 5 5v5H45v-5z" fill="#9FA8DA" stroke="#303F9F" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="22" r="2" fill="#303F9F"/>
                <path d="M42 38l16-6M42 67l16-6" stroke="#9FA8DA" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 50h10" stroke="#7986CB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 42v16" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'interior-cleaner',
            title: '车内清洁剂',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M38 35h24v35H38V35z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M38 35c0-2.5 5.4-5 12-5s12 2.5 12 5" fill="#A5D6A7" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="43" y="45" width="14" height="15" rx="2" fill="#C8E6C9" stroke="#2E7D32" stroke-width="1"/>
                <path d="M38 70l-3 5h30l-3-5H38z" fill="#4CAF50" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M38 45h24M38 60h24" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <path d="M43 50h14M43 55h14" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45v15" stroke="#2E7D32" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 65l3 5M60 65l-3 5" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v-3M55 35v-3" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="32" r="2" fill="#2E7D32"/>
            </svg>`
        },
        {
            id: 'tire-cleaner',
            title: '轮胎清洁剂',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M38 30h24v40H38V30z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M38 30l-3 5v30l3 5M62 30l3 5v30l-3 5" fill="#607D8B" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="45" r="10" fill="#B0BEC5" stroke="#263238" stroke-width="1.5"/>
                <circle cx="50" cy="45" r="6" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <circle cx="50" cy="45" r="2" fill="#263238"/>
                <path d="M38 70l-3 5h30l-3-5H38z" fill="#263238" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 75h30" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 60h24" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 30c0-2 5-5 12-5s12 3 12 5" fill="#78909C" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5M55 30v-5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M46 41l8 8M54 41l-8 8" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'engine-cleaner',
            title: '发动机清洗剂',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v35H35V35z" fill="#F44336" stroke="#B71C1C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35l-5 5v25l5 5M65 35l5 5v25l-5 5" fill="#EF9A9A" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="40" y="45" width="20" height="15" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1.5"/>
                <path d="M35 70l-5 5h40l-5-5H35z" fill="#D32F2F" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 60h30" stroke="#B71C1C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75h40" stroke="#B71C1C" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 50h10" stroke="#EF5350" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 46v13" stroke="#EF5350" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35c0-3 6-5 15-5s15 2 15 5" fill="#EF9A9A" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42 35v-5M58 35v-5" stroke="#B71C1C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65l5 5h0l5-5" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-paint-cleaner',
            title: '车漆去污剂',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M38 35h24v35H38V35z" fill="#7E57C2" stroke="#4527A0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M38 35l-3 5v25l3 5M62 35l3 5v25l-3 5" fill="#9575CD" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M43 45h14v15H43V45z" fill="#D1C4E9" stroke="#4527A0" stroke-width="1"/>
                <path d="M38 70l-3 5h30l-3-5H38z" fill="#673AB7" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M38 45h24M38 60h24" stroke="#4527A0" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 35c0-2 5.4-5 12-5s12 3 12 5" fill="#9575CD" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 35v-5M55 35v-5" stroke="#4527A0" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="30" r="1.5" fill="#4527A0"/>
                <path d="M43 50h14M43 55h14" stroke="#B39DDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45v15" stroke="#B39DDB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M44 64l3 6M56 64l-3 6" stroke="#9575CD" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'paint-repair',
            title: '漆面修复',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="35" width="15" height="40" rx="2" fill="#78909C" stroke="#455A64" stroke-width="1.5"/>
                <rect x="50" y="35" width="15" height="40" rx="2" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <path d="M35 45h30M35 65h30" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 25l-5 10h30l-5-10H40z" fill="#90A4AE" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="42" y="20" width="16" height="5" rx="2" fill="#78909C" stroke="#455A64" stroke-width="1.5"/>
                <path d="M35 75h30" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M42.5 40h5M57.5 40h5M42.5 70h5M57.5 70h5" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M42.5 55h5M57.5 55h5" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v40" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 25v10M60 25v10" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <circle cx="50" cy="22.5" r="2" fill="#455A64"/>
            </svg>`
        },
        {
            id: 'car-wash-tools',
            title: '洗车工具',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 20l-15 5v10l30 10V25l-15-5z" fill="#42A5F5" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 75l5-40h30l5 40H30z" fill="#90CAF9" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35h30" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75h40" stroke="#1565C0" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45v20M50 45v20M60 45v20" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 65h26M38 55h24" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 25h30" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 75v-5M70 75v-5" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 20v-5" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="15" r="2" fill="#1565C0"/>
            </svg>`
        },
        {
            id: 'car-wash-sponge',
            title: '洗车海绵',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="5" fill="#FFEB3B" stroke="#F57F17" stroke-width="2"/>
                <path d="M35 40c0-5 5-10 15-10s15 5 15 10" fill="#FFF176" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 50h40" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45h30M35 55h30" stroke="#FFF59D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v20M50 40v20M60 40v20" stroke="#F57F17" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M35 60c0 5 5 10 15 10s15-5 15-10" fill="#FFF176" stroke="#F57F17" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42 37c0.5-0.5 1.5-2 8-2s7.5 1.5 8 2" stroke="#FFF59D" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 63c0.5 0.5 1.5 2 8 2s7.5-1.5 8-2" stroke="#FFF59D" stroke-width="1" stroke-linecap="round"/>
                <circle cx="35" cy="45" r="1" fill="#FBC02D"/>
                <circle cx="35" cy="55" r="1" fill="#FBC02D"/>
                <circle cx="65" cy="45" r="1" fill="#FBC02D"/>
                <circle cx="65" cy="55" r="1" fill="#FBC02D"/>
            </svg>`
        },
        {
            id: 'car-wipe-cloth',
            title: '擦车布',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40c0 0 5-5 10-5s10 5 15 0s10-5 15-5 10 5 10 5v20c0 0-5 5-10 5s-10-5-15 0-10 5-15 5-10-5-10-5V40z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 50h10c5 0 10-5 15 0s10 5 15 5h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 35v30M50 35v30M70 35v30" stroke="#0288D1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 40c0 0 5 5 10 5s10-5 15 0s10 5 15 5h10" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 60c0 0 5-5 10-5s10 5 15 0s10-5 15-5h10" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 40c0 0 5 5 15 0M35 60c0 0 5-5 15 0" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 40c0 0-5 5-15 0M65 60c0 0-5-5-15 0" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-trash-bin',
            title: '车载垃圾桶',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v30H35V40z" fill="#78909C" stroke="#37474F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40h40v5H30v-5z" fill="#455A64" stroke="#37474F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 70l-5 5h40l-5-5H35z" fill="#455A64" stroke="#37474F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 75h40" stroke="#37474F" stroke-width="2" stroke-linecap="round"/>
                <path d="M43 40v-5h14v5" fill="none" stroke="#37474F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 35v-5" stroke="#37474F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50h20M40 60h20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45v20M55 45v20" stroke="#37474F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 65l5 5h10l5-5" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45h40" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-wash-spray',
            title: '洗车水枪',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50l20-10v20L30 50z" fill="#42A5F5" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 40v20" stroke="#1565C0" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 50h20" stroke="#1565C0" stroke-width="2" stroke-linecap="round"/>
                <rect x="50" y="45" width="10" height="10" rx="2" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5"/>
                <rect x="60" y="47.5" width="10" height="5" rx="2" fill="#64B5F6" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M20 50h10" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 45c0 0-5 1-5 5s5 5 5 5" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 42l-2 2M35 58l-2-2" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 47.5l5-2.5M70 52.5l5 2.5" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <circle cx="55" cy="50" r="2" fill="#1565C0"/>
                <path d="M25 42v16" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'car-duster',
            title: '车用除尘掸',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 30l-20 5v30l20-5V30z" fill="#F48FB1" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 65l-10-5V30l10 5v30z" fill="#EC407A" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35l20-5" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40l20-5M35 50l20-5M35 60l20-5" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30l-5-10M55 27.5l-5-10M50 28.75l-5-10M60 30l-5-7.5" stroke="#F8BBD0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v30M60 30v30" stroke="#C2185B" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M30 33l10 5M30 45l10 5M30 57l10 5" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 30l5-5v30l-5 5" stroke="#C2185B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'car-vacuum-cleaner',
            title: '车用吸尘器',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 40h10v20H45V40z" fill="#5C6BC0" stroke="#283593" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 40l-5-10h20l-5 10H45z" fill="#3949AB" stroke="#283593" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30l-15 5v10l15-5V30z" fill="#7986CB" stroke="#283593" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40l-15 5" stroke="#283593" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 60l-5 10h20l-5-10H45z" fill="#3949AB" stroke="#283593" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 70h10" stroke="#283593" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 40v20M55 40v20" stroke="#283593" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10" stroke="#C5CAE9" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="2" fill="#283593"/>
                <path d="M30 40l-2-3M30 40l-2 3" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40h-5" stroke="#283593" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 30v-3M53 30v-3" stroke="#283593" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'microfiber-towel',
            title: '超细纤维毛巾',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="2" fill="#26A69A" stroke="#00796B" stroke-width="2"/>
                <path d="M25 45h50M25 55h50" stroke="#00796B" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35v30M45 35v30M55 35v30M65 35v30" stroke="#00796B" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 40h5M40 40h5M50 40h5M60 40h5M30 50h5M40 50h5M50 50h5M60 50h5M30 60h5M40 60h5M50 60h5M60 60h5" stroke="#4DB6AC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M27 37l3-2M37 37l3-2M47 37l3-2M57 37l3-2M67 37l3-2" stroke="#B2DFDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M27 63l3 2M37 63l3 2M47 63l3 2M57 63l3 2M67 63l3 2" stroke="#B2DFDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 42c0-1 1-2 2-2M25 52c0-1 1-2 2-2M25 62c0-1 1-2 2-2M73 42c0-1 1-2 2-2M73 52c0-1 1-2 2-2M73 62c0-1 1-2 2-2" stroke="#B2DFDB" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-detailing-brush',
            title: '车用细节刷',
            category: 'car-cleaning',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40l20-5v20l-20 5V40z" fill="#A1887F" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35l5-3v20l-5 3V35z" fill="#8D6E63" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40l20-5M40 60l20-5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45l10-5M30 55l10-5" stroke="#D7CCC8" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 50h5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v20M60 35v20" stroke="#5D4037" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M33 43l-6-3M33 57l-6 3M30 43v14" stroke="#D7CCC8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 42.5l10-2.5M45 47.5l10-2.5M45 52.5l10-2.5M45 57.5l10-2.5" stroke="#D7CCC8" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45l-5 2.5v5l5-2.5v-5z" fill="#8D6E63" stroke="#5D4037" stroke-width="1" stroke-linejoin="round"/>
            </svg>`
        }
    ],
    
    // 获取所有汽车清洁图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有汽车清洁图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个汽车清洁图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加汽车清洁图标');
        }
    }
};

// 页面加载时自动将汽车清洁图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CarCleaningIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarCleaningIcons;
}
