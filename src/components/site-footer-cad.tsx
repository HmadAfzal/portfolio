import { LICENSE, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

// Imported here rather than through `@/config/site`, which client components
// pull in, to keep the manifest out of client bundles.
import packageJson from "../../package.json"
import { SiteSignature } from "./site-signature"

const INSPIRED_BY = [
  "chanhdai.com",
  "Tailwind CSS",
  "shadcn/ui",
  "Vercel",
  "Apple",
  "Making Software",
]

const SITE_SUBTITLE = packageJson.description

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link-underline" href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

export function SiteFooterCad() {
  const githubLink = SOCIAL.github
  const discordLink = SOCIAL.discord

  const build = getBuildInfo()
  const stack = getStack()

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 px-4 py-3">
            <span className="text-3xl/none font-medium text-background [-webkit-text-stroke:1px_var(--foreground)] [paint-order:stroke_fill]">
              {USER.displayName}
            </span>
            <span className="text-sm text-muted-foreground">
              {SITE_SUBTITLE}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Crafted by">
              <ExtLink href={githubLink.href}>@{githubLink.handle}</ExtLink>
            </Field>

            <Field label="Build">
              <BuildValue build={build} />
            </Field>

            <Field label="Date">
              <time dateTime={build.date}>{build.date}</time>
            </Field>

            <Field label="Based in">{USER.address}</Field>

            <Field label="Framework">
              <ExtLink href="https://nextjs.org">Next.js</ExtLink>
            </Field>

            <Field label="Source code">
              <ExtLink href={SOURCE_CODE_GITHUB_URL}>GitHub</ExtLink>
            </Field>

            <Field label="License">
              <ExtLink href={LICENSE.url}>{LICENSE.name}</ExtLink>
            </Field>

            <Field label="Typeface">
              <ExtLink href="https://vercel.com/font">Geist</ExtLink>
            </Field>

            <Field className="col-span-2" label="Stack">
              <ul className="flex flex-col gap-1">
                {stack.map(({ name, version }) => (
                  <li key={name}>
                    {name}@{version}
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Links">
              <ul className="flex flex-col gap-1">
                <li>
                  <ExtLink href={githubLink.href}>GitHub</ExtLink>
                </li>
                <li>
                  <ExtLink href={discordLink.href}>Discord</ExtLink>
                </li>
              </ul>
            </Field>

            <Field label="Approved by">
              <div className="flex h-full flex-col justify-end gap-2">
                <SiteSignature className="self-start" />
                <span className="border-t border-line pt-2 font-sans text-sm/none font-medium tracking-wide uppercase">
                  {USER.displayName}
                </span>
              </div>
            </Field>

            <Field className="col-span-2 md:col-span-4" label="Inspired by">
              <ol className="-mx-4 grid grid-cols-2 gap-x-px gap-y-1 md:grid-cols-3">
                {INSPIRED_BY.map((name) => (
                  <li className="px-4" key={name}>
                    {name}
                  </li>
                ))}
              </ol>
            </Field>
          </dl>
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">unavailable</span>
  }

  return (
    <>
      {build.commitUrl ? (
        <a
          className="link-underline"
          href={build.commitUrl}
          target="_blank"
          rel="noopener"
        >
          {build.commitShortSha}
        </a>
      ) : (
        build.commitShortSha
      )}

      {build.environment !== "production" && (
        <span className="text-muted-foreground">
          {" "}
          ({build.environment === "development" ? "local" : build.environment})
        </span>
      )}
    </>
  )
}

function Field({
  className,
  label,
  children,
}: {
  className?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className
      )}
    >
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  )
}
