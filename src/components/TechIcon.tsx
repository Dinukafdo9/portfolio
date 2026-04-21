
import type { LucideIcon } from 'lucide-react';
import { ComponentType } from 'react';
import { Cpu, Database, MonitorPlay, Smartphone, Palette, Puzzle, Code, Brain, SquareTerminal, GitBranch, Server } from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

const iconMap: Record<string, LucideIcon | ComponentType<React.SVGProps<SVGSVGElement>>> = {
  'react': MonitorPlay,
  'next.js': MonitorPlay,
  'vue.js': MonitorPlay,
  'angular': MonitorPlay,
  'svelte': MonitorPlay,
  'html': Code,
  'html5': Code,
  'css': Code,
  'css3': Code,
  'tailwindcss': Palette,
  'node.js': Server,
  'express.js': Server,
  'python': Code,
  'django': Server,
  'flask': Server,
  'ruby on rails': Server,
  'java': Code,
  'spring boot': Server,
  'mongodb': Database,
  'postgresql': Database,
  'mysql': Database,
  'firebase': Database,
  'firebase firestore': Database,
  'redis': Database,
  'swift': Smartphone,
  'kotlin': Smartphone,
  'react native': Smartphone,
  'flutter': Smartphone,
  'typescript': SquareTerminal,
  'ai': Brain,
  'genkit ai': Puzzle,
  'machine learning': Brain,
  'tensorflow': Puzzle,
  'pytorch': Puzzle,
  'scikit-learn': Brain,
  'natural language processing': Brain,
  'ui/ux design': Palette,
  'database': Database,
  'docker': Code,
  'kubernetes': Code,
  'aws': Server,
  'google cloud': Server,
  'ci/cd (jenkins, github actions)': GitBranch,
  'javascript (es6+)': Code,
  'rest apis': Server,
  'graphql': Server,
  'default': Code,
};

const TechIcon: React.FC<TechIconProps> = ({ name, className }) => {
  if (!name) {
    const DefaultIcon = iconMap['default'];
    return <DefaultIcon className={className} />;
  }
  const iconKey = name.toLowerCase();
  const Icon = iconMap[iconKey] || iconMap['default'];
  return <Icon className={className} />;
};

export default TechIcon;
