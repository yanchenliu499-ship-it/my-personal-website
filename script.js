// 全局变量
document.addEventListener('DOMContentLoaded', function() {
    initPage();
});

function initPage() {
    const currentPage = getCurrentPage();

    switch(currentPage) {
        case 'index':
            initHomePage();
            break;
        case 'works':
        case 'photos':
            initSecondLevelPage();
            break;
        case 'detail':
            initDetailPage();
            break;
        case 'introduce':
            initIntroducePage();
            break;
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page || 'index';
}

// 首页初始化
function initHomePage() {
    // 添加页面加载动画
    setTimeout(() => {
        document.querySelector('.center-name').classList.add('fade-in');
    }, 100);
}

// 二级页面初始化
function initSecondLevelPage() {
    const imageItems = document.querySelectorAll('.image-item');

    imageItems.forEach(item => {
        // 添加淡入动画
        setTimeout(() => {
            item.classList.add('fade-in');
        }, 100);

        // 添加点击事件
        item.addEventListener('click', function() {
            const itemId = this.dataset.id;
            navigateToDetail(itemId);
        });
    });

    // 添加滚动效果
    addScrollEffect();
}

// 介绍页面初始化
function initIntroducePage() {
    const sections = document.querySelectorAll('.intro-section');

    sections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('fade-in');
        }, index * 200);
    });
}

// 详情页面初始化
function initDetailPage() {
    const itemId = getUrlParameter('id');
    const backLink = document.querySelector('.back-link');

    // 设置返回链接
    if (backLink) {
        backLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.history.back();
        });
    }

    // 加载详情内容
    if (itemId) {
        loadDetailContent(itemId);
    }

    // 添加画廊动画
    addGalleryEffect();
}

// 跳转到详情页
function navigateToDetail(itemId) {
    window.location.href = `detail.html?id=${itemId}`;
}

