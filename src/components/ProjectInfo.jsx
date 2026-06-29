import { BadgeCheck, Bot, FileText, GitBranch, ListChecks, Target, Users, Zap } from 'lucide-react'

const infoSections = [
  {
    title: '项目背景',
    icon: Bot,
    content: [
      '小公司客服经常面对大量重复咨询、售后问题和投诉风险。人工客服需要快速判断客户意图、情绪、紧急程度和处理优先级，否则容易出现响应慢、分流混乱和投诉升级。',
      '该项目模拟一个智能客服分流工作台，将客户原始消息转化为结构化工单和处理建议。',
    ],
  },
  {
    title: '目标用户',
    icon: Users,
    items: ['小公司客服', '客服主管', '售后运营', 'AI产品运营', 'Agent产品助理', '企业AI应用团队'],
  },
  {
    title: '解决痛点',
    icon: Target,
    items: ['客户问题杂乱，人工判断成本高', '投诉风险不容易及时识别', '新客服缺少处理经验', '客服回复容易模板化', '工单摘要需要手动整理', '不同问题需要分给不同角色处理'],
  },
  {
    title: '模拟 Agent 工作流设计',
    icon: GitBranch,
    content: ['客户消息输入 -> 关键词识别 -> 规则分流 -> 情绪判断 -> 优先级判断 -> 人工介入判断 -> 推荐回复 -> 工单摘要 -> 下一步动作'],
  },
  {
    title: '核心功能',
    icon: ListChecks,
    items: ['客户消息规则分析', '意图识别', '情绪判断', '紧急程度判断', '人工介入判断', '推荐处理角色', '推荐回复生成', '工单摘要生成', '高风险投诉提示', 'Markdown 导出'],
  },
  {
    title: '当前版本',
    icon: FileText,
    content: ['当前为前端 MVP，使用本地规则模拟 Agent 工作流，未接入真实大模型 API、客服系统、数据库或登录体系。'],
  },
  {
    title: '当前限制',
    icon: BadgeCheck,
    items: ['当前分析结果基于本地关键词规则，不是真实大模型推理。', '暂不支持真实客服系统接入。', '暂不支持多客服协作和工单状态流转。', '暂不支持历史记录和数据库。', '推荐回复为模拟生成，真实场景需要人工确认。'],
  },
  {
    title: '后续规划',
    icon: Zap,
    items: ['接入真实大模型 API', '支持企业知识库和客服话术库', '支持工单状态流转', '支持客服主管看板', '支持客户情绪趋势分析', '支持高风险投诉自动提醒', '接入企业微信 / 飞书 / 在线客服系统'],
  },
]

const targetRoles = ['AI产品运营', 'Agent产品助理', 'AI应用助理', '客服运营', '企业AI应用助理', 'Prompt优化助理']

const aiWorkflow = [
  '我负责项目选题和需求拆解',
  '使用 ChatGPT 设计 Agent 工作流和页面结构',
  '使用 Codex 辅助生成前端 MVP',
  '根据功能清单进行测试验收',
  '发现 UI、术语、风险提示等问题后继续迭代',
  '最终整理为适合 GitHub、简历和面试展示的作品集项目',
]

export default function ProjectInfo() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-blue-700">作品集说明</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">项目说明</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          用于 GitHub、简历和面试展示，突出模拟 Agent 工作流设计、规则抽象、产品场景理解和前端实现能力。
        </p>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        {infoSections.map((section) => {
          const Icon = section.icon
          return (
            <article key={section.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Icon className="text-blue-600" size={19} />
                <h2 className="text-lg font-semibold text-slate-950">{section.title}</h2>
              </div>
              {section.content && (
                <div className="space-y-2">
                  {section.content.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-slate-600">{paragraph}</p>
                  ))}
                </div>
              )}
              {section.items && (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <li key={item} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          )
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">适合投递岗位</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {targetRoles.map((role) => (
              <span key={role} className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
          <h2 className="text-lg font-semibold">一分钟项目讲解</h2>
          <p className="mt-3 text-sm leading-7 text-slate-200">
            这个项目是我围绕 Agent 工作流和企业客服场景设计的智能客服分流工作台，主要解决小公司客服面对客户咨询时分流慢、投诉风险识别不及时、回复模板化和工单摘要手动整理的问题。项目通过本地规则模拟 Agent 流程，对客户消息进行意图识别、情绪判断、紧急程度判断和人工介入判断，并生成推荐回复、工单摘要和下一步动作。当前版本是前端 MVP，后续可以接入真实大模型 API、企业知识库、客服话术库和工单系统。
          </p>
          <div className="mt-5 border-t border-slate-700 pt-4">
            <h3 className="text-sm font-semibold text-slate-100">AI 辅助开发流程</h3>
            <ol className="mt-3 space-y-2 text-sm text-slate-300">
              {aiWorkflow.map((item, index) => (
                <li key={item}>{index + 1}. {item}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}
