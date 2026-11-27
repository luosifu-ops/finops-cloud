const app = getApp()

Page({
  data: { messages: [], input: '', loading: false },
  _scrollTo: '',

  onPullDownRefresh() { wx.stopPullDownRefresh() },

  onInput(e) { this.setData({ input: e.detail.value }) },

  send() {
    const q = (this.data.input || '').trim()
    if (!q || this.data.loading) return
    const msgs = this.data.messages.concat([
      { role: 'user', text: q },
      { role: 'ai', text: '思考中…' }
    ])
    this.setData({ messages: msgs, input: '', loading: true }, () => this._scroll())
    app.request('/dashboard/ai/chat/', 'POST', { message: q })
      .then(r => {
        const answer = (r && (r.answer || r.reply || r.content)) ? (r.answer || r.reply || r.content) : (typeof r === 'string' ? r : JSON.stringify(r))
        const m = this.data.messages.slice()
        m[m.length - 1] = { role: 'ai', text: String(answer) }
        this.setData({ messages: m }, () => this._scroll())
      })
      .catch(err => {
        const m = this.data.messages.slice()
        m[m.length - 1] = { role: 'ai', text: '❌ ' + ((err && err.message) || '请求失败，请稍后重试') }
        this.setData({ messages: m }, () => this._scroll())
      })
      .then(() => this.setData({ loading: false }))
  },

  _scroll() {
    this.setData({ _scrollTo: 'msg-' + this.data.messages.length })
  }
})
