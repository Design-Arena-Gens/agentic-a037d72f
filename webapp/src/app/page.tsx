import { AlertsTable } from '@/components/alerts-table';
import { AnalystActivity } from '@/components/analyst-activity';
import { DomainPosture } from '@/components/domain-posture';
import { MailSourceBreakdown } from '@/components/mail-source-breakdown';
import { ResponseRunbooks } from '@/components/response-runbooks';
import { StatCard } from '@/components/stat-card';
import { ThreatIntelPanel } from '@/components/threat-intel-panel';
import { TrendChart } from '@/components/trend-chart';
import {
  analystActivity,
  domainPosture,
  emailVolume,
  mailSources,
  responseRunbooks,
  summary,
  threatAlerts,
  threatIntelHighlights,
} from '@/lib/mockData';

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl space-y-10 px-6 py-12 sm:px-10">
      <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/40">VIGILANT MAILGUARD</p>
          <h1 className="mt-2 text-4xl font-semibold text-white md:text-5xl">Email threat monitoring command</h1>
          <p className="mt-4 max-w-2xl text-sm text-white/60">
            Unified visibility across inbound, outbound, and lateral mail flow with automated response cues for your
            security operations center.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-white/10 px-4 py-2 text-white/70">Last sync {new Date().toLocaleTimeString()}</span>
          <span className="rounded-full bg-emerald-500/10 px-4 py-2 font-medium text-emerald-200">Resilience status · Optimal</span>
          <button className="rounded-full border border-white/30 bg-white/5 px-4 py-2 font-medium text-white hover:bg-white/10">
            Export intelligence
          </button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total processed (24h)"
          value={summary.totalVolume.toLocaleString()}
          trend={{ label: 'vs. baseline', value: '+4.2%', positive: true }}
        />
        <StatCard
          title="Threats blocked"
          value={summary.threatsBlocked.toLocaleString()}
          trend={{ label: 'alert fatigue', value: '-12%', positive: true }}
          accent="bg-rose-500/40"
        />
        <StatCard
          title="Quarantine queue"
          value={`${summary.quarantine}`}
          trend={{ label: 'auto-release', value: '18 pending', positive: false }}
          accent="bg-amber-400/40"
        />
        <StatCard
          title="Spoof attempts"
          value={`${summary.spoofAttempts}`}
          trend={{ label: 'policy escalation', value: '+2 playbooks', positive: true }}
          accent="bg-sky-400/40"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <TrendChart data={emailVolume} />
        <MailSourceBreakdown sources={mailSources} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.8fr,1fr]">
        <AlertsTable alerts={threatAlerts} />
        <div className="space-y-6">
          <ThreatIntelPanel items={threatIntelHighlights} />
          <AnalystActivity items={analystActivity} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
        <ResponseRunbooks runbooks={responseRunbooks} />
        <DomainPosture domains={domainPosture} />
      </section>

      <footer className="border-t border-white/10 pt-6 text-xs text-white/40">
        <p>Telemetry retained for 180 days · DMARC forensic forwarding enabled · SOC shift coverage on-call</p>
      </footer>
    </main>
  );
}
