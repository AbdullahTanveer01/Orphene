"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/sidebar";
import { ReportChart, TrendChart } from "@/components/charts";

function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="orphene-card p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function WorkspacePage() {
  const [section, setSection] = useState("Overview");
  const heatmap = useMemo(
    () => Array.from({ length: 12 }, () => Array.from({ length: 12 }, () => Math.floor(Math.random() * 100))),
    []
  );

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-4 p-4 md:grid-cols-[240px_1fr]">
      <Sidebar active={section} onChange={setSection} />
      <div className="space-y-4">
        <SectionBlock title={section}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="orphene-card p-4">
              <h3 className="text-sm font-medium">Pressure Heatmap</h3>
              <div className="mt-3 grid grid-cols-12 gap-1">
                {heatmap.flat().map((v, i) => (
                  <span key={i} className="h-3 rounded-sm" style={{ backgroundColor: `hsl(${220 - v * 2}, 80%, 55%)` }} />
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              <div className="orphene-card p-4">
                <p className="text-xs text-zinc-400">Latest PPI</p>
                <p className="text-3xl font-semibold">1490</p>
              </div>
              <div className="orphene-card p-4">
                <p className="text-xs text-zinc-400">Contact Area %</p>
                <p className="text-3xl font-semibold">24%</p>
              </div>
            </div>
          </div>
        </SectionBlock>
        <div className="grid gap-4 md:grid-cols-2">
          <TrendChart />
          <ReportChart />
        </div>
      </div>
    </main>
  );
}
