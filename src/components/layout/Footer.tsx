import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card shadow-inner mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
        <p>&copy; {currentYear} Dinuka Fernando. All rights reserved.</p>
        <p className="text-sm">Built with Next.js, Firebase, and Genkit AI.</p>
      </div>
    </footer>
  );
}
