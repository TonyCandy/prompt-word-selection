// 提示词数据
const promptData = {
    // 艺术风格
    artStyle: [
        '写实摄影', '超写实摄影', '动漫风格', '吉卜力风格', '油画', '水墨画', 
        '水彩画', '赛博朋克', '像素艺术', '巴洛克', '印象派', '极简主义',
        '蒸汽朋克', '赛璐璐', '新艺术运动', '波普艺术', '立体主义', '抽象表现主义',
        '野兽派', '超现实主义', '古典主义', '未来主义', '新古典主义', '达达主义',
        '日本浮世绘', '中国传统绘画', '文艺复兴', '浪漫主义'
    ],
    
    // 发型
    hairstyle: [
        '长直发', '短卷发', '高马尾', '低双麻花辫', '波波头', '脏辫', '公主头',
        '披肩波浪发', '齐刘海', '空气刘海', '法式刘海', '偏分刘海', '背头',
        '丸子头', '半扎丸子头', '双马尾', '中长发', '短发', '爆炸头', '侧分长发',
        '中分长发', '微卷长发', '羊毛卷', '离子烫', '蛋卷头', '层次感短发',
        '精灵短发', '不对称短发', '复古大波浪', '编发'
    ],
    
    // 妆容
    makeup: [
        '自然裸妆', '复古红唇妆', '日系清新妆', '烟熏妆', '中式古典妆', '欧式浓妆', 
        '晒伤妆', '韩系裸妆', '泰式混血妆', '猫眼妆', '桃花妆', '玫瑰妆',
        '欧美妆', '哥特妆', '朋克妆', '日常妆', '约会妆', '晚宴妆', '舞台妆',
        '裸色妆容', '元气少女妆', '轻熟女妆', '哑光妆', '水光妆', '雾面妆',
        '闪亮妆', '伪素颜妆', '极简妆', '渐变唇妆', '咬唇妆'
    ],
    
    // 上衣
    top: [
        '白衬衫', '黑色小礼服', '复古波点衬衫', '宽松卫衣', '露肩上衣', '中式汉服上衣', 
        '牛仔外套', '针织毛衣', '短款T恤', '长款T恤', '吊带衫', '抹胸上衣',
        '衬衫裙', '西装外套', '皮衣', '皮夹克', '雪纺衫', '蕾丝上衣', '针织开衫',
        '运动外套', '羽绒服', '大衣', '风衣', '棒球服', '荷叶边上衣', '泡泡袖上衣',
        '一字肩上衣', '高领毛衣', 'V领上衣', '圆领上衣', '格纹衬衫'
    ],
    
    // 下装
    bottom: [
        '牛仔裤', '黑色短裙', '百褶裙', '阔腿裤', '中式长裙', '皮裤', '运动短裤',
        '铅笔裤', '喇叭裤', '工装裤', '背带裤', '半身裙', 'A字裙', '包臀裙',
        '鱼尾裙', '蕾丝裙', '雪纺裙', '牛仔裙', '针织裙', '运动裤', '瑜伽裤',
        '打底裤', '七分裤', '九分裤', '长裤', '短裤', '热裤', '波点裙',
        '格纹裙', '印花裙', '拼接裙'
    ],
    
    // 鞋子
    shoes: [
        '高跟鞋', '小白鞋', '马丁靴', '凉鞋', '运动鞋', '芭蕾舞鞋', '拖鞋',
        '短靴', '长靴', '过膝靴', '牛津鞋', '乐福鞋', '豆豆鞋', '罗马鞋',
        '鱼嘴鞋', '防水台高跟鞋', '坡跟鞋', '松糕鞋', '内增高鞋', '帆布鞋',
        '板鞋', '跑步鞋', '篮球鞋', '足球鞋', '登山鞋', '雨鞋', '拖鞋',
        '人字拖', '穆勒鞋', '玛丽珍鞋', '公主鞋', '婚鞋'
    ],
    
    // 环境
    environment: [
        '绿色草地和野花', '古典园林', '城市街道', '夜晚的赛博城市', '雪山冰川', 
        '热带海滩', '奇幻森林', '温馨的客厅', '复古咖啡馆', '图书馆', '博物馆',
        '废弃工厂', '太空站', '未来城市', '中世纪城堡', '沙漠', '雨林', '湖泊',
        '海洋', '河流', '瀑布', '山顶', '山谷', '乡村小路', '火车站', '机场',
        '游轮', '游艇', '游泳池', '温泉', '花园', '公园', '植物园', '动物园',
        '游乐园', '电影院', '舞台', '摄影棚', '实验室', '医院', '办公室'
    ],
    
    // 颜色风格
    colorStyle: [
        '明亮色彩', '柔和色调', '黑白对比', '莫兰迪色系', '马卡龙色系', '霓虹色彩',
        '复古色调', '高饱和度', '低饱和度', '单色配色', '撞色搭配', '渐变色',
        '冷色调', '暖色调', '大地色系', '海洋色系', '森林色系', '沙漠色系',
        '糖果色系', '金属色系', '粉色系', '蓝色系', '绿色系', '黄色系', '红色系',
        '紫色系', '橙色系', '灰色系'
    ],
    
    // 表情
    expression: [
        '微笑', '大笑', '甜笑', '坏笑', '邪笑', '冷笑', '假笑', '苦笑',
        '严肃', '面无表情', '惊讶', '惊喜', '害羞', '脸红', '撒娇', '委屈',
        '生气', '愤怒', '悲伤', '哭泣', '沉思', '发呆', '专注', '自信',
        '温柔', '可爱', '性感', '魅惑', '调皮', '搞怪', '慵懒', '优雅',
        '端庄', '活泼', '开朗', '安静', '神秘'
    ],
    
    // 光线
    lighting: [
        '自然光', '柔光', '硬光', '侧光', '逆光', '顺光', '顶光', '底光',
        '室内光', '室外光', '黄昏光', '晨光', '夜景光', '霓虹光', '烛光',
        '舞台光', '闪光灯', '柔光箱', '束光筒', '环形光', '柔光伞', '反光板',
        '高对比度光', '低对比度光', '暖光', '冷光', '中性光', '渐变光',
        '轮廓光', '眼神光', '背景光', '主光', '辅光'
    ],
    
    // 姿势
    pose: [
        '站姿', '坐姿', '蹲姿', '跪姿', '躺姿', '侧躺', '趴姿', '跳跃',
        '挥手', '叉腰', '抱臂', '托腮', '撑脸', '摸头', '撩发', '捂嘴笑',
        '捧脸', '比心', '剪刀手', 'OK手势', '双手背后', '单手插兜', '双手插兜',
        '回头', '侧脸', '正脸', '低头', '抬头', '歪头', '托下巴', '抱胸',
        '伸展', '蜷缩', '倚靠', '支撑', '倾斜', '旋转', '舞蹈姿势', '瑜伽姿势',
        '武术姿势'
    ],
    
    // 季节
    season: [
        '春季', '夏季', '秋季', '冬季', '春末夏初', '夏末秋初', '秋末冬初', '冬末春初',
        '雨季', '旱季', '梅雨季', '雪季', '花季', '丰收季', '开学季', '毕业季',
        '圣诞季', '新年季', '情人节', '春节', '中秋节', '端午节'
    ],
    
    // 材质/质感
    material: [
        '丝绸', '皮革', '金属', '绒毛', '透明材质', '磨砂质感', '牛仔布', '棉布',
        '麻布', '蕾丝', '雪纺', '针织', '毛线', '皮草', '羽毛', '塑料',
        '玻璃', '木质', '石材', '陶瓷', '橡胶', '珍珠', '钻石', '水晶',
        '哑光', '亮光', '反光', '亚光', '光滑', '粗糙', '柔软', '坚硬',
        '弹性', '塑性', '轻薄', '厚重', '透明', '半透明', '不透明'
    ],
    
    // 视角/构图
    perspective: [
        '特写', '全身照', '俯视', '仰视', '对角线构图', '对称构图', '三分法构图',
        '黄金分割构图', '居中构图', '留白', '前景虚化', '后景虚化', '仰拍', '俯拍',
        '平拍', '斜拍', '全景', '中景', '近景', '微距', '广角', '长焦',
        '鱼眼', '低角度', '高角度', '侧面', '背面', '正面', '侧面45度',
        '侧面30度', '侧面60度', '三分线', '网格线', '引导线'
    ],
    
    // 画质/细节
    quality: [
        '8K分辨率', '超高清', '精细纹理', '电影质感', '锐焦', '4K分辨率', '2K分辨率',
        '1080P', '高清', '超精细', '超详细', '极致细节', '超清画质', '顶级画质',
        '专业画质', '商业级', '广告级', '电影级', 'CG级', '游戏级', '动画级',
        '摄影级', '写实级', '超写实级', '高保真', '高保真度', '超高精度', '高精度',
        '细节丰富', '纹理清晰', '层次分明', '色彩准确', '色彩还原', '色彩饱满',
        '光线自然', '光影层次', '质感真实'
    ],
    
    // 特效
    effect: [
        '光晕', '散景', '运动模糊', '颗粒感', '镜头眩光', '柔焦', '硬焦',
        '黑白', '复古', '褪色', '老照片', '胶片感', '电影感', '柔光', '高光溢出',
        '暗角', '漏光', '双重曝光', '多重曝光', 'HDR', 'LDR', '剪影', '半透明',
        '叠加效果', '渐变效果', '纹理叠加', '噪点', '清晰度', '锐化', '模糊',
        '锐度', '对比度', '饱和度', '亮度', '暗度', '色温', '色调', '阴影',
        '高光', '中间调', '冷暖对比', '色彩分离', '色彩平衡', '色调分离'
    ]
};

