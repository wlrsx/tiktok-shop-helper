// 当扩展安装时创建右键菜单
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "openTikTokProfile",
        title: "访问 TikTok 主页: @%s",
        contexts: ["selection"]
    });
});

// 监听菜单点击事件
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "openTikTokProfile") {
        let username = info.selectionText.trim();

        const targetUrl = `https://www.tiktok.com/@${username}`;

        chrome.tabs.create({ url: targetUrl });
    }
});