App({
  globalData: {
    userInfo: null,
    baseUrl: 'https://api.example.com', // 替换为你的后端地址
  },

  onLaunch() {
    // 检查登录态
    wx.checkSession({
      fail: () => {
        // session 过期，重新登录
        this.login();
      }
    });
  },

  login() {
    wx.login({
      success: ({ code }) => {
        if (!code) return;
        // 将 code 发送到后端换取 openid/session_key
        wx.request({
          url: `${this.globalData.baseUrl}/login`,
          method: 'POST',
          data: { code },
          success: ({ data }) => {
            if (data.token) {
              wx.setStorageSync('token', data.token);
            }
          }
        });
      }
    });
  },

  // 全局请求封装
  request(options) {
    const token = wx.getStorageSync('token');
    return new Promise((resolve, reject) => {
      wx.request({
        ...options,
        url: this.globalData.baseUrl + options.url,
        header: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
          ...options.header,
        },
        success: ({ data, statusCode }) => {
          if (statusCode === 200) {
            resolve(data);
          } else {
            reject(data);
          }
        },
        fail: reject,
      });
    });
  },
});
