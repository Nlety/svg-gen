/**
 * 儿童玩具图标集
 * 遵循彩色简约线条风格
 */

const ToysIcons = {
    // 儿童玩具图标集合
    icons: [
        {
            id: 'building-blocks',
            title: '积木',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="60" width="15" height="15" fill="#FF9800" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <rect x="55" y="60" width="15" height="15" fill="#2196F3" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <rect x="42.5" y="45" width="15" height="15" fill="#4CAF50" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="30" width="15" height="15" fill="#F44336" stroke="#B71C1C" stroke-width="2" stroke-linejoin="round"/>
                <rect x="55" y="30" width="15" height="15" fill="#9C27B0" stroke="#6A1B9A" stroke-width="2" stroke-linejoin="round"/>
                <path d="M37.5 60v-15M62.5 60v-15M42.5 45H30M57.5 45H70M37.5 30v-5M62.5 30v-5" stroke="#757575" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M33 67.5h9M58 67.5h9M45.5 52.5h9M33 37.5h9M58 37.5h9" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" stroke-opacity="0.5"/>
                <path d="M35 75v5M65 75v5" stroke="#757575" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#757575" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'puzzle',
            title: '拼图',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h15v10c0 2.5 2.5 2.5 5 0s5 0 5 2.5V55h15v15h-15v-10c0-2.5-2.5-2.5-5 0s-5 0-5-2.5V45H30V30z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M70 30H55v10c0 2.5-2.5 2.5-5 0s-5 0-5 2.5V55H30v15h15v-10c0-2.5 2.5-2.5 5 0s5 0 5-2.5V45h15V30z" fill="#FF9800" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35v5M60 35v5M35 50h5M60 50h5M40 65v-5M60 65v-5" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35h5M60 35h5M35 50v5M60 50v5M35 65h5M60 65h5" stroke="#FAFAFA" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 40c-1 0-3 0-3-3s2-3 3-3M57 40c1 0 3 0 3-3s-2-3-3-3M43 60c-1 0-3 0-3 3s2 3 3 3M57 60c1 0 3 0 3 3s-2 3-3 3" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'toy-car',
            title: '玩具车',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 50l5-10h40l5 10v15H25V50z" fill="#EF5350" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="35" cy="65" r="7.5" fill="#424242" stroke="#212121" stroke-width="1.5"/>
                <circle cx="65" cy="65" r="7.5" fill="#424242" stroke="#212121" stroke-width="1.5"/>
                <circle cx="35" cy="65" r="3" fill="#BDBDBD"/>
                <circle cx="65" cy="65" r="3" fill="#BDBDBD"/>
                <path d="M30 50h40M30 57.5h40" stroke="#B71C1C" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50v-10M60 50v-10" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 45l-5 5M70 45l5 5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M32.5 42.5h35" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="35" width="10" height="5" rx="1" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
                <path d="M75 52.5v7.5H70" stroke="#C62828" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'doll',
            title: '洋娃娃',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="35" r="10" fill="#FFCC80" stroke="#E65100" stroke-width="1.5"/>
                <path d="M45 32.5c0-1 1-2 2.5-2s2.5 1 2.5 2M40 35c0 0 1-1 2-1s2 1 2 1M55 35c0 0 1-1 2-1s2 1 2 1M47.5 40c0 0 0 1 2.5 1s2.5-1 2.5-1" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 30c1-2 3-3 7-3s6 1 7 3" fill="none" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40l-5 5v10h30V45l-5-5" fill="#F48FB1" stroke="#D81B60" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 50h30" stroke="#D81B60" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v15M60 40v15" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 55l-5 20M55 55l5 20" fill="none" stroke="#D81B60" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="40" y="75" width="20" height="5" rx="2.5" fill="#F48FB1" stroke="#D81B60" stroke-width="1.5"/>
                <path d="M45 45c0 0 2-2 5-2s5 2 5 2" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 62.5h10M45 70h10" stroke="#D81B60" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'remote-control-car',
            title: '遥控车',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 55l5-10h50l5 10v15H20V55z" fill="#5C6BC0" stroke="#3949AB" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="30" cy="70" r="7.5" fill="#424242" stroke="#212121" stroke-width="1.5"/>
                <circle cx="70" cy="70" r="7.5" fill="#424242" stroke="#212121" stroke-width="1.5"/>
                <circle cx="30" cy="70" r="3" fill="#BDBDBD"/>
                <circle cx="70" cy="70" r="3" fill="#BDBDBD"/>
                <rect x="25" y="55" width="50" height="5" rx="2.5" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5"/>
                <path d="M30 55v-5M70 55v-5" stroke="#3949AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50v-5M60 50v-5" stroke="#C5CAE9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 47.5h30" stroke="#C5CAE9" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 55l-2.5 5M55 55l2.5 5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="25" width="10" height="15" rx="2" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5"/>
                <rect x="47.5" y="30" width="5" height="5" rx="1" fill="#B3E5FC" stroke="#0288D1" stroke-width="1"/>
                <path d="M50 40v5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'plush-toy',
            title: '毛绒玩具',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="60" rx="20" ry="25" fill="#FFCC80" stroke="#E65100" stroke-width="2"/>
                <circle cx="50" cy="40" r="15" fill="#FFCC80" stroke="#E65100" stroke-width="2"/>
                <circle cx="43" cy="36" r="2.5" fill="#5D4037"/>
                <circle cx="57" cy="36" r="2.5" fill="#5D4037"/>
                <path d="M46 43c0 0 1 2 4 2s4-2 4-2" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40l-7.5-5M65 40l7.5-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42.5 28c0 0-2.5-5-7.5-2.5s0 7.5 0 7.5" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M57.5 28c0 0 2.5-5 7.5-2.5s0 7.5 0 7.5" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 55c2-2 6-3 10-3s8 1 10 3" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 36l-1-1M57 36l1-1" stroke="#5D4037" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 70c-5 5-10 5-10 0M55 70c5 5 10 5 10 0" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'educational-toy',
            title: '益智玩具',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="30" width="50" height="40" rx="2" fill="#B39DDB" stroke="#673AB7" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 35h40M30 45h40M30 55h40M30 65h40" stroke="#673AB7" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 30v40M45 30v40M55 30v40M65 30v40" stroke="#673AB7" stroke-width="1" stroke-linecap="round"/>
                <circle cx="35" cy="35" r="3" fill="#FFEB3B" stroke="#FBC02D" stroke-width="1"/>
                <circle cx="55" cy="35" r="3" fill="#F44336" stroke="#C62828" stroke-width="1"/>
                <circle cx="45" cy="45" r="3" fill="#4CAF50" stroke="#2E7D32" stroke-width="1"/>
                <circle cx="65" cy="45" r="3" fill="#2196F3" stroke="#1565C0" stroke-width="1"/>
                <circle cx="35" cy="55" r="3" fill="#FF9800" stroke="#E65100" stroke-width="1"/>
                <circle cx="55" cy="55" r="3" fill="#9C27B0" stroke="#6A1B9A" stroke-width="1"/>
                <circle cx="45" cy="65" r="3" fill="#009688" stroke="#00695C" stroke-width="1"/>
                <circle cx="65" cy="65" r="3" fill="#FF5722" stroke="#BF360C" stroke-width="1"/>
                <path d="M36 36l18 18M45 36h9v9" stroke="#673AB7" stroke-width="1" stroke-linecap="round"/>
                <path d="M54 64l-18-18M54 46l-9 9" stroke="#673AB7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'outdoor-play',
            title: '户外游戏',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#A5D6A7" stroke="#2E7D32" stroke-width="1.5"/>
                <rect x="30" y="45" width="40" height="25" rx="2" fill="#FFB74D" stroke="#E65100" stroke-width="1.5"/>
                <path d="M35 45v-15M65 45v-15" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30h30" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50h20M40 55h20M40 60h20" stroke="#F57C00" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 50h5M65 50h5" stroke="#F57C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 70v-25M60 70v-25" fill="none" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <circle cx="25" cy="40" r="5" fill="#EF5350" stroke="#C62828" stroke-width="1.5"/>
                <circle cx="75" cy="40" r="5" fill="#42A5F5" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M20 25l5 5M70 25l5 5M25 75l5-5M75 75l-5-5" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 20h40M30 80h40" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'art-supplies',
            title: '画笔画板',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="35" rx="2" fill="#EEEEEE" stroke="#616161" stroke-width="2"/>
                <rect x="30" y="45" width="40" height="25" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M35 50h30M35 55h30M35 60h30M35 65h30" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M65 30l10 10-5 5-10-10z" fill="#FFA726" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35l10 10" stroke="#FFA726" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 40c0 0 5-15 15-15s15 5 15 15" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 30v10h25" fill="none" stroke="#616161" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="30" cy="30" r="5" fill="#4CAF50" stroke="#2E7D32" stroke-width="1.5"/>
                <circle cx="40" cy="25" r="5" fill="#F44336" stroke="#C62828" stroke-width="1.5"/>
                <circle cx="50" cy="30" r="5" fill="#2196F3" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M33 30h-6M40 22v6M47 30h6" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 28v4M40 25h-4M50 33v-6" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'musical-toy',
            title: '音乐玩具',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="50" width="40" height="20" rx="2" fill="#81C784" stroke="#388E3C" stroke-width="2"/>
                <rect x="35" y="40" width="5" height="10" fill="#81C784" stroke="#388E3C" stroke-width="1.5"/>
                <rect x="45" y="40" width="5" height="10" fill="#81C784" stroke="#388E3C" stroke-width="1.5"/>
                <rect x="55" y="40" width="5" height="10" fill="#81C784" stroke="#388E3C" stroke-width="1.5"/>
                <rect x="35" y="50" width="5" height="20" rx="1" fill="#FFFFFF" stroke="#388E3C" stroke-width="1"/>
                <rect x="45" y="50" width="5" height="20" rx="1" fill="#FFFFFF" stroke="#388E3C" stroke-width="1"/>
                <rect x="55" y="50" width="5" height="20" rx="1" fill="#FFFFFF" stroke="#388E3C" stroke-width="1"/>
                <rect x="65" y="40" width="5" height="10" fill="#81C784" stroke="#388E3C" stroke-width="1.5"/>
                <rect x="65" y="50" width="5" height="20" rx="1" fill="#FFFFFF" stroke="#388E3C" stroke-width="1"/>
                <path d="M35 75c0 0-5 0-5-5s5-5 5-5M45 75c0 0-5 0-5-5s5-5 5-5M55 75c0 0-5 0-5-5s5-5 5-5M65 75c0 0-5 0-5-5s5-5 5-5" stroke="#388E3C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 45c0-5 5-10 10-10s5 5 5 5M25 60c0 0-3 5 0 10s10 5 10 5M75 45c0-5-5-10-10-10s-5 5-5 5M75 60c0 0 3 5 0 10s-10 5-10 5" fill="none" stroke="#388E3C" stroke-width="1" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'role-play',
            title: '角色扮演',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 65l5-25h30l5 25l-20 10l-20-10z" fill="#C5CAE9" stroke="#3F51B5" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40l15-15l15 15" fill="none" stroke="#3F51B5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 45l10 5l10-5" stroke="#3F51B5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#3F51B5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v30M60 40v30" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 25c-3-3-9-3-9 0s3 5 0 9" fill="none" stroke="#FF9800" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 25c3-3 9-3 9 0s-3 5 0 9" fill="none" stroke="#F44336" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 55l-5 10M60 55l5 10" stroke="#3F51B5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 63l13 7l13-7" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="48" r="3" fill="#FFFFFF" stroke="#3F51B5" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'video-game',
            title: '电子游戏',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="5" fill="#424242" stroke="#212121" stroke-width="2"/>
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#78909C" stroke="#546E7A" stroke-width="1.5"/>
                <circle cx="38" cy="55" r="3" fill="#B0BEC5" stroke="#546E7A" stroke-width="1"/>
                <circle cx="62" cy="55" r="3" fill="#B0BEC5" stroke="#546E7A" stroke-width="1"/>
                <path d="M35 45h30" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="55" cy="45" r="2" fill="#F44336" stroke="#C62828" stroke-width="1"/>
                <circle cx="62" cy="45" r="2" fill="#4CAF50" stroke="#2E7D32" stroke-width="1"/>
                <path d="M36 55h4M38 53v4" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 50c-5 0-5-10 0-10h5v20h-5c-5 0-5-10 0-10z" fill="#616161" stroke="#212121" stroke-width="1.5"/>
                <path d="M75 50c5 0 5-10 0-10h-5v20h5c5 0 5-10 0-10z" fill="#616161" stroke="#212121" stroke-width="1.5"/>
                <path d="M45 45h5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <circle cx="69" cy="45" r="2" fill="#2196F3" stroke="#1565C0" stroke-width="1"/>
                <path d="M20 40l5 5v10l-5 5M80 40l-5 5v10l5 5" stroke="#212121" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'science-kit',
            title: '科学实验玩具',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h10l5 20h-20l5-20z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 30h10l5 40H50l5-40z" fill="#E1BEE7" stroke="#8E24AA" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="30" y="50" width="20" height="20" rx="1" fill="#BBDEFB" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M35 55h10M35 60h10M35 65h10" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 55h5M60 60h5M60 65h5" stroke="#8E24AA" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="40" r="5" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="60" cy="45" r="5" fill="#CE93D8" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M25 75h50" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <path d="M42.5 35l-5 10M57.5 35l-5 30" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M37.5 42.5c0 0 1-2.5 5-2.5s5 2.5 5 2.5" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M57.5 47.5c0 0 1-2.5 5-2.5s5 2.5 5 2.5" stroke="#AB47BC" stroke-width="1" stroke-linecap="round"/>
                <path d="M37.5 40l5-5M62.5 45l5-5" stroke="#E1F5FE" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'rc-plane',
            title: '遥控飞机',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 35l-10 20h20L50 35z" fill="#90CAF9" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <rect x="47.5" y="55" width="5" height="15" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M40 65l-15 5 15 5v-10z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 65l15 5-15 5v-10z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 55h10" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 60h10M45 65h10" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45l-15-5 15-5" fill="#E3F2FD" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 45l15-5-15-5" fill="#E3F2FD" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="3" fill="#FFFFFF" stroke="#1565C0" stroke-width="1"/>
                <path d="M50 35v-5" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="27.5" r="2.5" fill="#FFFFFF" stroke="#1565C0" stroke-width="1"/>
                <path d="M55 47.5c2 0 5-2.5 5-2.5M45 47.5c-2 0-5-2.5-5-2.5" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="30" cy="75" r="5" fill="#F5F5F5" stroke="#1565C0" stroke-width="1.5"/>
                <rect x="27.5" y="67.5" width="5" height="10" rx="2.5" fill="#90CAF9" stroke="#1565C0" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'water-gun',
            title: '水枪',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45h30v10H25V45z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M55 45h10l5 10H55V45z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M65 47.5h10M65 52.5h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 45v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M75 50l10-5v10l-10-5z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 45v-5h10v5M25 55v5h10v-5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 40c-5 0-5 5-10 5v10c5 0 5 5 10 5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 45v10M40 45v10M50 45v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M15 50h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M85 47.5l5-2.5M85 52.5l5 2.5" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
                <circle cx="20" cy="50" r="2.5" fill="#E1F5FE" stroke="#0288D1" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'beach-toys',
            title: '沙滩玩具',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 65l-5-15h40l-5 15H35z" fill="#FFCC80" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 50v-20l30 20V50" stroke="#E65100" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 45v-10l20 10v-10" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 55h30M37.5 60h25" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50v15M55 50v15" stroke="#FFB74D" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="35" cy="75" r="5" fill="#F44336" stroke="#B71C1C" stroke-width="1.5"/>
                <path d="M32.5 75h5M35 72.5v5" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <rect x="45" y="70" width="10" height="15" rx="1" fill="#4CAF50" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M50 70v15M47.5 75h5M47.5 80h5" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round"/>
                <path d="M65 70c2.5 0 5 2.5 5 5s-2.5 5-5 5-5-2.5-5-5 2.5-5 5-5z" fill="#2196F3" stroke="#0D47A1" stroke-width="1.5"/>
                <path d="M65 73c1.5 0 3 1.5 3 3s-1.5 2-3 2-3-0.5-3-2 1.5-3 3-3z" fill="#BBDEFB" stroke="#0D47A1" stroke-width="1"/>
                <path d="M30 65c-5 5 5 5 0 0M70 65c5 5-5 5 0 0" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'trampoline',
            title: '蹦床',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#B39DDB" stroke="#512DA8" stroke-width="2"/>
                <path d="M30 50h40M35 40h30M35 60h30" stroke="#512DA8" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30v40M50 30v40M60 30v40" stroke="#673AB7" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 50c0 0-5-5-5-5v10c0 0 5-5 5-5z" fill="#7E57C2" stroke="#512DA8" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M75 50c0 0 5-5 5-5v10c0 0-5-5-5-5z" fill="#7E57C2" stroke="#512DA8" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 25c0 0 5-5 5-5h-10c0 0 5 5 5 5z" fill="#7E57C2" stroke="#512DA8" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 75c0 0 5 5 5 5h-10c0 0 5-5 5-5z" fill="#7E57C2" stroke="#512DA8" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M29 71l-9 9M71 71l9 9M29 29l-9-9M71 29l9-9" stroke="#512DA8" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="10" fill="#D1C4E9" stroke="#512DA8" stroke-width="1.5"/>
                <path d="M45 50h10M50 45v10" stroke="#7E57C2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'scooter',
            title: '滑板车',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60h45" stroke="#F57C00" stroke-width="3" stroke-linecap="round"/>
                <circle cx="30" cy="70" r="10" fill="#BDBDBD" stroke="#424242" stroke-width="2"/>
                <circle cx="30" cy="70" r="3" fill="#757575"/>
                <circle cx="75" cy="70" r="10" fill="#BDBDBD" stroke="#424242" stroke-width="2"/>
                <circle cx="75" cy="70" r="3" fill="#757575"/>
                <path d="M60 60V30c0-5 5-5 10-5h5" stroke="#F57C00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M65 30h15" stroke="#F57C00" stroke-width="2" stroke-linecap="round"/>
                <path d="M75 25v10" stroke="#F57C00" stroke-width="2" stroke-linecap="round"/>
                <path d="M67.5 37.5l-5 5" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 45c0-2.5 2.5-5 5-5s5 2.5 5 5" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="67.5" y="55" width="5" height="5" fill="#FF9800" stroke="#F57C00" stroke-width="1.5"/>
                <path d="M40 50v10M40 50c0-5 5-10 10-10" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 60v-5c0-5 5-5 10-5" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 60h10" stroke="#F57C00" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'kids-bicycle',
            title: '儿童自行车',
            category: 'toys',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="30" cy="70" r="15" fill="#BDBDBD" stroke="#424242" stroke-width="2"/>
                <circle cx="30" cy="70" r="5" fill="#757575" stroke="#424242" stroke-width="1.5"/>
                <circle cx="30" cy="70" r="2" fill="#BDBDBD"/>
                <circle cx="70" cy="70" r="15" fill="#BDBDBD" stroke="#424242" stroke-width="2"/>
                <circle cx="70" cy="70" r="5" fill="#757575" stroke="#424242" stroke-width="1.5"/>
                <circle cx="70" cy="70" r="2" fill="#BDBDBD"/>
                <path d="M30 70l15-25h10l15 25" stroke="#4CAF50" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 70l40-25M30 45h40" stroke="#4CAF50" stroke-width="2" stroke-linecap="round"/>
                <path d="M55 45v-15" stroke="#4CAF50" stroke-width="2" stroke-linecap="round"/>
                <rect x="50" y="25" width="10" height="5" rx="2.5" fill="#4CAF50" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M40 25c0 0 5 0 5 5s0 5 5 5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 55v-5h10v5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M70 70l-10-30" stroke="#81C784" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45c0-5 5-5 10-5M70 45c0-5-5-5-10-5" stroke="#81C784" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 58h5M70 58h-5" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有儿童玩具图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有儿童玩具图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个儿童玩具图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加儿童玩具图标');
        }
    }
};

// 页面加载时自动将儿童玩具图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    ToysIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ToysIcons;
}