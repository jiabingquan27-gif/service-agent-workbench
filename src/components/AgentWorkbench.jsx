import { useEffect, useMemo, useState } from 'react'
import { Copy, Download, RefreshCw, Send, Trash2, Wand2 } from 'lucide-react'
import { scenarios } from '../data/rules'
import { analyzeMessage } from '../utils/analyzeMessage'
import { exportMarkdown } from '../utils/exportMarkdown'
import AnalysisDashboard from './AnalysisDashboard'

const sampleMessage = '我已经等了三天还没发货，你们到底怎么回事？再不处理我就投诉。'

export default function AgentWorkbench({ prefill, onPrefillConsumed }) {
  const [scenario, setScenario] = useState('电商订单')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!prefill) return
    setScenario(prefill.scenario)
    setMessage(prefill.message)
    setResult(analyzeMessage(prefill.message, prefill.scenario))
    setError('')
    setNotice('案例已填入工作台')
    onPrefillConsumed()
  }, [onPrefillConsumed, prefill])

  const markdown = useMemo(() => {
    if (!result) return ''
    return exportMarkdown({ message, scenario, result })
  }, [message, result, scenario])

  const analyze = () => {
    if (!message.trim()) {
      setError('请输入客户咨询内容后再开始规则分析。')
      setResult(null)
      return
    }
    setError('')
    setNotice('')
    setResult(analyzeMessage(message, scenario))
  }

  const reset = () => {
    setMessage('')
    setResult(null)
    setError('')
    setNotice('')
  }

  const fillSample = () => {
    setScenario('电商订单')
    setMessage(sampleMessage)
    setError('')
    setNotice('示例内容已填入')
  }

  const copyReport = async () => {
    if (!markdown) return
    try {
      await navigator.clipboard.writeText(markdown)
      setNotice('处理报告已复制')
    } catch {
      setNotice('复制失败，请手动选择报告内容')
    }
  }

  const downloadMarkdown = () => {
    if (!markdown) return
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'service-agent-report.md'
    link.click()
    URL.revokeObjectURL(url)
    setNotice('Markdown 已导出')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-blue-700">核心模块</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">分流工作台</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            输入客户咨询，系统用本地规则模拟 Agent 工作流，输出规则分流结论、回复建议和工单摘要。
          </p>
        </div>
        {notice && <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">{notice}</span>}
      </div>

      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <label className="block text-sm font-semibold text-slate-800" htmlFor="scenario">业务场景</label>
          <select
            id="scenario"
            value={scenario}
            onChange={(event) => setScenario(event.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            {scenarios.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label className="mt-5 block text-sm font-semibold text-slate-800" htmlFor="message">客户咨询内容</label>
          <textarea
            id="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={10}
            placeholder="例如：我已经等了三天还没发货，你们到底怎么回事？再不处理我就投诉。"
            className="mt-2 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm leading-7 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
          {error && <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={analyze}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-blue-700"
            >
              <Send size={16} />
              开始分析
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <Trash2 size={16} />
              清空
            </button>
            <button
              type="button"
              onClick={fillSample}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              <Wand2 size={16} />
              填入示例
            </button>
          </div>
        </div>

        <div className="min-h-[520px]">
          {result ? (
            <div className="space-y-4">
              <AnalysisDashboard result={result} />
              <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
                <button
                  type="button"
                  onClick={copyReport}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <Copy size={16} />
                  复制处理报告
                </button>
                <button
                  type="button"
                  onClick={downloadMarkdown}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <Download size={16} />
                  导出 Markdown
                </button>
                <button
                  type="button"
                  onClick={analyze}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <RefreshCw size={16} />
                  重新分析
                </button>
              </div>
            </div>
          ) : (
            <div className="grid h-full min-h-[520px] place-items-center rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
              <div>
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-blue-50 text-blue-700">
                  <Wand2 size={22} />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-slate-950">等待规则分析</h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                  输入客户咨询后点击开始分析，右侧将生成总览、规则分析步骤、推荐回复、工单摘要、下一步动作和风险提示。
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
