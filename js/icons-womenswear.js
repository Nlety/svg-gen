/**
 * 女装图标集 (优化版)
 * 遵循彩色简约线条风格，减少繁杂线条
 */

const WomenswearIcons = {
    // 女装图标集合
    icons: [
        {
            id: 'dress',
            title: '连衣裙',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 25c0 0 0-5 5-5h20c5 0 5 5 5 5v5l10 10v45c0 0-5 5-25 5s-25-5-25-5V40l10-10V25z" fill="#FF9CAE" stroke="#E91E63" stroke-width="2"/>
                <path d="M35 25c0 0 5 5 15 5s15-5 15-5" fill="none" stroke="#E91E63" stroke-width="1.5"/>
                <path d="M35 40l-5 40M65 40l5 40" stroke="#E91E63" stroke-width="1.5"/>
                <path d="M37 25v-5M63 25v-5" stroke="#E91E63" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'skirt',
            title: '半身裙',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v40c0 0-5 5-20 5s-20-5-20-5V40z" fill="#B39DDB" stroke="#7E57C2" stroke-width="2"/>
                <path d="M30 40c0 0 10-5 20-5s20 5 20 5" fill="none" stroke="#7E57C2" stroke-width="2"/>
                <path d="M30 60c0 0 10 5 20 5s20-5 20-5" stroke="#9575CD" stroke-width="1.5"/>
                <path d="M45 35c0 0 0-5 5-5s5 5 5 5" fill="none" stroke="#7E57C2" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'blouse',
            title: '女式衬衫',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30l5-10h30l5 10-5 45H35l-5-45z" fill="#81D4FA" stroke="#0288D1" stroke-width="2"/>
                <path d="M35 20c0 0 5 10 15 10s15-10 15-10" fill="none" stroke="#0288D1" stroke-width="2"/>
                <path d="M35 20l-5-5h40l-5 5" fill="none" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M50 30v15" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M45 40h10" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30l-3 45M65 30l3 45" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="50" cy="35" r="2" fill="#29B6F6"/>
            </svg>`
        },
        {
            id: 'womens-tshirt',
            title: '女士T恤',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35l5-15h30l5 15-5 40H35l-5-40z" fill="#A5D6A7" stroke="#388E3C" stroke-width="2"/>
                <path d="M35 20l5-5h20l5 5" fill="none" stroke="#388E3C" stroke-width="2"/>
                <path d="M35 20c0 0 5 10 15 10s15-10 15-10" fill="none" stroke="#388E3C" stroke-width="2"/>
                <path d="M35 35l-3 40M65 35l3 40" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M40 45h20" stroke="#4CAF50" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'womens-pants',
            title: '女士裤子',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 25h30v10l5 50H55l-5-40-5 40H30l5-50V25z" fill="#FFCC80" stroke="#F57C00" stroke-width="2"/>
                <path d="M35 25c0 0 10 5 15 5s15-5 15-5" fill="none" stroke="#F57C00" stroke-width="1.5"/>
                <path d="M42 85l-2-10M58 85l2-10" stroke="#F57C00" stroke-width="1.5"/>
                <path d="M40 35h20" stroke="#FFA726" stroke-width="1.5"/>
                <path d="M35 30l-3-5M65 30l3-5" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'leggings',
            title: '打底裤',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 25h30v10l5 50H55l-5-40-5 40H30l5-50V25z" fill="#212121" stroke="#424242" stroke-width="2"/>
                <path d="M35 25c0 0 10 5 15 5s15-5 15-5" fill="none" stroke="#424242" stroke-width="1.5"/>
                <path d="M42 85l-2-10M58 85l2-10" stroke="#424242" stroke-width="1.5"/>
                <path d="M35 30l-3-5M65 30l3-5" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65c0 0 0 5 5 5s5-5 5-5" stroke="#616161" stroke-width="1" fill="none"/>
            </svg>`
        },
        {
            id: 'womens-coat',
            title: '女士外套',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M28 30l7-15h30l7 15-5 50H33l-5-50z" fill="#FFAB91" stroke="#FF5722" stroke-width="2"/>
                <path d="M35 15c0 0 5 15 15 15s15-15 15-15" fill="none" stroke="#FF5722" stroke-width="2"/>
                <path d="M50 30v25" stroke="#FF5722" stroke-width="1.5"/>
                <path d="M37 25l-4 55M63 25l4 55" stroke="#FF5722" stroke-width="1.5"/>
                <path d="M45 45h10" stroke="#FF8A65" stroke-width="1.5" stroke-linecap="round"/>
                <ellipse cx="50" cy="15" rx="10" ry="4" fill="#FFCCBC" stroke="#FF5722" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'womens-sweater',
            title: '女士毛衣',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30l5-15h30l5 15-5 45H35l-5-45z" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                <path d="M35 15l5-5h20l5 5" fill="none" stroke="#FFA000" stroke-width="2"/>
                <path d="M35 15c0 0 5 10 15 10s15-10 15-10" fill="none" stroke="#FFA000" stroke-width="2"/>
                <path d="M40 40c0 0 5 5 10 5s10-5 10-5" stroke="#FFB74D" stroke-width="1.5" fill="none"/>
                <path d="M38 20l-3 10M62 20l3 10" fill="none" stroke="#FFA000" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'womens-hoodie',
            title: '女士卫衣',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35l5-20h30l5 20-5 40H35l-5-40z" fill="#EF9A9A" stroke="#E57373" stroke-width="2"/>
                <path d="M35 15c0 0 5 15 15 15s15-15 15-15" fill="none" stroke="#E57373" stroke-width="2"/>
                <path d="M35 45h30" stroke="#E57373" stroke-width="1.5"/>
                <path d="M40 60h20" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 22c-2 10-5 15-10 18M60 22c2 10 5 15 10 18" stroke="#E57373" stroke-width="1.5"/>
                <ellipse cx="50" cy="20" rx="8" ry="5" fill="#FFCDD2" stroke="#E57373" stroke-width="1.5"/>
                <path d="M50 15v10" stroke="#E57373" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'crop-top',
            title: '短上衣',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35l5-15h30l5 15v20H30V35z" fill="#90CAF9" stroke="#1E88E5" stroke-width="2"/>
                <path d="M35 20l5-5h20l5 5" fill="none" stroke="#1E88E5" stroke-width="2"/>
                <path d="M35 20c0 0 5 10 15 10s15-10 15-10" fill="none" stroke="#1E88E5" stroke-width="2"/>
                <path d="M35 35l-2 20M65 35l2 20" stroke="#1E88E5" stroke-width="1.5"/>
                <path d="M38 20l-3 10M62 20l3 10" stroke="#1E88E5" stroke-width="1.5" stroke-linecap="round"/>
                <ellipse cx="50" cy="15" rx="8" ry="3" fill="#BBDEFB" stroke="#1E88E5" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'maxi-dress',
            title: '长裙',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 25c0 0 0-5 5-5h20c5 0 5 5 5 5v5l7 10v50c0 0-7 5-22 5s-22-5-22-5V40l7-10V25z" fill="#E1BEE7" stroke="#9C27B0" stroke-width="2"/>
                <path d="M35 25c0 0 5 5 15 5s15-5 15-5" fill="none" stroke="#9C27B0" stroke-width="1.5"/>
                <path d="M35 40l-7 50M65 40l7 50" stroke="#9C27B0" stroke-width="1.5"/>
                <path d="M37 25v-5M63 25v-5" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pencil-skirt',
            title: '铅笔裙',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30l3 35c0 0-3 5-18 5s-18-5-18-5l3-35z" fill="#212121" stroke="#424242" stroke-width="2"/>
                <path d="M35 40c0 0 10-5 15-5s15 5 15 5" fill="none" stroke="#424242" stroke-width="2"/>
                <path d="M36 60l-1 15M64 60l1 15" stroke="#424242" stroke-width="1.5"/>
                <path d="M36 75c0 0 6 2 14 2s14-2 14-2" stroke="#616161" stroke-width="1.5"/>
                <path d="M45 35c0 0 0-5 5-5s5 5 5 5" fill="none" stroke="#424242" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'womens-shorts',
            title: '女士短裤',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v25l-10 5 -5-20 -5 20 -10-5V35z" fill="#FFECB3" stroke="#FFC107" stroke-width="2"/>
                <path d="M35 35c0 0 10-5 15-5s15 5 15 5" fill="none" stroke="#FFC107" stroke-width="1.5"/>
                <path d="M35 45h30" stroke="#FFCA28" stroke-width="1.5"/>
                <path d="M38 55l2 5M62 55l-2 5" stroke="#FFC107" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40l-3-5M65 40l3-5" stroke="#FFC107" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30c0 0 0-5 5-5s5 5 5 5" fill="none" stroke="#FFC107" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'womens-jacket',
            title: '女士夹克',
            category: 'womenswear',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30l5-15h30l5 15-3 40H33l-3-40z" fill="#CE93D8" stroke="#9C27B0" stroke-width="2"/>
                <path d="M35 15c0 0 5 10 15 10s15-10 15-10" fill="none" stroke="#9C27B0" stroke-width="2"/>
                <path d="M38 25l-3 45M62 25l3 45" stroke="#9C27B0" stroke-width="1.5"/>
                <path d="M40 25l10 10 10-10" fill="none" stroke="#9C27B0" stroke-width="1.5"/>
                <path d="M45 40h10M45 55h10" stroke="#BA68C8" stroke-width="1.5" stroke-linecap="round"/>
                <ellipse cx="50" cy="15" rx="8" ry="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1"/>
            </svg>`
        }
    ],
    
    // 获取所有女装图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有女装图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个女装图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加女装图标');
        }
    }
};

// 页面加载时自动将女装图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    WomenswearIcons.addToGlobalIconSet();
});
