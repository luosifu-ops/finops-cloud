const app = getApp()
const TABS = [
  { key: 'purchases', label: '采购', ep: '/hr/purchases/', rows: [{ k: 'applicant_name', t: 'title' }, { k: 'item_name', label: '物品', t: 'sub' }, { k: 'spec', label: '规格', t: 'sub' }, { k: 'quantity', label: '数量', t: 'sub' }, { k: 'amount', label: '金额', t: 'sub' }, { k: 'purpose', label: '用途', t: 'sub' }, { k: 'status_name', t: 'tag', codeKey: 'status' }] },
  { key: 'seals', label: '用印', ep: '/hr/seals/', rows: [{ k: 'applicant_name', t: 'title' }, { k: 'type_name', label: '印章', t: 'sub' }, { k: 'doc_name', label: '文件', t: 'sub' }, { k: 'reason', label: '事由', t: 'sub' }, { k: 'use_date', label: '用印日', t: 'sub', date: True }, { k: 'status_name', t: 'tag', codeKey: 'status' }] }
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
  data: { tab: 'purchases', tabs: TABS.map(t => ({ key: t.key, label: t.label })), list: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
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
