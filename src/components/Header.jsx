import { Bot, BriefcaseBusiness, ClipboardList, FileText, Home, ScrollText } from 'lucide-react'

const navItems = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'workbench', label: '分流工作台', icon: ClipboardList },
  { id: 'cases', label: '场景案例库', icon: BriefcaseBusiness },
  { id: 'rules', label: '处理规则', icon: ScrollText },
  { id: 'info', label: '项目说明', icon: FileText },
]

export default function Header({ activePage, onNavigate }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex w-fit items-center gap-3 text-left"
          title="返回首页"
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white shadow-soft">
            <Bot size={22} />
          </span>
          <span>
            <span className="block text-base font-semibold text-slate-950">ServiceAgent</span>
            <span className="block text-xs text-slate-500">智能客服分流工作台</span>
          </span>
        </button>

        <nav className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex min-w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-slate-950 text-white shadow-soft'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
                title={item.label}
              >
                <Icon size={16} />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
