import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Experiment Tracking',
    desc: 'Capture every run with metrics, notes, timestamps, and reproducible settings.',
    icon: '📊',
  },
  {
    title: 'Model Comparison',
    desc: 'Compare models side-by-side and instantly identify top performers.',
    icon: '⚖️',
  },
  {
    title: 'Dataset Management',
    desc: 'Organize datasets with source metadata, versions, and usage history.',
    icon: '🗂️',
  },
  {
    title: 'Hyperparameter Logging',
    desc: 'Track learning rates, batch sizes, epochs, and custom knobs per run.',
    icon: '🎛️',
  },
  {
    title: 'Best Model Detection',
    desc: 'Automatically surface best and worst experiments for faster decision-making.',
    icon: '🏆',
  },
  {
    title: 'Team-Ready Workflow',
    desc: 'Standardize experiment records for smooth collaboration and audits.',
    icon: '🤝',
  },
]

const steps = [
  { title: 'Create Account', desc: 'Sign up in seconds and set up your workspace.', icon: '👤' },
  { title: 'Add Experiments', desc: 'Log model, dataset, metrics, and hyperparameters.', icon: '➕' },
  { title: 'Analyze Performance', desc: 'Review trends and pick the best model quickly.', icon: '🔍' },
]

const benefits = [
  'Organized workflow for every AI run',
  'Better insights from centralized metrics',
  'Faster experimentation and iteration cycles',
  'Scalable system as projects and teams grow',
]

function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)] ${className}`}
    >
      {children}
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute top-64 -left-24 h-80 w-80 rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[140px]" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-lg" />
            <span className="font-semibold tracking-wide">AI Experiment Tracking Platform</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-slate-300 hover:text-white transition">Login</Link>
            <Link
              to="/signup"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.03]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-xs font-medium text-cyan-200">
              Built for ML teams and solo builders
            </p>
            <h1 className="text-balance text-4xl font-bold leading-tight md:text-6xl">
              Track, Analyze, and Optimize Your AI Experiments
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-slate-300 md:text-lg">
              Manage datasets, models, and experiments in one powerful platform.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/signup"
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 px-7 py-3 text-sm font-semibold transition hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(56,189,248,0.35)]"
              >
                Get Started
              </Link>
              <a
                href="#dashboard-preview"
                className="rounded-2xl border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                View Demo
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold">Powerful Features</h2>
            <p className="mt-2 text-slate-300">Everything you need to run clean and repeatable AI workflows.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <GlassCard
                key={feature.title}
                className="group p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/10"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-500/30 text-xl">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="dashboard-preview" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold">Dashboard Preview</h2>
            <p className="mt-2 text-slate-300">A clean analytics surface for rapid experiment decisions.</p>
          </div>
          <GlassCard className="p-5 md:p-7">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <GlassCard className="p-5">
                <p className="text-xs uppercase tracking-wider text-slate-400">Best Experiment</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-300">97.42%</p>
                <p className="mt-1 text-sm text-slate-300">ResNet-50 • CIFAR-10</p>
              </GlassCard>
              <GlassCard className="p-5">
                <p className="text-xs uppercase tracking-wider text-slate-400">Avg. Loss</p>
                <p className="mt-2 text-2xl font-semibold text-cyan-300">0.084</p>
                <p className="mt-1 text-sm text-slate-300">Across recent 20 runs</p>
              </GlassCard>
              <GlassCard className="p-5">
                <p className="text-xs uppercase tracking-wider text-slate-400">Active Datasets</p>
                <p className="mt-2 text-2xl font-semibold text-violet-300">12</p>
                <p className="mt-1 text-sm text-slate-300">Versioned and tagged</p>
              </GlassCard>
            </div>

            <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/40">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-white/10 text-slate-400">
                  <tr>
                    {['Model', 'Dataset', 'Accuracy', 'Loss', 'Epochs', 'Date'].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    ['ResNet-50', 'CIFAR-10', '97.42%', '0.061', '30', 'Apr 15'],
                    ['BERT-Base', 'IMDb', '94.10%', '0.093', '8', 'Apr 14'],
                    ['XGBoost-v1', 'Sales', '91.88%', '0.121', '50', 'Apr 13'],
                  ].map((row, i) => (
                    <tr key={row[0]} className="transition hover:bg-white/5">
                      {row.map((cell) => (
                        <td
                          key={cell + i}
                          className={`px-4 py-3 ${cell.includes('%') ? 'font-semibold text-cyan-200' : 'text-slate-200'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((step, idx) => (
              <GlassCard key={step.title} className="relative p-6 text-center transition hover:-translate-y-1">
                <span className="absolute right-4 top-4 text-xs text-slate-400">Step {idx + 1}</span>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-500/30 text-2xl">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.desc}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12">
          <GlassCard className="p-8 md:p-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h2 className="text-3xl font-semibold">Why teams choose this platform</h2>
                <p className="mt-3 text-slate-300">
                  From first baseline to production candidate, keep your entire experimentation lifecycle clear and measurable.
                </p>
              </div>
              <ul className="space-y-3">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20 text-xs text-emerald-300">
                      ✓
                    </span>
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <GlassCard className="p-10 text-center">
            <h2 className="text-3xl font-semibold md:text-4xl">Start Tracking Your AI Experiments Today</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-300">
              Join builders shipping better models with structured experimentation and instant insights.
            </p>
            <Link
              to="/signup"
              className="mt-7 inline-flex rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 px-7 py-3 text-sm font-semibold transition hover:scale-[1.03]"
            >
              Sign Up Now
            </Link>
          </GlassCard>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-400 md:flex-row">
          <p>AI Experiment Tracking Platform</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition">
              GitHub
            </a>
            <a href="mailto:contact@aiexperimenttrack.com" className="hover:text-white transition">
              contact@aiexperimenttrack.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

