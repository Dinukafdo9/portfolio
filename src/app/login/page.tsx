
import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn } from 'lucide-react';
import AuthForm from '@/components/AuthForm';

export const metadata: Metadata = {
  title: 'Login - Code Canvas',
  description: 'Login or create an account to access Code Canvas features.',
};

export default function LoginPage() {
  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-md bg-card shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary p-3 rounded-full w-fit mb-4">
            <LogIn className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="font-headline text-3xl text-primary-foreground">Welcome</CardTitle>
          <CardDescription className="text-muted-foreground">
            Sign in to your account or create a new one to continue.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <AuthForm />
        </CardContent>
      </Card>
    </div>
  );
}
