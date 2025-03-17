/**
 * 食品图标集（蔬菜水果类）
 * 遵循彩色简约线条风格
 */

const FoodVegetablesIcons = {
    // 蔬菜水果图标集合
    icons: [
        {
            id: 'apple',
            title: '苹果',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 30c-10 0-15 5-15 10s5 5 15 5 15 0 15-5-5-10-15-10z" fill="#4CAF50" stroke="#2E7D32" stroke-width="2"/>
                <path d="M35 40c0 15 5 25 15 25s15-10 15-25c0-5-5-10-15-10s-15 5-15 10z" fill="#F44336" stroke="#D32F2F" stroke-width="2"/>
                <path d="M40 45c0 0 5 5 10 5s10-5 10-5" fill="none" stroke="#D32F2F" stroke-width="1.5"/>
                <path d="M45 55c0 0 2.5 2.5 5 2.5s5-2.5 5-2.5" stroke="#D32F2F" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'banana',
            title: '香蕉',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 30c-10-5-20 0-25 10s-5 20 0 25 15 0 20-10 15-20 5-25z" fill="#FFEB3B" stroke="#FBC02D" stroke-width="2"/>
                <path d="M55 35c-5-2.5-10 0-12.5 5s-2.5 10 0 12.5 7.5 0 10-5 7.5-10 2.5-12.5z" fill="none" stroke="#FBC02D" stroke-width="1.5"/>
                <path d="M45 45c0 0 2.5 2.5 5 2.5s5-2.5 5-2.5" stroke="#FBC02D" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'orange',
            title: '橙子',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#FF9800" stroke="#F57C00" stroke-width="2"/>
                <path d="M50 30v-5" stroke="#4CAF50" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45l20 10M40 55l20-10" stroke="#F57C00" stroke-width="1.5" fill="none"/>
                <path d="M35 50h30M50 35v30" stroke="#F57C00" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'strawberry',
            title: '草莓',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 30c-10 0-15 5-15 10s5 15 15 15 15-10 15-15-5-10-15-10z" fill="#E91E63" stroke="#C2185B" stroke-width="2"/>
                <path d="M45 25l5-5 5 5" stroke="#4CAF50" stroke-width="2" fill="none"/>
                <circle cx="45" cy="40" r="2" fill="#FFEB3B"/>
                <circle cx="55" cy="40" r="2" fill="#FFEB3B"/>
                <circle cx="50" cy="45" r="2" fill="#FFEB3B"/>
            </svg>`
        },
        {
            id: 'watermelon',
            title: '西瓜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0-15 10-25 20-25s20 10 20 25-10 25-20 25-20-10-20-25z" fill="#4CAF50" stroke="#388E3C" stroke-width="2"/>
                <path d="M35 50c0-12.5 7.5-20 15-20s15 7.5 15 20-7.5 20-15 20-15-7.5-15-20z" fill="#E91E63" stroke="#C2185B" stroke-width="2"/>
                <circle cx="45" cy="45" r="2" fill="#212121"/>
                <circle cx="55" cy="45" r="2" fill="#212121"/>
                <circle cx="50" cy="55" r="2" fill="#212121"/>
            </svg>`
        },
        {
            id: 'grape',
            title: '葡萄',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="45" cy="40" r="5" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2"/>
                <circle cx="55" cy="40" r="5" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2"/>
                <circle cx="50" cy="48" r="5" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2"/>
                <circle cx="40" cy="48" r="5" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2"/>
                <circle cx="60" cy="48" r="5" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2"/>
                <path d="M50 30c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
            </svg>`
        },
        {
            id: 'mango',
            title: '芒果',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35c0-5 5-10 10-10s10 5 10 10-5 20-10 20-10-15-10-20z" fill="#FFC107" stroke="#FFA000" stroke-width="2"/>
                <path d="M45 40c0 0 2.5 5 5 5s5-5 5-5" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M50 25v-5" stroke="#4CAF50" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'tomato',
            title: '西红柿',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#F44336" stroke="#D32F2F" stroke-width="2"/>
                <path d="M50 35c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
                <path d="M45 45c0 0 2.5 2.5 5 2.5s5-2.5 5-2.5" stroke="#D32F2F" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'cucumber',
            title: '黄瓜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-5 5-10 20-10s20 5 20 10v10c0 5-5 10-20 10s-20-5-20-10V45z" fill="#4CAF50" stroke="#388E3C" stroke-width="2"/>
                <path d="M35 50h30M40 45h20M40 55h20" stroke="#81C784" stroke-width="1"/>
                <path d="M45 40v20M55 40v20" stroke="#81C784" stroke-width="1" stroke-dasharray="2,2"/>
            </svg>`
        },
        {
            id: 'carrot',
            title: '胡萝卜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30l10 0l5 30l-10 10l-10-10z" fill="#FF5722" stroke="#E64A19" stroke-width="2"/>
                <path d="M45 35h10M45 45h10M45 55h10" stroke="#FF8A65" stroke-width="1"/>
                <path d="M45 30c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
            </svg>`
        },
        {
            id: 'cabbage',
            title: '白菜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-10 7-15 15-15s15 5 15 15c0 10-7 15-15 15s-15-5-15-15z" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="2"/>
                <path d="M40 45c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#9E9E9E" stroke-width="1.5"/>
                <path d="M45 50h10M45 40h10" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'greens',
            title: '青菜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 45c0-10 5-15 10-15s10 5 10 15-5 15-10 15-10-5-10-15z" fill="#4CAF50" stroke="#388E3C" stroke-width="2"/>
                <path d="M45 45c0 0 2.5-5 5-5s5 5 5 5" fill="none" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M45 50h10M45 40h10" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'eggplant',
            title: '茄子',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40c0-5 5-10 10-10s10 5 10 10-5 20-10 20-10-15-10-20z" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2"/>
                <path d="M45 45c0 0 2.5 5 5 5s5-5 5-5" fill="none" stroke="#7B1FA2" stroke-width="1.5"/>
                <path d="M50 30c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
            </svg>`
        },
        {
            id: 'onion',
            title: '洋葱',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50c0-10 7-15 15-15s15 5 15 15-7 15-15 15-15-5-15-15z" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="2"/>
                <path d="M40 50c0-7.5 5-10 10-10s10 2.5 10 10-5 10-10 10-10-2.5-10-10z" fill="none" stroke="#9E9E9E" stroke-width="1.5"/>
                <path d="M45 50c0-5 2.5-7.5 5-7.5s5 2.5 5 7.5-2.5 7.5-5 7.5-5-2.5-5-7.5z" fill="none" stroke="#9E9E9E" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'pumpkin',
            title: '南瓜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-10 7-15 15-15s15 5 15 15c0 10-7 15-15 15s-15-5-15-15z" fill="#FF9800" stroke="#F57C00" stroke-width="2"/>
                <path d="M40 45c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#F57C00" stroke-width="1.5"/>
                <path d="M45 50h10M45 40h10" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
            </svg>`
        },
        {
            id: 'chili',
            title: '辣椒',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30l10 0l5 30l-10 10l-10-10z" fill="#F44336" stroke="#D32F2F" stroke-width="2"/>
                <path d="M45 35h10M45 45h10M45 55h10" stroke="#FF8A65" stroke-width="1"/>
                <path d="M50 30c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
            </svg>`
        },
        {
            id: 'broccoli',
            title: '花椰菜',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-10 7-15 15-15s15 5 15 15c0 10-7 15-15 15s-15-5-15-15z" fill="#4CAF50" stroke="#388E3C" stroke-width="2"/>
                <circle cx="45" cy="40" r="3" fill="#81C784"/>
                <circle cx="55" cy="40" r="3" fill="#81C784"/>
                <circle cx="50" cy="35" r="3" fill="#81C784"/>
                <path d="M50 60v10" stroke="#388E3C" stroke-width="2"/>
            </svg>`
        }
    ],
    
    // 获取所有蔬菜水果图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有蔬菜水果图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个蔬菜水果图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加蔬菜水果图标');
        }
    }
};

// 页面加载时自动将蔬菜水果图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    FoodVegetablesIcons.addToGlobalIconSet();
});