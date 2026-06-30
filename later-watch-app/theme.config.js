/** @type {const} */
const themeColors = {
  // 莫兰迪色系 - 低饱和度配色
  primary: { light: '#AEC6CF', dark: '#AEC6CF' },        // 低饱和蓝 - 主操作色
  background: { light: '#FAF9F6', dark: '#FAF9F6' },    // 米色 - 背景色
  surface: { light: '#F5F3F0', dark: '#F5F3F0' },       // 浅米色 - 卡片背景
  foreground: { light: '#333333', dark: '#333333' },    // 深灰 - 文字/图标
  muted: { light: '#888888', dark: '#888888' },         // 中灰 - 辅助文字
  border: { light: '#E8E6E3', dark: '#E8E6E3' },        // 浅灰 - 边框
  success: { light: '#B2D8B2', dark: '#B2D8B2' },       // 低饱和绿 - 辅助色/完成状态
  warning: { light: '#E0BBE4', dark: '#E0BBE4' },       // 柔和薰衣草 - 警告色
  error: { light: '#E0BBE4', dark: '#E0BBE4' },         // 柔和薰衣草 - 错误色
};

module.exports = { themeColors };
