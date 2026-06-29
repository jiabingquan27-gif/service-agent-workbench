import { CheckCircle, Search } from 'lucide-react'

export default function AgentSteps({ steps }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Search className="text-blue-600" size={19} />
        <h2 className="text-lg font-semibold text-slate-950">规则分析步骤</h2>
      </div>
      <div className="grid gap-3">
        {steps.map((step) => (
          <article key={step.title} className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <CheckCircle className="mt-0.5 shrink-0 text-emerald-600" size={18} />
            <div>
              <h3 className="text-sm font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{step.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
