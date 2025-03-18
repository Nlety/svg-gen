/**
 * 婴儿用品图标集
 * 遵循彩色简约线条风格
 */

const BabyProductsIcons = {
    // 婴儿用品图标集合
    icons: [
        {
            id: 'baby-crib',
            title: '婴儿床',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h50v35H25V35z" fill="none" stroke="#7E57C2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 50h50" stroke="#7E57C2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 35v35M65 35v35" stroke="#7E57C2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 40h50M25 60h50" stroke="#9575CD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 35l-5-5v35l5 5" fill="#D1C4E9" stroke="#7E57C2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M75 35l5-5v35l-5 5" fill="#D1C4E9" stroke="#7E57C2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 70l-5 10M75 70l5 10" stroke="#7E57C2" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45c0 0 5-5 10 0s10 0 10-5" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50v-25M70 50v-25" stroke="#7E57C2" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 25h40" stroke="#7E57C2" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-stroller',
            title: '婴儿车',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40v30h40V40l-5-15H35l-5 15z" fill="#EF5350" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40h40" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <circle cx="35" cy="75" r="5" fill="#BDBDBD" stroke="#616161" stroke-width="1.5"/>
                <circle cx="65" cy="75" r="5" fill="#BDBDBD" stroke="#616161" stroke-width="1.5"/>
                <path d="M35 70v-5M65 70v-5" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40l-5-15M65 40l5-15" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40l5 15M65 40l-5 15" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55h20" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 40c0 0 10-5 10 5s-10 15-10 15" stroke="#C62828" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 30h30" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50h20" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75c0 0 0 0 0 0M65 75c0 0 0 0 0 0" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'diaper',
            title: '尿布',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v25c0 0-5 5-15 5s-15-5-15-5V40z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40c0-5 5-5 15-5s15 0 15 5" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 50h30M35 60h30" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#EEEEEE" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v25M60 40v25" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 45c-2 0-5 0-5 5s3 5 5 5M65 45c2 0 5 0 5 5s-3 5-5 5" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 70c2 0 3-1 8-1s6 1 8 1" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-bottle',
            title: '奶瓶',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v40c0 5-5 5-10 5s-10 0-10-5V35z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35h10v-5c0-2.5-2.5-2.5-5-2.5s-5 0-5 2.5V35z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M47 30h6v-5c0-1-1-2-3-2s-3 1-3 2V30z" fill="#81D4FA" stroke="#0288D1" stroke-width="1" stroke-linejoin="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40h10M45 50h10M45 60h10M45 70h10" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v35M60 40v35" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 25c0-2 1-2 1-3s-1-1-1-2" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 75v-45" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'pacifier',
            title: '奶嘴',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="55" r="15" fill="#FFE0B2" stroke="#FB8C00" stroke-width="2"/>
                <path d="M50 55c0-3 2-5 5-5s5 2 5 5-2 5-5 5-5-2-5-5z" fill="#FFF3E0" stroke="#FB8C00" stroke-width="1"/>
                <path d="M50 40v-10" stroke="#FB8C00" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 30h10v-5c0-2.5-2.5-2.5-5-2.5s-5 0-5 2.5V30z" fill="#FFB74D" stroke="#FB8C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30h10" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v30" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45l20 20M60 45l-20 20" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-high-chair',
            title: '婴儿餐椅',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v10H30V35z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45v30M65 45v30" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 75l-5 10M65 75l5 10" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v-15M60 35v-15" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 20h20" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 45h40" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <rect x="35" y="55" width="30" height="5" rx="2.5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M45 40h10M45 50h10" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65h10M45 25h10" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-bath',
            title: '婴儿浴盆',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45c0-5 5-5 5-5h40c0 0 5 0 5 5v10c0 5-5 10-25 10S25 60 25 55V45z" fill="#B3E5FC" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 45h50" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 40c0-2.5 2.5-5 5-5h30c2.5 0 5 2.5 5 5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45c0 0 0 10 20 10s20-10 20-10" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55l-5 10M65 55l5 10" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 55h40" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45v10M60 45v10" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 50c0 0-5 0-5-5M50 50c0 0 5 0 5-5" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 50c0 0 0 0 5 0s5 0 5 0" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'changing-table',
            title: '尿布台',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="10" rx="2" fill="#FFB74D" stroke="#F57C00" stroke-width="2"/>
                <path d="M30 50v20M70 50v20" stroke="#F57C00" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 70h40" stroke="#F57C00" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 40v-10M60 40v-10" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30h20" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="35" y="50" width="30" height="5" rx="2" fill="#FFF3E0" stroke="#F57C00" stroke-width="1.5"/>
                <path d="M35 55c0 2.5 2.5 5 5 5h20c2.5 0 5-2.5 5-5" stroke="#F57C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45h30M25 45h5M70 45h5" stroke="#FFD8A8" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 60h30" stroke="#FFD8A8" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55v5M60 55v5" stroke="#FFD8A8" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'baby-monitor',
            title: '婴儿监视器',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="25" height="40" rx="2" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2"/>
                <rect x="65" y="40" width="15" height="30" rx="2" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2"/>
                <circle cx="42.5" cy="45" r="5" fill="#FFFFFF" stroke="#8E24AA" stroke-width="1.5"/>
                <circle cx="42.5" cy="65" r="5" fill="#FFFFFF" stroke="#8E24AA" stroke-width="1.5"/>
                <circle cx="42.5" cy="55" r="3" fill="#BA68C8" stroke="#8E24AA" stroke-width="1"/>
                <path d="M55 50c0 0 5-5 10 0s0 10 0 10" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M59 45c5-2 11-2 15 0M59 55c5 2 11 2 15 0" stroke="#8E24AA" stroke-width="1" stroke-linecap="round"/>
                <rect x="67.5" y="45" width="10" height="5" rx="1" fill="#FFFFFF" stroke="#8E24AA" stroke-width="1"/>
                <rect x="67.5" y="55" width="10" height="5" rx="1" fill="#FFFFFF" stroke="#8E24AA" stroke-width="1"/>
                <path d="M69 47.5h7M69 57.5h7" stroke="#BA68C8" stroke-width="1" stroke-linecap="round"/>
                <circle cx="72.5" cy="52" r="2" fill="#BA68C8"/>
                <path d="M42.5 45v20" stroke="#F3E5F5" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="42.5" cy="45" r="2" fill="#BA68C8"/>
                <circle cx="42.5" cy="65" r="2" fill="#BA68C8"/>
            </svg>`
        },
        {
            id: 'baby-clothes',
            title: '婴儿衣物',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v30c0 5-5 10-15 10s-15-5-15-10V35z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35l-5-10h30l-5 10" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35l-5-10M60 35l5-10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65c0 0 2.5 5 5 5s5-5 5-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45h20M40 55h20" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35v30M55 35v30" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M43 30c0-3 3-5 7-5s7 2 7 5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="43" cy="30" r="2" fill="#FFFFFF" stroke="#1976D2" stroke-width="1"/>
                <circle cx="57" cy="30" r="2" fill="#FFFFFF" stroke="#1976D2" stroke-width="1"/>
                <path d="M48 40c0 0 1-3 2-3s2 3 2 3" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-toy',
            title: '婴儿玩具',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="45" r="15" fill="#FFF59D" stroke="#FBC02D" stroke-width="2"/>
                <path d="M42 45c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" fill="#FFFDE7" stroke="#FBC02D" stroke-width="1.5"/>
                <path d="M50 45c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" fill="#FFFDE7" stroke="#FBC02D" stroke-width="1.5"/>
                <path d="M46 41c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" fill="#FFFDE7" stroke="#FBC02D" stroke-width="1.5"/>
                <path d="M46 49c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" fill="#FFFDE7" stroke="#FBC02D" stroke-width="1.5"/>
                <path d="M50 30v-5c0-2.5-5-2.5-5-2.5s0 2.5 5 2.5" fill="#FFECB3" stroke="#FBC02D" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 60v15c0 5-10 5-10 0s10-5 10 0" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 30c-8.28 0-15 6.72-15 15s6.72 15 15 15 15-6.72 15-15-6.72-15-15-15z" stroke="#FDD835" stroke-width="1" stroke-dasharray="2 2"/>
                <circle cx="46" cy="41" r="1.5" fill="#FBC02D"/>
                <circle cx="54" cy="41" r="1.5" fill="#FBC02D"/>
                <circle cx="46" cy="49" r="1.5" fill="#FBC02D"/>
                <circle cx="54" cy="49" r="1.5" fill="#FBC02D"/>
            </svg>`
        },
        {
            id: 'baby-carrier',
            title: '婴儿背带',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v40H35V35z" fill="#90CAF9" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45h30M35 65h30" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v40M60 35v40" stroke="#1565C0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35c0-5 5-10 15-10s15 5 15 10" stroke="#1565C0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42.5 35c0-4 3-7.5 7.5-7.5s7.5 3.5 7.5 7.5" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55c0 0 5-5 10 0s10 0 10-5" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42.5 25l-7.5 15M57.5 25l7.5 15" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45l-5 15h40l-5-15" fill="#E3F2FD" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50h20" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-walker',
            title: '婴儿学步车',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="50" width="50" height="10" rx="2" fill="#CE93D8" stroke="#7B1FA2" stroke-width="2"/>
                <circle cx="35" cy="70" r="5" fill="#BDBDBD" stroke="#616161" stroke-width="1.5"/>
                <circle cx="65" cy="70" r="5" fill="#BDBDBD" stroke="#616161" stroke-width="1.5"/>
                <path d="M35 60v5M65 60v5" stroke="#7B1FA2" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 50v-15c0 0 0-5 5-5h30c5 0 5 5 5 5v15" stroke="#7B1FA2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 35c0-2.5 2.5-5 5-5h20c2.5 0 5 2.5 5 5v15H35V35z" fill="#E1BEE7" stroke="#7B1FA2" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="40" y="50" width="20" height="10" fill="#F3E5F5" stroke="#7B1FA2" stroke-width="1.5"/>
                <path d="M40 55h20" stroke="#BA68C8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40h10M45 45h10" stroke="#BA68C8" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 42.5h30M35 47.5h30" stroke="#BA68C8" stroke-width="1" stroke-linecap="round"/>
                <path d="M37.5 70c0 0 0 0 0 0M62.5 70c0 0 0 0 0 0" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-stroller-alt',
            title: '婴儿推车',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-5 5-10 10-10h20c5 0 10 5 10 10v10H30V50z" fill="#FFCC80" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 60h40c0 0 0 5-20 5s-20-5-20-5z" fill="#FFE0B2" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="35" cy="75" r="5" fill="#BDBDBD" stroke="#616161" stroke-width="1.5"/>
                <circle cx="65" cy="75" r="5" fill="#BDBDBD" stroke="#616161" stroke-width="1.5"/>
                <path d="M35 60v10M65 60v10" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 50l5-15h30l5 15" fill="#FFF3E0" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 35l5 20M65 35l-5 20" stroke="#FB8C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40h20M40 45h20M40 50h20M40 55h20" stroke="#FB8C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v25" stroke="#FB8C00" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 35v-10M60 35v-10" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 25h20" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37.5 75c0 0 0 0 0 0M62.5 75c0 0 0 0 0 0" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-utensils',
            title: '婴儿餐具',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35c-2.5 0-5 2.5-5 5v25c0 2.5 2.5 5 5 5s5-2.5 5-5V40c0-2.5-2.5-5-5-5z" fill="#FFCCBC" stroke="#FF5722" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M65 35c2.5 0 5 2.5 5 5v10c0 5-5 5-5 10v5c0 2.5 2.5 5 5 5s5-2.5 5-5V40c0-2.5-2.5-5-5-5h-5c-2.5 0-5 2.5-5 5v25c0 2.5 2.5 5 5 5s5-2.5 5-5" fill="#FFCCBC" stroke="#FF5722" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="45" y="45" width="10" height="20" rx="5" fill="#FFCCBC" stroke="#FF5722" stroke-width="1.5"/>
                <path d="M45 55h10" stroke="#FF5722" stroke-width="1" stroke-linecap="round"/>
                <path d="M37.5 40c0-1-1-2-2.5-2s-2.5 1-2.5 2M32.5 45c0-1 1-2 2.5-2s2.5 1 2.5 2" stroke="#FF5722" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="40" r="5" fill="#FF8A65" stroke="#FF5722" stroke-width="1.5"/>
                <path d="M50 37.5v5M47.5 40h5" stroke="#FFCCBC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55c0-1.5 1-5 5-5s5 3.5 5 5" stroke="#FF8A65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M46 50c0 0 2-2 4-2s4 2 4 2" stroke="#FFCCBC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-mobile',
            title: '婴儿床铃',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 25h20v10H40V25z" fill="#FFCC80" stroke="#FB8C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35h20" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v10" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 45c-10 0-15 5-15 5s5 5 15 5 15-5 15-5-5-5-15-5z" fill="#FFE0B2" stroke="#FB8C00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50h20" stroke="#FB8C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50c0 0 5 2 15 2s15-2 15-2" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="60" r="5" fill="#FFECB3" stroke="#FB8C00" stroke-width="1.5"/>
                <circle cx="50" cy="65" r="5" fill="#FFECB3" stroke="#FB8C00" stroke-width="1.5"/>
                <circle cx="60" cy="60" r="5" fill="#FFECB3" stroke="#FB8C00" stroke-width="1.5"/>
                <path d="M40 55v-5M50 60v-5M60 55v-5" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37.5 60l2.5-2.5 2.5 2.5M47.5 65l2.5-2.5 2.5 2.5M57.5 60l2.5-2.5 2.5 2.5" stroke="#FB8C00" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 30h10" stroke="#FFD8A8" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'baby-gate',
            title: '婴儿防护栏',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 30h50v40H25V30z" fill="none" stroke="#616161" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 40h50M25 50h50M25 60h50" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30v40M45 30v40M55 30v40M65 30v40" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v40" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2.5" fill="#9E9E9E" stroke="#616161" stroke-width="1"/>
                <path d="M25 30l5-5h40l5 5" stroke="#616161" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 70l5 5h40l5-5" stroke="#616161" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 45v10" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <rect x="48" y="47" width="4" height="6" rx="1" fill="#BDBDBD" stroke="#616161" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'car-seat',
            title: '安全座椅',
            category: 'baby-products',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0-5 5-10 20-10s20 5 20 10v35H30V40z" fill="#EF5350" stroke="#B71C1C" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40c0-2.5 3.5-5 15-5s15 2.5 15 5v30H35V40z" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 75l-5 5h50l-5-5" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 55h30M35 65h30" stroke="#EF9A9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42.5 45v25M57.5 45v25" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40l5-10h20l5 10" fill="#E57373" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30h20" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40c0 0 0-5 5-5s5 5 5 5" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="30" y="50" width="5" height="15" rx="1" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1"/>
                <rect x="65" y="50" width="5" height="15" rx="1" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1"/>
            </svg>`
        }
    ],
    
    // 获取所有婴儿用品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有婴儿用品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个婴儿用品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加婴儿用品图标');
        }
    }
};

// 页面加载时自动将婴儿用品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    BabyProductsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BabyProductsIcons;
}