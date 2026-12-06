export type SponsorLocale = 'en' | 'id'

/**
 * @zettly-code PL-KENARI-SPONSOR-DATA-001
 * @purpose Single source of truth for sponsor acknowledgements, bilingual copy, official asset paths, and HTTPS links.
 */

export interface Sponsor {
  id: string
  name: string
  logoSrc: string
  logoWidth: number
  logoHeight: number
  markSrc: string
  website: string
  grant: string
  eyebrow: Record<SponsorLocale, string>
  body: Record<SponsorLocale, string>
  websiteLabel: Record<SponsorLocale, string>
  grantLabel: Record<SponsorLocale, string>
}

/**
 * Public sponsor acknowledgements.
 *
 * kenari assets come from https://kenari.id/docs/media-kit and must be used
 * unmodified: lowercase wordmark, ink `#241F1B` plus brick `#B5362A`, flat
 * colors only, and clear space at least as tall as the accent square.
 */
export const sponsors: Array<Sponsor> = [
  {
    id: 'kenari',
    name: 'kenari',
    logoSrc: '/brand/kenari-lockup.png',
    logoWidth: 1600,
    logoHeight: 500,
    markSrc: '/brand/kenari-mark.png',
    website: 'https://kenari.id',
    grant: 'https://grant.kenari.id/',
    eyebrow: { en: 'Supported by', id: 'Didukung oleh' },
    body: {
      en: 'kenari supports ProgramingLive through the kenari Grant program, which gives open-source projects access to the kenari AI platform. This support helps us keep the website, curriculum, and developer tooling publicly maintained.',
      id: 'kenari mendukung ProgramingLive melalui program kenari Grant, yang memberi proyek open source akses ke platform AI kenari. Dukungan ini membantu kami menjaga situs, kurikulum, dan perkakas pengembang tetap terbuka dan terpelihara.',
    },
    websiteLabel: { en: 'Visit kenari.id ↗', id: 'Kunjungi kenari.id ↗' },
    grantLabel: { en: 'kenari Grant for open source ↗', id: 'kenari Grant untuk open source ↗' },
  },
]
