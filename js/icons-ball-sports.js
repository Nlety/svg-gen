/**
 * 球类运动图标集
 * 遵循彩色简约线条风格
 */

const BallSportsIcons = {
    // 球类运动图标集合
    icons: [
        {
            id: 'basketball',
            title: '篮球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#FF9800" stroke="#E65100" stroke-width="2"/>
                <path d="M50 20v60M20 50h60" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M26 26c8 8 16 8 24 8s16 0 24-8" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M26 74c8-8 16-8 24-8s16 0 24 8" stroke="#E65100" stroke-width="2" stroke-linecap="round"/>
                <path d="M29 35c3 5 6 10 21 15M71 35c-3 5-6 10-21 15" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M29 65c3-5 6-10 21-15M71 65c-3-5-6-10-21-15" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="30" fill="none" stroke="#E65100" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'football',
            title: '足球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke="#263238" stroke-width="2"/>
                <path d="M35 27l5 10-8 12h16l8-12 5-10" fill="#263238"/>
                <path d="M31 62l9-14-8-12-10 3-6 12 6 14" fill="#263238"/>
                <path d="M69 62l-9-14 8-12 10 3 6 12-6 14" fill="#263238"/>
                <path d="M33 72l-2-10 9-14h18l9 14-2 10" fill="#263238"/>
                <path d="M30 32l5-5 10 5M60 27l5 5-10 5M25 50l6-12 10 2M75 50l-6-12-10 2M31 62l2 10h34l2-10" stroke="#ECEFF1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M41 48l8 12h2l8-12" stroke="#ECEFF1" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'volleyball',
            title: '排球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#FFE0B2" stroke="#FF9800" stroke-width="2"/>
                <path d="M30 30c5 5 15 5 20 0s5-10 0-15" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 30c-5 5-10 15-5 20s15 5 20 0" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 50c-5 5-5 15 0 20s10 5 15 0" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                <path d="M60 70c5-5 10-15 5-20s-15-5-20 0" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                <path d="M60 70c5-5 5-10 0-15s-15-5-20 0" stroke="#FF9800" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 25c10 5 20 5 30 0" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 35c5 10 5 20 0 30" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M75 35c-5 10-5 20 0 30" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 75c10-5 20-5 30 0" stroke="#FFCC80" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'tennis',
            title: '网球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#C5E1A5" stroke="#689F38" stroke-width="2"/>
                <path d="M30 30c20-15 40 0 40 20s-20 35-40 20-20-35 0-40z" fill="none" stroke="#DCEDC8" stroke-width="1.5"/>
                <path d="M30 70c20 15 40 0 40-20s-20-35-40-20-20 35 0 40z" fill="none" stroke="#DCEDC8" stroke-width="1.5"/>
                <path d="M26 36c10 0 18 14 18 14s-8 14-18 14" stroke="#689F38" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M74 36c-10 0-18 14-18 14s8 14 18 14" stroke="#689F38" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 35c5-3 10-5 15-5M50 75c5 0 10-2 15-5" stroke="#AED581" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 63c-3-5-5-8-6-13M63 37c3 5 5 8 6 13" stroke="#AED581" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ping-pong-ball',
            title: '乒乓球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#FFFFFF" stroke="#F44336" stroke-width="2"/>
                <path d="M37 37c3-3 8-4 13-4s10 1 13 4" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M37 63c3 3 8 4 13 4s10-1 13-4" stroke="#F44336" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="#F44336" stroke-width="2"/>
                <path d="M55 35c-1.5-1-3.5-1-5 0s-2 3-1 4 3 2 4 4 0 5-2 6-5 0-6-2" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55c1 1.5 1 3.5 0 5s-3 2-4 1-2-3-4-4-5 0-6 2 0 5 2 6" stroke="#FFCDD2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'badminton',
            title: '羽毛球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="35" r="15" fill="#FFFFFF" stroke="#1976D2" stroke-width="2"/>
                <path d="M50 50l-10 25M50 50l10 25" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 75l5-15M60 75l-5-15" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 60h20" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M38 75l2-5h20l2 5" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M42 28c2-2 5-3 8-3s6 1 8 3" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5z" fill="#BBDEFB" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M42 42c2 2 5 3 8 3s6-1 8-3" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'golf-ball',
            title: '高尔夫球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="20" fill="#FFFFFF" stroke="#424242" stroke-width="2"/>
                <path d="M43 38c1-2 3-2 4-1s1 3 0 5-3 2-4 1-1-3 0-5z" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M55 42c1-2 3-2 4-1s1 3 0 5-3 2-4 1-1-3 0-5z" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M40 52c1-2 3-2 4-1s1 3 0 5-3 2-4 1-1-3 0-5z" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M52 56c1-2 3-2 4-1s1 3 0 5-3 2-4 1-1-3 0-5z" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M62 52c1-2 3-2 4-1s1 3 0 5-3 2-4 1-1-3 0-5z" fill="#F5F5F5" stroke="#BDBDBD" stroke-width="1"/>
                <path d="M50 75v-5" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <path d="M45 75h10" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="#424242" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'baseball',
            title: '棒球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="25" fill="#FFFFFF" stroke="#D32F2F" stroke-width="2"/>
                <path d="M33 33c5 3 10 4 17 4s12-1 17-4" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 40c5 3 10 4 17 4s12-1 17-4" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 47c5 3 10 4 17 4s12-1 17-4" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 54c5 3 10 4 17 4s12-1 17-4" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 61c5 3 10 4 17 4s12-1 17-4" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M33 68c5 3 10 4 17 4s12-1 17-4" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="25" fill="none" stroke="#D32F2F" stroke-width="2"/>
            </svg>`
        },
        {
            id: 'billiard-ball',
            title: '台球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="50" r="15" fill="#FFFFFF" stroke="#212121" stroke-width="1.5"/>
                <circle cx="40" cy="50" r="5" fill="#212121"/>
                <circle cx="65" cy="40" r="15" fill="#FFC107" stroke="#212121" stroke-width="1.5"/>
                <circle cx="65" cy="40" r="5" fill="#FFFFFF" stroke="#212121" stroke-width="1"/>
                <text x="63" y="42" font-family="Arial" font-size="8" font-weight="bold" fill="#212121">1</text>
                <circle cx="65" cy="65" r="15" fill="#F44336" stroke="#212121" stroke-width="1.5"/>
                <circle cx="65" cy="65" r="5" fill="#FFFFFF" stroke="#212121" stroke-width="1"/>
                <text x="63" y="67" font-family="Arial" font-size="8" font-weight="bold" fill="#212121">3</text>
                <path d="M30 30l5-5 30 30M50 25l5-5 5 35M70 20l5-5-15 30" stroke="#81C784" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'bowling-ball',
            title: '保龄球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#263238" stroke="#212121" stroke-width="2"/>
                <circle cx="43" cy="40" r="3" fill="#CFD8DC"/>
                <circle cx="55" cy="35" r="3" fill="#CFD8DC"/>
                <circle cx="50" cy="48" r="3" fill="#CFD8DC"/>
                <path d="M30 30l5-5M70 30l-5-5M30 70l5 5M70 70l-5 5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 28c5 2 10 3 15 3s10-1 15-3" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 72c5-2 10-3 15-3s10 1 15 3" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'rugby',
            title: '橄榄球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="30" ry="20" fill="#795548" stroke="#4E342E" stroke-width="2"/>
                <path d="M30 50h40M50 30v40" stroke="#4E342E" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 35c5-2 10-2.5 15-2.5s10 .5 15 2.5" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 65c5 2 10 2.5 15 2.5s10-.5 15-2.5" stroke="#8D6E63" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 42c5-1 10-1.5 15-1.5s10 .5 15 1.5M35 58c5 1 10 1.5 15 1.5s10-.5 15-1.5" stroke="#BCAAA4" stroke-width="1" stroke-linecap="round"/>
                <path d="M27 50c0-8 10-15 23-15s23 7 23 15-10 15-23 15-23-7-23-15z" fill="none" stroke="#4E342E" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'squash-ball',
            title: '壁球',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#212121" stroke="#000000" stroke-width="1.5"/>
                <circle cx="45" cy="45" r="2" fill="#616161"/>
                <path d="M40 40c2-2 6-3 10-3s8 1 10 3" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 60c2 2 6 3 10 3s8-1 10-3" stroke="#424242" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 50h30M50 35v30" stroke="#424242" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 2"/>
                <rect x="20" y="20" width="30" height="60" rx="2" fill="none" stroke="#9E9E9E" stroke-width="2" stroke-dasharray="5 3"/>
            </svg>`
        },
        {
            id: 'tennis-racket',
            title: '网球拍',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30c5-5 10-7 15-7s10 2 15 7 7 10 7 15-2 10-7 15L45 85c-1 1-2 1-3 0l-5-5c-1-1-1-2 0-3L60 55c3-3 4-7 4-10s-1-7-4-10-7-4-10-4-7 1-10 4L30.5 45c-1 1-2.5 1-3.5 0L25 43c-1-1-1-2 0-3L40 30z" fill="#4FC3F7" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="50" cy="45" r="15" fill="none" stroke="#0288D1" stroke-width="2" stroke-dasharray="2 1"/>
                <path d="M40 35c3-3 7-4 10-4s7 1 10 4 4 7 4 10-1 7-4 10-7 4-10 4-7-1-10-4-4-7-4-10 1-7 4-10z" fill="none" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M45 40c1-1 3-2 5-2s4 1 5 2 2 3 2 5-1 4-2 5-3 2-5 2-4-1-5-2-2-3-2-5 1-4 2-5z" fill="#FFFFFF" stroke="#0288D1" stroke-width="1"/>
                <path d="M43 55l-8 8M54 44l4-4M38 60l-5 5" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 63l-6 6" stroke="#29B6F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 85l-8-8" stroke="#01579B" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45v-20M50 45h-20M50 45h20M50 45v20" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'badminton-racket',
            title: '羽毛球拍',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M45 25c4-4 8-6 12-6s8 2 12 6 6 8 6 12-2 8-6 12L45 73c-1 1-2 1-3 0l-2-2c-1-1-1-2 0-3L64 45c2-2 3-5 3-8s-1-6-3-8-5-3-8-3-6 1-8 3L30 48c-1 1-2 1-3 0l-2-2c-1-1-1-2 0-3l20-18z" fill="#E1F5FE" stroke="#0288D1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M40 30l30 30" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30l25 25M35 40l20 20" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M48 37c2-3 7-3 10 0s3 7 0 10" stroke="#29B6F6" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="38" y="73" width="6" height="15" rx="2" fill="#0288D1"/>
                <path d="M40 40l-5 5M60 60l-25 25" stroke="#81D4FA" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 30l-3-3M65 57l-3-3" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 45v-15M50 45h-15M50 45h15" stroke="#4FC3F7" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ping-pong-racket',
            title: '乒乓球拍',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30c5-5 10-5 15-5s10 0 15 5 5 10 5 15-5 15-15 20L45 80c-1 1-2 1-3 0l-2-2c-1-1-1-2 0-3l5-5c5-5 10-10 10-15s0-10-5-15-10-5-15-5-10 5-10 10l-5 5c-1 1-2 1-3 0l-2-2c-1-1-1-2 0-3l15-15z" fill="#EF9A9A" stroke="#D32F2F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 35c3-3 7-5 15 0s8 10 0 20-15 10-20 5-5-15 5-25z" fill="#FFCDD2" stroke="#D32F2F" stroke-width="1.5"/>
                <path d="M45 40c2-2 5-3 10 0s5 7 0 13-10 7-13 3-2-10 3-16z" fill="#FFFFFF" stroke="#D32F2F" stroke-width="1"/>
                <rect x="35" y="75" width="5" height="15" rx="2" fill="#D32F2F"/>
                <path d="M50 45c-8 8-8 15 0 20s15 0 20-5" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 40l-5 5M55 75l-15 15" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'golf-club',
            title: '高尔夫球杆',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M65 20L40 80l-15-5 25-60 15 5z" fill="#B0BEC5" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M65 20L40 80" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 80l-10 10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 90h-10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M60 22l-20 48" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M57 25L42 65" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M52 28L37 68" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <rect x="39" y="70" width="3" height="12" rx="1.5" transform="rotate(10 39 70)" fill="#90A4AE" stroke="#455A64" stroke-width="1"/>
                <rect x="25" y="75" width="15" height="5" rx="2.5" fill="#78909C" stroke="#455A64" stroke-width="1.5"/>
                <path d="M25 80l-5 10M40 80l5 10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sports-bag',
            title: '球袋',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 40h60v40H20V40z" fill="#1E88E5" stroke="#0D47A1" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 40c0-5 5-15 10-15h30c5 0 10 10 10 15" stroke="#0D47A1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 80v5h50v-5" stroke="#0D47A1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 45h50M25 75h50" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40v-10M65 40v-10" stroke="#0D47A1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30h30" stroke="#0D47A1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M20 55h60M20 65h60" stroke="#0D47A1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M30 45v30M40 45v30M50 45v30M60 45v30M70 45v30" stroke="#90CAF9" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="30" y="35" width="40" height="5" rx="2.5" fill="#64B5F6" stroke="#0D47A1" stroke-width="1.5"/>
                <path d="M40 60h20" stroke="#BBDEFB" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sport-shoes',
            title: '球鞋',
            category: 'ball-sports',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 60c0-5 5-15 15-15s15 5 25 5 15 0 15 10-5 10-35 10-20-5-20-10z" fill="#E57373" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 60l-5 10h60l5-10" fill="#FFCDD2" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 60h60" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 50c5 0 10 2 15 2s10-2 15-2" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 55c5 0 10 2 15 2s10-2 15-2" stroke="#C62828" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 60v5M45 60v5M55 60v5M65 60v5M75 60v5" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 50v10M50 50v10M70 50v10" stroke="#EF9A9A" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 65h60" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 70l5-10M40 70l5-10M50 70l5-10M60 70l5-10M70 70l5-10" stroke="#FFEBEE" stroke-width="1" stroke-linecap="round"/>
                <path d="M33 47c2-2 4-2 7-2s6 2 8 0" stroke="#EF9A9A" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        }
    ],
    
    // 获取所有球类运动图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有球类运动图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个球类运动图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加球类运动图标');
        }
    }
};

// 页面加载时自动将球类运动图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    BallSportsIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BallSportsIcons;
}