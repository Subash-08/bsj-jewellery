import { generateSeo } from '@/lib/seo/metadata';
import { notFound } from 'next/navigation';
import { SchemaScript } from '@/components/seo/SchemaScript';
import type { Metadata } from 'next'
import { SITE, BLOG_CONFIG } from '@/lib/seo.config'
import { getPaginatedPosts, getPublishedPosts } from '@/lib/blog'
import { blogListSchema, webPageSchema } from '@/lib/schema'
import BlogGrid from '@/components/blog/BlogGrid'
import BlogPagination from '@/components/blog/BlogPagination'
import BlogCategoryFilter from '@/components/blog/BlogCategoryFilter'
import BlogSidebar from '@/components/blog/BlogSidebar'

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page: raw } = await searchParams;
  const page = raw === undefined ? 1 : Number(raw);
  const { meta } = getPaginatedPosts(1);
  if (!Number.isSafeInteger(page) || page < 1 || page > meta.totalPages) return { robots: { index: false } };
  return generateSeo({ title: page > 1 ? `Silver Jewellery Guides — Page ${page}` : 'Silver Jewellery Guides & Care | Bakya Journal', description: BLOG_CONFIG.description, path: page > 1 ? `/blog?page=${page}` : '/blog', image: '/og-blog.jpg' });
}

export const revalidate = 3600

interface Props {
  searchParams: Promise<{ page?: string }>
}

export default async function BlogListPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams
  const page = pageParam === undefined ? 1 : Number(pageParam)
  if (!Number.isSafeInteger(page) || page < 1) notFound()
  const { posts, meta } = getPaginatedPosts(page)
  if (page > meta.totalPages) notFound()
  const recentPosts = getPublishedPosts().slice(0, 5)

  return (
    <>
      <SchemaScript schema={[blogListSchema(), webPageSchema({
        name: BLOG_CONFIG.title, description: BLOG_CONFIG.description,
        url: `${SITE.domain}/blog${page > 1 ? `?page=${page}` : ''}`,
      })]} />
      <main className="bg-white min-h-screen pt-8 pb-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-[1400px]">

          {/* Page header */}
          <div className="mb-10">
            <p className="text-xs text-amber-700 font-semibold uppercase tracking-widest mb-2">
              From Our Workshop
            </p>
            <h1 className="text-4xl font-serif font-bold text-[#230532] mb-3">
              Bakya Journal
            </h1>
            <p className="text-gray-600 max-w-2xl leading-relaxed">
              Silver care guides, Tamil jewellery traditions, gifting ideas, and stories from our Tirunelveli workshop.
            </p>
          </div>

          {/* Category filter */}
          <div className="mb-8">
            <BlogCategoryFilter />
          </div>

          {/* Grid + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <BlogGrid posts={posts} featuredFirst={page === 1} />
              <BlogPagination meta={meta} basePath="/blog" />
            </div>
            <div className="lg:col-span-4">
              <BlogSidebar recentPosts={recentPosts} />
            </div>
          </div>

        </div>
      </main>
    </>
  )
}
