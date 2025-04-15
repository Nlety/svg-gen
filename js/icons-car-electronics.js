/**
 * 汽车用品图标集-车载电子
 * 遵循彩色简约线条风格
 */

const CarElectronicsIcons = {
    // 车载电子图标集合
    icons: [
        {
            id: 'car-charger',
            title: '车载充电器',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v30H40V35z" fill="#78909C" stroke="#37474F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45h20M40 55h20" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#455A64" stroke="#37474F" stroke-width="1.5"/>
                <path d="M50 40v20" stroke="#37474F" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 2"/>
                <path d="M40 35c0-2 2-5 10-5s10 3 10 5" fill="#B0BEC5" stroke="#37474F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5h10v5" stroke="#37474F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 65h10" stroke="#37474F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 70c0 0-5-2-5-5h10c0 3-5 5-5 5z" fill="#4CAF50" stroke="#388E3C" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="2" fill="#4FC3F7"/>
                <path d="M47 50h-2M55 50h-2" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 40l3 3M58 60l-3-3" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'gps-navigation',
            title: '导航仪',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="30" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="35" y="35" width="30" height="20" rx="1" fill="#1976D2" stroke="#0D47A1" stroke-width="1.5"/>
                <path d="M45 45l5-5 5 5-5 5-5-5z" fill="#BBDEFB" stroke="#0D47A1" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="45" r="2" fill="#0D47A1"/>
                <path d="M38 45h4M38 40h4M38 50h4M58 45h4M58 40h4M58 50h4" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65c0 0-5-5-5-10h20c0 5-5 10-5 10" fill="none" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 63h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 65v5M55 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h30" stroke="#0D47A1" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M42 42c0.5-1 1.5-2 3-2M58 48c-0.5 1-1.5 2-3 2" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dash-cam',
            title: '行车记录仪',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="39" y="45" width="22" height="10" rx="1" fill="#263238" stroke="#263238" stroke-width="1"/>
                <circle cx="50" cy="50" r="5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="2" fill="#F44336"/>
                <path d="M65 47h5M30 47h-5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="65" y="45" width="5" height="10" rx="1" fill="#607D8B" stroke="#263238" stroke-width="1"/>
                <path d="M30 65c0 0 5-5 20-5s20 5 20 5" fill="none" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50h-2M57 50h-2" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45h16" stroke="#90A4AE" stroke-width="0.75" stroke-linecap="round"/>
                <circle cx="67.5" cy="50" r="1" fill="#4CAF50"/>
                <path d="M32 35l36 5" stroke="#263238" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M68 40l-2-3 2-3" stroke="#263238" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'car-bluetooth',
            title: '车载蓝牙',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v30H40V35z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 40h10v20H45V40z" fill="#1976D2" stroke="#0D47A1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 47l-3 3 3 3 3-3-3-3z" fill="#BBDEFB" stroke="#0D47A1" stroke-width="1" stroke-linejoin="round"/>
                <path d="M40 45h5M40 55h5M55 45h5M55 55h5" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v-5h20v5" fill="#78909C" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 65h10" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65v5M55 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50h-3M58 50h-3" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="43" r="1" fill="#90CAF9"/>
                <circle cx="50" cy="57" r="1" fill="#90CAF9"/>
                <path d="M50 35c8 0 12 5 12 15s-4 15-12 15" stroke="#2196F3" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'parking-sensor',
            title: '倒车雷达',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M40 40v20M60 40v20" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="35" cy="45" r="2" fill="#F44336"/>
                <circle cx="35" cy="55" r="2" fill="#4CAF50"/>
                <circle cx="65" cy="45" r="2" fill="#F44336"/>
                <circle cx="65" cy="55" r="2" fill="#4CAF50"/>
                <path d="M35 65v5h30v-5" fill="none" stroke="#263238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 70h30" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 50c0 0 5-2 5-5s-5-5-5-5-5 2-5 5 5 5 5 5z" fill="#FFEB3B" stroke="#FBC02D" stroke-width="1" stroke-linejoin="round"/>
                <path d="M50 44v8M46 48h8" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 50h5M65 50h5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30c10 0 15 5 15 20s-5 20-15 20" stroke="#2196F3" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1" opacity="0.5"/>
                <path d="M50 30c-10 0-15 5-15 20s5 20 15 20" stroke="#2196F3" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'car-audio',
            title: '车载音响',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="2" fill="#37474F" stroke="#263238" stroke-width="2"/>
                <rect x="30" y="40" width="15" height="20" rx="1" fill="#263238"/>
                <rect x="55" y="40" width="15" height="20" rx="1" fill="#263238"/>
                <circle cx="37.5" cy="50" r="7" fill="#78909C" stroke="#455A64" stroke-width="1.5"/>
                <circle cx="37.5" cy="50" r="3" fill="#455A64" stroke="#263238" stroke-width="1"/>
                <circle cx="62.5" cy="50" r="7" fill="#78909C" stroke="#455A64" stroke-width="1.5"/>
                <circle cx="62.5" cy="50" r="3" fill="#455A64" stroke="#263238" stroke-width="1"/>
                <path d="M50 42h-2.5M50 45h-2.5M50 48h-2.5M50 51h-2.5M50 54h-2.5M50 57h-2.5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 42h2.5M50 45h2.5M50 48h2.5M50 51h2.5M50 54h2.5M50 57h2.5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35v-5M65 35v-5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M37.5 43v14M62.5 43v14" stroke="#CFD8DC" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'car-vacuum',
            title: '车载吸尘器',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45h20v15H35V45z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 52.5h5M55 52.5h15" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M65 45c2.5 0 5 3.5 5 7.5s-2.5 7.5-5 7.5" fill="none" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45v-5h20v5" fill="#78909C" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 60v5h20v-5" fill="#78909C" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 65h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <circle cx="45" cy="52.5" r="5" fill="#90A4AE" stroke="#263238" stroke-width="1.5"/>
                <circle cx="45" cy="52.5" r="2" fill="#263238"/>
                <path d="M40 47.5c-2 0-5 1-5 5s3 5 5 5" fill="none" stroke="#546E7A" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M40 40l5 5M50 40l-5 5M40 65l5-5M50 65l-5-5" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 47.5v10" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 2"/>
                <path d="M35 52.5h5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-air-purifier',
            title: '车载空气净化器',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v25H40V40z" fill="#90A4AE" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 46h20M40 59h20" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <rect x="43" y="48" width="14" height="8" rx="4" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M45 52h10" stroke="#2196F3" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40c0-2.5 2-5 10-5s10 2.5 10 5" fill="#78909C" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 35v-3M55 35v-3" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 70h10" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 65v5h20v-5" fill="none" stroke="#263238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 70h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 46v-3" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40c0-1 2-2 5-2s5 1 5 2" stroke="#CFD8DC" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M38 52c4 0 8-2 12-2s8 2 12 2" stroke="#90CAF9" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 1" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'tire-pressure',
            title: '胎压监测器',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <circle cx="50" cy="50" r="10" fill="#263238" stroke="#263238" stroke-width="1.5"/>
                <path d="M50 40v20M40 50h20" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 43l14 14M57 43L43 57" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#F44336" stroke="#B71C1C" stroke-width="1"/>
                <path d="M50 35l3 3M50 65l-3-3M35 50l3 3M65 50l-3-3" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 25c11 0 20 9 20 20M50 75c-11 0-20-9-20-20" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M60 30c5.5 5.5 5.5 14.5 0 20M40 70c-5.5-5.5-5.5-14.5 0-20" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 60c-5.5-5.5-5.5-14.5 0-20M70 40c5.5 5.5 5.5 14.5 0 20" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'car-fridge',
            title: '车载冰箱',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="2" fill="#90A4AE" stroke="#263238" stroke-width="2"/>
                <path d="M30 45h40" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <rect x="35" y="35" width="30" height="5" rx="1" fill="#B0BEC5" stroke="#455A64" stroke-width="1"/>
                <rect x="35" y="50" width="30" height="15" rx="1" fill="#ECEFF1" stroke="#455A64" stroke-width="1.5"/>
                <path d="M40 37.5h20" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55h20M40 60h20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45v-5M55 45v-5" stroke="#78909C" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <path d="M40 70v5M60 70v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <circle cx="40" cy="40" r="1.5" fill="#4FC3F7"/>
                <circle cx="40" cy="52.5" r="1.5" fill="#81D4FA"/>
                <path d="M60 42c-2-2-5-2-10-2s-8 0-10 2" stroke="#90CAF9" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M60 58c-2 2-5 2-10 2s-8 0-10-2" stroke="#B3E5FC" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'phone-holder',
            title: '车载手机支架',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="25" width="30" height="45" rx="3" fill="#78909C" stroke="#263238" stroke-width="2"/>
                <rect x="40" y="30" width="20" height="35" rx="2" fill="#B0BEC5" stroke="#455A64" stroke-width="1.5"/>
                <path d="M45 35h10M45 40h10M45 45h10" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="3" fill="#546E7A" stroke="#263238" stroke-width="1"/>
                <path d="M50 70c0 0-5 3-5 10s5 3 5 3 5 4 5-3-5-10-5-10z" fill="#455A64" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="75" r="2" fill="#263238"/>
                <path d="M50 70v-10" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 85h10" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 65h20" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="32.5" r="1" fill="#263238"/>
                <path d="M45 80v5M55 80v5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50h-5M65 50h-5" stroke="#37474F" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'car-inverter',
            title: '车载逆变器',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="25" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="34" y="44" width="32" height="17" rx="1" fill="#263238"/>
                <path d="M60 44v17M40 44v17" stroke="#37474F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <circle cx="50" cy="52.5" r="5" fill="#E65100" stroke="#BF360C" stroke-width="1.5"/>
                <path d="M47 52.5h6M50 49.5v6" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 52.5h5M55 52.5h5" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 35l5 5M38 45l5-5" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M58 35l5 5M58 45l5-5" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v5" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 55h3M67 55h3" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'car-camera',
            title: '车载摄像头',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <circle cx="50" cy="50" r="8" fill="#263238" stroke="#37474F" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#546E7A" stroke="#263238" stroke-width="1"/>
                <circle cx="50" cy="50" r="2" fill="#90A4AE"/>
                <path d="M35 50h-5M65 50h5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="63" cy="43" r="1.5" fill="#F44336"/>
                <path d="M40 45h3M40 50h3M40 55h3M57 45h3M57 50h3M57 55h3" stroke="#78909C" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M44 40v-5M56 40v-5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M44 35h12" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M48 50l4-2v4l-4-2z" fill="#90A4AE"/>
                <path d="M45 30c0-2 2-3 5-3s5 1 5 3" stroke="#78909C" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'car-wifi',
            title: '车载WiFi',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M45 40v20M55 40v20" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="50" cy="50" r="4" fill="#1976D2" stroke="#0D47A1" stroke-width="1"/>
                <path d="M50 47.5v5M47.5 50h5" stroke="#90CAF9" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 50c2-3 5-5 10-5s8 2 10 5" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="0 2"/>
                <path d="M43 50c2-2 4-3 7-3s5 1 7 3" stroke="#2196F3" stroke-width="1" stroke-linecap="round" stroke-dasharray="0 2"/>
                <path d="M38 45h4M38 50h4M38 55h4M58 45h4M58 50h4M58 55h4" stroke="#78909C" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 65v5M60 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <circle cx="40" cy="45" r="1" fill="#4CAF50"/>
                <circle cx="40" cy="55" r="1" fill="#F44336"/>
                <circle cx="60" cy="45" r="1" fill="#4CAF50"/>
                <circle cx="60" cy="55" r="1" fill="#F44336"/>
            </svg>`
        },
        {
            id: 'car-power-bank',
            title: '车载移动电源',
            category: 'car-electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="35" width="30" height="35" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="40" y="40" width="20" height="25" rx="2" fill="#90A4AE" stroke="#263238" stroke-width="1.5"/>
                <path d="M45 45h10M45 50h10M45 55h10" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="65" r="2" fill="#4CAF50"/>
                <path d="M50 65h-0.5M50 65h0.5" stroke="#4CAF50" stroke-width="3" stroke-linecap="round"/>
                <path d="M45 35v-5h10v5" fill="none" stroke="#263238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 70v5M55 70v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75h10" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45h3M40 50h3M40 55h3M57 45h3M57 50h3M57 55h3" stroke="#78909C" stroke-width="0.5" stroke-linecap="round"/>
                <path d="M50 40v20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round" stroke-dasharray="4 2"/>
                <path d="M40 65h20" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 67.5h5M60 67.5h5" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        }
    ],
    
    // 获取所有车载电子图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有车载电子图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个车载电子图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加车载电子图标');
        }
    }
};

// 页面加载时自动将车载电子图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CarElectronicsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarElectronicsIcons;
}
