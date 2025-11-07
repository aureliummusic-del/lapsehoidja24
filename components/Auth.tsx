"use client";
import {useEffect, useState} from 'react';
import {AuthAPI, auth, enabled} from '@/lib/firebase';
import {onAuthStateChanged, type User} from 'firebase/auth';

export default function Auth() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string>('');

  useEffect(() => {
    if (!enabled) return;
    const unsub = onAuthStateChanged(auth, setUser);
    if (AuthAPI.isLink()) {
      AuthAPI.completeFromLink().catch((e) => console.error(e));
    }
    return () => unsub();
  }, []);

  const send = async () => {
    try {
      setStatus('Sending sign-in link...');
      await AuthAPI.sendLink(email);
      setStatus('Check your email for the sign-in link.');
    } catch (e: any) {
      setStatus(e.message || 'Failed to send link');
    }
  };

  if (!enabled) {
    return <div className="text-xs text-zinc-500">Auth not configured</div>;
  }

  if (user) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <span className="text-zinc-600">{user.email}</span>
        <button className="rounded-md border px-3 py-1 hover:bg-zinc-50" onClick={() => AuthAPI.signOut()}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="email"
        placeholder="your@email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-9 w-56 rounded-md border px-2 text-sm"
      />
      <button onClick={send} className="rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700">
        Send login link
      </button>
      {status && <span className="text-xs text-zinc-500">{status}</span>}
    </div>
  );
}
