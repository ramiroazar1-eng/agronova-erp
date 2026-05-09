type WorkspaceSectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function WorkspaceSectionHeader({
  eyebrow,
  title,
  description,
}: WorkspaceSectionHeaderProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#171a20] p-6">
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
          {eyebrow}
        </p>
      ) : null}

      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
        {title}
      </h1>

      {description ? (
        <p className="mt-3 max-w-4xl text-sm leading-6 text-zinc-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
