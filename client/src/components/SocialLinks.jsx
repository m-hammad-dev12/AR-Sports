import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

// Official social profiles. Only handles with a verified URL on file are
// listed — Facebook & LinkedIn are omitted until the owner supplies them.
const SOCIALS = [
  { label: 'Instagram', href: BUSINESS_CONFIG.socials.instagram },
  { label: 'TikTok', href: BUSINESS_CONFIG.socials.tiktok },
  { label: 'Threads', href: BUSINESS_CONFIG.socials.threads },
  { label: 'X', href: BUSINESS_CONFIG.socials.x },
];

export default function SocialLinks({ compact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SOCIALS.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`AR Sports on ${label}`}
          className={`inline-flex items-center gap-1.5 rounded-xl border border-gray-700 dark:border-gray-700 light:border-slate-300 bg-white/5 hover:bg-sports-accent hover:border-sports-accent hover:text-white text-gray-300 dark:text-gray-300 light:text-slate-700 font-bold transition-all ${
            compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
          }`}
        >
          {label}
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>
      ))}
    </div>
  );
}
