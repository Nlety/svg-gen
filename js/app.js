document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const iconsContainer = document.getElementById('icons-container');
    const searchInput = document.getElementById('search');
    const categorySelect = document.getElementById('category');
    const modal = document.getElementById('icon-modal');
    const modalClose = document.querySelector('.close');
    const modalPreview = document.getElementById('modal-preview');
    const svgCode = document.getElementById('svg-code');
    const downloadBtn = document.getElementById('download-svg');
    const copyBtn = document.getElementById('copy-svg-code');
    
    let currentIcon = null;
    
    // 初始化页面
    initPage();
    
    // 事件监听
    searchInput.addEventListener('input', filterIcons);
    categorySelect.addEventListener('change', filterIcons);
    modalClose.addEventListener('click', closeModal);
    downloadBtn.addEventListener('click', downloadSVG);
    copyBtn.addEventListener('click', copySVGCode);
    
    // 点击图标外部关闭模态框
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 初始化页面
    function initPage() {
        displayIcons(SVGGenerator.getAllIcons());
    }
    
    // 展示图标
    function displayIcons(icons) {
        // 清空容器
        iconsContainer.innerHTML = '';
        
        if (icons.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.textContent = '没有找到匹配的图标';
            iconsContainer.appendChild(noResults);
            return;
        }
        
        // 渲染每个图标
        icons.forEach(icon => {
            const iconCard = document.createElement('div');
            iconCard.className = 'icon-card';
            iconCard.dataset.id = icon.id;
            
            const iconPreview = document.createElement('div');
            iconPreview.className = 'icon-preview';
            iconPreview.innerHTML = icon.svg;
            
            const iconTitle = document.createElement('div');
            iconTitle.className = 'icon-title';
            iconTitle.textContent = icon.title;
            
            const iconCategory = document.createElement('div');
            iconCategory.className = 'icon-category';
            iconCategory.textContent = getCategoryName(icon.category);
            
            iconCard.appendChild(iconPreview);
            iconCard.appendChild(iconTitle);
            iconCard.appendChild(iconCategory);
            
            // 添加点击事件
            iconCard.addEventListener('click', () => openModal(icon));
            
            iconsContainer.appendChild(iconCard);
        });
    }
    
    // 根据分类代码获取分类名称
    function getCategoryName(categoryCode) {
        const categories = {
            'kitchen': '厨房用品',
            'bathroom': '卫浴用品',
            'furniture': '家具',
            'electronics': '电子设备',
            'stationery': '文具',
            'app': 'APP/UI'
        };
        return categories[categoryCode] || categoryCode;
    }
    
    // 过滤图标
    function filterIcons() {
        const searchTerm = searchInput.value.trim();
        const category = categorySelect.value;
        
        let filteredIcons = SVGGenerator.getAllIcons();
        
        // 先按分类筛选
        if (category !== 'all') {
            filteredIcons = filteredIcons.filter(icon => icon.category === category);
        }
        
        // 再按搜索词筛选
        if (searchTerm) {
            filteredIcons = filteredIcons.filter(icon => 
                icon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                getCategoryName(icon.category).toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // 显示筛选后的图标
        displayIcons(filteredIcons);
    }
    
    // 打开模态框
    function openModal(icon) {
        currentIcon = icon;
        modalPreview.innerHTML = icon.svg;
        svgCode.textContent = icon.svg;
        modal.style.display = 'block';
    }
    
    // 关闭模态框
    function closeModal() {
        modal.style.display = 'none';
    }
    
    // 下载SVG
    function downloadSVG() {
        if (!currentIcon) return;
        
        const blob = new Blob([currentIcon.svg], {type: 'image/svg+xml'});
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentIcon.id}.svg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    // 复制SVG代码
    function copySVGCode() {
        if (!currentIcon) return;
        
        navigator.clipboard.writeText(currentIcon.svg).then(() => {
            copyBtn.innerHTML = '<i class="fas fa-check"></i> 复制成功';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-code"></i> 复制代码';
            }, 2000);
        }).catch(err => {
            console.error('无法复制代码:', err);
            copyBtn.innerHTML = '<i class="fas fa-times"></i> 复制失败';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-code"></i> 复制代码';
            }, 2000);
        });
    }
});
