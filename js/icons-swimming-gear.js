/**
 * 游泳装备图标集
 * 遵循彩色简约线条风格
 */

const SwimmingGearIcons = {
    // 游泳装备图标集合
    icons: [
        {
            id: 'swimsuit',
            title: '泳衣',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 25h30v35c0 5-5 15-15 15s-15-10-15-15V25z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 25c0 10 5 15 15 15s15-5 15-15" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 32c0 5 2 8 5 10s5 2 10 0 5-5 5-10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 25v10M60 25v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 40v15M55 40v15" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 50c0 0 5 15 10 15s10-15 10-15" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60c0 0 5 5 10 5s10-5 10-5" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 25v-5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'swimming-trunks',
            title: '泳裤',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v20c0 10-10 20-20 20s-20-10-20-20V30z" fill="#5C6BC0" stroke="#3949AB" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30h40" stroke="#3949AB" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 30v5M65 30v5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 35h40" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35v10M65 35v10" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 35l5 30M70 35l-5 30" stroke="#7986CB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60c0 0 5 5 10 5s10-5 10-5" stroke="#7986CB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50c0 0 5 0 10 0s10 0 10 0" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 30v-5M65 30v-5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 25h30" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'swimming-goggles',
            title: '泳镜',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 50c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 40v20M60 40v20" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 50h20M50 50h20" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="40" cy="50" r="5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="60" cy="50" r="5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M30 50H20M70 50h10" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M20 50c-5 0-5 10 0 10h5V40h-5c-5 0-5 10 0 10z" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M80 50c5 0 5 10 0 10h-5V40h5c5 0 5 10 0 10z" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45v10M60 45v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'swimming-cap',
            title: '泳帽',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-15 10-25 20-25s20 10 20 25v10H30V50z" fill="#E91E63" stroke="#C2185B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 50c5-10 15-15 20-15s15 5 20 15" fill="#F8BBD0" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 60c5 0 15 5 20 5s15-5 20-5" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45c0 0 5-5 15-5s15 5 15 5" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55c0 0 5 2 10 2s10-2 10-2" stroke="#F06292" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50h20" stroke="#F06292" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40c0 0 5-5 15-5s15 5 15 5" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v-5" stroke="#C2185B" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'kickboard',
            title: '浮板',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="5" fill="#FFF176" stroke="#FBC02D" stroke-width="2"/>
                <path d="M30 35v30M40 35v30M50 35v30M60 35v30M70 35v30" stroke="#FBC02D" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 45h50M25 55h50" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 40h40M30 50h40M30 60h40" stroke="#FFF59D" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 35c-2-2-2-5 0-7s5-2 7 0" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M75 35c2-2 2-5 0-7s-5-2-7 0" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 65c-2 2-2 5 0 7s5 2 7 0" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M75 65c2 2 2 5 0 7s-5 2-7 0" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'swimming-ring',
            title: '游泳圈',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#FF80AB" stroke="#C2185B" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#FFFFFF" stroke="#C2185B" stroke-width="2"/>
                <path d="M50 25c10 0 18 8 18 18s-8 18-18 18-18-8-18-18 8-18 18-18z" fill="#FCE4EC" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 25v-5M50 75v5M25 50h-5M75 50h5" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35l-3-3M65 35l3-3M35 65l-3 3M65 65l3 3" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 32v6M50 62v6M38 50h-6M62 50h6" stroke="#F8BBD0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M41 41l-4-4M59 41l4-4M41 59l-4 4M59 59l4 4" stroke="#F8BBD0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'life-jacket',
            title: '救生衣',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30c0-5 5-10 15-10s15 5 15 10v40H35V30z" fill="#FF9800" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 30h30" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 30v40M60 30v40" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40h20M40 60h20" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30v-5M55 30v-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 25h10" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35h5v10h-5V35z" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <path d="M55 35h5v10h-5V35z" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <path d="M40 55h5v10h-5V55z" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <path d="M55 55h5v10h-5V55z" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <path d="M50 30v40" stroke="#FFB74D" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'swimming-fins',
            title: '脚蹼',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h15v15c0 0-5 5-15 5s-10-5-10-10 0-10 10-10z" fill="#4DB6AC" stroke="#00897B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M55 35h15v15c0 0-5 5-15 5s-10-5-10-10 0-10 10-10z" fill="#4DB6AC" stroke="#00897B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 35v-10h15v10" fill="#B2DFDB" stroke="#00897B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M55 35v-10h15v10" fill="#B2DFDB" stroke="#00897B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 35v-10M65 35v-10" stroke="#00897B" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 35l-15 5v5l15 5" stroke="#00897B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M70 35l15 5v5l-15 5" stroke="#00897B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M20 40h15M65 40h15" stroke="#B2DFDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M20 45h15M65 45h15" stroke="#B2DFDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45v-5M45 45v-5M55 45v-5M70 45v-5" stroke="#B2DFDB" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'snorkel-set',
            title: '浮潜装备',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 50c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M70 45c5 0 10 0 10 5s-5 5-10 5" stroke="#0288D1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M80 50v-20" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M75 30h10v-5c0-2.5-2.5-2.5-5-2.5s-5 0-5 2.5V30z" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="40" cy="50" r="5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="60" cy="50" r="5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M30 50h20M50 50h20" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 45v10M60 45v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M75 35c0 0 0-3 5-3M75 40c0 0 0-3 5-3" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'scuba-gear',
            title: '潜水装备',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-50z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 50c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-50z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="60" width="30" height="20" rx="2" fill="#F44336" stroke="#D32F2F" stroke-width="2"/>
                <rect x="40" y="65" width="20" height="10" rx="1" fill="#FFCDD2" stroke="#D32F2F" stroke-width="1.5"/>
                <path d="M45 65v10M55 65v10" stroke="#D32F2F" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#D32F2F" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="50" r="5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="60" cy="50" r="5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M40 45v10M60 45v10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 50h20M50 50h20" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 70v-10" stroke="#D32F2F" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="70" r="2" fill="#FFCDD2" stroke="#D32F2F" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'pool-toy',
            title: '泳池玩具',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10-10-4.48-10-10z" fill="#FFA726" stroke="#EF6C00" stroke-width="2"/>
                <path d="M20 60c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10-10-4.48-10-10z" fill="#4CAF50" stroke="#2E7D32" stroke-width="2"/>
                <path d="M60 60c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10-10-4.48-10-10z" fill="#42A5F5" stroke="#1565C0" stroke-width="2"/>
                <path d="M45 43l-10 10M55 43l10 10" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40l-10 10M60 40l10 10" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 37l-15 15M55 37l15 15" stroke="#FFC107" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 50v15" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="65" r="5" fill="#FFEB3B" stroke="#F9A825" stroke-width="1.5"/>
                <path d="M47 65h6M50 62v6" stroke="#F9A825" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 53c0 0 0 7 0 7M70 53c0 0 0 7 0 7" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ear-plugs',
            title: '耳塞',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-5.52 4.48-10 10-10s10 4.48 10 10v5c0 5-5 5-10 5s-10 0-10-5v-5z" fill="#FFA726" stroke="#EF6C00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M65 45c0-5.52 4.48-10 10-10s10 4.48 10 10v5c0 5-5 5-10 5s-10 0-10-5v-5z" fill="#FFA726" stroke="#EF6C00" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="45" cy="45" r="5" fill="#FFE0B2" stroke="#EF6C00" stroke-width="1.5"/>
                <circle cx="75" cy="45" r="5" fill="#FFE0B2" stroke="#EF6C00" stroke-width="1.5"/>
                <path d="M40 45h10M70 45h10" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40v10M75 40v10" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 50c0 0 0 5-5 5M75 50c0 0 0 5-5 5" stroke="#EF6C00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 45c-1 0-3 0-3-3s2-3 3-3M65 45c-1 0-3 0-3-3s2-3 3-3" stroke="#EF6C00" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'nose-clip',
            title: '鼻夹',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40c0 0 5-5 10-5s10 5 10 5v10c0 0-5 5-10 5s-10-5-10-5V40z" fill="#ECEFF1" stroke="#546E7A" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45h20" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v10M55 40v10" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v10" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 40c-5 0-10 5-10 10s5 10 10 10" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 40c5 0 10 5 10 10s-5 10-10 10" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50h5M65 50h5" stroke="#546E7A" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45c-2 2-2 6 0 10M65 45c2 2 2 6 0 10" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'waterproof-bag',
            title: '防水包',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v5l5 5v35H30V40l5-5V30z" fill="#42A5F5" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 30h30v5H35V30z" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 35l-5 5h40l-5-5H35z" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 40v35h40V40" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30M35 60h30" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45h40M30 55h40M30 65h40" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 35v-10M60 35v-10" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 25h20" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 45c-1-1-1-3 0-4s3-1 4 0 1 3 0 4-3 1-4 0z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1"/>
                <path d="M54 45c-1-1-1-3 0-4s3-1 4 0 1 3 0 4-3 1-4 0z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'pool-slippers',
            title: '泳池拖鞋',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45c0-5 0-10 5-10s10 0 10 5v5c0 5-5 5-10 5h-5c-5 0-5-5 0-5h0z" fill="#FF80AB" stroke="#C2185B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M55 45c0-5 0-10 5-10s10 0 10 5v5c0 5-5 5-10 5h-5c-5 0-5-5 0-5h0z" fill="#FF80AB" stroke="#C2185B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 45h15M55 45h15" stroke="#C2185B" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45v-5M60 45v-5" stroke="#F8BBD0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45v-5M65 45v-5" stroke="#F8BBD0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 45c-4 0-5 2-5 5s2 5 5 5h5M55 45c-4 0-5 2-5 5s2 5 5 5h5" fill="#FCE4EC" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 35c1-1 2-1 3 0s1 2 0 3-2 1-3 0-1-2 0-3zM60 35c1-1 2-1 3 0s1 2 0 3-2 1-3 0-1-2 0-3z" stroke="#C2185B" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'bathrobe',
            title: '浴袍',
            category: 'swimming-gear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30c-5-5-5-10-5-10h30c0 0 0 5-5 10l-10-5-10 5z" fill="#F5F5F5" stroke="#616161" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30h40v40c0 5-5 10-20 10S30 75 30 70V30z" fill="#F5F5F5" stroke="#616161" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30v40M60 30v40" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 40h40M30 60h40" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35h10M55 35h10" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30l5-5 5 5" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70v5M60 70v5" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 75c0 0 5 0 10 0s10 0 10 0" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v25" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50h10" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45h10M55 45h10" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有游泳装备图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有游泳装备图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个游泳装备图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加游泳装备图标');
        }
    }
};

// 页面加载时自动将游泳装备图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    SwimmingGearIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SwimmingGearIcons;
}