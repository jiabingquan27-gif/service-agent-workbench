import { AlertTriangle, ScrollText } from 'lucide-react'
import { ruleSections } from '../data/rules'

export default function Rules() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-blue-700">可解释规则</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">处理规则</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          当前版本是本地规则模拟 Agent 工作流，不是真实大模型推理。后续接入真实大模型 API 后，可升级为大模型辅助分析。
        </p>
      </div>

      <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 shrink-0" size={19} />
          <p className="leading-6">
            规则设计强调可解释性：面试官可以清楚看到每个规则分析结果来自哪类关键词和分流逻辑。
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {ruleSections.map((section) => (
          <article key={section.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <ScrollText className="text-blue-600" size={19} />
              <h2 className="text-lg font-semibold text-slate-950">{section.title}</h2>
            </div>
            <p className="text-sm leading-6 text-slate-600">{section.description}</p>
            <ul className="mt-4 space-y-2">
              {section.items.map((item) => (
                <li key={item} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  )
}
