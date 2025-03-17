/**
 * 床上用品图标集
 * 遵循彩色简约线条风格
 */

const BeddingIcons = {
    // 床上用品图标集合
    icons: [
        {
            id: 'bed-mattress',
            title: '床垫',
            category: 'bedding',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="40" width="70" height="40" rx="3" fill="#F5F5F5" stroke="#7E57C2" stroke-width="2.5"/>
                <path d="M15 50h70M15 70h70" stroke="#7E57C2" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M25 40v40M75 40v40" stroke="#7E57C2" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M15 40l5-10h60l5 10" fill="#D1C4E9" stroke="#7E57C2" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'bed-sheet',
            title: '床单',
            category: 'bedding',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="30" width="70" height="45" rx="1" fill="#E3F2FD" stroke="#1976D2" stroke-width="2"/>
                <path d="M15 30c0 0 0-5 5-5h60c5 0 5 5 5 5" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M25 30v45M75 30v45" stroke="#1976D2" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M15 45h70" stroke="#1976D2" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M20 75l-5 10M80 75l5 10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'blanket',
            title: '被子',
            category: 'bedding',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 30h70v50c0 0-10 5-35 5s-35-5-35-5V30z" fill="#FFECB3" stroke="#FFA000" stroke-width="2.5"/>
                <path d="M15 35c0 0 10 5 35 5s35-5 35-5" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M15 50c0 0 10 5 35 5s35-5 35-5" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M15 65c0 0 10 5 35 5s35-5 35-5" fill="none" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M15 30c0 0 0-5 5-5h60c5 0 5 5 5 5" fill="#FFF8E1" stroke="#FFA000" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'duvet-cover',
            title: '被套',
            category: 'bedding',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 30h70v50c0 0-10 5-35 5s-35-5-35-5V30z" fill="#E8F5E9" stroke="#388E3C" stroke-width="2"/>
                <path d="M15 30v-5h70v5" fill="none" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M50 25v5" stroke="#388E3C" stroke-width="1.5" stroke-dasharray="2,1"/>
                <path d="M15 40h70M15 60h70" stroke="#388E3C" stroke-width="1" stroke-dasharray="3,2"/>
                <path d="M50 40v-10" stroke="#388E3C" stroke-width="2"/>
                <circle cx="50" cy="25" r="2" fill="#A5D6A7"/>
            </svg>`
        },
        {
            id: 'pillow',
            title: '枕头',
            category: 'bedding',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="35" width="60" height="30" rx="15" fill="#E3F2FD" stroke="#1976D2" stroke-width="2.5"/>
                <path d="M25 35c0 0 0-5 10-5h30c10 0 10 5 10 5" fill="none" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M25 65c0 0 0 5 10 5h30c10 0 10-5 10-5" fill="none" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M30 50h40" stroke="#1976D2" stroke-width="1" stroke-dasharray="2,2"/>
                <path d="M20 45c-4 0-4 10 0 10M80 45c4 0 4 10 0 10" stroke="#BBDEFB" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'pillow-case',
            title: '枕套',
            category: 'bedding',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="35" width="60" height="30" rx="10" fill="#F5F5F5" stroke="#7E57C2" stroke-width="2"/>
                <path d="M25 35c0 0 0-5 5-5h40c5 0 5 5 5 5" fill="#EDE7F6" stroke="#7E57C2" stroke-width="1.5"/>
                <path d="M80 45c5 0 5 10 0 10" fill="#EDE7F6" stroke="#7E57C2" stroke-width="1.5"/>
                <path d="M20 45c-5 0-5 10 0 10" fill="#EDE7F6" stroke="#7E57C2" stroke-width="1.5"/>
                <path d="M25 50h50" stroke="#7E57C2" stroke-width="1" stroke-dasharray="2,2"/>
            </svg>`
        }
    ],
    
    // 获取所有床上用品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有床上用品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个床上用品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加床上用品图标');
        }
    }
};

// 页面加载时自动将床上用品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    BeddingIcons.addToGlobalIconSet();
});
