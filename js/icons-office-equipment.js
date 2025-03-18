/**
 * 办公设备图标集
 * 遵循彩色简约线条风格
 */

const OfficeEquipmentIcons = {
    // 办公设备图标集合
    icons: [
        {
            id: 'printer',
            title: '打印机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v25H30V40z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 30h30v10H35V30z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 65h30v15H35V65z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45h20M40 50h20M40 55h12" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="65" cy="50" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1"/>
                <path d="M60 50h-2M70 50h-2" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <rect x="40" y="70" width="20" height="5" fill="#90A4AE" stroke="#455A64" stroke-width="1"/>
                <path d="M43 40v-5M57 40v-5M43 65v-5M57 65v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45h5M65 45h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'copier',
            title: '复印机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v35H25V40z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 20h40v20H30V20z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="45" width="30" height="10" rx="1" fill="#263238" stroke="#455A64" stroke-width="1"/>
                <path d="M40 50h20" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M70 45h-2M70 50h-2M70 55h-2" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <circle cx="73" cy="50" r="2" fill="#4CAF50"/>
                <path d="M30 60h40" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 65h20M30 70h15" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 25h30v10H35V25z" fill="#90A4AE" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 30h20" stroke="#ECEFF1" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 75v-5M70 75v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'scanner',
            title: '扫描仪',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45h50v10H25V45z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30h40v15H30V30z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30v-5h40v5" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="35" y="35" width="30" height="5" fill="#B0BEC5" stroke="#455A64" stroke-width="1"/>
                <path d="M40 40l20-5M60 40l-20-5" stroke="#78909C" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M30 50h5M65 50h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 50h30" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 45v10M30 45v10" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <circle cx="70" cy="50" r="2" fill="#4FC3F7"/>
                <path d="M25 55h50v10H25V55z" fill="#546E7A" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 60h10M45 60h15" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'paper-shredder',
            title: '碎纸机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v40H30V35z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 25h30v10H35V25z" fill="#90A4AE" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 75h30v5H35v-5z" fill="#78909C" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35v-5M60 35v-5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 45h30" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 50v20M43 50v15M48 50v18M53 50v12M58 50v17M63 50v15" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 3"/>
                <path d="M40 40h20" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 29h12" stroke="#ECEFF1" stroke-width="1" stroke-linecap="round"/>
                <circle cx="40" cy="40" r="2" fill="#4CAF50"/>
                <path d="M45 25v-5h10v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'projector',
            title: '投影仪',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45h40v15H30V45z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 60h30v5H35v-5z" fill="#78909C" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="50" cy="52.5" r="5" fill="#B0BEC5" stroke="#263238" stroke-width="1.5"/>
                <path d="M70 45h5v15h-5V45z" fill="#90A4AE" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M75 50h10" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M85 40l-15 20M85 60L70 40" stroke="#FFD54F" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 45h5v15h-5V45z" fill="#90A4AE" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M15 50h10" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50h20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <circle cx="65" cy="50" r="2" fill="#4FC3F7"/>
                <circle cx="35" cy="50" r="2" fill="#4CAF50"/>
                <path d="M45 65v5M55 65v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 70h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'whiteboard',
            title: '白板',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 25h50v40H25V25z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M20 65h60v5H20v-5z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 70v10M55 70v10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 80h20" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 35l15 15M65 35l-15 15" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45h5M40 55h5" stroke="#2196F3" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 45h15" stroke="#4CAF50" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 30h40M30 40h40M30 50h40M30 60h40" stroke="#CFD8DC" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="3 3"/>
                <path d="M40 30v30M50 30v30M60 30v30" stroke="#CFD8DC" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="3 3"/>
                <rect x="70" y="40" width="5" height="10" rx="1" fill="#F44336" stroke="#D32F2F" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'attendance-machine',
            title: '考勤机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v40H35V30z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <rect x="40" y="35" width="20" height="10" rx="1" fill="#E0F7FA" stroke="#0097A7" stroke-width="1.5"/>
                <path d="M40 50h20M40 55h20" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="42.5" y="60" width="15" height="5" rx="1" fill="#26A69A" stroke="#00897B" stroke-width="1"/>
                <path d="M40 70h20" stroke="#B0BEC5" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40h10M45 45h5" stroke="#0097A7" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 80v-10M50 30v-5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 75h20" stroke="#263238" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="62.5" r="1.5" fill="#E0F2F1"/>
                <path d="M45 65h10" stroke="#B2DFDB" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'binding-machine',
            title: '装订机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h50v10H25V35z" fill="#546E7A" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 45h40v5H30v-5z" fill="#78909C" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 50h40v25H30V50z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 55h30v15H35V55z" fill="#ECEFF1" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M34 40a2 2 0 1 1 4 0 2 2 0 1 1-4 0M42 40a2 2 0 1 1 4 0 2 2 0 1 1-4 0M50 40a2 2 0 1 1 4 0 2 2 0 1 1-4 0M58 40a2 2 0 1 1 4 0 2 2 0 1 1-4 0M66 40a2 2 0 1 1 4 0 2 2 0 1 1-4 0" fill="#ECEFF1" stroke="#263238" stroke-width="1"/>
                <path d="M36 35v-5M44 35v-5M52 35v-5M60 35v-5M68 35v-5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60h20M40 65h20" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 75h5M55 75h5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'laminator',
            title: '塑封机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v20H25V40z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 35h40v5H30v-5z" fill="#78909C" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 60h40v5H30v-5z" fill="#78909C" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35v-10h10v10" fill="#ECEFF1" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 65v10h10V65" fill="#ECEFF1" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h10M40 50h15M40 55h5" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="65" cy="45" r="2" fill="#4CAF50"/>
                <circle cx="65" cy="55" r="2" fill="#F44336"/>
                <path d="M65 45h5M65 50h5M65 55h5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45v10" stroke="#90A4AE" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M50 45v-5M50 60v5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'money-counter',
            title: '点钞机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h40v20H30V40z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40v-5h40v5" fill="#78909C" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 30h30v5H35v-5z" fill="#ECEFF1" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="35" y="45" width="30" height="10" rx="1" fill="#B0BEC5" stroke="#263238" stroke-width="1"/>
                <path d="M40 50h20" stroke="#ECEFF1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 60h15M55 60h10" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M70 50h-5M30 50h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30v-5h20v5" stroke="#263238" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="65" cy="60" r="2" fill="#4CAF50"/>
                <path d="M25 65h50v5H25v-5z" fill="#78909C" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 65v-5M65 65v-5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        // 新增办公设备图标
        {
            id: 'telephone',
            title: '电话机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-5 2-10 7-10h26c5 0 7 5 7 10v15c0 5-2 10-7 10H37c-5 0-7-5-7-10V45z" fill="#B0BEC5" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 35h30v15H35V35z" fill="#78909C" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M37 40h26M37 45h26" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 65c6 0 6-10 6-10h18s0 10 6 10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="40" y="55" width="20" height="5" rx="1" fill="#4CAF50" stroke="#2E7D32" stroke-width="1"/>
                <path d="M45 65v5M55 65v5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="43" cy="37.5" r="1" fill="#4FC3F7"/>
                <circle cx="48" cy="37.5" r="1" fill="#4FC3F7"/>
                <circle cx="53" cy="37.5" r="1" fill="#4FC3F7"/>
                <circle cx="58" cy="37.5" r="1" fill="#4FC3F7"/>
                <path d="M40 57.5h20" stroke="#81C784" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'fax-machine',
            title: '传真机',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v25H25V40z" fill="#546E7A" stroke="#37474F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 30h40v10H30V30z" fill="#ECEFF1" stroke="#37474F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 65h40v10H30V65z" fill="#ECEFF1" stroke="#37474F" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="45" width="30" height="15" rx="1" fill="#ECEFF1" stroke="#37474F" stroke-width="1.5"/>
                <path d="M40 50h20M40 55h15" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <circle cx="60" cy="55" r="2" fill="#4CAF50"/>
                <path d="M70 50h-5M70 45h-5M70 55h-5" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35h20" stroke="#B0BEC5" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 40v-5M35 35v-5h30v5" stroke="#37474F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 65v-5M70 65v-5" stroke="#37474F" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'conference-speaker',
            title: '会议音箱',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v40H35V30z" fill="#455A64" stroke="#263238" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="50" cy="40" r="8" fill="#CFD8DC" stroke="#263238" stroke-width="1.5"/>
                <circle cx="50" cy="40" r="4" fill="#90A4AE" stroke="#263238" stroke-width="1"/>
                <circle cx="50" cy="60" r="6" fill="#CFD8DC" stroke="#263238" stroke-width="1.5"/>
                <circle cx="50" cy="60" r="3" fill="#90A4AE" stroke="#263238" stroke-width="1"/>
                <path d="M35 50h30" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M42 30C30 40 30 60 42 70M58 30c12 10 12 30 0 40" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
                <path d="M45 70h10M45 75h10" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 70v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="40" r="1" fill="#ECEFF1"/>
                <circle cx="50" cy="60" r="1" fill="#ECEFF1"/>
                <path d="M35 35h30M35 45h30M35 55h30M35 65h30" stroke="#37474F" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'electronic-whiteboard',
            title: '电子白板',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 25h60v40H20V25z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 65h50v5H25v-5z" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 70v10M55 70v10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 80h20" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 30h50v30H25V30z" fill="#FFF" stroke="#455A64" stroke-width="1"/>
                <path d="M30 35h40v20H30V35z" fill="#E3F2FD" stroke="#2196F3" stroke-width="0.75" stroke-dasharray="2 1"/>
                <path d="M35 40l10 10M65 40l-20 15" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45h20" stroke="#4CAF50" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="45" cy="50" r="3" fill="#FFEB3B" stroke="#FFC107" stroke-width="1"/>
                <path d="M75 35h-5v5M75 50h-5M75 45h-5" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <rect x="75" y="35" width="3" height="15" rx="1" fill="#FF5722" stroke="#E64A19" stroke-width="0.75"/>
            </svg>`
        },
        {
            id: 'office-chair',
            title: '办公座椅',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35h30v25H35V35z" fill="#5D4037" stroke="#3E2723" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40h40v5H30v-5z" fill="#795548" stroke="#3E2723" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 60h30v5H35v-5z" fill="#795548" stroke="#3E2723" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 65v10M60 65v10" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <path d="M37 75h6M57 75h6" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 25v10M60 25v10" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 25h30" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/>
                <path d="M38 45c0 0 12 5 24 0M38 55c0 0 12 5 24 0" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 35v25" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M52 35v25" stroke="#8D6E63" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'portable-hard-drive',
            title: '移动硬盘',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="25" rx="2" fill="#455A64" stroke="#263238" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="15" rx="1" fill="#CFD8DC" stroke="#263238" stroke-width="1"/>
                <circle cx="60" cy="47.5" r="2" fill="#4CAF50"/>
                <path d="M37 47.5h26" stroke="#90A4AE" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M37 43h26M37 52h26" stroke="#90A4AE" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 1"/>
                <rect x="40" y="60" width="20" height="10" rx="1" fill="#CFD8DC" stroke="#263238" stroke-width="1.5"/>
                <path d="M45 65h10" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 60v-5M50 70v5" stroke="#263238" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 35v-5h10v5" stroke="#263238" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'filing-cabinet',
            title: '文件柜',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 25h40v60H30V25z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 45h40M30 65h40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <rect x="45" y="35" width="10" height="4" rx="1" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
                <rect x="45" y="55" width="10" height="4" rx="1" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
                <rect x="45" y="75" width="10" height="4" rx="1" fill="#CFD8DC" stroke="#455A64" stroke-width="1"/>
                <path d="M35 35h5M60 35h5M35 55h5M60 55h5M35 75h5M60 75h5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 85h40" stroke="#455A64" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M35 30v10M35 50v10M35 70v10M65 30v10M65 50v10M65 70v10" stroke="#78909C" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'safe-box',
            title: '保险箱',
            category: 'office-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="30" width="50" height="40" rx="2" fill="#455A64" stroke="#263238" stroke-width="2.5"/>
                <rect x="30" y="35" width="40" height="30" rx="1" fill="#37474F" stroke="#263238" stroke-width="1.5"/>
                <path d="M60 50c0 5.52-4.48 10-10 10s-10-4.48-10-10 4.48-10 10-10 10 4.48 10 10z" fill="none" stroke="#CFD8DC" stroke-width="2"/>
                <path d="M54 50c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4 4 1.79 4 4z" fill="#263238" stroke="#CFD8DC" stroke-width="1"/>
                <path d="M47 47l-4-4M53 47l4-4M47 53l-4 4M53 53l4 4" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="72" y="45" width="5" height="10" rx="1" fill="#78909C" stroke="#263238" stroke-width="1"/>
                <path d="M60 35h5v5h-5zM55 35h-5v5h5zM35 40h10M35 45h5" stroke="#546E7A" stroke-width="1" stroke-linecap="round"/>
                <path d="M77 48v4M77 50h-5" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 70v5h50v-5" fill="#546E7A" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>`
        }
    ],
    
    // 获取所有办公设备图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有办公设备图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个办公设备图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加办公设备图标');
        }
    }
};

// 页面加载时自动将办公设备图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    OfficeEquipmentIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OfficeEquipmentIcons;
}
