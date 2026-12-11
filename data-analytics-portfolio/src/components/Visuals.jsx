import { useState } from 'react'
import { BarChart3, Database, FileSearch, Activity, TrendingUp, PieChart, Layers, Sparkles } from 'lucide-react'

export function HeroVisual() {
  const [imgFailed, setImgFailed] = useState(false)

  if (!imgFailed) {
    return (
      <div className="relative w-full h-full">
        <img
          src="/profile.jpg"
          alt="Boomika M — Data Analyst & BI Specialist"
          className="w-full h-full object-cover"
          onError={() => setImgFailed(true)}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(10,10,15,0.65), transparent)' }}
        />
      </div>
    )
  }

  const bars = [42, 68, 55, 84, 72, 95, 88]

  return (
    <div
      className="w-full h-full relative flex flex-col justify-between p-6 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(6,182,212,0.2), transparent 55%), radial-gradient(circle at 85% 80%, rgba(110,231,183,0.12), transparent 50%), #111118',
      }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(103, 232, 249, 0.35) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-300">
          <BarChart3 size={13} /> BI TELEMETRY
        </span>
        <span
          className="text-[11px] font-mono px-2.5 py-0.5 rounded-full"
          style={{
            background: 'rgba(6,182,212,0.14)',
            border: '1px solid rgba(6,182,212,0.32)',
            color: '#67e8f9',
          }}
        >
          POWER BI · SQL
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-3 relative"
          style={{
            background: 'linear-gradient(135deg, rgba(6,182,212,0.24), rgba(110,231,183,0.1))',
            border: '1px solid rgba(103,232,249,0.35)',
            boxShadow: '0 0 40px rgba(6,182,212,0.22)',
          }}
        >
          <span className="font-display font-bold text-2xl tracking-tight text-white">BM</span>
          <span
            className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: '#06b6d4', color: '#06131a' }}
          >
            <TrendingUp size={13} />
          </span>
        </div>
        <p className="font-display font-bold text-lg text-white">Boomika M</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
          Data Analyst · MCA (VIT Vellore)
        </p>

        <div className="w-full mt-4 flex items-end justify-center gap-2 h-14 px-4">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                background:
                  i === bars.length - 2
                    ? 'linear-gradient(to top, #06b6d4, #6ee7b7)'
                    : 'rgba(6, 182, 212, 0.32)',
                border: '1px solid rgba(103,232,249,0.25)',
              }}
            />
          ))}
        </div>
      </div>

      <div
        className="relative z-10 rounded-xl p-3 font-mono text-[11px] flex items-center justify-between"
        style={{
          background: 'rgba(10,10,15,0.75)',
          border: '1px solid var(--color-border)',
        }}
      >
        <span className="text-cyan-300 truncate">python · sql · power bi · eda</span>
        <span className="text-emerald-400">● live</span>
      </div>
    </div>
  )
}

export function AboutVisual() {
  const [imgFailed, setImgFailed] = useState(false)

  if (!imgFailed) {
    return (
      <div className="relative w-full h-full">
        <img
          src="/profile.jpg"
          alt="Boomika M profile"
          className="w-full h-full object-cover"
          onError={() => setImgFailed(true)}
        />
        <div
          className="absolute top-0 left-0 w-16 h-16"
          style={{
            background: 'linear-gradient(135deg, rgba(6,182,212,0.3), transparent)',
            borderRadius: '0 0 100% 0',
          }}
        />
      </div>
    )
  }

  return (
    <div
      className="w-full h-full relative flex flex-col justify-between p-6"
      style={{
        background: 'linear-gradient(160deg, #101b24 0%, #111118 55%, #0c171b 100%)',
      }}
    >
      <div
        className="absolute top-0 left-0 w-20 h-20 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(6,182,212,0.35), transparent)',
          borderRadius: '0 0 100% 0',
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300">
          Analyst Profile
        </span>
        <PieChart size={16} className="text-cyan-400" />
      </div>

      <div className="relative z-10 my-auto space-y-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-white"
          style={{
            background: 'rgba(6,182,212,0.16)',
            border: '1px solid rgba(6,182,212,0.35)',
          }}
        >
          BM
        </div>
        <div>
          <h3 className="font-display font-bold text-xl text-white">Boomika M</h3>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
            Ex-Data Analyst Intern · Zidio Development
          </p>
        </div>
        <div className="space-y-2 pt-2">
          {[
            { label: 'BI & Reporting', value: 'Power BI · Tableau · Excel' },
            { label: 'Analytics & EDA', value: 'Pandas · NumPy · Stats' },
            { label: 'Query & ML', value: 'SQL · MySQL · Scikit-learn' },
          ].map((row) => (
            <div
              key={row.label}
              className="px-3 py-2 rounded-lg flex items-center justify-between text-xs"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--color-border)',
              }}
            >
              <span className="text-slate-300 font-medium">{row.label}</span>
              <span className="text-cyan-300">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="relative z-10 pt-3 border-t flex items-center justify-between text-xs"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
      >
        <span>Vellore, Tamil Nadu</span>
        <span className="text-emerald-400 font-medium">Open to Data Roles</span>
      </div>
    </div>
  )
}

