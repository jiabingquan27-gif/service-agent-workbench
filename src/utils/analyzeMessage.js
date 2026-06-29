import { emotionRules, intentRules, roleRules } from '../data/rules'

const riskKeywords = ['平台投诉', '律师', '曝光', '辱骂', '投诉', '举报', '报警']

const includesAny = (message, keywords) => keywords.filter((keyword) => message.includes(keyword))

const getRiskKeywords = (message) => {
  const matches = includesAny(message, riskKeywords)
  if (matches.includes('平台投诉')) {
    return matches.filter((keyword) => keyword !== '投诉')
  }
  return matches
}

const pickIntent = (message, scenario) => {
  const matched = intentRules.find((rule) => includesAny(message, rule.keywords).length > 0)
  if (matched) return matched.intent
  if (scenario === '售前咨询') return '售前咨询'
  return '普通咨询'
}

const pickEmotion = (message) => {
  const matched = emotionRules.find((rule) => includesAny(message, rule.keywords).length > 0)
  return matched?.emotion ?? '平静'
}

const pickUrgency = ({ intent, emotion, hasRisk }) => {
  if (hasRisk) return '紧急'
  if (['退款问题', '物流问题', '账号问题'].includes(intent)) return '高'
  if (['不满', '焦急', '愤怒'].includes(emotion)) return '高'
  if (['产品使用问题', '技术故障', '普通咨询'].includes(intent)) return '中'
  return '低'
}

const pickHandoff = ({ intent, emotion, hasRisk }) => {
  if (hasRisk || intent === '投诉问题' || ['强烈投诉倾向', '愤怒'].includes(emotion)) return '必须人工介入'
  if (['退款问题', '技术故障', '账号问题', '物流问题'].includes(intent)) return '建议人工介入'
  if (['不满', '焦急'].includes(emotion)) return '建议人工介入'
  return '不需要'
}

const buildRiskDetails = (riskMatches) => {
  if (!riskMatches.length) return null

  return {
    title: '高风险投诉',
    triggeredKeywords: riskMatches,
    reason: '客户消息包含投诉升级、平台公开反馈、法律或辱骂类表达，存在投诉升级和品牌声誉风险。',
    recommendation: '建议人工优先处理，由客服主管或相关负责人快速跟进。',
    replyGuidance: '避免模板化回复，先安抚情绪，再核实事实和处理边界。',
  }
}

const buildRiskAlert = (riskDetails) => {
  if (!riskDetails) return ''
  return `${riskDetails.title}：触发关键词「${riskDetails.triggeredKeywords.join('、')}」。${riskDetails.reason}${riskDetails.recommendation}${riskDetails.replyGuidance}`
}

const buildReply = ({ intent, emotion, urgency, recommendedRole }) => {
  const opening = ['愤怒', '强烈投诉倾向', '不满', '焦急'].includes(emotion)
    ? '非常抱歉给您带来不好的体验，我们已经关注到您的反馈。'
    : '您好，感谢您的咨询，我们已收到您的问题。'
  const issue = `目前规则分析判断您的问题主要属于「${intent}」，我们会先核对相关信息。`
  const action = urgency === '紧急'
    ? `我会将该情况优先转交给${recommendedRole}跟进，并尽快同步处理进度。`
    : '我会按照当前流程协助处理，并在确认信息后给您明确的下一步说明。'
  return `${opening}${issue}${action}在结果确认前，我们不会做过度承诺，但会尽量给您具体、负责的处理反馈。`
}

