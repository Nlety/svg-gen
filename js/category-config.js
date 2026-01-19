/**
 * 图标类别配置文件
 * 提供类别的名称、排序和显示信息
 */

const CategoryConfig = {
    // 类别排序信息，数字越小优先级越高
    order: {
        'kitchen': 10,           // 厨房用品
        'bathroom': 20,          // 卫浴用品
        'bedding': 30,           // 床上用品
        'menswear': 40,          // 男装
        'womenswear': 50,        // 女装
        'childrenswear': 60,     // 童装
        'footwear': 70,          // 鞋类
        'accessories': 80,       // 配饰
        'jewelry': 85,           // 珠宝首饰
        'fashion-accessories': 86, // 时尚配饰
        'furniture': 90,         // 家具
        'electronics': 1,        // 电子设备
        'stationery': 110,       // 文具
        'app': 120,              // APP/UI
        'fitness-equipment': 130, // 健身器材
        'ball-sports': 140,      // 球类运动
        'outdoor-gear': 150,     // 户外装备
        'swimming-gear': 160,    // 游泳装备
        'baby-products': 170,    // 婴儿用品
        'toys': 180,             // 儿童玩具
        'childrens-education': 190, // 儿童教育
        'cosmetics': 200,        // 美妆个护
        'skincare': 210,         // 护肤品
        'personal-care': 220,    // 个人护理
        'haircare-tools': 230,   // 美发工具
        'food': 15,              // 食品
        'office-equipment': 115, // 办公设备
        'paper-products': 116,   // 纸制品
        'cleaning-tools': 240,   // 清洁工具
        'cleaning-agents': 245,  // 清洁剂
        'storage-organization': 250, // 收纳整理
        'pet-food': 260,         // 宠物食品
        'pet-supplies': 261,     // 宠物用品
        'car-electronics': 270,  // 车载电子
        'car-cleaning': 271,     // 汽车清洁
        'car-decoration': 272,   // 汽车装饰
        'car-repair': 273,       // 汽车维修
        'common-medicines': 280, // 常用药品
        'medical-devices': 281,  // 医疗器械
        'rehabilitation-care': 282, // 康复护理
        'books-media': 290,      // 书籍音像
        'gifts': 295            // 礼品
    },

    // 类别的显示名称
    displayName: {
        'kitchen': '厨房用品',
        'bathroom': '卫浴用品',
        'bedding': '床上用品',
        'menswear': '男装',
        'womenswear': '女装',
        'childrenswear': '童装',
        'footwear': '鞋类',
        'accessories': '配饰',
        'jewelry': '珠宝首饰',
        'fashion-accessories': '时尚配饰',
        'furniture': '家具',
        'electronics': '电子设备',
        'stationery': '文具',
        'app': 'APP/UI',
        'fitness-equipment': '健身器材',
        'ball-sports': '球类运动',
        'outdoor-gear': '户外装备',
        'swimming-gear': '游泳装备',
        'baby-products': '婴儿用品',
        'toys': '儿童玩具',
        'childrens-education': '儿童教育',
        'cosmetics': '美妆个护',
        'skincare': '护肤品',
        'personal-care': '个人护理',
        'haircare-tools': '美发工具',
        'food': '食品',
        'office-equipment': '办公设备',
        'paper-products': '纸制品',
        'cleaning-tools': '清洁工具',
        'cleaning-agents': '清洁剂',
        'storage-organization': '收纳整理',
        'pet-food': '宠物食品',
        'pet-supplies': '宠物用品',
        'car-electronics': '车载电子',
        'car-cleaning': '汽车清洁',
        'car-decoration': '汽车装饰',
        'car-repair': '汽车维修',
        'common-medicines': '常用药品',
        'medical-devices': '医疗器械',
        'rehabilitation-care': '康复护理',
        'books-media': '书籍音像',
        'gifts': '礼品'
    },

    // 获取所有类别，按照优先级排序
    getAllCategories() {
        return Object.keys(this.order)
            .sort((a, b) => this.order[a] - this.order[b]);
    },
    
    // 获取类别的显示名称
    getCategoryDisplayName(categoryCode) {
        return this.displayName[categoryCode] || categoryCode;
    },
    
    // 对图标数组按类别优先级排序
    sortIconsByCategory(icons) {
        const orderMap = this.order;
        return [...icons].sort((a, b) => {
            // 首先按类别优先级排序
            const categoryDiff = (orderMap[a.category] || 999) - (orderMap[b.category] || 999);
            if (categoryDiff !== 0) return categoryDiff;
            
            // 同一类别内按标题字母排序
            return a.title.localeCompare(b.title);
        });
    }
};

// 导出配置对象
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CategoryConfig;
}
