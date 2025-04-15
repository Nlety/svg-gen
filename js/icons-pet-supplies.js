/**
 * 宠物用品图标集
 * 遵循彩色简约线条风格
 */

const PetSuppliesIcons = {
    // 宠物用品图标集合
    icons: [
        {
            id: 'cat-litter',
            title: '猫砂',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v30H30V40z" fill="#D7CCC8" stroke="#5D4037" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45h30v20H35V45z" fill="#BCAAA4" stroke="#5D4037" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="40" cy="50" r="2" fill="#8D6E63"/>
                <circle cx="50" cy="55" r="2" fill="#8D6E63"/>
                <circle cx="60" cy="50" r="2" fill="#8D6E63"/>
                <circle cx="45" cy="60" r="2" fill="#8D6E63"/>
                <circle cx="55" cy="60" r="2" fill="#8D6E63"/>
                <path d="M35 55c0 0 3-2 5 0s5-2 5 0" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50l2-2M55 50l2-2" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40v30M70 40v30" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'litter-box',
            title: '猫砂盆',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45c0-2.5 2.5-5 5-5h40c2.5 0 5 2.5 5 5v20H25V45z" fill="#90CAF9" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 45c0-1 1-2 2-2h36c1 0 2 1 2 2v15H30V45z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5"/>
                <path d="M35 48h30v7H35v-7z" fill="#E3F2FD" stroke="#1565C0" stroke-width="1"/>
                <path d="M25 65h50v5c0 2.5-2.5 5-5 5H30c-2.5 0-5-2.5-5-5v-5z" fill="#42A5F5" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 60c0 0 5 3 15 3s15-3 15-3" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dog-house',
            title: '狗窝',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50h40v25H30V50z" fill="#FFCC80" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 50l25-20 25 20" fill="#FF8A65" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 50v25M65 50v25" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 60h10v15H45V60z" fill="#FFECB3" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 75h10" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 45l24-5" stroke="#FF8A65" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 50h40" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 65h10" stroke="#FFD54F" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cat-house',
            title: '猫窝',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v35H35V40z" fill="#FFCDD2" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40c0-5 6-10 15-10s15 5 15 10" fill="#EF9A9A" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M41 47c0 0 3 3 9 3s9-3 9-3" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="45" cy="45" r="2" fill="#C62828"/>
                <circle cx="55" cy="45" r="2" fill="#C62828"/>
                <path d="M35 55h30" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 55v15" stroke="#C62828" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
                <path d="M40 65h20" stroke="#FFCDD2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 30l-5 10M55 30l5 10" stroke="#EF9A9A" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-cage',
            title: '宠物笼',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="30" width="50" height="40" fill="none" stroke="#455A64" stroke-width="2"/>
                <path d="M25 30v40M75 30v40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 40h50M25 50h50M25 60h50" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 30v40M45 30v40M55 30v40M65 30v40" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="20" y="70" width="60" height="5" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <rect x="20" y="25" width="60" height="5" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <path d="M45 50h10v20H45V50z" fill="#B0BEC5" stroke="#455A64" stroke-width="1.5"/>
                <path d="M50 50v20" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 60h10" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-bowl',
            title: '宠物碗',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="55" rx="25" ry="10" fill="#4FC3F7" stroke="#0288D1" stroke-width="2"/>
                <path d="M35 55c0-2.5 6.5-8 15-8s15 5.5 15 8" fill="none" stroke="#0288D1" stroke-width="1.5"/>
                <ellipse cx="50" cy="55" rx="20" ry="6" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M35 55c0 0 6 3 15 3s15-3 15-3" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 52.5l20 5M40 57.5l20-5" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M30 55c0 5.5 8.5 15 20 15s20-9.5 20-15" fill="none" stroke="#0288D1" stroke-width="2"/>
                <path d="M50 70v5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-water-dispenser',
            title: '饮水器',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="50" width="30" height="20" fill="#B3E5FC" stroke="#0288D1" stroke-width="2"/>
                <rect x="45" y="30" width="15" height="20" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M45 35h15M45 40h15M45 45h15" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 50h30M30 60h30" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50v20M55 50v20" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <rect x="25" y="70" width="40" height="5" rx="2" fill="#0288D1" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M60 55c0 0 5-2 8-2s7 2 7 5-5 5-5 10v5" fill="none" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 73l-5-3v-5" fill="none" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="70" cy="55" r="2" fill="#29B6F6"/>
                <path d="M40 55c0 0 5 2 10 0" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'auto-feeder',
            title: '自动喂食器',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 65c0 2.5-2.5 5-5 5h-5v5h40v-5h-5c-2.5 0-5-2.5-5-5v-5H40v5z" fill="#FFCC80" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 70h40" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45c0-5 5-10 10-10s10 5 10 10v15H40V45z" fill="#FFE0B2" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <rect x="45" y="30" width="10" height="5" fill="#FFCC80" stroke="#E65100" stroke-width="1.5"/>
                <circle cx="50" cy="25" r="3" fill="#FF8A65" stroke="#E65100" stroke-width="1.5"/>
                <path d="M40 50h20M40 55h20" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 60h10" stroke="#FFCC80" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45c0 0 5 5 15 5s15-5 15-5" stroke="#FF8A65" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-toy',
            title: '宠物玩具',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#EF5350" stroke="#C62828" stroke-width="2"/>
                <path d="M50 35v30M35 50h30" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 40l20 20M60 40L40 60" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#FFCDD2" stroke="#C62828" stroke-width="1.5"/>
                <path d="M50 30c0-5 5-10 10-10s10 5 10 10" fill="none" stroke="#C62828" stroke-width="1.5"/>
                <path d="M30 50c-5 0-10-5-10-10s5-10 10-10" fill="none" stroke="#C62828" stroke-width="1.5"/>
                <path d="M50 70c0 5-5 10-10 10s-10-5-10-10" fill="none" stroke="#C62828" stroke-width="1.5"/>
                <path d="M70 50c5 0 10 5 10 10s-5 10-10 10" fill="none" stroke="#C62828" stroke-width="1.5"/>
                <circle cx="60" cy="30" r="3" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
                <circle cx="30" cy="40" r="3" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
                <circle cx="40" cy="70" r="3" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
                <circle cx="70" cy="60" r="3" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'pet-leash',
            title: '宠物牵引绳',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-5 5-10 10-10h5" fill="none" stroke="#795548" stroke-width="2" stroke-linecap="round"/>
                <circle cx="55" cy="40" r="5" fill="#8D6E63" stroke="#5D4037" stroke-width="2"/>
                <path d="M53 36l4 8M57 36l-4 8" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 45c0 0 20-5 20 5s-30 30-30 30" fill="none" stroke="#795548" stroke-width="3" stroke-linecap="round"/>
                <circle cx="45" cy="80" r="3" fill="#8D6E63" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M30 50h-5c-2.5 0-5-2.5-5-5s2.5-5 5-5h5" fill="none" stroke="#795548" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 45v-5" stroke="#795548" stroke-width="2" stroke-linecap="round"/>
                <path d="M60 50c0 0 0 5-5 5s-5-5-5-5 0-5 5-5 5 5 5 5z" fill="#8D6E63" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M55 55l-10 10" stroke="#795548" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'pet-clothes',
            title: '宠物衣服',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35c0-5 6-10 15-10s15 5 15 10v25H35V35z" fill="#CE93D8" stroke="#7B1FA2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35c0 0 0 5 5 5h20c5 0 5-5 5-5" fill="none" stroke="#7B1FA2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35h30M35 45h30M35 55h30" stroke="#7B1FA2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v25M60 35v25" stroke="#7B1FA2" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 30l-3 5M57 30l3 5" stroke="#7B1FA2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="45" cy="40" r="2" fill="#E1BEE7" stroke="#7B1FA2" stroke-width="1"/>
                <circle cx="45" cy="50" r="2" fill="#E1BEE7" stroke="#7B1FA2" stroke-width="1"/>
                <path d="M50 40v15" stroke="#E1BEE7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 60h30" stroke="#7B1FA2" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-shoes',
            title: '宠物鞋',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 50c0-5 5-10 15-10s10 5 10 10v10H40V50z" fill="#90CAF9" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 60c-5 0-10 2.5-10 5s5 5 10 5h25c5 0 5-2.5 5-5s0-5-5-5H40z" fill="#42A5F5" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 55h25" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50v10M55 50v10" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65h35" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 45l3-5M58 45l-3-5" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 60v5" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 65v5M60 65v5" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-backpack',
            title: '宠物背包',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="30" rx="3" fill="#FFCC80" stroke="#E65100" stroke-width="2"/>
                <rect x="40" y="45" width="20" height="15" rx="2" fill="#FFE0B2" stroke="#E65100" stroke-width="1.5"/>
                <circle cx="50" cy="52.5" r="5" fill="white" stroke="#E65100" stroke-width="1.5"/>
                <path d="M47 52.5h6M50 49.5v6" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h-5c-2.5 0-5-2.5-5-5s2.5-5 5-5h5" fill="none" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M65 50h5c2.5 0 5-2.5 5-5s-2.5-5-5-5h-5" fill="none" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 65h20" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 40v-5h10v5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'pet-pads',
            title: '宠物尿垫',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#E1F5FE" stroke="#0288D1" stroke-width="2"/>
                <path d="M35 45h30M35 55h30M35 65h30" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v30M50 40v30M60 40v30" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="45" r="2" fill="#B3E5FC" stroke="#0288D1" stroke-width="1"/>
                <circle cx="50" cy="55" r="2" fill="#B3E5FC" stroke="#0288D1" stroke-width="1"/>
                <circle cx="60" cy="65" r="2" fill="#B3E5FC" stroke="#0288D1" stroke-width="1"/>
                <path d="M30 50h40M30 60h40" stroke="#0288D1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 70h40" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-comb',
            title: '宠物梳子',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50l15-15 15 15-15 15L35 50z" fill="#FFD54F" stroke="#FF8F00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 50l15-15M65 50l-15-15M35 50l15 15M65 50l-15 15" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v30" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 50l10-10" fill="none" stroke="#FF8F00" stroke-width="2" stroke-linecap="round"/>
                <rect x="70" y="30" width="5" height="15" rx="2" transform="rotate(45 70 30)" fill="#FF8F00" stroke="#FF8F00" stroke-width="1"/>
                <path d="M40 40l20 20M60 40L40 60" stroke="#FFECB3" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-nail-clipper',
            title: '宠物指甲剪',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M55 35c5 0 10 5 10 10s-5 10-10 10" fill="none" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 65c-5 0-10-5-10-10s5-10 10-10" fill="none" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 45h10v10H45V45z" fill="#90A4AE" stroke="#455A64" stroke-width="2"/>
                <path d="M45 50h10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 45v10" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 35c0-5 5-10 10-10s10 5 10 10" fill="none" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 65c0 5-5 10-10 10s-10-5-10-10" fill="none" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <circle cx="65" cy="35" r="3" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
                <circle cx="35" cy="65" r="3" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
                <path d="M58 38l-8 7M42 62l-8 7" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-shampoo',
            title: '宠物洗澡用品',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v35H40V40z" fill="#81D4FA" stroke="#0277BD" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35v5h10v-5" fill="#B3E5FC" stroke="#0277BD" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="45" y="30" width="10" height="5" fill="#4FC3F7" stroke="#0277BD" stroke-width="1.5"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50h20" stroke="#0277BD" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60h20" stroke="#0277BD" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 70c0 0 5 2 10 0s10 0 10 0" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 75h20" stroke="#0277BD" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 40v30M55 40v30" stroke="#0277BD" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'pet-deodorizer',
            title: '宠物除臭剂',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 40h10v25H45V40z" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 65c0 3 5 5 10 5s10-2 10-5v-5H40v5z" fill="#81C784" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35c0-2.5 2.5-5 5-5s5 2.5 5 5v5H45v-5z" fill="#C8E6C9" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 45h10M45 55h10" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v25" stroke="#2E7D32" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M47 70l-2 5M53 70l2 5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75h10" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <path d="M47 30c0-2 2-5 3-5s3 3 3 5" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 45c5 0 5 5 0 5M60 55c5 0 5 5 0 5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-first-aid',
            title: '宠物医疗用品',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="35" width="30" height="30" rx="2" fill="#EF9A9A" stroke="#C62828" stroke-width="2"/>
                <path d="M40 50h20M50 40v20" stroke="white" stroke-width="3" stroke-linecap="round"/>
                <path d="M40 50h20M50 40v20" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 35l-5-5M65 35l5-5M35 65l-5 5M65 65l5 5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45h-5v10h5M70 45h5v10h-5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 75h30" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M43 30c2-2 2-5 7-5s5 3 7 5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-bed',
            title: '宠物床',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="55" rx="25" ry="15" fill="#9575CD" stroke="#4527A0" stroke-width="2"/>
                <ellipse cx="50" cy="55" rx="20" ry="10" fill="#D1C4E9" stroke="#4527A0" stroke-width="1.5"/>
                <path d="M35 48c0 0 5 7 15 7s15-7 15-7" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 62c0 0 5-3 15-3s15 3 15 3" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55h20" stroke="#4527A0" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45v20" stroke="#4527A0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 52c-5-3-10 0-10 3s5 3 10 0" stroke="#7E57C2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 52c5-3 10 0 10 3s-5 3-10 0" stroke="#7E57C2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 55v5M70 55v5" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-carrier',
            title: '宠物笼子',
            category: 'pet-supplies',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v30H30V40z" fill="#FFE082" stroke="#F57F17" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 40c0-2.5 2.5-5 5-5h40c2.5 0 5 2.5 5 5" fill="none" stroke="#F57F17" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 40v30M60 40v30" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50h40M30 60h40" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5h10v5" stroke="#F57F17" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="35" r="2" fill="#FFECB3" stroke="#F57F17" stroke-width="1"/>
                <rect x="45" y="50" width="10" height="20" rx="2" fill="#FFECB3" stroke="#F57F17" stroke-width="1.5"/>
                <path d="M45 60h10" stroke="#F57F17" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#F57F17" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有宠物用品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有宠物用品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个宠物用品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加宠物用品图标');
        }
    }
};

// 页面加载时自动将宠物用品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    PetSuppliesIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PetSuppliesIcons;
}
