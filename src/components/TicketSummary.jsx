import { ClipboardList, ListChecks } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function TicketSummary({ summary, actions }) {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <ClipboardList className="text-blue-600" size={19} />
          <h2 className="text-lg font-semibold text-slate-950">工单摘要</h2>
        </div>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="font-semibold text-slate-700">客户问题</dt>
            <dd className="mt-1 leading-6 text-slate-600">{summary.customerIssue}</dd>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-700">当前情绪</dt>
              <dd className="mt-1"><StatusBadge>{summary.currentEmotion}</StatusBadge></dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">优先级</dt>
              <dd className="mt-1"><StatusBadge>{summary.priority}</StatusBadge></dd>
            </div>
          </div>
          <div>
            <dt className="font-semibold text-slate-700">风险点</dt>
            <dd className="mt-1 leading-6 text-slate-600">{summary.riskPoint}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-700">建议处理动作</dt>
            <dd className="mt-1 leading-6 text-slate-600">{summary.suggestedAction}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <ListChecks className="text-blue-600" size={19} />
          <h2 className="text-lg font-semibold text-slate-950">下一步动作</h2>
        </div>
        <ul className="space-y-2">
          {actions.map((action) => (
            <li key={action} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
              {action}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
