const app = getApp()
const DEPTS = [ { code: 'SALES', name: '电销部' }, { code: 'ACCOUNT', name: '会计部' }, { code: 'OPS', name: '运营部' } ]
Page({
  data: { depts: DEPTS, code: 'SALES', d: null, members: [], error: '', meta: '' },
  onLoad(q) { if (q && q.code) this.setData({ code: q.code }) },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  pick(e) { this.setData({ code: e.currentTarget.dataset.c }, () => this.load()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/dashboard/department/' + this.data.code + '/')
      .then(r => { const d = (r && r.department) ? r : ((r && r.data && r.data.department) ? r.data : {}); this.setData({ d: d, meta: '✅ ' + (d.department || '') + ' ' + (d.month || '') }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败', d: null }))
      .then(() => done && done())
    app.request('/dashboard/department/' + this.data.code + '/members/')
      .then(r => { const { list } = app.parseList(r); this.setData({ members: list.slice(0, 50) }) })
      .catch(() => this.setData({ members: [] }))
  }
})
