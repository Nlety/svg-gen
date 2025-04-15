/**
 * 医疗保健图标集-医疗器械
 * 遵循彩色简约线条风格
 */

const MedicalDevicesIcons = {
    // 医疗器械图标集合
    icons: [
        {
            id: 'blood-pressure-monitor',
            title: '血压计',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="35" width="30" height="20" rx="2" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <circle cx="50" cy="45" r="8" fill="#FFFFFF" stroke="#455A64" stroke-width="1.5"/>
                <circle cx="50" cy="45" r="6" fill="#F5F5F5" stroke="#455A64" stroke-width="1"/>
                <path d="M48 43l2 2 2-2M48 47l2-2 2 2" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 45h-3M57 45h3" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 55h24v5c0 1.1-0.9 2-2 2H40c-1.1 0-2-0.9-2-2v-5z" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <path d="M35 60v5M65 60v5" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 65v10" stroke="#42A5F5" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 75c3 0 15-3 15-15" stroke="#42A5F5" stroke-width="2" stroke-linecap="round" fill="none"/>
                <circle cx="65" cy="60" r="2" fill="#EF5350" stroke="#455A64" stroke-width="1"/>
                <path d="M42 50h16M44 40h12" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'glucose-meter',
            title: '血糖仪',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="30" width="30" height="40" rx="3" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <rect x="40" y="35" width="20" height="10" rx="1" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <rect x="42" y="50" width="16" height="15" rx="1" fill="#FFFFFF" stroke="#455A64" stroke-width="1"/>
                <circle cx="50" cy="57.5" r="5" fill="#FFECB3" stroke="#FFA000" stroke-width="1"/>
                <path d="M48 57.5h4M50 55.5v4" stroke="#FFA000" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 75h24" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 75v-5M60 75v-5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40h10" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 57.5h2M56 57.5h2" stroke="#FFC107" stroke-width="1" stroke-linecap="round"/>
                <circle cx="45" cy="45" r="1.5" fill="#EF5350"/>
                <circle cx="55" cy="45" r="1.5" fill="#4CAF50"/>
                <path d="M55 80c0 0 2-2 5-2s5 2 5 2" stroke="#F44336" stroke-width="1" stroke-linecap="round"/>
                <path d="M65 82l-1-4-4-1" stroke="#F44336" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>`
        },
        {
            id: 'thermometer',
            title: '体温计',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 30v30c0 5.5-4.5 10-10 10s-10-4.5-10-10V30" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 50V30h10v20" fill="#ECEFF1" stroke="#455A64" stroke-width="1.5"/>
                <rect x="48" y="30" width="4" height="30" fill="#E53935" stroke="#C62828" stroke-width="0.5"/>
                <circle cx="50" cy="60" r="6" fill="#EF9A9A" stroke="#C62828" stroke-width="1.5"/>
                <path d="M48 37h4M48 47h4" stroke="#FFCDD2" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M50 25v5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 66v4" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M46 60h8" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="60" r="2" fill="#FFCDD2"/>
                <path d="M44 40h1M44 45h1M44 50h1M44 35h1M55 40h1M55 45h1M55 50h1M55 35h1" stroke="#90A4AE" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'stethoscope',
            title: '听诊器',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30c-2.8 0-5 2.2-5 5v15c0 8.3 6.7 15 15 15s15-6.7 15-15V35c0-2.8-2.2-5-5-5" fill="none" stroke="#2196F3" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="35" cy="25" r="5" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5"/>
                <circle cx="65" cy="25" r="5" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M35 30v-5M65 30v-5" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 30h5M55 30h5" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <circle cx="65" cy="52" r="8" fill="#BBDEFB" stroke="#1565C0" stroke-width="2"/>
                <circle cx="65" cy="52" r="4" fill="#E3F2FD"/>
                <path d="M40 20h20" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 25c0-2.8 2.2-5 5-5M65 25c0-2.8-2.2-5-5-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 65c-5.5 0-10-4.5-10-10s4.5-10 10-10" stroke="#2196F3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <path d="M63 49l4 6M67 49l-4 6" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'oxygen-concentrator',
            title: '制氧机',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="3" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="15" rx="2" fill="#FFFFFF" stroke="#455A64" stroke-width="1.5"/>
                <circle cx="42.5" cy="47.5" r="2.5" fill="#81D4FA" stroke="#0288D1" stroke-width="1"/>
                <circle cx="50" cy="47.5" r="2.5" fill="#81D4FA" stroke="#0288D1" stroke-width="1"/>
                <circle cx="57.5" cy="47.5" r="2.5" fill="#81D4FA" stroke="#0288D1" stroke-width="1"/>
                <rect x="40" y="60" width="20" height="5" rx="1" fill="#90A4AE" stroke="#455A64" stroke-width="1"/>
                <path d="M45 60v-5M55 60v-5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v-5M60 35h5v5M40 35h-5v5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 30c0 0 15-10 20 0" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M30 70h40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 35h16" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75c0 0 5-3 15-3s15 3 15 3" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'nebulizer',
            title: '雾化器',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 65h20v10H40V65z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 65V55h10v10" fill="#ECEFF1" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 55l-5-15h20l-5 15H45z" fill="#B3E5FC" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 40h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="35" r="5" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M48 35h4M50 33v4" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 75h20" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 70h16M47 60h6" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 50c0 0 3-2 8 0 5 2 8 0 8 0" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v-5M50 80v-5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'massager',
            title: '按摩器',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35c0-5.5 4.5-10 10-10s10 4.5 10 10v30c0 5.5-4.5 10-10 10s-10-4.5-10-10V35z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 50h20M40 60h20" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="35" r="5" fill="#2196F3" stroke="#0D47A1" stroke-width="1.5"/>
                <path d="M48 35h4M50 33v4" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M44 40c0 0 3 2 6 2s6-2 6-2" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M44 70c0 0 3-2 6-2s6 2 6 2" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45c-2.8 0-5 2.2-5 5v5c0 2.8 2.2 5 5 5" stroke="#90CAF9" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M65 45c2.8 0 5 2.2 5 5v5c0 2.8-2.2 5-5 5" stroke="#90CAF9" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M45 25h10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 20v5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'face-mask',
            title: '口罩',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0 0 0 15 20 15s20-15 20-15v20c0 0 0 15-20 15s-20-15-20-15V40z" fill="#E3F2FD" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40c0 0 5 15 20 15s20-15 20-15" fill="none" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45v10M65 45v10" stroke="#90CAF9" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M30 50h40" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 48c0 0 5 2 10 2s10-2 10-2" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55c0 0 2.5 5 10 5s10-5 10-5" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 45l5-5M75 45l-5-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 55l5 5M75 55l-5 5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 42l30 16M35 58l30-16" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'medical-gloves',
            title: '医用手套',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0-5.5 4.5-10 10-10s10 4.5 10 10v25c0 2.8-2.2 5-5 5H35c-2.8 0-5-2.2-5-5V40z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M35 30c0 0 0 20 0 30s0 10 5 10" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40V30c0-2.8 2.2-5 5-5s5 2.2 5 5v15" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 45V35c0-2.8 2.2-5 5-5s5 2.2 5 5v15" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 50V40c0-2.8 2.2-5 5-5s5 2.2 5 5v15c0 2.8-2.2 5-5 5H60c-5.5 0-10-4.5-10-10V40" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M40 35v20M45 35v20" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 40v15M65 45v10M75 50v5" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45h10M60 45h5M70 50h5" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="70" r="3" fill="#E1F5FE" stroke="#0288D1" stroke-width="1"/>
                <circle cx="70" cy="70" r="3" fill="#E1F5FE" stroke="#0288D1" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'bandage',
            title: '绷带',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c8-5 10-7 20-7s12 2 20 7c-8 5-10 7-20 7s-12-2-20-7z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M70 40c-8 5-10 7-20 7s-12-2-20-7v20c8-5 10-7 20-7s12 2 20 7V40z" fill="#ECEFF1" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M30 60c8-5 10-7 20-7s12 2 20 7" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 37l30 20M35 42l30 20M35 47l30 20M35 52l30 20M35 57l30 20" stroke="#EEEEEE" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 40h5M70 40h5M25 60h5M70 60h5" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45v10M70 45v10" stroke="#BDBDBD" stroke-width="1" stroke-dasharray="2 1" stroke-linecap="round"/>
                <path d="M50 40v20" stroke="#EEEEEE" stroke-width="2" stroke-dasharray="2 2" stroke-linecap="round"/>
                <path d="M40 37c0 0 5-1 10-1s10 1 10 1M40 60c0 0 5 1 10 1s10-1 10-1" stroke="#EEEEEE" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'medical-alcohol',
            title: '医用酒精',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v30H40V40z" fill="#E3F2FD" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M42 40h16l-3-10H45l-3 10z" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30l-2-5h14l-2 5H45z" fill="#2196F3" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70l-3 5h26l-3-5H40z" fill="#2196F3" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M37 75h26" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 45h10M45 50h10M45 55h10M45 65h10M45 60h10" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M48.5 35v-10" stroke="#1976D2" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M51.5 35v-10" stroke="#1976D2" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M47 25h6" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <text x="50" y="58" font-family="Arial" font-size="6" text-anchor="middle" fill="#1976D2" font-weight="bold">75%</text>
            </svg>`
        },
        {
            id: 'povidone-iodine',
            title: '碘伏',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v30H40V40z" fill="#FFF8E1" stroke="#FF6F00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M42 40h16l-3-10H45l-3 10z" fill="#FFECB3" stroke="#FF6F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30l-2-5h14l-2 5H45z" fill="#FF9800" stroke="#FF6F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70l-3 5h26l-3-5H40z" fill="#FF9800" stroke="#FF6F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M37 75h26" stroke="#FF6F00" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 45h10M45 50h10M45 55h10M45 65h10M45 60h10" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
                <path d="M48.5 35v-10" stroke="#FF6F00" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M51.5 35v-10" stroke="#FF6F00" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M47 25h6" stroke="#FF6F00" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="6" fill="#FF9800" stroke="#FF6F00" stroke-width="1" opacity="0.2"/>
                <text x="50" y="57" font-family="Arial" font-size="5" text-anchor="middle" fill="#FF6F00" font-weight="bold">PVPI</text>
            </svg>`
        },
        {
            id: 'cotton-swab',
            title: '药棉',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 50h20v5c0 5.5-4.5 10-10 10s-10-4.5-10-10v-5z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50V40h20v10" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 40V30h20v10" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v20M55 30v20" stroke="#EEEEEE" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65v-5c0-2.8 2.2-5 5-5s5 2.2 5 5v5" stroke="#EEEEEE" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 35h20M40 45h20" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55c0 0 3 3 5 3s5-3 5-3" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <ellipse cx="50" cy="65" rx="10" ry="3" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M45 65c0 0 1.5 1 5 1s5-1 5-1" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'adhesive-bandage',
            title: '创口贴',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" rx="5" fill="#FFFDE7" stroke="#FBC02D" stroke-width="1.5" transform="rotate(0 50 50)"/>
                <rect x="40" y="45" width="20" height="10" rx="2" fill="#FFFFFF" stroke="#FBC02D" stroke-width="1" transform="rotate(0 50 50)"/>
                <circle cx="45" cy="50" r="2.5" fill="#FBC02D"/>
                <circle cx="55" cy="50" r="2.5" fill="#FBC02D"/>
                <path d="M50 45v10" stroke="#FBC02D" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M40 50h20" stroke="#FBC02D" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M36 45l28 10M36 55l28-10" stroke="#FFF9C4" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45l3-3M35 55l3 3M65 45l-3-3M65 55l-3 3" stroke="#FBC02D" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M42 48h16M42 52h16" stroke="#FFF9C4" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'medical-tape',
            title: '医用胶带',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v10H25V40z" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1.5"/>
                <circle cx="30" cy="45" r="10" fill="#EEEEEE" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M28 40v10M33 40v10M38 40v10M43 40v10M48 40v10M53 40v10M58 40v10M63 40v10M68 40v10M73 40v10" stroke="#E0E0E0" stroke-width="0.75" stroke-linecap="round"/>
                <circle cx="30" cy="45" r="5" fill="#F5F5F5"/>
                <circle cx="30" cy="45" r="2" fill="#9E9E9E"/>
                <path d="M20 45h5M35 45h40" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 35v5M30 50v5" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 55c0 0 5 3 10 0" stroke="#E0E0E0" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M30 60c6 0 10-5 10-5" stroke="#EEEEEE" stroke-width="0.75" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'first-aid-kit',
            title: '急救箱',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#EF5350" stroke="#C62828" stroke-width="2"/>
                <rect x="40" y="35" width="20" height="5" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 40v-5M55 40v-5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50h10M50 45v10" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h30M35 65h30" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 40v30M58 40v30" stroke="#C62828" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M30 70h40" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <rect x="45" y="30" width="10" height="5" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'ice-pack',
            title: '冰袋',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v35H35V40z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30v5H35v-5z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M40 45h5v5h-5v-5zM50 45h5v5h-5v-5zM45 50h5v5h-5v-5zM55 50h5v5h-5v-5zM40 55h5v5h-5v-5zM50 55h5v5h-5v-5zM45 60h5v5h-5v-5zM55 60h5v5h-5v-5zM40 65h5v5h-5v-5zM50 65h5v5h-5v-5z" fill="#81D4FA" stroke="#0288D1" stroke-width="0.75"/>
                <path d="M38 42h24" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v35" stroke="#0288D1" stroke-width="1" stroke-dasharray="2 1" stroke-linecap="round"/>
                <path d="M38 38c0 0 6-8 12-8s12 8 12 8" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M35 75h30" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v5M60 35v5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'hot-water-bottle',
            title: '热水袋',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40c0-2.8 2.2-5 5-5h20c2.8 0 5 2.2 5 5v30c0 2.8-2.2 5-5 5H40c-2.8 0-5-2.2-5-5V40z" fill="#FFCCBC" stroke="#E64A19" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35v-5h10v5" stroke="#E64A19" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 30h10" stroke="#E64A19" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#FFAB91" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50c0 0 2.5-2.5 5-2.5s5 2.5 5 2.5" stroke="#FFAB91" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 60c0 0 2.5 2.5 5 2.5s5-2.5 5-2.5" stroke="#FFAB91" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v30" stroke="#FF8A65" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M42 40c0 0 4-3 8-3s8 3 8 3" stroke="#FFAB91" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#FF8A65"/>
                <circle cx="43" cy="55" r="1.5" fill="#FF8A65"/>
                <circle cx="57" cy="55" r="1.5" fill="#FF8A65"/>
                <path d="M35 75h30" stroke="#E64A19" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'foot-massager',
            title: '脚底按摩器',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="55" rx="25" ry="15" fill="#C5CAE9" stroke="#3F51B5" stroke-width="2"/>
                <ellipse cx="50" cy="55" rx="20" ry="10" fill="#7986CB" stroke="#3F51B5" stroke-width="1.5"/>
                <path d="M35 55c0 0 5 5 15 5s15-5 15-5" stroke="#3F51B5" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M40 52a2 2 0 1 0 0 5 2 2 0 1 0 0-5M45 50a2 2 0 1 0 0 5 2 2 0 1 0 0-5M50 49a2 2 0 1 0 0 5 2 2 0 1 0 0-5M55 50a2 2 0 1 0 0 5 2 2 0 1 0 0-5M60 52a2 2 0 1 0 0 5 2 2 0 1 0 0-5" fill="#C5CAE9" stroke="#3F51B5" stroke-width="1"/>
                <path d="M40 59a2 2 0 1 0 0 5 2 2 0 1 0 0-5M45 60a2 2 0 1 0 0 5 2 2 0 1 0 0-5M50 60.5a2 2 0 1 0 0 5 2 2 0 1 0 0-5M55 60a2 2 0 1 0 0 5 2 2 0 1 0 0-5M60 59a2 2 0 1 0 0 5 2 2 0 1 0 0-5" fill="#C5CAE9" stroke="#3F51B5" stroke-width="1"/>
                <path d="M50 45v5" stroke="#3F51B5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35c5 0 10 2.5 10 5s-5 5-10 5-10-2.5-10-5 5-5 10-5z" fill="#7986CB" stroke="#3F51B5" stroke-width="1.5"/>
                <path d="M45 40h10" stroke="#C5CAE9" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v10M55 35v10" stroke="#3F51B5" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M40 55h20" stroke="#C5CAE9" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'neck-massager',
            title: '肩颈按摩器',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-5.5 4.5-10 10-10h20c5.5 0 10 4.5 10 10v10c0 5.5-4.5 10-10 10H40c-5.5 0-10-4.5-10-10V50z" fill="#E1BEE7" stroke="#7B1FA2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zM65 40c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5 2.2-5 5-5z" fill="#CE93D8" stroke="#7B1FA2" stroke-width="1.5"/>
                <circle cx="35" cy="45" r="2.5" fill="#7B1FA2"/>
                <circle cx="65" cy="45" r="2.5" fill="#7B1FA2"/>
                <path d="M35 50v20M65 50v20" stroke="#7B1FA2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60c0 0 5 5 10 5s10-5 10-5" stroke="#CE93D8" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="42" cy="55" r="2.5" fill="#CE93D8" stroke="#7B1FA2" stroke-width="1"/>
                <circle cx="50" cy="55" r="2.5" fill="#CE93D8" stroke="#7B1FA2" stroke-width="1"/>
                <circle cx="58" cy="55" r="2.5" fill="#CE93D8" stroke="#7B1FA2" stroke-width="1"/>
                <path d="M40 45h20" stroke="#CE93D8" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#7B1FA2" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 40l24 5M38 65l24-5" stroke="#E1BEE7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'physiotherapy-device',
            title: '理疗仪',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="25" rx="2" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="15" rx="1" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <circle cx="40" cy="47.5" r="2.5" fill="#4CAF50" stroke="#2E7D32" stroke-width="1"/>
                <circle cx="50" cy="47.5" r="2.5" fill="#FFC107" stroke="#FF8F00" stroke-width="1"/>
                <circle cx="60" cy="47.5" r="2.5" fill="#F44336" stroke="#C62828" stroke-width="1"/>
                <path d="M70 42.5v10" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 40v-5h-5M70 50v5h-5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 65c0 0 10 5 20 5s20-5 20-5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M35 60v10M40 60v15M45 60v15M50 60v15M55 60v15M60 60v15M65 60v10" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="75" r="2" fill="#4CAF50" stroke="#2E7D32" stroke-width="0.75"/>
                <circle cx="50" cy="75" r="2" fill="#FFC107" stroke="#FF8F00" stroke-width="0.75"/>
                <circle cx="60" cy="75" r="2" fill="#F44336" stroke="#C62828" stroke-width="0.75"/>
                <path d="M30 60h40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'moxibustion-box',
            title: '艾灸盒',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45h30v20H35V45z" fill="#A1887F" stroke="#5D4037" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45v20M50 45v20M60 45v20" stroke="#5D4037" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <circle cx="40" cy="55" r="2.5" fill="none" stroke="#5D4037" stroke-width="1"/>
                <circle cx="50" cy="55" r="2.5" fill="none" stroke="#5D4037" stroke-width="1"/>
                <circle cx="60" cy="55" r="2.5" fill="none" stroke="#5D4037" stroke-width="1"/>
                <path d="M35 45c0-8 6.7-15 15-15s15 7 15 15" fill="#D7CCC8" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M40 40c0-5.5 4.5-10 10-10s10 4.5 10 10" fill="none" stroke="#5D4037" stroke-width="1" stroke-dasharray="2 1"/>
                <path d="M45 35c0 0 3-2 5-2s5 2 5 2" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45h16M42 65h16" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#5D4037" stroke-width="1" stroke-dasharray="2 1" stroke-linecap="round"/>
                <path d="M45 30c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" fill="none"/>
                <path d="M40 70v5M60 70v5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 75h20" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cupping-set',
            title: '拔罐器',
            category: 'medical-devices',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M38 50c0-6.6 5.4-12 12-12s12 5.4 12 12v15c0 2.8-2.2 5-5 5H43c-2.8 0-5-2.2-5-5V50z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round" fill-opacity="0.7"/>
                <path d="M50 30v8" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="30" r="2" fill="#0288D1"/>
                <path d="M45 50c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M38 55h24" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 65h14" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 50c0 0 5 5 12 5s12-5 12-5" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 68l16-6M42 72h16" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M62 50c5.5 0 10-4.5 10-10s-4.5-10-10-10-10 4.5-10 10" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round" fill-opacity="0.7"/>
                <circle cx="62" cy="37" r="1.5" fill="#0288D1"/>
                <path d="M62 30v5" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M62 40c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M59 50c0-1.7-1.3-3-3-3s-3 1.3-3 3" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有医疗器械图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有医疗器械图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个医疗器械图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加医疗器械图标');
        }
    }
};

// 页面加载时自动将医疗器械图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    MedicalDevicesIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MedicalDevicesIcons;
}