// 加载详情内容
function loadDetailContent(itemId) {
    const detailTitle = document.getElementById('detail-title');
    const detailGallery = document.getElementById('detail-gallery');

    // 根据ID设置标题
    const titles = {
        '1': '祥瑞·植物史 唐代瑞蒜源流考',
        '2': '2024本基 河北地区的唐墓与武人集团',
        '3': '2025本基 唐代县尉研究',
        '4': '版面·海报·文案 讲一个好故事',
        '5': '教育·口述史 东堤头中学教育生态调查报告',
        '6': '支教·做田野 这是个令人疑惑的世界',
        '7': '照片 1 详情',
        '8': '照片 2 详情',
        '9': '照片 3 详情',
        '10': '照片 4 详情',
        '11': '照片 5 详情',
        '12': '照片 6 详情'
    };

    if (detailTitle) {
        detailTitle.textContent = titles[itemId] || '详情';
    }

    // 生成系列图片（每个详情页显示5-8张相关图片）
    if (detailGallery) {
        detailGallery.innerHTML = '';

        // 如果是瑞蒜项目（ID为1），使用实际的论文图片
        if (itemId === '1') {
            // 显示8张瑞蒜论文图片
            for (let i = 1; i <= 8; i++) {
                const img = document.createElement('img');
                const imgNum = String(i).padStart(2, '0');
                img.src = `《制造祥瑞：唐中宗时期的“瑞蒜”源流考》刘彦辰17720180535 - 副本/《制造祥瑞：唐中宗时期的“瑞蒜”源流考》刘彦辰17720180535 - 副本_${imgNum}.jpg`;
                img.alt = `瑞蒜论文图片 ${i}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, (i - 1) * 100);
            }
        } else if (itemId === '2') {
            // 如果是河北道项目（ID为2），使用河北道唐墓论文图片
            // 显示25张论文图片
            for (let i = 1; i <= 25; i++) {
                const img = document.createElement('img');
                const imgNum = String(i).padStart(2, '0');
                img.src = `刘彦辰 河北道下的幽州地区唐墓与武人集团 - 副本/刘彦辰 河北道下的幽州地区唐墓与武人集团 - 副本_${imgNum}.jpg`;
                img.alt = `河北道论文图片 ${i}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, (i - 1) * 100);
            }
        } else if (itemId === '3') {
            // 如果是县尉研究项目（ID为3），使用唐代县尉研究论文图片
            // 显示39张论文图片
            for (let i = 1; i <= 39; i++) {
                const img = document.createElement('img');
                const imgNum = String(i).padStart(2, '0');
                img.src = `区域史视角下的唐代京畿县尉研究新取径/区域史视角下的唐代京畿县尉研究新取径_${imgNum}.jpg`;
                img.alt = `县尉研究论文图片 ${i}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, (i - 1) * 100);
            }
        } else if (itemId === '4') {
            // 如果是公众号项目（ID为4），使用公众号图片
            // 显示5张公众号图片
            for (let i = 1; i <= 5; i++) {
                const img = document.createElement('img');
                img.src = `公众号/${i}.jpg`;
                img.alt = `公众号图片 ${i}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, (i - 1) * 100);
            }
        } else if (itemId === '5') {
            // 如果是东堤头中学项目（ID为5），使用东堤头中学调查报告图片
            // 显示87张调查报告图片
            for (let i = 1; i <= 87; i++) {
                const img = document.createElement('img');
                const imgNum = String(i).padStart(2, '0');
                img.src = `主体赛+A+历史+东堤头中学教育生态变迁的三代教师叙事调查报告（1965-2025）+刘彦辰/主体赛+A+历史+东堤头中学教育生态变迁的三代教师叙事调查报告（1965-2025）+刘彦辰_${imgNum}.jpg`;
                img.alt = `东堤头中学调查报告图片 ${i}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, (i - 1) * 100);
            }
        } else if (itemId === '6') {
            // 如果是实践项目（ID为6），使用实践调研图片
            // 显示9张实践图片
            const practiceImages = [
                '350cac87c977472421b35fffc3a586d.jpg',
                '4321ae19fb57ef3ee3b80eb42d874b0.jpg',
                '139e927be063b36731c2b6788f58266.jpg',
                'defadc76e0a650a3cf7c65c34100c0d.jpg',
                'b90a1ddb6813d8e0b2ab47ece74e413.jpg',
                '3d82b9c7cb778291a11a263911509bf.jpg',
                '5d20af2366e38ebd06a550b6d3072e5.jpg',
                'f733b4a4888e8d1f16c5c802c5aea2e.jpg',
                'a89863512e77614a3b0fab09a2e909c.jpg'
            ];

            for (let i = 0; i < practiceImages.length; i++) {
                const img = document.createElement('img');
                img.src = `实践/${practiceImages[i]}`;
                img.alt = `实践调研图片 ${i + 1}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, i * 100);
            }
        } else {
            // 其他项目使用随机图片
            const imageCount = 5 + Math.floor(Math.random() * 4); // 5-8张图片

            for (let i = 0; i < imageCount; i++) {
                const img = document.createElement('img');
                img.src = `https://picsum.photos/600/400?random=${itemId}${i}`;
                img.alt = `详情图片 ${i + 1}`;
                img.classList.add('fade-in');

                // 设置延迟动画
                setTimeout(() => {
                    detailGallery.appendChild(img);
                }, i * 100);
            }
        }
    }
}

// 获取URL参数
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// 添加滚动效果
function addScrollEffect() {
    let lastScrollTop = 0;
    const nav = document.querySelector('.nav-top');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (nav) {
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // 向下滚动
                nav.style.transform = 'translateY(-100%)';
            } else {
                // 向上滚动
                nav.style.transform = 'translateY(0)';
            }
        }

        lastScrollTop = scrollTop;
    });
}

// 添加画廊效果
function addGalleryEffect() {
    const gallery = document.getElementById('detail-gallery');
    if (!gallery) return;

    // 点击图片放大
    gallery.addEventListener('click', function(e) {
        if (e.target.tagName === 'IMG') {
            openLightbox(e.target.src, e.target.alt);
        }
    });
}

// 打开图片灯箱
function openLightbox(src, alt) {
    // 创建灯箱元素
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        cursor: pointer;
    `;

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 8px;
    `;

    lightbox.appendChild(img);
    document.body.appendChild(lightbox);

    // 点击关闭灯箱
    lightbox.addEventListener('click', function() {
        document.body.removeChild(lightbox);
    });

    // ESC键关闭灯箱
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.parentNode) {
            document.body.removeChild(lightbox);
        }
    });
}

// 添加键盘导航
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            // 在详情页可以添加图片切换功能
            const currentPage = getCurrentPage();
            if (currentPage === 'detail') {
                // 这里可以实现图片切换逻辑
                console.log('Arrow key pressed:', e.key);
            }
        }
    });
}

// 初始化键盘导航
addKeyboardNavigation();

// 响应式处理
function handleResize() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        if (window.innerWidth < 768) {
            link.style.fontSize = '6vw';
        } else {
            link.style.fontSize = '5vw';
        }
    });
}

window.addEventListener('resize', handleResize);

