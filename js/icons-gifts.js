/**
 * 礼品图标集
 * 遵循彩色简约线条风格
 */

const GiftIcons = {
    // 礼品图标集合
    icons: [
        {
            id: 'birthday-gift',
            title: '生日礼物',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#F8BBD0" stroke="#C2185B" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#EC407A" stroke="#C2185B" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#C2185B" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#F06292" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#F06292" stroke="#C2185B" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 25c0 0 2.5-5 7.5-5" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50v15M65 50v15" stroke="#C2185B" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M35 73l5-3M65 73l-5-3" stroke="#C2185B" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'wedding-gift',
            title: '结婚礼物',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#29B6F6" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="40" cy="25" r="5" fill="none" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="60" cy="25" r="5" fill="none" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M45 25h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50v15M65 50v15" stroke="#0288D1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'valentines-gift',
            title: '情人节礼物',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#FFEBEE" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#EF5350" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#EF9A9A" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#EF9A9A" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#EF5350" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 30c0 0-5-7 0-7s5 5 5 5 0-5 5-5 0 7 0 7" fill="#EF5350" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 50v15M65 50v15" stroke="#C62828" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'christmas-gift',
            title: '圣诞礼物',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#4CAF50" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#66BB6A" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#66BB6A" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 15l-5 10h10l-5-10z" fill="#F44336" stroke="#C62828" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 50v15M65 50v15" stroke="#2E7D32" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'new-year-gift',
            title: '新年礼物',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#FFECB3" stroke="#FF8F00" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#FFB300" stroke="#FF8F00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#FF8F00" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#FFCC80" stroke="#FF8F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#FFCC80" stroke="#FF8F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 22l5 3M40 15l-2 5M50 15v5M60 15l2 5M65 22l-5 3" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 25c0 0 0-5 5-5s-5-5-5-5-0 5-5 5 5 5 5 5z" fill="#FFCC80" stroke="#FF8F00" stroke-width="1" stroke-linejoin="round"/>
                <path d="M35 50v15M65 50v15" stroke="#FF8F00" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'memorial-gift',
            title: '纪念礼品',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#D1C4E9" stroke="#4527A0" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#7E57C2" stroke="#4527A0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#9575CD" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#9575CD" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 22.5l5 2.5l-5 2.5M60 22.5l-5 2.5l5 2.5" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42.5 25h15" stroke="#4527A0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50v15M65 50v15" stroke="#4527A0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'gift-card',
            title: '礼品卡',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="3" fill="#E8EAF6" stroke="#3949AB" stroke-width="2"/>
                <path d="M25 45h50M25 55h50" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 42.5v-5h10v5M35 62.5v-5h10v5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M65 42c0 0-3-4-8-4s-8 4-8 4M65 58c0 0-3 4-8 4s-8-4-8-4" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M55 50c3-3 8-3 8 0s-8 8-8 8 0-8-8-8 5-3 8 0z" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 40v20M70 40v20" stroke="#3949AB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'gift-box',
            title: '礼盒',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="40" rx="2" fill="#80DEEA" stroke="#00838F" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="35" width="40" height="10" fill="#26C6DA" stroke="#00838F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 30v50" stroke="#00838F" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v-5c0-5 10-5 10-5s10 0 10 5v5" stroke="#00838F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 45v25M65 45v25" stroke="#00838F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M42 50c0 0 4-2 8-2s8 2 8 2M42 60c0 0 4-2 8-2s8 2 8 2" stroke="#4DD0E1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35c0 0 5-8 10-8s10 8 10 8" stroke="#00ACC1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'gift',
            title: '礼品',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#B39DDB" stroke="#4527A0" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#7E57C2" stroke="#4527A0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#4527A0" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#9575CD" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#9575CD" stroke="#4527A0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50v15M65 50v15" stroke="#4527A0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'gift-present',
            title: '礼物',
            category: 'gifts',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#FFCC80" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="40" width="40" height="5" fill="#FF9800" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 38v35" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-5 5-10 10-10 5 0 0 10 0 10H40z" fill="#FFA726" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 35c0-5-5-10-10-10-5 0 0 10 0 10h10z" fill="#FFA726" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42.5 50h15M42.5 55h15M42.5 60h15" stroke="#FFA726" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20c0 0 0 5 5 5s5-5 5-5-5-3-5 0 0 3 5 0" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 50v15M65 50v15" stroke="#E65100" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M35 73l5-3M65 73l-5-3" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有礼品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有礼品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个礼品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加礼品图标');
        }
    }
};

// 页面加载时自动将礼品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    GiftIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GiftIcons;
}
