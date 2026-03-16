# 微信小程序模板

## 目录结构

```
miniprogram/
├── app.js              # 全局逻辑（登录、请求封装）
├── app.json            # 全局配置（页面路由、TabBar）
├── app.wxss            # 全局样式（CSS变量、工具类）
├── pages/
│   ├── index/          # 首页（Banner、宫格菜单、列表）
│   ├── list/           # 列表页（搜索、Tab筛选、分页）
│   ├── detail/         # 详情页（富文本、点赞/收藏/分享）
│   └── profile/        # 我的（登录、统计、菜单）
├── utils/
│   ├── request.js      # 网络请求封装（token、错误处理）
│   └── util.js         # 通用工具（日期、节流、防抖）
└── images/             # 图片资源（TabBar图标等）
```

## 快速开始

1. 用微信开发者工具打开 `miniprogram/` 目录
2. 在 `project.config.json` 中替换 `appid` 为你的小程序 AppID
3. 在 `utils/request.js` 中替换 `BASE_URL` 为你的后端接口地址
4. 在 `images/` 目录中放入 TabBar 图标（PNG，建议 81×81px）：
   - `tab-home.png` / `tab-home-active.png`
   - `tab-list.png` / `tab-list-active.png`
   - `tab-profile.png` / `tab-profile-active.png`

## 已实现功能

- ✅ TabBar 三页导航（首页 / 列表 / 我的）
- ✅ 首页：轮播 Banner、宫格菜单、公告栏、推荐列表
- ✅ 列表页：搜索、Tab 分类筛选、下拉刷新、上拉加载更多
- ✅ 详情页：富文本内容、点赞 / 收藏 / 分享、底部操作栏
- ✅ 我的：微信授权登录、用户统计、设置菜单
- ✅ 全局 CSS 变量与工具类
- ✅ 网络请求封装（401 处理、loading、错误提示）
- ✅ 工具函数（时间格式化、防抖、节流）

## 扩展方向

- 接入真实后端 API（替换 mock 数据）
- 添加支付功能（`wx.requestPayment`）
- 集成地图（`<map>` 组件）
- 添加相机/图片上传（`wx.chooseMedia`）
- 使用 `miniprogram-api-typings` 添加 TypeScript 类型提示
