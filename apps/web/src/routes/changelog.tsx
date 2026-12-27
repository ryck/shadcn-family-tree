import { createFileRoute } from "@tanstack/react-router"

import { Eyebrow } from "@/components/eyebrow"
import { InlineText } from "@/components/inline-text"
import { SiteShell } from "@/components/site-shell"
import { formatDay, parseChangelog } from "@/lib/changelog"
import { textLink } from "@/lib/link"
import { site } from "@/lib/site"
// The changelog lives at the repo root, next to the component it describes.
import markdown from "../../../../CHANGELOG.md?raw"

const TITLE = "Changelog — shadcn-family-tree"
const DESCRIPTION =
  "What changed in shadcn-family-tree's component, registry item and site, day by day."
const URL = `${site.url}/changelog`

export const Route = createFileRoute("/changelog")({
  // Overrides the root's page-specific tags; the rest carry over.
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Changelog,
})

const changelog = parseChangelog(markdown)

function Changelog() {
  return (
    <SiteShell>
      <div className="mx-auto flex w-full max-w-5xl gap-10 px-6 py-10">
        {/* Labelled apart from the header's nav (axe: landmark-unique) */}
        <nav
          aria-label="Days"
          className="sticky top-24 hidden h-fit w-44 shrink-0 flex-col gap-1 lg:flex"
        >
          {changelog.days.map((day) => (
            <a
              key={day.date}
              href={`#${day.date}`}
              className="py-1 text-sm text-muted-foreground hover:text-primary"
            >
              {formatDay(day.date)}
            </a>
          ))}
        </nav>

        <main className="min-w-0 flex-1">
          <Eyebrow>Changelog</Eyebrow>
          <h1 className="mt-3 font-heading text-3xl font-medium tracking-tight text-primary">
            What changed, and when
          </h1>
          {changelog.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-2 max-w-xl text-pretty text-muted-foreground"
            >
              <InlineText text={paragraph} />
            </p>
          ))}
          <p className="mt-2 text-sm text-muted-foreground">
            <a
              href={`${site.github}/blob/main/CHANGELOG.md`}
              target="_blank"
              rel="noreferrer"
              className={textLink}
            >
              View on GitHub
            </a>
          </p>

          {changelog.days.map((day) => (
            <section
              key={day.date}
              id={day.date}
              className="mt-12 scroll-mt-24"
            >
              <h2 className="font-heading text-xl font-medium">
                <time dateTime={day.date}>{formatDay(day.date)}</time>
              </h2>
              {day.groups.map((group) => (
                <div key={group.title} className="mt-4">
                  <h3 className="mb-2 font-mono text-xs tracking-[0.2em] text-primary uppercase">
                    {group.title}
                  </h3>
                  <ul className="max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-pretty wrap-anywhere text-muted-foreground">
                    {group.entries.map((entry) => (
                      <li key={entry}>
                        <InlineText text={entry} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </main>
      </div>
    </SiteShell>
  )
}
