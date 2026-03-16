const app = getApp();

Page({
  data: {
    loading: false,
    banners: [
      { id: 1, img: '/images/banner1.jpg', url: '' },
      { id: 2, img: '/images/banner2.jpg', url: '' },
    ],
    notice: '欢迎使用本小程序，有任何问题请联系客服。',
    menuItems: [
      { id: 1, icon: '📋', label: '列表',  color: '#e8f0fe', path: '/pages/list/list' },
      { id: 2, icon: '⭐', label: '收藏',  color: '#fef3d0', path: '' },
      { id: 3, icon: '📢', label: '消息',  color: '#fce8e6', path: '' },
      { id: 4, icon: '👤', label: '我的',  color: '#e6f4ea', path: '/pages/profile/profile' },
    ],
    items: [],
    page: 1,
    hasMore: true,
  },

  onLoad() {
    this.loadItems();
  },

  onPullDownRefresh() {
    this.setData({ page: 1, hasMore: true, items: [] });
    this.loadItems().then(() => wx.stopPullDownRefresh());
  },

  onReachBottom() {
    if (this.data.hasMore) this.loadItems();
  },

  async loadItems() {
    if (this.data.loading || !this.data.hasMore) return;
    this.setData({ loading: true });

    try {
      // 替换为真实 API 调用：const data = await app.request({ url: '/items', data: { page: this.data.page } });
      // 以下为模拟数据
      await new Promise(r => setTimeout(r, 600));
      const mock = Array.from({ length: 8 }, (_, i) => ({
        id: (this.data.page - 1) * 8 + i + 1,
        title: `内容标题 ${(this.data.page - 1) * 8 + i + 1}`,
        desc: '这是一段简短的内容描述，介绍该条目的主要信息。',
        cover: `https://picsum.photos/seed/${(this.data.page-1)*8+i}/200/150`,
        date: '2024-01-' + String(i + 1).padStart(2, '0'),
        tag: ['热门', '推荐', '新品'][i % 3],
      }));
      const hasMore = this.data.page < 3;
      this.setData({
        items: [...this.data.items, ...mock],
        page: this.data.page + 1,
        hasMore,
      });
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'error' });
    } finally {
      this.setData({ loading: false });
    }
  },

  onBannerTap({ currentTarget: { dataset: { item } } }) {
    if (item.url) wx.navigateTo({ url: item.url });
  },

  onMenuTap({ currentTarget: { dataset: { item } } }) {
    if (item.path) wx.navigateTo({ url: item.path });
    else wx.showToast({ title: '功能开发中', icon: 'none' });
  },

  onItemTap({ currentTarget: { dataset: { id } } }) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  goToList() {
    wx.switchTab({ url: '/pages/list/list' });
  },
});
