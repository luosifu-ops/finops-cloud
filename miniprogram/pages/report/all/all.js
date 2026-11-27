const app = getApp()
const TABS = {
  daily: { label: '日报', ep: '/reports/daily-reports/', rows: [{ k: 'user_name', t: 'title' }, { k: 'department_name', label: '部门', t: 'sub' }, { k: 'date', label: '日期', t: 'sub', date: True }, { k: 'today_done', label: '今日完成', t: 'sub' }, { k: 'problems', label: '问题', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] },
  weekly: { label: '周报', ep: '/reports/weekly-reports/', rows: [{ k: 'user_name', t: 'title' }, { k: 'department_name', label: '部门', t: 'sub' }, { k: 'start_date', label: '周期', t: 'sub', date: True }, { k: 'summary', label: '总结', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] },
  monthly: { label: '月报', ep: '/reports/monthly-reports/', rows: [{ k: 'user_name', t: 'title' }, { k: 'department_name', label: '部门', t: 'sub' }, { k: 'month', label: '月份', t: 'sub' }, { k: 'summary', label: '总结', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] }
}
function build(raw, rows) {
  const item = { id: raw.id, title: '', subs: [], tag: '', tagCls: 'tag' }
  rows.forEach(r => {
    let v = raw[r.k]
    if (v === null || v === undefined) v = ''
    v = String(v)
    if (r.t === 'title') item.title = v || ('#' + raw.id)
    else if (r.t === 'tag') { item.tag = v; item.tagCls = 'tag' }
    else if (v) item.subs.push({ label: r.label, value: r.date ? v.slice(0, 10) : (v.length > 60 ? v.slice(0, 60) + '…' : v) })
  })
  if (!item.title) item.title = '#' + raw.id
  return item
}
Page({
  data: { tab: 'daily', tabs: Object.keys(TABS).map(k => ({ key: k, label: TABS[k].label })), list: [], error: '', meta: '' },
  onLoad(q) { if (q && q.type && TABS[q.type]) this.setData({ tab: q.type }) },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  pick(e) { this.setData({ tab: e.currentTarget.dataset.k }, () => this.load()) },
  load(done) {
    const t = TABS[this.data.tab]
    this.setData({ error: '', meta: '请求中…' })
    app.request(t.ep + '?page_size=100')
      .then(r => { const { list } = app.parseList(r); this.setData({ list: list.map(x => build(x, t.rows)), meta: '✅ ' + t.label + ' ' + list.length + ' 条' }) })
      .catch(err => this.setData({ list: [], error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
