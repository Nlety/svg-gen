/**
 * SVG图标生成器
 * 提供各种日常生活用品的SVG图标
 */

const SVGGenerator = {
    // 所有图标的集合
    icons: [
        // 厨房用品
        {
            id: 'coffee-cup',
            title: '咖啡杯',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h30c0 0 10 0 10 10v20c0 10-10 10-10 10H30c0 0-10 0-10-10V40c0-10 10-10 10-10z" fill="none" stroke="#5271FF" stroke-width="3"/>
                <path d="M70 40h10c0 0 5 0 5 5v10c0 5-5 5-5 5H70" fill="none" stroke="#5271FF" stroke-width="3"/>
                <path d="M25 80h40" stroke="#5271FF" stroke-width="3" stroke-linecap="round"/>
                <path d="M35 30c0 0 0-10 10-10h0c10 0 10 10 10 10" fill="none" stroke="#FF7D54" stroke-width="3"/>
                <path d="M40 45c0 0 10 5 10 15" stroke="#FF7D54" stroke-width="3" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'knife',
            title: '厨刀',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M70 20L30 60l5 10 10 5 40-40-15-15z" fill="#E6E6E6" stroke="#333" stroke-width="2"/>
                <path d="M30 60L20 70l10 10 10-10-10-10z" fill="#855E42" stroke="#333" stroke-width="2"/>
                <path d="M70 20l-5 5 15 15 5-5-15-15z" fill="#5DBA40" stroke="#333" stroke-width="2"/>
                <path d="M35 55l15 15" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'plate',
            title: '餐盘',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="35" fill="#F5F5F5" stroke="#50B7C1" stroke-width="3"/>
                <circle cx="50" cy="50" r="25" fill="none" stroke="#50B7C1" stroke-width="2" stroke-dasharray="2,2"/>
                <circle cx="50" cy="50" r="20" fill="#D1F4FA" stroke-width="0"/>
            </svg>`
        },
        
        // 卫浴用品
        {
            id: 'toothbrush',
            title: '牙刷',
            category: 'bathroom',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 70l40-40 5 5-40 40-5-5z" fill="#FF6B6B" stroke="#333" stroke-width="2"/>
                <path d="M30 70l-10 10c-2 2-2 5 0 7v0c2 2 5 2 7 0l10-10-7-7z" fill="#5D9CEC" stroke="#333" stroke-width="2"/>
                <path d="M75 35l-5-5 5-5 5 5-5 5z" fill="#FFCE54" stroke="#333" stroke-width="2"/>
                <path d="M45 65l-5-5M50 60l-5-5M55 55l-5-5M60 50l-5-5" stroke="#333" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'toilet-paper',
            title: '卫生纸',
            category: 'bathroom',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30v40c0 0 0 10 10 10h30c0 0 10 0 10-10V30c0 0 0-10-10-10H40c-10 0-10 10-10 10z" fill="#F5F5F5" stroke="#A78BFA" stroke-width="2"/>
                <path d="M30 30c0 0 10 5 25 5s25-5 25-5" fill="none" stroke="#A78BFA" stroke-width="2"/>
                <path d="M30 50c0 0 10 5 25 5s25-5 25-5" fill="none" stroke="#A78BFA" stroke-width="2"/>
                <path d="M30 70c0 0 10 5 25 5s25-5 25-5" fill="none" stroke="#A78BFA" stroke-width="2"/>
                <ellipse cx="55" cy="30" rx="25" ry="5" fill="none" stroke="#A78BFA" stroke-width="2"/>
                <ellipse cx="55" cy="70" rx="25" ry="5" fill="none" stroke="#A78BFA" stroke-width="2"/>
            </svg>`
        },
        
        // 家具
        {
            id: 'chair',
            title: '椅子',
            category: 'furniture',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v30H30z" fill="#FFCE54" stroke="#333" stroke-width="2"/>
                <path d="M30 60h40v5H30z" fill="#965A38" stroke="#333" stroke-width="2"/>
                <path d="M35 65v15M65 65v15" stroke="#965A38" stroke-width="4" stroke-linecap="round"/>
                <path d="M25 40h50" stroke="#333" stroke-width="2"/>
                <path d="M25 35v10M75 35v10" stroke="#333" stroke-width="2"/>
            </svg>`
        },
        
        // 电子设备
        {
            id: 'smartphone',
            title: '智能手机',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="20" width="40" height="60" rx="5" ry="5" fill="#5D9CEC" stroke="#333" stroke-width="2"/>
                <rect x="35" y="25" width="30" height="45" rx="2" ry="2" fill="#333"/>
                <circle cx="50" cy="75" r="3" fill="#DDD"/>
                <path d="M45 22h10" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        
        // 文具
        {
            id: 'pencil',
            title: '铅笔',
            category: 'stationery',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 70l40-40 10 10-40 40-15 5 5-15z" fill="#FFCE54" stroke="#333" stroke-width="2"/>
                <path d="M70 30l5-5 10 10-5 5-10-10z" fill="#FC6E51" stroke="#333" stroke-width="2"/>
                <path d="M30 70l10 10" stroke="#333" stroke-width="2"/>
                <path d="M35 65l5 5M40 60l5 5M45 55l5 5M50 50l5 5M55 45l5 5M60 40l5 5M65 35l5 5" stroke="#333" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'notebook',
            title: '笔记本',
            category: 'stationery',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 20h50v60H30z" fill="#A0D468" stroke="#333" stroke-width="2"/>
                <path d="M25 25h5v50h-5z" fill="#5D9CEC" stroke="#333" stroke-width="2"/>
                <path d="M40 30h30M40 40h30M40 50h30M40 60h20" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>
                <circle cx="25" cy="35" r="2" fill="#333"/>
                <circle cx="25" cy="50" r="2" fill="#333"/>
                <circle cx="25" cy="65" r="2" fill="#333"/>
            </svg>`
        },
        
        // 空箱子图标
        {
            id: 'empty-box',
            title: '空箱子',
            category: 'furniture',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 35l30-15 30 15v40l-30 15-30-15V35z" fill="#FFF0D9" stroke="#E6B46B" stroke-width="2"/>
                <path d="M20 35l30 15 30-15" fill="none" stroke="#E6B46B" stroke-width="2"/>
                <path d="M50 50v40" fill="none" stroke="#E6B46B" stroke-width="2"/>
                <path d="M20 35l30-15 30 15" fill="none" stroke="#C1694F" stroke-width="2"/>
                <path d="M25 37l25-12 25 12" fill="none" stroke="#FFD39E" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M40 40l-10 5M60 40l10 5" fill="none" stroke="#FFD39E" stroke-width="1"/>
                <path d="M30 55l20 10 20-10" fill="none" stroke="#FFD39E" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M30 65l20 10 20-10" fill="none" stroke="#FFD39E" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M35 52l5-2.5M60 52l5-2.5" stroke="#C1694F" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        
        // APP/UI 图标
        {
            id: 'item',
            title: '物品',
            category: 'app',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="30" width="60" height="50" rx="6" fill="#F5F5F5" stroke="#3E4EB8" stroke-width="2.5"/>
                <path d="M30 30v-7.5c0-2.76 2.24-5 5-5h30c2.76 0 5 2.24 5 5V30" fill="none" stroke="#3E4EB8" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M35 50l10 10 20-20" fill="none" stroke="#4CAF50" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 70h40" stroke="#3E4EB8" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2,2"/>
                <circle cx="75" cy="30" r="10" fill="#FF5252" stroke="#D32F2F" stroke-width="2"/>
                <text x="75" y="34" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle" fill="white">1</text>
            </svg>`
        },
        {
            id: 'profile',
            title: '个人中心',
            category: 'app',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="35" r="15" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
                <path d="M25 75c0-13.8 11.2-25 25-25s25 11.2 25 25" fill="none" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 75h50" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <rect x="20" y="80" width="60" height="5" rx="2" fill="#BBDEFB" stroke="#1976D2" stroke-width="1"/>
                <path d="M40 45c0 0 3 5 10 5s10-5 10-5" fill="none" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="43" cy="32" r="3" fill="white"/>
                <circle cx="57" cy="32" r="3" fill="white"/>
            </svg>`
        },
        {
            id: 'settings',
            title: '设置',
            category: 'app',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#A5D6A7" stroke="#388E3C" stroke-width="2"/>
                <circle cx="50" cy="50" r="10" fill="#E8F5E9" stroke="#388E3C" stroke-width="2"/>
                <path d="M50 20v-5M50 85v-5M20 50h-5M85 50h-5" stroke="#388E3C" stroke-width="4" stroke-linecap="round"/>
                <path d="M29.3 29.3l-3.5-3.5M74.2 74.2l-3.5-3.5M29.3 70.7l-3.5 3.5M74.2 25.8l-3.5 3.5" stroke="#388E3C" stroke-width="4" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="6" fill="#388E3C"/>
            </svg>`
        },
        {
            id: 'sell',
            title: '卖出',
            category: 'app',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#FFECB3" stroke="#FB8C00" stroke-width="2"/>
                <path d="M40 50h30" stroke="#FB8C00" stroke-width="3" stroke-linecap="round"/>
                <path d="M65 40l10 10-10 10" fill="none" stroke="#FB8C00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 35l-10 10v10l10 10" fill="none" stroke="#FB8C00" stroke-width="2" stroke-dasharray="3,2"/>
                <circle cx="32" cy="50" r="12" fill="#81C784" stroke="#388E3C" stroke-width="2"/>
                <path d="M27 50h10M32 45v10" stroke="white" stroke-width="2" stroke-linecap="round"/>
                <path d="M20 65h60" stroke="#FB8C00" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="1,1"/>
            </svg>`
        },
        {
            id: 'hold',
            title: '持有',
            category: 'app',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-10 10-20 20-20s20 10 20 20v20c0 5-10 10-20 10s-20-5-20-10V50z" fill="#E3F2FD" stroke="#1976D2" stroke-width="2"/>
                <path d="M30 50h40" stroke="#1976D2" stroke-width="2"/>
                <path d="M50 30v50" stroke="#1976D2" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M37 40c2-3 8-5 13-5s11 2 13 5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="60" r="10" fill="#FFC107" stroke="#FFA000" stroke-width="2"/>
                <path d="M45 60h10M50 55v10" stroke="#FFA000" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65c3 4 8 5 15 5s12-1 15-5" fill="none" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'price',
            title: '单价',
            category: 'app',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                <text x="50" y="58" font-family="Arial" font-size="28" font-weight="bold" text-anchor="middle" fill="#FFA000">¥</text>
                <path d="M30 35l40 30M70 35l-40 30" fill="none" stroke="#FFA000" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M25 50h-5M80 50h-5M50 25v-5M50 80v-5" stroke="#FFA000" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="25" fill="none" stroke="#FFA000" stroke-width="2" stroke-dasharray="3,3"/>
            </svg>`
        }
    ],
    
    // 获取所有图标
    getAllIcons() {
        return this.icons;
    },
    
    // 根据分类获取图标
    getIconsByCategory(category) {
        if (category === 'all') return this.icons;
        return this.icons.filter(icon => icon.category === category);
    },
    
    // 根据ID获取图标
    getIconById(id) {
        return this.icons.find(icon => icon.id === id);
    },
    
    // 根据搜索词过滤图标
    searchIcons(query) {
        query = query.toLowerCase();
        return this.icons.filter(icon => 
            icon.title.toLowerCase().includes(query) || 
            icon.category.toLowerCase().includes(query)
        );
    }
};
