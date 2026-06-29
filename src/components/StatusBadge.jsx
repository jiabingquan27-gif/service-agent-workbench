const colorMap = {
  低: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  中: 'bg-sky-50 text-sky-700 border-sky-200',
  高: 'bg-orange-50 text-orange-700 border-orange-200',
  紧急: 'bg-red-50 text-red-700 border-red-200',
  高风险: 'bg-red-50 text-red-700 border-red-200',
  高风险投诉: 'bg-red-50 text-red-700 border-red-200',
  平静: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  疑惑: 'bg-sky-50 text-sky-700 border-sky-200',
  不满: 'bg-amber-50 text-amber-700 border-amber-200',
  焦急: 'bg-orange-50 text-orange-700 border-orange-200',
  愤怒: 'bg-red-50 text-red-700 border-red-200',
  强烈投诉倾向: 'bg-red-50 text-red-700 border-red-200',
}

export default function StatusBadge({ children }) {
  return (
    <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold ${colorMap[children] ?? 'border-slate-200 bg-slate-50 text-slate-700'}`}>
      {children}
    </span>
  )
}
