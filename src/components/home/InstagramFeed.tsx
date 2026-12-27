import { ArrowUpRight, Facebook, Instagram } from 'lucide-react'
import Image from 'next/image'
import { SITE } from '@/lib/seo.config'

const POSTS = [
  {
    href: 'https://www.instagram.com/p/Ddgt0AzJBI5/',
    src: '/social/bakya-silver-chain.webp',
    alt: 'Bakya silver chain on purple velvet — Timeless Style for Every Occasion',
  },
  {
    href: 'https://www.instagram.com/p/Dddd9xxz2H4/',
    src: '/social/bakya-heart-ring.png',
    alt: 'Bakya heart design silver ring — A Symbol of Everlasting Love',
  },
]

export default function InstagramFeed() {
  return (
    <section aria-labelledby="social-heading" className="bg-[#FAF8F5] px-4 py-8 sm:px-6 md:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <h2 id="social-heading" className="font-playfair text-3xl font-bold text-[#230532] md:text-[42px]">Follow Our Journey</h2>
          <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-base text-stone-600 underline-offset-4 hover:underline">@bakya_jewellery on Instagram</a>
        </div>
        <div className="mx-auto grid max-w-2xl grid-cols-2 items-start gap-3 sm:gap-6">
          {POSTS.map(post => (
            <a key={post.href} href={post.href} target="_blank" rel="noopener noreferrer"
              aria-label={`View Instagram post: ${post.alt} (opens in a new tab)`}
              className="group relative block aspect-[4/5] overflow-hidden bg-[#230532] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A641E]">
              <Image src={post.src} alt={post.alt} fill sizes="(max-width: 672px) 50vw, 324px" className="object-contain" />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#230532]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Instagram size={34} className="text-white" aria-hidden="true" />
              </span>
              <span className="absolute right-2 top-2 rounded-full bg-[#230532]/80 p-2 text-white sm:right-3 sm:top-3"><Instagram size={16} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {[
            { name: 'Instagram', handle: '@bakya_jewellery', href: SITE.social.instagram, icon: Instagram },
            { name: 'Facebook', handle: 'Bakya on Facebook', href: SITE.social.facebook, icon: Facebook },
          ].map(({ name, handle, href, icon: Icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer"
              aria-label={`Visit Bakya on ${name} (opens in a new tab)`}
              title={handle}
              className="inline-flex items-center gap-2 rounded-full border border-[#230532]/20 px-5 py-3 text-sm text-[#230532] transition-colors hover:bg-[#230532] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A641E]">
              <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
              Follow on {name}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
