const { createFormPage } = require('../../../common/genform')

createFormPage({
  title: '内容',
  endpoint: '/ops/content-posts/',
  fields: [{"k": "platform", "label": "平台", "type": "picker", "required": true, "options": [{"label": "小红书", "value": "XIAOHONGSHU"}, {"label": "抖音", "value": "DOUYIN"}, {"label": "快手", "value": "KUAISHOU"}, {"label": "公众号", "value": "WECHAT"}, {"label": "视频号", "value": "VIDEO_ACCOUNT"}, {"label": "百度", "value": "BAIDU"}]}, {"k": "kind", "label": "形式", "type": "picker", "options": [{"label": "图文笔记", "value": "NOTE"}, {"label": "短视频", "value": "VIDEO"}, {"label": "长文", "value": "ARTICLE"}, {"label": "直播", "value": "LIVE"}]}, {"k": "title", "label": "标题", "type": "text", "required": true}, {"k": "topic", "label": "话题", "type": "text"}, {"k": "author", "label": "作者", "type": "dict", "optionApi": "/accounts/users/?page_size=200", "optionLabel": "display_name"}, {"k": "publish_at", "label": "发布时间", "type": "date"}, {"k": "script", "label": "脚本/文案", "type": "textarea"}, {"k": "status", "label": "状态", "type": "picker", "options": [{"label": "选题中", "value": "IDEA"}, {"label": "制作中", "value": "PRODUCING"}, {"label": "已发布", "value": "PUBLISHED"}, {"label": "已下架", "value": "OFFLINE"}]}]
})
