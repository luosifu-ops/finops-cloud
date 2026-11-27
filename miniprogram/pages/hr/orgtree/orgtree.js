const app = getApp()
Page({
  data: { list: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/accounts/departments/?page_size=200')
      .then(r => {
        const { list } = app.parseList(r)
        const byParent = {}
        list.forEach(d => { const p = d.parent || 0; (byParent[p] = byParent[p] || []).push(d) })
        const flat = []
        const walk = (pid, depth) => { (byParent[pid] || []).forEach(d => { flat.push({ ...d, depth }); walk(d.id, depth + 1) }) }
        walk(0, 0)
        list.filter(d => !byParent[d.id]).forEach(() => {})
        this.setData({ list: flat.length ? flat : list.map(d => ({ ...d, depth: 0 })), meta: '✅ 部门 ' + flat.length + ' 个' })
      })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
