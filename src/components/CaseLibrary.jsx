import { ArrowRight, BriefcaseBusiness, Layers } from 'lucide-react'
import { cases } from '../data/cases'
import StatusBadge from './StatusBadge'

export default function CaseLibrary({ onUseCase }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-blue-700">可复用测试素材</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">场景案例库</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          内置 6 个典型客服咨询场景，可一键填入分流工作台，展示系统对不同意图、情绪和风险等级的识别能力。
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cases.map((item) => (
          <article key={item.id} className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700">
                <BriefcaseBusiness size={20} />
              </div>
              <StatusBadge>{item.risk === '高' ? '高' : item.risk}</StatusBadge>
            </div>
            <h2 className="text-lg font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.message}</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-slate-700">业务场景</dt>
                <dd className="mt-1 text-slate-600">{item.scenario}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-700">预期识别结果</dt>
                <dd className="mt-1 leading-6 text-slate-600">{item.expected}</dd>
              </div>
              <div>
                <dt className="mb-2 flex items-center gap-2 font-semibold text-slate-700">
                  <Layers size={15} />
                  展示能力
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {item.capabilities.map((capability) => (
                    <span key={capability} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {capability}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => onUseCase(item)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              一键填入
              <ArrowRight size={16} />
            </button>
          </article>
        ))}
      </section>
    </div>
  )
}
