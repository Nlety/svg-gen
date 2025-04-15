/**
 * 医疗保健图标集-康复护理
 * 遵循彩色简约线条风格
 */

const RehabilitationCareIcons = {
    // 康复护理图标集合
    icons: [
        {
            id: 'wheelchair',
            title: '轮椅',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="35" cy="70" r="10" fill="#E0E0E0" stroke="#424242" stroke-width="2"/>
                <circle cx="65" cy="70" r="10" fill="#E0E0E0" stroke="#424242" stroke-width="2"/>
                <circle cx="35" cy="70" r="3" fill="#BDBDBD"/>
                <circle cx="65" cy="70" r="3" fill="#BDBDBD"/>
                <path d="M35 35h20c7 0 15 10 15 35" stroke="#1976D2" stroke-width="2.5" stroke-linecap="round" fill="none"/>
                <path d="M55 40v25H30c-2 0-5-5-5-10s3-15 10-15h20z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 35v-15h10v15" stroke="#1976D2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 60h25M30 50h20M35 40h15" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 65l-7 5M58 65l7 5" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70v-5M65 70v-5" stroke="#424242" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'crutch',
            title: '拐杖',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 25l20 50" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/>
                <path d="M35 20c0-2.8 2.2-5 5-5h5c2.8 0 5 2.2 5 5v2c0 2.8-2.2 5-5 5h-5c-2.8 0-5-2.2-5-5v-2z" fill="#8D6E63" stroke="#5D4037" stroke-width="2" stroke-linejoin="round"/>
                <path d="M60 75l-10 10" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/>
                <path d="M59 77l5-2" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
                <ellipse cx="50" cy="50" rx="2.5" ry="5" transform="rotate(20 50 50)" fill="#A1887F"/>
                <path d="M40 25l5 12M45 40l5 12M52 60l8 15" stroke="#8D6E63" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 18h10M40 23h10" stroke="#A1887F" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'walker',
            title: '助行器',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45v30" stroke="#2196F3" stroke-width="3" stroke-linecap="round"/>
                <path d="M70 45v30" stroke="#2196F3" stroke-width="3" stroke-linecap="round"/>
                <path d="M30 45h40M25 65h50" stroke="#2196F3" stroke-width="3" stroke-linecap="round"/>
                <path d="M32.5 75c0 2.5 2 5 5 5s5-2.5 5-5" stroke="#424242" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M57.5 75c0 2.5 2 5 5 5s5-2.5 5-5" stroke="#424242" stroke-width="2" stroke-linecap="round" fill="none"/>
                <circle cx="37.5" cy="75" r="2.5" fill="#BBDEFB"/>
                <circle cx="62.5" cy="75" r="2.5" fill="#BBDEFB"/>
                <path d="M30 55h40" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 45v-10M60 45v-10" stroke="#2196F3" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35c0-2.8 2.2-5 5-5h10c2.8 0 5 2.2 5 5" stroke="#2196F3" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M35 45l-5 20M65 45l5 20" stroke="#64B5F6" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'knee-brace',
            title: '护膝',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30c0 0 0 20 15 20s15-20 15-20" stroke="#607D8B" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 70c0 0 0-20 15-20s15 20 15 20" stroke="#607D8B" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 30c0 0 -5 20 0 40M65 30c0 0 5 20 0 40" stroke="#607D8B" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 50h40" stroke="#607D8B" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 48c0 0 3 4 8 4s8-4 8-4" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 40c0 0 5 5 12 5s12-5 12-5" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 60c0 0 5-5 12-5s12 5 12 5" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="3" fill="#546E7A" stroke="#455A64" stroke-width="1"/>
                <path d="M40 35c0 0 5 10 10 10s10-10 10-10" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 65c0 0 5-10 10-10s10 10 10 10" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'wrist-brace',
            title: '护腕',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45c0-2.8 2.2-5 5-5h30c2.8 0 5 2.2 5 5v10c0 2.8-2.2 5-5 5H35c-2.8 0-5-2.2-5-5V45z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 50h45" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 46c-5 0-10 2-10 4s5 4 10 4" stroke="#455A64" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M40 45c0 0 5 2 10 0M40 55c0 0 5-2 10 0" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 45c0 0 5 2 10 0M55 55c0 0 5-2 10 0" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v20" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
            </svg>`
        },
        {
            id: 'ankle-support',
            title: '护踝',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 45c0 0 0 15 10 15s10-15 10-15v-15H40v15z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 60h40v10c0 2.8-2.2 5-5 5H35c-2.8 0-5-2.2-5-5V60z" fill="#B0BEC5" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 45v15M60 45v15" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50h20M40 55h20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 65h40M35 70h30" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 60v10M55 60v10" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40c0 0 2 5 5 5s5-5 5-5" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 35v5M58 35v5" stroke="#455A64" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'back-support',
            title: '护腰带',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0-5.5 4.5-10 10-10h20c5.5 0 10 4.5 10 10v20c0 5.5-4.5 10-10 10H40c-5.5 0-10-4.5-10-10V40z" fill="#CFD8DC" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 45c0-2.8 2.2-5 5-5h20c2.8 0 5 2.2 5 5v10c0 2.8-2.2 5-5 5H40c-2.8 0-5-2.2-5-5V45z" fill="#90A4AE" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 50h40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40v20M65 40v20" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 40v20M55 40v20" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 30v40" stroke="#455A64" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 45h20M40 55h20" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 42c-5 0-10 3-10 8s5 8 10 8" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M70 42c5 0 10 3 10 8s-5 8-10 8" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'posture-corrector',
            title: '矫正带',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 60c0 0 5-20 15-20s15 20 15 20" stroke="#1976D2" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M30 60c0 0 10-30 20-30s20 30 20 30" stroke="#1976D2" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M37 60h26" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h30" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 40v5M65 40v5" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 50c0 0 5-5 10-5s10 5 10 5" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55c0 0 5-10 15-10s15 10 15 10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 35v10" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 60v10M55 60v10" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M42 70h16" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'cast-bandage',
            title: '石膏绷带',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 35c0 0 5-5 15-5s15 5 15 5v30c0 0-5 5-15 5s-15-5-15-5V35z" fill="#FFFFFF" stroke="#BDBDBD" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30M35 45h30M35 50h30M35 55h30M35 60h30" stroke="#E0E0E0" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v35M45 35v35M50 35v35M55 35v35M60 35v35" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 42c0 0 5 1 10 0s10-1 10 0" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 52c0 0 5-1 10 0s10 1 10 0" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 62c0 0 5 1 10 0s10-1 10 0" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M65 40c3 0 5-2 5-5M65 60c3 0 5 2 5 5" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M35 40c-3 0-5-2-5-5M35 60c-3 0-5 2-5 5" stroke="#BDBDBD" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'splint',
            title: '夹板',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 30h30v40H35V30z" fill="#A1887F" stroke="#5D4037" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30v40M50 30v40M60 30v40" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40h30M35 50h30M35 60h30" stroke="#5D4037" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 35h6M47 35h6M57 35h6" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 45h6M47 45h6M57 45h6" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 55h6M47 55h6M57 55h6" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 65h6M47 65h6M57 65h6" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 37.5c0-1.5-2-1.5-2 0s2 1.5 2 0zM52 37.5c0-1.5-2-1.5-2 0s2 1.5 2 0zM62 37.5c0-1.5-2-1.5-2 0s2 1.5 2 0z" fill="#5D4037"/>
                <path d="M42 57.5c0-1.5-2-1.5-2 0s2 1.5 2 0zM52 57.5c0-1.5-2-1.5-2 0s2 1.5 2 0zM62 57.5c0-1.5-2-1.5-2 0s2 1.5 2 0z" fill="#5D4037"/>
            </svg>`
        },
        {
            id: 'cervical-traction',
            title: '颈椎牵引器',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 55h40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45c0-5.5 4.5-10 10-10h10c5.5 0 10 4.5 10 10v10H35V45z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 65c0 0 3.5-10 20-10s20 10 20 10" fill="#CFD8DC" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 55v10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M70 55v10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 45v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 45v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40h20" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M44 55v-5M56 55v-5" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50c0 0 5-2 10 0s10-2 10 0" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60c0 0 5 3 10 0s10 3 10 0" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'lumbar-traction-belt',
            title: '腰椎牵引带',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 45h40v10H30V45z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 50c0-2.8 2.2-5 5-5v10c-2.8 0-5-2.2-5-5z" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <path d="M75 50c0-2.8-2.2-5-5-5v10c2.8 0 5-2.2 5-5z" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
                <path d="M30 45c0-2.8 2.2-5 5-5h30c2.8 0 5 2.2 5 5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 55c0 2.8 2.2 5 5 5h30c2.8 0 5-2.2 5-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#B0BEC5" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 50h40" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 50h-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M75 50h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M15 50l5-5v10l-5-5z" fill="#455A64" stroke="#455A64" stroke-width="1"/>
                <path d="M85 50l-5-5v10l5-5z" fill="#455A64" stroke="#455A64" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'orthotic-insole',
            title: '矫形鞋垫',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0 0 5-10 20-10s20 10 20 10v30c0 0-5 5-20 5s-20-5-20-5V40z" fill="#81D4FA" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 50c0 0 5 5 20 5s20-5 20-5" stroke="#0288D1" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M30 60c0 0 5-5 20-5s20 5 20 5" stroke="#0288D1" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M35 40c0 0 5-5 15-5s15 5 15 5" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M40 45c0 0 2 3 10 3s10-3 10-3" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M40 55c0 0 2-2 10-2s10 2 10 2" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M35 65c0 0 5 2 15 2s15-2 15-2" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M50 35v35" stroke="#29B6F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M40 42.5c0 0 5 2.5 10 0s10 2.5 10 0" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 57.5c0 0 5-2.5 10 0s10-2.5 10 0" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'anti-bedsore-pad',
            title: '防褥疮垫',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 35h50v30H25V35z" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2" stroke-linejoin="round"/>
                <path d="M29 39h6v6h-6v-6zM39 39h6v6h-6v-6zM49 39h6v6h-6v-6zM59 39h6v6h-6v-6zM69 39h6v6h-6v-6z" fill="#CE93D8" stroke="#8E24AA" stroke-width="1"/>
                <path d="M29 49h6v6h-6v-6zM39 49h6v6h-6v-6zM49 49h6v6h-6v-6zM59 49h6v6h-6v-6zM69 49h6v6h-6v-6z" fill="#CE93D8" stroke="#8E24AA" stroke-width="1"/>
                <path d="M29 59h6v6h-6v-6zM39 59h6v6h-6v-6zM49 59h6v6h-6v-6zM59 59h6v6h-6v-6zM69 59h6v6h-6v-6z" fill="#CE93D8" stroke="#8E24AA" stroke-width="1"/>
                <path d="M32 42c0 0 0-1 1-1s1 1 1 1M42 42c0 0 0-1 1-1s1 1 1 1M52 42c0 0 0-1 1-1s1 1 1 1M62 42c0 0 0-1 1-1s1 1 1 1M72 42c0 0 0-1 1-1s1 1 1 1" stroke="#AB47BC" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M32 52c0 0 0-1 1-1s1 1 1 1M42 52c0 0 0-1 1-1s1 1 1 1M52 52c0 0 0-1 1-1s1 1 1 1M62 52c0 0 0-1 1-1s1 1 1 1M72 52c0 0 0-1 1-1s1 1 1 1" stroke="#AB47BC" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M32 62c0 0 0-1 1-1s1 1 1 1M42 62c0 0 0-1 1-1s1 1 1 1M52 62c0 0 0-1 1-1s1 1 1 1M62 62c0 0 0-1 1-1s1 1 1 1M72 62c0 0 0-1 1-1s1 1 1 1" stroke="#AB47BC" stroke-width="0.75" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'adult-diaper',
            title: '老人尿不湿',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0-5.5 4.5-10 10-10h20c5.5 0 10 4.5 10 10v10c0 5.5-3.5 15-10 15H40c-6.5 0-10-9.5-10-15V40z" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 40h30M30 50h40" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 35v30M60 35v30" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v35" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M35 42c0 0 5-2 15-2s15 2 15 2" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 58c0 0 5 2 15 2s15-2 15-2" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 35c0 0 5-1 15-1s15 1 15 1" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 65c0 0 5-2 15-2s15 2 15 2" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45c-2 0-5 2-5 5s3 5 5 5" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M70 45c2 0 5 2 5 5s-3 5-5 5" stroke="#E0E0E0" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'nursing-pad',
            title: '护理垫',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="30" rx="2" fill="#F5F5F5" stroke="#9E9E9E" stroke-width="2"/>
                <rect x="30" y="40" width="40" height="20" rx="1" fill="#E0E0E0" stroke="#9E9E9E" stroke-width="1.5"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 45h40M30 50h40M30 55h40" stroke="#BDBDBD" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 45c0 0 6-2 12 0s12 0 12 0" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 55c0 0 6 2 12 0s12 0 12 0" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 40v20" stroke="#9E9E9E" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <path d="M25 50h-3" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M75 50h3" stroke="#9E9E9E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 42c0 0 4-1 8 0s8 0 8 0" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
                <path d="M42 52c0 0 4 1 8 0s8 0 8 0" stroke="#E0E0E0" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'anti-slip-mat',
            title: '防滑垫',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="40" height="20" rx="2" fill="#FFE0B2" stroke="#F57C00" stroke-width="2"/>
                <path d="M35 42l5 4M35 48l5 4M35 54l5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 42l5 4M45 48l5 4M45 54l5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 42l5 4M55 48l5 4M55 54l5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 42l-5 4M40 48l-5 4M40 54l-5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 42l-5 4M50 48l-5 4M50 54l-5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M60 42l-5 4M60 48l-5 4M60 54l-5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M65 42l5 4M65 48l5 4M65 54l5 4" stroke="#F57C00" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 45h40M30 55h40" stroke="#FFB74D" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
                <path d="M35 40v20M45 40v20M55 40v20M65 40v20" stroke="#FFB74D" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
            </svg>`
        },
        {
            id: 'seat-cushion',
            title: '坐垫',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#B39DDB" stroke="#5E35B1" stroke-width="2"/>
                <circle cx="50" cy="50" r="15" fill="#D1C4E9" stroke="#5E35B1" stroke-width="1.5"/>
                <path d="M40 50h20M50 40v20" stroke="#5E35B1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 43l14 14M57 43l-14 14" stroke="#7E57C2" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#7E57C2" stroke="#5E35B1" stroke-width="1"/>
                <path d="M50 45v10M45 50h10" stroke="#B39DDB" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M36 36c0 0 4 4 14 4s14-4 14-4" stroke="#9575CD" stroke-width="1" stroke-linecap="round"/>
                <path d="M36 64c0 0 4-4 14-4s14 4 14 4" stroke="#9575CD" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50c0-8.3 6.7-15 15-15M65 50c0-8.3-6.7-15-15-15" stroke="#D1C4E9" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        },
        {
            id: 'back-cushion',
            title: '靠垫',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="40" height="40" rx="5" fill="#A5D6A7" stroke="#2E7D32" stroke-width="2"/>
                <rect x="35" y="35" width="30" height="30" rx="3" fill="#C8E6C9" stroke="#2E7D32" stroke-width="1.5"/>
                <path d="M35 50h30M50 35v30" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 43l14 14M57 43l-14 14" stroke="#66BB6A" stroke-width="1" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="5" fill="#4CAF50" stroke="#2E7D32" stroke-width="1"/>
                <path d="M50 45v10M45 50h10" stroke="#A5D6A7" stroke-width="0.75" stroke-linecap="round"/>
                <path d="M40 40c0 0 5 2 10 0s10 2 10 0" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60c0 0 5-2 10 0s10-2 10 0" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40c-2 0-5 5-5 10s3 10 5 10" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M70 40c2 0 5 5 5 10s-3 10-5 10" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            id: 'rehabilitation-slippers',
            title: '拖鞋',
            category: 'rehabilitation-care',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 45c0-2.8 2.2-5 5-5h15c5.5 0 10 3 10 10v10c0 2.8-2.2 5-5 5H30c-2.8 0-5-2.2-5-5V45z" fill="#FFE0B2" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/>
                <path d="M28 40h22l5 5v10c0 2.8-2.2 5-5 5H30c-1.1 0-2-0.9-2-2V40z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 50h30" stroke="#E65100" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 60v-10M35 60v-15M40 60v-15M45 60v-15M50 60v-10" stroke="#EF6C00" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45c0 0 5 3 10 0" stroke="#FFCC80" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 55c0 0 5-2 10 0" stroke="#FFCC80" stroke-width="1" stroke-linecap="round"/>
                <path d="M55 45c0-2.8 2.2-5 5-5h15c5.5 0 10 3 10 10v10c0 2.8-2.2 5-5 5H60c-2.8 0-5-2.2-5-5V45z" fill="#FFE0B2" stroke="#E65100" stroke-width="2" stroke-linejoin="round" transform="scale(-1,1) translate(-100,0)"/>
                <path d="M58 40h22l5 5v10c0 2.8-2.2 5-5 5H60c-1.1 0-2-0.9-2-2V40z" fill="#FFCC80" stroke="#E65100" stroke-width="1.5" stroke-linejoin="round" transform="scale(-1,1) translate(-100,0)"/>
                <path d="M55 50h30" stroke="#E65100" stroke-width="1.5" stroke-linecap="round" transform="scale(-1,1) translate(-110,0)"/>
                <path d="M65 45c0 0 5 3 10 0" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" transform="scale(-1,1) translate(-110,0)"/>
                <path d="M65 55c0 0 5-2 10 0" stroke="#FFCC80" stroke-width="1" stroke-linecap="round" transform="scale(-1,1) translate(-110,0)"/>
            </svg>`
        }
    ],
    
    // 获取所有康复护理图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有康复护理图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个康复护理图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加康复护理图标');
        }
    }
};

// 页面加载时自动将康复护理图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    RehabilitationCareIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RehabilitationCareIcons;
}
