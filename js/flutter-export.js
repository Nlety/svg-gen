/**
 * Flutter导出功能
 * 提供将SVG图标按照类别组织，并生成汇总信息文件的功能
 * 便于在Flutter应用中使用
 */

const FlutterExport = {
    /**
     * 初始化Flutter导出功能
     */
    init() {
        // 绑定事件处理程序
        this.bindEvents();
    },

    /**
     * 绑定事件处理程序
     */
    bindEvents() {
        // 绑定Flutter导出按钮点击事件
        const downloadFlutterBtn = document.getElementById('download-flutter-assets');
        if (downloadFlutterBtn) {
            downloadFlutterBtn.addEventListener('click', e => {
                e.preventDefault();
                this.exportForFlutter();
            });
        }
    },
    
    /**
     * 图标类别中英文映射
     * 用于应用国际化显示类别
     */
    categoryInfo: {
        'kitchen': { nameEn: 'Kitchen Supplies', nameZh: '厨房用品' },
        'bathroom': { nameEn: 'Bathroom Supplies', nameZh: '卫浴用品' },
        'bedding': { nameEn: 'Bedding', nameZh: '床上用品' },
        'menswear': { nameEn: 'Men\'s Clothing', nameZh: '男装' },
        'womenswear': { nameEn: 'Women\'s Clothing', nameZh: '女装' },
        'childrenswear': { nameEn: 'Children\'s Clothing', nameZh: '童装' },
        'footwear': { nameEn: 'Footwear', nameZh: '鞋类' },
        'accessories': { nameEn: 'Accessories', nameZh: '配饰' },
        'jewelry': { nameEn: 'Jewelry', nameZh: '珠宝首饰' },
        'fashion-accessories': { nameEn: 'Fashion Accessories', nameZh: '时尚配饰' },
        'furniture': { nameEn: 'Furniture', nameZh: '家具' },
        'electronics': { nameEn: 'Electronics', nameZh: '电子设备' },
        'stationery': { nameEn: 'Stationery', nameZh: '文具' },
        'app': { nameEn: 'App/UI', nameZh: 'APP/UI' },
        'fitness-equipment': { nameEn: 'Fitness Equipment', nameZh: '健身器材' },
        'ball-sports': { nameEn: 'Ball Sports', nameZh: '球类运动' },
        'outdoor-gear': { nameEn: 'Outdoor Gear', nameZh: '户外装备' },
        'swimming-gear': { nameEn: 'Swimming Gear', nameZh: '游泳装备' },
        'baby-products': { nameEn: 'Baby Products', nameZh: '婴儿用品' },
        'toys': { nameEn: 'Toys', nameZh: '儿童玩具' },
        'childrens-education': { nameEn: 'Children\'s Education', nameZh: '儿童教育' },
        'cosmetics': { nameEn: 'Cosmetics', nameZh: '美妆个护' },
        'skincare': { nameEn: 'Skincare', nameZh: '护肤品' },
        'personal-care': { nameEn: 'Personal Care', nameZh: '个人护理' },
        'haircare-tools': { nameEn: 'Haircare Tools', nameZh: '美发工具' },
        'food': { nameEn: 'Food', nameZh: '食品' },
        'office-equipment': { nameEn: 'Office Equipment', nameZh: '办公设备' },
        'paper-products': { nameEn: 'Paper Products', nameZh: '纸制品' },
        'cleaning-tools': { nameEn: 'Cleaning Tools', nameZh: '清洁工具' },
        'cleaning-agents': { nameEn: 'Cleaning Agents', nameZh: '清洁剂' },
        'storage-organization': { nameEn: 'Storage & Organization', nameZh: '收纳整理' },
        'pet-food': { nameEn: 'Pet Food', nameZh: '宠物食品' },
        'pet-supplies': { nameEn: 'Pet Supplies', nameZh: '宠物用品' },
        'car-electronics': { nameEn: 'Car Electronics', nameZh: '车载电子' },
        'car-cleaning': { nameEn: 'Car Cleaning', nameZh: '汽车清洁' },
        'car-decoration': { nameEn: 'Car Decoration', nameZh: '汽车装饰' },
        'car-repair': { nameEn: 'Car Repair & Maintenance', nameZh: '汽车维修' },
        'common-medicines': { nameEn: 'Common Medicines', nameZh: '常用药品' },
        'medical-devices': { nameEn: 'Medical Devices', nameZh: '医疗器械' },
        'rehabilitation-care': { nameEn: 'Rehabilitation Care', nameZh: '康复护理' },
        'books-media': { nameEn: 'Books & Media', nameZh: '书籍音像' },
        'gifts': { nameEn: 'Gifts', nameZh: '礼品' }
    },

    /**
     * 导出Flutter资源
     */
    async exportForFlutter() {
        try {
            // 获取当前选中的图标或所有图标
            const selectedIcons = window.BatchDownload.selectedIcons;
            if (selectedIcons.length === 0) {
                alert('请先选择要导出的图标');
                return;
            }

            // 创建进度条
            this.showProgress('开始准备Flutter资源...');
            
            // 创建一个新的JSZip实例
            const zip = new JSZip();
            
            // 创建assets根目录
            const assetsDir = zip.folder("assets");
            const iconsDir = assetsDir.folder("icons");
            const itemDir = iconsDir.folder("item");
            
            // 分类信息
            const categories = {};
            // 汇总信息数组
            const iconInfoList = [];
            
            // 获取所有类别
            for (const iconId of selectedIcons) {
                const icon = SVGGenerator.getIconById(iconId);
                if (icon) {
                    if (!categories[icon.category]) {
                        categories[icon.category] = [];
                    }
                    categories[icon.category].push(icon);
                }
            }
            
            // 汇总文件内容
            let summaryContent = "// Flutter SVG图标资源汇总\n";
            summaryContent += "// 自动生成于 " + new Date().toLocaleString() + "\n\n";
            summaryContent += "const Map<String, IconInfo> iconInfoMap = {\n";
            
            // 计算总任务数
            const totalIcons = selectedIcons.length;
            let processedIcons = 0;
            
            // 用于追踪已使用的key，确保唯一性
            const usedKeys = {};
            
            // 按类别处理图标
            for (const category in categories) {
                // 创建类别目录
                const categoryDir = itemDir.folder(category);
                
                // 处理当前类别的所有图标
                for (const icon of categories[category]) {
                    // 获取图标原始ID
                    let originalId = icon.id;
                    
                    // 转换为驼峰形式的变量名作为key
                    let camelCaseId = originalId.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                    
                    // 检查是否有重复的key，如果有则添加序号
                    if (usedKeys[camelCaseId]) {
                        // 找到当前已使用的最大序号
                        let counter = 1;
                        while (usedKeys[`${camelCaseId}${counter}`]) {
                            counter++;
                        }
                        
                        // 生成新的唯一ID和key
                        const newId = `${originalId}-${counter}`;
                        camelCaseId = `${camelCaseId}${counter}`;
                        
                        console.log(`检测到重复key: ${originalId} -> ${newId}`);
                        
                        // 更新ID供文件名和路径使用
                        originalId = newId;
                    }
                    
                    // 标记该key已使用
                    usedKeys[camelCaseId] = true;
                    
                    // 使用SVGUtils优化SVG代码
                    const optimizedSvg = SVGUtils.optimizeSVG(icon.svg);
                    
                    // 保存到对应类别目录中，使用唯一ID
                    categoryDir.file(`${originalId}.svg`, optimizedSvg);
                    
                    // 文件路径
                    const filePath = `assets/icons/item/${category}/${originalId}.svg`;
                    
                    // 添加到汇总信息
                    const iconInfo = {
                        id: originalId,
                        title: icon.title,
                        category: icon.category,
                        path: filePath
                    };
                    iconInfoList.push(iconInfo);
                    
                    // 生成汇总文件内容
                    summaryContent += `  "${camelCaseId}": IconInfo(\n`;
                    summaryContent += `    id: "${originalId}",\n`;
                    summaryContent += `    title: "${icon.title}",\n`;
                    summaryContent += `    category: "${icon.category}",\n`;
                    summaryContent += `    path: "${filePath}",\n`;
                    summaryContent += `  ),\n`;
                    
                    // 更新进度
                    processedIcons++;
                    const progress = Math.round((processedIcons / totalIcons) * 100);
                    this.updateProgress(progress, `处理中... ${progress}%`);
                }
            }
            
            // 完成汇总文件内容
            summaryContent += "};\n\n";
            
            // 添加图标类别信息映射
            summaryContent += "// 图标类别信息映射（支持国际化）\n";
            summaryContent += "const Map<String, CategoryInfo> iconCategoryInfoMap = {\n";
            
            // 按照类别配置的顺序添加类别信息
            let sortedCategories = Object.keys(this.categoryInfo);
            
            // 如果有CategoryConfig，则使用配置的顺序
            if (typeof CategoryConfig !== 'undefined') {
                sortedCategories = CategoryConfig.getAllCategories();
            }
            
            // 依次添加类别信息
            for (const category of sortedCategories) {
                if (this.categoryInfo[category]) {
                    summaryContent += `  "${category}": CategoryInfo(\n`;
                    summaryContent += `    id: "${category}",\n`;
                    summaryContent += `    nameEn: "${this.categoryInfo[category].nameEn}",\n`;
                    summaryContent += `    nameZh: "${this.categoryInfo[category].nameZh}",\n`;
                    // 添加排序优先级
                    if (typeof CategoryConfig !== 'undefined') {
                        const order = CategoryConfig.order[category] || 999;
                        summaryContent += `    order: ${order},\n`;
                    }
                    summaryContent += `  ),\n`;
                }
            }
            summaryContent += "};\n\n";
            
            // 添加类定义
            summaryContent += "// 图标信息类\n";
            summaryContent += "class IconInfo {\n";
            summaryContent += "  final String id;\n";
            summaryContent += "  final String title;\n";
            summaryContent += "  final String category;\n";
            summaryContent += "  final String path;\n\n";
            summaryContent += "  const IconInfo({\n";
            summaryContent += "    required this.id,\n";
            summaryContent += "    required this.title,\n";
            summaryContent += "    required this.category,\n";
            summaryContent += "    required this.path,\n";
            summaryContent += "  });\n";
            summaryContent += "}\n\n";
            
            // 添加类别信息类（更新类，添加order字段）
            summaryContent += "// 类别信息类（支持国际化）\n";
            summaryContent += "class CategoryInfo {\n";
            summaryContent += "  final String id;\n";
            summaryContent += "  final String nameEn;\n";
            summaryContent += "  final String nameZh;\n";
            summaryContent += "  final int order;\n\n";
            summaryContent += "  const CategoryInfo({\n";
            summaryContent += "    required this.id,\n";
            summaryContent += "    required this.nameEn,\n";
            summaryContent += "    required this.nameZh,\n";
            summaryContent += "    this.order = 999,\n";
            summaryContent += "  });\n\n";
            summaryContent += "  // 根据当前语言获取本地化名称\n";
            summaryContent += "  String getName(String languageCode) {\n";
            summaryContent += "    switch (languageCode) {\n";
            summaryContent += "      case 'zh':\n";
            summaryContent += "        return nameZh;\n";
            summaryContent += "      case 'en':\n";
            summaryContent += "      default:\n";
            summaryContent += "        return nameEn;\n";
            summaryContent += "    }\n";
            summaryContent += "  }\n";
            summaryContent += "}\n";
            
            // 添加Flutter pubspec.yaml部分内容示例
            const pubspecContent = "# 将以下内容添加到您的pubspec.yaml文件中\n";
            const pubspecAssetsSection = "flutter:\n  assets:\n";
            
            // 遍历所有类别，添加资产路径
            const categoryPaths = [];
            for (const category in categories) {
                categoryPaths.push(`    - assets/icons/item/${category}/`);
            }
            
            // 添加pubspec.yaml示例
            const pubspecExample = pubspecContent + pubspecAssetsSection + categoryPaths.join('\n');
            
            // 添加汇总文件到根目录
            zip.file("icon_assets.dart", summaryContent);
            zip.file("pubspec_example.yaml", pubspecExample);
            
            // 添加使用说明文件
            const readmeContent = `# Flutter SVG图标使用说明

## 使用步骤

1. 将 'assets' 文件夹复制到您的Flutter项目根目录
2. 将 'icon_assets.dart' 文件复制到您的lib目录下合适位置
3. 在pubspec.yaml中添加资源声明（参考pubspec_example.yaml）
4. 安装svg依赖：\`flutter pub add flutter_svg\`

## 使用示例

\`\`\`dart
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'path/to/icon_assets.dart';

class IconExample extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    // 使用key获取图标信息
    final iconInfo = iconInfoMap['fountainPen'];
    if (iconInfo == null) return Container(); // 处理null情况
    
    // 获取当前语言代码
    final languageCode = Localizations.localeOf(context).languageCode;
    
    // 获取类别本地化名称
    final categoryInfo = iconCategoryInfoMap[iconInfo.category];
    final categoryName = categoryInfo?.getName(languageCode) ?? '';
    
    return Scaffold(
      appBar: AppBar(
        title: Text('图标示例'),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // 使用SvgPicture.asset加载图标
            SvgPicture.asset(
              iconInfo.path,
              width: 48,
              height: 48,
            ),
            SizedBox(height: 16),
            Text(iconInfo.title),
            Text('类别: $categoryName'),
          ],
        ),
      ),
    );
  }
}
\`\`\`

## 按类别使用图标

您可以通过类别筛选图标:

\`\`\`dart
// 获取所有文具类图标
final stationeryIcons = iconInfoMap.values
    .where((icon) => icon.category == 'stationery')
    .toList();

// 在列表中使用
ListView.builder(
  itemCount: stationeryIcons.length,
  itemBuilder: (context, index) {
    final icon = stationeryIcons[index];
    
    // 获取类别本地化名称
    final categoryInfo = iconCategoryInfoMap[icon.category];
    final categoryName = categoryInfo?.getName(Localizations.localeOf(context).languageCode) ?? '';
    
    return ListTile(
      leading: SvgPicture.asset(
        icon.path,
        width: 24,
        height: 24,
      ),
      title: Text(icon.title),
      subtitle: Text(categoryName),
    );
  },
);
\`\`\`

## 获取所有类别

您可以获取所有可用的图标类别:

\`\`\`dart
// 获取所有类别
final categories = iconCategoryInfoMap.values.toList();

// 显示类别列表
ListView.builder(
  itemCount: categories.length,
  itemBuilder: (context, index) {
    final category = categories[index];
    // 显示本地化的类别名称
    final localizedName = category.getName(Localizations.localeOf(context).languageCode);
    
    return ListTile(
      title: Text(localizedName),
      onTap: () {
        // 处理类别选择
      },
    );
  },
);
\`\`\`
`;
            zip.file("README.md", readmeContent);
            
            // 更新进度为100%
            this.updateProgress(100, '正在生成ZIP文件...');
            
            // 生成ZIP文件并下载
            const zipBlob = await zip.generateAsync({type: 'blob'});
            saveAs(zipBlob, 'flutter_svg_icons.zip');
            
            // 下载完成后关闭进度条
            setTimeout(() => {
                this.hideProgress();
                this.showNotification('Flutter资源包已成功导出');
            }, 1000);
        } catch (error) {
            console.error('导出Flutter资源时出错:', error);
            this.hideProgress();
            this.showNotification('导出Flutter资源时出错，请重试', true);
        }
    },

    /**
     * 显示进度条
     * @param {string} message - 初始消息
     */
    showProgress(message) {
        // 获取或创建进度条容器
        let progressContainer = document.getElementById('flutter-progress-container');
        if (!progressContainer) {
            // 创建模态背景
            const modalBackground = document.createElement('div');
            modalBackground.id = 'flutter-export-modal';
            modalBackground.style.position = 'fixed';
            modalBackground.style.top = '0';
            modalBackground.style.left = '0';
            modalBackground.style.width = '100%';
            modalBackground.style.height = '100%';
            modalBackground.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
            modalBackground.style.zIndex = '9999';
            modalBackground.style.display = 'flex';
            modalBackground.style.justifyContent = 'center';
            modalBackground.style.alignItems = 'center';
            
            // 创建进度容器
            progressContainer = document.createElement('div');
            progressContainer.id = 'flutter-progress-container';
            progressContainer.style.backgroundColor = 'white';
            progressContainer.style.padding = '20px';
            progressContainer.style.borderRadius = '8px';
            progressContainer.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
            progressContainer.style.width = '300px';
            progressContainer.style.textAlign = 'center';
            
            // 创建标题
            const title = document.createElement('h3');
            title.textContent = 'Flutter资源导出';
            title.style.marginBottom = '15px';
            title.style.color = '#4a6cfa';
            
            // 创建进度条
            const progressBar = document.createElement('div');
            progressBar.style.height = '10px';
            progressBar.style.backgroundColor = '#e0e0e0';
            progressBar.style.borderRadius = '5px';
            progressBar.style.overflow = 'hidden';
            progressBar.style.marginBottom = '10px';
            
            const progress = document.createElement('div');
            progress.id = 'flutter-progress';
            progress.style.height = '100%';
            progress.style.backgroundColor = '#4a6cfa';
            progress.style.width = '0%';
            progress.style.transition = 'width 0.2s ease';
            
            // 创建进度文本
            const progressText = document.createElement('div');
            progressText.id = 'flutter-progress-text';
            progressText.textContent = message;
            progressText.style.fontSize = '14px';
            progressText.style.color = '#666';
            
            // 组装进度条UI
            progressBar.appendChild(progress);
            progressContainer.appendChild(title);
            progressContainer.appendChild(progressBar);
            progressContainer.appendChild(progressText);
            modalBackground.appendChild(progressContainer);
            
            // 添加到文档
            document.body.appendChild(modalBackground);
        } else {
            // 如果已存在，就更新文本并显示
            document.getElementById('flutter-progress').style.width = '0%';
            document.getElementById('flutter-progress-text').textContent = message;
            document.getElementById('flutter-export-modal').style.display = 'flex';
        }
    },

    /**
     * 隐藏进度条
     */
    hideProgress() {
        const modalBackground = document.getElementById('flutter-export-modal');
        if (modalBackground) {
            modalBackground.style.display = 'none';
        }
    },

    /**
     * 更新进度条
     * @param {number} progress - 进度百分比
     * @param {string} [text] - 进度文字，如果不提供则使用默认文字
     */
    updateProgress(progress, text) {
        const progressBar = document.getElementById('flutter-progress');
        const progressText = document.getElementById('flutter-progress-text');
        
        if (progressBar && progressText) {
            progressBar.style.width = `${progress}%`;
            if (text) progressText.textContent = text;
        }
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
}
};

// 当文档加载完成后，初始化Flutter导出功能
document.addEventListener('DOMContentLoaded', () => {
    FlutterExport.init();
});
