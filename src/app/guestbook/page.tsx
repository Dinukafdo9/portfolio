
"use client";

import { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, Timestamp, doc, updateDoc, where, getDocs, limit, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, LogIn, UserCheck, ShieldCheck, MessageSquarePlus, PenSquare, Hourglass } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import type { UserProfile } from '@/lib/types';

interface GuestbookMessage {
  id: string;
  text: string;
  uid: string;
  displayName: string;
  photoURL?: string | null;
  createdAt: Timestamp;
  status: 'pending' | 'approved';
}

const AdminPanel = ({ isUserAdmin }: { isUserAdmin: boolean }) => {
    const [pendingUsers, setPendingUsers] = useState<UserProfile[]>([]);
    const [pendingMessages, setPendingMessages] = useState<GuestbookMessage[]>([]);

    useEffect(() => {
        if (!db || !isUserAdmin) return;

        const usersRef = collection(db, "users");
        const usersQuery = query(usersRef, where("status", "==", "pending"));
        const unsubscribeUsers = onSnapshot(usersQuery, (snapshot) => {
            const users: UserProfile[] = [];
            snapshot.forEach(doc => users.push({ id: doc.id, ...doc.data() } as UserProfile));
            setPendingUsers(users);
        });

        const messagesRef = collection(db, 'guestbook');
        const messagesQuery = query(messagesRef, where("status", "==", "pending"));
        const unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
            const msgs: GuestbookMessage[] = [];
            snapshot.forEach((doc) => {
                msgs.push({ id: doc.id, ...doc.data() } as GuestbookMessage);
            });
            setPendingMessages(msgs);
        });

        return () => {
            unsubscribeUsers();
            unsubscribeMessages();
        };
    }, [isUserAdmin]);

    const approveUserForGuestbook = async (uid: string) => {
        if (!db) return;
        const userDocRef = doc(db, "users", uid);
        await updateDoc(userDocRef, { status: "approved_for_guestbook" });
    };

    const approveMessageForChat = async (message: GuestbookMessage) => {
        if (!db) return;
        const messageDocRef = doc(db, "guestbook", message.id);
        await updateDoc(messageDocRef, { status: "approved" });

        const userDocRef = doc(db, "users", message.uid);
        await updateDoc(userDocRef, { status: "approved_for_chat" });
    };
    
    if (!isUserAdmin || (pendingUsers.length === 0 && pendingMessages.length === 0)) {
        return null;
    }

    return (
        <Card className="mb-6 bg-secondary">
            <CardHeader>
                <CardTitle className="flex items-center"><ShieldCheck className="mr-2" /> Admin Panel</CardTitle>
                <CardDescription>Review new users and messages to grant access.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {pendingUsers.length > 0 && (
                    <div>
                        <h3 className="font-semibold mb-2 text-primary-foreground">Pending Guestbook Access</h3>
                        <CardDescription className="mb-2 text-xs">Approve new users to allow them to post one message in the guestbook.</CardDescription>
                        <div className="space-y-2">
                        {pendingUsers.map(user => (
                            <div key={user.uid} className="flex items-center justify-between p-2 rounded-md bg-card">
                                <span>{user.displayName} ({user.email})</span>
                                <Button size="sm" onClick={() => approveUserForGuestbook(user.uid)}>
                                    <UserCheck className="mr-2 h-4 w-4" /> Approve for Guestbook
                                </Button>
                            </div>
                        ))}
                        </div>
                    </div>
                )}
                {pendingMessages.length > 0 && (
                    <div>
                        <h3 className="font-semibold mb-2 text-primary-foreground">Pending Chat Access</h3>
                        <CardDescription className="mb-2 text-xs">Approve a user's guestbook message to grant them full access to the Live Chat.</CardDescription>
                         <div className="space-y-2">
                        {pendingMessages.map(msg => (
                            <div key={msg.id} className="flex items-center justify-between p-2 rounded-md bg-card">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8"><AvatarImage src={msg.photoURL || undefined} /><AvatarFallback>{msg.displayName?.charAt(0) || 'U'}</AvatarFallback></Avatar>
                                    <div>
                                        <p className="font-semibold">{msg.displayName}</p>
                                        <p className="text-sm text-muted-foreground italic">&quot;{msg.text}&quot;</p>
                                    </div>
                                </div>
                                <Button size="sm" onClick={() => approveMessageForChat(msg)}>
                                    <ShieldCheck className="mr-2 h-4 w-4" /> Approve for Chat
                                </Button>
                            </div>
                        ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};


export default function GuestbookPage() {
    const { user, loading, userProfile } = useAuth();
    const [messages, setMessages] = useState<GuestbookMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [hasPosted, setHasPosted] = useState(false);

    const adminUid = process.env.NEXT_PUBLIC_FIREBASE_ADMIN_UID;
    const isUserAdmin = user?.uid === adminUid;

    useEffect(() => {
        if (!db) return;
        const messagesRef = collection(db, 'guestbook');
        const q = query(messagesRef, where("status", "==", "approved"), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const msgs: GuestbookMessage[] = [];
            querySnapshot.forEach((doc) => {
                msgs.push({ id: doc.id, ...doc.data() } as GuestbookMessage);
            });
            setMessages(msgs);
        });

        return () => unsubscribe();
    }, []);
    
    useEffect(() => {
        const checkPostedStatus = async () => {
            if (user && db) {
                const guestbookQuery = query(collection(db, "guestbook"), where("uid", "==", user.uid), limit(1));
                const guestbookSnapshot = await getDocs(guestbookQuery);
                setHasPosted(!guestbookSnapshot.empty);
            }
        };

        if (!loading && user) {
            checkPostedStatus();
        }
    }, [user, loading]);


    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '' || !db || hasPosted || !user || userProfile?.status !== 'approved_for_guestbook') return;

        await addDoc(collection(db, 'guestbook'), {
            text: newMessage,
            uid: user.uid,
            displayName: user.displayName || 'Anonymous',
            photoURL: user.photoURL || null,
            createdAt: serverTimestamp(),
            status: 'pending', 
        });
        
        setHasPosted(true);
        setNewMessage('');
    };

    const getFooterContent = () => {
        if (loading) {
            return <div className="flex items-center justify-center w-full"><Hourglass className="mr-2 h-4 w-4 animate-spin" />Loading user status...</div>;
        }

        if (!user) {
             return <Link href="/login?callbackUrl=/guestbook"><Button className="w-full"><LogIn className="mr-2 h-4 w-4"/>Please login to participate.</Button></Link>;
        }
        
        const centeredMessage = (icon: React.ReactNode, text: string) => (
            <div className="w-full text-center text-muted-foreground p-4 bg-muted rounded-md flex items-center justify-center">
                {icon}
                {text}
            </div>
        );

        switch (userProfile?.status) {
            case 'pending':
                return centeredMessage(<Hourglass className="mr-2 h-5 w-5" />, "Your account is awaiting approval for Guestbook access.");
            
            case 'approved_for_guestbook':
                if (hasPosted) {
                    return centeredMessage(<Hourglass className="mr-2 h-5 w-5" />, "Thank you! Your message is awaiting admin approval for chat access.");
                }
                return (
                    <form onSubmit={sendMessage} className="flex gap-2 w-full">
                        <Input
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Leave your one-time message to get chat access..."
                            className="flex-grow"
                            maxLength={280}
                        />
                        <Button type="submit" disabled={!newMessage.trim()}>
                            Post Message <Send className="ml-2 h-4 w-4" />
                        </Button>
                    </form>
                );

            case 'approved_for_chat':
                 return centeredMessage(<PenSquare className="mr-2 h-5 w-5" />, "Your message has been approved. You now have access to the Live Chat!");
            
            default:
                return centeredMessage(<Hourglass className="mr-2 h-5 w-5" />, "Your account status is being determined.");
        }
    };
    
    return (
        <div className="flex flex-col h-full">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-4xl text-primary-foreground">Guestbook</CardTitle>
                <CardDescription className="text-muted-foreground max-w-2xl mx-auto">
                    Leave a public message to be seen by the admin. Once your message is approved, you'll gain access to the live chat.
                </CardDescription>
            </CardHeader>
      
            <AdminPanel isUserAdmin={isUserAdmin} />

            <Card className="flex-grow flex flex-col bg-card">
                <CardFooter className="p-4 border-b border-border">
                    {getFooterContent()}
                </CardFooter>
                <CardContent className="flex-grow overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                        <div className="text-center text-muted-foreground pt-10 flex flex-col items-center">
                            <MessageSquarePlus className="w-12 h-12 text-muted-foreground/50 mb-4" />
                            <p>No approved messages yet.</p>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg.id} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50">
                                <Avatar className="h-10 w-10 border-2 border-accent">
                                    <AvatarImage src={msg.photoURL || undefined} alt={msg.displayName} />
                                    <AvatarFallback>{msg.displayName?.charAt(0).toUpperCase() || 'A'}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-baseline justify-between">
                                        <p className="font-bold text-primary-foreground">{msg.displayName}</p>
                                        <span className="text-xs text-muted-foreground">
                                            {msg.createdAt ? format(msg.createdAt.toDate(), 'MMM d, yyyy') : ''}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-card-foreground">{msg.text}</p>
                                </div>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
