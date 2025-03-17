/**
 * 食品图标集（零食糕点类）
 * 遵循彩色简约线条风格
 */

const FoodSnacksIcons = {
    // 零食糕点图标集合
    icons: [
        {
            id: 'chips',
            title: '薯片',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-5 5-10 15-10s15 5 15 10-5 15-15 15-15-10-15-15z" fill="#FFE0B2" stroke="#FFB74D" stroke-width="2"/>
                <path d="M40 45c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M45 50h10M45 40h10" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 43c0 0 5 2 10 2s10-2 10-2" stroke="#FFB74D" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'cookie',
            title: '饼干',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#FFE0B2" stroke="#FFB74D" stroke-width="2"/>
                <circle cx="45" cy="45" r="2" fill="#795548"/>
                <circle cx="55" cy="45" r="2" fill="#795548"/>
                <circle cx="50" cy="55" r="2" fill="#795548"/>
                <path d="M45 50h10" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'chocolate',
            title: '巧克力',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v20H35z" fill="#795548" stroke="#5D4037" stroke-width="2"/>
                <path d="M40 40v20M50 40v20M60 40v20" stroke="#5D4037" stroke-width="1"/>
                <path d="M35 45h30M35 55h30" stroke="#5D4037" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'candy',
            title: '糖果',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 45c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#E91E63" stroke="#C2185B" stroke-width="2"/>
                <path d="M35 45h30" stroke="#FFFFFF" stroke-width="2"/>
                <path d="M45 40h10M45 50h10" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'nuts',
            title: '坚果',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 45c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#8D6E63" stroke="#5D4037" stroke-width="2"/>
                <path d="M45 45c0 0 2.5-2.5 5-2.5s5 2.5 5 2.5" fill="none" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M45 42h10M45 48h10" stroke="#795548" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dried-fruit',
            title: '果干',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 45c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" fill="#FF9800" stroke="#F57C00" stroke-width="2"/>
                <path d="M45 45c0 0 2.5-2.5 5-2.5s5 2.5 5 2.5" fill="none" stroke="#F57C00" stroke-width="1.5"/>
                <path d="M45 42h10M45 48h10" stroke="#FFB74D" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cake',
            title: '蛋糕',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45h40v15c0 5-10 10-20 10s-20-5-20-10V45z" fill="#FFCDD2" stroke="#F44336" stroke-width="2"/>
                <path d="M35 45c0 0 5-5 15-5s15 5 15 5" fill="none" stroke="#F44336" stroke-width="1.5"/>
                <path d="M35 50h30M35 55h30" stroke="#FFEBEE" stroke-width="1"/>
                <circle cx="40" cy="48" r="1" fill="#F44336"/>
                <circle cx="50" cy="48" r="1" fill="#F44336"/>
                <circle cx="60" cy="48" r="1" fill="#F44336"/>
            </svg>`
        },
        {
            id: 'ice-cream',
            title: '冰淇淋',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30l10 0l5 20l-10 10l-10-10z" fill="#FFE0B2" stroke="#FFB74D" stroke-width="2"/>
                <path d="M45 35h10M45 45h10" stroke="#FFB74D" stroke-width="1"/>
                <path d="M50 30c0-5 0-10 10-10s10 5 0 10s-10 5-10 0z" fill="#F8BBD0" stroke="#E91E63" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'popcorn',
            title: '爆米花',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l30 0l5 20l-20 5l-20-5z" fill="#FFECB3" stroke="#FFB74D" stroke-width="2"/>
                <circle cx="40" cy="45" r="3" fill="#FFFFFF" stroke="#FFB74D" stroke-width="1"/>
                <circle cx="50" cy="45" r="3" fill="#FFFFFF" stroke="#FFB74D" stroke-width="1"/>
                <circle cx="60" cy="45" r="3" fill="#FFFFFF" stroke="#FFB74D" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'cracker',
            title: '面包干',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" fill="#FFE0B2" stroke="#FFB74D" stroke-width="2"/>
                <path d="M40 40v20M50 40v20M60 40v20" stroke="#FFB74D" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M35 45h30M35 55h30" stroke="#FFB74D" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'wafer',
            title: '威化饼',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" fill="#FFE0B2" stroke="#FFB74D" stroke-width="2"/>
                <path d="M35 45h30M35 50h30M35 55h30" stroke="#FFB74D" stroke-width="1"/>
                <path d="M40 40v20M50 40v20M60 40v20" stroke="#FFB74D" stroke-width="1" stroke-dasharray="2,2"/>
            </svg>`
        },
        {
            id: 'pudding',
            title: '布丁',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-5 7-10 15-10s15 5 15 10-7 10-15 10-15-5-15-10z" fill="#FFE082" stroke="#FFB300" stroke-width="2"/>
                <path d="M40 45c0 0 5-2 10-2s10 2 10 2" fill="none" stroke="#FFB300" stroke-width="1.5"/>
                <path d="M45 48c0 0 2.5 1 5 1s5-1 5-1" stroke="#FFB300" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'jelly',
            title: '果冻',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-5 7-10 15-10s15 5 15 10-7 10-15 10-15-5-15-10z" fill="#F8BBD0" stroke="#E91E63" stroke-width="2"/>
                <path d="M40 45c0 0 5-2 10-2s10 2 10 2" fill="none" stroke="#E91E63" stroke-width="1.5"/>
                <path d="M45 48c0 0 2.5 1 5 1s5-1 5-1" stroke="#E91E63" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'sunflower-seeds',
            title: '瓜子',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 40l10-5l5 10l-10 5z" fill="#8D6E63" stroke="#5D4037" stroke-width="2"/>
                <path d="M45 40l10 5M50 35l5 10" stroke="#5D4037" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'gum',
            title: '口香糖',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="40" width="20" height="10" fill="#E1BEE7" stroke="#9C27B0" stroke-width="2"/>
                <path d="M45 40v10M55 40v10" stroke="#9C27B0" stroke-width="1"/>
                <path d="M40 45h20" stroke="#9C27B0" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'lollipop',
            title: '棒棒糖',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="40" r="10" fill="#F8BBD0" stroke="#E91E63" stroke-width="2"/>
                <path d="M50 50v20" stroke="#BDBDBD" stroke-width="2"/>
                <path d="M45 35l10 10M45 45l10-10" stroke="#E91E63" stroke-width="1"/>
            </svg>`
        }
    ],
    
    // 获取所有零食图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有零食图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个零食图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加零食图标');
        }
    }
};

// 页面加载时自动将零食图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    FoodSnacksIcons.addToGlobalIconSet();
});