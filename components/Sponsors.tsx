import { sponsors, type SponsorLocale } from '../data/sponsors'

/**
 * @zettly-code PL-KENARI-SPONSOR-COMPONENT-001
 * @purpose Render the brand-compliant kenari sponsor card and footer credit with accessible, mobile-first links.
 */

/**
 * Sponsor acknowledgement card. The surrounding page owns spacing so the same
 * card can be used on the homepage and inside the open-source project index.
 */
export function SponsorCard({ locale = 'en' }: { locale?: SponsorLocale }) {
  return (
    <div className="grid gap-8">
      {sponsors.map((sponsor) => (
        <article
          key={sponsor.id}
          className="grid gap-8 rounded-3xl border border-[#ECDFD2] bg-[#FBF6EE] p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:items-center"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B5362A]">{sponsor.eyebrow[locale]}</p>
            <a
              href={sponsor.website}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5362A]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sponsor.logoSrc} alt={sponsor.name} width={sponsor.logoWidth} height={sponsor.logoHeight} className="h-11 w-auto sm:h-14" />
            </a>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6B5D51] sm:text-base">{sponsor.body[locale]}</p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={sponsor.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#B5362A] px-5 py-2.5 text-sm font-semibold text-[#FFF4F0] transition-colors hover:bg-[#8F2A20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241F1B]"
            >
              {sponsor.websiteLabel[locale]}
            </a>
            <a
              href={sponsor.grant}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#B5362A]/35 bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#241F1B] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#241F1B]"
            >
              {sponsor.grantLabel[locale]}
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}

/** Compact acknowledgement used in the site footer. */
export function SponsorFooterCredit({ locale = 'en' }: { locale?: SponsorLocale }) {
  const sponsor = sponsors[0]
  if (!sponsor) return null

  return (
    <p className="mt-5 flex items-center gap-2 text-xs text-slate-600">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={sponsor.markSrc} alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-md" />
      <span>
        {locale === 'id' ? 'Didukung oleh ' : 'Supported by '}
        <a href={sponsor.website} target="_blank" rel="noreferrer" className="font-semibold text-slate-800 hover:text-slate-950">
          kenari
        </a>
      </span>
    </p>
  )
}
