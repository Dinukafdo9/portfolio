
import { getProjectBySlug, projects } from '@/lib/projectsData';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink, Github, Zap, CheckCircle, Clock, Archive, Settings2, Lightbulb } from 'lucide-react';
import ProjectSummarizerForm from '@/components/ProjectSummarizerForm';
import type { Project } from '@/lib/types';
import TechIcon from '@/components/TechIcon';

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: `${project.title} - Code Canvas`,
    description: project.shortDescription,
  };
}

// Function to get appropriate status icon
const StatusIcon = ({ status }: { status: Project['status'] }) => {
  switch (status) {
    case 'Completed':
      return <CheckCircle className="mr-2 h-5 w-5 text-green-500" />;
    case 'In Progress':
      return <Clock className="mr-2 h-5 w-5 text-yellow-500" />;
    case 'Archived':
      return <Archive className="mr-2 h-5 w-5 text-gray-500" />;
    default:
      return <Settings2 className="mr-2 h-5 w-5 text-muted-foreground" />;
  }
};


export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-12">
      {/* Project Header */}
      <section className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
        <Image
          src={project.imageUrl}
          alt={`${project.title} hero image`}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 1200px"
          priority
          data-ai-hint={project.dataAiHint}
        />
        <div className="absolute inset-0 bg-black/70 flex flex-col justify-end p-8 md:p-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-white mb-2">{project.title}</h1>
          <p className="text-xl text-gray-300 mb-4">{project.category}</p>
          <div className="flex items-center">
            <StatusIcon status={project.status} />
            <Badge 
              variant={project.status === 'Completed' ? 'default' : project.status === 'In Progress' ? 'secondary' : 'outline'} 
              className="text-sm"
            >
              {project.status}
            </Badge>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary-foreground">About This Project</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground prose prose-invert max-w-none">
              <p>{project.longDescription}</p>
            </CardContent>
          </Card>

          {project.features && project.features.length > 0 && (
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary-foreground flex items-center">
                  <Zap className="mr-2 h-6 w-6 text-accent" /> Key Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {project.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {project.learnings && (
             <Card className="bg-card">
             <CardHeader>
               <CardTitle className="font-headline text-2xl text-primary-foreground flex items-center">
                 <Lightbulb className="mr-2 h-6 w-6 text-accent" /> Key Learnings
               </CardTitle>
             </CardHeader>
             <CardContent className="text-muted-foreground prose prose-invert max-w-none">
               <p>{project.learnings}</p>
             </CardContent>
           </Card>
          )}

        </div>

        <aside className="space-y-6">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-xl text-primary-foreground">Technologies Used</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="flex items-center gap-1.5 text-sm py-1 px-2.5 bg-primary/20 text-accent-foreground border-accent hover:bg-accent/30">
                  <TechIcon name={tech} className="h-4 w-4" />
                  {tech}
                </Badge>
              ))}
            </CardContent>
          </Card>

          {(project.liveDemoUrl || project.repoUrl) && (
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-primary-foreground">Project Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {project.liveDemoUrl && (
                  <Button asChild variant="default" className="w-full group hover:bg-accent hover:text-accent-foreground">
                    <Link href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                      Live Demo <ExternalLink className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                    </Link>
                  </Button>
                )}
                {project.repoUrl && (
                  <Button asChild variant="outline" className="w-full group hover:border-accent hover:text-accent">
                    <Link href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      View Repository <Github className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </aside>
      </section>
      
      {/* AI Project Summarizer Section */}
      <section>
        <ProjectSummarizerForm
          projectName={project.title}
          projectType={project.projectType}
          projectSkills={project.skills.join(', ')}
          projectDescription={project.longDescription}
        />
      </section>

      {/* Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <section>
          <h2 className="font-headline text-3xl font-bold mb-6 text-primary-foreground">Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.gallery.map((image, index) => {
              if (!image.url) return null;
              return (
              <div key={index} className="rounded-lg overflow-hidden shadow-md aspect-video relative group">
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  data-ai-hint={image.dataAiHint}
                />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">{image.alt}</p>
                </div>
              </div>
            )})}
          </div>
        </section>
      )}
    </div>
  );
}

export async function generateStaticParams() {
    return projects.map((project) => ({
      slug: project.slug,
    }));
  }
