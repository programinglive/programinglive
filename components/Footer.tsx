import Link from 'next/link'
import { SponsorFooterCredit } from './Sponsors'

/**
 * @zettly-code PL-KENARI-SPONSOR-FOOTER-001
 * @purpose Show the compact kenari sponsor credit in the site footer for every bilingual page.
 */

const groupsEn = [
  { title: 'Platform', links: [['Programs', '/programs'], ['Learn', '/learn'], ['Open Source', '/open-source'], ['Roadmap', '/roadmap']] },
  { title: 'Organization', links: [['About', '/about'], ['Impact', '/impact'], ['Partners', '/partners'], ['Blog', '/blog']] },
  { title: 'Trust', links: [['Transparency', '/about#transparency'], ['Privacy', '/privacy-policy'], ['Terms', '/terms'], ['Guidelines', '/guidelines']] },
]

const groupsId = [
  { title: 'Platform', links: [['Program', '/id/programs'], ['Belajar', '/id/learn'], ['Open Source', '/id/open-source'], ['Roadmap', '/id/roadmap']] },
  { title: 'Organisasi', links: [['Tentang', '/id/about'], ['Dampak', '/id/impact'], ['Mitra', '/id/partners'], ['Blog', '/id/blog']] },
  { title: 'Kepercayaan', links: [['Transparansi', '/id/about#transparency'], ['Privasi', '/privacy-policy'], ['Ketentuan', '/terms'], ['Panduan Komunitas', '/guidelines']] },
]

export default function Footer({ locale = 'en' }: { locale?: 'en' | 'id' }) {
  const isId = locale === 'id'
  const groups = isId ? groupsId : groupsEn

  return (
    <footer className="mt-20 border-t border-slate-200 py-12 text-sm text-slate-600">
      <div className="grid gap-10 md:grid-cols-[1.4fr_2fr]">
        <div className="max-w-sm">
          <p className="text-base font-semibold text-slate-950">ProgramingLive</p>
          <p className="mt-3 leading-6">
            {isId
              ? 'Membangun jalur dari belajar menuju kesempatan melalui pendidikan teknologi yang mudah diakses.'
              : 'Building pathways from learning to opportunity through accessible technology education.'}
          </p>
          <a className="mt-5 inline-flex font-semibold text-cyan-800 hover:text-cyan-950" href="mailto:creative@programinglive.com">creative@programinglive.com</a>
          <SponsorFooterCredit locale={locale} />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="font-semibold text-slate-950">{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map(([label, href]) => <li key={href}><Link className="hover:text-slate-950" href={href}>{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} ProgramingLive. {isId ? 'Pembelajaran terbuka, dibangun secara transparan.' : 'Open learning, built transparently.'}</p>
        <a href="https://github.com/programinglive" target="_blank" rel="noreferrer" className="font-semibold hover:text-slate-950">GitHub ↗</a>
      </div>
    </footer>
  )
}
