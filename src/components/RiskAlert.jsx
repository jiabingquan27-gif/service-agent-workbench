import { AlertTriangle, ShieldCheck } from 'lucide-react'

export default function RiskAlert({ alert, details }) {
  if (!alert || !details) {
    return (
      <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 shrink-0" size={19} />
          <p>未识别到明显投诉升级风险，可按常规规则分流流程处理。</p>
        </div>
      </section>
    )
  }

  return (
    <section className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 shrink-0" size={20} />
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-red-700">风险提示</p>
            <p className="font-semibold">{details.title}</p>
            <p className="mt-1 leading-6">{alert}</p>
          </div>
          <dl className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-red-200 bg-white/70 p-3">
              <dt className="font-semibold">触发关键词</dt>
              <dd className="mt-1 leading-6">{details.triggeredKeywords.join('、')}</dd>
            </div>
            <div className="rounded-lg border border-red-200 bg-white/70 p-3">
              <dt className="font-semibold">风险原因</dt>
              <dd className="mt-1 leading-6">{details.reason}</dd>
            </div>
            <div className="rounded-lg border border-red-200 bg-white/70 p-3">
              <dt className="font-semibold">处理建议</dt>
              <dd className="mt-1 leading-6">{details.recommendation}</dd>
            </div>
            <div className="rounded-lg border border-red-200 bg-white/70 p-3">
              <dt className="font-semibold">回复提醒</dt>
              <dd className="mt-1 leading-6">{details.replyGuidance}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
