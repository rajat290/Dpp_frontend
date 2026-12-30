import { PublicPassport } from '@/components/portal/PublicPassport';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Product passport', robots: { index: false, follow: false } };
export default async function PassportPage({ params }: { params: Promise<{ identifier: string }> }) {
  const { identifier } = await params;
  if (!/^[A-Za-z0-9_-]{32,128}$/.test(identifier)) return <main className="public-passport"><div className="passport-demo-alert"><b>Passport unavailable</b><span>The product identifier is invalid or unavailable.</span></div></main>;
  const apiBase = (process.env.API_INTERNAL_URL || 'http://127.0.0.1:4000/api/v1').replace(/\/$/, '');
  try {
    const response = await fetch(`${apiBase}/public/passports/${encodeURIComponent(identifier)}`, { cache: 'no-store' });
    if (!response.ok) return <main className="public-passport"><div className="passport-demo-alert"><b>Passport unavailable</b><span>This product information page is unavailable or has been withdrawn.</span></div></main>;
    const result = await response.json() as { passport?: Record<string, unknown> };
    if (!result.passport) return <main className="public-passport"><div className="passport-demo-alert"><b>Passport unavailable</b><span>This product information page is unavailable or has been withdrawn.</span></div></main>;
    return <PublicPassport identifier={identifier} publishedPassport={result.passport} />;
  } catch {
    return <main className="public-passport"><div className="passport-demo-alert"><b>Passport temporarily unavailable</b><span>Please try scanning this product identifier again later.</span></div></main>;
  }
}