// DOM 元素
const outputText = document.getElementById('output-text');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');
const randomBtn = document.getElementById('random-btn');
const importBtn = document.getElementById('import-btn');
const exportBtn = document.getElementById('export-btn');
const presetSelect = document.getElementById('preset-select');
const importInput = document.getElementById('import-input');

// 已选择的标签
const selectedTags = {};

// 分类显示顺序
const categoryOrder = [
    'artStyle', 'colorStyle', 'environment', 'season', 'lighting', 
    'effect', 'perspective', 'pose', 'hairstyle', 'expression', 
    'makeup', 'top', 'bottom', 'shoes', 'material', 'quality'
];

// 初始化页面
function init() {
    // 初始化所有分类的Set
    for (const category of Object.keys(promptData)) {
        selectedTags[category] = new Set();
    }

    // 渲染所有分类的提示词
    for (const [category, tags] of Object.entries(promptData)) {
        const container = document.querySelector(`.tags[data-category="${category}"]`);
        if (container) {
            tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.classList.add('tag');
                tagElement.textContent = tag;
                tagElement.addEventListener('click', () => toggleTag(category, tag, tagElement));
                container.appendChild(tagElement);
            });
        }
    }

    // 绑定按钮事件
    copyBtn.addEventListener('click', copyToClipboard);
    clearBtn.addEventListener('click', clearAll);
    randomBtn.addEventListener('click', generateRandomPrompt);
    importBtn.addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', importFromFile);
    exportBtn.addEventListener('click', exportToFile);

    // 从LocalStorage加载保存的选择
    loadFromLocalStorage();
}