const buildNextActions = ({ intent, urgency, handoff, recommendedRole, riskDetails }) => {
  const common = ['记录客户原始诉求和关键风险词', '在规定时限内回复客户处理进度']
  const byIntent = {
    物流问题: ['查询订单物流状态', '如确认延迟，评估优惠券或补偿方案', '将工单转给售后专员'],
    退款问题: ['核对退款申请状态', '确认退款渠道和预计到账节点', '转交财务/退款专员处理'],
    产品使用问题: ['确认客户卡住的功能入口', '提供步骤说明或截图指引', '必要时转技术支持协助'],
    投诉问题: ['客服主管优先跟进', '避免模板化回复', '记录投诉升级渠道和客户诉求'],
    价格异议: ['说明当前价格权益', '确认可用优惠活动', '引导客户选择合适套餐'],
    账号问题: ['检查验证码发送状态', '核对账号登录限制', '必要时转技术支持排查'],
    技术故障: ['收集报错截图和设备环境', '复现故障路径', '转技术支持排查'],
    售前咨询: ['确认客户使用场景', '匹配适合的方案', '提供购买前注意事项'],
    普通咨询: ['确认客户核心问题', '提供标准说明', '必要时补充人工解释'],
  }
  const escalation = handoff === '必须人工介入' ? [`由${recommendedRole}优先跟进高风险投诉工单`] : []
  const riskActions = riskDetails ? ['明确记录触发关键词和风险原因', '回复前避免直接套用模板话术'] : []
  return [...(byIntent[intent] ?? byIntent['普通咨询']), ...common, ...riskActions, ...escalation].slice(0, urgency === '低' ? 3 : 5)
}

const buildTicketSummary = ({ message, emotion, urgency, handoff, recommendedRole, riskDetails }) => ({
  customerIssue: `客户反馈：${message}`,
  currentEmotion: emotion,
  riskPoint: riskDetails
    ? `${riskDetails.title}；触发关键词：${riskDetails.triggeredKeywords.join('、')}；风险原因：${riskDetails.reason}`
    : '暂无明显升级风险，按常规规则分流流程处理。',
  suggestedAction: `${handoff}，推荐由${recommendedRole}处理。`,
  priority: urgency,
})

export const analyzeMessage = (rawMessage, scenario = '电商订单') => {
  const message = rawMessage.trim()
  const riskMatches = getRiskKeywords(message)
  const intent = pickIntent(message, scenario)
  const emotion = pickEmotion(message)
  const hasRisk = riskMatches.length > 0
  const urgency = pickUrgency({ intent, emotion, hasRisk })
  const handoff = pickHandoff({ intent, emotion, hasRisk })
  const recommendedRole = roleRules[intent] ?? '普通客服'
  const riskDetails = buildRiskDetails(riskMatches)
  const riskAlert = buildRiskAlert(riskDetails)
  const detectedKeywords = [
    ...new Set([
      ...intentRules.flatMap((rule) => includesAny(message, rule.keywords)),
      ...emotionRules.flatMap((rule) => includesAny(message, rule.keywords)),
      ...riskMatches,
    ]),
  ]
  const nextActions = buildNextActions({ intent, urgency, handoff, recommendedRole, riskDetails })
  const recommendedReply = buildReply({ intent, emotion, urgency, recommendedRole })
  const ticketSummary = buildTicketSummary({ message, emotion, urgency, handoff, recommendedRole, riskDetails })

  return {
    scenario,
    originalMessage: message,
    intent,
    emotion,
    urgency,
    handoff,
    recommendedRole,
    recommendedReply,
    ticketSummary,
    nextActions,
    riskAlert,
    riskDetails,
    riskLevel: hasRisk ? '高风险投诉' : urgency,
    detectedKeywords,
    steps: [
      { title: 'Step 1：识别关键词', detail: detectedKeywords.length ? `命中关键词：${detectedKeywords.join('、')}` : '未命中高优先级关键词，进入普通咨询流程。' },
      { title: 'Step 2：判断咨询类型', detail: `根据业务关键词和场景，规则分流为「${intent}」。` },
      { title: 'Step 3：判断情绪状态', detail: `客户当前情绪倾向为「${emotion}」。` },
      { title: 'Step 4：判断紧急程度', detail: `综合问题类型和风险词，优先级为「${urgency}」。` },
      { title: 'Step 5：判断是否人工介入', detail: `规则分析建议：${handoff}。` },
      { title: 'Step 6：生成处理建议', detail: `推荐由「${recommendedRole}」处理，并生成回复、工单摘要和下一步动作。` },
    ],
  }
}
