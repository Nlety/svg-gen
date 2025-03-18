/**
 * 批量下载功能模块
 * 提供图标多选和批量下载为ZIP的功能
 */

// 使用立即执行函数表达式(IIFE)避免全局变量污染
(function() {
    const BatchDownload = {
        // 存储选中的图标ID
        selectedIcons: [],
        // 是否在全选模式
        selectAllMode: false,

        /**
         * 初始化批量下载功能
         */
        init() {
            // 初始化DOM元素引用
            this.bindElements();
            // 绑定事件处理程序
            this.bindEvents();
            // 初始化状态
            this.updateToolbarState();
        },

        /**
         * 绑定DOM元素
         */
        bindElements() {
            // 工具栏元素
            this.selectAllBtn = document.getElementById('select-all-btn');
            this.deselectAllBtn = document.getElementById('deselect-all-btn');
            this.batchDownloadBtn = document.getElementById('batch-download-btn');
            this.selectionCount = document.getElementById('selection-count');
            this.downloadSvgBtn = document.getElementById('download-selected-svg');
            this.downloadPngBtn = document.getElementById('download-selected-png');
            
            // PNG批量导出对话框元素
            this.batchPngModal = document.getElementById('batch-png-modal');
            this.batchPngClose = document.getElementById('batch-png-close');
            this.batchPngSize = document.getElementById('batch-png-size');
            this.startBatchDownloadBtn = document.getElementById('start-batch-download');
            this.cancelBatchDownloadBtn = document.getElementById('cancel-batch-download');
            this.batchProgressContainer = document.getElementById('batch-progress-container');
            this.batchProgress = document.getElementById('batch-progress');
            this.batchProgressText = document.getElementById('batch-progress-text');
        },

        /**
         * 绑定事件处理程序
         */
        bindEvents() {
            // 全选按钮事件
            if(this.selectAllBtn) {
                this.selectAllBtn.addEventListener('click', () => this.toggleSelectAll(true));
            }
            
            // 取消全选按钮事件
            if(this.deselectAllBtn) {
                this.deselectAllBtn.addEventListener('click', () => this.toggleSelectAll(false));
            }
            
            // 下载SVG按钮事件
            if(this.downloadSvgBtn) {
                this.downloadSvgBtn.addEventListener('click', e => {
                    e.preventDefault();
                    this.downloadSelectedSvg();
                });
            }
            
            // 下载PNG按钮事件
            if(this.downloadPngBtn) {
                this.downloadPngBtn.addEventListener('click', e => {
                    e.preventDefault();
                    this.openPngDialog();
                });
            }
            
            // PNG对话框关闭按钮
            if(this.batchPngClose) {
                this.batchPngClose.addEventListener('click', () => {
                    this.batchPngModal.style.display = 'none';
                });
            }
            
            // 点击对话框外部关闭对话框
            if(this.batchPngModal) {
                window.addEventListener('click', (event) => {
                    if (event.target === this.batchPngModal) {
                        this.batchPngModal.style.display = 'none';
                    }
                });
            }
            
            // 开始批量下载PNG按钮
            if(this.startBatchDownloadBtn) {
                this.startBatchDownloadBtn.addEventListener('click', () => {
                    this.downloadSelectedPng();
                });
            }
            
            // 取消按钮
            if(this.cancelBatchDownloadBtn) {
                this.cancelBatchDownloadBtn.addEventListener('click', () => {
                    this.batchPngModal.style.display = 'none';
                });
            }

            // 添加iconfont版SVG下载按钮事件
            const downloadIconfontSvgBtn = document.getElementById('download-selected-iconfont');
            if (downloadIconfontSvgBtn) {
                downloadIconfontSvgBtn.addEventListener('click', e => {
                    e.preventDefault();
                    this.downloadSelectedIconfontSvg();
                });
            }
        },

        /**
         * 切换图标的选中状态
         * @param {string} iconId - 图标的ID
         * @param {boolean} selected - 是否选中
         */
        toggleIconSelection(iconId, selected) {
            const iconIndex = this.selectedIcons.indexOf(iconId);
            
            // 如果要选中但不在数组中，则添加
            if (selected && iconIndex === -1) {
                this.selectedIcons.push(iconId);
            }
            // 如果要取消选中且在数组中，则移除
            else if (!selected && iconIndex !== -1) {
                this.selectedIcons.splice(iconIndex, 1);
            }
            
            // 更新UI状态
            this.updateToolbarState();
            
            // 更新图标卡片的选中样式
            const iconCard = document.querySelector(`.icon-card[data-id="${iconId}"]`);
            if (iconCard) {
                iconCard.classList.toggle('selected', selected);
            }
        },

        /**
         * 切换全选/取消全选状态
         * @param {boolean} select - 是否全选
         */
        toggleSelectAll(select) {
            const allIconCards = document.querySelectorAll('.icon-card');
            
            // 更新全选模式状态
            this.selectAllMode = select;
            
            // 如果是全选
            if (select) {
                this.selectedIcons = [];
                // 添加所有可见图标到选中数组
                allIconCards.forEach(card => {
                    const iconId = card.dataset.id;
                    this.selectedIcons.push(iconId);
                    card.classList.add('selected');
                });
            } else {
                // 取消所有选中
                this.selectedIcons = [];
                allIconCards.forEach(card => {
                    card.classList.remove('selected');
                });
            }
            
            // 更新工具栏状态
            this.updateToolbarState();
        },

        /**
         * 更新工具栏状态
         */
        updateToolbarState() {
            const count = this.selectedIcons.length;
            
            // 更新选中计数
            this.selectionCount.textContent = count;
            
            // 更新按钮状态
            this.batchDownloadBtn.disabled = count === 0;
            this.deselectAllBtn.disabled = count === 0;
            
            // 更新全选/取消全选按钮状态
            const visibleIconCount = document.querySelectorAll('.icon-card').length;
            this.selectAllBtn.style.display = count === visibleIconCount ? 'none' : 'flex';
            this.deselectAllBtn.style.display = count === visibleIconCount ? 'flex' : 'none';
        },

        /**
         * 下载选中的SVG图标
         */
        async downloadSelectedSvg() {
            if (this.selectedIcons.length === 0) return;
            
            try {
                // 创建一个新的JSZip实例
                const zip = new JSZip();
                
                // 将所有选中的SVG添加到zip中
                for (const iconId of this.selectedIcons) {
                    const icon = SVGGenerator.getIconById(iconId);
                    if (icon) {
                        // 使用SVGUtils优化SVG代码
                        const optimizedSvg = SVGUtils.optimizeSVG(icon.svg);
                        
                        // 使用图标的显示名称作为文件名，确保唯一性
                        const fileName = `${icon.id}.svg`;
                        zip.file(fileName, optimizedSvg);
                    }
                }
                
                // 生成ZIP文件并下载
                const zipBlob = await zip.generateAsync({type: 'blob'});
                saveAs(zipBlob, 'svg-icons.zip');
                
                // 下载完成后通知用户
                this.showNotification('SVG图标已成功打包下载');
            } catch (error) {
                console.error('打包SVG时出错:', error);
                this.showNotification('打包SVG时出错，请重试', true);
            }
        },

        /**
         * 打开PNG批量下载对话框
         */
        openPngDialog() {
            if (this.selectedIcons.length === 0) return;
            
            // 显示对话框
            this.batchPngModal.style.display = 'block';
            
            // 重置进度条
            this.batchProgressContainer.style.display = 'none';
            this.batchProgress.style.width = '0%';
            this.batchProgressText.textContent = '处理中... 0%';
        },

        /**
         * 下载选中的PNG图标
         */
        async downloadSelectedPng() {
            if (this.selectedIcons.length === 0) return;
            
            const size = parseInt(this.batchPngSize.value, 10);
            if (!size || size <= 0) return;
            
            try {
                // 显示进度条
                this.batchProgressContainer.style.display = 'block';
                this.startBatchDownloadBtn.disabled = true;
                this.cancelBatchDownloadBtn.disabled = true;
                
                // 创建一个新的JSZip实例
                const zip = new JSZip();
                
                // 计算总任务数
                const totalIcons = this.selectedIcons.length;
                let processedIcons = 0;
                
                // 批量处理所有图标
                for (const iconId of this.selectedIcons) {
                    const icon = SVGGenerator.getIconById(iconId);
                    if (icon) {
                        // 将SVG转为PNG并添加到ZIP
                        const pngBlob = await this.convertSvgToPngBlob(icon.svg, size);
                        
                        // 使用唯一的ID和尺寸作为文件名
                        const fileName = `${icon.id}_${size}x${size}.png`;
                        zip.file(fileName, pngBlob);
                        
                        // 更新进度
                        processedIcons++;
                        const progress = Math.round((processedIcons / totalIcons) * 100);
                        this.updateProgress(progress);
                    }
                }
                
                // 生成ZIP文件并下载
                this.updateProgress(100, '正在生成ZIP文件...');
                const zipBlob = await zip.generateAsync({type: 'blob'});
                saveAs(zipBlob, `png-icons-${size}x${size}.zip`);
                
                // 下载完成后关闭对话框
                setTimeout(() => {
                    this.batchPngModal.style.display = 'none';
                    this.showNotification('PNG图标已成功打包下载');
                    this.startBatchDownloadBtn.disabled = false;
                    this.cancelBatchDownloadBtn.disabled = false;
                }, 1000);
                
            } catch (error) {
                console.error('打包PNG时出错:', error);
                this.showNotification('打包PNG时出错，请重试', true);
                this.startBatchDownloadBtn.disabled = false;
                this.cancelBatchDownloadBtn.disabled = false;
            }
        },

        /**
         * 下载选中的iconfont兼容SVG图标
         */
        async downloadSelectedIconfontSvg() {
            if (this.selectedIcons.length === 0) return;
            
            try {
                // 显示进度条
                this.batchProgressContainer.style.display = 'block';
                this.updateProgress(0, '正在处理SVG...');
                
                // 创建一个新的JSZip实例
                const zip = new JSZip();
                
                // 计算总任务数
                const totalIcons = this.selectedIcons.length;
                let processedIcons = 0;
                
                // 添加所有选中的SVG到zip中
                for (const iconId of this.selectedIcons) {
                    const icon = SVGGenerator.getIconById(iconId);
                    if (icon) {
                        // 使用SVGUtils优化SVG代码为iconfont兼容版本
                        const optimizedSvg = SVGUtils.optimizeForIconFont(icon.svg);
                        zip.file(`${icon.id}_iconfont.svg`, optimizedSvg);
                        
                        // 更新进度
                        processedIcons++;
                        const progress = Math.round((processedIcons / totalIcons) * 100);
                        this.updateProgress(progress);
                    }
                }
                
                // 生成ZIP文件并下载
                this.updateProgress(100, '正在生成ZIP文件...');
                const zipBlob = await zip.generateAsync({type: 'blob'});
                saveAs(zipBlob, 'iconfont-compatible-svg-icons.zip');
                
                // 下载完成后通知用户
                setTimeout(() => {
                    this.batchProgressContainer.style.display = 'none';
                    this.showNotification('iconfont兼容SVG已成功打包下载');
                }, 1000);
                
            } catch (error) {
                console.error('打包iconfont SVG时出错:', error);
                this.batchProgressContainer.style.display = 'none';
                this.showNotification('打包iconfont SVG时出错，请重试', true);
            }
        },

        /**
         * 将SVG转换为PNG Blob
         * @param {string} svgCode - SVG代码
         * @param {number} size - PNG尺寸
         * @returns {Promise<Blob>} - PNG Blob对象
         */
        convertSvgToPngBlob(svgCode, size) {
            return new Promise((resolve, reject) => {
                // 创建临时SVG URL
                const svgBlob = new Blob([svgCode], {type: 'image/svg+xml;charset=utf-8'});
                const url = URL.createObjectURL(svgBlob);
                
                // 创建图片并加载SVG
                const img = new Image();
                img.onload = function() {
                    try {
                        // 创建canvas绘制PNG
                        const canvas = document.createElement('canvas');
                        canvas.width = size;
                        canvas.height = size;
                        const ctx = canvas.getContext('2d');
                        ctx.clearRect(0, 0, size, size);
                        ctx.drawImage(img, 0, 0, size, size);
                        
                        // 转换为PNG Blob
                        canvas.toBlob(blob => {
                            URL.revokeObjectURL(url);
                            resolve(blob);
                        }, 'image/png');
                    } catch (err) {
                        URL.revokeObjectURL(url);
                        reject(err);
                    }
                };
                
                img.onerror = function() {
                    URL.revokeObjectURL(url);
                    reject(new Error('无法加载SVG图像'));
                };
                
                // 开始加载SVG
                img.src = url;
            });
        },

        /**
         * 更新进度条
         * @param {number} progress - 进度百分比
         * @param {string} [text] - 进度文字，如果不提供则使用默认文字
         */
        updateProgress(progress, text) {
            this.batchProgress.style.width = `${progress}%`;
            this.batchProgressText.textContent = text || `处理中... ${progress}%`;
        },

        /**
         * 显示通知
         * @param {string} message - 通知消息
         * @param {boolean} [isError=false] - 是否为错误消息
         */
        showNotification(message, isError = false) {
            // 如果页面中没有通知容器，则创建一个
            let notificationContainer = document.getElementById('notification-container');
            if (!notificationContainer) {
                notificationContainer = document.createElement('div');
                notificationContainer.id = 'notification-container';
                notificationContainer.style.position = 'fixed';
                notificationContainer.style.top = '20px';
                notificationContainer.style.right = '20px';
                notificationContainer.style.zIndex = '9999';
                document.body.appendChild(notificationContainer);
            }
            
            // 创建通知元素
            const notification = document.createElement('div');
            notification.className = `notification ${isError ? 'error' : 'success'}`;
            notification.style.backgroundColor = isError ? '#f44336' : '#4CAF50';
            notification.style.color = 'white';
            notification.style.padding = '12px 20px';
            notification.style.marginBottom = '10px';
            notification.style.borderRadius = '4px';
            notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
            notification.style.display = 'flex';
            notification.style.alignItems = 'center';
            notification.style.transition = 'all 0.3s ease';
            notification.style.transform = 'translateX(120%)';
            
            // 添加图标
            const icon = document.createElement('i');
            icon.className = `fas ${isError ? 'fa-times-circle' : 'fa-check-circle'}`;
            icon.style.marginRight = '10px';
            notification.appendChild(icon);
            
            // 添加消息文字
            const text = document.createElement('span');
            text.textContent = message;
            notification.appendChild(text);
            
            // 添加到容器
            notificationContainer.appendChild(notification);
            
            // 显示通知
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 10);
            
            // 自动关闭通知
            setTimeout(() => {
                notification.style.transform = 'translateX(120%)';
                setTimeout(() => {
                    notificationContainer.removeChild(notification);
                }, 300);
            }, 3000);
        }
    };

    // 将BatchDownload暴露给全局作用域，使其可以在其他脚本中访问
    window.BatchDownload = BatchDownload;
})();

// 当文档加载完成后，初始化批量下载功能
document.addEventListener('DOMContentLoaded', () => {
    // 在合适的时机初始化批量下载功能（app.js中调用）
    window.BatchDownload.init();
});
