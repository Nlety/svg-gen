/**
 * 电子产品图标集（第二部分）
 * 遵循彩色简约线条风格
 */

const ElectronicsIconsPart2 = {
    // 电子产品图标集合（第二部分）
    icons: [
        {
            id: 'laptop',
            title: '笔记本电脑',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40v25c0 1.1 0.9 2 2 2h46c1.1 0 2-0.9 2-2V40c0-1.1-0.9-2-2-2H27c-1.1 0-2 0.9-2 2z" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="28" y="41" width="44" height="23" fill="#263238"/>
                <path d="M20 67h60v3c0 1.1-0.9 2-2 2H22c-1.1 0-2-0.9-2-2v-3z" fill="#78909C" stroke="#263238" stroke-width="1.5"/>
                <path d="M45 72h10" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M32 50h36M32 55h24" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <path d="M32 60h18" stroke="#4CAF50" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <circle cx="50" cy="45" r="1" fill="#F44336"/>
            </svg>`
        },
        {
            id: 'tablet',
            title: '平板电脑',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="25" width="50" height="50" rx="5" fill="#455A64" stroke="#263238" stroke-width="2.5"/>
                <rect x="28" y="28" width="44" height="44" rx="2" fill="#263238"/>
                <circle cx="50" cy="75" r="2" fill="#CFD8DC"/>
                <path d="M35 40h30M35 50h20M35 60h15" stroke="#2196F3" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
                <circle cx="50" cy="32" r="1.5" fill="#F44336"/>
                <path d="M40 35l15 15M55 35l-15 15" stroke="#FFFFFF" stroke-width="0.5" opacity="0.3"/>
            </svg>`
        },
        {
            id: 'smartwatch',
            title: '智能手表',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="35" width="20" height="30" rx="5" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="42" y="37" width="16" height="26" rx="3" fill="#263238"/>
                <path d="M45 30v5M55 30v5M45 65v5M55 65v5" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 30h20M40 70h20" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 45h10M45 50h10M45 55h5" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <circle cx="50" cy="42" r="1" fill="#F44336"/>
                <path d="M50 37v26" stroke="#FFFFFF" stroke-width="0.5" opacity="0.3"/>
            </svg>`
        },
        {
            id: 'headphones',
            title: '耳机',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60v-15c0-11.05 8.95-20 20-20s20 8.95 20 20v15" fill="none" stroke="#263238" stroke-width="2.5"/>
                <path d="M30 45h-5c-2.76 0-5 2.24-5 5v15c0 2.76 2.24 5 5 5h5V45z" fill="#1976D2" stroke="#263238" stroke-width="2"/>
                <path d="M70 45h5c2.76 0 5 2.24 5 5v15c0 2.76-2.24 5-5 5h-5V45z" fill="#1976D2" stroke="#263238" stroke-width="2"/>
                <path d="M30 55c0 0 3-2 5-2s5 2 5 2v10c0 0-3 2-5 2s-5-2-5-2V55z" fill="#90CAF9" stroke="#263238" stroke-width="1.5"/>
                <path d="M70 55c0 0-3-2-5-2s-5 2-5 2v10c0 0 3 2 5 2s5-2 5-2V55z" fill="#90CAF9" stroke="#263238" stroke-width="1.5"/>
                <path d="M40 40c0 0 2.5-5 10-5s10 5 10 5" stroke="#263238" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M35 50h5M65 50h-5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'wireless-earbuds',
            title: '无线耳塞',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" rx="5" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M40 40v-5c0-2.76 2.24-5 5-5s5 2.24 5 5v5" fill="none" stroke="#263238" stroke-width="1.5"/>
                <path d="M60 40v-5c0-2.76-2.24-5-5-5s-5 2.24-5 5v5" fill="none" stroke="#263238" stroke-width="1.5"/>
                <circle cx="42.5" cy="50" r="5" fill="#90CAF9" stroke="#263238" stroke-width="1.5"/>
                <circle cx="57.5" cy="50" r="5" fill="#90CAF9" stroke="#263238" stroke-width="1.5"/>
                <path d="M42.5 47.5v5M57.5 47.5v5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 60h24" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="45" r="1" fill="#4CAF50"/>
                <circle cx="60" cy="45" r="1" fill="#4CAF50"/>
            </svg>`
        },
        {
            id: 'camera',
            title: '相机',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="35" rx="5" fill="#455A64" stroke="#263238" stroke-width="2.5"/>
                <circle cx="50" cy="52.5" r="12.5" fill="#263238" stroke="#78909C" stroke-width="2"/>
                <circle cx="50" cy="52.5" r="7.5" fill="#78909C" stroke="#CFD8DC" stroke-width="1"/>
                <circle cx="50" cy="52.5" r="2.5" fill="#CFD8DC"/>
                <rect x="35" y="30" width="15" height="5" rx="2.5" fill="#78909C" stroke="#263238" stroke-width="1.5"/>
                <circle cx="70" cy="42.5" r="2.5" fill="#F44336" stroke="#263238" stroke-width="1"/>
                <path d="M30 42.5h10" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 40v5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'game-console',
            title: '游戏机',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="30" width="50" height="40" rx="5" fill="#303F9F" stroke="#1A237E" stroke-width="2.5"/>
                <rect x="30" y="35" width="40" height="15" rx="2" fill="#1A237E"/>
                <circle cx="40" cy="60" r="5" fill="#C5CAE9" stroke="#1A237E" stroke-width="1.5"/>
                <path d="M38 60h4M40 58v4" stroke="#1A237E" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="60" cy="60" r="5" fill="#C5CAE9" stroke="#1A237E" stroke-width="1.5"/>
                <path d="M58 60h4" stroke="#1A237E" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="55" cy="55" r="2" fill="#F44336" stroke="#1A237E" stroke-width="1"/>
                <circle cx="65" cy="55" r="2" fill="#4CAF50" stroke="#1A237E" stroke-width="1"/>
                <path d="M35 42.5h30" stroke="#C5CAE9" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'smart-speaker',
            title: '智能音箱',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v30c0 8.28-6.72 15-15 15s-15-6.72-15-15V35z" fill="#455A64" stroke="#263238" stroke-width="2.5"/>
                <path d="M35 35c0-8.28 6.72-15 15-15s15 6.72 15 15" fill="none" stroke="#263238" stroke-width="2.5"/>
                <circle cx="50" cy="50" r="10" fill="#03A9F4" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M50 45v10M45 50h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35c0 0 2.5-5 10-5s10 5 10 5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M35 45h30M35 55h30M35 65h30" stroke="#78909C" stroke-width="1" stroke-linecap="round" stroke-dasharray="2,2"/>
                <path d="M40 75c0 0 5 2.5 10 2.5s10-2.5 10-2.5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'router',
            title: '路由器',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="40" width="50" height="20" rx="3" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M35 40v-10M65 40v-10M35 30h30" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="35" cy="50" r="3" fill="#4CAF50" stroke="#263238" stroke-width="1"/>
                <circle cx="45" cy="50" r="3" fill="#4CAF50" stroke="#263238" stroke-width="1"/>
                <circle cx="55" cy="50" r="3" fill="#FFC107" stroke="#263238" stroke-width="1"/>
                <circle cx="65" cy="50" r="3" fill="#F44336" stroke="#263238" stroke-width="1"/>
                <path d="M30 60h40" stroke="#263238" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'power-adapter',
            title: '电源适配器',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v20c0 5-5 10-15 10s-15-5-15-10V35z" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <path d="M35 35c0-5 5-5 15-5s15 0 15 5" fill="none" stroke="#263238" stroke-width="2"/>
                <rect x="45" y="30" width="10" height="5" fill="#78909C" stroke="#263238" stroke-width="1.5"/>
                <path d="M45 40h10M45 45h10M45 50h10" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 55c0 0 5 5 10 5s10-5 10-5" stroke="#78909C" stroke-width="1.5" fill="none"/>
                <circle cx="50" cy="60" r="2" fill="#F44336" stroke="#263238" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'digital-camera',
            title: '数码相机',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="35" rx="5" fill="#455A64" stroke="#263238" stroke-width="2.5"/>
                <rect x="30" y="30" width="15" height="5" rx="2" fill="#78909C" stroke="#263238" stroke-width="1.5"/>
                <circle cx="50" cy="52.5" r="12.5" fill="#263238" stroke="#78909C" stroke-width="2"/>
                <circle cx="50" cy="52.5" r="7.5" fill="#78909C" stroke="#CFD8DC" stroke-width="1.5"/>
                <circle cx="50" cy="52.5" r="2.5" fill="#CFD8DC"/>
                <circle cx="65" cy="42.5" r="2.5" fill="#F44336" stroke="#263238" stroke-width="1"/>
                <path d="M35 42.5h10" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65h10" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bluetooth-speaker',
            title: '蓝牙音箱',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="5" fill="#455A64" stroke="#263238" stroke-width="2.5"/>
                <circle cx="50" cy="50" r="15" fill="#263238" stroke="#78909C" stroke-width="2"/>
                <circle cx="50" cy="50" r="5" fill="#78909C" stroke="#CFD8DC" stroke-width="1.5"/>
                <path d="M35 35l30 30M65 35l-30 30" stroke="#78909C" stroke-width="1" opacity="0.5"/>
                <path d="M35 45h30M35 55h30" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="40" cy="35" r="2" fill="#4CAF50" stroke="#263238" stroke-width="1"/>
                <circle cx="60" cy="35" r="2" fill="#F44336" stroke="#263238" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'smart-band',
            title: '智能手环',
            category: 'electronics',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 45c0-5 5-5 15-5s15 0 15 5v10c0 5-5 5-15 5s-15 0-15-5V45z" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="40" y="45" width="20" height="10" rx="2" fill="#263238"/>
                <path d="M35 45c0 0 5-15 15-15s15 15 15 15" fill="none" stroke="#263238" stroke-width="2"/>
                <path d="M35 55c0 0 5 15 15 15s15-15 15-15" fill="none" stroke="#263238" stroke-width="2"/>
                <path d="M45 48h10M45 52h10" stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <circle cx="50" cy="50" r="1" fill="#F44336"/>
            </svg>`
        }
    ],
    
    // 获取所有电子产品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有电子产品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个电子产品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加电子产品图标');
        }
    }
};

// 页面加载时自动将电子产品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    ElectronicsIconsPart2.addToGlobalIconSet();
});