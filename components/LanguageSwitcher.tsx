"use client";
import {locales, usePathname, Link} from '@/i18n/routing';

export default function LanguageSwitcher() {
  const pathname = usePathname();
  return (
    <div className="flex gap-2">
      {locales.map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          className="px-2 py-1 text-xs rounded border border-transparent hover:border-blue-200"
        >
          {loc.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
