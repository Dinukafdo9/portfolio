
import type { Project, BlogPost } from '@/lib/types';

export const projects: Project[] = [
  {
    id: '1',
    slug: 'your-first-project',
    title: 'WEB CHAT',
    category: 'Web App',
    shortDescription: 'A real-time web chat application that allows users to communicate with each other seamlessly.',
    longDescription:
      'This project is a full-featured web chat application built with modern web technologies. It provides a real-time messaging experience, allowing users to sign up, log in, and chat with other users in a public chat room. The front-end is built with React and Next.js for a fast and responsive user interface, while the back-end is powered by Firebase for real-time data synchronization and user authentication.',
    imageUrl: 'https://picsum.photos/seed/chat/600/400',
    dataAiHint: 'project image',
    technologies: ['React', 'Next.js', 'TypeScript', 'Firebase'],
    projectType: 'Web Application',
    skills: ['React', 'Next.js', 'TypeScript', 'Firebase', 'Real-time Communication'],
    liveDemoUrl: '#',
    repoUrl: '#',
    gallery: [
      { url: 'https://picsum.photos/seed/chat-ui/800/600', alt: 'Chat Interface', dataAiHint: 'app screenshot' },
      { url: 'https://picsum.photos/seed/login-screen/800/600', alt: 'Login Screen', dataAiHint: 'app interface' },
    ],
    features: ['Real-time messaging', 'User authentication', 'Public chat room'],
    learnings: 'This project deepened my understanding of real-time web technologies and Firebase integration. I learned how to manage real-time data listeners and ensure a smooth, instantaneous chat experience for users. It also provided valuable experience in managing user authentication states in a client-side application.',
    status: 'Completed',
  },
  {
    id: '2',
    slug: 'your-second-project',
    title: 'Portfolio Website',
    category: 'Web App',
    shortDescription: 'A personal portfolio website to showcase my projects and skills.',
    longDescription:
      'This portfolio website is designed to be a central hub for my professional work. It includes sections for my projects, a blog where I can share my thoughts on technology, an about page with my background and skills, and a contact form. The site is built with Next.js for server-side rendering and performance, and styled with Tailwind CSS for a clean and modern design. It also features an AI-powered project summarizer and a real-time chat functionality.',
    imageUrl: 'https://picsum.photos/seed/portfolio/600/400',
    dataAiHint: 'website portfolio',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Genkit AI'],
    projectType: 'Web Application',
    skills: ['React', 'Next.js', 'TypeScript', 'UI/UX Design', 'AI Integration'],
    repoUrl: '#',
    status: 'Completed',
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(p => p.slug === slug);
};

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'your-first-blog-post',
    title: 'The Importance of Clean Code',
    date: new Date().toISOString(),
    author: 'Your Name',
    shortDescription: 'An exploration of why writing clean, maintainable code is crucial for long-term project success and team collaboration.',
    content: `
      <p>In the world of software development, speed is often seen as the ultimate goal. However, focusing solely on rapid delivery can lead to a significant problem down the road: technical debt. This is where the practice of writing clean code becomes invaluable.</p>
      <h3 class="text-xl font-semibold mt-4 mb-2 text-primary-foreground">What is Clean Code?</h3>
      <p>Clean code is code that is easy to read, understand, and maintain. It's logical, simple, and follows consistent conventions. When another developer (or your future self) looks at clean code, they can quickly grasp its purpose and functionality without needing to spend hours deciphering it.</p>
      <h3 class="text-xl font-semibold mt-4 mb-2 text-primary-foreground">Key Principles</h3>
      <ul class="list-disc list-inside space-y-1 text-muted-foreground">
        <li><strong>Meaningful Names:</strong> Use descriptive names for variables, functions, and classes.</li>
        <li><strong>Single Responsibility Principle:</strong> Each function or class should do one thing and do it well.</li>
        <li><strong>Keep it Simple (KISS):</strong> Avoid unnecessary complexity. A simpler solution is often the best one.</li>
        <li><strong>Don't Repeat Yourself (DRY):</strong> Avoid duplicating code by abstracting it into reusable functions.</li>
      </ul>
      <p class="mt-4">Investing time in writing clean code pays off exponentially. It reduces bugs, makes onboarding new team members easier, and ultimately leads to more robust and scalable applications.</p>
    `,
    imageUrl: 'https://picsum.photos/seed/clean-code/600/400',
    dataAiHint: 'code editor',
    tags: ['Software Development', 'Best Practices', 'Coding'],
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};
