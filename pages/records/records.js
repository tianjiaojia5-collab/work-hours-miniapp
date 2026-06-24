const reportMonths = [
  { month: '2022年08月', total: '18小时', open: false, days: [] },
  { month: '2022年07月', total: '10小时', open: false, days: [] },
  { month: '2022年06月', total: '20小时', open: false, days: [] },
  {
    month: '2022年05月',
    total: '24小时',
    open: true,
    days: [
      { date: '05-05', value: '8小时' },
      { date: '05-06', value: '8小时' },
      { date: '05-06', value: '8小时' }
    ]
  },
  { month: '2022年04月', total: '12小时', open: false, days: [] }
]

const missMonths = [
  { month: '2022年08月', total: '3天', open: false, days: [] },
  { month: '2022年07月', total: '2天', open: false, days: [] },
  { month: '2022年06月', total: '0天', open: false, days: [] },
  {
    month: '2022年05月',
    total: '1天',
    open: true,
    days: [
      { date: '05-01', value: '缺报' },
      { date: '05-02', value: '缺报' },
      { date: '05-03', value: '缺报' }
    ]
  }
]

Page({
  data: {
    statusBarHeight: getApp().globalData.statusBarHeight,
    activeType: 'report',
    reportMonths,
    missMonths,
    currentMonths: reportMonths
  },
  onLoad(options) {
    const activeType = options.type === 'miss' ? 'miss' : 'report'
    this.setData({
      activeType,
      currentMonths: activeType === 'miss' ? this.data.missMonths : this.data.reportMonths
    })
  },
  switchType(event) {
    const activeType = event.currentTarget.dataset.type
    this.setData({
      activeType,
      currentMonths: activeType === 'miss' ? this.data.missMonths : this.data.reportMonths
    })
  },
  toggleMonth(event) {
    const index = Number(event.currentTarget.dataset.index)
    const currentMonths = this.data.currentMonths.map((item, itemIndex) => ({
      ...item,
      open: itemIndex === index ? !item.open : item.open
    }))
    this.setData({ currentMonths })
    if (this.data.activeType === 'miss') {
      this.setData({ missMonths: currentMonths })
    } else {
      this.setData({ reportMonths: currentMonths })
    }
  },
  openDay() {
    wx.showToast({ title: '记录详情', icon: 'none' })
  },
  goBack() {
    const pages = getCurrentPages()
    if (pages.length > 1) {
      wx.navigateBack()
    } else {
      wx.redirectTo({ url: '/pages/detail/detail' })
    }
  }
})
