import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, GraduationCap } from 'lucide-react';
import TechIcon from '@/components/TechIcon';
import imageData from '@/lib/placeholder-images.json';

export const metadata = {
  title: 'About Me',
  description: 'Learn more about the background, skills, and experience of Dinuka Fernando.',
};

const skillsData = [
  { name: 'Frontend Development', icon: 'react', items: ['React', 'Next.js', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'TypeScript'] },
  { name: 'Backend Development', icon: 'node.js', items: ['Node.js', 'Express.js', 'Python (Django, Flask)', 'REST APIs', 'GraphQL', 'Java (Spring Boot)'] },
  { name: 'Mobile Development', icon: 'react native', items: ['React Native', 'Swift (iOS)', 'Kotlin (Android)', 'Flutter'] },
  { name: 'Databases', icon: 'database', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase Firestore', 'Redis'] },
  { name: 'DevOps & Cloud', icon: 'docker', items: ['Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'CI/CD (Jenkins, GitHub Actions)'] },
  { name: 'AI & Machine Learning', icon: 'ai', items: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Natural Language Processing'] },
];

const experienceData = [
  {
    role: "Senior Full-Stack Developer",
    company: "Innovatech Solutions",
    duration: "2020 - Present",
    description: "Lead developer on a flagship SaaS product, responsible for architecting scalable front-end systems with Next.js and robust back-end services using Node.js and Python. Mentored junior developers and championed the adoption of CI/CD practices."
  },
  {
    role: "Software Engineer",
    company: "Data Systems Inc.",
    duration: "2015 - 2020",
    description: "Developed and maintained enterprise-level web applications. Gained extensive experience in database management and creating efficient, data-driven solutions for clients in the finance and healthcare sectors."
  }
];

export default function AboutPage() {
  const profileImageUrl = imageData.profilePicture.url;
  return (
    <div className="space-y-12">
      <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-card p-8 rounded-lg shadow-xl">
        <div className="relative w-48 h-48 md:w-60 md:h-60 rounded-full overflow-hidden shadow-lg border-4 border-accent">
          <Image
            src={profileImageUrl}
            alt="Dinuka Fernando"
            fill
            sizes="(max-width: 768px) 192px, 240px"
            className="object-cover"
            data-ai-hint={imageData.profilePicture.dataAiHint}
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-3 text-primary-foreground">Dinuka Fernando</h1>
          <p className="text-xl text-accent mb-4">Full-Stack Developer, specializing in creating dynamic and user-friendly web applications.</p>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            With over 10 years of hands-on experience in the software industry, I have honed my skills in a variety of technologies, including React, Node.js, and Python. My journey in tech has been driven by a relentless curiosity and a passion for solving complex problems. I am dedicated to writing clean, efficient, and maintainable code, and I thrive in collaborative environments where I can both contribute and learn.
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold text-center mb-8 text-primary-foreground">My Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map(skillCategory => {
            return (
              <Card key={skillCategory.name} className="bg-card hover:shadow-2xl transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center space-x-3">
                  <TechIcon name={skillCategory.icon} className="w-8 h-8 text-accent" />
                  <CardTitle className="font-headline text-xl text-primary-foreground">{skillCategory.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                    {skillCategory.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
      
      <section>
        <h2 className="font-headline text-3xl font-bold text-center mb-8 text-primary-foreground">Experience</h2>
        <div className="space-y-6">
          {experienceData.map((exp, index) => (
            <Card key={index} className="bg-card">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline text-xl text-primary-foreground">{exp.role}</CardTitle>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{exp.duration}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold text-center mb-8 text-primary-foreground">Education & Certifications</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-card">
            <CardHeader className="flex flex-row items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-accent" />
              <CardTitle className="font-headline text-xl text-primary-foreground">BSc in Computer Science</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">University of Example, 2015</p>
            </CardContent>
          </Card>
          <Card className="bg-card">
            <CardHeader className="flex flex-row items-center space-x-3">
              <Award className="w-8 h-8 text-accent" />
              <CardTitle className="font-headline text-xl text-primary-foreground">Certified Cloud Architect</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Google Cloud, 2022</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
