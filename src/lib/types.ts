
import type * as React from "react"
import type { Toast as RadixToast } from "@radix-ui/react-toast"

export interface UserProfile {
    id: string;
    uid: string;
    displayName: string;
    email: string | null;
    photoURL: string | null;
    status: 'pending' | 'approved_for_guestbook' | 'approved_for_chat';
}

export interface Project {
    id: string;
    slug: string;
    title: string;
    category: string;
    shortDescription: string;
    longDescription: string;
    imageUrl: string;
    dataAiHint?: string;
    technologies: string[];
    projectType: string;
    skills: string[];
    liveDemoUrl?: string;
    repoUrl?: string;
    gallery?: { url: string; alt: string; dataAiHint?: string }[];
    features?: string[];
    learnings?: string;
    status: 'Completed' | 'In Progress' | 'Archived';
}
  
export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    date: string; 
    author: string;
    shortDescription: string;
    content: string;
    imageUrl?: string;
    dataAiHint?: string;
    tags?: string[];
}

// Centralized Toast types to prevent circular dependencies
export type ToastProps = React.ComponentPropsWithoutRef<typeof RadixToast>;
export type ToastActionElement = React.ReactElement<React.ComponentType<any>>;

export type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

export interface State {
  toasts: ToasterToast[];
}
