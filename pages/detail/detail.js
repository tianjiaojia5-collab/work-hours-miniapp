Page({
  data: {
    statusBarHeight: getApp().globalData.statusBarHeight,
    members: [
      { name: 'admin', role: '项目经理', manager: true, dept: '研创事业部/总经理' },
      { name: '李斯', role: '职工', dept: '智能平台事业部/前端工程师' },
      { name: '钱锟', role: '职工', dept: '智能平台事业部/后端工程师' }
    ]
  },
  goBack() {
    const pages = getCurrentPages()
    if (pages.length > 1) {
      wx.navigateBack()
    } else {
      wx.redirectTo({ url: '/pages/projects/projects' })
    }
  },
  openRecords() {
    wx.navigateTo({ url: '/pages/records/records?type=report' })
  },
  toggleAll() {
    wx.showToast({ title: '已展示核心成员', icon: 'none' })
  }
})
