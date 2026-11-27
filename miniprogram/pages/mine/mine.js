const app = getApp()

const ROLE_MAP = { BOSS: '老板', MANAGER: '经理', HR: '人事', LEADER: '主管', STAFF: '员工' }
const ALL_GROUPS = [
  { title: '经营驾驶舱', items: [
    { label: '经营看板', icon: '📊', color: 'var(--g-purple)', url: '/pages/dashboard/dashboard' },
    { label: 'AI 经营助手', icon: '🤖', color: 'var(--g-blue)', url: '/pages/dashboard/aiChat/aiChat' },
    { label: '业绩核算', icon: '📈', color: 'var(--g-blue)', url: '/pages/dashboard/performance', perm: 'leader' },
    { label: '数据权限墙', icon: '🔐', color: 'var(--g-red)', url: '/pages/system/datawall', perm: 'boss' },
    { label: '关于我们', icon: '🏢', color: 'var(--g-green)', url: '/pages/dashboard/about', public: true }
  ]},
  { title: '入职与成长', items: [
    { label: '入职培训', icon: '🎓', color: 'var(--g-purple)', url: '/pages/onboarding/index' },
    { label: '视频学习', icon: '🎬', color: 'var(--g-blue)', url: '/pages/training/videos' },
    { label: '知识库管理', icon: '📚', color: 'var(--g-red)', url: '/pages/onboarding/kmanage', perm: 'boss' }
  ]},
  { title: '增长中心', items: [
    { label: '线索公海', icon: '🌊', color: 'var(--g-blue)', url: '/pages/growth/pool' },
    { label: '我的线索', icon: '🎯', color: 'var(--g-blue)', url: '/pages/growth/lead' },
    { label: '线索工作台', icon: '🧲', color: 'var(--g-blue)', url: '/pages/growth/leadentry' },
    { label: '渠道管理', icon: '🛠️', color: 'var(--g-red)', url: '/pages/growth/channels', perm: 'boss' },
    { label: '角色分配', icon: '👥', color: 'var(--g-red)', url: '/pages/growth/roles', perm: 'boss' },
    { label: '投放记录', icon: '💹', color: 'var(--g-orange)', url: '/pages/growth/stats' },
    { label: '合同名录', icon: '📑', color: 'var(--g-purple)', url: '/pages/contracts/records' }
  ]},
  { title: '运营部', items: [
    { label: '运营投放', icon: '📈', color: 'var(--g-orange)', url: '/pages/ops/index' },
    { label: '数据录入', icon: '🖊️', color: 'var(--g-orange)', url: '/pages/ops/input' },
    { label: '已承接线索', icon: '✅', color: 'var(--g-green)', url: '/pages/ops/closing' },
    { label: '预算管理', icon: '💰', color: 'var(--g-green)', url: '/pages/ops/budget' },
    { label: '平台对比', icon: '⚖️', color: 'var(--g-blue)', url: '/pages/ops/compare' },
    { label: '转化漏斗', icon: '⏬', color: 'var(--g-pink)', url: '/pages/ops/funnel' },
    { label: '内容运营', icon: '🖼️', color: 'var(--g-purple)', url: '/pages/ops/content' },
    { label: '主播管理', icon: '🎤', color: 'var(--g-pink)', url: '/pages/ops/anchors' },
    { label: '对标搜索', icon: '🔎', color: 'var(--g-blue)', url: '/pages/ops/benchmark' }
  ]},
  { title: '电销部', items: [
    { label: '电销线索', icon: '📞', color: 'var(--g-orange)', url: '/pages/sales/list' },
    { label: '获客工具', icon: '🧰', color: 'var(--g-blue)', url: '/pages/sales/tools' },
    { label: '客户管理', icon: '🏢', color: 'var(--g-blue)', url: '/pages/sales/customers' },
    { label: '客户跟进', icon: '🔗', color: 'var(--g-green)', url: '/pages/sales/followup' },
    { label: '合同订单', icon: '📑', color: 'var(--g-purple)', url: '/pages/sales/contracts' },
    { label: '续费预警', icon: '⏰', color: 'var(--g-red)', url: '/pages/sales/renewal' },
    { label: '业绩排行', icon: '🏆', color: 'var(--g-gold)', url: '/pages/sales/performance' }
  ]},
  { title: '会计部', items: [
    { label: '会计做账', icon: '🧮', color: 'var(--g-red)', url: '/pages/accounting/index' },
    { label: '代账客户', icon: '🏬', color: 'var(--g-blue)', url: '/pages/accounting/clients' },
    { label: '服务费收款', icon: '💵', color: 'var(--g-green)', url: '/pages/accounting/payments' },
    { label: '到期提醒', icon: '⏰', color: 'var(--g-orange)', url: '/pages/accounting/reminders' },
    { label: '纳税申报', icon: '🧾', color: 'var(--g-orange)', url: '/pages/accounting/declarations' },
    { label: '工商事项', icon: '📋', color: 'var(--g-blue)', url: '/pages/accounting/business' },
    { label: '云账房', icon: '☁️', color: 'var(--g-purple)', url: '/pages/accounting/yunzhangfang' }
  ]},
  { title: '外勤与增值', items: [
    { label: '外勤任务', icon: '🚗', color: 'var(--g-orange)', url: '/pages/growth/fieldtask' },
    { label: '增值业务', icon: '💎', color: 'var(--g-purple)', url: '/pages/growth/valueadded' }
  ]},
  { title: '行政人事', items: [
    { label: '审批发起', icon: '📝', color: 'var(--g-orange)', url: '/pages/hr/apply' },
    { label: '审批中心', icon: '✅', color: 'var(--g-green)', url: '/pages/approval/list' },
    { label: '考勤打卡', icon: '🕐', color: 'var(--g-green)', url: '/pages/hr/attendance' },
    { label: '我的请假', icon: '🌴', color: 'var(--g-orange)', url: '/pages/hr/leave' },
    { label: '报销申请', icon: '🧾', color: 'var(--g-purple)', url: '/pages/hr/expense' },
    { label: '我的工资条', icon: '💰', color: 'var(--g-green)', url: '/pages/salary/salary' },
    { label: '劳动合同', icon: '📄', color: 'var(--g-purple)', url: '/pages/hr/contract' },
    { label: '组织架构', icon: '🌳', color: 'var(--g-blue)', url: '/pages/hr/orgtree' },
    { label: '岗位职级库', icon: '🎖️', color: 'var(--g-blue)', url: '/pages/hr/joblevels' },
    { label: '外部联系人', icon: '📇', color: 'var(--g-blue)', url: '/pages/hr/externalcontacts' },
    { label: '员工档案', icon: '🗂️', color: 'var(--g-blue)', url: '/pages/hr/archive' },
    { label: '证件附件', icon: '📎', color: 'var(--g-blue)', url: '/pages/hr/attachments' },
    { label: '变更日志', icon: '📜', color: 'var(--g-gray)', url: '/pages/hr/changelogs' },
    { label: '考勤组排班', icon: '⏱️', color: 'var(--g-blue)', url: '/pages/hr/attendanceextra' },
    { label: '采购用印', icon: '🛒', color: 'var(--g-orange)', url: '/pages/hr/purchaseseal' },
    { label: '绩效考核', icon: '🏅', color: 'var(--g-gold)', url: '/pages/hr/performance' },
    { label: '入转调离', icon: '🔄', color: 'var(--g-purple)', url: '/pages/hr/lifecycle' },
    { label: '入职申请', icon: '🧑‍💼', color: 'var(--g-blue)', url: '/pages/hr/apply' },
    { label: '入职审核', icon: '🖊️', color: 'var(--g-red)', url: '/pages/hr/entryreview', perm: 'boss' },
    { label: '员工管理', icon: '👤', color: 'var(--g-red)', url: '/pages/hr/employees', perm: 'boss' },
    { label: '部门与小组', icon: '🏢', color: 'var(--g-red)', url: '/pages/hr/departments', perm: 'boss' },
    { label: '薪酬核算', icon: '🧮', color: 'var(--g-red)', url: '/pages/hr/salaryadmin', perm: 'leader' },
    { label: '提成规则', icon: '⚙️', color: 'var(--g-red)', url: '/pages/hr/commissionrules' },
    { label: '钉钉同步', icon: '🔗', color: 'var(--g-blue)', url: '/pages/hr/dingtalk', perm: 'boss' },
    { label: '权限管控', icon: '🔐', color: 'var(--g-red)', url: '/pages/hr/permission', perm: 'boss' }
  ]},
  { title: '工作汇报', items: [
    { label: '我的汇报', icon: '📝', color: 'var(--g-green)', url: '/pages/report/report' },
    { label: '全员汇报', icon: '📋', color: 'var(--g-blue)', url: '/pages/report/all' },
    { label: '专项复盘', icon: '🔁', color: 'var(--g-purple)', url: '/pages/report/review' },
    { label: '团队汇报', icon: '👥', color: 'var(--g-green)', url: '/pages/report/team', perm: 'leader' }
  ]},
  { title: '通知与对外', items: [
    { label: '公告通知', icon: '📢', color: 'var(--g-red)', url: '/pages/notices/notices' },
    { label: '企业通讯录', icon: '📇', color: 'var(--g-blue)', url: '/pages/directory/directory' },
    { label: '企业查询', icon: '🔍', color: 'var(--g-blue)', url: '/pages/enterprise/enterprise' },
    { label: '会员套餐', icon: '👑', color: 'var(--g-gold)', url: '/pages/membership/plans' },
    { label: '订阅购买', icon: '🛒', color: 'var(--g-gold)', url: '/pages/membership/subscribe' },
    { label: '会员管理', icon: '🛡️', color: 'var(--g-red)', url: '/pages/membership/members', perm: 'boss' },
    { label: '招商中心', icon: '🤝', color: 'var(--g-pink)', url: '/pages/investment/index' },
    { label: '合作咨询', icon: '💬', color: 'var(--g-pink)', url: '/pages/investment/inquiry' }
  ]},
  { title: '系统管理', items: [
    { label: '个人中心', icon: '⚙️', color: 'var(--g-blue)', url: '/pages/system/profile' },
    { label: '操作日志', icon: '📜', color: 'var(--g-red)', url: '/pages/system/oplogs', perm: 'boss' },
    { label: '数据储存', icon: '💾', color: 'var(--g-purple)', url: '/pages/system/storage', perm: 'leader' },
    { label: '云资源对接', icon: '☁️', color: 'var(--g-blue)', url: '/pages/system/integration', perm: 'leader' },
    { label: '第三方API', icon: '🔑', color: 'var(--g-red)', url: '/pages/system/thirdpartyapi', perm: 'boss' }
  ]}
]


