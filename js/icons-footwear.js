/**
 * 鞋类图标集（第一部分）
 * 遵循彩色简约线条风格
 */

const FootwearIcons = {
    // 鞋类图标集合
    icons: [
        {
            id: 'sneakers',
            title: '运动鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 60c0 0 0-5 5-5h15l5-10c0 0 10-5 15 0s10 15 10 15h10c5 0 5 5 5 5v5c0 0 0 5-5 5H30c-5 0-5-5-5-5V60z" fill="#E3F2FD" stroke="#1976D2" stroke-width="2"/>
                <path d="M60 45c0 0-5 15-15 15H30" stroke="#1976D2" stroke-width="1.5" fill="none"/>
                <path d="M25 65h50" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M40 55h10M55 55h5M65 55h5" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 60c0 0 5-10 10-10s10 5 10 5" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
                <path d="M70 60c0 0 5 0 5-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="38" cy="58" r="2" fill="none" stroke="#64B5F6" stroke-width="1"/>
                <circle cx="58" cy="58" r="2" fill="none" stroke="#64B5F6" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'leather-shoes',
            title: '皮鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 60c0 0 0-5 5-5h20l5-5c0 0 5-5 10 0s10 10 10 10h10c5 0 5 5 5 5v5c0 0 0 5-5 5H30c-5 0-5-5-5-5V60z" fill="#795548" stroke="#5D4037" stroke-width="2"/>
                <path d="M25 65h50" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M30 55c0 0 15 0 20 5" stroke="#8D6E63" stroke-width="1.5" fill="none"/>
                <path d="M50 55l10-5" stroke="#5D4037" stroke-width="1.5" fill="none"/>
                <path d="M65 55h15" stroke="#8D6E63" stroke-width="1.5"/>
                <path d="M40 60c0 0 5-5 10-5s10 5 10 5" stroke="#8D6E63" stroke-width="1" fill="none"/>
                <path d="M30 60h10M65 60h10" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
                <path d="M75 60c0-2.5 2.5-5 5-5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'high-heels',
            title: '高跟鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60c0 0 0-5 5-5h15l5-5c0 0 5-5 10 0s10 10 10 10h5c5 0 5 5 5 5v5c0 0 0 5-5 5H35c-5 0-5-5-5-5V60z" fill="#F8BBD0" stroke="#E91E63" stroke-width="2"/>
                <path d="M30 70v-5c0 0 0-15 10-30l20 25h15" fill="none" stroke="#E91E63" stroke-width="1.5"/>
                <path d="M40 35l15 20" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 65h50" stroke="#E91E63" stroke-width="1.5"/>
                <path d="M40 60c0 0 5-5 10-5s10 5 10 5" stroke="#F06292" stroke-width="1" fill="none"/>
                <path d="M60 55c0 0 5 5 10 5" stroke="#F06292" stroke-width="1.5" fill="none"/>
                <circle cx="35" cy="62" r="1.5" fill="#F48FB1"/>
            </svg>`
        },
        {
            id: 'boots',
            title: '靴子',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h20v25c0 0 0 5 10 5h10c5 0 5 5 5 5v5c0 0 0 5-5 5H35c-5 0-5-5-5-5V35z" fill="#795548" stroke="#5D4037" stroke-width="2"/>
                <path d="M30 50h20M30 65h45" stroke="#5D4037" stroke-width="1.5"/>
                <path d="M35 35v35M45 35v35" stroke="#5D4037" stroke-width="1"/>
                <path d="M50 60c0 0 5 0 10-5" stroke="#8D6E63" stroke-width="1.5" fill="none"/>
                <path d="M70 60c0 0 5 0 5 5" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40h15M35 45h15" stroke="#A1887F" stroke-width="1"/>
                <path d="M50 50c0 0 0 10 10 10" stroke="#8D6E63" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'slippers',
            title: '拖鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 55c0 0 0-5 5-5h15c5 0 10 5 10 5h20c5 0 5 5 5 5v5c0 0 0 5-5 5H35c-5 0-5-5-5-5V55z" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                <path d="M30 60h50" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M35 55h25" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 55h15" stroke="#FFB74D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55c0 0 5-15 15 0" stroke="#FFA000" stroke-width="1.5" fill="none"/>
                <path d="M60 50v5" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 60c0 0 5-2 10 0" stroke="#FFB74D" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'sandals',
            title: '凉鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60c0 0 0-5 5-5h10c5 0 5 5 10 5h15c5 0 5 5 5 5v5c0 0 0 5-5 5H35c-5 0-5-5-5-5V60z" fill="#FFCCBC" stroke="#FF5722" stroke-width="2"/>
                <path d="M30 65h50" stroke="#FF5722" stroke-width="1.5"/>
                <path d="M40 55c0 0 0-10 5-10s5 10 5 10" stroke="#FF5722" stroke-width="1.5" fill="none"/>
                <path d="M55 55c0 0 0-15 5-15s5 15 5 15" stroke="#FF5722" stroke-width="1.5" fill="none"/>
                <path d="M45 45h15" stroke="#FF8A65" stroke-width="1.5"/>
                <path d="M40 60c0-5 5-5 5-5s5 0 5 5" stroke="#FF8A65" stroke-width="1" fill="none"/>
                <path d="M55 60c0-5 5-5 5-5s5 0 5 5" stroke="#FF8A65" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'canvas-shoes',
            title: '帆布鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 60c0 0 0-5 5-5h15l5-10c0 0 10-5 15 0s10 15 10 15h10c5 0 5 5 5 5v5c0 0 0 5-5 5H30c-5 0-5-5-5-5V60z" fill="#FFFFFF" stroke="#546E7A" stroke-width="2"/>
                <path d="M60 45c0 0-5 15-15 15H30" stroke="#546E7A" stroke-width="1.5" fill="none"/>
                <path d="M25 65h50" stroke="#546E7A" stroke-width="1.5"/>
                <path d="M40 55h5M50 55h5M60 55h5M70 55h5" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <circle cx="45" cy="50" r="2" fill="#CFD8DC" stroke="#546E7A" stroke-width="1"/>
                <circle cx="55" cy="50" r="2" fill="#CFD8DC" stroke="#546E7A" stroke-width="1"/>
                <circle cx="65" cy="55" r="2" fill="#CFD8DC" stroke="#546E7A" stroke-width="1"/>
                <path d="M42 58l16-16" stroke="#90A4AE" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'casual-shoes',
            title: '休闲鞋',
            category: 'footwear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60c0 0 0-5 5-5h15l5-5c0 0 5-5 10 0s10 10 10 10h10c5 0 5 5 5 5v5c0 0 0 5-5 5H35c-5 0-5-5-5-5V60z" fill="#90CAF9" stroke="#1976D2" stroke-width="2"/>
                <path d="M30 65h50" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M50 55l15 5" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
                <path d="M45 60c0 0 5-5 10-5s10 5 10 5" stroke="#64B5F6" stroke-width="1" fill="none"/>
                <path d="M35 60h10M65 60h10" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 55h15" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M75 60c0-2.5 2.5-5 5-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="50" y="57" width="10" height="3" rx="1.5" fill="#BBDEFB" stroke="#1976D2" stroke-width="1"/>
            </svg>`
        }
    ],
    
    // 获取所有鞋类图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有鞋类图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个鞋类图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加鞋类图标');
        }
    }
};

// 页面加载时自动将鞋类图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    FootwearIcons.addToGlobalIconSet();
});
