export const formatTicketSummary = (summary) => [
  `- 客户问题：${summary.customerIssue}`,
  `- 当前情绪：${summary.currentEmotion}`,
  `- 风险点：${summary.riskPoint}`,
  `- 建议处理动作：${summary.suggestedAction}`,
  `- 优先级：${summary.priority}`,
].join('\n')

const formatRiskDetails = (result) => {
  if (!result.riskDetails) return '暂无明显高风险投诉提示。'

  return [
    `- 风险等级：${result.riskDetails.title}`,
    `- 触发关键词：${result.riskDetails.triggeredKeywords.join('、')}`,
    `- 风险原因：${result.riskDetails.reason}`,
    `- 处理建议：${result.riskDetails.recommendation}`,
    `- 回复提醒：${result.riskDetails.replyGuidance}`,
  ].join('\n')
}

export const exportMarkdown = ({ message, scenario, result }) => `# ServiceAgent 处理报告

## 原始客户消息
${message}

## 业务场景
${scenario}

## 分析结果
- 咨询类型：${result.intent}
- 情绪状态：${result.emotion}
- 紧急程度：${result.urgency}
- 是否人工介入：${result.handoff}
- 推荐处理角色：${result.recommendedRole}

## 推荐回复
${result.recommendedReply}

## 工单摘要
${formatTicketSummary(result.ticketSummary)}

## 下一步动作
${result.nextActions.map((action) => `- ${action}`).join('\n')}

## 风险提示
${formatRiskDetails(result)}
`
