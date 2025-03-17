/**
 * 厨房用品图标集
 * 遵循彩色简约线条风格
 */

const KitchenIcons = {
    // 厨房用品图标集合
    icons: [
        // 锅具类
        {
            id: 'cooking-pot',
            title: '汤锅',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v25c0 5-5 10-10 10H35c-5 0-10-5-10-10V40z" fill="#F5F5F5" stroke="#5271FF" stroke-width="2.5"/>
                <ellipse cx="50" cy="40" rx="25" ry="8" fill="#E3F2FD" stroke="#5271FF" stroke-width="2.5"/>
                <path d="M30 42v20M70 42v20" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="3,2"/>
                <path d="M25 60c0 0 10 8 25 8s25-8 25-8" fill="none" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="2,2"/>
                <path d="M35 30v10M65 30v10" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M35 25h30" stroke="#FF7D54" stroke-width="3" stroke-linecap="round"/>
                <path d="M50 35v10M40 50h20" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="3,2"/>
            </svg>`
        },
        {
            id: 'frying-pan',
            title: '平底锅',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="45" cy="50" rx="25" ry="15" fill="#F5F5F5" stroke="#5271FF" stroke-width="2.5"/>
                <ellipse cx="45" cy="50" rx="20" ry="12" fill="none" stroke="#5271FF" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M45 35v30M30 50h30" stroke="#5271FF" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M70 50l15-10" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M70 50c0 0-4-8-25-8" stroke="#5271FF" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M70 50c0 0-4 8-25 8" stroke="#5271FF" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="85" cy="40" r="4" fill="#FF7D54" stroke="#FF7D54" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'wok',
            title: '炒锅',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 50c0 0 10 25 30 25s30-25 30-25" fill="#F5F5F5" stroke="#5271FF" stroke-width="2.5"/>
                <path d="M25 50c0 0 10 20 25 20s25-20 25-20" fill="none" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="2,2"/>
                <path d="M50 35v25M30 50h40" stroke="#5271FF" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M80 50l10-10" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M90 40c0 0 0-5-5-5" stroke="#FF7D54" stroke-width="2" stroke-linecap="round"/>
                <ellipse cx="50" cy="50" rx="30" ry="6" fill="none" stroke="#5271FF" stroke-width="2"/>
                <path d="M35 60c0 0 5 5 15 5s15-5 15-5" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="2,1"/>
            </svg>`
        },
        {
            id: 'steamer',
            title: '蒸锅',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 60h50v10c0 5-5 5-5 5H30c0 0-5 0-5-5V60z" fill="#F5F5F5" stroke="#5271FF" stroke-width="2.5"/>
                <ellipse cx="50" cy="60" rx="25" ry="5" fill="#E3F2FD" stroke="#5271FF" stroke-width="2"/>
                <path d="M30 40h40v20H30z" fill="#F5F5F5" stroke="#5271FF" stroke-width="2"/>
                <path d="M30 40c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#5271FF" stroke-width="1.5"/>
                <path d="M30 50h40M30 60h40" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="2,2"/>
                <path d="M40 30c0 0 0 10 10 10s10-10 10-10" fill="none" stroke="#FF7D54" stroke-width="2.5"/>
                <path d="M35 30h30" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M40 25v5M60 25v5" stroke="#FF7D54" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pressure-cooker',
            title: '压力锅',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v30c0 5-5 5-5 5H35c0 0-5 0-5-5V40z" fill="#F5F5F5" stroke="#5271FF" stroke-width="2.5"/>
                <path d="M25 40h50" stroke="#5271FF" stroke-width="2.5" stroke-linecap="round"/>
                <ellipse cx="50" cy="40" rx="25" ry="5" fill="#E3F2FD" stroke="#5271FF" stroke-width="2"/>
                <path d="M30 50h40M30 60h40" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="2,2"/>
                <path d="M40 35v-10M60 35v-10" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <rect x="35" y="25" width="30" height="10" rx="5" fill="#BBDEFB" stroke="#5271FF" stroke-width="2"/>
                <path d="M50 25v-5" stroke="#5271FF" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="20" r="3" fill="#FF7D54" stroke="#FF7D54" stroke-width="1"/>
                <path d="M45 30h10" stroke="#5271FF" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },

        // 餐具类
        {
            id: 'dinner-set',
            title: '餐具套装',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="50" r="20" fill="#F5F5F5" stroke="#50B7C1" stroke-width="2.5"/>
                <circle cx="40" cy="50" r="15" fill="none" stroke="#50B7C1" stroke-width="1.5" stroke-dasharray="2,2"/>
                <circle cx="40" cy="50" r="10" fill="#D1F4FA" stroke="#50B7C1" stroke-width="1"/>
                <path d="M70 30v40" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M75 30v40" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M65 40c0 0 0 20 5 20s5-20 5-20" fill="none" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M72 35c0-3-2-5-2-5s-2 2-2 5c0 5 4 5 4 10s-4 5-4 10" fill="none" stroke="#50B7C1" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bowl',
            title: '碗',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 50c0 0 0 15 20 15s20-15 20-15" fill="#F5F5F5" stroke="#50B7C1" stroke-width="2.5"/>
                <path d="M30 50c0 0 10 5 20 5s20-5 20-5" fill="none" stroke="#50B7C1" stroke-width="1.5"/>
                <ellipse cx="50" cy="50" rx="20" ry="5" fill="#D1F4FA" stroke="#50B7C1" stroke-width="2"/>
                <path d="M40 45v15M60 45v15" stroke="#50B7C1" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M35 55c0 0 5 5 15 5s15-5 15-5" stroke="#50B7C1" stroke-width="1" stroke-dasharray="2,1"/>
            </svg>`
        },
        {
            id: 'cup',
            title: '杯子',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40v30c0 5 5 5 5 5h20c0 0 5 0 5-5V40z" fill="#F5F5F5" stroke="#50B7C1" stroke-width="2.5"/>
                <path d="M35 40h30" stroke="#50B7C1" stroke-width="2.5"/>
                <path d="M70 45c0 0 5 0 5 5v10c0 5-5 5-5 5" fill="none" stroke="#50B7C1" stroke-width="2.5"/>
                <path d="M40 45v20M60 45v20" stroke="#50B7C1" stroke-width="1" stroke-dasharray="2,2"/>
                <ellipse cx="50" cy="40" rx="15" ry="3" fill="none" stroke="#50B7C1" stroke-width="1.5" stroke-dasharray="2,1"/>
                <ellipse cx="50" cy="75" rx="10" ry="2" fill="none" stroke="#50B7C1" stroke-width="1.5" stroke-dasharray="2,1"/>
                <path d="M45 50h10M45 55h10M45 60h5" stroke="#D1F4FA" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'chopsticks',
            title: '筷子',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30l-5 50M45 30l-5 50" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M60 30l-5 50M65 30l-5 50" stroke="#FF7D54" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M37 35l25-5M37 45l25-5M37 55l25-5M37 65l25-5M37 75l25-5" stroke="#FF7D54" stroke-width="1" stroke-linecap="round"/>
                <rect x="35" y="25" width="30" height="5" rx="2" fill="#50B7C1" stroke="#50B7C1" stroke-width="1"/>
            </svg>`
        },

        // 厨具类
        {
            id: 'cutting-board',
            title: '砧板',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30l40 5v40l-40-5V30z" fill="#E6E6E6" stroke="#855E42" stroke-width="2.5"/>
                <path d="M35 32l30 3.75M35 42l30 3.75M35 52l30 3.75M35 62l30 3.75" stroke="#855E42" stroke-width="1" stroke-dasharray="4,2"/>
                <path d="M65 35l5-2v40l-5-2V35z" fill="#855E42" stroke="#855E42" stroke-width="1"/>
                <circle cx="35" cy="35" r="2" fill="#855E42"/>
                <path d="M70 33v40" stroke="#855E42" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'kitchen-knife',
            title: '菜刀',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60l30-30 10 10-30 30-15 5 5-15z" fill="#E6E6E6" stroke="#333333" stroke-width="2"/>
                <path d="M60 30l10-10 10 10-10 10-10-10z" fill="#5DBA40" stroke="#333333" stroke-width="2"/>
                <path d="M30 60l5 5" stroke="#333333" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 60l5 5M40 55l5 5M45 50l5 5M50 45l5 5M55 40l5 5" stroke="#333333" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 30l-30 30" stroke="#333333" stroke-width="4" stroke-linecap="round" stroke-opacity="0.2"/>
            </svg>`
        },
        {
            id: 'ladle',
            title: '汤勺',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="15" fill="#F5F5F5" stroke="#5271FF" stroke-width="2.5"/>
                <path d="M55 40l25 35" stroke="#5271FF" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M40 40c0 0 5-5 0-10s-10 0-10 5 5 10 10 10 10-5 10-10" fill="none" stroke="#5271FF" stroke-width="1.5" stroke-dasharray="2,1"/>
                <path d="M55 40c0 0 0 5 5 5s5-5 5-10" fill="none" stroke="#5271FF" stroke-width="2" stroke-linecap="round"/>
                <path d="M65 35c0 0 5 10 10 10s5-5 5-10" fill="none" stroke="#5271FF" stroke-width="2" stroke-linecap="round"/>
                <ellipse cx="40" cy="40" rx="12" ry="6" fill="none" stroke="#5271FF" stroke-width="1" stroke-dasharray="2,2"/>
            </svg>`
        },

        // 食物存储类
        {
            id: 'food-container',
            title: '保鲜盒',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="30" rx="2" fill="#F5F5F5" stroke="#50B7C1" stroke-width="2.5"/>
                <rect x="25" y="35" width="50" height="5" rx="1" fill="#D1F4FA" stroke="#50B7C1" stroke-width="2"/>
                <path d="M30 40v30M40 40v30M50 40v30M60 40v30M70 40v30" stroke="#50B7C1" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M30 35v-5c0-2.76 2.24-5 5-5h30c2.76 0 5 2.24 5 5v5" fill="none" stroke="#50B7C1" stroke-width="2"/>
                <path d="M35 35v-5M45 35v-5M55 35v-5M65 35v-5" stroke="#50B7C1" stroke-width="1" stroke-dasharray="1,1"/>
                <rect x="35" y="45" width="30" height="20" rx="2" fill="#D1F4FA" stroke="#50B7C1" stroke-width="1.5" stroke-dasharray="0.5,0.5"/>
            </svg>`
        },
        {
            id: 'vacuum-flask',
            title: '保温杯',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v45c0 2.76-4.48 5-10 5s-10-2.24-10-5V30z" fill="#F5F5F5" stroke="#50B7C1" stroke-width="2.5"/>
                <path d="M37 25h26v5H37z" fill="#D1F4FA" stroke="#50B7C1" stroke-width="2"/>
                <path d="M40 40h20M40 50h20M40 60h20" stroke="#50B7C1" stroke-width="1.5" stroke-dasharray="2,2"/>
                <path d="M45 30v40M55 30v40" stroke="#50B7C1" stroke-width="1" stroke-dasharray="1,1"/>
                <path d="M42 25l-2-10h20l-2 10" fill="none" stroke="#50B7C1" stroke-width="2"/>
                <path d="M45 25v-5M55 25v-5" stroke="#50B7C1" stroke-width="1" stroke-dasharray="1,1"/>
                <path d="M44 20c0 0 3-3 6-3s6 3 6 3" stroke="#D1F4FA" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'lunch-box',
            title: '饭盒',
            category: 'kitchen',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="25" rx="3" fill="#F5F5F5" stroke="#50B7C1" stroke-width="2.5"/>
                <rect x="25" y="30" width="50" height="10" rx="3" fill="#D1F4FA" stroke="#50B7C1" stroke-width="2"/>
                <path d="M25 40h50" stroke="#50B7C1" stroke-width="2"/>
                <path d="M50 40v25" stroke="#50B7C1" stroke-width="2" stroke-dasharray="2,2"/>
                <path d="M35 50h5M60 50h5" stroke="#50B7C1" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 35c0 0 5-2 15-2s15 2 15 2" stroke="#50B7C1" stroke-width="1" stroke-dasharray="1,1"/>
                <path d="M45 55c0 0 2 2 5 2s5-2 5-2" stroke="#50B7C1" stroke-width="1" stroke-linecap="round"/>
                <rect x="45" y="30" width="10" height="10" rx="2" fill="none" stroke="#50B7C1" stroke-width="1.5"/>
            </svg>`
        }
    ],
    
    // 获取所有厨房图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有厨房用品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个厨房用品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加厨房用品图标');
        }
    }
};

// 页面加载时自动将厨房图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    KitchenIcons.addToGlobalIconSet();
});
