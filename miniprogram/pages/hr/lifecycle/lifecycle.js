const app = getApp()
const TABS = [
  { key: 'regularizations', label: '转正', ep: '/hr/regularizations/', rows: [{ k: 'user_name', t: 'title' }, { k: 'probation_end', label: '试用期至', t: 'sub', date: True }, { k: 'apply_date', label: '申请日', t: 'sub', date: True }, { k: 'summary', label: '述职', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] },
  { key: 'transfers', label: '调动', ep: '/hr/transfers/', rows: [{ k: 'user_name', t: 'title' }, { k: 'from_department_name', label: '原部门', t: 'sub' }, { k: 'to_department_name', label: '新部门', t: 'sub' }, { k: 'to_position_name', label: '新岗位', t: 'sub' }, { k: 'reason', label: '原因', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] },
  { key: 'resignations', label: '离职', ep: '/hr/resignations/', rows: [{ k: 'user_name', t: 'title' }, { k: 'resign_date', label: '离职日', t: 'sub', date: True }, { k: 'reason_type', label: '类型', t: 'sub' }, { k: 'reason', label: '原因', t: 'sub' }, { k: 'handover_to_name', label: '交接人', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] }
]
function build(raw, rows) {
  const item = { id: raw.id, title: '', subs: [], tag: '', tagCls: 'tag' }
  rows.forEach(r => {
    let v = raw[r.k]
    if (v === null || v === undefined) v = ''
    v = String(v)
    if (r.t === 'title') item.title = v || ('#' + raw.id)
    else if (r.t === 'tag') { item.tag = v; item.tagCls = 'tag' }
    else if (v) item.subs.push({ label: r.label, value: r.date ? v.slice(0, 10) : v })
  })
  if (!item.title) item.title = '#' + raw.id
  return item
}
Page({
  data: { tab: 'regularizations', tabs: TABS.map(t => ({ key: t.key, label: t.label })), list: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  goApply(e) {
    const map = {
      regularization: '/pages/hr/regularizationForm/regularizationForm',
      transfer: '/pages/hr/transferForm/transferForm',
      resign: '/pages/hr/resignForm/resignForm'
    }
    wx.navigateTo({ url: map[e.currentTarget.dataset.t] || map.regularization })
  },

  pick(e) { this.setData({ tab: e.currentTarget.dataset.k }, () => this.load()) },
  load(done) {
    const t = TABS.find(x => x.key === this.data.tab)
    this.setData({ error: '', meta: '请求中…' })
    app.request(t.ep + '?page_size=100')
      .then(r => { const { list } = app.parseList(r); this.setData({ list: list.map(x => build(x, t.rows)), meta: '✅ ' + t.label + ' ' + list.length + ' 条' }) })
      .catch(err => this.setData({ list: [], error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
      .then(() => done && done())
  }
})
