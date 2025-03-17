/**
 * 智能家居类图标
 * 彩色简约线条风格
 */

const ElectronicsIconsPart6 = {
    // 智能音箱图标
    smartSpeaker: {
        id: 'smart-speaker',
        title: '智能音箱',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="30" width="30" height="40" rx="3" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M40 40a10 10 0 0 1 20 0" stroke="#64B5F6" stroke-width="2" fill="none"/>
            <path d="M43 50a7 7 0 0 1 14 0" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
            <circle cx="50" cy="60" r="3" fill="#FF5252" stroke="none"/>
            <path d="M35 70h30" stroke="#333" stroke-width="2"/>
        </svg>`
    },

    // 智能电视图标
    smartTV: {
        id: 'smart-tv',
        title: '智能电视',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="30" width="60" height="35" rx="3" fill="#333" stroke="#333" stroke-width="2.5"/>
            <rect x="25" y="35" width="50" height="25" fill="#64B5F6" stroke="none"/>
            <path d="M40 70h20M48 70v10M35 80h30" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <path d="M30 40l15 15M45 40l15 15" stroke="#E3F2FD" stroke-width="1.5" opacity="0.6"/>
        </svg>`
    },

    // 智能灯泡图标
    smartBulb: {
        id: 'smart-bulb',
        title: '智能灯泡',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 65a10 10 0 0 0 20 0c0-15-10-20-10-30c0-10 10-5 10-20a10 10 0 0 0-20 0c0 15 10 10 10 20c0 10-10 15-10 30z" fill="#FFEB3B" stroke="#FBC02D" stroke-width="2"/>
            <path d="M45 70h10M45 75h10" stroke="#333" stroke-width="2" stroke-linecap="round"/>
            <path d="M43 45a7 7 0 0 1 14 0" stroke="#FBC02D" stroke-width="1.5" fill="none" opacity="0.6"/>
        </svg>`
    },

    // 智能门锁图标
    smartLock: {
        id: 'smart-lock',
        title: '智能门锁',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="45" width="30" height="35" rx="3" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M43 45v-10a7 7 0 0 1 14 0v10" fill="none" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="60" r="5" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M50 65v5" stroke="#64B5F6" stroke-width="2" stroke-linecap="round"/>
        </svg>`
    },

    // 智能插座图标
    smartSocket: {
        id: 'smart-socket',
        title: '智能插座',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="35" width="40" height="30" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <circle cx="40" cy="45" r="3" fill="#333"/>
            <circle cx="40" cy="55" r="3" fill="#333"/>
            <circle cx="60" cy="45" r="3" fill="#333"/>
            <circle cx="60" cy="55" r="3" fill="#333"/>
            <path d="M50 40v20" stroke="#64B5F6" stroke-width="2"/>
        </svg>`
    },

    // 智能窗帘图标
    smartCurtain: {
        id: 'smart-curtain',
        title: '智能窗帘',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 30h40M30 30v40M70 30v40" stroke="#333" stroke-width="2.5"/>
            <path d="M35 35c0 30 10 30 10 0c0 30 10 30 10 0c0 30 10 30 10 0" stroke="#64B5F6" stroke-width="2" fill="none"/>
            <circle cx="50" cy="30" r="3" fill="#FF5252"/>
        </svg>`
    },

    // 智能扫地机器人图标
    robotVacuum: {
        id: 'robot-vacuum',
        title: '智能扫地机器人',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="20" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="50" r="15" fill="#E0E0E0" stroke="none"/>
            <circle cx="50" cy="50" r="5" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M50 35v-5M65 50h5M50 65v5M35 50h-5" stroke="#333" stroke-width="2"/>
            <path d="M40 40l20 20M40 60l20-20" stroke="#64B5F6" stroke-width="1.5" opacity="0.5"/>
        </svg>`
    },

    // 智能温控器图标
    smartThermostat: {
        id: 'smart-thermostat',
        title: '智能温控器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="20" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="50" r="15" fill="#E0E0E0" stroke="none"/>
            <path d="M50 40v20M45 58l5 5l5-5" stroke="#FF5252" stroke-width="2" stroke-linecap="round"/>
            <text x="50" y="45" font-family="Arial" font-size="10" fill="#333" text-anchor="middle">25°</text>
        </svg>`
    },

    // 智能监控摄像头图标
    smartCamera: {
        id: 'smart-camera',
        title: '智能监控摄像头',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 40h25v20h-25a3 3 0 0 1-3-3v-14a3 3 0 0 1 3-3z" fill="#333" stroke="#333" stroke-width="2.5"/>
            <circle cx="42.5" cy="50" r="7" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <path d="M55 45l15-5v20l-15-5v-10z" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
        </svg>`
    },

    // 智能门铃图标
    smartDoorbell: {
        id: 'smart-doorbell',
        title: '智能门铃',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="35" width="20" height="30" rx="2" fill="#333" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="45" r="5" fill="#FF5252" stroke="none"/>
            <path d="M45 55h10M45 60h10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M35 45c-5 0-5 10 0 10M65 45c5 0 5 10 0 10" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
        </svg>`
    },

    // 智能体重秤图标
    smartScale: {
        id: 'smart-scale',
        title: '智能体重秤',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="40" width="40" height="20" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="35" y="45" width="30" height="10" fill="#64B5F6" stroke="none"/>
            <text x="50" y="53" font-family="Arial" font-size="8" fill="#FFF" text-anchor="middle">65.5kg</text>
            <circle cx="40" cy="45" r="2" fill="#333"/>
            <circle cx="60" cy="45" r="2" fill="#333"/>
        </svg>`
    },

    // 智能垃圾桶图标
    smartTrashCan: {
        id: 'smart-trash-can',
        title: '智能垃圾桶',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M35 40h30v35h-30z" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M30 40h40" stroke="#333" stroke-width="2.5"/>
            <path d="M45 35h10M45 45v25M55 45v25" stroke="#64B5F6" stroke-width="1.5"/>
            <rect x="47" y="30" width="6" height="5" fill="#FF5252" stroke="none"/>
        </svg>`
    },

    // 智能宠物喂食器图标
    smartPetFeeder: {
        id: 'smart-pet-feeder',
        title: '智能宠物喂食器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 45h40v25h-40z" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M35 45v-5h30v5" fill="none" stroke="#333" stroke-width="2"/>
            <path d="M40 55h20M40 60h20" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="50" cy="35" r="3" fill="#FF5252"/>
            <path d="M35 70c0 0 15-5 30 0" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
        </svg>`
    },

    // 智能空气净化器图标
    smartAirPurifier: {
        id: 'smart-air-purifier',
        title: '智能空气净化器',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="30" width="30" height="40" rx="3" fill="#F5F5F5" stroke="#333" stroke-width="2.5"/>
            <rect x="40" y="35" width="20" height="15" rx="2" fill="#64B5F6" stroke="none"/>
            <path d="M45 55h10M45 60h10M45 65h10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M40 40c0 0 10 5 20 0" stroke="#64B5F6" stroke-width="1.5" fill="none"/>
            <circle cx="50" cy="45" r="2" fill="#FF5252"/>
        </svg>`
    },

    // 获取所有图标
    getAll() {
        return Object.values(this).filter(item => typeof item === 'object' && item.svg);
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.getAll());
            console.log(`已添加 ${this.getAll().length} 个智能家居图标到全局图标库 (Part 6)`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加智能家居图标');
        }
    }
};

// 页面加载时自动将图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    ElectronicsIconsPart6.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ElectronicsIconsPart6;
}