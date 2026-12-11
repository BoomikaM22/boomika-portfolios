import { useState } from 'react'
import { Cpu, Database, FileSearch, GitBranch, Layers, Sparkles, Terminal, Activity } from 'lucide-react'

export function HeroVisual() {
  const [imgFailed, setImgFailed] = useState(false)

  if (!imgFailed) {
    return (
      <div className="relative w-full h-full">
        <img
          src="/profile.jpg"
          alt="Boomika M — AI & Full-Stack Developer"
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

  return (
    <div
      className="w-full h-full relative flex flex-col justify-between p-6 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.22), transparent 55%), radial-gradient(circle at 85% 80%, rgba(165,243,252,0.12), transparent 50%), #111118',
      }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(165, 180, 252, 0.35) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span
          className="text-[11px] font-mono px-2.5 py-0.5 rounded-full"
          style={{
            background: 'rgba(99,102,241,0.14)',
            border: '1px solid rgba(99,102,241,0.3)',
            color: '#a5b4fc',
          }}
        >
          AI · FULL-STACK
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center mb-4 relative"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.24), rgba(165,243,252,0.1))',
            border: '1px solid rgba(165,180,252,0.35)',
            boxShadow: '0 0 40px rgba(99,102,241,0.25)',
          }}
        >
          <span className="font-display font-bold text-3xl tracking-tight text-white">BM</span>
          <span
            className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: '#6366f1', color: '#fff' }}
          >
            <Sparkles size={13} />
          </span>
        </div>
        <p className="font-display font-bold text-lg text-white">Boomika M</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
          MCA · VIT Vellore
        </p>
      </div>

      <div
        className="relative z-10 rounded-xl p-3 font-mono text-[11px] space-y-1.5"
        style={{
          background: 'rgba(10,10,15,0.75)',
          border: '1px solid var(--color-border)',
        }}
      >
        <div className="flex items-center justify-between text-slate-400">
          <span className="flex items-center gap-1.5">
            <Terminal size={12} className="text-indigo-400" />
            stack.config.json
          </span>
          <span className="text-emerald-400">● ready</span>
        </div>
        <div className="text-indigo-300 truncate">
          python · react · node · rag · scikit-learn
        </div>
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
            background: 'linear-gradient(135deg, rgba(99,102,241,0.3), transparent)',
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
        background:
          'linear-gradient(160deg, #161625 0%, #111118 55%, #0d101f 100%)',
      }}
    >
      <div
        className="absolute top-0 left-0 w-20 h-20 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.35), transparent)',
          borderRadius: '0 0 100% 0',
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-widest text-indigo-300">
          Engineer Profile
        </span>
        <Cpu size={16} className="text-indigo-400" />
      </div>

      <div className="relative z-10 my-auto space-y-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-white"
          style={{
            background: 'rgba(99,102,241,0.16)',
            border: '1px solid rgba(99,102,241,0.35)',
          }}
        >
          BM
        </div>
        <div>
          <h3 className="font-display font-bold text-xl text-white">Boomika M</h3>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
            Master of Computer Applications · VIT Vellore
          </p>
        </div>
        <div className="space-y-2 pt-2">
          {[
            { label: 'AI & RAG Systems', value: 'LLM APIs · Vector DB' },
            { label: 'Machine Learning', value: 'Scikit-learn · Python' },
            { label: 'Full-Stack Web', value: 'React · Node · MySQL' },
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
              <span className="text-indigo-300">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="relative z-10 pt-3 border-t flex items-center justify-between text-xs"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
      >
        <span>Vellore, Tamil Nadu</span>
        <span className="text-emerald-400 font-medium">Available for Internships</span>
      </div>
    </div>
  )
}

export function ProjectVisual({ projectId }) {
  if (projectId === 'road-visibility-ml') {
    return (
      <div
        className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(99,102,241,0.22), transparent 55%), linear-gradient(135deg, #111322 0%, #0b0d15 100%)',
        }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300/90">
          <span className="flex items-center gap-1.5">
            <Activity size={13} /> WEATHER TELEMETRY MODEL
          </span>
          <span>SCIKIT-LEARN</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-auto py-3">
          {[
            { label: 'Temp / Dew', val: '24°C' },
            { label: 'Humidity', val: '86%' },
            { label: 'Wind Speed', val: '18 km/h' },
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

  if (projectId === 'rag-document-assistant') {
    return (
      <div
        className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 20% 80%, rgba(165,243,252,0.14), transparent 55%), linear-gradient(135deg, #121223 0%, #0a0b12 100%)',
        }}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300/90">
          <span className="flex items-center gap-1.5">
            <FileSearch size={13} /> RAG PIPELINE
          </span>
          <span>VECTOR RETRIEVAL</span>
        </div>

        <div className="flex items-center justify-between gap-2 my-auto">
          {[
            { icon: Layers, title: 'Docs', sub: 'Chunking' },
            { icon: Database, title: 'Vectors', sub: 'Embeddings' },
            { icon: Sparkles, title: 'LLM API', sub: 'Grounded QA' },
          ].map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="flex items-center gap-2 flex-1">
                <div
                  className="flex-1 rounded-xl p-2.5 text-center"
                  style={{
                    background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.28)',
                  }}
                >
                  <Icon size={16} className="mx-auto text-indigo-300 mb-1" />
                  <p className="text-xs font-semibold text-white">{step.title}</p>
                  <p className="text-[10px] text-slate-400">{step.sub}</p>
                </div>
                {i < 2 && <span className="text-indigo-400 font-bold text-xs">→</span>}
              </div>
            )
          })}
        </div>

        <div
          className="rounded-lg px-3 py-1.5 text-[11px] font-mono text-slate-300 truncate"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          context_chunks[top_k] → verified response
        </div>
      </div>
    )
  }

  return (
    <div
      className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 75% 25%, rgba(99,102,241,0.2), transparent 55%), linear-gradient(135deg, #131220 0%, #0a0a10 100%)',
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300">
        <span className="flex items-center gap-1.5">
          <GitBranch size={13} /> APPLICATION TRACKER
        </span>
        <span>REACT · SPRING BOOT</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 my-auto py-3">
        {[
          { status: 'Applied', color: '#818cf8', count: '12' },
          { status: 'Interview', color: '#38bdf8', count: '04' },
          { status: 'Selected', color: '#34d399', count: '02' },
          { status: 'Rejected', color: '#94a3b8', count: '03' },
        ].map((col) => (
          <div
            key={col.status}
            className="rounded-lg p-2"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: col.color }} />
              <span className="text-[10px] font-mono text-slate-300">{col.count}</span>
            </div>
            <p className="text-[10px] font-medium text-slate-200 truncate">{col.status}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>Resume-to-JD Skill Match</span>
          <span className="text-indigo-300 font-semibold">Keyword Alignment</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-300" />
        </div>
      </div>
    </div>
  )
}