Page({
  data: {
    user: {},
    roleName: '',
    approvalCount: 0,
    groups: ALL_GROUPS
  },

  onShow() { this.load() },
  onPullDownRefresh() { this.load(() => wx.stopPullDownRefresh()) },

  load(done) {
    const user = wx.getStorageSync('user') || {}
    const isBoss = !!(user.is_superuser || user.role === 'BOSS' || user.role === 'HR')
    const isLeader = isBoss || user.role === 'MANAGER' || user.role === 'LEADER'
    const groups = ALL_GROUPS
      .map(g => ({ ...g, items: g.items.filter(it => it.public || !it.perm || (it.perm === 'leader' ? isLeader : isBoss)) }))
      .filter(g => g.items.length)
    this.setData({
      user,
      roleName: ROLE_MAP[user.role] || (user.is_superuser ? '超级管理员' : '员工'),
      groups
    })
    app.request('/hr/approvals/todo/')
      .then(d => {
        const list = (d && d.data) ? d.data : (Array.isArray(d) ? d : [])
        this.setData({ approvalCount: list.length })
      })
      .catch(() => {})
      .then(() => done && done())
  },

  go(e) {
    const url = e.currentTarget.dataset.url
    if (url.indexOf('/pages/approval') === 0 || url.indexOf('/pages/onboarding') === 0 ||
        url.indexOf('/pages/sales') === 0 || url.indexOf('/pages/accounting') === 0 ||
        url.indexOf('/pages/ops') === 0 || url.indexOf('/pages/salary') === 0 ||
        url.indexOf('/pages/contacts') === 0 || url.indexOf('/pages/hr') === 0 ||
        url.indexOf('/pages/growth') === 0 || url.indexOf('/pages/notices') === 0 ||
        url.indexOf('/pages/dashboard') === 0 || url.indexOf('/pages/enterprise') === 0 ||
        url.indexOf('/pages/membership') === 0 || url.indexOf('/pages/investment') === 0 ||
        url.indexOf('/pages/report') === 0 || url.indexOf('/pages/directory') === 0 || url.indexOf('/pages/contracts') === 0 ||
        url.indexOf('/pages/system') === 0 || url.indexOf('/pages/training') === 0) {
      wx.navigateTo({ url })
    } else {
      wx.switchTab({ url })
    }
  },

  logout() {
    wx.showModal({
      title: '确认退出', content: '退出后需重新登录', confirmColor: '#FF5C8A',
      success: (r) => {
        if (r.confirm) {
          app.logout()
          wx.reLaunch({ url: '/pages/login/login' })
        }
      }
    })
  }
})
