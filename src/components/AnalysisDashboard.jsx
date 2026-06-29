import { ClipboardList, Gauge, Headphones, MessageSquare, UserCheck } from 'lucide-react'
import AgentSteps from './AgentSteps'
import ReplyPanel from './ReplyPanel'
import RiskAlert from './RiskAlert'
import StatusBadge from './StatusBadge'
import TicketSummary from './TicketSummary'

const overviewItems = [
  { key: 'intent', label: '咨询类型', icon: MessageSquare },
  { key: 'emotion', label: '情绪状态', icon: Headphones },
  { key: 'urgency', label: '紧急程度', icon: Gauge },
  { key: 'handoff', label: '是否转人工', icon: UserCheck },
  { key: 'recommendedRole', label: '推荐处理角色', icon: ClipboardList },
]

export default function AnalysisDashboard({ result }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">规则分析总览</h2>
            <p className="mt-1 text-sm text-slate-500">本地规则分流输出，不是真实大模型推理</p>
          </div>
          <StatusBadge>{result.riskLevel}</StatusBadge>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {overviewItems.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.key} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Icon size={15} />
                  {item.label}
                </div>
                {['emotion', 'urgency'].includes(item.key) ? (
                  <StatusBadge>{result[item.key]}</StatusBadge>
                ) : (
                  <p className="text-sm font-semibold text-slate-950">{result[item.key]}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <RiskAlert alert={result.riskAlert} details={result.riskDetails} />
      <AgentSteps steps={result.steps} />
      <ReplyPanel reply={result.recommendedReply} />
      <TicketSummary summary={result.ticketSummary} actions={result.nextActions} />
    </div>
  )
}