// 切换标签选择状态
function toggleTag(category, tag, element) {
    if (!selectedTags[category]) {
        selectedTags[category] = new Set();
    }

    if (selectedTags[category].has(tag)) {
        selectedTags[category].delete(tag);
        element.classList.remove('selected');
    } else {
        selectedTags[category].add(tag);
        element.classList.add('selected');
    }

    updateOutputText();
    saveToLocalStorage();
}

// 更新输出文本 - 按指定分类顺序显示
function updateOutputText() {
    let allTags = [];
    
    // 按照指定顺序遍历分类
    categoryOrder.forEach(category => {
        if (selectedTags[category]) {
            allTags.push(...Array.from(selectedTags[category]));
        }
    });

    outputText.value = allTags.join('，');
}

// 复制到剪贴板
function copyToClipboard() {
    outputText.select();
    document.execCommand('copy');
    
    // 显示复制成功提示
    const originalText = copyBtn.textContent;
    copyBtn.textContent = '已复制！';
    copyBtn.classList.add('primary');
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove('primary');
    }, 2000);
}

// 清空所有选择
function clearAll() {
    // 清空已选择的标签数据
    for (const category of Object.keys(selectedTags)) {
        selectedTags[category].clear();
    }
    
    // 移除所有标签的选中状态
    document.querySelectorAll('.tag.selected').forEach(tag => {
        tag.classList.remove('selected');
    });
    
    // 清空输出文本
    outputText.value = '';
    
    // 保存到LocalStorage
    saveToLocalStorage();
}

