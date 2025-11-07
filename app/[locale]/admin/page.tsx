"use client";
import {useEffect, useState} from 'react';
import {onAuthStateChanged} from 'firebase/auth';
import {auth} from '@/lib/firebase';
import {isAdminEmail} from '@/lib/admin';
import {Babysitter} from '@/lib/types';
import {deleteBabysitter, listBabysitters} from '@/lib/data';

export default function AdminPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [items, setItems] = useState<Babysitter[]>([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setEmail(u?.email ?? null));
    return () => unsub();
  }, []);

  useEffect(() => {
    setAllowed(isAdminEmail(email));
  }, [email]);

  useEffect(() => {
    if (!allowed) return;
    setLoading(true);
    listBabysitters(500)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [allowed]);

  const remove = async (id: string) => {
    if (!confirm('Delete this listing?')) return;
    try {
      await deleteBabysitter(id);
      setItems((prev) => prev.filter((x) => x.id !== id));
      setInfo('Deleted.');
    } catch (e: any) {
      setInfo(e.message || 'Delete failed');
    }
  };

  if (!email) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-semibold mb-3">Admin</h1>
        <p className="text-sm text-zinc-600">Please sign in to continue.</p>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-semibold mb-3">Admin</h1>
        <p className="text-sm text-zinc-600">Your account is not authorized. Ask an owner to add your email to NEXT_PUBLIC_ADMIN_EMAILS.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin</h1>
        {info && <span className="text-sm text-zinc-500">{info}</span>}
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-zinc-600">Loading...</p>
      ) : (
        <div className="mt-6 divide-y rounded-xl border bg-white">
          {items.map((x) => (
            <div key={x.id} className="flex items-center justify-between p-4">
              <div>
                <div className="font-medium">{x.name} <span className="text-sm text-zinc-500">({x.city})</span></div>
                <div className="text-xs text-zinc-500">{x.contact} • €{x.hourly_rate}/h</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => remove(x.id!)} className="rounded-md border px-3 py-1 text-sm hover:bg-zinc-50">Delete</button>
              </div>
            </div>
          ))}
          {!items.length && <div className="p-4 text-sm text-zinc-500">No listings.</div>}
        </div>
      )}
    </main>
  );
}
