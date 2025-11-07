"use client";
import {useEffect, useMemo, useState} from 'react';
import {listBabysitters} from '@/lib/data';
import {Babysitter} from '@/lib/types';
import ListingCard from '@/components/ListingCard';

export default function ListingsPage() {
  const [data, setData] = useState<Babysitter[]>([]);
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [age, setAge] = useState('');
  const [exp, setExp] = useState('');

  useEffect(() => {
    listBabysitters(200).then(setData).catch(console.error);
  }, []);

  const cities = useMemo(() => Array.from(new Set(data.map((d) => d.city).filter(Boolean))).sort(), [data]);

  const filtered = useMemo(() => {
    return data.filter((d) => {
      const matchQ = q ? (d.name?.toLowerCase().includes(q.toLowerCase()) || d.description?.toLowerCase().includes(q.toLowerCase()) || d.city?.toLowerCase().includes(q.toLowerCase())) : true;
      const matchCity = city ? d.city === city : true;
      const matchAge = age ? d.age_group === age : true;
      const matchExp = exp ? d.experience_level === exp : true;
      return matchQ && matchCity && matchAge && matchExp;
    });
  }, [data, q, city, age, exp]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-semibold">Listings</h1>
        <div className="flex flex-wrap gap-2">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search name, city, text" className="h-10 w-64 rounded-md border px-3 text-sm" />
          <select value={city} onChange={(e)=>setCity(e.target.value)} className="h-10 rounded-md border px-2 text-sm">
            <option value="">City</option>
            {cities.map((c)=> <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={age} onChange={(e)=>setAge(e.target.value)} className="h-10 rounded-md border px-2 text-sm">
            <option value="">Age group</option>
            <option value="0-2">0-2</option>
            <option value="3-5">3-5</option>
            <option value="6+">6+</option>
          </select>
          <select value={exp} onChange={(e)=>setExp(e.target.value)} className="h-10 rounded-md border px-2 text-sm">
            <option value="">Experience</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <ListingCard key={item.id} item={item} />
        ))}
        {!filtered.length && <div className="text-sm text-zinc-500">No listings found.</div>}
      </div>
    </main>
  );
}
