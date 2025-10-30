// 链接数据配置 - 在这里添加你的链接
const linksData = [
    {
        title: "考勤管理平台",
        url: "https://www.kdocs.cn/l/csah2LUJwzNt",
        description: "考勤管理",
        icon: "fas fa-clipboard-list"
    },
    {
        title: "个人博客",
        url: "https://yourblog.com",
        description: "阅读我的技术文章",
        icon: "fas fa-blog"
    },
    {
        title: "LinkedIn",
        url: "https://linkedin.com/in/yourprofile",
        description: "职业档案与联系",
        icon: "fab fa-linkedin"
    },
    {
        title: "Twitter",
        url: "https://twitter.com/yourhandle",
        description: "关注我的最新动态",
        icon: "fab fa-twitter"
    },
    {
        title: "作品集",
        url: "https://yourportfolio.com",
        description: "查看我的设计作品",
        icon: "fas fa-briefcase"
    },
    {
        title: "电子邮件",
        url: "mailto:your.email@example.com",
        description: "发送邮件联系我",
        icon: "fas fa-envelope"
    }
];

// 页面配置
const pageConfig = {
    title: "我的链接聚合",
    description: "这里收集了我所有的在线资源",
    avatarUrl: "https://via.placeholder.com/100"
};

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 设置页面基本信息
    document.getElementById('page-title').textContent = pageConfig.title;
    document.getElementById('page-description').textContent = pageConfig.description;
    document.getElementById('avatar-image').src = pageConfig.avatarUrl;
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // 渲染链接列表
    renderLinks();
});

// 渲染所有链接
function renderLinks() {
    const linksContainer = document.getElementById('links-list');
    
    linksData.forEach((link, index) => {
        const linkElement = createLinkElement(link, index);
        linksContainer.appendChild(linkElement);
    });
}

// 创建单个链接元素
function createLinkElement(link, index) {
    const linkItem = document.createElement('div');
    linkItem.className = 'link-item';
    linkItem.style.animationDelay = `${index * 0.1}s`;
    
    linkItem.innerHTML = `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer">
            <div class="link-icon">
                <i class="${link.icon}"></i>
            </div>
            <div class="link-content">
                <div class="link-title">${link.title}</div>
                <div class="link-description">${link.description}</div>
            </div>
        </a>
    `;
    
    return linkItem;
}

// 示例：如何动态添加新链接（高级功能）
function addNewLink(linkData) {
    linksData.push(linkData);
    const linksContainer = document.getElementById('links-list');
    const newLinkElement = createLinkElement(linkData, linksData.length - 1);
    linksContainer.appendChild(newLinkElement);
}