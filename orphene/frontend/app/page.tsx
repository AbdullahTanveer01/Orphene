import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6">
      <section className="orphene-card grid w-full gap-6 p-8 md:grid-cols-2">
        <div className="space-y-4">
          <p className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs text-orange-200">
            Orphene MedTech Workspace
          </p>
          <h1 className="text-4xl font-semibold">Pressure Insight Platform</h1>
          <p className="text-sm text-zinc-300">
            Next.js + Tailwind frontend experience for heatmaps, trends, reports, and role-based monitoring workflows.
          </p>
          <div className="flex gap-3">
            <Link href="/workspace" className="rounded-xl bg-orange-300 px-4 py-2 font-medium text-zinc-900">
              Open Workspace
            </Link>
            <Link href="/auth/login" className="rounded-xl border border-white/20 px-4 py-2">
              Login Screen
            </Link>
          </div>
        </div>
        <div className="orphene-card p-6">
          <h2 className="text-lg font-medium">Frontend Modules</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
            <li>Overview KPIs and chart mix</li>
            <li>Monitoring heatmap and trends</li>
            <li>Reporting snapshots</li>
            <li>Collaboration feed and notes</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
