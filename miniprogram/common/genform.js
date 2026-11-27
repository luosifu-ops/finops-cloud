// 通用表单页工厂：配置驱动的新增/编辑表单
// 用法（表单页 js）：
//   const { createFormPage } = require('../../../common/genform')
//   createFormPage({
//     title: '新增渠道',            // 标题（mode=edit 时自动改为「编辑」）
//     endpoint: '/growth/channels/',  // POST 创建；PATCH 时拼 {id}/
//     fields: [
//       { k: 'name', label: '渠道名称', type: 'text', required: true },
//       { k: 'sort', label: '排序', type: 'number' },
//       { k: 'description', label: '说明', type: 'textarea' },
//       { k: 'date', label: '日期', type: 'date' },
//       { k: 'status', label: '状态', type: 'picker',
//         options: [{ label: '启用', value: true }] },           // 静态选项
//       { k: 'platform', label: '平台', type: 'dict',
//         optionApi: '/ops/platforms/?page_size=100',            // 异步字典
//         optionLabel: 'name' },
//       { k: 'user', label: '员工', type: 'dict',
//         optionApi: '/accounts/users/?page_size=200', optionLabel: 'display_name' }
//     ],
//     fixed: { dept: 'SALES' },      // 固定提交字段
//     editIdParam: 'id'              // query 里有 id 时进入编辑模式
//   })
const app = getApp()

function normalizeOptions(opts, labelKey) {
  if (!opts) return []
  return opts.map(o => {
    if (typeof o === 'string') return { label: o, value: o }
    return { label: String(o[labelKey] || o.name || o.label || o.value), value: o.id !== undefined ? o.id : (o.value !== undefined ? o.value : o) }
  })
}

function createFormPage(cfg) {
  Page({
    data: {
      title: cfg.title || '新增',
      mode: 'create',
      editId: '',
      fields: [],
      submitting: false
    },

    onLoad(q) {
      const editId = (q && q.id) ? String(q.id) : ''
      const mode = editId ? 'edit' : 'create'
      const fields = (cfg.fields || []).map(f => ({
        ...f,
        options: f.type === 'picker' ? normalizeOptions(f.options, f.optionLabel) : [],
        dictLoading: f.type === 'dict' ? true : false,
        pickerIndex: -1,
        value: ''
      }))
      this.setData({ mode, editId, title: (mode === 'edit' ? '编辑' : '新增') + (cfg.title || ''), fields: fields })
      this._cfg = cfg
      this._loadDicts()
      if (editId) this._loadDetail(editId)
    },

    _loadDicts() {
      this.data.fields.forEach((f, idx) => {
        if (f.type !== 'dict' || !f.optionApi) return
        app.request(f.optionApi)
          .then(r => {
            const { list } = app.parseList(r)
            const opts = normalizeOptions(list, f.optionLabel)
            this.setData({ ['fields[' + idx + '].options']: opts, ['fields[' + idx + '].dictLoading']: false })
          })
          .catch(() => this.setData({ ['fields[' + idx + '].dictLoading']: false }))
      })
    },

    _loadDetail(id) {
      app.request(this._cfg.endpoint + id + '/')
        .then(r => {
          const d = (r && (r.id !== undefined)) ? r : ((r && r.data && r.data.id !== undefined) ? r.data : {})
          const fields = this.data.fields.map((f, idx) => {
            let v = d[f.k]
            if (v === null || v === undefined) v = ''
            const item = { ...f, value: String(v) }
            if ((f.type === 'picker' || f.type === 'dict') && f.options) {
              const i = f.options.findIndex(o => String(o.value) === String(v))
              item.pickerIndex = i
            }
            return item
          })
          this.setData({ fields })
        })
        .catch(err => wx.showToast({ title: (err && err.message) || '加载原数据失败', icon: 'none' }))
    },

    onInput(e) {
      const idx = Number(e.currentTarget.dataset.idx)
      this.setData({ ['fields[' + idx + '].value']: e.detail.value })
    },
    onDate(e) {
      const idx = Number(e.currentTarget.dataset.idx)
      this.setData({ ['fields[' + idx + '].value']: e.detail.value })
    },
    onPicker(e) {
      const idx = Number(e.currentTarget.dataset.idx)
      this.setData({
        ['fields[' + idx + '].pickerIndex']: Number(e.detail.value),
        ['fields[' + idx + '].value']: String(this.data.fields[idx].options[Number(e.detail.value)].value)
      })
    },

    submit() {
      const payload = { ...(this._cfg.fixed || {}) }
      let missing = ''
      this.data.fields.forEach(f => {
        let v = (f.value || '').trim()
        if (f.required && !v && !missing) missing = f.label
        if (v === '') return
        if (f.type === 'number') v = Number(v)
        else if (f.type === 'picker' && typeof f.options[0] !== 'undefined') {
          const opt = f.options.find(o => String(o.value) === v)
          if (opt && typeof opt.value === 'boolean') v = opt.value
        }
        payload[f.k] = v
      })
      if (missing) { wx.showToast({ title: '请填写' + missing, icon: 'none' }); return }

      this.setData({ submitting: true })
      const c = this._cfg
      const url = this.data.mode === 'edit' ? c.endpoint + this.data.editId + '/' : c.endpoint
      const method = this.data.mode === 'edit' ? 'PATCH' : 'POST'
      app.request(url, method, payload)
        .then(() => {
          wx.showToast({ title: this.data.mode === 'edit' ? '已保存' : '已创建', icon: 'success' })
          setTimeout(() => wx.navigateBack(), 600)
        })
        .catch(() => {})
        .then(() => this.setData({ submitting: false }))
    }
  })
}

module.exports = { createFormPage }
