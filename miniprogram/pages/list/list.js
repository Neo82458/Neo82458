const app = getApp();

Page({
  data: {
    keyword: '',
    activeTab: 0,
    tabs: [
      { id: 0, label: '全部' },
      { id: 1, label: '热门' },
      { id: 2, label: '推荐' },
      { id: 3, label: '最新' },
      { id: 4, label: '收藏' },
    ],
    items: [],
    page: 1,
    hasMore: true,
    loading: false,
  },

  onLoad() {
    this.loadItems(true);
  },

  onPullDownRefresh() {
    this.loadItems(true).then(() => wx.stopPullDownRefresh());
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) this.loadItems(false);
  },

  onTabTap({ currentTarget: { dataset: { id } } }) {
    if (this.data.activeTab === id) return;
    this.setData({ activeTab: id });
    this.loadItems(true);
  },

  onSearch({ detail: { value } }) {
    this.setData({ keyword: value });
  },

  doSearch() {
    this.loadItems(true);
  },

  async loadItems(reset = false) {
    if (this.data.loading) return;
    const page = reset ? 1 : this.data.page;
    this.setData({ loading: true, ...(reset ? { items: [], page: 1, hasMore: true } : {}) });

    try {
      await new Promise(r => setTimeout(r, 500));
      const kw = this.data.keyword.toLowerCase();
      const mock = Array.from({ length: 10 }, (_, i) => ({
        id: (page - 1) * 10 + i + 1,
        title: `${kw ? `"${kw}" 相关 — ` : ''}条目 ${(page-1)*10+i+1}`,
        desc: '内容摘要：这是该条目的简短说明文字，帮助用户快速了解内容。',
        cover: `https://picsum.photos/seed/${(page-1)*10+i+100}/120/90`,
        date: `2024-0${(i%9)+1}-${String(i+1).padStart(2,'0')}`,
        tag: ['热门','推荐','最新','收藏'][(i + this.data.activeTab) % 4],
        tagColor: ['#e8f0fe','#fef3d0','#e6f4ea','#fce8e6'][(i + this.data.activeTab) % 4],
      }));
      this.setData({
        items: reset ? mock : [...this.data.items, ...mock],
        page: page + 1,
        hasMore: page < 3,
      });
    } catch {
      wx.showToast({ title: '加载失败', icon: 'error' });
    } finally {
      this.setData({ loading: false });
    }
  },

  onItemTap({ currentTarget: { dataset: { id } } }) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },
});
