const projects = [
  { id: 1, name: '变电站巡视系统', status: '开发中', statusKey: 'dev', tab: 'dev', start: '2022-08-12', end: '2022-10-12', progress: 26 },
  { id: 2, name: '变电站智辅系统', status: '开发中', statusKey: 'dev', tab: 'dev', start: '2022-07-01', end: '2022-09-01', progress: 9 },
  { id: 3, name: '台区统一运维平台', status: '未开始', statusKey: 'pending', tab: 'pending', start: '2022-10-12', end: '2022-12-12', progress: 0 },
  { id: 4, name: '管廊系统', status: '运维中', statusKey: 'maintain', tab: 'maintain', start: '2022-08-20', end: '2022-09-20', progress: 11 },
  { id: 5, name: '视频中台', status: '已结束', statusKey: 'done', tab: 'done', start: '2022-03-10', end: '2022-05-10', progress: 0 }
]

Page({
  data: {
    statusBarHeight: getApp().globalData.statusBarHeight,
    keyword: '',
    activeTab: 'dev',
    tabs: [
      { key: 'pending', name: '未开始' },
      { key: 'dev', name: '开发中' },
      { key: 'maintain', name: '运维中' },
      { key: 'done', name: '已结束' }
    ],
    projects,
    filteredProjects: []
  },
  onLoad() {
    this.updateList()
  },
  switchTab(event) {
    this.setData({ activeTab: event.currentTarget.dataset.key }, () => this.updateList())
  },
  onSearch(event) {
    this.setData({ keyword: event.detail.value }, () => this.updateList())
  },
  updateList() {
    const { activeTab, keyword } = this.data
    const filteredProjects = projects.filter((item) => {
      const tabMatched = item.tab === activeTab
      const keywordMatched = !keyword || item.name.indexOf(keyword) > -1
      return tabMatched && keywordMatched
    })
    this.setData({ filteredProjects })
  },
  openDetail() {
    wx.navigateTo({ url: '/pages/detail/detail' })
  },
  tapBell() {
    wx.showToast({ title: '暂无新通知', icon: 'none' })
  }
})
