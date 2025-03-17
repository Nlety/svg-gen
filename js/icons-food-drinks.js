/**
 * 食品图标集（饮品类）
 * 遵循彩色简约线条风格
 */

const FoodDrinksIcons = {
    // 饮品图标集合
    icons: [
        {
            id: 'mineral-water',
            title: '矿泉水',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v40c0 5-5 10-10 10s-10-5-10-10V30z" fill="#E3F2FD" stroke="#2196F3" stroke-width="2"/>
                <path d="M45 35h10M45 45h10M45 55h10" stroke="#90CAF9" stroke-width="1"/>
                <path d="M40 35c0 0 5-2 10-2s10 2 10 2" fill="none" stroke="#2196F3" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'juice',
            title: '果汁',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-5 40c0 5-5 10-10 10s-10-5-10-10L35 30z" fill="#FFF3E0" stroke="#FF9800" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#FFB74D" stroke-width="1"/>
                <path d="M45 25l20 0" stroke="#FF9800" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'soda',
            title: '碳酸饮料',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v40c0 5-5 10-10 10s-10-5-10-10V30z" fill="#E0F7FA" stroke="#00BCD4" stroke-width="2"/>
                <circle cx="45" cy="45" r="2" fill="#FFFFFF"/>
                <circle cx="50" cy="55" r="2" fill="#FFFFFF"/>
                <circle cx="55" cy="40" r="2" fill="#FFFFFF"/>
                <path d="M40 35c0 0 5-2 10-2s10 2 10 2" fill="none" stroke="#00BCD4" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'coffee',
            title: '咖啡',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v20c0 5-7 10-15 10s-15-5-15-10V40z" fill="#795548" stroke="#5D4037" stroke-width="2"/>
                <path d="M65 45h5v10h-5" fill="none" stroke="#5D4037" stroke-width="2"/>
                <path d="M40 45h20M40 55h20" stroke="#8D6E63" stroke-width="1"/>
                <path d="M45 35c0 0 5 2 10 0" stroke="#FFFFFF" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'tea',
            title: '茶',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v20c0 5-7 10-15 10s-15-5-15-10V40z" fill="#D7CCC8" stroke="#795548" stroke-width="2"/>
                <path d="M65 45h5v10h-5" fill="none" stroke="#795548" stroke-width="2"/>
                <path d="M40 50h20" stroke="#8D6E63" stroke-width="1"/>
                <path d="M45 45s5-5 10 0" stroke="#8D6E63" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'milk',
            title: '牛奶',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-5 40c0 5-5 10-10 10s-10-5-10-10L35 30z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#E0E0E0" stroke-width="1"/>
                <path d="M45 25l20 0" stroke="#BDBDBD" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'soy-milk',
            title: '豆浆',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-5 40c0 5-5 10-10 10s-10-5-10-10L35 30z" fill="#FFF8E1" stroke="#FFC107" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#FFE082" stroke-width="1"/>
                <path d="M45 25l20 0" stroke="#FFC107" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'beer',
            title: '啤酒',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v40c0 5-7 10-15 10s-15-5-15-10V30z" fill="#FFF59D" stroke="#FBC02D" stroke-width="2"/>
                <path d="M65 35h5v30h-5" fill="none" stroke="#FBC02D" stroke-width="2"/>
                <path d="M40 35h20" stroke="#FFFFFF" stroke-width="4"/>
                <path d="M40 45h20M40 55h20" stroke="#FFFFFF" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'red-wine',
            title: '红酒',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10l5 10c5 5 5 10 0 15c-5 5-15 5-20 0c-5-5-5-10 0-15l5-10z" fill="#E57373" stroke="#E53935" stroke-width="2"/>
                <path d="M50 55v15M45 70h10" stroke="#E53935" stroke-width="2"/>
                <path d="M45 40h10M45 45h10" stroke="#EF9A9A" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'white-wine',
            title: '白酒',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20l-5 20c0 5-2 10-5 10s-5-5-5-10L40 30z" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="2"/>
                <path d="M45 35h10M45 45h10" stroke="#E0E0E0" stroke-width="1"/>
                <path d="M47 60v10M43 70h14" stroke="#9E9E9E" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'cocktail',
            title: '鸡尾酒',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-15 30h-0.1L35 30z" fill="#F8BBD0" stroke="#E91E63" stroke-width="2"/>
                <path d="M50 60v10M45 70h10" stroke="#E91E63" stroke-width="2"/>
                <circle cx="45" cy="40" r="2" fill="#FFFFFF"/>
                <path d="M55 35l-5 5" stroke="#FFFFFF" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'milk-tea',
            title: '奶茶',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v40c0 5-7 10-15 10s-15-5-15-10V30z" fill="#D7CCC8" stroke="#795548" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#A1887F" stroke-width="1"/>
                <circle cx="45" cy="50" r="2" fill="#3E2723"/>
                <circle cx="50" cy="45" r="2" fill="#3E2723"/>
            </svg>`
        },
        {
            id: 'smoothie',
            title: '果昔',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-5 40c0 5-5 10-10 10s-10-5-10-10L35 30z" fill="#F8BBD0" stroke="#E91E63" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#F48FB1" stroke-width="1"/>
                <path d="M45 25l20 0" stroke="#E91E63" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'soup',
            title: '汤',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v10c0 10-10 20-20 20s-20-10-20-20V40z" fill="#FFE0B2" stroke="#FF9800" stroke-width="2"/>
                <path d="M35 45c0 0 5 5 15 5s15-5 15-5" fill="none" stroke="#FF9800" stroke-width="1.5"/>
                <path d="M40 50c0 0 2.5 2.5 10 2.5s10-2.5 10-2.5" stroke="#FFB74D" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'energy-drink',
            title: '能量饮料',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v40c0 5-5 10-10 10s-10-5-10-10V30z" fill="#FFF176" stroke="#FBC02D" stroke-width="2"/>
                <path d="M45 35l10 10M45 45l10-10" stroke="#F57F17" stroke-width="1.5"/>
                <path d="M40 35c0 0 5-2 10-2s10 2 10 2" fill="none" stroke="#FBC02D" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'sports-drink',
            title: '运动饮料',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-5 40c0 5-5 10-10 10s-10-5-10-10L35 30z" fill="#B2EBF2" stroke="#00BCD4" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#80DEEA" stroke-width="1"/>
                <path d="M45 25l20 0" stroke="#00BCD4" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'vegetable-juice',
            title: '蔬果汁',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30l-5 40c0 5-5 10-10 10s-10-5-10-10L35 30z" fill="#81C784" stroke="#4CAF50" stroke-width="2"/>
                <path d="M40 35h20M40 45h20M40 55h20" stroke="#A5D6A7" stroke-width="1"/>
                <path d="M45 25l20 0" stroke="#4CAF50" stroke-width="2"/>
            </svg>`
        }
    ],
    
    // 获取所有饮品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有饮品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个饮品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加饮品图标');
        }
    }
};

// 页面加载时自动将饮品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    FoodDrinksIcons.addToGlobalIconSet();
});