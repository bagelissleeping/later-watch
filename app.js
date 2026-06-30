// 数据存储键名
const STORAGE_KEY = 'savedItems';
const SETTINGS_KEY = 'settings';

// 获取所有保存的内容
function getSavedItems() {
    const items = localStorage.getItem(STORAGE_KEY);
    return items ? JSON.parse(items) : [];
}

// 保存内容项
function saveItem(item) {
    const items = getSavedItems();
    const index = items.findIndex(i => i.id === item.id);
    
    if (index >= 0) {
        items[index] = item;
    } else {
        items.push(item);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return item;
}

// 删除内容项
function deleteItem(id) {
    const items = getSavedItems();
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

// 获取设置
function getSettings() {
    const settings = localStorage.getItem(SETTINGS_KEY);
    return settings ? JSON.parse(settings) : {
        timeWindow: '7',
        taskFrequency: 'weekly',
        podcastLength: 'medium',
        mobileShareEnabled: true,
        pasteEnabled: true,
        summaryStyle: 'casual',
        summaryLength: 'medium',
        enableReminder: true,
        reminderTime: '20:00',
        speechRate: 1,
        speechPitch: 1
    };
}

// 创建新内容项
function createItem(url, title, note) {
    const now = new Date();
    const readyAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    
    // 清理URL（移除可能的空格和换行）
    const cleanUrl = url.trim();
    
    return {
        id: generateId(),
        url: cleanUrl,
        title: title || extractTitleFromUrl(cleanUrl),
        note: note || '',
        savedAt: now.toISOString(),
        readyAt: readyAt.toISOString(),
        isReady: false,
        isRead: false,
        summary: null,
        audioUrl: null,
        source: guessSourceFromUrl(cleanUrl),
        contentType: 'mobile-save',
        podcastStatus: 'queued'
    };
}

// 创建随时记录内容项（无链接）
function createNoteItem(note) {
    const now = new Date();
    const readyAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const cleanNote = note.trim();
    const title = cleanNote ? cleanNote.slice(0, 24) : '随时记录';

    return {
        id: generateId(),
        url: '',
        title,
        note: cleanNote,
        savedAt: now.toISOString(),
        readyAt: readyAt.toISOString(),
        isReady: false,
        isRead: false,
        summary: null,
        audioUrl: null,
        source: '想法',
        contentType: 'quick-note',
        podcastStatus: 'queued'
    };
}

function guessSourceFromUrl(url) {
    try {
        const hostname = new URL(url).hostname;
        if (hostname.includes('xiaohongshu')) return '小红书';
        if (hostname.includes('weibo')) return '微博';
        if (hostname.includes('bilibili')) return 'B 站';
        if (hostname.includes('douyin')) return '抖音';
        if (hostname.includes('zhihu')) return '知乎';
        return '网页';
    } catch (e) {
        return '网页';
    }
}

// 生成唯一ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 从URL提取标题
function extractTitleFromUrl(url) {
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname.replace('www.', '');
        return `来自 ${hostname} 的内容`;
    } catch (e) {
        return '未命名内容';
    }
}

// 格式化日期
function formatDate(date) {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        if (hours === 0) {
            const minutes = Math.floor(diff / (1000 * 60));
            return minutes <= 0 ? '刚刚' : `${minutes}分钟前`;
        }
        return `${hours}小时前`;
    } else if (days === 1) {
        return '昨天';
    } else if (days < 7) {
        return `${days}天前`;
    } else {
        return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
    }
}

// HTML转义
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 显示提示
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 2000);
    }
}

// 更新内容计数
function updateItemCount() {
    const items = getSavedItems();
    const countEl = document.getElementById('itemCount');
    if (countEl) {
        countEl.textContent = `${items.length} 项`;
    }
}

// 加载最近保存的内容
function loadRecentItems() {
    const items = getSavedItems();
    const recent = items
        .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))
        .slice(0, 3);
    
    const container = document.getElementById('recentItems');
    if (!container) return;
    
    if (recent.length === 0) {
        container.innerHTML = '<p class="text-sm text-muted text-center py-4">还没有纸条。</p>';
        return;
    }
    
    container.innerHTML = recent.map(item => {
        return `
            <a href="detail.html?id=${item.id}" class="crumpled-note">
                <div class="note-meta">
                    <span>${escapeHtml(item.source || guessSourceFromUrl(item.url || ''))}</span>
                    <span>${formatDate(new Date(item.savedAt))}</span>
                </div>
                <p class="text-sm font-extrabold line-clamp-2">${escapeHtml(item.title || '未命名纸条')}</p>
            </a>
        `;
    }).join('');
}

