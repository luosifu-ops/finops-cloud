// 通用列表页工厂：配置驱动的 CRUD 列表页
// 用法（页面 js）：
//   const { createListPage } = require('../../common/genlist')
//   createListPage({
//     title: '代账客户',
//     endpoint: '/accounting/clients/',
//     rows: [{ k: 'name', t: 'title' }, { k: 'industry', label: '行业', t: 'sub' }, ...],
//     tagMap: { ACTIVE: 'tag-green' },
//     tabs: [{ label: '全部', value: '' }, { label: '启用', value: 'on', qs: 'is_active=true' }],
//     search: { param: 'search', placeholder: '搜索客户' },
//     emptyText: '暂无数据',
//     extraQuery: () => 'dept=SALES',
//     transform: (raw) => raw   // 可选：请求结果预处理
//   })
const app = getApp()

function fmt(v, r) {
  if (v === null || v === undefined) return ''
  if (r && r.money) {
    const n = Number(v)
    if (!isNaN(n)) return '¥' + n.toFixed(2).replace(/\.00$/, '')
    return String(v)
  }
  if (r && r.date && typeof v === 'string') return v.slice(0, 10)
  if (typeof v === 'boolean') return v ? '是' : '否'
  if (Array.isArray(v)) return v.join('、')
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

function buildItem(raw, rows, tagMap) {
  const item = { id: raw.id, title: '', subs: [], tag: '', tagCls: '', right: '', raw }
  rows.forEach(r => {
    const v = fmt(raw[r.k], r)
    if (r.t === 'title') item.title = v || ('#' + raw.id)
    else if (r.t === 'tag') {
      item.tag = v
      const code = r.codeKey ? String(raw[r.codeKey]) : String(raw[r.k])
      item.tagCls = (tagMap && (tagMap[code] || tagMap[v])) || 'tag'
    }
    else if (r.t === 'right') item.right = (r.label ? r.label + '：' : '') + v
    else if (v !== '') item.subs.push({ label: r.label || '', value: v })
  })
  if (!item.title) item.title = '#' + raw.id
  return item
}

function createListPage(cfg) {
  const rows = cfg.rows || []
  const tagMap = cfg.tagMap || {}
  const tabs = cfg.tabs || []
  const search = cfg.search || null

  Page({
    data: { tab: '', list: [], tabs, search, kw: '', emptyText: cfg.emptyText || '暂无数据', error: '', meta: '', loading: false, addForm: cfg.addForm || '', canAdd: !!cfg.addForm },

    onLoad(q) {
      if (q && cfg.fromQuery) cfg.fromQuery(this, q)
      this.load()
    },
    onShow() { this.load() },
    onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },

    filter(e) { this.setData({ tab: e.currentTarget.dataset.v }, () => this.load()) },
    onSearch(e) { this.setData({ kw: e.detail.value }, () => this.load()) },
    onSearchConfirm(e) { this.setData({ kw: e.detail.value }, () => this.load()) },

    tapItem(e) {
      const raw = this.data.list.find(x => x.id === e.currentTarget.dataset.id)
      if (!raw) return
      if (cfg.formPage) { wx.navigateTo({ url: cfg.formPage + '?id=' + raw.id }); return }
      if (cfg.onItemTap && raw) cfg.onItemTap(this, raw.raw)
    },

    goAdd() {
      if (cfg.addForm) wx.navigateTo({ url: cfg.addForm })
    },

    load(done) {
      this.setData({ error: '', loading: true, meta: '请求中…' })
      let url = cfg.endpoint + (cfg.endpoint.indexOf('?') >= 0 ? '&' : '?') + 'page_size=100'
      if (this.data.tab && tabs.length) {
        const t = tabs.find(x => x.value === this.data.tab)
        if (t && t.qs) url += '&' + t.qs
      }
      if (this.data.kw && search) url += '&' + search.param + '=' + encodeURIComponent(this.data.kw)
      if (cfg.extraQuery) url += '&' + cfg.extraQuery(this)
      app.request(url)
        .then(r => {
          const data = cfg.transform ? cfg.transform(r) : r
          const { list } = app.parseList(data)
          this.setData({
            list: list.map(x => buildItem(x, rows, tagMap)),
            meta: '✅ 接口 ' + ((app._diag && app._diag.status) || '') + ' · 取到 ' + list.length + ' 条',
            loading: false
          })
        })
        .catch(err => {
          this.setData({
            list: [],
            error: (err && err.message) ? String(err.message) : '加载失败',
            meta: '❌ 失败',
            loading: false
          })
        })
        .then(() => done && done())
    }
  })
}

module.exports = { createListPage, fmt, buildItem }
