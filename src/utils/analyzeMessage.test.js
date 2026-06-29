import { describe, expect, test } from 'vitest'
import { analyzeMessage } from './analyzeMessage'
import { exportMarkdown } from './exportMarkdown'

describe('ServiceAgent local rule analysis', () => {
  test('物流延迟投诉能识别为物流问题', () => {
    const result = analyzeMessage('我等三天了还没发货，客服也没人理，再不处理我就投诉。', '电商订单')

    expect(result.intent).toBe('物流问题')
    expect(result.detectedKeywords).toEqual(expect.arrayContaining(['发货', '投诉']))
  })

  test('投诉、举报、曝光能触发高风险', () => {
    const result = analyzeMessage('你们这服务太离谱了，我要去平台举报，还要曝光你们。', '投诉建议')

    expect(result.riskLevel).toBe('高风险投诉')
    expect(result.riskAlert).toContain('高风险投诉')
    expect(result.handoff).toBe('必须人工介入')
  })

  test('退款问题能建议人工介入', () => {
    const result = analyzeMessage('我已经申请退款两天了，钱怎么还没退回来？', '售后退款')

    expect(result.intent).toBe('退款问题')
    expect(result.handoff).toBe('建议人工介入')
    expect(result.recommendedRole).toBe('财务/退款专员')
  })

  test('普通售前咨询紧急程度为低', () => {
    const result = analyzeMessage('请问这个产品适合新团队使用吗？想了解一下价格。', '售前咨询')

    expect(result.intent).toBe('价格异议')
    expect(result.emotion).toBe('平静')
    expect(result.urgency).toBe('低')
  })

  test('高风险投诉输出触发关键词、风险原因和人工优先建议', () => {
    const result = analyzeMessage('你们客服辱骂客户，我要平台投诉，还要找律师曝光。', '投诉建议')

    expect(result.riskLevel).toBe('高风险投诉')
    expect(result.riskDetails.title).toBe('高风险投诉')
    expect(result.riskDetails.triggeredKeywords).toEqual(expect.arrayContaining(['辱骂', '平台投诉', '律师', '曝光']))
    expect(result.riskDetails.reason).toContain('投诉升级')
    expect(result.riskDetails.recommendation).toContain('人工优先处理')
    expect(result.riskDetails.replyGuidance).toContain('避免模板化回复')
  })

  test('Markdown 导出包含原始消息、分析结果、推荐回复、工单摘要和风险详情', () => {
    const message = '我一直收不到验证码，账号登录不了，麻烦尽快处理。'
    const result = analyzeMessage(message, 'SaaS软件')
    const markdown = exportMarkdown({ message, scenario: 'SaaS软件', result })

    expect(markdown).toContain('原始客户消息')
    expect(markdown).toContain(message)
    expect(markdown).toContain('分析结果')
    expect(markdown).toContain('推荐回复')
    expect(markdown).toContain('工单摘要')
  })

  test('Markdown 高风险导出包含触发关键词、风险原因和人工优先建议', () => {
    const message = '你们客服辱骂客户，我要平台投诉，还要找律师曝光。'
    const result = analyzeMessage(message, '投诉建议')
    const markdown = exportMarkdown({ message, scenario: '投诉建议', result })

    expect(markdown).toContain('高风险投诉')
    expect(markdown).toContain('触发关键词')
    expect(markdown).toContain('平台投诉、律师、曝光、辱骂')
    expect(markdown).toContain('风险原因')
    expect(markdown).toContain('建议人工优先处理')
    expect(markdown).toContain('避免模板化回复')
  })
})
