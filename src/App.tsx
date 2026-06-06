import TimezoneGrid from './components/TimezoneGrid'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            会议规划工具
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            会议时区对比
          </h1>
          <p className="mt-2 text-slate-400">
            跨时区 24 小时工作时段网格，按 UTC 基准对比各城市本地时间
          </p>
        </header>

        <main>
          <TimezoneGrid />
        </main>
      </div>
    </div>
  )
}