export function ProjectVisual({ projectId }) {
  if (projectId === 'ai-demand-inventory-bi') {
    const trend = [35, 48, 44, 65, 78, 70, 92]
    return (
      <div
        className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(6,182,212,0.22), transparent 55%), linear-gradient(135deg, #0d1821 0%, #0a0c12 100%)',
        }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
          <span className="flex items-center gap-1.5">
            <BarChart3 size={13} /> DEMAND &amp; INVENTORY BI
          </span>
          <span>POWER BI</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-auto py-2">
          <div
            className="col-span-2 rounded-lg p-3 flex items-end gap-1.5 h-24"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {trend.map((val, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t"
                style={{
                  height: `${val}%`,
                  background:
                    idx > 4
                      ? 'linear-gradient(to top, #06b6d4, #6ee7b7)'
                      : 'rgba(6,182,212,0.35)',
                }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <div
              className="flex-1 rounded-lg p-2 flex flex-col justify-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-[9px] text-slate-400">STOCK SIGNAL</span>
              <span className="text-xs font-bold text-emerald-300">Balanced</span>
            </div>
            <div
              className="flex-1 rounded-lg p-2 flex flex-col justify-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-[9px] text-slate-400">FORECAST</span>
              <span className="text-xs font-bold text-cyan-300">AI-Driven</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>Demand Trends · Stock KPIs</span>
          <span className="text-cyan-300">Interactive Report</span>
        </div>
      </div>
    )
  }

  if (projectId === 'road-visibility-ml') {
    return (
      <div
        className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, rgba(6,182,212,0.18), transparent 55%), linear-gradient(135deg, #0f1722 0%, #0a0c12 100%)',
        }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
          <span className="flex items-center gap-1.5">
            <Activity size={13} /> WEATHER EDA &amp; ML
          </span>
          <span>PYTHON · SCIKIT-LEARN</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-auto py-3">
          {[
            { label: 'Temp / Dew', val: '24°C' },
            { label: 'Humidity', val: '86%' },
            { label: 'Pressure', val: '1012 hPa' },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-lg p-2.5 text-center"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <p className="text-[10px] text-slate-400">{m.label}</p>
              <p className="text-sm font-display font-bold text-white mt-0.5">{m.val}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            LOW RISK
          </span>
          <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            MEDIUM RISK
          </span>
          <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
            HIGH RISK
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 80%, rgba(110,231,183,0.14), transparent 55%), linear-gradient(135deg, #0d1a20 0%, #0a0b10 100%)',
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300">
        <span className="flex items-center gap-1.5">
          <FileSearch size={13} /> RAG KNOWLEDGE ASSISTANT
        </span>
        <span>LLM + RETRIEVAL</span>
      </div>

      <div className="flex items-center justify-between gap-2 my-auto">
        {[
          { icon: Layers, title: 'Docs', sub: 'Extraction' },
          { icon: Database, title: 'Index', sub: 'Retrieval' },
          { icon: Sparkles, title: 'LLM API', sub: 'Synthesis' },
        ].map((step, i) => {
          const Icon = step.icon
          return (
            <div key={step.title} className="flex items-center gap-2 flex-1">
              <div
                className="flex-1 rounded-xl p-2.5 text-center"
                style={{
                  background: 'rgba(6,182,212,0.1)',
                  border: '1px solid rgba(6,182,212,0.28)',
                }}
              >
                <Icon size={16} className="mx-auto text-cyan-300 mb-1" />
                <p className="text-xs font-semibold text-white">{step.title}</p>
                <p className="text-[10px] text-slate-400">{step.sub}</p>
              </div>
              {i < 2 && <span className="text-cyan-400 font-bold text-xs">→</span>}
            </div>
          )
        })}
      </div>

      <div
        className="rounded-lg px-3 py-1.5 text-[11px] font-mono text-slate-300 truncate"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        retrieved_context → grounded analytical answer
      </div>
    </div>
  )
}
