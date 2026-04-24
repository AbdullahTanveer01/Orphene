"use client";

const sections = ["Overview", "Monitoring", "Reports", "Collaboration", "Profile", "Admin"];

export default function Sidebar({
  active,
  onChange,
}: {
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <aside className="orphene-card h-fit space-y-2 p-4">
      <h2 className="text-lg font-semibold">Orphene</h2>
      <p className="text-xs text-zinc-400">Workspace Navigation</p>
      {sections.map((section) => (
        <button
          key={section}
          onClick={() => onChange(section)}
          className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
            active === section ? "bg-orange-300 text-zinc-900" : "bg-white/5 text-zinc-200"
          }`}
        >
          {section}
        </button>
      ))}
    </aside>
  );
}
