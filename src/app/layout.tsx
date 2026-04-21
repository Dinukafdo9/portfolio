import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { AuthProvider } from '@/hooks/use-auth';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Dinuka Fernando | Full-Stack Developer Portfolio',
    template: '%s | Dinuka Fernando',
  },
  description: 'A professional portfolio showcasing the projects and skills of Dinuka Fernando.',
  keywords: ['portfolio', 'developer', 'Next.js', 'React', 'TypeScript', 'Firebase', 'Dinuka Fernando'],
  authors: [{ name: 'Dinuka Fernando' }],
  creator: 'Dinuka Fernando',
  publisher: 'Dinuka Fernando',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="font-body antialiased flex flex-col min-h-screen bg-background text-foreground">
        <AuthProvider>
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
