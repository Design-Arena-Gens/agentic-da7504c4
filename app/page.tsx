import Link from 'next/link';

const features = [
  {
    title: 'Structured Daily Targets',
    description:
      'Adaptive risk budgeting aligns trade sizing to a configurable daily profit objective while enforcing a firm drawdown ceiling.'
  },
  {
    title: 'Multi-Layer Confirmation',
    description:
      'Combines EMA trend filters with RSI momentum confirmation to focus entries on established impulses and reduce false starts.'
  },
  {
    title: 'Capital Preservation',
    description:
      'Intraday circuit breakers, dynamic trailing stops, and automatic session shutdowns protect equity when volatility surges.'
  }
];

const parameters = [
  { name: 'DailyTargetPercent', value: '2.0', note: 'Compound objective expressed as percent of account balance.' },
  { name: 'MaxDailyDrawdownPercent', value: '1.0', note: 'Shuts trading down if breached.' },
  { name: 'BaseRiskPercent', value: '0.5', note: 'Baseline risk per position; adjusts with volatility.' },
  { name: 'FastEMA', value: '21', note: 'Entry alignment with short-term trend.' },
  { name: 'SlowEMA', value: '55', note: 'Trend bias filter.' },
  { name: 'RSIPeriod', value: '14', note: 'Momentum confirmation window.' }
];

const workflow = [
  'Attach the EA to major FX pairs on the H1 timeframe for the London and NY sessions.',
  'Allow the EA to collect the first candle to establish baseline volatility before activating live orders.',
  'Monitor the on-chart dashboard for live progress toward the daily target and risk stop.',
  'Export the trade journal CSV each week and recalibrate risk parameters to fit current liquidity regimes.'
];

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-6 py-16">
      <section className="space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
          ApexGuard EA
        </span>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Risk-aware MT4 Expert Advisor engineered for disciplined daily compounding
        </h1>
        <p className="max-w-3xl text-lg text-slate-300">
          Deploy the ApexGuard Expert Advisor on MetaTrader 4 to pursue a daily 2% profit objective while enforcing
          airtight intraday drawdown limits. The strategy fuses trend continuation entries, volatility-adjusted position sizing,
          and adaptive trade management to keep performance balanced between growth and preservation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/api/download"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/30 transition hover:bg-sky-300"
          >
            Download MT4 EA (.mq4)
          </Link>
          <a
            href="#parameters"
            className="rounded-md border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-accent hover:text-accent"
          >
            Review Parameters
          </a>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3" id="features">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h2 className="text-xl font-semibold text-accent">{feature.title}</h2>
            <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8" id="parameters">
        <h2 className="text-2xl font-semibold text-slate-100">Key Parameters</h2>
        <p className="mt-2 text-sm text-slate-400">
          These defaults balance assertive targets with conservative risk throttles. Tune them to suit your liquidity and risk
          profile before deploying to a live account.
        </p>
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-800">
          <table className="min-w-full divide-y divide-slate-800">
            <thead className="bg-slate-900/70 text-left text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Parameter</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {parameters.map((parameter) => (
                <tr key={parameter.name} className="bg-slate-950/40">
                  <td className="px-4 py-3 font-medium text-slate-200">{parameter.name}</td>
                  <td className="px-4 py-3 text-slate-300">{parameter.value}</td>
                  <td className="px-4 py-3 text-slate-400">{parameter.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
          <h2 className="text-2xl font-semibold text-slate-100">Deployment Workflow</h2>
          <ol className="mt-6 space-y-4 text-sm text-slate-300">
            {workflow.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent/40 bg-slate-900 text-sm font-semibold text-accent">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <aside className="flex flex-col gap-4 rounded-2xl border border-rose-700/40 bg-rose-950/20 p-6 text-sm text-rose-200">
          <h3 className="text-lg font-semibold text-rose-200">Risk Advisory</h3>
          <p>
            Historical edge does not guarantee future performance. Always validate strategies on demo accounts and size positions
            to withstand adverse market shocks. Daily return targets are aspirational and depend on liquidity, spread, and trader
            discipline.
          </p>
          <p>
            ApexGuard automatically disables new positions when cumulative daily drawdown breaches the configured threshold or
            when the daily target is achieved. Reactivate manually once the new session begins.
          </p>
        </aside>
      </section>
    </main>
  );
}
