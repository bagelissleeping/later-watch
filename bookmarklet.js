// 书签小工具 - 一键保存当前页面
// 使用方法：将此代码保存为浏览器书签，在任何网页点击书签即可保存

javascript:(function(){
    const appUrl = 'https://your-domain.com/quick-save.html'; // 替换为你的应用地址
    const currentUrl = window.location.href;
    const currentTitle = document.title;
    
    // 打开快速保存页面
    window.open(`${appUrl}?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(currentTitle)}`, '_blank');
})();
