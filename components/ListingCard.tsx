import {Babysitter} from '@/lib/types';
import {Mail} from 'lucide-react';

export default function ListingCard({item}: {item: Babysitter}) {
  const email = item.contact.includes('@') ? item.contact : '';
  return (
    <div className="rounded-xl border p-4 flex flex-col gap-2 bg-white">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-blue-700">{item.name}</h3>
        <span className="text-sm text-zinc-500">{item.city}</span>
      </div>
      {item.description && <p className="text-sm text-zinc-700">{item.description}</p>}
      <div className="text-sm text-zinc-600">
        <span className="mr-3">€{item.hourly_rate}/h</span>
        {item.experience_level && <span className="mr-3">{item.experience_level}</span>}
        {item.age_group && <span>{item.age_group}</span>}
      </div>
      {item.availability_dates?.length ? (
        <div className="mt-1 text-xs text-zinc-500">
          Available: {item.availability_dates.slice(0,3).map(a => `${a.date} ${a.from}-${a.to} ${a.city}`).join('; ')}
          {item.availability_dates.length > 3 ? '…' : ''}
        </div>
      ) : null}
      <div className="mt-2">
        {email ? (
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 rounded-md bg-pink-500 px-3 py-2 text-white hover:bg-pink-600"
          >
            <Mail size={16} /> Contact
          </a>
        ) : (
          <span className="text-xs text-zinc-500">No email provided</span>
        )}
      </div>
    </div>
  );
}
