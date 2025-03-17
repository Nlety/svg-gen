/**
 * 电子设备图标集（第4部分）
 * 遵循彩色简约线条风格
 */

const ElectronicsIconsPart4 = {
    // 电子设备图标集合
    icons: [
        {
            id: 'graphics-card',
            title: '显卡',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="35" width="60" height="30" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="25" y="40" width="35" height="20" rx="2" fill="#263238"/>
                <circle cx="70" cy="45" r="3" fill="#F44336" stroke="#263238" stroke-width="1"/>
                <path d="M65 45h2M73 45h2" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45h25M30 50h20M30 55h15" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <path d="M20 50h-5M85 50h-5" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cpu',
            title: 'CPU',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="35" width="30" height="30" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="40" y="40" width="20" height="20" rx="1" fill="#263238"/>
                <path d="M30 40h5M30 50h5M30 60h5M65 40h5M65 50h5M65 60h5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30v5M50 30v5M60 30v5M40 65v5M50 65v5M60 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 45h10M45 50h10M45 55h10" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
            </svg>`
        },
        {
            id: 'motherboard',
            title: '主板',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="20" width="60" height="60" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="30" y="30" width="15" height="15" rx="2" fill="#263238"/>
                <rect x="55" y="30" width="15" height="15" rx="2" fill="#263238"/>
                <rect x="30" y="55" width="15" height="15" rx="2" fill="#263238"/>
                <rect x="55" y="55" width="15" height="15" rx="2" fill="#263238"/>
                <path d="M25 25h5v5h-5zM70 25h5v5h-5zM25 70h5v5h-5zM70 70h5v5h-5z" fill="#CFD8DC"/>
                <path d="M35 35h5M60 35h5M35 60h5M60 60h5" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <path d="M30 50h40M50 30v40" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'computer-case',
            title: '机箱',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="20" width="50" height="60" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="30" y="25" width="40" height="10" rx="2" fill="#263238"/>
                <rect x="30" y="40" width="40" height="35" rx="2" fill="#263238"/>
                <circle cx="35" cy="30" r="2" fill="#4CAF50"/>
                <path d="M45 30h20" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45h30M35 55h30M35 65h30" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <rect x="40" y="80" width="20" height="5" fill="#CFD8DC" stroke="#263238" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'power-supply',
            title: '电源',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#263238"/>
                <path d="M35 45h30M35 55h30" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <circle cx="70" cy="45" r="2" fill="#F44336"/>
                <path d="M25 50h-5M80 50h-5" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 50h10M50 45v10" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
            </svg>`
        }
    ],
    
    // 获取所有电子设备图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有电子设备图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个电子设备图标到全局图标库 (Part 4)`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加电子设备图标');
        }
    }
};

// 页面加载时自动将电子设备图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    ElectronicsIconsPart4.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ElectronicsIconsPart4;
}