// 模拟AI总结生成
function simulateAISummary(item, settings) {
    const lengths = {
        short: { min: 50, max: 100 },
        medium: { min: 200, max: 300 },
        long: { min: 500, max: 800 }
    };
    
    const length = lengths[settings.summaryLength] || lengths.medium;
    const targetLength = Math.floor(Math.random() * (length.max - length.min + 1)) + length.min;
    const source = item.source || guessSourceFromUrl(item.url || '');
    
    const templates = {
        concise: `这条来自${source}的收藏可以放进本期播客。主题是「${item.title || '未命名内容'}」，重点是快速理解它为什么被保存，以及它和最近关注的问题有什么关系。`,
        detailed: `这条来自${source}的内容被保存进播客池。它的标题是「${item.title || '未命名内容'}」。本期播客可以先交代保存它的上下文，再用更口语的方式梳理核心信息、可能值得继续看的地方，以及它和用户最近零散想法之间的连接。`,
        casual: `这一条是从${source}丢进来的，标题叫「${item.title || '未命名内容'}」。可以把它当成本周手帐里的一张小纸条：先记住它为什么吸引你，再用几句话讲清楚它可能有用的地方。`,
        professional: `本条素材来源于${source}，标题为「${item.title || '未命名内容'}」。在周期播客中，它适合被处理为一段结构化复盘：背景、主要观点、可复用信息，以及是否需要后续深入阅读。`,
        bullet: `• 来源：${source}\n• 标题：${item.title || '未命名内容'}\n• 为什么留下：它可能和这周的关注点有关\n• 可以听什么：核心信息、保存理由和一个后续动作\n• 听完之后：回看原文，或者直接归档`
    };
    
    let summary = templates[settings.summaryStyle] || templates.concise;
    
    // 根据目标长度扩展内容
    while (summary.length < targetLength) {
        summary += ' ' + generateRandomText();
    }
    
    // 如果太长则截断
    if (summary.length > targetLength) {
        summary = summary.substring(0, targetLength) + '...';
    }
    
    return summary;
}

// 生成随机文本（用于扩展总结）
function generateRandomText() {
    const phrases = [
        '播客里可以把它和同一周的其他收藏放在一起听。',
        '这类内容的价值不在于立刻读完，而在于被重新提起。',
        '它可以和同一周的其他纸条一起组成一个小主题。',
        '这段内容更适合轻轻带过，不需要变成一篇正式长文。',
        '对注意力容易跳走的用户来说，音频回顾比列表回看更轻。',
        '这条纸条也可以和随手记下的想法一起进入同一期播客。',
        '它适合用短段落念出来，而不是变成一篇正式长文。',
        '听完后用户可以选择归档，或者回到原平台继续阅读。'
    ];
    return phrases[Math.floor(Math.random() * phrases.length)];
}

// 标记为已读
function markAsRead(id) {
    const items = getSavedItems();
    const item = items.find(i => i.id === id);
    if (item) {
        item.isRead = true;
        saveItem(item);
    }
}

// 检查并更新准备状态
function checkAndUpdateReadyStatus() {
    const items = getSavedItems();
    const now = new Date();
    let updated = false;
    
    items.forEach(item => {
        const readyDate = new Date(item.readyAt);
        if (!item.isReady && readyDate <= now) {
            item.isReady = true;
            updated = true;
        }
    });
    
    if (updated) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
}

// 检查提醒
function checkReminders() {
    const settings = getSettings();
    if (!settings.enableReminder) return;
    
    const items = getSavedItems();
    const now = new Date();
    const [hours, minutes] = settings.reminderTime.split(':').map(Number);
    const reminderTime = new Date();
    reminderTime.setHours(hours, minutes, 0, 0);
    
    // 如果提醒时间已过，设置为明天
    if (reminderTime < now) {
        reminderTime.setDate(reminderTime.getDate() + 1);
    }
    
    const readyItems = items.filter(item => {
        if (item.isRead || !item.isReady) return false;
        const readyDate = new Date(item.readyAt);
        return readyDate <= now;
    });
    
    if (readyItems.length > 0 && now >= reminderTime) {
        // 显示浏览器通知（需要用户授权）
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('稍后一定看', {
                body: `有 ${readyItems.length} 个内容可以播放了`,
                icon: '/icon.png'
            });
        }
    }
}

