const app = getApp();

Page({
  data: {
    userInfo: null,
    stats: { posts: 0, follows: 0, fans: 0 },
    menuGroups: [
      {
        title: '我的内容',
        items: [
          { icon: '📝', label: '我的发布', path: '/pages/list/list' },
          { icon: '⭐', label: '我的收藏', path: '/pages/list/list' },
          { icon: '🕐', label: '浏览历史', path: '' },
        ],
      },
      {
        title: '设置',
        items: [
          { icon: '🔔', label: '消息通知', path: '', badge: '3条未读' },
          { icon: '🔒', label: '账号安全', path: '' },
          { icon: '📞', label: '联系客服', path: '' },
          { icon: '📋', label: '关于我们', path: '' },
        ],
      },
    ],
  },

  onLoad() {
    const userInfo = app.globalData.userInfo;
    if (userInfo) this.setData({ userInfo });
  },

  onShow() {
    // 每次显示时刷新用户信息
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        stats: { posts: 12, follows: 58, fans: 234 }, // 替换为接口数据
      });
    }
  },

  onLogin() {
    wx.getUserProfile({
      desc: '用于完善个人信息',
      success: ({ userInfo }) => {
        app.globalData.userInfo = { ...userInfo, uid: 'U' + Date.now().toString(36).toUpperCase() };
        this.setData({ userInfo: app.globalData.userInfo, stats: { posts: 0, follows: 0, fans: 0 } });
        app.login();
      },
      fail: () => wx.showToast({ title: '取消登录', icon: 'none' }),
    });
  },

  onMenuTap({ currentTarget: { dataset: { path } } }) {
    if (path) wx.navigateTo({ url: path });
    else wx.showToast({ title: '功能开发中', icon: 'none' });
  },

  goList() {
    wx.switchTab({ url: '/pages/list/list' });
  },

  onLogout() {
    wx.showModal({
      title: '确认退出',
      content: '退出登录后需重新登录才能使用完整功能',
      success: ({ confirm }) => {
        if (!confirm) return;
        app.globalData.userInfo = null;
        wx.removeStorageSync('token');
        this.setData({ userInfo: null, stats: { posts: 0, follows: 0, fans: 0 } });
        wx.showToast({ title: '已退出', icon: 'success' });
      },
    });
  },
});
