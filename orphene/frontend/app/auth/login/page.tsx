import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6">
      <section className="orphene-card grid w-full gap-6 p-8 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-widest text-orange-200">Orphene Auth</p>
          <h1 className="mt-3 text-3xl font-semibold">Sign in to workspace</h1>
          <p className="mt-3 text-sm text-zinc-300">Role-aware access for patient, clinician, and admin views.</p>
        </div>
        <form className="space-y-3">
          <input className="w-full rounded-xl border border-white/20 bg-black/20 p-3" placeholder="Email" />
          <input className="w-full rounded-xl border border-white/20 bg-black/20 p-3" type="password" placeholder="Password" />
          <button className="w-full rounded-xl bg-orange-300 px-4 py-2 font-medium text-zinc-900">Sign In</button>
          <Link href="/workspace" className="block text-center text-sm text-zinc-300 underline">
            Continue to workspace preview
          </Link>
        </form>
      </section>
    </main>
  );
}
