const app = getApp()

const FILE_TYPES = [
  { key: 'SCAN', label: '合同扫描件' },
  { key: 'RECEIPT', label: '收款截图' },
  { key: 'PDF', label: 'PDF电子合同' }
]

Page({
  data: { id: '', d: null, files: [], error: '', uploading: false },

  onLoad(q) { this.setData({ id: q.id || '' }) },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },

  load(done) {
    this.setData({ error: '' })
    app.request('/contracts/records/' + this.data.id + '/')
      .then(r => {
        const d = (r && r.id !== undefined) ? r : ((r && r.data && r.data.id !== undefined) ? r.data : {})
        this.setData({ d, files: d.files || [] })
      })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败' }))
      .then(() => done && done())
  },

  pickFile() {
    const that = this
    const fts = FILE_TYPES
    wx.showActionSheet({
      itemList: fts.map(f => f.label),
      success(rt) {
        const ft = fts[rt.tapIndex]
        wx.chooseMessageFile({
          count: 1, type: 'file',
          success(res) {
            const f = res.tempFiles && res.tempFiles[0]
            if (f) that.upload(f.path, ft.key)
          },
          fail() {
            // 回退：选图片
            wx.chooseMedia({
              count: 1, mediaType: ['image'],
              success(mres) {
                const asset = mres.tempFiles && mres.tempFiles[0]
                if (asset) that.upload(asset.tempFilePath, ft.key)
              }
            })
          }
        })
      }
    })
  },

  upload(filePath, fileType) {
    const token = wx.getStorageSync('token') || ''
    this.setData({ uploading: true })
    wx.uploadFile({
      url: app.globalData.baseUrl + '/contracts/records/' + this.data.id + '/upload_file/',
      filePath,
      name: 'file',
      formData: { file_type: fileType },
      header: { 'Authorization': 'Bearer ' + token, 'Cookie': 'finops_access=' + token },
      success: (res) => {
        let body = res.data
        if (typeof body === 'string') { try { body = JSON.parse(body) } catch (e) {} }
        if (body && body.code !== undefined && body.code !== 0) {
          wx.showToast({ title: body.msg || '上传失败', icon: 'none' })
        } else {
          wx.showToast({ title: '上传成功', icon: 'success' })
          this.load()
        }
      },
      fail: () => wx.showToast({ title: '上传失败（网络）', icon: 'none' }),
      complete: () => this.setData({ uploading: false })
    })
  },

  delFile(e) {
    const fid = e.currentTarget.dataset.fid
    const that = this
    wx.showModal({
      title: '删除附件', content: '确认删除该附件？', confirmColor: '#FF5C8A',
      success(r) {
        if (!r.confirm) return
        app.request('/contracts/records/' + that.data.id + '/delete_file/?file_id=' + fid, 'DELETE')
          .then(() => { wx.showToast({ title: '已删除', icon: 'success' }); that.load() })
          .catch(() => {})
      }
    })
  },

  openFile(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    const full = url.indexOf('http') === 0 ? url : (app.globalData.baseUrl.replace('/api', '') + url)
    wx.showLoading({ title: '下载中' })
    wx.downloadFile({
      url: full,
      success(res) {
        wx.hideLoading()
        wx.openDocument({ filePath: res.tempFilePath, showMenu: true, fail: () => wx.showToast({ title: '无法预览该文件', icon: 'none' }) })
      },
      fail() { wx.hideLoading(); wx.showToast({ title: '下载失败', icon: 'none' }) }
    })
  },

  call() { wx.makePhoneCall({ phoneNumber: this.data.d.customer_phone || '' }) }
})
