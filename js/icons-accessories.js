/**
 * 配饰图标集（第一部分）
 * 遵循彩色简约线条风格
 */

const AccessoriesIcons = {
    // 配饰图标集合
    icons: [
        {
            id: 'sunglasses',
            title: '太阳镜',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45c0-5 5-5 10-5h5c5 0 10 5 10 10s-5 10-10 10h-5c-5 0-10-5-10-10z" fill="#212121" stroke="#000000" stroke-width="1.5"/>
                <path d="M75 45c0-5-5-5-10-5h-5c-5 0-10 5-10 10s5 10 10 10h5c5 0 10-5 10-10z" fill="#212121" stroke="#000000" stroke-width="1.5"/>
                <path d="M40 40h20" stroke="#000000" stroke-width="2"/>
                <path d="M25 45h-10M75 45h10" stroke="#000000" stroke-width="1.5"/>
                <path d="M20 40c0 0-5 0-5 5s5 5 5 5M80 40c0 0 5 0 5 5s-5 5-5 5" stroke="#424242" stroke-width="1" fill="none"/>
                <path d="M35 42c0 0 4 2 5 8M65 42c0 0-4 2-5 8" stroke="#424242" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'baseball-cap',
            title: '棒球帽',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 55c0-15 10-20 20-20s20 5 20 20l10 5v5c0 0-15 5-30 5s-30-5-30-5v-5l10-5z" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
                <path d="M30 55l10-15c0 0 5-5 10-5s10 5 10 5l10 15" fill="none" stroke="#1976D2" stroke-width="2"/>
                <path d="M30 55c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M30 60c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M50 35v10M40 40l20 0" stroke="#1976D2" stroke-width="1"/>
                <path d="M70 57l10-2" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 40c0 0 5 0 10 5" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
            </svg>`
        },
        {
            id: 'scarf',
            title: '围巾',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30c0 0 5-5 10-5s10 5 10 5v15c0 0-5 5-10 5s-10-5-10-5V30z" fill="#FFCDD2" stroke="#F44336" stroke-width="2"/>
                <path d="M50 30c0 0 5-5 10-5s10 5 10 5v15c0 0-5 5-10 5s-10-5-10-5V30z" fill="#FFCDD2" stroke="#F44336" stroke-width="2"/>
                <path d="M30 35c0 0 5 5 10 5s10-5 10-5" fill="none" stroke="#F44336" stroke-width="1.5"/>
                <path d="M50 35c0 0 5 5 10 5s10-5 10-5" fill="none" stroke="#F44336" stroke-width="1.5"/>
                <path d="M30 40c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#F44336" stroke-width="1.5"/>
                <path d="M50 40c0 0 5-5 10-5s10 5 10 5" fill="none" stroke="#F44336" stroke-width="1.5"/>
                <path d="M35 25c0 0 0-5 5-5s5 5 5 5M55 25c0 0 0-5 5-5s5 5 5 5" stroke="#E57373" stroke-width="1.5" fill="none"/>
                <path d="M30 60l20 20M50 60l20-20" fill="none" stroke="#F44336" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'necklace',
            title: '项链',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35c0-5 5-10 15-10s15 5 15 10c0 10-5 25-15 25S35 45 35 35z" fill="none" stroke="#FFC107" stroke-width="2"/>
                <circle cx="50" cy="60" r="5" fill="#FFD54F" stroke="#FFC107" stroke-width="1.5"/>
                <circle cx="50" cy="60" r="2" fill="#FFECB3"/>
                <path d="M40 28c0 0 5-3 10-3s10 3 10 3" fill="none" stroke="#FFC107" stroke-width="1.5"/>
                <circle cx="39" cy="39" r="2" fill="#FFD54F" stroke="#FFC107" stroke-width="1"/>
                <circle cx="61" cy="39" r="2" fill="#FFD54F" stroke="#FFC107" stroke-width="1"/>
                <path d="M42 45c0 0 3 5 8 5s8-5 8-5" stroke="#FFC107" stroke-width="1" fill="none"/>
                <path d="M38 32c0 0 5 5 12 5s12-5 12-5" stroke="#FFC107" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'wristwatch',
            title: '手表',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#FFFFFF" stroke="#424242" stroke-width="2"/>
                <path d="M40 50h10M50 40v10" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#424242"/>
                <path d="M50 35v-10M50 65v10" stroke="#424242" stroke-width="2"/>
                <path d="M35 35h-10v30h10M65 35h10v30h-10" fill="none" stroke="#424242" stroke-width="2"/>
                <path d="M45 26h10M45 74h10" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 45v5h5" stroke="#424242" stroke-width="1"/>
                <circle cx="50" cy="50" r="18" fill="none" stroke="#424242" stroke-width="1" stroke-dasharray="1,1"/>
            </svg>`
        },
        {
            id: 'bracelet',
            title: '手链',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="20" ry="15" fill="none" stroke="#9C27B0" stroke-width="2"/>
                <path d="M30 50c0 0 10 10 20 10s20-10 20-10" fill="none" stroke="#9C27B0" stroke-width="2"/>
                <path d="M30 50c0 0 10-10 20-10s20 10 20 10" fill="none" stroke="#9C27B0" stroke-width="2"/>
                <circle cx="35" cy="50" r="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
                <circle cx="45" cy="55" r="2.5" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
                <circle cx="55" cy="55" r="2.5" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
                <circle cx="65" cy="50" r="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
                <circle cx="45" cy="45" r="2.5" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
                <circle cx="55" cy="45" r="2.5" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'earrings',
            title: '耳环',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35c0 0 0-5 5-5s5 5 5 5v5c0 0-5 10-5 15s5 5 5 5" fill="none" stroke="#FF5722" stroke-width="1.5"/>
                <path d="M65 35c0 0 0-5-5-5s-5 5-5 5v5c0 0 5 10 5 15s-5 5-5 5" fill="none" stroke="#FF5722" stroke-width="1.5"/>
                <circle cx="40" cy="60" r="4" fill="#FFAB91" stroke="#FF5722" stroke-width="1.5"/>
                <circle cx="60" cy="60" r="4" fill="#FFAB91" stroke="#FF5722" stroke-width="1.5"/>
                <circle cx="40" cy="60" r="1.5" fill="#FFCCBC"/>
                <circle cx="60" cy="60" r="1.5" fill="#FFCCBC"/>
                <path d="M35 35h-5M65 35h5" stroke="#FF5722" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ring',
            title: '戒指',
            category: 'accessories',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="15" ry="10" fill="#FFD54F" stroke="#FFA000" stroke-width="2"/>
                <ellipse cx="50" cy="50" rx="8" ry="5" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <circle cx="50" cy="45" r="4" fill="#FFECB3" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M48 44l4 2M48 46l4-2" stroke="#FFA000" stroke-width="1"/>
                <path d="M35 50c0 0 5-15 15-15s15 15 15 15" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M35 50c0 0 5 15 15 15s15-15 15-15" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M42 40c0 0 3-2 8-2s8 2 8 2" stroke="#FFB300" stroke-width="1" fill="none"/>
            </svg>`
        }
    ],
    
    // 获取所有配饰图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有配饰图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个配饰图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加配饰图标');
        }
    }
};

// 页面加载时自动将配饰图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    AccessoriesIcons.addToGlobalIconSet();
});