// 请求通知权限
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// 生成TTS音频
async function generateTTSAudio(text) {
    return new Promise((resolve, reject) => {
        if (!('speechSynthesis' in window)) {
            reject(new Error('浏览器不支持语音合成'));
            return;
        }
        
        const settings = getSettings();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = settings.speechRate || 1;
        utterance.pitch = settings.speechPitch || 1;
        utterance.volume = 1;
        
        // 使用MediaRecorder API录制音频（如果支持）
        // 注意：实际应用中，可能需要使用Web Audio API或后端服务
        // 这里使用简单的方案：创建音频URL（实际是播放，不是生成文件）
        // 在生产环境中，应该使用后端TTS服务生成音频文件
        
        // 临时方案：使用blob URL（需要MediaRecorder支持）
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            // 这里简化处理，实际应该录制音频
            // 由于浏览器限制，我们返回一个占位符URL
            // 实际应用中应该调用后端API生成音频
            const audioBlob = new Blob([''], { type: 'audio/mpeg' });
            const audioUrl = URL.createObjectURL(audioBlob);
            resolve(audioUrl);
        } else {
            // 降级方案：直接使用speechSynthesis播放
            speechSynthesis.speak(utterance);
            resolve(null); // 返回null表示使用浏览器原生播放
        }
    });
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    checkAndUpdateReadyStatus();
    requestNotificationPermission();
    
    // 定期检查提醒（每分钟检查一次）
    setInterval(() => {
        checkAndUpdateReadyStatus();
        checkReminders();
    }, 60000);
});

// 保存表单处理（在index.html中使用）
if (document.getElementById('saveForm')) {
    document.getElementById('saveForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const url = document.getElementById('url').value.trim();
        const titleEl = document.getElementById('title');
        const noteEl = document.getElementById('note');
        const title = titleEl ? titleEl.value.trim() : '';
        const note = noteEl ? noteEl.value.trim() : '';
        
        if (!url) {
            alert('请输入链接地址');
            return;
        }
        
        const item = createItem(url, title, note);
        saveItem(item);
        
        // 显示成功提示
        showToast('保存成功！');
        
        // 清空表单
        document.getElementById('saveForm').reset();
        
        // 可选：跳转到列表页
        // window.location.href = 'list.html';
    });
}

function saveCurrentBubble() {
    const noteContent = document.getElementById('noteContent');
    if (!noteContent) return false;

    const content = noteContent.value.trim();
    if (!content) return false;

    const item = createNoteItem(content);
    item.source = '想法';
    item.contentType = 'quick-note';
    item.podcastStatus = 'queued';
    saveItem(item);
    showToast('已保存');
    noteContent.value = '';

    if (typeof renderBubbleItems === 'function') {
        renderBubbleItems();
    }

    return true;
}

// 随时记录表单处理
if (document.getElementById('noteForm')) {
    document.getElementById('noteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        saveCurrentBubble();
    });

    const noteContent = document.getElementById('noteContent');
    if (noteContent) {
        noteContent.addEventListener('blur', () => {
            saveCurrentBubble();
        });

        noteContent.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                saveCurrentBubble();
            }
        });
    }
}

// 语音输入（随时记录）
const voiceBtn = document.getElementById('voiceBtn');
if (voiceBtn) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        voiceBtn.addEventListener('click', () => {
            alert('当前浏览器不支持语音输入');
        });
    } else {
        const recognition = new SpeechRecognition();
        recognition.lang = 'zh-CN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const noteContent = document.getElementById('noteContent');
            if (!noteContent) return;
            const prefix = noteContent.value ? `${noteContent.value}\n` : '';
            noteContent.value = `${prefix}${transcript}`;
            saveCurrentBubble();
        };

        recognition.onstart = () => {
            voiceBtn.disabled = true;
            voiceBtn.style.opacity = '0.6';
        };

        recognition.onend = () => {
            voiceBtn.disabled = false;
            voiceBtn.style.opacity = '';
        };

        recognition.onerror = () => {
            voiceBtn.disabled = false;
            voiceBtn.style.opacity = '';
            alert('语音输入失败，请重试');
        };

        voiceBtn.addEventListener('click', () => {
            recognition.start();
        });
    }
}
