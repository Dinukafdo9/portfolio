
"use client";

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/projectsData';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4 text-primary-foreground">My Projects</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A showcase of my work, demonstrating my passion for coding and problem-solving across various domains.
        </p>
      </section>

      <div className="mb-8 max-w-lg mx-auto">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search projects by title, description, or category..."
            className="pl-10 pr-4 py-2 bg-input text-foreground border-border focus:ring-accent focus:border-accent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search projects"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </div>
      </div>

      <section>
        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground text-lg">
            No projects found matching &quot;{searchTerm}&quot;. Try a different search term.
          </p>
        )}
      </section>
    </div>
  );
}
