// 等待整个HTML文档加载完毕后再执行代码
document.addEventListener('DOMContentLoaded', function() {
    
    // 通过ID获取按钮和显示文本的元素
    const button = document.getElementById('clickMeButton');
    const displayText = document.getElementById('displayText');

    // 为按钮添加一个点击事件监听器
    button.addEventListener('click', function() {
        // 当按钮被点击时，改变显示文本的内容和颜色
        displayText.textContent = '你好！你已经成功触发了JavaScript！🎯';
        displayText.style.color = '#e74c3c';
        displayText.style.fontWeight = 'bold';
        displayText.style.textAlign = 'center';
    });
});