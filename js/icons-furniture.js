/**
 * 家具类别图标
 * 彩色简约线条风格
 */

const FurnitureIcons = {
    // 沙发图标
    sofa: {
        id: 'sofa',
        title: '沙发',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 45h60v25H20z" fill="#F5F5F5" stroke="#965A38" stroke-width="2.5"/>
            <path d="M25 45v-10c0-2.76 2.24-5 5-5h40c2.76 0 5 2.24 5 5v10" fill="none" stroke="#965A38" stroke-width="2.5"/>
            <path d="M25 70v10M75 70v10" stroke="#965A38" stroke-width="3" stroke-linecap="round"/>
            <path d="M30 45h40v10H30z" fill="#FFCE54" stroke="#965A38" stroke-width="2"/>
            <path d="M20 55h5M75 55h5" stroke="#965A38" stroke-width="2.5"/>
            <path d="M35 42v-5M65 42v-5" stroke="#E6B46B" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2,2"/>
            <path d="M30 45c0-3 1-6 5-6h30c4 0 5 3 5 6" fill="none" stroke="#965A38" stroke-width="1.5"/>
        </svg>`
    },
    
    // 床图标
    bed: {
        id: 'bed',
        title: '床',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="45" width="60" height="30" rx="2" fill="#F5F5F5" stroke="#965A38" stroke-width="2.5"/>
            <path d="M20 55h60" stroke="#965A38" stroke-width="2"/>
            <path d="M25 45v-10h50v10" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M25 75v5M75 75v5" stroke="#965A38" stroke-width="3" stroke-linecap="round"/>
            <path d="M30 35v10M70 35v10" fill="none" stroke="#965A38" stroke-width="1.5"/>
            <path d="M35 50h30" stroke="#FFCE54" stroke-width="6" stroke-linecap="round"/>
            <path d="M35 60h30" stroke="#FFCE54" stroke-width="6" stroke-linecap="round"/>
            <path d="M35 70h30" stroke="#FFCE54" stroke-width="6" stroke-linecap="round"/>
        </svg>`
    },
    
    // 衣柜图标
    wardrobe: {
        id: 'wardrobe',
        title: '衣柜',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="20" width="50" height="65" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M50 20v65" stroke="#965A38" stroke-width="2"/>
            <circle cx="45" cy="50" r="3" fill="#965A38"/>
            <circle cx="55" cy="50" r="3" fill="#965A38"/>
            <path d="M25 85h50" stroke="#965A38" stroke-width="2.5"/>
            <path d="M35 30h5M60 30h5" stroke="#FFCE54" stroke-width="2" stroke-linecap="round"/>
            <path d="M35 40v20M65 40v20" stroke="#FFCE54" stroke-width="1.5" stroke-dasharray="2,2"/>
            <path d="M40 70h5M55 70h5" stroke="#FFCE54" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 书桌图标
    desk: {
        id: 'desk',
        title: '书桌',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="40" width="60" height="10" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M30 50v25M70 50v25" stroke="#965A38" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M25 75h50" stroke="#965A38" stroke-width="2"/>
            <rect x="55" y="55" width="10" height="15" rx="1" fill="#FFCE54" stroke="#965A38" stroke-width="1.5"/>
            <path d="M35 30v10M65 30v10" stroke="#965A38" stroke-width="1.5" stroke-dasharray="3,2"/>
            <path d="M30 35h40" stroke="#965A38" stroke-width="1.5"/>
            <circle cx="60" cy="60" r="2" fill="#965A38"/>
        </svg>`
    },
    
    // 椅子图标
    chair: {
        id: 'chair',
        title: '椅子',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="45" width="30" height="10" fill="#FFCE54" stroke="#965A38" stroke-width="2"/>
            <path d="M38 55v20M62 55v20" stroke="#965A38" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M35 35h30v10H35z" fill="#E6B46B" stroke="#965A38" stroke-width="2"/>
            <path d="M40 25v10M60 25v10" stroke="#965A38" stroke-width="2.5"/>
            <path d="M35 35c0-5 5-10 15-10s15 5 15 10" fill="none" stroke="#965A38" stroke-width="1.5"/>
            <path d="M35 75h30" stroke="#965A38" stroke-width="1.5" stroke-dasharray="2,1"/>
        </svg>`
    },
    
    // 餐桌图标
    diningTable: {
        id: 'dining-table',
        title: '餐桌',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="40" width="60" height="10" rx="2" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M30 50v25M70 50v25" stroke="#965A38" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="50" cy="35" r="5" fill="#FFCE54" stroke="#965A38" stroke-width="1.5"/>
            <path d="M35 45h30" stroke="#FFCE54" stroke-width="3" stroke-linecap="round"/>
            <path d="M30 75h40" stroke="#965A38" stroke-width="1.5"/>
            <path d="M30 65h5M65 65h5" stroke="#965A38" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M45 30a5 5 0 0 1 10 0" fill="none" stroke="#965A38" stroke-width="1.5"/>
        </svg>`
    },
    
    // 茶几图标
    coffeeTable: {
        id: 'coffee-table',
        title: '茶几',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="45" width="50" height="8" rx="2" fill="#E6B46B" stroke="#965A38" stroke-width="2"/>
            <path d="M35 53v12M65 53v12" stroke="#965A38" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M30 65h40" stroke="#965A38" stroke-width="1.5"/>
            <ellipse cx="50" cy="40" rx="15" ry="5" fill="#F5F5F5" stroke="#965A38" stroke-width="1.5"/>
            <path d="M40 36a10 5 0 0 1 20 0" fill="none" stroke="#FFCE54" stroke-width="1.5" stroke-dasharray="2,2"/>
            <ellipse cx="50" cy="40" rx="10" ry="3" fill="#FFCE54" opacity="0.5" stroke="#965A38" stroke-width="0.5"/>
            <path d="M38 40c0 0 5 2 12 2s12-2 12-2" fill="none" stroke="#965A38" stroke-width="1"/>
        </svg>`
    },
    
    // 电视柜图标
    tvStand: {
        id: 'tv-stand',
        title: '电视柜',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="50" width="60" height="20" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <rect x="25" y="55" width="20" height="10" rx="1" fill="#F5F5F5" stroke="#965A38" stroke-width="1.5"/>
            <rect x="55" y="55" width="20" height="10" rx="1" fill="#F5F5F5" stroke="#965A38" stroke-width="1.5"/>
            <path d="M25 70v5M75 70v5" stroke="#965A38" stroke-width="2" stroke-linecap="round"/>
            <rect x="30" y="30" width="40" height="20" rx="2" fill="#5D9CEC" stroke="#333" stroke-width="1.5"/>
            <path d="M35 40h30" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
            <path d="M50 30v-5M35 75h30" stroke="#965A38" stroke-width="1.5" stroke-dasharray="2,1"/>
            <circle cx="35" cy="60" r="1.5" fill="#965A38"/>
            <circle cx="65" cy="60" r="1.5" fill="#965A38"/>
        </svg>`
    },
    
    // 鞋柜图标
    shoeRack: {
        id: 'shoe-rack',
        title: '鞋柜',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="25" width="50" height="55" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M25 45h50M25 65h50" stroke="#965A38" stroke-width="2"/>
            <path d="M30 35h10s2 0 2-2-2-2-2-2H30s-2 0-2 2 2 2 2 2z" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <path d="M50 35h10s2 0 2-2-2-2-2-2H50s-2 0-2 2 2 2 2 2z" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <path d="M35 55h10s2 0 2-2-2-2-2-2H35s-2 0-2 2 2 2 2 2z" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <path d="M55 55h10s2 0 2-2-2-2-2-2H55s-2 0-2 2 2 2 2 2z" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <path d="M30 75h10s2 0 2-2-2-2-2-2H30s-2 0-2 2 2 2 2 2z" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <path d="M50 75h10s2 0 2-2-2-2-2-2H50s-2 0-2 2 2 2 2 2z" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <path d="M25 80h50" stroke="#965A38" stroke-width="2.5"/>
        </svg>`
    },
    
    // 置物架图标
    shelf: {
        id: 'shelf',
        title: '置物架',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="25" width="50" height="55" rx="0" fill="none" stroke="#965A38" stroke-width="2.5"/>
            <path d="M25 40h50M25 55h50M25 70h50" stroke="#965A38" stroke-width="2"/>
            <rect x="30" y="30" width="10" height="5" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <rect x="45" y="30" width="10" height="5" fill="#FF9F37" stroke="#965A38" stroke-width="1"/>
            <rect x="60" y="30" width="10" height="5" fill="#FFCE54" stroke="#965A38" stroke-width="1"/>
            <rect x="30" y="45" width="15" height="5" fill="#5D9CEC" stroke="#333" stroke-width="1"/>
            <rect x="55" y="45" width="15" height="5" fill="#5D9CEC" stroke="#333" stroke-width="1"/>
            <rect x="35" y="60" width="30" height="5" fill="#A0D468" stroke="#333" stroke-width="1"/>
            <path d="M30 80v5M70 80v5" stroke="#965A38" stroke-width="2" stroke-linecap="round"/>
        </svg>`
    },
    
    // 梳妆台图标
    dressingTable: {
        id: 'dressing-table',
        title: '梳妆台',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="50" width="40" height="15" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2"/>
            <rect x="35" y="65" width="30" height="10" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2"/>
            <path d="M35 75v5M65 75v5" stroke="#965A38" stroke-width="2" stroke-linecap="round"/>
            <rect x="25" y="20" width="50" height="30" rx="1" fill="#F5F5F5" stroke="#965A38" stroke-width="2"/>
            <ellipse cx="50" cy="57.5" rx="5" ry="2.5" fill="#F5F5F5" stroke="#965A38" stroke-width="1"/>
            <circle cx="50" cy="35" r="10" fill="#C0E6FF" stroke="#965A38" stroke-width="1.5"/>
            <circle cx="50" cy="35" r="7" fill="none" stroke="#965A38" stroke-width="1" stroke-dasharray="2,2"/>
            <path d="M45 70h10" stroke="#965A38" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M43 30l4 4M57 30l-4 4" stroke="#965A38" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 床头柜图标
    nightstand: {
        id: 'nightstand',
        title: '床头柜',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="35" width="40" height="40" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M30 50h40" stroke="#965A38" stroke-width="2"/>
            <rect x="35" y="40" width="30" height="5" rx="1" fill="#F5F5F5" stroke="#965A38" stroke-width="1"/>
            <rect x="40" y="55" width="20" height="15" rx="1" fill="#FFCE54" stroke="#965A38" stroke-width="1.5"/>
            <path d="M30 75v5M70 75v5" stroke="#965A38" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="50" cy="62.5" r="2" fill="#965A38"/>
            <path d="M45 30h10v5H45z" fill="#A0D468" stroke="#333" stroke-width="1"/>
            <path d="M40 60h20" stroke="#965A38" stroke-width="1" stroke-dasharray="2,1"/>
        </svg>`
    },
    
    // 书架图标
    bookshelf: {
        id: 'bookshelf',
        title: '书架',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="20" width="50" height="65" rx="0" fill="#E6B46B" stroke="#965A38" stroke-width="2.5"/>
            <path d="M25 35h50M25 50h50M25 65h50" stroke="#965A38" stroke-width="2"/>
            <path d="M30 25h4v10h-4zM35 25h3v10h-3zM40 25h2v10h-2zM45 25h5v10h-5zM55 25h4v10h-4zM60 25h3v10h-3zM65 25h5v10h-5z" fill="#FC6E51" stroke="#965A38" stroke-width="0.5"/>
            <path d="M30 40h3v10h-3zM35 40h4v10h-4zM45 40h4v10h-4zM50 40h2v10h-2zM55 40h3v10h-3zM60 40h5v10h-5z" fill="#5D9CEC" stroke="#333" stroke-width="0.5"/>
            <path d="M30 55h5v10h-5zM40 55h3v10h-3zM45 55h2v10h-2zM50 55h5v10h-5zM60 55h4v10h-4zM65 55h5v10h-5z" fill="#A0D468" stroke="#333" stroke-width="0.5"/>
            <path d="M25 85h50" stroke="#965A38" stroke-width="2.5"/>
        </svg>`
    },
    
    // 懒人沙发图标
    beanbag: {
        id: 'beanbag',
        title: '懒人沙发',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 65c0 8 10 15 20 15s20-7 20-15c0-15-10-35-20-35S30 50 30 65z" fill="#FC6E51" stroke="#965A38" stroke-width="2.5"/>
            <path d="M35 65c0 5 7 10 15 10s15-5 15-10c0-12-7-25-15-25S35 53 35 65z" fill="#FFCE54" stroke="#965A38" stroke-width="0"/>
            <path d="M35 45c3-5 8-8 15-8s12 3 15 8" stroke="#965A38" stroke-width="1.5"/>
            <path d="M30 55c0 0 5-2 20-2s20 2 20 2" stroke="#965A38" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M35 65c0 0 5-2 15-2s15 2 15 2" stroke="#965A38" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2,2"/>
            <path d="M40 75c0 0 5-1 10-1s10 1 10 1" stroke="#965A38" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
    },
    
    // 折叠桌椅图标
    foldingFurniture: {
        id: 'folding-furniture',
        title: '折叠桌椅',
        category: 'furniture',
        svg: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="35" width="40" height="5" rx="1" fill="#E6B46B" stroke="#965A38" stroke-width="2"/>
            <path d="M35 40v20M65 40v20" stroke="#965A38" stroke-width="2" stroke-linecap="round"/>
            <path d="M35 40l-10 20M65 40l10 20" stroke="#965A38" stroke-width="1.5" stroke-dasharray="2,2"/>
            <path d="M25 60h50" stroke="#965A38" stroke-width="2"/>
            <rect x="40" y="65" width="20" height="5" rx="1" fill="#FFCE54" stroke="#965A38" stroke-width="1.5"/>
            <path d="M45 70v10M55 70v10" stroke="#965A38" stroke-width="2" stroke-linecap="round"/>
            <path d="M45 70l-5 10M55 70l5 10" stroke="#965A38" stroke-width="1.5" stroke-dasharray="2,2"/>
            <path d="M40 80h20" stroke="#965A38" stroke-width="1.5"/>
            <path d="M50 30v5M50 65v5" stroke="#965A38" stroke-width="1" stroke-linecap="round" stroke-dasharray="2,1"/>
        </svg>`
    }
};

// 将家具图标添加到SVGGenerator的图标集合中
if (typeof SVGGenerator !== 'undefined') {
    // 将所有家具图标添加到SVGGenerator的icons数组中
    Object.values(FurnitureIcons).forEach(icon => {
        // 检查图标是否已存在
        const exists = SVGGenerator.icons.some(existing => existing.id === icon.id);
        if (!exists) {
            SVGGenerator.icons.push(icon);
        }
    });
    
    console.log('家具图标已加载:', Object.keys(FurnitureIcons).length, '个');
}
