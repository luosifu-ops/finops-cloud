const app = getApp()

Page({
  data: { src: '', title: '视频学习' },

  onLoad(q) {
    this.setData({
      src: q && q.src ? decodeURIComponent(q.src) : '',
      title: q && q.title ? decodeURIComponent(q.title) : '视频学习'
    })
    if (this.data.title) wx.setNavigationBarTitle({ title: this.data.title })
  },

  onError() {
    wx.showToast({ title: '视频加载失败，请稍后重试', icon: 'none' })
  }
})
