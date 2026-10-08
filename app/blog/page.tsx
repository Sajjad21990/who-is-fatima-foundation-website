import { getPublishedPostPage } from "@/lib/blog";
import { BlogList } from "@/components/blog/BlogList";

export const metadata = {
  title: "Blog",
  description: "Stories, updates, and insights from our journey of empowering the community.",
};

// Server-rendered search and pagination; blog mutations invalidate affected paths.
export const revalidate = 3600;

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; page?: string }> }) {
  const params = await searchParams;
  const search = typeof params.q === 'string' ? params.q.trim().slice(0, 200) : '';
  const category = ['blog', 'news', 'event'].includes(params.category || '') ? params.category! : '';
  const requestedPage = Number(params.page);
  const result = await getPublishedPostPage({ page: Number.isFinite(requestedPage) ? requestedPage : 1, search, type: category });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-24 bg-brand-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy to-brand-blue opacity-20"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 relative z-10">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 tracking-tight">Our Blog</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Stories, updates, and insights from our journey of empowering the community.
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <BlogList {...result} search={search} category={category} />
        </div>
      </section>
    </div>
  );
}
