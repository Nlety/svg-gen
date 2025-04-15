/**
 * 清洁剂图标集
 * 遵循彩色简约线条风格
 */

const CleaningAgentsIcons = {
    // 清洁剂图标集合
    icons: [
        {
            id: 'laundry-detergent',
            title: '洗衣液',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v50a5 5 0 01-5 5H40a5 5 0 01-5-5V30z" fill="#64B5F6" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="40" y="20" width="20" height="10" rx="2" fill="#1976D2" stroke="#0D47A1" stroke-width="1.5"/>
                <path d="M40 30v-7.5a2.5 2.5 0 012.5-2.5h15a2.5 2.5 0 012.5 2.5V30" fill="#1976D2" stroke="#0D47A1" stroke-width="1"/>
                <path d="M35 40h30M35 50h30M35 60h30M35 70h30" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 30v50M50 30v50M60 30v50" stroke="#90CAF9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 35c0 0 5-2.5 10 0s10 0 10 2.5" stroke="#42A5F5" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45c0 0 5 2.5 10 0s10 0 10-2.5" stroke="#42A5F5" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55c0 0 5-2.5 10 0s10 0 10 2.5" stroke="#42A5F5" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 65c0 0 5 2.5 10 0s10 0 10-2.5" stroke="#42A5F5" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="42" y="22" width="16" height="6" rx="1" fill="#BBDEFB"/>
            </svg>`
        },
        {
            id: 'washing-powder',
            title: '洗衣粉',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="40" rx="3" fill="#FFE0B2" stroke="#FB8C00" stroke-width="1.5"/>
                <path d="M30 50h40M30 60h40M30 70h40" stroke="#FB8C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40v40M50 40v40M60 40v40" stroke="#FFE0B2" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="3 2"/>
                <rect x="35" y="30" width="30" height="10" rx="2" fill="#FB8C00" stroke="#E65100" stroke-width="1.5"/>
                <path d="M35 30l5-10h20l5 10" fill="#FFA726" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30v-10M60 30v-10" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35h30" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round"/>
                <circle cx="37" cy="45" r="1.5" fill="#FB8C00"/>
                <circle cx="47" cy="45" r="1.5" fill="#FB8C00"/>
                <circle cx="57" cy="45" r="1.5" fill="#FB8C00"/>
                <circle cx="63" cy="45" r="1.5" fill="#FB8C00"/>
                <circle cx="40" cy="55" r="1.5" fill="#FB8C00"/>
                <circle cx="50" cy="55" r="1.5" fill="#FB8C00"/>
                <circle cx="60" cy="55" r="1.5" fill="#FB8C00"/>
                <circle cx="43" cy="65" r="1.5" fill="#FB8C00"/>
                <circle cx="53" cy="65" r="1.5" fill="#FB8C00"/>
                <path d="M35 75c0 0 5 2.5 15 0s15 0 15-2.5" stroke="#FFA726" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'laundry-soap',
            title: '洗衣皂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="5" fill="#81C784" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M30 50h40" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 45h30M35 55h30" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40c0 0 0-5 10-5s10 5 10 5" stroke="#388E3C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 60c0 0 0 5 10 5s10-5 10-5" stroke="#388E3C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#C8E6C9" stroke="#388E3C" stroke-width="0.75"/>
                <rect x="30" y="55" width="40" height="5" fill="#C8E6C9" stroke="#388E3C" stroke-width="0.75"/>
                <path d="M50 40v20" stroke="#81C784" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 47.5c0 0 2.5-2.5 5 0s5 0 5-2.5" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 52.5c0 0 2.5 2.5 5 0s5 0 5 2.5" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'disinfectant',
            title: '消毒液',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="40" rx="2" fill="#E1BEE7" stroke="#8E24AA" stroke-width="1.5"/>
                <rect x="40" y="30" width="20" height="10" rx="2" fill="#BA68C8" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M40 40v-7.5a2.5 2.5 0 012.5-2.5h15a2.5 2.5 0 012.5 2.5V40" stroke="#8E24AA" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h30M35 60h30M35 70h30" stroke="#9C27B0" stroke-width="1" stroke-linecap="round"/>
                <path d="M42.5 40v40M50 40v40M57.5 40v40" stroke="#F3E5F5" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 50l10 10M55 50l-10 10" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="35" r="3" fill="#F3E5F5" stroke="#8E24AA" stroke-width="1"/>
                <path d="M42 64l3-3M55 51l3-3" stroke="#9C27B0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bleach',
            title: '漂白剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30l-5 10v40c0 2.5 2.5 5 5 5h20c2.5 0 5-2.5 5-5V40l-5-10H40z" fill="#ECEFF1" stroke="#546E7A" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30h20" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40h30" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30v-5c0-2.5 2.5-5 5-5h10c2.5 0 5 2.5 5 5v5" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 50h20M40 60h20M40 70h20" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40v35M55 40v35" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M42 45l16 16M58 45l-16 16" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 36c0 0 2.5-3.5 5 0s5 0 5-3.5" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#CFD8DC" stroke="#546E7A" stroke-width="0.75"/>
            </svg>`
        },
        {
            id: 'dish-soap',
            title: '洗洁精',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v10l10 5v30c0 2.5-2.5 5-5 5H40c-2.5 0-5-2.5-5-5V45l10-5V30z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 60h30M35 75h30" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 45v30M50 45v30M58 45v30" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 30v-5c0-2.5 2.5-5 5-5s5 2.5 5 5v5" stroke="#E65100" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 50c0 0 10 5 15 0s15 0 15-5" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 65c0 0 10-5 15 0s15 0 15 5" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 37.5l10 2.5M45 42.5l10-2.5" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 25c0 0 0-2 5-2s5 2 5 2" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 20v3" stroke="#E65100" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'glass-cleaner',
            title: '玻璃清洁剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v40l5 5v5H40v-5l5-5V30z" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5c0-2.5 2.5-5 5-5s5 2.5 5 5v5" stroke="#1565C0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="45" y="30" width="10" height="5" fill="#42A5F5" stroke="#1565C0" stroke-width="1"/>
                <path d="M40 80h20" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 45h10M45 55h10M45 65h10" stroke="#2196F3" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v40M45 70h10" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="50" cy="25" r="2" fill="#BBDEFB" stroke="#1565C0" stroke-width="0.75"/>
                <path d="M60 35c5 0 10 0 10 5s-5 10-5 10M40 35c-5 0-10 0-10 5s5 10 5 10" stroke="#1976D2" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M65 40l5-5M35 40l-5-5" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 37.5c0 0 2.5-2.5 5 0s5 0 5-2.5" stroke="#42A5F5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'floor-cleaner',
            title: '地板清洁剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v40H40V35z" fill="#C5E1A5" stroke="#558B2F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#558B2F" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v40M55 35v40" stroke="#DCE775" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 35l-5-10h30l-5 10" fill="#DCE775" stroke="#558B2F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 35l-5-10M60 35l5-10" stroke="#558B2F" stroke-width="1" stroke-linecap="round"/>
                <path d="M65 25h5v5l-5 5M35 25h-5v5l5 5" stroke="#7CB342" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 75h20v5H40v-5z" fill="#8BC34A" stroke="#558B2F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 35c0 0 2.5-2.5 5 0s5 0 5-2.5" stroke="#8BC34A" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 75c0 0 2.5 2.5 5 0s5 0 5 2.5" stroke="#8BC34A" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 50v-10M45 45h10" stroke="#8BC34A" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#AED581" stroke="#558B2F" stroke-width="0.75"/>
            </svg>`
        },
        {
            id: 'toilet-cleaner',
            title: '厕所清洁剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v45H40V30z" fill="#29B6F6" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40h20M40 50h20M40 60h20" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30v45M55 30v45" stroke="#81D4FA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 75c0 0 0 5 10 5s10-5 10-5" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30c0-5 5-5 10-5s10 0 10 5" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30c0-2.5 2.5-2.5 5-2.5s5 0 5 2.5" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v5M45 37.5h10" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M42.5 45l15 10M57.5 45l-15 10" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75c0 0 2.5 2.5 5 0s5 0 5 2.5" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="70" r="2.5" fill="#B3E5FC" stroke="#0288D1" stroke-width="0.75"/>
            </svg>`
        },
        {
            id: 'drain-cleaner',
            title: '管道疏通剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v45H40V30z" fill="#EF5350" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40h20M40 50h20M40 60h20" stroke="#B71C1C" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 30v45M55 30v45" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 75c0 0 5 5 10 0s10 0 10 0" fill="#FFCDD2" stroke="#B71C1C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 75c0 0 2.5 2.5 5 0s5 0 5 2.5" stroke="#E57373" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 30v-5c0-2.5 2.5-5 5-5h10c2.5 0 5 2.5 5 5v5" stroke="#B71C1C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="43" y="20" width="14" height="5" rx="2" fill="#EF9A9A" stroke="#B71C1C" stroke-width="1"/>
                <path d="M45 45l5 5 5-5M45 55l5-5 5 5" stroke="#E57373" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 30v35" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
                <path d="M45 65h10" stroke="#E57373" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'descaler',
            title: '除垢剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v40H35V35z" fill="#FFF9C4" stroke="#F9A825" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 65h30" stroke="#F9A825" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#F9A825" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 35v40M50 35v40M57 35v40" stroke="#FFF59D" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="40" y="25" width="20" height="10" rx="2" fill="#FBC02D" stroke="#F9A825" stroke-width="1.5"/>
                <path d="M40 35v-7.5a2.5 2.5 0 012.5-2.5h15a2.5 2.5 0 012.5 2.5V35" fill="#FDD835" stroke="#F9A825" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50c0 0 5-5 10 0s10 0 10-5" stroke="#FDD835" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 60c0 0 5 5 10 0s10 0 10 5" stroke="#FDD835" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 42l16 16M58 42l-16 16" stroke="#FBC02D" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="30" r="3" fill="#FFF59D" stroke="#F9A825" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'cleaning-powder',
            title: '去污粉',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="55" r="25" fill="#FFECB3" stroke="#FF8F00" stroke-width="1.5"/>
                <circle cx="50" cy="55" r="19" fill="#FFE082" stroke="#FF8F00" stroke-width="1"/>
                <path d="M35 55h30M50 40v30" stroke="#FF8F00" stroke-width="1" stroke-linecap="round"/>
                <path d="M39 44l22 22M61 44l-22 22" stroke="#FF8F00" stroke-width="1" stroke-linecap="round"/>
                <path d="M44 36c0 0 6-6 12 0s12 0 12 6" stroke="#FFA000" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M44 74c0 0 6 6 12 0s12 0 12-6" stroke="#FFA000" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="43" cy="48" r="2" fill="#FFCA28"/>
                <circle cx="57" cy="48" r="2" fill="#FFCA28"/>
                <circle cx="43" cy="62" r="2" fill="#FFCA28"/>
                <circle cx="57" cy="62" r="2" fill="#FFCA28"/>
                <circle cx="50" cy="55" r="3" fill="#FFA000" stroke="#FF8F00" stroke-width="1"/>
                <path d="M45 30l5-10 5 10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M48 20h4v5h-4v-5z" fill="#FFECB3" stroke="#FFA000" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'fabric-softener',
            title: '衣物柔顺剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v40c0 2.5-5 5-15 5s-15-2.5-15-5V35z" fill="#E1BEE7" stroke="#8E24AA" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 45h30M35 65h30" stroke="#8E24AA" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 35v40M58 35v40" stroke="#F3E5F5" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35c0-5 5-10 15-10s15 5 15 10" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 55c0 0 5-5 10 0s10 0 10-5" stroke="#CE93D8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 25v-5M45 20h10" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35c0 0 0-5 5-5s5 5 5 5" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="40" r="3" fill="#F3E5F5" stroke="#8E24AA" stroke-width="1"/>
                <path d="M40 75c0 0 5 2.5 10 0s10 0 10-2.5" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 35c0 0 5-5 10-7.5s10-2.5 15 0" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'shoe-polish',
            title: '鞋油',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#5D4037" stroke="#3E2723" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="15" fill="#6D4C41" stroke="#3E2723" stroke-width="1"/>
                <path d="M40 50h20M50 40v20" stroke="#3E2723" stroke-width="1" stroke-linecap="round"/>
                <path d="M42.93 42.93l14.14 14.14M57.07 42.93l-14.14 14.14" stroke="#3E2723" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#8D6E63" stroke="#5D4037" stroke-width="1"/>
                <path d="M50 30c-11.05 0-20 8.95-20 20s8.95 20 20 20 20-8.95 20-20-8.95-20-20-20z" stroke="#5D4037" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M35 50c0-8.28 6.72-15 15-15" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="0.5 3"/>
                <path d="M65 50c0 8.28-6.72 15-15 15" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="0.5 3"/>
                <path d="M70 50h5M25 50h5M50 30v-5M50 75v-5" stroke="#3E2723" stroke-width="1" stroke-linecap="round"/>
                <rect x="67.5" y="47.5" width="10" height="5" rx="2.5" fill="#8D6E63" stroke="#3E2723" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'air-freshener',
            title: '空气清新剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 45c0-2.5 2.5-5 5-5s5 2.5 5 5v25c0 2.5-2.5 5-5 5s-5-2.5-5-5V45z" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="42.5" y="35" width="15" height="10" rx="2" fill="#7986CB" stroke="#3949AB" stroke-width="1.5"/>
                <path d="M45 45h10" stroke="#3949AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45v25" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="50" cy="25" r="5" fill="#9FA8DA" stroke="#3949AB" stroke-width="1.5"/>
                <path d="M45 55h10M45 65h10" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v-5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 25h10" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 20c0 0 5 0 12 0s12 0 12 0M40 15c0 0 5 0 10 0s10 0 10 0" stroke="#9FA8DA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 30c0 0 5 0 10 2s10-2 10-2" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50c5-2 10-5 20 0M40 60c5 2 10 5 20 0" stroke="#9FA8DA" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'deodorant',
            title: '除臭剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v35H40V40z" fill="#A5D6A7" stroke="#388E3C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50h20M40 65h20" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40v35M55 40v35" stroke="#C8E6C9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 40v-5c0-2.5 5-2.5 10-2.5s10 0 10 2.5v5" fill="#66BB6A" stroke="#388E3C" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 75h20" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="25" width="10" height="7.5" rx="1" fill="#81C784" stroke="#388E3C" stroke-width="1"/>
                <path d="M45 32.5v-5a2.5 2.5 0 012.5-2.5h5a2.5 2.5 0 012.5 2.5v5" stroke="#388E3C" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45c0 0 5-5 10 0M45 55c0 0 5 5 10 0M45 60c0 0 5-2 10 0" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 70c0 0 5 0 10 0" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="29" r="1.5" fill="#C8E6C9"/>
            </svg>`
        },
        {
            id: 'dehumidifier',
            title: '除湿剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="3" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M30 50h40M30 40h40M30 60h40" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="45" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <circle cx="60" cy="45" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <circle cx="40" cy="65" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <circle cx="60" cy="65" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <circle cx="50" cy="35" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <circle cx="50" cy="55" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <path d="M40 35v-5M60 35v-5M60 70v5M40 70v5" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M50 30c0 0 10-10 0-15s-10 15 0 15z" fill="#E1F5FE" stroke="#0288D1" stroke-width="1" stroke-linejoin="round"/>
                <path d="M40 35c0 0 5-5 10 0s10 0 10-5" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 65c0 0 5 5 10 0s10 0 10 5" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'anti-mold',
            title: '防霉剂',
            category: 'cleaning-agents',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v35c0 2.5-5 5-10 5s-10-2.5-10-5V40z" fill="#B39DDB" stroke="#512DA8" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50h20M40 65h20" stroke="#512DA8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40v35M55 40v35" stroke="#D1C4E9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 40v-5c0-2.5 5-2.5 10-2.5s10 0 10 2.5v5" fill="#9575CD" stroke="#512DA8" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 75h20" stroke="#512DA8" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="25" width="10" height="7.5" rx="1" fill="#B39DDB" stroke="#512DA8" stroke-width="1"/>
                <path d="M45 32.5v-5a2.5 2.5 0 012.5-2.5h5a2.5 2.5 0 012.5 2.5v5" stroke="#512DA8" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45c0 0 5-5 10 0M45 55c0 0 5 5 10 0M45 60c0 0 5-2 10 0" stroke="#B39DDB" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 70c0 0 5 0 10 0" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="29" r="1.5" fill="#D1C4E9"/>
            </svg>`
        }
    ],
    
    // 获取所有清洁剂图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有清洁剂图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个清洁剂图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加清洁剂图标');
        }
    }
};

// 页面加载时自动将清洁剂图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CleaningAgentsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CleaningAgentsIcons;
}