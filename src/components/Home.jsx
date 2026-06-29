import { AlertTriangle, ArrowRight, Brain, ClipboardList, Gauge, MessageSquare, Route, Sparkles, UserCheck } from 'lucide-react'

const capabilities = [
  { title: '意图识别', icon: Brain, text: '按关键词判断物流、退款、账号、技术等问题类型。' },
  { title: '情绪判断', icon: MessageSquare, text: '识别平静、疑惑、不满、焦急、愤怒和投诉倾向。' },
  { title: '紧急程度判断', icon: Gauge, text: '将咨询分为低、中、高、紧急四档优先级。' },
  { title: '人工介入判断', icon: UserCheck, text: '判断不需要、建议或必须人工介入。' },
  { title: '推荐回复生成', icon: Sparkles, text: '生成礼貌、具体、不过度承诺的客服回复。' },
  { title: '工单摘要生成', icon: ClipboardList, text: '把原始消息整理成内部可处理工单。' },
]

const workflow = ['客户咨询', '关键词识别', '规则分流', '情绪判断', '优先级判断', '人工介入判断', '推荐回复', '工单摘要']

export default function Home({ onNavigate }) {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
            <Route size={16} />
            本地规则分流 · 模拟 Agent 工作流
          </div>
          <h1 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">ServiceAgent</h1>
          <p className="mt-3 text-xl font-medium text-slate-700">智能客服分流工作台</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            让客服不再靠经验硬扛，把客户咨询通过规则分析分流成可处理的工单。
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('workbench')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-blue-700"
            >
              开始分流
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cases')}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              查看案例库
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rules')}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              查看处理规则
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-950 p-5 text-white shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-300">规则分流预览</p>
              <h2 className="text-lg font-semibold">高风险投诉工单</h2>
            </div>
            <span className="rounded-lg bg-orange-500 px-3 py-1 text-xs font-semibold text-white">高优先级</span>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">客户消息</p>
            <p className="mt-2 leading-7 text-slate-100">我等三天了还没发货，客服也没人理，再不处理我就投诉。</p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              ['咨询类型', '物流延迟 / 投诉风险'],
              ['情绪状态', '愤怒'],
              ['紧急程度', '高'],
              ['是否转人工', '是'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                <dt className="text-slate-400">{label}</dt>
                <dd className="mt-1 font-semibold text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 rounded-lg border border-orange-400/40 bg-orange-500/10 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 text-orange-300" size={19} />
              <div>
                <p className="text-sm font-semibold text-orange-100">推荐动作</p>
                <p className="mt-1 text-sm leading-6 text-orange-50">创建高优先级工单并转售后专员，避免模板化回复。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((item) => {
          const Icon = item.icon
          return (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>
          )
        })}
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Route className="text-blue-600" size={20} />
          <h2 className="text-lg font-semibold text-slate-950">模拟 Agent 工作流</h2>
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {workflow.map((step, index) => (
            <div key={step} className="flex items-center gap-3">
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">{step}</span>
              {index < workflow.length - 1 && <ArrowRight className="hidden text-slate-300 lg:block" size={17} />}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
