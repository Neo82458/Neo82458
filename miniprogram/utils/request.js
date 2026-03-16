/**
 * 网络请求封装
 * 统一处理 loading、错误提示、token 鉴权
 */

const BASE_URL = 'https://api.example.com'; // 替换为你的接口地址

function request(options = {}) {
  const {
    url, method = 'GET', data, header = {},
    showLoading = false, loadingText = '请稍候',
    showError = true,
  } = options;

  if (showLoading) wx.showLoading({ title: loadingText, mask: true });

  const token = wx.getStorageSync('token');

  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...header,
      },
      success({ data: res, statusCode }) {
        if (statusCode === 401) {
          wx.removeStorageSync('token');
          wx.showModal({
            title: '登录已过期',
            content: '请重新登录',
            showCancel: false,
            success: () => wx.reLaunch({ url: '/pages/profile/profile' }),
          });
          return reject(new Error('Unauthorized'));
        }
        if (statusCode >= 200 && statusCode < 300) {
          resolve(res);
        } else {
          if (showError) wx.showToast({ title: res?.message || '请求失败', icon: 'none' });
          reject(new Error(res?.message || `HTTP ${statusCode}`));
        }
      },
      fail(err) {
        if (showError) wx.showToast({ title: '网络异常，请重试', icon: 'none' });
        reject(err);
      },
      complete() {
        if (showLoading) wx.hideLoading();
      },
    });
  });
}

// 快捷方法
const get  = (url, data, opts) => request({ url, method: 'GET',  data, ...opts });
const post = (url, data, opts) => request({ url, method: 'POST', data, ...opts });
const put  = (url, data, opts) => request({ url, method: 'PUT',  data, ...opts });
const del  = (url, data, opts) => request({ url, method: 'DELETE', data, ...opts });

module.exports = { request, get, post, put, del };
