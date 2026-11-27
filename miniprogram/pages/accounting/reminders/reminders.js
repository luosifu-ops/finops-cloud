const app = getApp()
const GROUPS = [
  { key: 'decl_overdue', label: '纳税申报 · 已逾期' }, { key: 'decl_soon', label: '纳税申报 · 即将到期' },
  { key: 'task_overdue', label: '做账任务 · 已逾期' }, { key: 'task_soon', label: '做账任务 · 即将到期' },
  { key: 'report_overdue', label: '工商年报 · 已逾期' }, { key: 'report_soon', label: '工商年报 · 即将到期' },
  { key: 'client_expired', label: '代账服务 · 已到期' }, { key: 'client_soon', label: '代账服务 · 即将到期' }
]
Page({
  data: { groups: [], counts: {}, error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    app.request('/accounting/reminders/')
      .then(d => {
        const data = (d && d.counts) ? d : ((d && d.data && d.data.counts) ? d.data : {})
        const groups = GROUPS.map(g => ({ key: g.key, label: g.label, items: data[g.key] || [] })).filter(g => g.items.length)
        this.setData({ groups, counts: data.counts || {}, meta: '✅ 提醒共 ' + Object.values(data.counts || {}).reduce((a, b) => a + b, 0) + ' 项' })
      })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
