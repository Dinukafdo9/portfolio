
"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Code2, LogIn, LogOut, MessageSquare, BookUser, Mail } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
];

const secondaryNavItems = [
    { href: '/guestbook', label: 'Guestbook', icon: BookUser },
    { href: '/chat', label: 'Live Chat', icon: MessageSquare },
    { href: '/contact', label: 'Contact', icon: Mail },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading, isFirebaseEnabled } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/');
    router.refresh();
  };

  const AuthButton = ({ isMobile = false }) => {
    if (loading) {
      return <Skeleton className={`h-9 w-24 ${isMobile ? 'w-full' : ''}`} />;
    }
  
    if (user) {
      return (
        <Button
          onClick={() => {
            handleLogout();
            if (isMobile) setIsMobileMenuOpen(false);
          }}
          variant={isMobile ? "ghost" : "outline"}
          className={`justify-start text-primary-foreground hover:bg-destructive/80 hover:text-destructive-foreground transition-colors ${isMobile ? 'w-full text-lg' : ''}`}
        >
          <LogOut className={`mr-2 ${isMobile ? 'h-5 w-5' : 'h-4 w-4'}`} />
          Logout
        </Button>
      );
    }
  
    const loginUrl = `/login?callbackUrl=${encodeURIComponent(pathname)}`;
    return (
      <Link href={isFirebaseEnabled ? loginUrl : '#'} passHref legacyBehavior>
        <Button
          variant={isMobile ? "ghost" : "default"}
          className={`justify-start text-primary-foreground ${isMobile ? 'w-full text-lg' : ''} ${!isMobile ? 'bg-primary hover:bg-accent hover:text-accent-foreground' : 'hover:bg-primary/80 hover:text-accent'} transition-colors`}
          onClick={() => isMobile && setIsMobileMenuOpen(false)}
          disabled={!isFirebaseEnabled}
          aria-disabled={!isFirebaseEnabled}
        >
          <LogIn className={`mr-2 ${isMobile ? 'h-5 w-5' : 'h-4 w-4'}`} />
          Login / Sign Up
        </Button>
      </Link>
    );
  };

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-headline font-bold text-primary-foreground hover:text-accent transition-colors">
          <Code2 size={28} className="text-accent" />
          Code Canvas
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
           <nav className="flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} legacyBehavior passHref>
                <Button variant="ghost" className={`text-primary-foreground hover:bg-primary/80 hover:text-accent transition-colors ${pathname === item.href ? 'bg-accent text-accent-foreground' : ''}`}>
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
          <div className="h-6 w-px bg-border" />
          <nav className="flex items-center space-x-1">
            {secondaryNavItems.map((item) => (
              <Link key={item.href} href={item.href} legacyBehavior passHref>
                <Button variant="ghost" className={`text-primary-foreground hover:bg-primary/80 hover:text-accent transition-colors ${pathname === item.href ? 'bg-accent text-accent-foreground' : ''}`}>
                    <item.icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
          <div className="h-6 w-px bg-border" />
          <div className="flex items-center">
             <AuthButton />
          </div>
        </div>


        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-primary-foreground" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-card flex flex-col">
              <nav className="flex flex-col space-y-2 mt-8 flex-grow">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} legacyBehavior passHref>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start text-lg text-primary-foreground hover:bg-primary/80 hover:text-accent transition-colors ${pathname === item.href ? 'bg-accent text-accent-foreground' : ''}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Button>
                  </Link>
                ))}
                <div className="border-t border-border pt-4 my-2" />
                {secondaryNavItems.map((item) => (
                    <Link key={item.href} href={item.href} legacyBehavior passHref>
                        <Button
                        variant="ghost"
                        className={`w-full justify-start text-lg text-primary-foreground hover:bg-primary/80 hover:text-accent transition-colors ${pathname === item.href ? 'bg-accent text-accent-foreground' : ''}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        >
                        <item.icon className="mr-3 h-5 w-5" />
                        {item.label}
                        </Button>
                    </Link>
                ))}
              </nav>
              <div className="border-t border-border pt-4">
                  <AuthButton isMobile={true} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
