"use client";
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import {createBabysitter} from '@/lib/data';
import {useState} from 'react';
import {auth, enabled} from '@/lib/firebase';
import {useRouter} from '@/i18n/routing';

const schema = z.object({
  name: z.string().min(2),
  city: z.string().min(2),
  contact: z.string().min(3),
  hourly_rate: z.coerce.number().min(1),
  description: z.string().optional(),
  languages: z.string().optional(), // comma separated
  age_group: z.string().optional(),
  experience_level: z.string().optional(),
  availability_note: z.string().optional(),
  availability_date: z.string().optional(), // yyyy-MM-dd
  availability_from: z.string().optional(), // HH:mm
  availability_to: z.string().optional()
});

type FormData = z.infer<typeof schema>;

export default function PostOfferPage() {
  const router = useRouter();
  const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm<FormData>({
    resolver: zodResolver(schema) as any
  });
  const [message, setMessage] = useState<string>('');

  const onSubmit = async (values: FormData) => {
    try {
      setMessage('Saving...');
      if (!enabled) {
        setMessage('Database not configured');
        return;
      }
      const user = auth.currentUser;
      if (!user) {
        setMessage('Please sign in first (use the header login)');
        return;
      }
      const availability = values.availability_date && values.availability_from && values.availability_to ? [
        {date: values.availability_date, from: values.availability_from, to: values.availability_to, city: values.city, note: values.availability_note}
      ] : [];
      await createBabysitter({
        name: values.name,
        city: values.city,
        contact: values.contact,
        hourly_rate: values.hourly_rate,
        description: values.description,
        languages: (values.languages || '').split(',').map(s=>s.trim()).filter(Boolean),
        age_group: values.age_group || undefined,
        experience_level: values.experience_level || undefined,
        availability_dates: availability,
        createdBy: user.email || null
      });
      setMessage('Saved! Redirecting...');
      router.push('/listings');
    } catch (e: any) {
      setMessage(e.message || 'Failed to save');
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Post a babysitter offer</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full rounded-md border px-3 py-2" {...register('name')} />
          {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">City</label>
            <input className="w-full rounded-md border px-3 py-2" {...register('city')} />
          </div>
          <div>
            <label className="block text-sm mb-1">Contact (email or phone)</label>
            <input className="w-full rounded-md border px-3 py-2" {...register('contact')} />
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Price per hour (€)</label>
          <input type="number" className="w-full rounded-md border px-3 py-2" {...register('hourly_rate')} />
        </div>
        <div>
          <label className="block text-sm mb-1">Description</label>
          <textarea className="w-full rounded-md border px-3 py-2" rows={4} {...register('description')} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-1">Age group</label>
            <select className="w-full rounded-md border px-3 py-2" {...register('age_group')}>
              <option value="">Select</option>
              <option value="0-2">0-2</option>
              <option value="3-5">3-5</option>
              <option value="6+">6+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Experience</label>
            <select className="w-full rounded-md border px-3 py-2" {...register('experience_level')}>
              <option value="">Select</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Languages (comma-separated)</label>
            <input className="w-full rounded-md border px-3 py-2" placeholder="et, en, ru" {...register('languages')} />
          </div>
        </div>
        <fieldset className="grid grid-cols-1 sm:grid-cols-4 gap-4 border rounded-lg p-4">
          <legend className="text-sm px-1">Availability (optional)</legend>
          <div>
            <label className="block text-sm mb-1">Date</label>
            <input type="date" className="w-full rounded-md border px-3 py-2" {...register('availability_date')} />
          </div>
          <div>
            <label className="block text-sm mb-1">From</label>
            <input type="time" className="w-full rounded-md border px-3 py-2" {...register('availability_from')} />
          </div>
          <div>
            <label className="block text-sm mb-1">To</label>
            <input type="time" className="w-full rounded-md border px-3 py-2" {...register('availability_to')} />
          </div>
          <div>
            <label className="block text-sm mb-1">Note</label>
            <input className="w-full rounded-md border px-3 py-2" {...register('availability_note')} />
          </div>
        </fieldset>
        <div className="flex items-center gap-3">
          <button disabled={isSubmitting} className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
            Post offer
          </button>
          {message && <span className="text-sm text-zinc-600">{message}</span>}
        </div>
      </form>
    </main>
  );
}