// 随机生成提示词
function generateRandomPrompt() {
    // 清空现有选择
    clearAll();
    
    // 从每个分类中随机选择1-2个提示词
    for (const [category, tags] of Object.entries(promptData)) {
        // 随机决定选择1个还是2个提示词（50%概率）
        const count = Math.random() > 0.5 ? 2 : 1;
        
        // 如果分类中的提示词数量少于要选择的数量，则选择所有提示词
        const selectCount = Math.min(count, tags.length);
        
        // 随机选择提示词
        const selected = [];
        const tagElements = document.querySelectorAll(`.tags[data-category="${category}"] .tag`);
        
        while (selected.length < selectCount) {
            const randomIndex = Math.floor(Math.random() * tags.length);
            const tag = tags[randomIndex];
            
            if (!selected.includes(tag)) {
                selected.push(tag);
                // 触发点击事件以更新UI和数据
                if (tagElements[randomIndex]) {
                    tagElements[randomIndex].click();
                }
            }
        }
    }
}

// 保存到LocalStorage
function saveToLocalStorage() {
    try {
        // 将Set转换为Array以便存储
        const saveData = {};
        for (const [category, tags] of Object.entries(selectedTags)) {
            saveData[category] = Array.from(tags);
        }
        localStorage.setItem('aiPromptSelectedTags', JSON.stringify(saveData));
    } catch (e) {
        console.error('保存到LocalStorage失败:', e);
    }
}

// 从LocalStorage加载
function loadFromLocalStorage() {
    try {
        const savedData = localStorage.getItem('aiPromptSelectedTags');
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            
            // 清空现有选择
            clearAll();
            
            // 加载保存的选择
            for (const [category, tags] of Object.entries(parsedData)) {
                if (selectedTags[category]) {
                    tags.forEach(tag => {
                        // 找到对应的DOM元素并触发点击事件
                        const tagElement = Array.from(document.querySelectorAll(`.tags[data-category="${category}"] .tag`))
                            .find(el => el.textContent === tag);
                        if (tagElement) {
                            tagElement.click();
                        }
                    });
                }
            }
        }
    } catch (e) {
        console.error('从LocalStorage加载失败:', e);
    }
}

// 从文件导入
function importFromFile(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importData = JSON.parse(e.target.result);
                
                // 清空现有选择
                clearAll();
                
                // 加载导入的选择
                for (const [category, tags] of Object.entries(importData)) {
                    if (selectedTags[category]) {
                        tags.forEach(tag => {
                            // 找到对应的DOM元素并触发点击事件
                            const tagElement = Array.from(document.querySelectorAll(`.tags[data-category="${category}"] .tag`))
                                .find(el => el.textContent === tag);
                            if (tagElement) {
                                tagElement.click();
                            }
                        });
                    }
                }
                
                // 重置文件输入
                importInput.value = '';
            } catch (e) {
                alert('导入失败：文件格式错误');
                console.error('导入失败:', e);
                importInput.value = '';
            }
        };
        reader.readAsText(file);
    }
}

// 导出到文件
function exportToFile() {
    try {
        // 将Set转换为Array以便导出
        const exportData = {};
        for (const [category, tags] of Object.entries(selectedTags)) {
            const tagsArray = Array.from(tags);
            if (tagsArray.length > 0) {
                exportData[category] = tagsArray;
            }
        }
        
        // 创建Blob并下载
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-prompt-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    } catch (e) {
        alert('导出失败');
        console.error('导出失败:', e);
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);