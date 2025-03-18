/**
 * 美妆个护图标集 - 个人护理部分
 * 遵循彩色简约线条风格
 */

const PersonalCareIcons = {
    // 个人护理图标集合
    icons: [
        {
            id: 'shower-gel',
            title: '沐浴露',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v40c0 0 0 5-15 5s-15-5-15-5V40z" fill="#B3E5FC" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <rect x="40" y="45" width="20" height="30" rx="3" fill="#E1F5FE" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M35 55h30M35 65h30" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 55h20M40 65h20" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v-5c0-2.5 2.5-5 10-5s10 2.5 10 5v5" fill="#81D4FA" stroke="#0288D1" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M40 75c0 0 5 3 10 3s10-3 10-3" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 60c-1-1-1-3 1-3s3 1 3 3" fill="#FFFFFF" opacity="0.7"/>
                <path d="M53 50c-1-1-1-3 1-3s3 1 3 3" fill="#FFFFFF" opacity="0.7"/>
                <path d="M45 52c0 0 5-3 10 0" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 70c0 0 3-2 5-2s5 2 5 2" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'soap',
            title: '香皂',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="5" fill="#FFCDD2" stroke="#E53935" stroke-width="2"/>
                <rect x="35" y="45" width="30" height="10" rx="3" fill="#FFEBEE" stroke="#E53935" stroke-width="1.5"/>
                <ellipse cx="50" cy="60" rx="20" ry="5" fill="#EF9A9A" stroke="#E53935" stroke-width="1.5"/>
                <path d="M30 50h40" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 50c0-2.5 6-5 15-5s15 2.5 15 5" stroke="#F44336" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45h20" stroke="#F44336" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 50c0 0 3-2 8-2s8 2 8 2" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <ellipse cx="50" cy="50" rx="5" ry="2" fill="#FFFFFF" opacity="0.5"/>
                <path d="M40 40v-5c0-2.5 4-5 10-5s10 2.5 10 5v5" stroke="#E53935" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 45c-2.5 0-2.5 2.5-2.5 5s0 5 2.5 5M65 45c2.5 0 2.5 2.5 2.5 5s0 5-2.5 5" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'toothbrush',
            title: '牙刷',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 60l5-40h10l5 40H30z" fill="#64B5F6" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="60" width="10" height="20" rx="5" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M30 30h20M30 40h20M30 50h20" stroke="#90CAF9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 25h10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 25v-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="37" y="65" width="6" height="10" rx="3" fill="#FFFFFF" stroke="#90CAF9" stroke-width="1"/>
                <path d="M37 60h6" stroke="#90CAF9" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 30c0 0 5 5 10 0M35 40c0 0 5-5 10 0M35 50c0 0 5 5 10 0" stroke="#90CAF9" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 20l5 5M45 20l-5 5" stroke="#1976D2" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'toothpaste',
            title: '牙膏',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40h30v30c0 5-5 10-15 10s-15-5-15-10V40z" fill="#B39DDB" stroke="#5E35B1" stroke-width="2" stroke-linejoin="round"/>
                <rect x="35" y="45" width="20" height="25" rx="3" fill="#EDE7F6" stroke="#5E35B1" stroke-width="1.5"/>
                <path d="M30 50h30M30 60h30" stroke="#9575CD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 50h10M40 60h10" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5h-10v-10h20v10h-10v5" fill="#7E57C2" stroke="#5E35B1" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="35" y="15" width="10" height="10" rx="1" fill="#EDE7F6" stroke="#5E35B1" stroke-width="1.5"/>
                <path d="M35 20h10" stroke="#9575CD" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 75c0 0 5 3 15 3s15-3 15-3" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65c0 0 5 5 10 0s10 0 10-5" stroke="#9575CD" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 55c0 0 5-3 10 0s10-3 10-3" stroke="#9575CD" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`
        },
        {
            id: 'mouthwash',
            title: '漱口水',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v40h-30V40z" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45h20v30H40V45z" fill="#E8F5E9" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M35 50h30M35 60h30M35 70h30" stroke="#66BB6A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 75c0 0 5 3 10 3s10-3 10-3" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 55h10M45 65h10" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v-5c0-2.5 2.5-5 10-5s10 2.5 10 5v5" fill="#A5D6A7" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 30v-5h10v5" fill="#81C784" stroke="#2E7D32" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="45" y="20" width="10" height="5" rx="1" fill="#4CAF50" stroke="#2E7D32" stroke-width="1"/>
                <path d="M45 60c0 0 3-3 5-3s5 3 5 3" stroke="#81C784" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 50c0 0 5-3 10 0s10-3 10-3" stroke="#81C784" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <ellipse cx="50" cy="52" rx="5" ry="2" fill="#FFFFFF" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'razor',
            title: '剃须刀',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="55" width="40" height="10" rx="5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="35" y="45" width="30" height="10" rx="2" fill="#78909C" stroke="#263238" stroke-width="1.5"/>
                <path d="M35 45l-5 5c0 0-5 0-5 5h40c0-5-5-5-5-5l-5-5H35z" fill="#B0BEC5" stroke="#263238" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M60 50l5 5M40 50l-5 5" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 45v-15h20v15" stroke="#263238" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="42.5" y="30" width="15" height="15" rx="1" fill="#B0BEC5" stroke="#263238" stroke-width="1"/>
                <path d="M42.5 35h15M42.5 40h15" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55h20" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 60h30" stroke="#37474F" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 50h20M40 52.5h20M40 55h20" stroke="#546E7A" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'hand-wash',
            title: '洗手液',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="40" rx="2" fill="#BBDEFB" stroke="#1976D2" stroke-width="2"/>
                <rect x="40" y="45" width="20" height="30" rx="1" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M35 55h30M35 65h30" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 55h10M45 65h10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5h10v5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="43" y="30" width="14" height="5" rx="2" fill="#1E88E5" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M50 30v-5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="22" r="2" fill="#90CAF9" stroke="#1976D2" stroke-width="1"/>
                <path d="M40 75c0 0 5 3 10 3s10-3 10-3" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <ellipse cx="50" cy="50" rx="5" ry="3" fill="#FFFFFF" opacity="0.4"/>
                <path d="M43 60c-1-1-1-3 1-3s3 1 3 3" fill="#FFFFFF" opacity="0.4"/>
                <path d="M47 50c0 0 3-2 6 0" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 70c0 0 2-2 5-2s5 2 5 2" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'wipes',
            title: '湿巾',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="30" rx="2" fill="#E0E0E0" stroke="#757575" stroke-width="2"/>
                <path d="M35 45h30v20H35V45z" fill="#F5F5F5" stroke="#757575" stroke-width="1.5"/>
                <rect x="37.5" y="50" width="25" height="10" rx="1" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M30 55h40" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 55h30" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h30M35 60h30" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 45v20M50 45v20M60 45v20" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 3"/>
                <path d="M40 40v-5c0-2.5 3-5 10-5s10 2.5 10 5v5" stroke="#757575" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 70c0 0 5-2 10-2s10 2 10 2" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 55v-10" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'cotton-swabs',
            title: '棉签',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="45" width="40" height="10" rx="5" fill="#E0E0E0" stroke="#757575" stroke-width="1.5"/>
                <path d="M25 48c0-1.5 1.5-3 3-3s3 1.5 3 3s-1.5 3-3 3s-3-1.5-3-3z" fill="#FFFFFF" stroke="#757575" stroke-width="1"/>
                <path d="M69 48c0-1.5 1.5-3 3-3s3 1.5 3 3s-1.5 3-3 3s-3-1.5-3-3z" fill="#FFFFFF" stroke="#757575" stroke-width="1"/>
                <path d="M31 48h38" stroke="#9E9E9E" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 45l-3 3l3 3M70 45l3 3l-3 3" stroke="#BDBDBD" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 45v10M50 45v10M60 45v10" stroke="#BDBDBD" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
                <ellipse cx="28" cy="48" rx="2" ry="1.5" fill="#FFFFFF" opacity="0.5"/>
                <ellipse cx="72" cy="48" rx="2" ry="1.5" fill="#FFFFFF" opacity="0.5"/>
            </svg>`
        },
        {
            id: 'epilator',
            title: '脱毛器',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="35" width="20" height="40" rx="5" fill="#F48FB1" stroke="#D81B60" stroke-width="2"/>
                <rect x="42" y="40" width="16" height="30" rx="3" fill="#FCE4EC" stroke="#D81B60" stroke-width="1.5"/>
                <path d="M40 50h20M40 60h20" stroke="#EC407A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M42 45h16M42 55h16M42 65h16" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40c0 0 5-2 10 0M45 70c0 0 5 2 10 0" stroke="#EC407A" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="30" r="5" fill="#F48FB1" stroke="#D81B60" stroke-width="1.5"/>
                <path d="M50 35v-10M45 30h10" stroke="#D81B60" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 45l2 2l2-2l2 2l2-2M45 55l2 2l2-2l2 2l2-2M45 65l2 2l2-2l2 2l2-2" stroke="#EC407A" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 75c0 0 3 2 8 2s8-2 8-2" stroke="#F06292" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sanitary-pad',
            title: '卫生巾',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-2.5 2.5-5 5-5h30c2.5 0 5 2.5 5 5v10c0 2.5-2.5 5-5 5H35c-2.5 0-5-2.5-5-5V45z" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45c0-1 1-2 2-2h26c1 0 2 1 2 2v10c0 1-1 2-2 2H37c-1 0-2-1-2-2V45z" fill="#F3E5F6" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M30 50h40" stroke="#AB47BC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M40 43v14M50 43v14M60 43v14" stroke="#CE93D8" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 55c0 0 5-2 15-2s15 2 15 2" stroke="#AB47BC" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45c0 0 5 2 15 2s15-2 15-2" stroke="#AB47BC" stroke-width="1" stroke-linecap="round"/>
                <path d="M37 43l-2 2M63 43l2 2M37 57l-2-2M63 57l2-2" stroke="#8E24AA" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sanitary-tampon',
            title: '卫生棉',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="45" y="30" width="10" height="40" rx="5" fill="#F3E5F5" stroke="#8E24AA" stroke-width="2"/>
                <path d="M45 50h10M45 60h10" stroke="#AB47BC" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M47.5 30h5v35h-5V30z" fill="#E1BEE7" stroke="#8E24AA" stroke-width="1"/>
                <ellipse cx="50" cy="70" rx="5" ry="3" fill="#CE93D8" stroke="#8E24AA" stroke-width="1.5"/>
                <path d="M50 70v5" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 75l3 3l3-3" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 30v-5c0-2.5 2.5-5 5-5s5 2.5 5 5v5" stroke="#8E24AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M47.5 40h5M47.5 50h5M47.5 60h5" stroke="#CE93D8" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 20c-1 0-2 1-2 2.5s1 2.5 2 2.5s2-1 2-2.5s-1-2.5-2-2.5z" fill="#F3E5F5" stroke="#8E24AA" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'toilet-paper',
            title: '卫生纸',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35c0-2.5 5-5 15-5s15 2.5 15 5v30c0 2.5-5 5-15 5s-15-2.5-15-5V35z" fill="#E0E0E0" stroke="#757575" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 35c0-1 4-2.5 10-2.5s10 1.5 10 2.5v30c0 1-4 2.5-10 2.5s-10-1.5-10-2.5V35z" fill="#F5F5F5" stroke="#757575" stroke-width="1.5"/>
                <ellipse cx="50" cy="35" rx="15" ry="5" fill="#EEEEEE" stroke="#757575" stroke-width="1.5"/>
                <ellipse cx="50" cy="35" rx="10" ry="2.5" fill="#FAFAFA" stroke="#757575" stroke-width="1"/>
                <path d="M35 35v10M65 35v10" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 35v30M60 35v30" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <ellipse cx="50" cy="65" rx="15" ry="5" fill="none" stroke="#9E9E9E" stroke-width="1" stroke-dasharray="2 2"/>
                <path d="M35 45c0 2.5 5 5 15 5s15-2.5 15-5" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <ellipse cx="50" cy="35" rx="2.5" ry="1" fill="#F5F5F5"/>
            </svg>`
        },
        {
            id: 'mosquito-spray',
            title: '防蚊喷雾',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="40" width="20" height="40" rx="2" fill="#C5E1A5" stroke="#558B2F" stroke-width="2"/>
                <rect x="42" y="45" width="16" height="30" rx="1" fill="#F1F8E9" stroke="#558B2F" stroke-width="1.5"/>
                <path d="M40 55h20M40 65h20" stroke="#7CB342" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10M45 60h10M45 70h10" stroke="#8BC34A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5c0-1 2.5-2 5-2s5 1 5 2v5" stroke="#558B2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 35v-5h10v5" stroke="#558B2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="47" y="23" width="6" height="7" rx="1" fill="#AED581" stroke="#558B2F" stroke-width="1.5"/>
                <path d="M50 23v-3" stroke="#558B2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M47 27h6" stroke="#7CB342" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40c0 0 2.5-5 10-5M30 45c0 0 2.5-2.5 10-2.5" stroke="#7CB342" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 42.5l-2 2M28 44.5l-3 1M25 45.5l-2-1" stroke="#7CB342" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 80c0 0 2.5 2 5 2s5-2 5-2" stroke="#8BC34A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'after-sun',
            title: '晒后修复',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="40" width="20" height="40" rx="3" fill="#B39DDB" stroke="#5E35B1" stroke-width="2"/>
                <rect x="42" y="45" width="16" height="30" rx="2" fill="#EDE7F6" stroke="#5E35B1" stroke-width="1.5"/>
                <path d="M40 55h20M40 65h20" stroke="#9575CD" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10M45 60h10" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5h10v5" stroke="#5E35B1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="25" r="10" fill="#FFCA28" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M50 35v-5" stroke="#5E35B1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 25h16M50 17v16" stroke="#FFA000" stroke-width="1" stroke-linecap="round"/>
                <path d="M43.93 31.07l-3.54 3.54M56.07 31.07l3.54 3.54M43.93 18.93l-3.54-3.54M56.07 18.93l3.54-3.54" stroke="#FF8F00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 75c0 0 3 2 5 2s5-2 5-2" stroke="#9575CD" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 70c0 0 2-2 5-2s5 2 5 2" stroke="#9575CD" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'foot-care',
            title: '足部护理',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="40" rx="3" fill="#80DEEA" stroke="#0097A7" stroke-width="2"/>
                <rect x="40" y="45" width="20" height="30" rx="2" fill="#E0F7FA" stroke="#0097A7" stroke-width="1.5"/>
                <path d="M35 55h30M35 65h30" stroke="#26C6DA" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10M45 60h10" stroke="#26C6DA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v-5h10v5" stroke="#0097A7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M48 30c-2 0-3 1-3 5h10c0-4-1-5-3-5h-4z" fill="#B2EBF2" stroke="#0097A7" stroke-width="1.5"/>
                <path d="M45 35c0 0 2-8 10 0" stroke="#00ACC1" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 70h10M45 75h10" stroke="#4DD0E1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 75c0 0 5 5 10 0s10 0 10-5" stroke="#00BCD4" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 65c0-2 2.5-5 5-5s5 3 5 5" fill="#B2EBF2" opacity="0.5"/>
                <path d="M45 55c0 0 3-2 5-2s5 2 5 2" stroke="#4DD0E1" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'laundry-detergent',
            title: '洗衣液',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 40h30v40c0 0-5 5-15 5s-15-5-15-5V40z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45h20v30H40V45z" fill="#E3F2FD" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M35 55h30M35 65h30" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10M45 60h10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v-5c0-2.5 2.5-5 10-5s10 2.5 10 5v5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M45 30v-5c0-2.5 2.5-5 5-5s5 2.5 5 5v5" fill="#90CAF9" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M45 25h10" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <circle cx="43" cy="52" r="1.5" fill="#FFFFFF" stroke="#42A5F5" stroke-width="1"/>
                <circle cx="47" cy="57" r="1.5" fill="#FFFFFF" stroke="#42A5F5" stroke-width="1"/>
                <circle cx="53" cy="53" r="1.5" fill="#FFFFFF" stroke="#42A5F5" stroke-width="1"/>
                <circle cx="57" cy="58" r="1.5" fill="#FFFFFF" stroke="#42A5F5" stroke-width="1"/>
                <path d="M40 70c0 0 5 5 10 5s10-5 10-5" stroke="#42A5F5" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'dish-soap',
            title: '洗洁精',
            category: 'personal-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 40h20v40c0 0 0 5-10 5s-10-5-10-5V40z" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/>
                <rect x="42" y="45" width="16" height="30" rx="2" fill="#E8F5E9" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M40 55h20M40 65h20" stroke="#66BB6A" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M45 50h10M45 60h10" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v-5h20v5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 35v-5" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="25" width="10" height="5" rx="2.5" fill="#81C784" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M45 27.5h10" stroke="#A5D6A7" stroke-width="1" stroke-linecap="round"/>
                <circle cx="43" cy="52" r="1.5" fill="#FFFFFF" stroke="#4CAF50" stroke-width="1"/>
                <circle cx="47" cy="57" r="1.5" fill="#FFFFFF" stroke="#4CAF50" stroke-width="1"/>
                <circle cx="54" cy="53" r="1.5" fill="#FFFFFF" stroke="#4CAF50" stroke-width="1"/>
                <circle cx="57" cy="58" r="1.5" fill="#FFFFFF" stroke="#4CAF50" stroke-width="1"/>
                <circle cx="45" cy="62" r="1.5" fill="#FFFFFF" stroke="#4CAF50" stroke-width="1"/>
                <path d="M42 75c0 0 3 3 8 3s8-3 8-3" stroke="#66BB6A" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有个人护理图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有个人护理图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个个人护理图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加个人护理图标');
        }
    }
};

// 页面加载时自动将个人护理图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    PersonalCareIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PersonalCareIcons;
}