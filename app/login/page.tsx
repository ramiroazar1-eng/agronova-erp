import { loginAction } from "@/lib/auth";

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const error = params?.error;

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-2xl">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500">
            <span className="text-sm font-bold text-white">AN</span>
          </div>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white">
            Ingresar al ERP
          </h1>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Acceso interno para AgroNova Workspace y operación.
          </p>
        </div>

        {error ? (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error === "missing"
              ? "Completá email y contraseña."
              : "Email o contraseña incorrectos."}
          </div>
        ) : null}

        <form action={loginAction} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Email
            </label>

            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="usuario@email.com"
              className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60"
            />
          </div>

          <div>
            <label className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Contraseña
            </label>

            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-amber-500/60"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
          >
            Ingresar
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-600">
          Uso interno · AgroNova ERP
        </p>
      </div>
    </main>
  );
}
