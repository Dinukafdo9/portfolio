'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, onSnapshot } from "firebase/firestore";
import type { UserProfile } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isFirebaseEnabled: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userProfile: null,
  loading: true,
  isFirebaseEnabled: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const isFirebaseEnabled = !!auth;

  useEffect(() => {
    if (!isFirebaseEnabled || !db || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const userDocRef = doc(db, "users", firebaseUser.uid);
        const unsubscribeProfile = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            setUserProfile(docSnap.data() as UserProfile);
          } else {
            const newUserProfile: Omit<UserProfile, 'uid' | 'id'> = {
              displayName: firebaseUser.displayName || 'Anonymous',
              email: firebaseUser.email,
              photoURL: firebaseUser.photoURL,
              status: 'pending',
            };
            setDoc(userDocRef, { ...newUserProfile, uid: firebaseUser.uid }, { merge: true });
            setUserProfile({ id: firebaseUser.uid, uid: firebaseUser.uid, ...newUserProfile } as UserProfile);
          }
          setLoading(false);
        }, (error) => {
          console.error("Profile fetch error:", error);
          setLoading(false);
        });
        return () => unsubscribeProfile();
      } else {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, [isFirebaseEnabled]);

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, isFirebaseEnabled }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
