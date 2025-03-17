/**
 * 食品图标集（主食类-第二部分）
 * 遵循彩色简约线条风格
 */

const FoodIconsPart2 = {
    // 主食图标集合（第二部分）
    icons: [
        {
            id: 'cereal',
            title: '麦片',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0 0 10-5 20-5s20 5 20 5v20c0 5-10 10-20 10s-20-5-20-10V40z" fill="#FFF8E1" stroke="#FFB74D" stroke-width="2"/>
                <path d="M35 45c0 0 5-2 15-2s15 2 15 2" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M40 50l5-2M50 48l5-2M60 50l5-2" stroke="#FFE0B2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 55c0 0 5-2 15-2s15 2 15 2" fill="none" stroke="#FFB74D" stroke-width="1.5"/>
                <ellipse cx="50" cy="60" rx="20" ry="5" fill="#FFE0B2" stroke="#FFB74D" stroke-width="1.5"/>
                <path d="M40 40c0 0 3-8 10-8s10 8 10 8" stroke="#FFB74D" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'potato',
            title: '土豆',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-10 7-15 15-15s15 5 15 15c0 10-7 15-15 15s-15-5-15-15z" fill="#FFE0B2" stroke="#FFA726" stroke-width="2"/>
                <path d="M40 40c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#FFA726" stroke-width="1.5"/>
                <circle cx="45" cy="43" r="2" fill="#8D6E63"/>
                <circle cx="55" cy="43" r="2" fill="#8D6E63"/>
                <circle cx="50" cy="48" r="2" fill="#8D6E63"/>
                <path d="M40 45c0 0 5 2 10 2s10-2 10-2" stroke="#FFA726" stroke-width="1" fill="none"/>
                <path d="M40 50c0 0 5 2 10 2s10-2 10-2" stroke="#FFA726" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'corn',
            title: '玉米',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30l20 0l5 40l-15 10l-15-10z" fill="#FFF176" stroke="#FDD835" stroke-width="2"/>
                <path d="M45 35v30M55 35v30" stroke="#FDD835" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M40 40h20M40 50h20M40 60h20" stroke="#FDD835" stroke-width="1"/>
                <circle cx="45" cy="40" r="2" fill="#FFE082"/>
                <circle cx="55" cy="40" r="2" fill="#FFE082"/>
                <circle cx="45" cy="50" r="2" fill="#FFE082"/>
                <circle cx="55" cy="50" r="2" fill="#FFE082"/>
                <path d="M45 30c0 0-5-5 0-10s10 0 10 0" stroke="#4CAF50" stroke-width="2" fill="none"/>
            </svg>`
        },
        {
            id: 'quinoa',
            title: '藜麦',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-10 10-15 20-15s20 5 20 15v10c0 5-10 10-20 10s-20-5-20-10V45z" fill="#FFECB3" stroke="#FFA726" stroke-width="2"/>
                <path d="M35 50l3-3M45 50l3-3M55 50l3-3M65 50l3-3" stroke="#FFE0B2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="40" cy="45" r="2" fill="#FFE0B2"/>
                <circle cx="50" cy="45" r="2" fill="#FFE0B2"/>
                <circle cx="60" cy="45" r="2" fill="#FFE0B2"/>
                <path d="M35 55c0 0 5 2 15 2s15-2 15-2" stroke="#FFA726" stroke-width="1" fill="none"/>
                <ellipse cx="50" cy="65" rx="20" ry="5" fill="#FFE0B2" stroke="#FFA726" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'pasta',
            title: '意大利面',
            category: 'food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-10 10-15 20-15s20 5 20 15v10c0 5-10 10-20 10s-20-5-20-10V45z" fill="#FFF8E1" stroke="#FFB74D" stroke-width="2"/>
                <path d="M35 50c0 0 5-15 15-15s15 15 15 15" stroke="#FFE0B2" stroke-width="2" fill="none"/>
                <path d="M40 50c0 0 3-10 10-10s10 10 10 10" stroke="#FFE0B2" stroke-width="2" fill="none"/>
                <path d="M45 50c0 0 2-5 5-5s5 5 5 5" stroke="#FFE0B2" stroke-width="2" fill="none"/>
                <path d="M35 55c0 0 5 2 15 2s15-2 15-2" stroke="#FFB74D" stroke-width="1" fill="none"/>
                <ellipse cx="50" cy="65" rx="20" ry="5" fill="#FFE0B2" stroke="#FFB74D" stroke-width="1.5"/>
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
    FoodIconsPart2.addToGlobalIconSet();
});