import {initializeApp, getApps} from 'firebase/app';
import {getAuth, isSignInWithEmailLink, onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailLink, signOut, type User} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

const cfg = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

export const enabled = Object.values(cfg).every(Boolean);

export const app = enabled ? (getApps().length ? getApps()[0]! : initializeApp(cfg as any)) : undefined as any;
export const auth = enabled ? getAuth(app) : (undefined as any);
export const db = enabled ? getFirestore(app) : (undefined as any);

export const AuthAPI = {
  isLink: () => enabled && (typeof window !== 'undefined') && isSignInWithEmailLink(auth, window.location.href),
  sendLink: async (email: string) => {
    if (!enabled) throw new Error('Auth not configured');
    const url = `${process.env.NEXT_PUBLIC_SITE_URL}`;
    const acs = { url, handleCodeInApp: true } as const;
    await sendSignInLinkToEmail(auth, email, acs);
    if (typeof window !== 'undefined') localStorage.setItem('emailForSignIn', email);
  },
  completeFromLink: async () => {
    if (!enabled || typeof window === 'undefined') return;
    const email = localStorage.getItem('emailForSignIn') || window.prompt('Enter your email for confirmation') || '';
    await signInWithEmailLink(auth, email, window.location.href);
    localStorage.removeItem('emailForSignIn');
  },
  onChange: (cb: (u: User | null) => void) => (enabled ? onAuthStateChanged(auth, cb) : () => {}),
  signOut: () => (enabled ? signOut(auth) : Promise.resolve())
};
