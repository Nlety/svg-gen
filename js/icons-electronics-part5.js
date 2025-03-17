/**
 * 摄影器材和智能家居类图标
 * 彩色简约线条风格
 */

const ElectronicsIconsPart5 = {
    // 单反相机图标
    dslrCamera: {
        id: 'dslr-camera',
        title: '单反相机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="35" width="50" height="35" rx="3" fill="#333" stroke="#333" stroke-width="2.5"/>
            <rect x="30" y="30" width="20" height="5" rx="1" fill="#333" stroke="none"/>
            <rect x="55" y="32" width="15" height="3" rx="1" fill="#333" stroke="none"/>
            <circle cx="50" cy="52.5" r="12" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="50" cy="52.5" r="8" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M35 45h-5v5" stroke="#FF5252" stroke-width="1.5" stroke-linecap="round"/>
            <rect x="60" y="40" width="10" height="5" rx="1" fill="#E0E0E0" stroke="none"/>
            <circle cx="40" cy="42" r="2" fill="#FF5252" stroke="none"/>
        </svg>`
    },

    // 微单相机图标
    mirrorlessCamera: {
        id: 'mirrorless-camera',
        title: '微单相机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="35" width="40" height="30" rx="3" fill="#333" stroke="#333" stroke-width="2.5"/>
            <rect x="35" y="30" width="15" height="5" rx="1" fill="#333" stroke="none"/>
            <circle cx="50" cy="50" r="10" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="50" cy="50" r="6" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <rect x="55" y="40" width="8" height="4" rx="1" fill="#E0E0E0" stroke="none"/>
            <circle cx="40" cy="42" r="2" fill="#FF5252" stroke="none"/>
        </svg>`
    },

    // 摄像机图标
    videoCamera: {
        id: 'video-camera',
        title: '摄像机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 40h35v25h-35a3 3 0 0 1-3-3v-19a3 3 0 0 1 3-3z" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M60 45l15-10v30l-15-10v-10z" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="40" cy="52.5" r="8" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="40" cy="52.5" r="4" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <rect x="30" y="35" width="5" height="3" rx="1" fill="#E0E0E0" stroke="none"/>
        </svg>`
    },

    // 运动相机图标
    actionCamera: {
        id: 'action-camera',
        title: '运动相机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="40" width="30" height="25" rx="3" fill="#333" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="52.5" r="8" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <rect x="40" y="35" width="20" height="5" rx="1" fill="#E0E0E0" stroke="#333" stroke-width="1.5"/>
            <circle cx="43" cy="45" r="1.5" fill="#FF5252" stroke="none"/>
        </svg>`
    },

    // 无人机图标
    drone: {
        id: 'drone',
        title: '无人机',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="45" width="30" height="10" rx="2" fill="#333" stroke="#333" stroke-width="2"/>
            <circle cx="35" cy="35" r="5" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="65" cy="35" r="5" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="35" cy="65" r="5" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="65" cy="65" r="5" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <path d="M35 40v5M65 40v5M35 55v10M65 55v10" stroke="#333" stroke-width="2"/>
            <circle cx="50" cy="50" r="3" fill="#FF5252" stroke="none"/>
        </svg>`
    },

    // 相机镜头图标
    cameraLens: {
        id: 'camera-lens',
        title: '相机镜头',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="20" fill="#333" stroke="#333" stroke-width="2.5"/>
            <circle cx="50" cy="50" r="15" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="50" cy="50" r="10" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
            <circle cx="50" cy="50" r="5" fill="none" stroke="#1976D2" stroke-width="1"/>
            <path d="M45 35l10 0M35 45l0 10M55 65l-10 0M65 55l0-10" stroke="#333" stroke-width="1.5"/>
        </svg>`
    },

    // 三脚架图标
    tripod: {
        id: 'tripod',
        title: '三脚架',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 30v40M40 75l20 0M45 80l10 0" stroke="#333" stroke-width="2.5"/>
            <rect x="45" y="25" width="10" height="10" rx="2" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <path d="M50 70l-15 20M50 70l15 20M50 35l-25 55M50 35l25 55" stroke="#333" stroke-width="2"/>
        </svg>`
    },

    // 相机包图标
    cameraBag: {
        id: 'camera-bag',
        title: '相机包',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 40h40v35h-40z" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M35 40v-5h30v5" fill="none" stroke="#333" stroke-width="2"/>
            <path d="M40 45h20M40 55h20M40 65h20" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
            <rect x="45" y="35" width="10" height="5" fill="#E0E0E0" stroke="none"/>
        </svg>`
    },

    // 闪光灯图标
    flash: {
        id: 'flash',
        title: '闪光灯',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="30" width="30" height="45" rx="2" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M45 40l10 0l-5 15l10 0l-15 20l5-15l-10 0z" fill="#FF5252" stroke="#FF5252" stroke-width="1.5"/>
            <rect x="40" y="35" width="20" height="5" fill="#E0E0E0" stroke="none"/>
        </svg>`
    },

    // 滤镜图标
    filter: {
        id: 'filter',
        title: '滤镜',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="20" fill="#BBDEFB" stroke="#1976D2" stroke-width="2.5" opacity="0.5"/>
            <path d="M35 50h30M50 35v30" stroke="#1976D2" stroke-width="1.5"/>
            <path d="M40 40l20 20M40 60l20-20" stroke="#1976D2" stroke-width="1.5" opacity="0.5"/>
        </svg>`
    },

    // 存储卡图标
    memoryCard: {
        id: 'memory-card',
        title: '存储卡',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M35 35h30l10 10v20h-40z" fill="#333" stroke="#333" stroke-width="2.5"/>
            <path d="M40 35v10h5v-10h5v10h5v-10h5" stroke="#64B5F6" stroke-width="1.5"/>
            <rect x="40" y="50" width="20" height="10" fill="#E0E0E0" stroke="none"/>
        </svg>`
    },

    // 相机电池图标
    cameraBattery: {
        id: 'camera-battery',
        title: '相机电池',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="40" width="35" height="20" rx="2" fill="#333" stroke="#333" stroke-width="2.5"/>
            <rect x="65" y="45" width="5" height="10" rx="1" fill="#333" stroke="#333" stroke-width="2"/>
            <rect x="35" y="45" width="20" height="10" fill="#64B5F6" stroke="none"/>
            <path d="M40 50h10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },

    // 快门线图标
    shutterRelease: {
        id: 'shutter-release',
        title: '快门线',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="30" width="20" height="10" rx="2" fill="#333" stroke="#333" stroke-width="2"/>
            <path d="M50 40v30" stroke="#333" stroke-width="2" stroke-dasharray="2 2"/>
            <circle cx="50" cy="70" r="5" fill="#FF5252" stroke="#333" stroke-width="2"/>
        </svg>`
    },

    // 摄影灯图标
    studioLight: {
        id: 'studio-light',
        title: '摄影灯',
        category: 'electronics',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M45 30h10v20h-10z" fill="#333" stroke="#333" stroke-width="2"/>
            <path d="M40 50h20l10 10h-40z" fill="#64B5F6" stroke="#1976D2" stroke-width="2"/>
            <circle cx="50" cy="40" r="5" fill="#FFEB3B" stroke="#FBC02D" stroke-width="1.5"/>
            <path d="M45 60h10" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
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
            console.log(`已添加 ${this.getAll().length} 个摄影器材图标到全局图标库 (Part 5)`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加摄影器材图标');
        }
    }
};

// 页面加载时自动将图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    ElectronicsIconsPart5.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ElectronicsIconsPart5;
}