/**
 * 电器类别图标
 * 彩色简约线条风格
 */

const ElectronicsIcons = {
    // 电视图标
    television: {
        id: 'television',
        title: '电视',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="25" width="60" height="40" rx="3" fill="#5D9CEC" stroke="#333" stroke-width="2.5"/>
            <rect x="25" y="30" width="50" height="30" fill="#333"/>
            <path d="M40 70h20M48 70v10M35 80h30" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="65" cy="35" r="2" fill="#FF5252" stroke="none"/>
            <path d="M35 42.5h30M35 47.5h20" stroke="#5D9CEC" opacity="0.5" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M35 55l10-10M45 55l10-10M55 55l5-5" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 冰箱图标
    refrigerator: {
        id: 'refrigerator',
        title: '冰箱',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="20" width="40" height="65" rx="3" fill="#E3F2FD" stroke="#1976D2" stroke-width="2.5"/>
            <path d="M30 40h40" stroke="#1976D2" stroke-width="2"/>
            <path d="M60 30h5M60 50h5M60 60h5" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
            <path d="M35 85h30" stroke="#1976D2" stroke-width="2.5"/>
            <rect x="33" y="25" width="34" height="10" rx="1" fill="#BBDEFB" stroke="none"/>
            <rect x="33" y="45" width="22" height="15" rx="1" fill="#BBDEFB" opacity="0.5" stroke="none"/>
            <path d="M33 70h22M33 75h34" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
            <circle cx="62.5" cy="30" r="1.5" fill="#1976D2"/>
            <circle cx="62.5" cy="50" r="1.5" fill="#1976D2"/>
            <circle cx="62.5" cy="60" r="1.5" fill="#1976D2"/>
        </svg>`
    },
    
    // 洗衣机图标
    washingMachine: {
        id: 'washing-machine',
        title: '洗衣机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="25" width="50" height="60" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="30" y="30" width="40" height="15" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <circle cx="60" cy="37.5" r="4" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M35 37.5h15" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M35 33h15M38 42h8" stroke="#333" stroke-width="1" stroke-linecap="round"/>
            <circle cx="50" cy="60" r="15" fill="#BBDEFB" stroke="#1976D2" stroke-width="2"/>
            <path d="M43 60a7 7 0 1 1 14 0" stroke="#1976D2" stroke-width="1.5" fill="none" stroke-dasharray="2,2"/>
            <path d="M50 53v14M43 60h14" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M50 78v3" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 空调图标
    airConditioner: {
        id: 'air-conditioner',
        title: '空调',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="30" width="60" height="20" rx="2" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="25" y="35" width="50" height="10" rx="1" fill="#E0E0E0" stroke="none"/>
            <path d="M30 55v10M70 55v10" stroke="#333" stroke-width="1.5" stroke-dasharray="2,2"/>
            <path d="M25 50h50" stroke="#333" stroke-width="1"/>
            <path d="M40 42.5h25M40 37.5h15" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M70 40c0 0 5 0 5 5s-5 5-5 5" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
            <path d="M45 60c0 0-5 2.5-5 5s5 5 5 5M55 60c0 0 5 2.5 5 5s-5 5-5 5" stroke="#64B5F6" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            <path d="M50 60v10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="1,2"/>
        </svg>`
    },
    
    // 微波炉图标
    microwave: {
        id: 'microwave',
        title: '微波炉',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="30" width="60" height="40" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="25" y="35" width="35" height="30" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <rect x="65" y="35" width="10" height="30" rx="1" fill="#E0E0E0" stroke="none"/>
            <circle cx="70" cy="45" r="3" fill="#FF5252" stroke="none"/>
            <path d="M67 55h6M67 60h6" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M30 50a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0" stroke="#333" stroke-width="1.5" stroke-dasharray="3,2" fill="none"/>
            <path d="M32.5 43l15 15M47.5 43l-15 15" stroke="#FF5252" stroke-width="1.5" fill="none" opacity="0.6"/>
        </svg>`
    },
    
    // 电饭煲图标
    riceCooker: {
        id: 'rice-cooker',
        title: '电饭煲',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 60c0 8 9 15 20 15s20-7 20-15V40H30V60z" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <path d="M30 40c0-3 9-5 20-5s20 2 20 5" fill="none" stroke="#333" stroke-width="2.5"/>
            <path d="M35 35v-5h30v5" fill="none" stroke="#333" stroke-width="2"/>
            <ellipse cx="50" cy="40" rx="15" ry="3" fill="#E0E0E0" stroke="none"/>
            <path d="M35 55h30M35 65h30" stroke="#333" stroke-width="1" stroke-dasharray="2,2"/>
            <rect x="45" y="30" width="10" height="5" rx="1" fill="#FF5252" stroke="none"/>
            <path d="M40 50a10 10 0 0 0 20 0" fill="none" stroke="#FF5252" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M45 48c0 0 2 4 5 4s5-4 5-4" fill="none" stroke="#FF5252" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 吸尘器图标
    vacuumCleaner: {
        id: 'vacuum-cleaner',
        title: '吸尘器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M45 30c-8 0-15 7-15 15v15h40V45c0-8-7-15-15-15h-10z" fill="#64B5F6" stroke="#1976D2" stroke-width="2.5"/>
            <rect x="30" y="60" width="10" height="20" rx="2" fill="#F5F5F5" stroke="#1976D2" stroke-width="2"/>
            <rect x="50" y="60" width="20" height="10" rx="2" fill="#F5F5F5" stroke="#1976D2" stroke-width="2"/>
            <path d="M70 65h10c0 0 3 0 3 3s-3 3-3 3H70" fill="#F5F5F5" stroke="#1976D2" stroke-width="2"/>
            <path d="M40 45a5 5 0 0 1 10 0a5 5 0 0 1-10 0" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M55 45h10M55 50h10M55 40h10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M35 70v5M35 80v-5" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
            <circle cx="35" cy="75" r="1" fill="#1976D2"/>
        </svg>`
    },
    
    // 电水壶图标
    electricKettle: {
        id: 'electric-kettle',
        title: '电水壶',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 40v30c0 5 3 10 10 10h10c7 0 10-5 10-10V40" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <path d="M35 40h40c0 0 0-5-5-5H40c-5 0-5 5-5 5z" fill="#E0E0E0" stroke="#333" stroke-width="2"/>
            <path d="M70 65c3 0 5-2 5-5V50c0-3-2-5-5-5" fill="none" stroke="#333" stroke-width="2"/>
            <path d="M73 55h8c0 0 4 0 4 5s-4 5-4 5h-8" fill="#E0E0E0" stroke="#333" stroke-width="2"/>
            <path d="M45 50l20-5M45 55h20M45 60l20 5" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M55 40v-5" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <rect x="45" y="80" width="20" height="5" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
        </svg>`
    },
    
    // 烤箱图标
    oven: {
        id: 'oven',
        title: '烤箱',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="25" width="60" height="50" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="25" y="40" width="50" height="30" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M30 55h40" stroke="#333" stroke-width="1" stroke-dasharray="2,2"/>
            <rect x="25" y="30" width="50" height="5" rx="1" fill="#E0E0E0" stroke="none"/>
            <circle cx="35" cy="32.5" r="2" fill="#FF5252" stroke="none"/>
            <path d="M45 32.5h20" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M70 32.5h2" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M40 50a10 10 0 1 0 20 0a10 10 0 1 0-20 0" fill="none" stroke="#FF5252" stroke-width="1.5"/>
            <path d="M45 47.5l10 5M55 47.5l-10 5" stroke="#FF5252" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 热水器图标
    waterHeater: {
        id: 'water-heater',
        title: '热水器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="20" width="40" height="60" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="35" y="25" width="30" height="10" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <rect x="35" y="40" width="30" height="35" rx="2" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M40 30h20M45 50a5 5 0 0 0 10 0a5 5 0 0 0-10 0" stroke="#333" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            <path d="M35 65h30" stroke="#1976D2" stroke-width="1" stroke-dasharray="3,2"/>
            <path d="M42 57c0 0 8 5 16 0M42 62c0 0 8 5 16 0" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
            <path d="M50 40v5M50 70v5" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 加湿器图标
    humidifier: {
        id: 'humidifier',
        title: '加湿器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 60c0 5 5 15 10 15s10-10 10-15V40H40V60z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2.5"/>
            <path d="M40 40c0 0 0-5 10-5s10 5 10 5" fill="none" stroke="#1976D2" stroke-width="2"/>
            <path d="M47 30c0 0-12 0-12 10M53 30c0 0 12 0 12 10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M47 25a3 3 0 0 1 6 0v5h-6v-5z" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M45 50a5 5 0 1 0 10 0a5 5 0 1 0-10 0" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M40 75c0 0 5 5 10 5s10-5 10-5" fill="none" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M45 25h10M43 65c0 0 7 5 14 0" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
        </svg>`
    },
    
    // 电风扇图标
    fan: {
        id: 'fan',
        title: '电风扇',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="15" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="50" r="5" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M50 35c-5-10-15-10-15-5s5 10 15 5" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M65 50c10-5 10-15 5-15s-10 5-5 15" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M50 65c5 10 15 10 15 5s-5-10-15-5" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M35 50c-10 5-10 15-5 15s10-5 5-15" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M50 70v10M50 20v10" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <rect x="45" y="80" width="10" height="5" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1"/>
        </svg>`
    },
    
    // 电熨斗图标
    iron: {
        id: 'iron',
        title: '电熨斗',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M35 40c-5 0-5 5-5 5v20c0 0 0 5 5 5h45c5 0 5-5 5-5V45c0 0 0-5-5-5H35z" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <path d="M35 40c-10 0-15 3-15 10s5 10 15 10" fill="none" stroke="#333" stroke-width="2"/>
            <path d="M45 55a10 7.5 0 0 0 20 0a10 7.5 0 0 0-20 0" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M60 40v-5c0 0 0-5 5-5s5 5 5 5" fill="none" stroke="#333" stroke-width="1.5"/>
            <path d="M70 35H80c2 0 3 1 3 3s-1 3-3 3H65" fill="none" stroke="#333" stroke-width="1.5"/>
            <path d="M40 45h40M40 65h40" stroke="#333" stroke-width="1" stroke-linecap="round" stroke-dasharray="2,2"/>
            <path d="M50 55h10" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 净水器图标
    waterPurifier: {
        id: 'water-purifier',
        title: '净水器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="20" width="40" height="60" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="35" y="25" width="30" height="10" rx="2" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M35 40h30" stroke="#333" stroke-width="1" stroke-dasharray="2,2"/>
            <rect x="35" y="45" width="30" height="15" rx="2" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M35 65h30" stroke="#333" stroke-width="1" stroke-dasharray="2,2"/>
            <path d="M45 30h10M40 52.5h20" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M47 70c0 0 3 5 6 0" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            <path d="M50 70v5M50 40v5M50 65v-5" stroke="#333" stroke-width="1" stroke-linecap="round"/>
            <circle cx="40" cy="52.5" r="1" fill="#1976D2"/>
            <circle cx="60" cy="52.5" r="1" fill="#1976D2"/>
        </svg>`
    },
    
    // 咖啡机图标
    coffeeMaker: {
        id: 'coffee-maker',
        title: '咖啡机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="30" width="40" height="40" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <path d="M40 30v-5h20v5" fill="none" stroke="#333" stroke-width="2"/>
            <rect x="35" y="35" width="30" height="10" rx="2" fill="#A1887F" stroke="#5D4037" stroke-width="1.5"/>
            <path d="M45 45v15" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/>
            <path d="M55 45v15" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/>
            <path d="M30 70h40" stroke="#333" stroke-width="2"/>
            <rect x="45" y="70" width="10" height="5" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M70 45h10c3 0 3 3 3 3v9c0 0 0 3-3 3H70" fill="#F5F5F5" stroke="#333" stroke-width="1.5"/>
            <path d="M70 50h5M70 55h5" stroke="#333" stroke-width="1" stroke-linecap="round"/>
            <circle cx="50" cy="25" r="3" fill="#E0E0E0" stroke="#333" stroke-width="1"/>
        </svg>`
    },
    
    // 豆浆机图标
    soymilkMaker: {
        id: 'soymilk-maker',
        title: '豆浆机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 40c0-5 5-5 5-5h10c0 0 5 0 5 5v25c0 5-5 5-5 5H45c0 0-5 0-5-5V40z" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <path d="M40 50h30M40 60h30" stroke="#333" stroke-width="1" stroke-dasharray="2,2"/>
            <rect x="45" y="75" width="10" height="5" rx="1" fill="#E0E0E0" stroke="#333" stroke-width="1"/>
            <path d="M45 35v-5h10v5" fill="none" stroke="#333" stroke-width="1.5"/>
            <circle cx="50" cy="25" r="5" fill="#FFECB3" stroke="#FFA000" stroke-width="1.5"/>
            <path d="M50 25v-5M47 25h6" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M45 45h10M45 55h15M45 65h10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="55" cy="45" r="2" fill="#64B5F6"/>
            <circle cx="60" cy="55" r="2" fill="#64B5F6"/>
            <circle cx="55" cy="65" r="2" fill="#64B5F6"/>
        </svg>`
    },
    
    // 榨汁机图标
    juicer: {
        id: 'juicer',
        title: '榨汁机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 40v20c0 0 0 5 5 5h10c5 0 5-5 5-5V40" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <path d="M35 40h30c2 0 2 2 2 2v3c0 0 0 2-2 2H35c-2 0-2-2-2-2v-3c0 0 0-2 2-2z" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M40 30a10 10 0 0 1 20 0v10H40V30z" fill="#A5D6A7" stroke="#388E3C" stroke-width="1.5"/>
            <path d="M45 75c0-2.5 2.5-5 5-5s5 2.5 5 5v5H45v-5z" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <path d="M45 65h10M40 80h20" stroke="#333" stroke-width="1.5"/>
            <path d="M45 35c0 0 2.5 5 5 5s5-5 5-5" stroke="#388E3C" stroke-width="1" stroke-linecap="round" fill="none"/>
            <path d="M46 50l8 8M54 50l-8 8" stroke="#4CAF50" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M38 47h24" stroke="#333" stroke-width="1" stroke-linecap="round"/>
        </svg>`
    },
    
    // 面包机图标
    breadMaker: {
        id: 'bread-maker',
        title: '面包机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="30" width="50" height="40" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="30" y="35" width="40" height="20" rx="2" fill="#FFF8E1" stroke="#FFA000" stroke-width="1.5"/>
            <rect x="35" y="60" width="30" height="5" rx="1" fill="#E0E0E0" stroke="#333" stroke-width="1"/>
            <path d="M45 35h20" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M30 70h40" stroke="#333" stroke-width="1.5"/>
            <path d="M32 75v5M68 75v5" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <path d="M35 45a5 5 0 0 0 10 0M55 45a5 5 0 0 0 10 0" stroke="#FFB74D" stroke-width="1.5" fill="none"/>
            <path d="M35 55h10M55 55h10" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="75" cy="40" r="3" fill="#4CAF50" stroke="#388E3C" stroke-width="1"/>
            <path d="M75 45v15M75 50h-10" stroke="#4CAF50" stroke-width="1" stroke-linecap="round" stroke-dasharray="2,1"/>
        </svg>`
    },
    
    // 电磁炉图标
    inductionCooker: {
        id: 'induction-cooker',
        title: '电磁炉',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="35" width="50" height="30" rx="3" fill="#37474F" stroke="#263238" stroke-width="2.5"/>
            <circle cx="50" cy="50" r="15" fill="#78909C" stroke="#455A64" stroke-width="2"/>
            <path d="M40 50a10 10 0 0 1 20 0" stroke="#B0BEC5" stroke-width="1.5" stroke-dasharray="2,2" fill="none"/>
            <path d="M37 50a13 13 0 0 1 26 0" stroke="#E91E63" stroke-width="1.5" stroke-dasharray="3,1" fill="none"/>
            <circle cx="50" cy="50" r="5" fill="#455A64" stroke="none"/>
            <rect x="30" y="40" width="10" height="5" rx="1" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
            <path d="M32 42.5h6M75 40h-10M75 45h-5M75 50h-10M75 55h-5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
            <rect x="30" y="55" width="10" height="5" rx="1" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
            <path d="M32 57.5h6" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
            <path d="M25 65h50M40 65v5M60 65v5M38 35v-5M62 35v-5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 吹风机图标
    hairDryer: {
        id: 'hair-dryer',
        title: '吹风机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 35l-20 20c0 0-5 5 0 10s10 0 10 0l20-20" fill="#F48FB1" stroke="#E91E63" stroke-width="2"/>
            <path d="M40 35l10 10L70 25c0 0 5-5 10 0s0 10 0 10L60 55l10 10" fill="none" stroke="#E91E63" stroke-width="2"/>
            <rect x="60" y="55" width="14.14" height="14.14" rx="2" transform="rotate(45 60 55)" fill="#F8BBD0" stroke="#E91E63" stroke-width="1.5"/>
            <circle cx="40" cy="35" r="10" fill="#FCE4EC" stroke="#E91E63" stroke-width="2"/>
            <circle cx="40" cy="35" r="5" fill="#F8BBD0" stroke="#E91E63" stroke-width="1.5"/>
            <path d="M25 60l5-5M30 65l-5-5" stroke="#E91E63" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M82 32l5-5M85 25l-5 5" stroke="#E91E63" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M40 20c0 0 0 5 0 7.5s-2.5 5-5 5" stroke="#E91E63" stroke-width="1.5" stroke-linecap="round" fill="none"/>
        </svg>`
    },
    
    // 剃须刀图标
    shaver: {
        id: 'shaver',
        title: '剃须刀',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="20" width="30" height="45" rx="5" fill="#78909C" stroke="#455A64" stroke-width="2"/>
            <rect x="40" y="25" width="20" height="15" rx="2" fill="#ECEFF1" stroke="#455A64" stroke-width="1.5"/>
            <path d="M42 29h16M42 32h16M42 35h16" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
            <path d="M35 45h30" stroke="#455A64" stroke-width="1.5" stroke-dasharray="2,2"/>
            <circle cx="42.5" cy="52.5" r="2.5" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
            <circle cx="50" cy="52.5" r="2.5" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
            <circle cx="57.5" cy="52.5" r="2.5" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
            <rect x="40" y="65" width="20" height="15" rx="2" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
            <path d="M45 65v-3M55 65v-3" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M44 70h12M44 75h12" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 电脑图标
    computer: {
        id: 'computer',
        title: '电脑',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="25" width="60" height="40" rx="2" fill="#E0E0E0" stroke="#616161" stroke-width="2.5"/>
            <rect x="25" y="30" width="50" height="30" fill="#263238"/>
            <path d="M35 75c0-2.5 2.5-5 5-5h20c2.5 0 5 2.5 5 5v0H35v0z" fill="#9E9E9E" stroke="#616161" stroke-width="1.5"/>
            <rect x="30" y="65" width="40" height="5" fill="#9E9E9E" stroke="#616161" stroke-width="1.5"/>
            <path d="M30 40h40" stroke="#2196F3" stroke-width="1" stroke-linecap="round"/>
            <path d="M30 45h25" stroke="#4CAF50" stroke-width="1" stroke-linecap="round"/>
            <path d="M30 50h30" stroke="#FFC107" stroke-width="1" stroke-linecap="round"/>
            <path d="M30 55h20" stroke="#F44336" stroke-width="1" stroke-linecap="round"/>
            <circle cx="50" cy="70" r="1.5" fill="#616161"/>
        </svg>`
    },
    
    // 音响图标
    speaker: {
        id: 'speaker',
        title: '音响',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="25" width="40" height="50" rx="3" fill="#424242" stroke="#212121" stroke-width="2.5"/>
            <circle cx="50" cy="40" r="15" fill="#E0E0E0" stroke="#9E9E9E" stroke-width="2"/>
            <circle cx="50" cy="40" r="5" fill="#212121" stroke="none"/>
            <circle cx="50" cy="40" r="2" fill="#F5F5F5" stroke="none"/>
            <circle cx="50" cy="65" r="5" fill="#E0E0E0" stroke="#9E9E9E" stroke-width="1.5"/>
            <path d="M35 75h30" stroke="#212121" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M38 33h24M38 47h24" stroke="#757575" stroke-width="1" stroke-linecap="round"/>
            <path d="M42 55h4M54 55h4" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M75 36c3 0 5 2 5 4s-2 4-5 4M75 56c3 0 5 2 5 4s-2 4-5 4" stroke="#757575" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            <path d="M75 36v8M75 56v8" stroke="#757575" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 加上对象最后的闭大括号和分号
};

// 将电器图标添加到SVGGenerator的图标集合中
if (typeof SVGGenerator !== 'undefined') {
    // 将所有电器图标添加到SVGGenerator的icons数组中
    Object.values(ElectronicsIcons).forEach(icon => {
        // 检查图标是否已存在
        const exists = SVGGenerator.icons.some(existing => existing.id === icon.id);
        if (!exists) {
            SVGGenerator.icons.push(icon);
        }
    });
    
    console.log('电器图标已加载:', Object.keys(ElectronicsIcons).length, '个');
}