
"use client";

import { useState, useEffect, useRef } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, Timestamp, limit, getDocs, startAfter } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, LogIn, ShieldAlert, Loader2, Languages, Undo2 } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import type { UserProfile } from '@/lib/types';
import { translateText } from '@/ai/flows/translate-text-flow';

interface ChatMessage {
  id: string;
  text: string;
  uid: string;
  displayName: string;
  photoURL: string | null;
  createdAt: Timestamp;
}

interface DisplayMessage extends ChatMessage {
    originalText: string;
    isTranslated: boolean;
}


export default function ChatPage() {
  const { user, loading, userProfile } = useAuth();
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [lastVisible, setLastVisible] = useState<any>(null);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [translatingId, setTranslatingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (!db) return;
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'), limit(50));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const msgs: DisplayMessage[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data() as Omit<ChatMessage, 'id'>;
            msgs.push({ 
                id: doc.id, 
                ...data,
                originalText: data.text,
                isTranslated: false,
            });
        });
        setMessages(msgs.reverse());
        
        const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];
        setLastVisible(lastDoc);
        setHasMore(querySnapshot.docs.length === 50);

        if (messages.length === 0) {
           scrollToBottom();
        }
    });

    return () => unsubscribe();
  }, []);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    // Only autoscroll if user is near the bottom
    const container = chatContainerRef.current;
    if (container) {
        const threshold = 100; // pixels from bottom
        const isNearBottom = container.scrollHeight - container.clientHeight - container.scrollTop < threshold;
        if (isNearBottom) {
            scrollToBottom();
        }
    }
  }, [messages]);


  const loadMoreMessages = async () => {
    if (!db || !lastVisible || !hasMore || isLoadingMore) return;
    setIsLoadingMore(true);

    const q = query(
        collection(db, "messages"),
        orderBy("createdAt", "desc"),
        startAfter(lastVisible),
        limit(50)
    );

    const querySnapshot = await getDocs(q);
    const oldMsgs: DisplayMessage[] = [];
    querySnapshot.forEach(doc => {
        const data = doc.data() as Omit<ChatMessage, 'id'>;
        oldMsgs.push({
            id: doc.id,
            ...data,
            originalText: data.text,
            isTranslated: false
        });
    });

    const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];
    setLastVisible(lastDoc);
    setHasMore(querySnapshot.docs.length === 50);
    setMessages(prevMessages => [...oldMsgs.reverse(), ...prevMessages]);
    setIsLoadingMore(false);
  }


  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !user || !db || userProfile?.status !== 'approved_for_chat') return;

    const { uid, displayName, photoURL } = user;
    await addDoc(collection(db, 'messages'), {
      text: newMessage,
      uid,
      displayName: displayName || 'Anonymous User',
      photoURL,
      createdAt: serverTimestamp(),
    });

    setNewMessage('');
    scrollToBottom();
  };

  const handleTranslate = async (messageId: string) => {
    setTranslatingId(messageId);
    const messageIndex = messages.findIndex(m => m.id === messageId);
    if (messageIndex === -1) return;

    const messageToUpdate = messages[messageIndex];

    // If it's already translated, revert to original
    if (messageToUpdate.isTranslated) {
        const updatedMessages = [...messages];
        updatedMessages[messageIndex] = {
            ...messageToUpdate,
            text: messageToUpdate.originalText,
            isTranslated: false,
        };
        setMessages(updatedMessages);
        setTranslatingId(null);
        return;
    }

    try {
      const result = await translateText({ text: messageToUpdate.text });
      if (result.translation) {
        const updatedMessages = [...messages];
        updatedMessages[messageIndex] = {
            ...messageToUpdate,
            text: result.translation,
            isTranslated: true,
        };
        setMessages(updatedMessages);
      }
    } catch (error) {
      console.error("Translation failed:", error);
      // You could add a toast notification here to inform the user
    } finally {
      setTranslatingId(null);
    }
  };

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">Join the Conversation</CardTitle>
            <CardDescription>You need to be logged in to join the chat.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/login?callbackUrl=/chat" passHref legacyBehavior>
              <Button className="w-full">
                <LogIn className="mr-2 h-4 w-4" /> Login to Chat
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  if (userProfile?.status !== 'approved_for_chat') {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <div className="mx-auto bg-destructive/20 p-3 rounded-full w-fit mb-4">
                        <ShieldAlert className="h-8 w-8 text-destructive" />
                    </div>
                    <CardTitle className="text-2xl">Access Denied</CardTitle>
                    <CardDescription>
                        {userProfile?.status === 'pending' && "Your account is awaiting initial approval from the admin."}
                        {userProfile?.status === 'approved_for_guestbook' && "Your guestbook message must be approved by the admin to gain chat access."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/guestbook" passHref legacyBehavior>
                        <Button variant="outline" className="w-full">Go to Guestbook</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-150px)]">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-4xl text-primary-foreground">Live Chat</CardTitle>
        <CardDescription className="text-muted-foreground">
          Join the conversation with other approved users in real-time.
        </CardDescription>
        <p className="text-sm text-muted-foreground pt-2">Displaying {messages.length} messages.</p>
      </CardHeader>

      <Card className="flex-grow flex flex-col bg-card">
        <CardContent ref={chatContainerRef} className="flex-grow overflow-y-auto p-4 space-y-4">
          {hasMore && (
            <div className="text-center">
                <Button onClick={loadMoreMessages} variant="outline" size="sm" disabled={isLoadingMore}>
                    {isLoadingMore ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Load More Messages
                </Button>
            </div>
          )}
          {messages.length === 0 && !isLoadingMore && (
            <p className="text-center text-muted-foreground pt-10">No messages yet. Be the first to say something!</p>
          )}
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-start gap-3 group ${msg.uid === user.uid ? 'justify-end' : ''}`}>
               {msg.uid !== user.uid && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={msg.photoURL || undefined} alt={msg.displayName} />
                  <AvatarFallback>{msg.displayName?.charAt(0).toUpperCase() || 'A'}</AvatarFallback>
                </Avatar>
               )}
              <div className={`rounded-lg px-4 py-2 max-w-sm w-full relative ${msg.uid === user.uid ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                 {msg.uid !== user.uid && (
                     <Button
                        size="icon"
                        variant="ghost"
                        className="absolute -top-2 -right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleTranslate(msg.id)}
                        disabled={translatingId === msg.id}
                        aria-label={msg.isTranslated ? "Show original" : "Translate"}
                    >
                         {translatingId === msg.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                         ) : msg.isTranslated ? (
                            <Undo2 className="h-4 w-4" />
                         ) : (
                            <Languages className="h-4 w-4" />
                         )}
                    </Button>
                 )}
                <div className="font-bold text-sm flex justify-between items-center">
                  <span>{msg.uid === user.uid ? 'You' : msg.displayName}</span>
                </div>
                <p className="mt-1">{msg.text}</p>
                 <div className="text-xs opacity-70 mt-2 text-right">
                    {msg.createdAt ? format(msg.createdAt.toDate(), 'p') : ''}
                    {msg.isTranslated && <span className="ml-2 italic">(translated)</span>}
                </div>
              </div>
               {msg.uid === user.uid && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={msg.photoURL || undefined} alt={msg.displayName} />
                  <AvatarFallback>{msg.displayName?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                </Avatar>
               )}
            </div>
          ))}
           <div ref={messagesEndRef} />
        </CardContent>
        <CardFooter className="p-4 border-t border-border">
          <form onSubmit={sendMessage} className="flex gap-2 w-full">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-grow"
              maxLength={280}
              spellCheck={true}
            />
            <Button type="submit" disabled={!newMessage.trim()}>
              Send <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
