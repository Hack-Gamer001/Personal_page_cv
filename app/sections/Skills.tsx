import { SKILL_GROUPS, OS_LIST } from "@/app/lib/content";

interface SkillsProps {
  t: (key: string) => string;
}

/**
 * Habilidades: categorías con íconos representativos y systems operativos.
 */
export default function Skills({ t }: SkillsProps) {
  return (
    <section id="habilidades" aria-labelledby="habilidades-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">02</p>
          <h2 id="habilidades-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted">
            {t("subtitle")}
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <dl key={group.category} className="border-t border-line pt-4">
              <dt className="font-display text-sm font-bold text-ink">
                {t(`categories.${group.category.toLowerCase().replace(/\s+/g, "")}`)}
              </dt>
              <dd className="mt-2 grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:text-accent hover:border-brand"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </dl>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <h3 className="font-display text-sm font-bold text-ink">{t("os")}</h3>
          <ul className="mt-4 grid gap-2 overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {OS_LIST.map((os) => (
              <li key={os.name} className="bg-surface">
                <a
                  href={os.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-4 rounded-lg transition-colors duration-150 hover:bg-raised hover:text-accent"
                >
                  <span className="text-sm font-semibold text-ink">{os.name}</span>
                  <span className="text-xs text-muted">{os.use}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
