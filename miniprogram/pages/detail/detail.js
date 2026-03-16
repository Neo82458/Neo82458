const app = getApp();

Page({
  data: { item: null },

  onLoad({ id }) {
    this.id = id;
    this.loadDetail();
  },

  async loadDetail() {
    wx.showLoading({ title: '加载中' });
    try {
      // 替换为：const data = await app.request({ url: `/items/${this.id}` });
      await new Promise(r => setTimeout(r, 400));
      const item = {
        id: this.id,
        title: `详情标题 ${this.id}`,
        cover: `https://picsum.photos/seed/${this.id}/480/280`,
        avatar: `https://picsum.photos/seed/av${this.id}/60/60`,
        author: '张三',
        date: '2024-01-15',
        tag: '推荐',
        views: Math.floor(Math.random()*9000+1000),
        likes: Math.floor(Math.random()*500+50),
        liked: false,
        collected: false,
        content: `
          <p style="line-height:1.8;font-size:28rpx;color:#333;margin-bottom:20rpx;">
            这里是正文内容的第一段。微信小程序支持 <strong>rich-text</strong> 组件渲染 HTML 内容，
            方便展示从服务器返回的富文本。
          </p>
          <p style="line-height:1.8;font-size:28rpx;color:#333;margin-bottom:20rpx;">
            你可以在这里放置图文混排的内容，比如新闻详情、产品介绍、文章正文等。
          </p>
          <p style="line-height:1.8;font-size:28rpx;color:#333;">
            实际开发中将此处替换为接口返回的 HTML 字符串即可。
          </p>
        `,
      };
      this.setData({ item });
      wx.setNavigationBarTitle({ title: item.title });
    } catch {
      wx.showToast({ title: '加载失败', icon: 'error' });
    } finally {
      wx.hideLoading();
    }
  },

  onLike() {
    const { item } = this.data;
    this.setData({
      'item.liked': !item.liked,
      'item.likes': item.likes + (item.liked ? -1 : 1),
    });
    // await app.request({ url: `/items/${this.id}/like`, method: 'POST' });
  },

  onCollect() {
    this.setData({ 'item.collected': !this.data.item.collected });
    wx.showToast({
      title: this.data.item.collected ? '已收藏' : '已取消收藏',
      icon: 'none',
    });
    // await app.request({ url: `/items/${this.id}/collect`, method: 'POST' });
  },

  onComment() {
    wx.showToast({ title: '评论功能开发中', icon: 'none' });
  },

  onShareAppMessage() {
    return {
      title: this.data.item?.title,
      path: `/pages/detail/detail?id=${this.id}`,
    };
  },
});
