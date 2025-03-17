/**
 * 食品图标集（主食类）
 * 遵循彩色简约线条风格
 */

const FoodIcons = {
    // 主食图标集合
    icons: [
        {
            id: 'rice-bowl',
            title: '米饭',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-10 10-15 20-15s20 5 20 15v10c0 5-10 10-20 10s-20-5-20-10V45z" fill="#FFF8E1" stroke="#FFB74D" stroke-width="2"/>
                <path d="M30 45c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M35 50l3 3M45 50l3 3M55 50l3 3M65 50l3 3" stroke="#FFE0B2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 55c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <ellipse cx="50" cy="65" rx="20" ry="5" fill="#FFE0B2" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M35 40c0 0 5-5 15-5s15 5 15 5" stroke="#FFB74D" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'noodles',
            title: '面条',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40c0 0 10-5 25-5s25 5 25 5v15c0 5-10 10-25 10s-25-5-25-10V40z" fill="#FFF8E1" stroke="#FFB74D" stroke-width="2"/>
                <path d="M30 45c0 0 5-10 20-10s20 10 20 10" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M35 40c0 0 0 15 15 15s15-15 15-15" stroke="#FFE0B2" stroke-width="2" fill="none"/>
                <path d="M40 45c0 0 0 10 10 10s10-10 10-10" stroke="#FFE0B2" stroke-width="2" fill="none"/>
                <path d="M45 50c0 0 0 5 5 5s5-5 5-5" stroke="#FFE0B2" stroke-width="2" fill="none"/>
                <ellipse cx="50" cy="65" rx="25" ry="5" fill="#FFE0B2" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M35 35l30 0M35 38l30 0" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bread',
            title: '面包',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-10 10-15 20-15s20 5 20 15v10c0 5-10 10-20 10s-20-5-20-10V45z" fill="#FFECB3" stroke="#FFA726" stroke-width="2"/>
                <path d="M35 40c0 0 5-5 15-5s15 5 15 5" fill="none" stroke="#FFA726" stroke-width="1.5"/>
                <path d="M40 45h20M40 50h20M40 55h20" stroke="#FFD180" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 42c0 0 5 3 15 3s15-3 15-3" stroke="#FFA726" stroke-width="1" fill="none"/>
                <path d="M35 48c0 0 5 3 15 3s15-3 15-3" stroke="#FFA726" stroke-width="1" fill="none"/>
                <path d="M35 54c0 0 5 3 15 3s15-3 15-3" stroke="#FFA726" stroke-width="1" fill="none"/>
                <ellipse cx="50" cy="65" rx="20" ry="5" fill="#FFE0B2" stroke="#FFA726" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'steamed-bun',
            title: '馒头',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50c0-10 7-15 15-15s15 5 15 15c0 10-7 15-15 15s-15-5-15-15z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M40 45c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M45 50h10M45 55h10" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 48c0 0 5 2 10 2s10-2 10-2" stroke="#BDBDBD" stroke-width="1" fill="none"/>
                <path d="M40 52c0 0 5 2 10 2s10-2 10-2" stroke="#BDBDBD" stroke-width="1" fill="none"/>
                <ellipse cx="50" cy="65" rx="15" ry="3" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'dumpling',
            title: '饺子',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50c0-10 7-15 15-15s15 5 15 15c0 5-7 10-15 10s-15-5-15-10z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M35 50c0 0 7-5 15-5s15 5 15 5" fill="none" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M40 45c0 0 5 0 10 0s10 0 10 0" stroke="#E0E0E0" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M38 48c0 0 6 2 12 2s12-2 12-2" stroke="#BDBDBD" stroke-width="1" fill="none"/>
                <path d="M35 50c0 0 7 5 15 5s15-5 15-5" fill="none" stroke="#BDBDBD" stroke-width="1.5"/>
                <ellipse cx="50" cy="60" rx="15" ry="3" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'baozi',
            title: '包子',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50c0-10 7-15 15-15s15 5 15 15c0 10-7 15-15 15s-15-5-15-15z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M40 45c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#BDBDBD" stroke-width="1.5"/>
                <path d="M45 50h10M45 55h10" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 48c0 0 5 2 10 2s10-2 10-2" stroke="#BDBDBD" stroke-width="1" fill="none"/>
                <path d="M40 52c0 0 5 2 10 2s10-2 10-2" stroke="#BDBDBD" stroke-width="1" fill="none"/>
                <path d="M45 40v5M55 40v5" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <ellipse cx="50" cy="65" rx="15" ry="3" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'pizza',
            title: '披萨',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-10 10-20 20-20s20 10 20 20-10 20-20 20-20-10-20-20z" fill="#FFF176" stroke="#FDD835" stroke-width="2"/>
                <circle cx="40" cy="45" r="3" fill="#EF5350"/>
                <circle cx="50" cy="40" r="3" fill="#EF5350"/>
                <circle cx="60" cy="45" r="3" fill="#EF5350"/>
                <circle cx="45" cy="55" r="3" fill="#EF5350"/>
                <circle cx="55" cy="55" r="3" fill="#EF5350"/>
                <path d="M35 45l30 10M35 55l30-10" stroke="#FDD835" stroke-width="1" fill="none"/>
                <path d="M40 35l20 30M30 50h40" stroke="#FDD835" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'hamburger',
            title: '汉堡',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45h40v5c0 2.76-8.95 5-20 5s-20-2.24-20-5v-5z" fill="#FFECB3" stroke="#FFA726" stroke-width="2"/>
                <path d="M30 55h40v5c0 2.76-8.95 5-20 5s-20-2.24-20-5v-5z" fill="#FFECB3" stroke="#FFA726" stroke-width="2"/>
                <path d="M30 50h40" stroke="#8D6E63" stroke-width="4"/>
                <path d="M35 48c0 0 5 2 15 2s15-2 15-2" stroke="#4CAF50" stroke-width="1"/>
                <path d="M35 52c0 0 5 2 15 2s15-2 15-2" stroke="#4CAF50" stroke-width="1"/>
                <path d="M40 45v15M50 45v15M60 45v15" stroke="#FFA726" stroke-width="1" stroke-dasharray="2,2"/>
                <ellipse cx="50" cy="65" rx="20" ry="3" fill="#FFE0B2" stroke="#FFA726" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'sandwich',
            title: '三明治',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v5H30z" fill="#FFECB3" stroke="#FFA726" stroke-width="2"/>
                <path d="M30 55h40v5H30z" fill="#FFECB3" stroke="#FFA726" stroke-width="2"/>
                <path d="M30 45h40v10H30z" fill="#81C784" stroke="#4CAF50" stroke-width="1"/>
                <path d="M35 47h30M35 50h30M35 53h30" stroke="#4CAF50" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45v10M50 45v10M60 45v10" stroke="#81C784" stroke-width="2" stroke-dasharray="2,2"/>
                <path d="M35 42h30M35 57h30" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'congee',
            title: '粥',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-10 10-15 20-15s20 5 20 15v10c0 5-10 10-20 10s-20-5-20-10V45z" fill="#FFF8E1" stroke="#FFB74D" stroke-width="2"/>
                <path d="M30 45c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M35 50l3 3M45 50l3 3M55 50l3 3M65 50l3 3" stroke="#FFE0B2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 55c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <ellipse cx="50" cy="65" rx="20" ry="5" fill="#FFE0B2" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M35 40c0 0 5-5 15-5s15 5 15 5" stroke="#FFB74D" stroke-width="1" fill="none"/>
            </svg>`
        }
    ],
    
    // 获取所有主食图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有主食图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个主食图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加主食图标');
        }
    }
};

// 页面加载时自动将主食图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    FoodIcons.addToGlobalIconSet();
});