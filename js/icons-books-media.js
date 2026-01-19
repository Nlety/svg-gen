/**
 * 书籍音像图标集
 * 遵循彩色简约线条风格
 */

const BooksAndMediaIcons = {
    // 书籍音像图标集合
    icons: [
        {
            id: 'book',
            title: '图书',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 30h40v40H30V30z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30v40c0 0 10-5 20 0s20 0 20 0V30c0 0-10 5-20 0s-20 0-20 0z" fill="none" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 30v40" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40h10M55 40h10M35 50h10M55 50h10M35 60h10M55 60h10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75h40v5H30v-5z" fill="#1976D2" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M30 70h40" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'computer-book',
            title: '计算机书',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="2" fill="#E8F5E9" stroke="#2E7D32" stroke-width="2"/>
                <path d="M30 30v40c0 0 10-5 20 0s20 0 20 0V30c0 0-10 5-20 0s-20 0-20 0z" fill="none" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 30v40" stroke="#66BB6A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 50h30" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40h10M55 40h10" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60l-2-2 2-2M45 60h5M55 60h2" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M38 65c0 0 5-2 12 0s12 0 12 0" stroke="#66BB6A" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 75h40v5H30v-5z" fill="#2E7D32" stroke="#2E7D32" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'reference-book',
            title: '工具书',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="2" fill="#FFF9C4" stroke="#F9A825" stroke-width="2"/>
                <path d="M30 30v40c0 0 10-5 20 0s20 0 20 0V30c0 0-10 5-20 0s-20 0-20 0z" fill="none" stroke="#F9A825" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35h5a5 5 0 0 1 5 5v0a5 5 0 0 1-5 5h-5v-10z" fill="#FFF59D" stroke="#F9A825" stroke-width="1"/>
                <path d="M40 50h5a5 5 0 0 1 5 5v0a5 5 0 0 1-5 5h-5v-10z" fill="#FFF59D" stroke="#F9A825" stroke-width="1"/>
                <path d="M55 38h10M55 43h8M55 53h10M55 58h8" stroke="#F9A825" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75h40v5H30v-5z" fill="#F9A825" stroke="#F9A825" stroke-width="1.5"/>
                <path d="M30 70h40" stroke="#F9A825" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65l10-10M35 55l10 10" stroke="#F9A825" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'study-book',
            title: '考试书',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="2" fill="#E1F5FE" stroke="#0288D1" stroke-width="2"/>
                <path d="M30 30v40c0 0 10-5 20 0s20 0 20 0V30c0 0-10 5-20 0s-20 0-20 0z" fill="none" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M50 30v40" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 40h10M55 40h10M35 50h10M55 50h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 60l3 3 5-8M55 58h8" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 75h40v5H30v-5z" fill="#0288D1" stroke="#0288D1" stroke-width="1.5"/>
                <rect x="45" y="25" width="10" height="5" rx="1" fill="#FF5722" stroke="#BF360C" stroke-width="1"/>
                <path d="M47 25v-2h6v2" stroke="#BF360C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'comic-book',
            title: '漫画',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="2" fill="#F3E5F5" stroke="#6A1B9A" stroke-width="2"/>
                <path d="M30 30v40c0 0 10-5 20 0s20 0 20 0V30c0 0-10 5-20 0s-20 0-20 0z" fill="none" stroke="#6A1B9A" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 40h20v20H40V40z" fill="white" stroke="#9C27B0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 40l20 20M60 40l-20 20" stroke="#9C27B0" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 37h14M43 63h14" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M54 44h-3l-2 6h-2" stroke="#9C27B0" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 52a2 2 0 1 0 4 0 2 2 0 1 0-4 0" fill="#9C27B0"/>
                <path d="M30 75h40v5H30v-5z" fill="#6A1B9A" stroke="#6A1B9A" stroke-width="1.5"/>
                <path d="M45 45h3l-3 3h3" stroke="#E040FB" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'picture-book',
            title: '绘本',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="2" fill="#FFEBEE" stroke="#C62828" stroke-width="2"/>
                <path d="M30 30v40c0 0 10-5 20 0s20 0 20 0V30c0 0-10 5-20 0s-20 0-20 0z" fill="none" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30v20H35V40z" fill="white" stroke="#E53935" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 45a5 5 0 1 0 10 0 5 5 0 1 0-10 0" fill="#FFEB3B" stroke="#FBC02D" stroke-width="1"/>
                <path d="M35 60l10-10 5 5 10-10 5 5" stroke="#4CAF50" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 65h30" stroke="#E53935" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 75h40v5H30v-5z" fill="#C62828" stroke="#C62828" stroke-width="1.5"/>
                <path d="M50 40v-5" stroke="#E53935" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cd-music',
            title: 'CD音乐',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#E0F7FA" stroke="#00838F" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#B2EBF2" stroke="#00838F" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#00838F" stroke="#00ACC1" stroke-width="1"/>
                <path d="M65 35l15-5v15M65 35v15M80 30v15" stroke="#00838F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M57 43l-14 14M57 57l-14-14" stroke="#00ACC1" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#E0F7FA"/>
                <path d="M50 30v-5M50 75v-5M30 50h-5M75 50h-5" stroke="#00838F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35c0 0 5-2 10-2s10 2 10 2M40 65c0 0 5 2 10 2s10-2 10-2" stroke="#4DD0E1" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 1"/>
            </svg>`
        },
        {
            id: 'blu-ray-disc',
            title: '蓝光碟',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#E3F2FD" stroke="#1565C0" stroke-width="2"/>
                <path d="M35 35l30 30M65 35l-30 30" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="15" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#1565C0" stroke="#2196F3" stroke-width="1"/>
                <path d="M45 40h10v20H45V40z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1"/>
                <path d="M46 45l8-3v16l-8-3V45z" fill="#2196F3" stroke="#1565C0" stroke-width="1" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="2" fill="#E3F2FD"/>
                <path d="M70 35h10v30H70V35z" fill="#BBDEFB" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M70 40h10M70 45h10M70 50h10M70 55h10M70 60h10" stroke="#1565C0" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M75 35v-5M75 65v5" stroke="#1565C0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'vinyl-record',
            title: '黑胶唱片',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#263238" stroke="#212121" stroke-width="2"/>
                <circle cx="50" cy="50" r="20" fill="#37474F" stroke="#212121" stroke-width="1"/>
                <circle cx="50" cy="50" r="15" fill="#455A64" stroke="#212121" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="10" fill="#546E7A" stroke="#455A64" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="5" fill="#607D8B" stroke="#455A64" stroke-width="0.5"/>
                <circle cx="50" cy="50" r="3" fill="#CFD8DC" stroke="#90A4AE" stroke-width="0.5"/>
                <path d="M50 25v-5M50 80v-5M25 50h-5M80 50h-5" stroke="#212121" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M32 32c0 0 10-5 18-5s18 5 18 5M32 68c0 0 10 5 18 5s18-5 18-5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M60 25c5.5 0 10 4.5 10 10v30" stroke="#F44336" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <path d="M70 65l5 5-5 5" stroke="#F44336" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'game-disc',
            title: '游戏光盘',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#E8EAF6" stroke="#3949AB" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#3949AB" stroke="#5C6BC0" stroke-width="1"/>
                <path d="M40 44h20v12H40V44z" fill="#E8EAF6" stroke="#3949AB" stroke-width="1"/>
                <path d="M44 48a2 2 0 1 0 4 0 2 2 0 1 0-4 0" fill="#5C6BC0"/>
                <path d="M52 48a2 2 0 1 0 4 0 2 2 0 1 0-4 0" fill="#5C6BC0"/>
                <path d="M46 52c0 0 2 2 4 2s4-2 4-2" stroke="#5C6BC0" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#E8EAF6"/>
                <path d="M38 38l24 24M62 38L38 62" stroke="#3F51B5" stroke-width="1" stroke-linecap="round"/>
                <rect x="70" y="35" width="10" height="30" rx="2" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5"/>
                <path d="M73 40h4M73 45h4M73 50h4M73 55h4M73 60h4" stroke="#3949AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M75 35v-5M75 65v5" stroke="#3949AB" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dvd',
            title: 'DVD',
            category: 'books-media',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#FAFAFA" stroke="#616161" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#F5F5F5" stroke="#616161" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#9E9E9E" stroke="#616161" stroke-width="1"/>
                <path d="M45 42h10v16H45V42z" fill="none" stroke="#616161" stroke-width="1"/>
                <path d="M45 42l10 16M45 58l10-16" stroke="#616161" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="2" fill="#F5F5F5"/>
                <path d="M50 30v-5M50 75v-5M30 50h-5M75 50h-5" stroke="#616161" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="70" y="40" width="15" height="20" rx="2" fill="#F5F5F5" stroke="#616161" stroke-width="1.5"/>
                <path d="M73 45h9M73 50h9M73 55h9" stroke="#616161" stroke-width="1" stroke-linecap="round"/>
                <path d="M77.5 40v-5M77.5 60v5" stroke="#616161" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40l20 20M60 40L40 60" stroke="#9E9E9E" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有书籍音像图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有书籍音像图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个书籍音像图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加书籍音像图标');
        }
    }
};

// 页面加载时自动将书籍音像图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    BooksAndMediaIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BooksAndMediaIcons;
}
