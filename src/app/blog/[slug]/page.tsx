
import { getBlogPostBySlug, blogPosts } from '@/lib/projectsData';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, UserCircle, Tag } from 'lucide-react';
import { format } from 'date-fns';
import type { Metadata } from 'next';

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return {
      title: 'Post Not Found - Code Canvas',
      description: 'The blog post you are looking for does not exist.',
    };
  }

  return {
    title: `${post.title} - Code Canvas Blog`,
    description: post.shortDescription,
    keywords: post.tags?.join(', ') || 'blog, article',
    openGraph: {
        title: post.title,
        description: post.shortDescription,
        type: 'article',
        publishedTime: post.date,
        authors: [post.author],
        images: post.imageUrl ? [{ url: post.imageUrl, alt: post.title }] : [],
      },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Post Header */}
      <section className="space-y-4">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
          <div className="flex items-center">
            <CalendarDays className="mr-2 h-5 w-5 text-accent" />
            <span>{format(new Date(post.date), 'MMMM d, yyyy')}</span>
          </div>
          <div className="flex items-center">
            <UserCircle className="mr-2 h-5 w-5 text-accent" />
            <span>By {post.author}</span>
          </div>
        </div>
        {post.imageUrl && (
          <div className="relative w-full h-72 md:h-96 rounded-lg overflow-hidden shadow-xl mt-4">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
              data-ai-hint={post.dataAiHint}
            />
          </div>
        )}
      </section>

      {/* Post Content */}
      <Card className="bg-card shadow-lg">
        <CardContent className="p-6 md:p-8">
          <article 
            className="prose prose-invert max-w-none text-foreground prose-headings:text-primary-foreground prose-a:text-accent hover:prose-a:text-accent/80 prose-strong:text-primary-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        </CardContent>
      </Card>
      
      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3 text-primary-foreground flex items-center">
            <Tag className="mr-2 h-5 w-5 text-accent" />
            Tags
          </h2>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-sm bg-primary/20 text-accent-foreground border-accent hover:bg-accent/30">
                {tag}
              </Badge>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}
