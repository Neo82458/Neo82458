/**
 * 通用工具函数
 */

/** 日期格式化：timestamp → 'YYYY-MM-DD HH:mm' */
function formatDate(ts, fmt = 'YYYY-MM-DD HH:mm') {
  const d = ts ? new Date(ts) : new Date();
  const pad = n => String(n).padStart(2, '0');
  return fmt
    .replace('YYYY', d.getFullYear())
    .replace('MM',   pad(d.getMonth() + 1))
    .replace('DD',   pad(d.getDate()))
    .replace('HH',   pad(d.getHours()))
    .replace('mm',   pad(d.getMinutes()))
    .replace('ss',   pad(d.getSeconds()));
}

/** 相对时间：'刚刚' / 'N分钟前' / 'N小时前' / 'N天前' */
function timeAgo(ts) {
  const diff = Date.now() - ts;
  if (diff < 60000)       return '刚刚';
  if (diff < 3600000)     return `${Math.floor(diff/60000)}分钟前`;
  if (diff < 86400000)    return `${Math.floor(diff/3600000)}小时前`;
  if (diff < 2592000000)  return `${Math.floor(diff/86400000)}天前`;
  return formatDate(ts, 'MM-DD');
}

/** 数字缩写：10000 → '1万' */
function formatNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1).replace('.0', '') + '万';
  return String(n);
}

/** 防抖 */
function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/** 节流 */
function throttle(fn, interval = 300) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= interval) { last = now; fn.apply(this, args); }
  };
}

/** 深拷贝（简单对象） */
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/** 生成随机字符串 */
function randomStr(len = 8) {
  return Math.random().toString(36).slice(2, 2 + len);
}

module.exports = { formatDate, timeAgo, formatNum, debounce, throttle, deepClone, randomStr };
