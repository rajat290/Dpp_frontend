import type { Metadata } from 'next';
import './admin-operations.css';

export const metadata: Metadata = {
  title: 'Platform administration',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
