import { ArrowRight, Check, ExternalLink, ShieldCheck } from 'lucide-react';
import { languages, getLocaleCopy } from '../lib/i18n';
import { guides } from './components/BlogContent';
import { DownloaderPanel } from './components/DownloaderPanel';
import { LanguageSelector } from './components/LanguageSelector';

const edgeUrl = 'https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae';
const firefoxUrl = 'https://addons.mozilla.org/addon/kikpin-pinterest-downloader/';
const saasHubUrl = 'https://www.saashub.com/kikpin-alternatives';
const trustpilotUrl = 'https://www.trustpilot.com/review/kikpin.me';
const guideCards = guides.slice(0, 3).map(({ slug, title, category, readTime, date, coverAlt }) => [slug, title, category, readTime, date, coverAlt]);

export default function LocalizedHome({ locale = 'en' }) {
  const copy = getLocaleCopy(locale) || getLocaleCopy('en');
  const homepageFeatures = locale === 'en'
    ? [
        [copy.formats[0], 'Paste a public Pin link and download the video file Pinterest provides. Audio stays when it is in the source.'],
        [copy.formats[1], 'Idea Pins can contain several scenes. Use the Pin’s share link to see the clips and audio that are available.'],
        [copy.formats[4], 'Save the image at its available source dimensions. KikPin does not add a watermark or upscale it.'],
      ]
    : [copy.formats[0], copy.formats[1], copy.formats[4]].map((feature) => [feature, copy.subtitle]);

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-[#F4F4F6]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="/" className="flex shrink-0 items-center gap-2.5 rounded-md text-lg font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
            <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-[#E60023] text-sm font-extrabold">KP</span>KikPin
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-medium text-zinc-400 md:flex">
            <a className="hover:text-white" href="/pinterest-video-downloader">Video</a>
            <a className="hover:text-white" href="/pinterest-image-downloader">Images</a>
            <a className="hover:text-white" href="/pinterest-gif-downloader">GIFs</a>
            <a className="hover:text-white" href="/pinterest-idea-pin-downloader">Idea Pins</a>
            <a className="hover:text-white" href="/blog">Blog</a>
            <a className="hover:text-white" href="/compare">Compare</a>
          </nav>
          <LanguageSelector locale={locale} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        <DownloaderPanel copy={copy} />

        <section aria-label="Verified and listed on" className="mt-10 border-y border-white/10 py-5">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">Verified &amp; Listed On</h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {[
              { label: 'Live on Microsoft Edge Add-ons', href: edgeUrl, accent: 'group-hover:text-sky-400' },
              { label: 'Live on Firefox Add-ons', href: firefoxUrl, accent: 'group-hover:text-orange-400' },
              { label: 'KikPin on SaaSHub', href: saasHubUrl, accent: 'group-hover:text-indigo-300' },
              { label: 'Review KikPin on Trustpilot', href: trustpilotUrl, accent: 'group-hover:text-emerald-400' },
            ].map((listing) => (
              <a key={listing.label} href={listing.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-10 items-center rounded-lg border border-white/[0.08] bg-white/[0.025] px-4 py-2 text-xs font-semibold text-zinc-400 transition-colors hover:border-white/20 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">
                <span className={`grayscale transition-[filter,color] ${listing.accent}`}>{listing.label}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div><p className="text-xs font-semibold uppercase tracking-wide text-zinc-300">{copy.extensionTitle}</p><p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">{copy.extensionText}</p></div>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
            <a href={edgeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E60023] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#c9001f]">Get for Microsoft Edge<ExternalLink aria-hidden="true" className="size-4" /></a>
            <a href={firefoxUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:bg-white/5">Get for Firefox<ExternalLink aria-hidden="true" className="size-4" /></a>
          </div>
        </section>

        <section className="mt-14"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">KikPin</p><h2 className="mt-2 text-2xl font-bold text-white">{copy.whyTitle}</h2><p className="mt-2 text-sm leading-relaxed text-zinc-400">{copy.whyText}</p></div><ul className="mt-5 grid gap-3 md:grid-cols-3">{homepageFeatures.map(([feature, description]) => <li key={feature} className="rounded-xl border border-white/[0.08] bg-[#141418] p-5"><Check aria-hidden="true" className="size-5 text-zinc-400" /><h3 className="mt-3 text-sm font-semibold text-white">{feature}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p></li>)}</ul><div className="mt-6 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[560px] text-left text-sm"><caption className="sr-only">KikPin compared with typical ad-heavy downloaders</caption><thead className="bg-[#141418] text-xs uppercase tracking-wide text-zinc-400"><tr><th scope="col" className="px-4 py-3">What matters</th><th scope="col" className="px-4 py-3 text-white">KikPin</th><th scope="col" className="px-4 py-3">Typical downloader</th></tr></thead><tbody className="divide-y divide-white/10"><tr><th scope="row" className="px-4 py-3 font-medium text-white">Pop-ups and login</th><td className="px-4 py-3 text-zinc-300">No pop-ups · no login</td><td className="px-4 py-3 text-zinc-500">Ads and signup vary</td></tr><tr><th scope="row" className="px-4 py-3 font-medium text-white">Source quality and audio</th><td className="px-4 py-3 text-zinc-300">Original source; Idea Pin audio when available</td><td className="px-4 py-3 text-zinc-500">Quality and audio handling vary</td></tr><tr><th scope="row" className="px-4 py-3 font-medium text-white">Edge extension permissions</th><td className="px-4 py-3 text-zinc-300">Manifest V3 · activeTab-only</td><td className="px-4 py-3 text-zinc-500">Permissions vary</td></tr></tbody></table></div></section>

        <section className="mt-14"><h2 className="text-2xl font-bold text-white">{copy.devicesTitle}</h2><div className="mt-5 grid gap-3 md:grid-cols-3">{[['android', copy.android, copy.deviceAndroid], ['ios', copy.ios, copy.deviceIos], ['desktop', copy.desktop, copy.deviceDesktop]].map(([id, title, body]) => <article key={id} className="rounded-xl border border-white/10 bg-[#141418] p-5"><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p></article>)}</div></section>

        <section className="mt-14 rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-7"><h2 className="text-2xl font-bold text-white">{copy.formatsTitle}</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{copy.formats.map((format) => <li key={format} className="flex items-center gap-3 rounded-xl border border-white/5 bg-black/20 p-4 text-sm text-zinc-300"><Check aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />{format}</li>)}</ul><a href="/supported-urls" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-zinc-400">Supported links and formats <ArrowRight aria-hidden="true" className="size-4" /></a></section>

        <section className="mt-14"><div className="flex items-end justify-between gap-4"><h2 className="text-2xl font-bold text-white">{copy.blogTitle}</h2><a href="/blog" className="text-sm font-semibold text-zinc-300 hover:text-white">{copy.blogLink} <ArrowRight aria-hidden="true" className="ml-1 inline size-4" /></a></div><div className="mt-5 grid gap-3 md:grid-cols-3">{guideCards.map(([slug, title, category, time, date, coverAlt]) => <a key={slug} href={`/blog/${slug}`} className="overflow-hidden rounded-xl border border-white/10 bg-[#141418] transition-colors hover:border-[#E60023]/40"><img src={`/images/blog/${slug}.svg`} alt={coverAlt} width="1200" height="675" loading="lazy" decoding="async" className="aspect-video w-full border-b border-white/10 object-cover"/><div className="p-5"><p className="text-xs font-semibold text-zinc-400">{category} · {time}</p><h3 className="mt-3 text-base font-bold leading-snug text-white">{title}</h3><p className="mt-3 text-xs text-zinc-500">{date}</p></div></a>)}</div></section>

        <section id="faq" className="mt-14"><h2 className="text-2xl font-bold text-white">{copy.faqTitle}</h2><div className="mt-5 divide-y divide-white/10 border-y border-white/10">{copy.faqs.map(([question, answer]) => <details key={question} className="group py-4"><summary className="cursor-pointer list-none text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]">{question}<span className="float-right text-zinc-400 group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">{answer}</p></details>)}</div></section>
      </main>

      <footer className="border-t border-white/10 bg-[#0A0A0C]"><div className="mx-auto max-w-6xl px-4 py-10 sm:px-6"><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_2fr]">
        <div><a href="/" className="flex items-center gap-2 text-lg font-bold text-white"><span className="flex size-7 items-center justify-center rounded-lg bg-[#E60023] text-xs">KP</span>KikPin</a><p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">A small, independently built tool for saving public Pinterest media.</p><p className="mt-3 text-xs text-zinc-500">Built &amp; maintained by an indie developer · <a className="underline underline-offset-4 hover:text-zinc-300" href="mailto:support@kikpin.me">support@kikpin.me</a></p><a href={trustpilotUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-200 hover:border-[#00B67A]/50"><span aria-hidden="true" className="text-[#00B67A]">★</span>Review us on Trustpilot</a><a href="https://newtool.site/item/kikpin?utm_source=kikpin.me" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Featured on NewTool.site"><img src="https://newtool.site/badges/newtool-light.svg" alt="Featured on NewTool.site" width={160} height={54} loading="lazy" decoding="async" className="h-[54px] w-[160px]" /></a></div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">{[[copy.footerTools, [['Video Downloader', '/pinterest-video-downloader'], ['Image Downloader', '/pinterest-image-downloader'], ['GIF Downloader', '/pinterest-gif-downloader'], ['Story Downloader', '/pinterest-story-downloader'], ['Carousel Downloader', '/pinterest-carousel-downloader'], ['Idea Pin Downloader', '/pinterest-idea-pin-downloader'], ['Browser Extension', '/extension']]], [copy.footerResources, [['Blog', '/blog'], ['Guides', '/how-to-download-pinterest-videos'], ['Supported URLs', '/supported-urls'], ['Compare', '/compare'], ['Glossary', '/glossary'], ['Pricing', '/pricing'], ['FAQ', '/#faq']]], [copy.footerCompany, [['Why Us', '/why-kikpin'], ['Contact', '/contact'], ['Terms', '/terms'], ['Privacy', '/privacy']]]].map(([heading, links]) => <nav key={heading} aria-label={heading}><h2 className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-300">{heading}</h2><ul className="mt-4 grid gap-3">{links.map(([label, href]) => <li key={href}><a href={href} className="text-xs text-zinc-500 hover:text-white">{label}</a></li>)}</ul></nav>)}</div>
      </div><div className="mt-9 border-t border-white/10 pt-5"><p className="text-xs text-zinc-500">© 2026 KikPin. All rights reserved. KikPin is independent and not affiliated with Pinterest.</p><nav aria-label={copy.footerLanguage} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">{languages.map((language) => <a key={language.code} lang={language.code} href={language.href} className={`underline-offset-4 hover:text-white ${language.code === locale ? 'text-white' : 'text-zinc-500'}`}>{language.native}</a>)}</nav><nav aria-label="Site hubs" className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-xs text-zinc-500"><a href="/compare">Compare Hub</a><span>·</span><a href="/#faq">FAQ</a><span>·</span><a href="/glossary">Glossary Hub</a><span>·</span><a href="/how-to-download-pinterest-videos">Guides Hub</a><span>·</span><a href="/pinterest-video-downloader">Tools</a></nav><p className="mt-3 flex items-center gap-2 text-xs text-zinc-600"><ShieldCheck aria-hidden="true" className="size-3.5" />Save only content you own or have permission to use.</p><div className="mt-4 flex flex-wrap items-center gap-4"><a href="https://dofollow.tools" target="_blank" rel="noopener noreferrer" aria-label="Featured on Dofollow.Tools"><img src="https://dofollow.tools/badge/badge_dark.svg" alt="Featured on Dofollow.Tools" width="200" height="54" /></a><a href="https://openhunts.com" target="_blank" rel="noopener noreferrer" title="OpenHunts Club"><img alt="OpenHunts Club Member" height="105" src="https://cdn.openhunts.com/badges/club.webp" style={{ width: '195px', height: 'auto' }} width="486" /></a><a href="https://www.saashub.com/kikpin?utm_source=badge&utm_campaign=badge&utm_content=kikpin&badge_variant=color&badge_kind=approved" target="_blank" rel="noopener noreferrer" aria-label="KikPin badge on SaaSHub" className="inline-flex max-w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><img src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1" alt="KikPin badge" style={{ maxWidth: 150 }} loading="lazy" /></a></div></div></div></footer>
      <a href="/contact" aria-label="Contact KikPin support" className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full border border-[#E60023] bg-[#E60023] text-white transition-colors hover:bg-[#c9001f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><span aria-hidden="true" className="text-lg">↗</span></a>
    </div>
  );
}
