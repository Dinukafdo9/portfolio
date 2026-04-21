
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { projects } from '@/lib/projectsData';
import ProjectCard from '@/components/ProjectCard';
import { ArrowRight, Mail } from 'lucide-react';
import TechIcon from '@/components/TechIcon';

const skills = [
  { name: 'react', title: 'React & Next.js', description: 'Building modern, performant web applications.' },
  { name: 'typescript', title: 'TypeScript', description: 'Ensuring type safety and scalability.' },
  { name: 'python', title: 'Node.js & Python', description: 'Developing robust backend systems and APIs.' },
  { name: 'ai', title: 'AI & Machine Learning', description: 'Integrating intelligent features and data insights.' },
  { name: 'ui/ux design', title: 'UI/UX Design', description: 'Crafting intuitive and engaging user experiences.' },
  { name: 'database', title: 'Database Management', description: 'Working with SQL and NoSQL databases.' },
];

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-br from-primary via-background to-background rounded-lg shadow-xl">
        <div className="container mx-auto px-4">
          <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6 text-primary-foreground">
            Welcome to <span className="text-accent">Code Canvas</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            A personal showcase of my journey in software development, innovative projects, and evolving skills. Explore my work and let&apos;s build something amazing together.
          </p>
          <div className="space-x-4">
            <Link href="/projects" passHref legacyBehavior>
              <Button size="lg" variant="default" className="hover:bg-accent hover:text-accent-foreground transition-colors group">
                View My Projects <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/contact" passHref legacyBehavior>
              <Button size="lg" variant="outline" className="hover:border-accent hover:text-accent transition-colors group">
                Get In Touch <Mail className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section>
        <h2 className="font-headline text-4xl font-bold text-center mb-12 text-primary-foreground">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {projects.length > 3 && (
          <div className="text-center mt-12">
            <Link href="/projects" passHref legacyBehavior>
              <Button variant="link" className="text-accent text-lg hover:underline">
                View All Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Skills Overview Section */}
      <section>
        <h2 className="font-headline text-4xl font-bold text-center mb-12 text-primary-foreground">Core Competencies</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <Card key={skill.name} className="bg-card hover:shadow-2xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <TechIcon name={skill.name} className="w-10 h-10 text-accent" />
                <CardTitle className="font-headline text-xl text-primary-foreground">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="text-center py-16 bg-card rounded-lg shadow-xl">
         <h2 className="font-headline text-3xl font-bold mb-6 text-primary-foreground">Ready to Collaborate?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
          I&apos;m always excited to discuss new projects, innovative ideas, or potential collaborations. Let&apos;s connect and create something impactful.
        </p>
        <Link href="/contact" passHref legacyBehavior>
          <Button size="lg" variant="default" className="hover:bg-accent hover:text-accent-foreground transition-colors group">
            Let&apos;s Talk <Mail className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
