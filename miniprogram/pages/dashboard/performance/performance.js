const app = getApp()
Page({
  data: { month: '', perf: {}, trend: [], error: '', meta: '' },
  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },
  load(done) {
    this.setData({ error: '', meta: '请求中…' })
    const now = new Date()
    const month = this.data.month || (now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'))
    app.request('/dashboard/company-performance/?month=' + month)
      .then(r => { const d = (r && r.month) ? r : ((r && r.data && r.data.month) ? r.data : {}); this.setData({ perf: d, meta: '✅ ' + month }) })
      .catch(err => this.setData({ error: (err && err.message) || '加载失败', meta: '❌ 失败' }))
    app.request('/dashboard/trend/?months=6')
      .then(r => { const d = Array.isArray(r) ? r : ((r && r.data) || []); this.setData({ trend: d }, () => this.drawTrend(d)) })
      .catch(() => this.setData({ trend: [] }))
      .then(() => done && done())
  },

  // canvas 2d 折线图：签约金额趋势
  drawTrend(data) {
    if (!data || !data.length) return
    const query = wx.createSelectorQuery()
    query.select('#trendCanvas').fields({ node: true, size: true }).exec((res) => {
      if (!res || !res[0] || !res[0].node) return
      const canvas = res[0].node
      const ctx = canvas.getContext('2d')
      const dpr = wx.getSystemInfoSync().pixelRatio || 2
      canvas.width = res[0].width * dpr
      canvas.height = res[0].height * dpr
      ctx.scale(dpr, dpr)
      const W = res[0].width, H = res[0].height
      const pad = { l: 50, r: 16, t: 20, b: 30 }
      const vals = data.map(x => Number(x.amount || 0))
      const max = Math.max(1, ...vals)
      const stepX = (W - pad.l - pad.r) / Math.max(1, data.length - 1)
      const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b)

      ctx.clearRect(0, 0, W, H)
      // 网格线 + 刻度
      ctx.strokeStyle = '#EEF0F6'
      ctx.fillStyle = '#8A8FA3'
      ctx.font = '10px sans-serif'
      for (let i = 0; i <= 3; i++) {
        const v = max * i / 3
        const yy = y(v)
        ctx.beginPath(); ctx.moveTo(pad.l, yy); ctx.lineTo(W - pad.r, yy); ctx.stroke()
        ctx.fillText(String(Math.round(v)), 8, yy + 3)
      }
      // 折线
      ctx.strokeStyle = '#FF5C8A'
      ctx.lineWidth = 2
      ctx.beginPath()
      data.forEach((d, i) => {
        const px = pad.l + i * stepX, py = y(Number(d.amount || 0))
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py)
      })
      ctx.stroke()
      // 数据点 + 标签
      data.forEach((d, i) => {
        const px = pad.l + i * stepX, py = y(Number(d.amount || 0))
        ctx.fillStyle = '#FF5C8A'
        ctx.beginPath(); ctx.arc(px, py, 3, 0, 2 * Math.PI); ctx.fill()
        ctx.fillStyle = '#8A8FA3'
        ctx.fillText((d.month || '').slice(2), px - 14, H - 10)
      })
    })
  }
})
