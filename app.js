App({
  globalData: {
    statusBarHeight: 44
  },
  onLaunch() {
    const info = wx.getSystemInfoSync()
    this.globalData.statusBarHeight = info.statusBarHeight || 44
  }
})