// 页面可见性API - 页面重新可见时添加效果
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // 触发重排
            el.style.animation = 'fadeIn 0.5s ease-in';
        });
    }
});

// 平滑滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 页面加载完成后的通用处理
window.addEventListener('load', function() {
    // 隐藏加载动画（如果有的话）
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }

    // 添加页面加载完成后的效果
    document.body.classList.add('loaded');
});

// 聊天功能
function initChat() {
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    // 加载聊天记录
    loadChatHistory();

    // 切换聊天窗口
    chatToggle.addEventListener('click', function() {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            chatInput.focus();
        }
    });

    // 关闭聊天窗口
    chatClose.addEventListener('click', function() {
        chatWindow.classList.remove('active');
    });

    // 发送消息
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // 添加用户消息
        addMessage(message, 'user');
        chatInput.value = '';

        // 保存到localStorage
        saveChatHistory();

        // 模拟回复（实际使用时可以连接后端API）
        setTimeout(() => {
            const response = generateResponse(message);
            addMessage(response, 'admin');
            saveChatHistory();
        }, 1000 + Math.random() * 2000);
    }

    // 发送按钮点击事件
    chatSend.addEventListener('click', sendMessage);

    // 输入框回车发送
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // 清空聊天记录（可选功能）
    // 按Ctrl+Shift+C清空记录
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && e.key === 'C') {
            if (confirm('确定要清空聊天记录吗？')) {
                localStorage.removeItem('chatHistory');
                chatMessages.innerHTML = `
                    <div class="message admin">
                        <div class="message-bubble">你好！我是刘彦辰，有什么想问的吗？</div>
                    </div>
                `;
            }
        }
    });
}

// 添加消息到聊天窗口
function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const time = new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageDiv.innerHTML = `
        <div class="message-bubble">${escapeHtml(text)}</div>
        <div class="message-time">${time}</div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // 添加淡入动画
    requestAnimationFrame(() => {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(10px)';
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 10);
    });
}

// 转义HTML特殊字符
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// 生成回复（模拟，实际使用时应连接后端API）
function generateResponse(message) {
    const responses = [
        "感谢你的提问！让我想想...",
        "这个问题很有意思，我需要查阅更多资料。",
        "你说得对，这确实值得深入探讨。",
        "我的研究方向与此相关，可以进一步交流。",
        "感谢关注！我会尽快回复你的问题。",
        "这个角度很新颖，我记录下来了。",
        "确实如此，历史研究需要这样的思考。",
        "你说的问题很有见地，我们可以深入讨论。"
    ];

    // 简单的关键词匹配
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes('历史') || lowerMsg.includes('唐代')) {
        return "我对唐代历史特别是中晚唐的政治社会变迁有深入研究，欢迎交流！";
    } else if (lowerMsg.includes('论文') || lowerMsg.includes('研究')) {
        return "我的研究主要涉及唐代县尉、河北道武人集团、植物形象史等方向。";
    } else if (lowerMsg.includes('教育') || lowerMsg.includes('教学')) {
        return "我在教育领域有丰富实践，特别是在口述史和基层教育调研方面。";
    } else if (lowerMsg.includes('你好') || lowerMsg.includes('hi')) {
        return "你好！感谢访问我的个人网站，有什么想了解的可以随时问我。";
    }

    return responses[Math.floor(Math.random() * responses.length)];
}

// 保存聊天记录
function saveChatHistory() {
    const chatMessages = document.getElementById('chatMessages');
    const messages = [];

    chatMessages.querySelectorAll('.message').forEach(msg => {
        const sender = msg.classList.contains('user') ? 'user' : 'admin';
        const text = msg.querySelector('.message-bubble').textContent;
        const time = msg.querySelector('.message-time').textContent;
        messages.push({ sender, text, time });
    });

    localStorage.setItem('chatHistory', JSON.stringify(messages));
}

// 加载聊天记录
function loadChatHistory() {
    const saved = localStorage.getItem('chatHistory');
    if (!saved) return;

    const messages = JSON.parse(saved);
    const chatMessages = document.getElementById('chatMessages');

    // 清空初始消息
    chatMessages.innerHTML = '';

    // 重新添加保存的消息
    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sender}`;
        messageDiv.innerHTML = `
            <div class="message-bubble">${escapeHtml(msg.text)}</div>
            <div class="message-time">${msg.time}</div>
        `;
        chatMessages.appendChild(messageDiv);
    });

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 页面加载完成后初始化聊天
window.addEventListener('DOMContentLoaded', function() {
    initChat();
});

