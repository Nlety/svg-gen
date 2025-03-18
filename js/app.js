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
    
    // 新增PNG相关元素
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const pngSizeOptions = document.getElementById('png-size-options');
    const customSizeInput = document.getElementById('custom-size');
    const generatePngBtn = document.getElementById('generate-png');
    const downloadPngBtn = document.getElementById('download-png');
    const pngPreview = document.getElementById('png-preview');
    
    const downloadIconFontBtn = document.getElementById('download-iconfont-svg');
    
    let currentIcon = null;
    let currentPngSize = 128; // 默认PNG尺寸
    let pngCanvas = null;
    let inSelectMode = false; // 是否处于图标选择模式
    
    // 初始化页面
    initPage();
    
    // 初始化类别下拉菜单，按照配置的顺序排序
    function initCategorySelect() {
        // 清除现有选项（保留"所有分类"选项）
        while (categorySelect.options.length > 1) {
            categorySelect.remove(1);
        }
        
        // 获取所有使用过的类别，并按配置顺序排列
        const categories = SVGGenerator.getAllCategories(true);
        
        // 添加排序后的类别选项
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = getCategoryName(category);
            categorySelect.appendChild(option);
        });
    }
    
    // 初始化页面
    function initPage() {
        // 初始化类别下拉菜单
        initCategorySelect();
        
        // 展示所有图标（按类别排序）
        displayIcons(SVGGenerator.getAllIcons(true));
    }
    
    // 事件监听
    searchInput.addEventListener('input', filterIcons);
    categorySelect.addEventListener('change', filterIcons);
    modalClose.addEventListener('click', closeModal);
    downloadBtn.addEventListener('click', downloadSVG);
    copyBtn.addEventListener('click', copySVGCode);
    
    // 新增PNG相关事件监听
    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
    generatePngBtn.addEventListener('click', generatePngPreview);
    downloadPngBtn.addEventListener('click', downloadPng);
    customSizeInput.addEventListener('input', updateCustomSize);
    
    // 新增iconfont兼容SVG下载事件监听
    downloadIconFontBtn.addEventListener('click', downloadIconFontSVG);
    
    // 初始化PNG尺寸选项
    initPngSizeOptions();
    
    // 初始化批量下载功能
    BatchDownload.init();
    
    // 点击图标外部关闭模态框
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 初始化PNG尺寸选项
    function initPngSizeOptions() {
        const sizeOptions = SVGUtils.getPngSizeOptions();
        pngSizeOptions.innerHTML = '';
        
        sizeOptions.forEach(option => {
            const optionEl = document.createElement('div');
            optionEl.className = 'png-size-option';
            if (option.value === currentPngSize) {
                optionEl.classList.add('selected');
            }
            optionEl.textContent = option.label;
            optionEl.dataset.size = option.value;
            
            optionEl.addEventListener('click', () => {
                // 移除之前的选中状态
                document.querySelectorAll('.png-size-option').forEach(el => {
                    el.classList.remove('selected');
                });
                
                // 设置新的选中状态
                optionEl.classList.add('selected');
                currentPngSize = option.value;
                customSizeInput.value = currentPngSize;
                
                // 重置下载按钮状态
                downloadPngBtn.disabled = true;
            });
            
            pngSizeOptions.appendChild(optionEl);
        });
    }
    
    // 更新自定义尺寸
    function updateCustomSize() {
        const size = parseInt(customSizeInput.value, 10);
        
        if (size && size >= 16 && size <= 2048) {
            currentPngSize = size;
            
            // 移除之前的选中状态
            document.querySelectorAll('.png-size-option').forEach(el => {
                el.classList.remove('selected');
            });
            
            // 尝试找到匹配的预设尺寸并选中
            const matchOption = document.querySelector(`.png-size-option[data-size="${size}"]`);
            if (matchOption) {
                matchOption.classList.add('selected');
            }
            
            // 重置下载按钮状态
            downloadPngBtn.disabled = true;
        }
    }
    
    // 切换选项卡
    function switchTab(tabId) {
        tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabId);
        });
        
        tabContents.forEach(content => {
            content.classList.toggle('active', content.id === tabId);
        });
    }
    
    // 生成PNG预览
    function generatePngPreview() {
        if (!currentIcon) return;
        
        generatePngBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 生成中...';
        generatePngBtn.disabled = true;
        
        // 清空预览区域
        pngPreview.innerHTML = '';
        
        // 创建临时的SVG元素
        const svgBlob = new Blob([currentIcon.svg], {type: 'image/svg+xml;charset=utf-8'});
        const url = URL.createObjectURL(svgBlob);
        
        const img = new Image();
        img.onload = function() {
            try {
                // 创建canvas
                pngCanvas = document.createElement('canvas');
                pngCanvas.width = currentPngSize;
                pngCanvas.height = currentPngSize;
                const ctx = pngCanvas.getContext('2d');
                
                // 绘制SVG到canvas
                ctx.clearRect(0, 0, currentPngSize, currentPngSize);
                ctx.drawImage(img, 0, 0, currentPngSize, currentPngSize);
                
                // 显示预览
                pngPreview.appendChild(pngCanvas);
                
                // 启用下载按钮
                downloadPngBtn.disabled = false;
                
                // 恢复生成按钮状态
                generatePngBtn.innerHTML = '<i class="fas fa-eye"></i> 预览生成';
                generatePngBtn.disabled = false;
                
            } catch (err) {
                console.error('PNG生成错误:', err);
                generatePngBtn.innerHTML = '<i class="fas fa-times"></i> 生成失败';
                setTimeout(() => {
                    generatePngBtn.innerHTML = '<i class="fas fa-eye"></i> 预览生成';
                    generatePngBtn.disabled = false;
                }, 2000);
            }
            // 清理URL对象
            URL.revokeObjectURL(url);
        };
        
        img.onerror = function() {
            console.error('加载SVG图像失败');
            generatePngBtn.innerHTML = '<i class="fas fa-times"></i> 加载失败';
            setTimeout(() => {
                generatePngBtn.innerHTML = '<i class="fas fa-eye"></i> 预览生成';
                generatePngBtn.disabled = false;
            }, 2000);
            URL.revokeObjectURL(url);
        };
        
        img.src = url;
    }
    
    // 下载PNG
    function downloadPng() {
        if (!currentIcon || !pngCanvas) return;
        
        downloadPngBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 处理中...';
        downloadPngBtn.disabled = true;
        
        try {
            pngCanvas.toBlob(function(blob) {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${currentIcon.id}_${currentPngSize}x${currentPngSize}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                
                // 清理URL对象
                URL.revokeObjectURL(url);
                
                // 显示下载成功提示
                downloadPngBtn.innerHTML = '<i class="fas fa-check"></i> 下载成功';
                setTimeout(() => {
                    downloadPngBtn.innerHTML = '<i class="fas fa-download"></i> 下载PNG';
                    downloadPngBtn.disabled = false;
                }, 2000);
            }, 'image/png');
        } catch (err) {
            console.error('PNG下载错误:', err);
            downloadPngBtn.innerHTML = '<i class="fas fa-times"></i> 下载失败';
            setTimeout(() => {
                downloadPngBtn.innerHTML = '<i class="fas fa-download"></i> 下载PNG';
                downloadPngBtn.disabled = false;
            }, 2000);
        }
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
        // 优先使用CategoryConfig中的显示名称
        if (typeof CategoryConfig !== 'undefined') {
            return CategoryConfig.getCategoryDisplayName(categoryCode);
        }
        
        // 备用映射（兼容旧代码）
        const categories = {
            'kitchen': '厨房用品',
            'bathroom': '卫浴用品',
            'bedding': '床上用品',
            'menswear': '男装',
            'womenswear': '女装',
            'childrenswear': '童装',
            'footwear': '鞋类',
            'accessories': '配饰',
            'furniture': '家具',
            'electronics': '电子设备',
            'stationery': '文具',
            'app': 'APP/UI'
        };
        return categories[categoryCode] || categoryCode;
    }
    
    // 过滤图标（使用支持排序的搜索函数）
    function filterIcons() {
        const searchTerm = searchInput.value.trim();
        const category = categorySelect.value;
        
        // 使用带排序功能的搜索函数
        const filteredIcons = SVGGenerator.searchIcons(searchTerm, category, true);
        
        // 显示筛选后的图标
        displayIcons(filteredIcons);
    }
    
    // 打开模态框
    function openModal(icon) {
        currentIcon = icon;
        modalPreview.innerHTML = icon.svg;
        svgCode.textContent = icon.svg;
        modal.style.display = 'block';
        
        // 重置选项卡状态
        switchTab('svg-tab');
        
        // 重置PNG相关状态
        pngPreview.innerHTML = '';
        pngCanvas = null;
        downloadPngBtn.disabled = true;
        
        // 确保自定义尺寸为当前选择的尺寸
        customSizeInput.value = currentPngSize;
    }
    
    // 关闭模态框
    function closeModal() {
        modal.style.display = 'none';
    }
    
    // 下载SVG（更新的方法）
    function downloadSVG() {
        if (!currentIcon) return;
        
        // 使用SVGUtils工具处理SVG代码
        const blobUrl = SVGUtils.createDownloadableSVG(currentIcon.svg);
        
        // 创建下载链接
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = `${currentIcon.id}.svg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        // 释放Blob URL
        URL.revokeObjectURL(blobUrl);
        
        // 显示下载成功提示
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> 下载成功';
        setTimeout(() => {
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> 下载SVG';
        }, 2000);
    }
    
    // 复制SVG代码（更新的方法）
    function copySVGCode() {
        if (!currentIcon) return;
        
        // 使用SVGUtils工具格式化SVG代码
        const formattedSVG = SVGUtils.formatSVG(currentIcon.svg);
        
        navigator.clipboard.writeText(formattedSVG).then(() => {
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
    
    // 下载iconfont兼容的SVG
    function downloadIconFontSVG() {
        if (!currentIcon) return;
        
        downloadIconFontBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 处理中...';
        downloadIconFontBtn.disabled = true;
        
        try {
            // 使用SVGUtils工具处理SVG代码，生成iconfont兼容版本
            const blobUrl = SVGUtils.createIconFontCompatibleSVG(currentIcon.svg);
            
            // 创建下载链接
            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = `${currentIcon.id}_iconfont.svg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            
            // 释放Blob URL
            URL.revokeObjectURL(blobUrl);
            
            // 显示下载成功提示
            downloadIconFontBtn.innerHTML = '<i class="fas fa-check"></i> 下载成功';
            setTimeout(() => {
                downloadIconFontBtn.innerHTML = '<i class="fab fa-font-awesome"></i> iconfont版';
            }, 2000);
        } catch (error) {
            console.error('下载iconfont兼容SVG错误:', error);
            downloadIconFontBtn.innerHTML = '<i class="fas fa-times"></i> 处理失败';
            setTimeout(() => {
                downloadIconFontBtn.innerHTML = '<i class="fab fa-font-awesome"></i> iconfont版';
                downloadIconFontBtn.disabled = false;
            }, 2000);
        }
    }
    
    // 渲染图标到容器
    function renderIcons(icons) {
        const container = document.getElementById('icons-container');
        container.innerHTML = '';
        
        if (icons.length === 0) {
            container.innerHTML = '<div class="no-results">没有找到匹配的图标</div>';
            return;
        }
        
        icons.forEach(icon => {
            const iconCard = document.createElement('div');
            iconCard.className = 'icon-card';
            iconCard.dataset.id = icon.id; // 使用可能已处理过的唯一ID
            iconCard.dataset.category = icon.category;
            
            const iconPreview = document.createElement('div');
            iconPreview.className = 'icon-preview';
            iconPreview.innerHTML = icon.svg;
            
            const iconTitle = document.createElement('div');
            iconTitle.className = 'icon-title';
            iconTitle.textContent = icon.title; // 显示可能带有序号的标题
            
            const iconCategory = document.createElement('div');
            iconCategory.className = 'icon-category';
            iconCategory.textContent = getCategoryDisplayName(icon.category);
            
            iconCard.appendChild(iconPreview);
            iconCard.appendChild(iconTitle);
            iconCard.appendChild(iconCategory);
            
            // 为图标卡片添加点击事件
            iconCard.addEventListener('click', (e) => {
                if (e.target.closest('.selection-checkbox')) {
                    return; // 如果点击的是复选框，不触发模态框
                }
                
                if (window.BatchDownload.selectAllMode) {
                    // 处于批量选择模式，点击选择图标而非打开详情
                    toggleIconSelection(icon.id);
                } else {
                    // 正常模式，打开详情模态框
                    openIconModal(icon);
                }
            });
            
            // 添加选择复选框
            const checkbox = document.createElement('div');
            checkbox.className = 'selection-checkbox';
            checkbox.innerHTML = '<i class="far fa-square"></i>';
            checkbox.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleIconSelection(icon.id);
            });
            
            iconCard.appendChild(checkbox);
            container.appendChild(iconCard);
        });
    }
    
    // 打开图标详情模态框，显示SVG详情
    function openIconModal(icon) {
        const modal = document.getElementById('icon-modal');
        const modalPreview = document.getElementById('modal-preview');
        const svgCode = document.getElementById('svg-code');
        
        // 设置模态框内容
        modalPreview.innerHTML = icon.svg;
        svgCode.textContent = icon.svg;
        
        // 设置当前图标ID以用于下载
        modal.dataset.iconId = icon.id;
        
        // 更新模态框标题
        document.querySelector('#icon-modal .modal-content').appendChild(
            createModalTitle(icon.title, getCategoryDisplayName(icon.category))
        );
        
        // 显示模态框
        modal.style.display = 'block';
        
        // 重置当前活动标签为SVG
        document.querySelector('.tab.active').classList.remove('active');
        document.querySelector('.tab[data-tab="svg-tab"]').classList.add('active');
        document.querySelector('.tab-content.active').classList.remove('active');
        document.getElementById('svg-tab').classList.add('active');
        
        // 清空PNG预览区域
        document.getElementById('png-preview').innerHTML = '';
        document.getElementById('download-png').disabled = true;
    }
});
