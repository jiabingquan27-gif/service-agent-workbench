import { Sparkles } from 'lucide-react'

export default function ReplyPanel({ reply }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="text-blue-600" size={19} />
        <h2 className="text-lg font-semibold text-slate-950">推荐回复</h2>
      </div>
      <p className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm leading-7 text-slate-800">{reply}</p>
    </section>
  )
}
