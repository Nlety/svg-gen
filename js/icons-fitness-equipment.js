/**
 * 健身器材图标集
 * 遵循彩色简约线条风格
 */

const FitnessEquipmentIcons = {
    // 健身器材图标集合
    icons: [
        {
            id: 'treadmill',
            title: '跑步机',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="60" width="60" height="10" fill="#78909C" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 60V45h50v15" fill="#B0BEC5" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="50" width="40" height="10" fill="#ECEFF1" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 50l40-20" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M70 45V30h10v10" stroke="#455A64" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M80 40v25" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M80 40c0-2.76-2.24-5-5-5s-5 2.24-5 5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="40" cy="55" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="60" cy="55" r="3" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M35 60v10M65 60v10" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M30 70h10M60 70h10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 45h30" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M50 30v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="20" width="10" height="5" rx="2" fill="#4CAF50" stroke="#388E3C" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'exercise-bike',
            title: '动感单车',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 30l20-5v45l-20 5V30z" fill="#ECEFF1" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 70h40" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <circle cx="50" cy="45" r="15" fill="none" stroke="#FFA726" stroke-width="2.5"/>
                <circle cx="50" cy="45" r="2" fill="#FFA726" stroke="#FF8F00" stroke-width="1.5"/>
                <path d="M50 30v-5M50 65v-5M35 45h-5M70 45h-5" stroke="#FFA726" stroke-width="2" stroke-linecap="round"/>
                <path d="M39.5 34.5l-3-3M60.5 34.5l3-3M39.5 55.5l-3 3M60.5 55.5l3 3" stroke="#FFA726" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 70l-10 10M65 70l10 10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 80h10M65 80h10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M50 45v-25" stroke="#FF5722" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="45" y="15" width="10" height="5" rx="2" fill="#FF5722" stroke="#E64A19" stroke-width="1"/>
                <rect x="30" y="60" width="40" height="5" fill="#78909C" stroke="#455A64" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'dumbbells',
            title: '哑铃',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="40" width="30" height="10" rx="5" fill="#90A4AE" stroke="#455A64" stroke-width="2"/>
                <rect x="25" y="37.5" width="5" height="15" rx="2.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="70" y="37.5" width="5" height="15" rx="2.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="20" y="42.5" width="5" height="5" rx="2.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="75" y="42.5" width="5" height="5" rx="2.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="35" y="60" width="20" height="8" rx="4" fill="#90A4AE" stroke="#455A64" stroke-width="2"/>
                <rect x="30" y="58" width="3" height="12" rx="1.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="57" y="58" width="3" height="12" rx="1.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="27" y="62" width="3" height="4" rx="1.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <rect x="60" y="62" width="3" height="4" rx="1.5" fill="#455A64" stroke="#263238" stroke-width="1.5"/>
                <path d="M35 45h30M35 65h20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 40v10M42 40v10M55 60v8" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'barbell',
            title: '杠铃',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 50h70" stroke="#455A64" stroke-width="3" stroke-linecap="round"/>
                <rect x="25" y="45" width="5" height="10" fill="#546E7A" stroke="#455A64" stroke-width="1.5"/>
                <rect x="30" y="43" width="10" height="14" fill="#546E7A" stroke="#455A64" stroke-width="1.5"/>
                <rect x="70" y="45" width="5" height="10" fill="#546E7A" stroke="#455A64" stroke-width="1.5"/>
                <rect x="60" y="43" width="10" height="14" fill="#546E7A" stroke="#455A64" stroke-width="1.5"/>
                <rect x="40" y="47" width="20" height="6" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <path d="M15 47v6M85 47v6" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="20" cy="50" r="5" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <circle cx="80" cy="50" r="5" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <path d="M25 47h5M30 45h10M60 45h10M70 47h5" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 47h20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'sit-up-bench',
            title: '仰卧板',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 60l10-20h40l-10 20H25z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 60v10M65 60v10" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 70h10M55 70h10" stroke="#1976D2" stroke-width="2" stroke-linecap="round"/>
                <rect x="20" y="50" width="10" height="5" rx="2" fill="#90CAF9" stroke="#1976D2" stroke-width="1.5"/>
                <rect x="70" y="30" width="10" height="5" rx="2" fill="#90CAF9" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M30 50h-5l-5 10M80 30h-5l-5 10" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="25" y="35" width="40" height="5" fill="#64B5F6" stroke="#1976D2" stroke-width="1.5"/>
                <path d="M30 40v20M60 40v12" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 45h20" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M20 60h5M70 40h5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'yoga-mat',
            title: '瑜伽垫',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 70c10-20 20-30 30-30s20 10 30 30L75 75c-10-20-20-30-30-30s-20 10-30 30L20 70z" fill="#CE93D8" stroke="#9C27B0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M75 75L80 70M20 70L15 75" stroke="#9C27B0" stroke-width="2" stroke-linecap="round"/>
                <path d="M22 68c10-18 19-27 28-27s18 9 28 27" stroke="#E1BEE7" stroke-width="1" stroke-linecap="round"/>
                <path d="M26 65c8-15 16-22 24-22s16 7 24 22" stroke="#E1BEE7" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 62c6-12 13-18 20-18s14 6 20 18" stroke="#E1BEE7" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 58c5-9 10-13 15-13s10 4 15 13" stroke="#E1BEE7" stroke-width="1" stroke-linecap="round"/>
                <path d="M50 45v-5" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M55 46l3-4M45 46l-3-4" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M22 72l-3 3M78 72l3 3" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'yoga-ball',
            title: '瑜伽球',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="30" fill="#FFD54F" stroke="#FFA000" stroke-width="2"/>
                <path d="M30 50h40" stroke="#FFECB3" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M50 30v40" stroke="#FFECB3" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="25" fill="none" stroke="#FFECB3" stroke-width="1.5"/>
                <path d="M35 35l30 30M65 35L35 65" stroke="#FFECB3" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30c0 0 5-10 15-10s15 10 15 10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 70c0 0 5 10 15 10s15-10 15-10" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M30 35c0 0-10 5-10 15s10 15 10 15" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M70 35c0 0 10 5 10 15s-10 15-10 15" stroke="#FFA000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="5" fill="#FFE082" stroke="#FFA000" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'resistance-band',
            title: '拉力器',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 30c5 0 5 10 10 10s5-10 10-10 5 10 10 10 5-10 10-10 5 10 10 10 5-10 10-10" stroke="#E91E63" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M20 50c5 0 5 10 10 10s5-10 10-10 5 10 10 10 5-10 10-10 5 10 10 10 5-10 10-10" stroke="#9C27B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M20 40c5 0 5 10 10 10s5-10 10-10 5 10 10 10 5-10 10-10 5 10 10 10 5-10 10-10" stroke="#673AB7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M20 60c5 0 5 10 10 10s5-10 10-10 5 10 10 10 5-10 10-10 5 10 10 10 5-10 10-10" stroke="#2196F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="15" y="25" width="10" height="40" rx="2" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <rect x="75" y="25" width="10" height="40" rx="2" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <path d="M20 35v20M80 35v20" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M75 35h-5M30 35h5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 30c0 0 5 5 10 0" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 40c0 0 5 5 10 0" stroke="#EDE7F6" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 50c0 0 5 5 10 0" stroke="#E3F2FD" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 60c0 0 5 5 10 0" stroke="#E1F5FE" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'ab-roller',
            title: '健腹轮',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="15" fill="#4CAF50" stroke="#388E3C" stroke-width="2"/>
                <circle cx="50" cy="50" r="3" fill="#C8E6C9" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M20 50h15" stroke="#455A64" stroke-width="3" stroke-linecap="round"/>
                <path d="M65 50h15" stroke="#455A64" stroke-width="3" stroke-linecap="round"/>
                <rect x="35" y="47" width="5" height="6" rx="1" fill="#78909C" stroke="#455A64" stroke-width="1"/>
                <rect x="60" y="47" width="5" height="6" rx="1" fill="#78909C" stroke="#455A64" stroke-width="1"/>
                <path d="M50 35v-5M60 40l3-4M40 40l-3-4M50 65v5M60 60l3 4M40 60l-3 4" stroke="#388E3C" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="50" r="12" fill="none" stroke="#A5D6A7" stroke-width="1.5" stroke-dasharray="2 2"/>
                <path d="M20 50c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zM74 50c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z" fill="#CFD8DC" stroke="#455A64" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'hand-gripper',
            title: '握力器',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 60V30c0-5 5-10 10-10s10 5 10 10v30" stroke="#455A64" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 60c-5 10-5 15 0 20h30c5-5 5-10 0-20" fill="#CFD8DC" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M45 20c0 0 5 2.5 10 0" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 40c5 0 5 5 10 5s5-5 10-5" stroke="#F44336" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 50c5 0 5 5 10 5s5-5 10-5" stroke="#2196F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 60c5 0 5 5 10 5s5-5 10-5" stroke="#4CAF50" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M40 70h20" stroke="#78909C" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 30c5 0 5 5 10 5s5-5 10-5" stroke="#FFC107" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M38 34c3 0 3 3 6 3s3-3 6-3" stroke="#FFECB3" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 44c3 0 3 3 6 3s3-3 6-3" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 54c3 0 3 3 6 3s3-3 6-3" stroke="#BBDEFB" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 64c3 0 3 3 6 3s3-3 6-3" stroke="#C8E6C9" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'jump-rope',
            title: '跳绳',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 40c0 0 20-15 40 0" stroke="#FF4081" stroke-width="3" stroke-linecap="round"/>
                <path d="M30 40c0 0 20 15 40 0" stroke="#F50057" stroke-width="3" stroke-linecap="round"/>
                <rect x="25" y="35" width="10" height="10" rx="2" fill="#F8BBD0" stroke="#F50057" stroke-width="1.5"/>
                <rect x="65" y="35" width="10" height="10" rx="2" fill="#F8BBD0" stroke="#F50057" stroke-width="1.5"/>
                <path d="M27 40h6M67 40h6" stroke="#F50057" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 35v-10M70 35v-10" stroke="#F50057" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 30h10M65 30h10" stroke="#F50057" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="30" cy="40" r="1.5" fill="#F50057"/>
                <circle cx="70" cy="40" r="1.5" fill="#F50057"/>
                <path d="M38 50c5-3 10-4 12-4s7 1 12 4" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 30c5 3 10 4 12 4s7-1 12-4" stroke="#FCE4EC" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 45c0 0 15 10 30 0" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M35 35c0 0 15-10 30 0" stroke="#F8BBD0" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 25c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zM69 25c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z" fill="#F8BBD0" stroke="#F50057" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'resistance-bands',
            title: '弹力带',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 35h40v30H30V35z" fill="#E1BEE7" stroke="#9C27B0" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 40h5M70 40h5M25 60h5M70 60h5" stroke="#9C27B0" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 40c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5M75 40c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M25 60c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5M75 60c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5" stroke="#9C27B0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M35 45h30M35 50h30M35 55h30" stroke="#BA68C8" stroke-width="2" stroke-linecap="round"/>
                <path d="M40 35v30M50 35v30M60 35v30" stroke="#CE93D8" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M20 35v30M80 35v30" stroke="#9C27B0" stroke-width="1" stroke-linecap="round" stroke-dasharray="4 2"/>
                <circle cx="20" cy="35" r="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1.5"/>
                <circle cx="20" cy="65" r="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1.5"/>
                <circle cx="80" cy="35" r="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1.5"/>
                <circle cx="80" cy="65" r="3" fill="#E1BEE7" stroke="#9C27B0" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'ab-crunch-machine',
            title: '仰卧起坐器',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="60" width="40" height="10" rx="2" fill="#78909C" stroke="#455A64" stroke-width="2"/>
                <path d="M35 60V45c0-5 5-10 15-10s15 5 15 10v15" fill="#CFD8DC" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <rect x="30" y="45" width="5" height="15" fill="#B0BEC5" stroke="#455A64" stroke-width="1.5"/>
                <rect x="65" y="45" width="5" height="15" fill="#B0BEC5" stroke="#455A64" stroke-width="1.5"/>
                <path d="M35 35h30" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M35 70v10M65 70v10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 80h10M60 80h10" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <rect x="40" y="50" width="20" height="10" rx="2" fill="#FFECB3" stroke="#FFA000" stroke-width="1.5"/>
                <path d="M45 55h10" stroke="#FFC107" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40c0 0 5 5 10 0s10 0 10 5" fill="none" stroke="#90A4AE" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 35v-5M55 35v-5" stroke="#455A64" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="50" cy="25" r="5" fill="#4FC3F7" stroke="#0288D1" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'pull-up-bar',
            title: '引体向上器',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 20h60v10H20V20z" fill="#90A4AE" stroke="#455A64" stroke-width="2" stroke-linejoin="round"/>
                <path d="M25 30v50M75 30v50" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 80h50" stroke="#455A64" stroke-width="2" stroke-linecap="round"/>
                <path d="M30 30v40M70 30v40" stroke="#78909C" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="20" y="35" width="10" height="5" rx="1" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <rect x="70" y="35" width="10" height="5" rx="1" fill="#90A4AE" stroke="#455A64" stroke-width="1.5"/>
                <path d="M20 20v-5h60v5" fill="#B0BEC5" stroke="#455A64" stroke-width="1.5" stroke-linejoin="round"/>
                <rect x="35" y="15" width="30" height="5" rx="2" fill="#4CAF50" stroke="#388E3C" stroke-width="1.5"/>
                <path d="M40 25h20" stroke="#CFD8DC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 47c0-4 2-7 5-7s5 3 5 7" stroke="#FF5722" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="50" cy="50" r="3" fill="#FFECB3" stroke="#FFA000" stroke-width="1"/>
            </svg>`
        },
        {
            id: 'fitness-gloves',
            title: '健身手套',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 50c0-10 5-20 15-20s15 10 15 20v15c0 2-1 5-5 5H40c-4 0-5-3-5-5V50z" fill="#BBDEFB" stroke="#1976D2" stroke-width="2" stroke-linejoin="round"/>
                <path d="M35 50c0 0 5-5 15-5s15 5 15 5" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 60h30" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 30c0 0 5-2 10-2s10 2 10 2" stroke="#1976D2" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M42 40v20M50 40v20M58 40v20" stroke="#64B5F6" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="42" cy="65" r="2" fill="#F44336" stroke="#D32F2F" stroke-width="1"/>
                <circle cx="50" cy="65" r="2" fill="#4CAF50" stroke="#388E3C" stroke-width="1"/>
                <circle cx="58" cy="65" r="2" fill="#FFC107" stroke="#FFA000" stroke-width="1"/>
                <path d="M35 55h30" stroke="#64B5F6" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <rect x="30" y="50" width="5" height="15" rx="2" fill="#90CAF9" stroke="#1976D2" stroke-width="1.5"/>
                <rect x="65" y="50" width="5" height="15" rx="2" fill="#90CAF9" stroke="#1976D2" stroke-width="1.5"/>
            </svg>`
        },
        {
            id: 'yoga-brick',
            title: '瑜伽砖',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M25 40h50v20H25V40z" fill="#EF9A9A" stroke="#D32F2F" stroke-width="2" stroke-linejoin="round"/>
                <path d="M30 40v20M70 40v20" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M25 40l5-10h40l5 10" fill="#FFCDD2" stroke="#D32F2F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M25 60l5 10h40l5-10" fill="#FFCDD2" stroke="#D32F2F" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M30 30l5 10M70 30l-5 10M30 70l5-10M70 70l-5-10" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 40v20M50 40v20M60 40v20" stroke="#FFCDD2" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
                <path d="M25 45h50M25 55h50" stroke="#EF5350" stroke-width="1" stroke-linecap="round"/>
                <path d="M35 30h30" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M35 70h30" stroke="#D32F2F" stroke-width="1.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'pedometer',
            title: '计步器',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="30" width="30" height="40" rx="3" fill="#E1F5FE" stroke="#0288D1" stroke-width="2"/>
                <rect x="40" y="35" width="20" height="15" rx="1" fill="#29B6F6" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M42 43h16" stroke="#B3E5FC" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M43 39h14" stroke="#B3E5FC" stroke-width="1" stroke-linecap="round"/>
                <path d="M40 55h20M40 60h20" stroke="#81D4FA" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M45 65h10" stroke="#4FC3F7" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M40 50h20" stroke="#0288D1" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 1"/>
                <circle cx="50" cy="43" r="2" fill="#B3E5FC" stroke="#0288D1" stroke-width="1"/>
                <path d="M35 75c0 0 5-10 15-10s15 10 15 10" stroke="#0288D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M42 75l3-5M50 75v-5M58 75l-3-5" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
            </svg>`
        },
        {
            id: 'weight-scale',
            title: '体重秤',
            category: 'fitness-equipment',
            svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="25" y="35" width="50" height="10" rx="2" fill="#B0BEC5" stroke="#455A64" stroke-width="2"/>
                <rect x="20" y="45" width="60" height="30" rx="3" fill="#ECEFF1" stroke="#455A64" stroke-width="2"/>
                <rect x="30" y="55" width="40" height="10" rx="2" fill="#B3E5FC" stroke="#0288D1" stroke-width="1.5"/>
                <circle cx="50" cy="60" r="10" fill="none" stroke="#0288D1" stroke-width="1.5"/>
                <path d="M50 50v20M40 60h20" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M45 55l10 10M55 55l-10 10" stroke="#0288D1" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 40h40" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M25 42h50" stroke="#CFD8DC" stroke-width="1" stroke-linecap="round"/>
                <path d="M30 72h40" stroke="#78909C" stroke-width="1" stroke-linecap="round"/>
                <path d="M27 48h46M27 52h46" stroke="#CFD8DC" stroke-width="0.75" stroke-linecap="round" stroke-dasharray="2 2"/>
            </svg>`
        }
    ],
    
    // 获取所有健身器材图标
    getAll() {
        return this.icons;
    },
    
    // 将图标添加到全局图标库
    addToGlobalIconSet() {
        if (typeof SVGGenerator !== 'undefined' && SVGGenerator.icons) {
            // 添加所有健身器材图标到全局图标集合
            SVGGenerator.icons = SVGGenerator.icons.concat(this.icons);
            console.log(`已添加 ${this.icons.length} 个健身器材图标到全局图标库`);
        } else {
            console.error('全局SVG图标生成器未定义，无法添加健身器材图标');
        }
    }
};

// 页面加载时自动将健身器材图标添加到全局图标库
document.addEventListener('DOMContentLoaded', function() {
    FitnessEquipmentIcons.addToGlobalIconSet();
});

// 导出图标集合
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FitnessEquipmentIcons;
}