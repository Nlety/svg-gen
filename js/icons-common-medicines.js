/**
 * 医疗保健图标集-常用药品
 * 遵循彩色简约线条风格
 */

const CommonMedicinesIcons = {
    // 常用药品图标集合
    icons: [
        {
            id: 'cold-medicine',
            title: '感冒药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="3" fill="#F5F5F5" stroke="#424242" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="20" rx="2" fill="#A5D6A7" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M35 50h30" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 40v20" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="30" y="32" width="40" height="3" fill="#FFEB3B" stroke="#424242" stroke-width="1.5"/>
                <path d="M40 55c0 0 3-2 10 0 7 2 10 0 10 0" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 45h24M38 65h24" stroke="#4CAF50" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 65h40" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 30v2M50 30v2M58 30v2" stroke="#FBC02D" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 73c0 0 5-5 13-5s13 5 13 5" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'fever-reducer',
            title: '退烧药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v40H40V30z" fill="#F5F5F5" stroke="#424242" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30v-5h20v5H40z" fill="#F44336" stroke="#B71C1C" stroke-width="1.5"/>
                <path d="M40 70l-5 5v5h30v-5l-5-5H40z" fill="#BDBDBD" stroke="#424242" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 35h10M45 45h10M45 55h10M45 65h10" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 25v-5" stroke="#B71C1C" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#F44336"/>
                <path d="M45 75h10" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v40" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 2"/>
                <path d="M43 35l14-5M43 45l14 5M43 55l14-5M43 65l14 5" stroke="#F44336" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 80h20" stroke="#9E9E9E" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'painkiller',
            title: '止痛药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 55l15-30 15 30-15 30L35 55z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M38 55l12-24 12 24-12 24L38 55z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 31v48" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55h30" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="55" r="3" fill="#0288D1"/>
                <path d="M44 43l12 24M56 43l-12 24" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M41 55c0 0 3-2 9 0 6 2 9 0 9 0" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 34l10 2M45 76l10-2" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 55c-3 0-5-1-5-1M62 55c3 0 5-1 5-1" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'antiinflammatory',
            title: '消炎药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#FFCC80" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M50 35v30M35 50h30" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40l20 20M60 40L40 60" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#FFA000"/>
                <path d="M42 27c0 0 8-4 16 0M42 73c0 0 8 4 16 0M27 42c0 0-4 8 0 16M73 42c0 0 4 8 0 16" stroke="#FFE082" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1"/>
                <circle cx="50" cy="30" r="2" fill="#FFC107"/>
                <circle cx="50" cy="70" r="2" fill="#FFC107"/>
                <circle cx="30" cy="50" r="2" fill="#FFC107"/>
                <circle cx="70" cy="50" r="2" fill="#FFC107"/>
            </svg>`
        },
        {
            id: 'antibiotic',
            title: '抗生素',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30h20v40H40V30z" fill="#E8F5E9" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30l-5-5h30l-5 5H40z" fill="#81C784" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70l-5 5v5h30v-5l-5-5H40z" fill="#81C784" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <circle cx="50" cy="45" r="10" fill="#A5D6A7" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M45 45h10M50 40v10" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 60v5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M44 38l12 14M56 38l-12 14" stroke="#66BB6A" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 25l20-5M40 75l20 5" stroke="#C8E6C9" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#2E7D32" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'digestive-medicine',
            title: '胃肠药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40c0-2.8 2.2-5 5-5h20c2.8 0 5 2.2 5 5v25c0 8.3-6.7 15-15 15s-15-6.7-15-15V40z" fill="#FFE0B2" stroke="#E65100" stroke-width="2"/>
                <path d="M35 45c0 0 5 5 15 5s15-5 15-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55c0 0 5 5 15 5s15-5 15-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65c0 0 5 5 15 5s15-5 15-5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v25" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 35v-5h16v5" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 70c0 0 5 3 10 0" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="43" cy="50" r="2" fill="#FB8C00"/>
                <circle cx="57" cy="50" r="2" fill="#FB8C00"/>
                <circle cx="43" cy="60" r="2" fill="#FB8C00"/>
                <circle cx="57" cy="60" r="2" fill="#FB8C00"/>
                <path d="M48 30h4" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cough-syrup',
            title: '止咳药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v35H40V35z" fill="#E3F2FD" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35l-5-10h30l-5 10H40z" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70l-5 10h30l-5-10H40z" fill="#90CAF9" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M44 50c0 0 3-5 12 0M44 60c0 0 3-5 12 0" stroke="#2196F3" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v35" stroke="#1565C0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 25h30" stroke="#1565C0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#1565C0" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 40l10 5M45 50l10 5M45 60l10 5" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'eye-drops',
            title: '眼药水',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v25H45V30z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5h10v5H45z" fill="#0288D1" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 55l-10 20h30l-10-20H45z" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 25v5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#29B6F6"/>
                <path d="M48 20h4" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35h10M45 45h10" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v25" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 65h20" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75h10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 55c0 0 3 10-5 15M50 55c0 0-3 10 5 15" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 75h30" stroke="#0288D1" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'band-aid',
            title: '创可贴',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="20" rx="5" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" transform="rotate(45 50 50)"/>
                <rect x="40" y="45" width="20" height="10" rx="2" fill="#FFFFFF" stroke="#E65100" stroke-width="1" transform="rotate(45 50 50)"/>
                <circle cx="42.5" cy="42.5" r="2.5" fill="#FB8C00" transform="rotate(45 50 50)"/>
                <circle cx="50" cy="50" r="2.5" fill="#FB8C00"/>
                <circle cx="57.5" cy="57.5" r="2.5" fill="#FB8C00" transform="rotate(45 50 50)"/>
                <path d="M36 36l28 28M41 31l28 28M31 41l28 28" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round"/>
                <path d="M43 43l14 14M57 43l-14 14" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50l30-15M35 65l30-15" stroke="#FFE0B2" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'vitamins',
            title: '维生素',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="15" fill="#FFF9C4" stroke="#F9A825" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="20" rx="10" fill="#FFEB3B" stroke="#F9A825" stroke-width="1.5"/>
                <text x="50" y="55" font-family="Arial" font-size="12" text-anchor="middle" fill="#F57F17" font-weight="bold">C</text>
                <circle cx="43" cy="50" r="3" fill="#FFFFFF" stroke="#F9A825" stroke-width="1"/>
                <circle cx="57" cy="50" r="3" fill="#FFFFFF" stroke="#F9A825" stroke-width="1"/>
                <path d="M35 50h5M60 50h5" stroke="#F9A825" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 43c0 0 5-1 10 0s10 0 10 0" stroke="#FFF9C4" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 57c0 0 5 1 10 0s10 0 10 0" stroke="#FFF9C4" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 36c0 0 10-4 30 0M35 64c0 0 10 4 30 0" stroke="#FFE082" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'calcium-tablets',
            title: '钙片',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#F5F5F5" stroke="#424242" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#E0E0E0" stroke="#424242" stroke-width="1.5"/>
                <path d="M45 44h-2l-3 12h2l1-4h4l1 4h2l-3-12h-2zm-1.5 6l1.5-6 1.5 6h-3z" fill="#424242"/>
                <path d="M53 44h5c1.1 0 2 0.9 2 2s-0.9 2-2 2h-5v-4zm0 6h5c1.1 0 2 0.9 2 2s-0.9 2-2 2h-7v-12h2v8z" fill="#424242"/>
                <circle cx="50" cy="33" r="2" fill="#BDBDBD"/>
                <circle cx="50" cy="67" r="2" fill="#BDBDBD"/>
                <circle cx="33" cy="50" r="2" fill="#BDBDBD"/>
                <circle cx="67" cy="50" r="2" fill="#BDBDBD"/>
                <path d="M42 33l16-2M42 67l16 2M33 42l-2 16M67 42l2 16" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v5M50 60v5M35 50h5M60 50h5" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'protein-powder',
            title: '蛋白粉',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v30H35V40z" fill="#F5F5F5" stroke="#424242" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40l5-10h20l5 10H35z" fill="#BA68C8" stroke="#6A1B9A" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M35 70l5 10h20l5-10H35z" fill="#BA68C8" stroke="#6A1B9A" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 45h20M40 55h20M40 65h20" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 40v30" stroke="#9575CD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 40c0 0 5-3 10 0M45 70c0 0 5 3 10 0" stroke="#D1C4E9" stroke-width="1" stroke-linecap="round"/>
                <text x="50" y="58" font-family="Arial" font-size="10" text-anchor="middle" fill="#9C27B0" font-weight="bold">PRO</text>
                <path d="M40 30l20-5M40 80l20 5" stroke="#E1BEE7" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'fish-oil',
            title: '鱼肝油',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="15" ry="20" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                <path d="M35 50c0-11 7-20 15-20s15 9 15 20" fill="#FFE082" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M45 40c0 0 5-2 10 0M45 60c0 0 5 2 10 0" stroke="#FFCA28" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v40" stroke="#FFA000" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 45l20 2M40 55l20-2" stroke="#FFD54F" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#FFB300"/>
                <text x="50" y="52" font-family="Arial" font-size="6" text-anchor="middle" fill="#FFFFFF" font-weight="bold">D3</text>
                <path d="M40 35c0 0 5-2 20 0M40 65c0 0 5 2 20 0" stroke="#FFF8E1" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 70v5M50 25v5" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75h10M45 25h10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'health-supplement',
            title: '保健品',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="35" width="30" height="30" rx="5" fill="#E8F5E9" stroke="#2E7D32" stroke-width="2"/>
                <rect x="40" y="40" width="20" height="20" rx="3" fill="#A5D6A7" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M40 50h20M50 40v20" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 53l6-6M53 53l-6-6" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="43" cy="43" r="2" fill="#4CAF50"/>
                <circle cx="57" cy="43" r="2" fill="#4CAF50"/>
                <circle cx="43" cy="57" r="2" fill="#4CAF50"/>
                <circle cx="57" cy="57" r="2" fill="#4CAF50"/>
                <path d="M35 30c0 0 10-5 30 0M35 70c0 0 10 5 30 0" stroke="#C8E6C9" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 35c0 0 5-10 0-30M70 35c0 0-5-10 0-30" stroke="#C8E6C9" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
                <path d="M30 65c0 0 5 10 0 30M70 65c0 0-5 10 0 30" stroke="#C8E6C9" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 2"/>
            </svg>`
        },
        {
            id: 'medicated-patch',
            title: '膏药',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="35" width="40" height="30" rx="3" fill="#CFD8DC" stroke="#546E7A" stroke-width="2"/>
                <rect x="35" y="40" width="30" height="20" rx="2" fill="#B0BEC5" stroke="#546E7A" stroke-width="1.5"/>
                <path d="M35 50h30M50 40v20" stroke="#546E7A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 45l20 10M40 55l20-10" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35c0 0 8-8 14 0M65 35c0 0-8-8-14 0" stroke="#ECEFF1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65c0 0 8 8 14 0M65 65c0 0-8 8-14 0" stroke="#ECEFF1" stroke-width="1.5" stroke-linecap="round"/>
                <text x="50" y="52" font-family="Arial" font-size="6" text-anchor="middle" fill="#37474F" font-weight="bold">中药</text>
                <path d="M42 40h16M42 60h16" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
                <path d="M28 43l2-2M28 57l2 2M72 43l-2-2M72 57l-2 2" stroke="#90A4AE" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'medicinal-liquor',
            title: '药酒',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 35h20v35H40V35z" fill="#FFCCBC" stroke="#D84315" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35l-5-10h30l-5 10H40z" fill="#D84315" stroke="#D84315" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 70l-5 5v5h30v-5l-5-5H40z" fill="#D84315" stroke="#D84315" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 50h20M40 60h20" stroke="#FF5722" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40h10M45 45h10M45 55h10M45 65h10" stroke="#FFAB91" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 35v35" stroke="#FF5722" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M42 43c0 0 8 2 16 0M42 53c0 0 8-2 16 0M42 63c0 0 8 2 16 0" stroke="#FFAB91" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 25v-5M55 25v-5" stroke="#D84315" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 20h10" stroke="#D84315" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 80h30" stroke="#BF360C" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'nasal-drops',
            title: '滴鼻剂',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v20H45V30z" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 50l-5 5v5h20v-5l-5-5H45z" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5h10v5H45z" fill="#0288D1" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M50 25v-5" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="20" r="2" fill="#29B6F6"/>
                <path d="M45 35h10M45 45h10" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60h20" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 60v10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 70h6" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 70l-2 8M50 70l2 8" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 78h4" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v20" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M45 45l10-10M45 35l10 10" stroke="#81D4FA" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ear-drops',
            title: '滴耳剂',
            category: 'common-medicines',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 30h10v25H45V30z" fill="#E8EAF6" stroke="#3949AB" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5h10v5H45z" fill="#3949AB" stroke="#3949AB" stroke-width="1.5"/>
                <path d="M45 55l-5 5v5h20v-5l-5-5H45z" fill="#C5CAE9" stroke="#3949AB" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M50 25v5" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="2" fill="#7986CB"/>
                <path d="M45 35h10M45 45h10" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v25" stroke="#7986CB" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 65h20" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 65c5 0 10 10 0 15" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M45 65c-5 0-10 10 0 15" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M45 75h10" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 75l3 3M60 75l-3 3" stroke="#7986CB" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 20h4" stroke="#3949AB" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有常用药品图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有常用药品图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个常用药品图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加常用药品图标');
        }
    }
};

// 页面加载时自动将常用药品图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    CommonMedicinesIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CommonMedicinesIcons;
}
