/**
 * SVG工具函数
 * 提供SVG处理、优化和格式化功能
 */

const SVGUtils = {
    /**
     * 格式化SVG代码，合并多行和清理空格
     * @param {string} svgCode - 原始SVG代码
     * @returns {string} - 格式化后的SVG代码
     */
    formatSVG(svgCode) {
        // 去除多余的空格和换行
        let formattedSVG = svgCode.replace(/\s{2,}/g, ' ').trim();
        
        // 去除SVG元素之间的换行
        formattedSVG = formattedSVG.replace(/>\s+</g, '><');
        
        return formattedSVG;
    },
    
    /**
     * 优化SVG代码，合并相似的路径元素
     * @param {string} svgCode - 原始SVG代码
     * @returns {string} - 优化后的SVG代码
     */
    optimizeSVG(svgCode) {
        // 解析SVG代码
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgCode, 'image/svg+xml');
        const svgElement = doc.querySelector('svg');
        
        // 如果解析失败，返回原始代码
        if (!svgElement) return svgCode;
        
        // 获取所有path元素进行分组处理
        const paths = Array.from(svgElement.querySelectorAll('path'));
        const groupedPaths = this._groupSimilarPaths(paths);
        
        // 合并相似path元素
        this._mergePaths(groupedPaths, svgElement);
        
        // 序列化回SVG代码
        const serializer = new XMLSerializer();
        let optimizedSVG = serializer.serializeToString(doc);
        
        // 格式化SVG
        optimizedSVG = this.formatSVG(optimizedSVG);
        
        return optimizedSVG;
    },
    
    /**
     * 优化SVG以兼容iconfont平台
     * @param {string} svgCode - 原始SVG代码
     * @returns {string} - 优化后的SVG代码
     */
    optimizeForIconFont(svgCode) {
        // 解析SVG代码
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgCode, 'image/svg+xml');
        const svgElement = doc.querySelector('svg');
        
        // 如果解析失败，返回原始代码
        if (!svgElement) return svgCode;

        // 1. 确保SVG具有正确的命名空间
        svgElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        
        // 2. 移除不必要的属性和元素
        this._cleanupSvgForIconFont(svgElement);
        
        // 3. 标准化viewBox和尺寸
        this._normalizeViewBox(svgElement);
        
        // 4. 确保所有路径都有正确的格式
        this._normalizePaths(svgElement);
        
        // 5. 优化SVG结构，合并相似路径
        const groupedPaths = this._groupSimilarPaths(Array.from(svgElement.querySelectorAll('path')));
        this._mergePaths(groupedPaths, svgElement);
        
        // 6. 将文本转换为路径 (如果有)
        this._convertTextToPath(svgElement);
        
        // 序列化回SVG代码
        const serializer = new XMLSerializer();
        let optimizedSVG = serializer.serializeToString(doc);
        
        // 修复命名空间问题和额外的XML声明
        optimizedSVG = optimizedSVG.replace(/xmlns:NS\d+=""/g, '')
                                   .replace(/NS\d+:/g, '')
                                   .replace(/<\?xml.*?\?>/, '');
                                   
        // 确保SVG代码符合规范
        return this.formatSVG(optimizedSVG);
    },
    
    /**
     * 清理SVG元素以兼容iconfont
     * @private
     * @param {Element} svgElement - SVG DOM元素
     */
    _cleanupSvgForIconFont(svgElement) {
        // 移除不需要的属性
        const attributesToRemove = [
            'version', 'x', 'y', 'enable-background', 'xml:space', 'style'
        ];
        
        attributesToRemove.forEach(attr => {
            if (svgElement.hasAttribute(attr)) {
                svgElement.removeAttribute(attr);
            }
        });
        
        // 移除<style>, <defs>等不必要的标签
        const tagsToRemove = ['style', 'title', 'desc'];
        tagsToRemove.forEach(tagName => {
            const elements = svgElement.getElementsByTagName(tagName);
            for (let i = elements.length - 1; i >= 0; i--) {
                elements[i].parentNode.removeChild(elements[i]);
            }
        });
    },
    
    /**
     * 标准化SVG的viewBox
     * @private
     * @param {Element} svgElement - SVG DOM元素
     */
    _normalizeViewBox(svgElement) {
        const width = svgElement.getAttribute('width');
        const height = svgElement.getAttribute('height');
        let viewBox = svgElement.getAttribute('viewBox');
        
        // 如果没有viewBox但有宽高，创建viewBox
        if (!viewBox && width && height) {
            viewBox = `0 0 ${width} ${height}`;
            svgElement.setAttribute('viewBox', viewBox);
        }
        
        // 标准化宽高为1024 (iconfont推荐基准尺寸)
        if (viewBox) {
            svgElement.setAttribute('width', '1024');
            svgElement.setAttribute('height', '1024');
            
            // 解析viewBox值
            const [vx, vy, vwidth, vheight] = viewBox.split(/\s+/).map(parseFloat);
            
            // 如果viewBox尺寸不是1024，需要调整SVG内容
            if (vwidth !== 1024 || vheight !== 1024) {
                const scaleX = 1024 / vwidth;
                const scaleY = 1024 / vheight;
                
                // 应用缩放到所有图形元素
                this._scaleGraphicElements(svgElement, scaleX, scaleY, -vx * scaleX, -vy * scaleY);
                
                // 更新viewBox
                svgElement.setAttribute('viewBox', '0 0 1024 1024');
            }
        }
    },
    
    /**
     * 缩放SVG中的所有图形元素
     * @private
     * @param {Element} svgElement - SVG DOM元素
     * @param {number} scaleX - X轴缩放比例
     * @param {number} scaleY - Y轴缩放比例
     * @param {number} translateX - X轴平移
     * @param {number} translateY - Y轴平移
     */
    _scaleGraphicElements(svgElement, scaleX, scaleY, translateX, translateY) {
        const transform = `translate(${translateX}, ${translateY}) scale(${scaleX}, ${scaleY})`;
        
        // 如果已有g元素作为根，直接应用变换
        const firstChild = svgElement.firstElementChild;
        if (firstChild && firstChild.tagName === 'g' && 
            Array.from(svgElement.children).every(child => child === firstChild)) {
            firstChild.setAttribute('transform', transform);
            return;
        }
        
        // 否则创建一个新的g元素，并移动所有子节点到这个g元素
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('transform', transform);
        
        while (svgElement.firstChild) {
            g.appendChild(svgElement.firstChild);
        }
        
        svgElement.appendChild(g);
    },
    
    /**
     * 标准化路径数据
     * @private
     * @param {Element} svgElement - SVG DOM元素
     */
    _normalizePaths(svgElement) {
        const paths = Array.from(svgElement.querySelectorAll('path'));
        
        paths.forEach(path => {
            const d = path.getAttribute('d');
            if (d) {
                // 移除多余的空格，确保命令和参数之间只有必要的分隔
                const cleanedD = d.replace(/\s+/g, ' ')
                                  .replace(/([A-Za-z])\s?/g, '$1')
                                  .trim();
                path.setAttribute('d', cleanedD);
            }
            
            // 确保线条端点使用标准样式
            if (path.getAttribute('stroke-linecap') === 'round') {
                path.setAttribute('stroke-linecap', 'round');
            }
            
            // 移除零宽度描边
            if (parseFloat(path.getAttribute('stroke-width') || '1') === 0) {
                path.removeAttribute('stroke-width');
                path.removeAttribute('stroke');
            }
        });
    },
    
    /**
     * 将文本元素转换为路径
     * @private
     * @param {Element} svgElement - SVG DOM元素
     */
    _convertTextToPath(svgElement) {
        const texts = Array.from(svgElement.querySelectorAll('text'));
        
        // 由于浏览器环境无法直接将文本转换为路径，
        // 这里采用替代方案：将text元素包装到一个g元素中，并添加注释说明
        texts.forEach(text => {
            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            const comment = document.createComment(' 警告：该文本元素需在矢量编辑器中手动转换为路径以确保在iconfont中正确显示 ');
            
            text.parentNode.insertBefore(comment, text);
            text.parentNode.replaceChild(g, text);
            g.appendChild(text);
        });
    },
    
    /**
     * 将SVG元素转换为下载的Blob URL
     * @param {string} svgCode - SVG代码
     * @returns {string} - Blob URL
     */
    createDownloadableSVG(svgCode) {
        // 优化并格式化SVG
        const optimizedSVG = this.optimizeSVG(svgCode);
        
        // 创建Blob
        const blob = new Blob([optimizedSVG], {type: 'image/svg+xml'});
        return URL.createObjectURL(blob);
    },
    
    /**
     * 创建适合iconfont的SVG下载URL
     * @param {string} svgCode - SVG代码
     * @returns {string} - Blob URL
     */
    createIconFontCompatibleSVG(svgCode) {
        // 优化SVG以兼容iconfont
        const optimizedSVG = this.optimizeForIconFont(svgCode);
        
        // 创建Blob
        const blob = new Blob([optimizedSVG], {type: 'image/svg+xml'});
        return URL.createObjectURL(blob);
    },
    
    /**
     * 按照相似特性对路径进行分组
     * @private
     * @param {NodeList} paths - 路径元素列表
     * @returns {Object} - 分组后的路径
     */
    _groupSimilarPaths(paths) {
        const groups = {};
        
        paths.forEach(path => {
            const fill = path.getAttribute('fill') || 'none';
            const stroke = path.getAttribute('stroke') || 'none';
            const strokeWidth = path.getAttribute('stroke-width') || '1';
            const strokeLinecap = path.getAttribute('stroke-linecap') || '';
            const strokeDasharray = path.getAttribute('stroke-dasharray') || '';
            
            // 创建分组键
            const key = `${fill}|${stroke}|${strokeWidth}|${strokeLinecap}|${strokeDasharray}`;
            
            // 初始化分组
            if (!groups[key]) {
                groups[key] = [];
            }
            
            // 添加到分组
            groups[key].push(path);
        });
        
        return groups;
    },
    
    /**
     * 合并分组后的路径
     * @private
     * @param {Object} groupedPaths - 分组后的路径
     * @param {Element} svgElement - SVG元素
     */
    _mergePaths(groupedPaths, svgElement) {
        // 处理每个分组
        Object.entries(groupedPaths).forEach(([key, paths]) => {
            // 如果分组中只有一个路径，不需要合并
            if (paths.length <= 1) return;
            
            // 解析键以获取属性
            const [fill, stroke, strokeWidth, strokeLinecap, strokeDasharray] = key.split('|');
            
            // 创建合并的路径元素
            const mergedPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            let dValue = '';
            
            // 合并d属性值
            paths.forEach(path => {
                const pathD = path.getAttribute('d') || '';
                if (pathD) {
                    dValue += pathD + ' ';
                }
                
                // 从SVG中移除原路径
                if (path.parentNode) {
                    path.parentNode.removeChild(path);
                }
            });
            
            // 设置合并路径的属性
            mergedPath.setAttribute('d', dValue.trim());
            if (fill !== 'none') mergedPath.setAttribute('fill', fill);
            if (stroke !== 'none') mergedPath.setAttribute('stroke', stroke);
            if (strokeWidth !== '1') mergedPath.setAttribute('stroke-width', strokeWidth);
            if (strokeLinecap) mergedPath.setAttribute('stroke-linecap', strokeLinecap);
            if (strokeDasharray) mergedPath.setAttribute('stroke-dasharray', strokeDasharray);
            
            // 添加合并的路径到SVG
            svgElement.appendChild(mergedPath);
        });
    },
    
    /**
     * 将SVG转换为PNG并下载
     * @param {string} svgCode - SVG代码
     * @param {string} fileName - 文件名
     * @param {number} size - PNG图像尺寸（像素）
     * @returns {Promise} - 转换过程的Promise
     */
    convertToPNG(svgCode, fileName, size) {
        return new Promise((resolve, reject) => {
            // 创建一个临时的SVG元素
            const svgBlob = new Blob([svgCode], {type: 'image/svg+xml;charset=utf-8'});
            const url = URL.createObjectURL(svgBlob);

            // 创建Image对象以加载SVG
            const img = new Image();
            img.onload = function() {
                try {
                    // 创建canvas
                    const canvas = document.createElement('canvas');
                    canvas.width = size;
                    canvas.height = size;
                    const ctx = canvas.getContext('2d');

                    // 绘制SVG到canvas
                    ctx.clearRect(0, 0, size, size);
                    ctx.drawImage(img, 0, 0, size, size);

                    // 转换为PNG并创建下载链接
                    canvas.toBlob(function(blob) {
                        const pngUrl = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = pngUrl;
                        a.download = fileName;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        
                        // 清理资源
                        URL.revokeObjectURL(url);
                        URL.revokeObjectURL(pngUrl);
                        resolve();
                    }, 'image/png');
                } catch (err) {
                    reject(err);
                }
            };
            
            img.onerror = function() {
                URL.revokeObjectURL(url);
                reject(new Error('加载SVG图像失败'));
            };
            
            // 开始加载SVG
            img.src = url;
        });
    },
    
    /**
     * 获取常用的PNG尺寸选项
     * @returns {Array} - 尺寸选项数组
     */
    getPngSizeOptions() {
        return [
            { value: 16, label: '16 x 16px' },
            { value: 32, label: '32 x 32px' },
            { value: 48, label: '48 x 48px' },
            { value: 64, label: '64 x 64px' },
            { value: 128, label: '128 x 128px' },
            { value: 256, label: '256 x 256px' },
            { value: 512, label: '512 x 512px' },
            { value: 1024, label: '1024 x 1024px' }
        ];
    }
};
