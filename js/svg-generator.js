/**
 * SVG图标生成器
 * 提供各类SVG图标的生成与管理功能
 */

const SVGGenerator = {
    // 存储所有图标的数组
    icons: [],

    // 添加图标
    addIcon(icon) {
        this.icons.push(icon);
    },

    // 添加多个图标
    addIcons(icons) {
        this.icons = this.icons.concat(icons);
    },

    // 获取所有图标，可以按排序顺序返回
    getAllIcons(sorted = true) {
        if (sorted && typeof CategoryConfig !== 'undefined') {
            return CategoryConfig.sortIconsByCategory(this.icons);
        }
        return this.icons;
    },
    
    // 按类别获取图标，可以按排序顺序返回
    getIconsByCategory(category, sorted = true) {
        const filteredIcons = this.icons.filter(icon => icon.category === category);
        if (sorted && typeof CategoryConfig !== 'undefined') {
            return filteredIcons.sort((a, b) => a.title.localeCompare(b.title));
        }
        return filteredIcons;
    },
    
    // 获取所有使用过的类别，可以按排序顺序返回
    getAllCategories(sorted = true) {
        // 如果配置类可用且需要排序
        if (sorted && typeof CategoryConfig !== 'undefined') {
            // 获取所有已配置的类别
            const configuredCategories = CategoryConfig.getAllCategories();
            // 过滤出实际存在图标的类别
            return configuredCategories.filter(category => 
                this.icons.some(icon => icon.category === category)
            );
        }
        
        // 不排序或无配置类时，直接从图标集合中提取唯一类别
        return [...new Set(this.icons.map(icon => icon.category))];
    },

    // 按ID获取单个图标
    getIconById(id) {
        return this.icons.find(icon => icon.id === id);
    },

    // 搜索图标，可以按排序顺序返回
    searchIcons(term, category = 'all', sorted = true) {
        let results = this.icons;
        
        // 按类别筛选
        if (category !== 'all') {
            results = results.filter(icon => icon.category === category);
        }
        
        // 按搜索词筛选
        if (term) {
            const lowerTerm = term.toLowerCase();
            results = results.filter(icon => {
                const lowerTitle = icon.title.toLowerCase();
                const lowerCategory = icon.category.toLowerCase();
                const displayCategory = CategoryConfig ? 
                    CategoryConfig.getCategoryDisplayName(icon.category).toLowerCase() : 
                    icon.category.toLowerCase();
                
                return lowerTitle.includes(lowerTerm) || 
                       lowerCategory.includes(lowerTerm) || 
                       displayCategory.includes(lowerTerm);
            });
        }
        
        // 排序结果
        if (sorted && typeof CategoryConfig !== 'undefined') {
            return CategoryConfig.sortIconsByCategory(results);
        }
        
        return results;
    }
};

// 导出对象，兼容模块化环境
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SVGGenerator;
}
