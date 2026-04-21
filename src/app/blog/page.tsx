
import BlogCard from '@/components/BlogCard';
import { blogPosts } from '@/lib/projectsData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Blog - Code Canvas',
  description: 'Read my thoughts and insights on programming, technology, and software development.',
  keywords: ['blog', 'articles', 'programming', 'technology', 'software development', 'insights', 'tutorials'],
};

export default function BlogPage() {
  const sortedBlogPosts = blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4 text-primary-foreground">My Blog</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Welcome to my corner of the web where I share insights, tutorials, and ramblings on the world of code.
        </p>
      </section>

      <section>
        {sortedBlogPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedBlogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground text-lg">No blog posts available yet. Check back soon!</p>
        )}
      </section>
    </div>
  );
}
