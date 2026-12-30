'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Header, Footer } from '@/components/SiteChrome';
import { Reveal } from '@/components/marketing/Reveal';

export function SiteChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const isProductExperience = ['/workspace', '/admin', '/supplier', '/p/', '/customer-demo'].some(prefix => pathname === prefix || pathname.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`));
  return <div className={isProductExperience ? 'product-experience-shell' : 'marketing-site-shell'}>{!isProductExperience && <Header/>}{children}{!isProductExperience && <Footer/>}{!isProductExperience && <Reveal/>}</div>;
}
