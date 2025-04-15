/**
 * 宠物食品图标集
 * 遵循彩色简约线条风格
 */

const PetFoodIcons = {
    // 宠物食品图标集合
    icons: [
        {
            id: 'dog-food',
            title: '狗粮',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v35H30V35z" fill="#FFA726" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 35c0-5 10-5 20-5s20 0 20 5" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45c0 0 3 5 10 5s10-5 10-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 55c0 0 3 5 10 5s10-5 10-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="40" cy="50" r="3" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <circle cx="60" cy="50" r="3" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <circle cx="50" cy="65" r="2.5" fill="#FFCC80" stroke="#E65100" stroke-width="1"/>
                <path d="M35 35v35M65 35v35" stroke="#E65100" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 70h30" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 30v5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cat-food',
            title: '猫粮',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v30H35V40z" fill="#90CAF9" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40c0-5 7-5 15-5s15 0 15 5" stroke="#1565C0" stroke-width="2" stroke-linecap="round"/>
                <circle cx="42" cy="50" r="2.5" fill="#E3F2FD" stroke="#1565C0" stroke-width="1"/>
                <circle cx="50" cy="55" r="2.5" fill="#E3F2FD" stroke="#1565C0" stroke-width="1"/>
                <circle cx="58" cy="50" r="2.5" fill="#E3F2FD" stroke="#1565C0" stroke-width="1"/>
                <path d="M40 45l6-3M60 45l-6-3M45 60l-5 3M55 60l5 3" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h30M35 60h30" stroke="#1565C0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M42 40v30M58 40v30" stroke="#1565C0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 35v5M35 70h30" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'fish-food',
            title: '鱼食',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v20H35V40z" fill="#81C784" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="12" fill="#C8E6C9" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M40 45h20M40 55h20" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h30M35 55h30" stroke="#2E7D32" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <circle cx="44" cy="50" r="1.5" fill="#2E7D32"/>
                <circle cx="50" cy="50" r="1.5" fill="#2E7D32"/>
                <circle cx="56" cy="50" r="1.5" fill="#2E7D32"/>
                <path d="M35 70h30" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 40v-5M55 40v-5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 60l5 10M65 60l-5 10" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bird-food',
            title: '鸟食',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v30H40V35z" fill="#FFECB3" stroke="#FF8F00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 45c0 0 2 3 5 3s5-3 5-3" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 55c0 0 2 3 5 3s5-3 5-3" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="42.5" cy="40" r="1.5" fill="#FFA000"/>
                <circle cx="47.5" cy="40" r="1.5" fill="#FFA000"/>
                <circle cx="52.5" cy="40" r="1.5" fill="#FFA000"/>
                <circle cx="57.5" cy="40" r="1.5" fill="#FFA000"/>
                <circle cx="45" cy="50" r="1.5" fill="#FFA000"/>
                <circle cx="50" cy="50" r="1.5" fill="#FFA000"/>
                <circle cx="55" cy="50" r="1.5" fill="#FFA000"/>
                <path d="M40 35v30M60 35v30" stroke="#FF8F00" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 65h30" stroke="#FF8F00" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 35v-5h10v5" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 30l-5-5M55 30l5-5" stroke="#FF8F00" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'small-pet-food',
            title: '小宠物饲料',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v25H35V40z" fill="#AED581" stroke="#33691E" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="42" cy="47" r="2" fill="#F1F8E9" stroke="#33691E" stroke-width="1"/>
                <circle cx="50" cy="47" r="2" fill="#F1F8E9" stroke="#33691E" stroke-width="1"/>
                <circle cx="58" cy="47" r="2" fill="#F1F8E9" stroke="#33691E" stroke-width="1"/>
                <circle cx="42" cy="55" r="2" fill="#F1F8E9" stroke="#33691E" stroke-width="1"/>
                <circle cx="50" cy="55" r="2" fill="#F1F8E9" stroke="#33691E" stroke-width="1"/>
                <circle cx="58" cy="55" r="2" fill="#F1F8E9" stroke="#33691E" stroke-width="1"/>
                <path d="M35 40v25M65 40v25" stroke="#33691E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 65h30" stroke="#33691E" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 40v-5M50 40v-5M58 40v-5" stroke="#33691E" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#33691E" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#33691E" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-snack',
            title: '宠物零食',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v30H35V35z" fill="#FFD54F" stroke="#FF6F00" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 40h20v20H40V40z" fill="#FFECB3" stroke="#FF6F00" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 45h10v10H45V45z" fill="#FFC107" stroke="#FF6F00" stroke-width="1" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="2" fill="#FF6F00"/>
                <path d="M35 45h5M35 55h5M60 45h5M60 55h5" stroke="#FF6F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35v5M55 35v5M45 60v5M55 60v5" stroke="#FF6F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#FF6F00" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65h30" stroke="#FF6F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#FF6F00" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-canned-food',
            title: '宠物罐头',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 65h20v10H40V65z" fill="#B0BEC5" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M37 35h26v30H37V35z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M37 35h26v5H37V35z" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42 45c0 0 3 5 8 5s8-5 8-5" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 55c0 0 3 5 8 5s8-5 8-5" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v20M55 40v20" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M37 50h26" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 75h20" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 35v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65v10M55 65v10" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-milk-powder',
            title: '宠物奶粉',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v30H35V40z" fill="#EEEEEE" stroke="#616161" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40c0-5 6-10 15-10s15 5 15 10" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h30M35 55h30" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 50c0 0 3 5 8 5s8-5 8-5" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v5" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65h10" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 60h16" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
                <circle cx="42.5" cy="50" r="1.5" fill="white" stroke="#616161" stroke-width="0.5"/>
                <circle cx="57.5" cy="50" r="1.5" fill="white" stroke="#616161" stroke-width="0.5"/>
                <path d="M35 40v30M65 40v30" stroke="#616161" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'pet-supplements',
            title: '宠物营养品',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v30H40V35z" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35c0-2.5 4-5 10-5s10 2.5 10 5" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="45" r="5" fill="#C8E6C9" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M45 45h10M50 40v10" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55h10M45 60h10" stroke="#81C784" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v30M60 35v30" stroke="#2E7D32" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 70h20" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 30v5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 65h20" stroke="#2E7D32" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v30M55 35v30" stroke="#2E7D32" stroke-width="0.5" stroke-linecap="round" stroke-dasharray="1 2"/>
            </svg>`
        },
        {
            id: 'pet-health-supplements',
            title: '宠物保健品',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="40" width="20" height="30" rx="2" fill="#EF9A9A" stroke="#C62828" stroke-width="2"/>
                <rect x="42.5" y="45" width="15" height="20" rx="1" fill="#FFCDD2" stroke="#C62828" stroke-width="1"/>
                <path d="M45 50h10M50 45v10" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35c0-2.5 4-5 10-5s10 2.5 10 5" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v5M60 35v5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 70h10" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75h10" stroke="#C62828" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 70v5M55 70v5" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40l2 2M55 40l-2 2" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <circle cx="45" cy="55" r="1" fill="#C62828"/>
                <circle cx="50" cy="55" r="1" fill="#C62828"/>
                <circle cx="55" cy="55" r="1" fill="#C62828"/>
            </svg>`
        },
        {
            id: 'pet-jelly',
            title: '宠物果冻',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v25H40V40z" fill="#CE93D8" stroke="#6A1B9A" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 40c0-3 4-7 10-7s10 4 10 7" stroke="#6A1B9A" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 45c0 0 2 3 5 3s5-3 5-3" stroke="#E1BEE7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 55c0 0 2 3 5 3s5-3 5-3" stroke="#E1BEE7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 65h20" stroke="#6A1B9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#6A1B9A" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 65v5M60 65v5" stroke="#6A1B9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 33v5" stroke="#6A1B9A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v25M60 40v25" stroke="#6A1B9A" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10" stroke="#E1BEE7" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="47.5" cy="60" r="1" fill="#E1BEE7"/>
                <circle cx="52.5" cy="60" r="1" fill="#E1BEE7"/>
            </svg>`
        },
        {
            id: 'pet-biscuit',
            title: '宠物饼干',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45l30-5v25l-30 5V45z" fill="#D7CCC8" stroke="#5D4037" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 47l20-3M40 55l20-3M40 63l20-3" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="45" cy="51" r="1.5" fill="#8D6E63"/>
                <circle cx="55" cy="49" r="1.5" fill="#8D6E63"/>
                <circle cx="45" cy="59" r="1.5" fill="#8D6E63"/>
                <circle cx="55" cy="57" r="1.5" fill="#8D6E63"/>
                <circle cx="50" cy="64" r="1.5" fill="#8D6E63"/>
                <path d="M35 45c0-2 6-3 15-5s15-1 15 1" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 35l30-5" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35v10M65 30v10" stroke="#5D4037" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pet-jerky',
            title: '宠物肉干',
            category: 'pet-food',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v25H35V40z" fill="#A1887F" stroke="#4E342E" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45h20v15H40V45z" fill="#BCAAA4" stroke="#4E342E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45l2-2h16l2 2" stroke="#4E342E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 60l2 2h16l2-2" stroke="#4E342E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 48v9M55 48v9" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 50v5" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h5M60 50h5" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#4E342E" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 65h30" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65v5M65 65v5" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40v25M65 40v25" stroke="#4E342E" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        }
    ],
    
    // 获取所有宠物食品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有宠物食品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个宠物食品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加宠物食品图标');
        }
    }
};

// 页面加载时自动将宠物食品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    PetFoodIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PetFoodIcons;
}
