
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/projectsData';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out bg-card">
      {post.imageUrl && (
        <CardHeader className="p-0">
          <div className="relative w-full h-48 group">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={post.dataAiHint}
            />
          </div>
        </CardHeader>
      )}
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-xl mb-2 text-primary-foreground">{post.title}</CardTitle>
        <div className="flex items-center text-sm text-muted-foreground mb-2">
          <CalendarDays className="mr-2 h-4 w-4" />
          <span>{format(new Date(post.date), 'MMMM d, yyyy')}</span>
        </div>
        <CardDescription className="text-muted-foreground mb-4 h-20 overflow-hidden text-ellipsis">
          {post.shortDescription}
        </CardDescription>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Link href={`/blog/${post.slug}`} passHref legacyBehavior>
          <Button variant="default" className="w-full group hover:bg-accent hover:text-accent-foreground transition-colors">
            Read More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
