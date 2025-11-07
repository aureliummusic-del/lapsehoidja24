export type Availability = {
  date: string; // ISO date yyyy-MM-dd
  from: string; // HH:mm
  to: string;   // HH:mm
  city: string;
  note?: string;
};

export type Babysitter = {
  id?: string;
  name: string;
  city: string;
  contact: string; // email or phone
  hourly_rate: number;
  description?: string;
  availability_dates: Availability[];
  languages: string[]; // ['et','en','ru']
  rating?: number;
  age_group?: string; // e.g. '0-2','3-5','6+'
  experience_level?: string; // 'beginner','intermediate','expert'
  createdAt?: number;
  createdBy?: string | null; // user email
};

export type Booking = {
  id?: string;
  parent_name: string;
  babysitter_id: string;
  date: string; // ISO date
  message?: string;
  createdAt?: number;
};

export type Review = {
  id?: string;
  babysitter_id: string;
  rating: number;
  text: string;
  createdAt?: number;
};
