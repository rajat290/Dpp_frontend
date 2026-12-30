'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import './site-chrome.css';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/components/shadcn/sheet';
import { NavMenu } from '@/components/marketing/NavMenu';
import { Menu } from '@/components/ui/icons';

const menus = [
  {
    label: 'Platform',
    links: [
      { label: 'Platform overview', href: '/platform', description: 'Records, suppliers, evidence and passports' },
      { label: 'Digital Product Passport', href: '/dpp', description: 'Product identity and passport workflows' },
      { label: 'How it works', href: '/how-it-works', description: 'From first product to maintained passport' },
      { label: 'Trust Center', href: '/trust', description: 'Access control and data handling' },
    ],
  },
  {
    label: 'Solutions',
    links: [
      { label: 'For manufacturers', href: '/solutions/manufacturers', description: 'Answer buyer requests with one record' },
      { label: 'For brands & sourcing', href: '/solutions/brands', description: 'Coordinate your supplier network' },
      { label: 'For suppliers', href: '/solutions/suppliers', description: 'Respond to clear requests' },
      { label: 'Services', href: '/services', description: 'Implementation and data support' },
    ],
  },
  {
    label: 'Resources',
    links: [
      { label: 'Guides', href: '/resources', description: 'Articles on passports and traceability' },
      { label: 'DPP readiness checklist', href: '/dpp-readiness-checklist', description: 'See what you already have' },
      { label: 'FibraTrace vs spreadsheets', href: '/compare/spreadsheets', description: 'When files stop being enough' },
      { label: 'EU textile DPP timeline', href: '/regulatory-timeline', description: 'Official milestones and sources' },
    ],
  },
];
const pageLinks = [
  { label: 'Industries', href: '/industries' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
];
const utilityLinks = [
  { label: 'Supplier help', href: '/solutions/suppliers' },
  { label: 'Log in', href: '/sign-in' },
  { label: 'Contact us', href: '/contact' },
];

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
}

const navItem = 'nav-item';

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';
  useEffect(() => setOpen(false), [pathname]);
  const current = (href: string) => (isActive(pathname, href) ? 'page' : undefined);

  return (
    <>
      <div className="utility-bar">
        <nav className="m-wrap" aria-label="Account and support">
          {utilityLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
      </div>
      <header className="site-header">
        <div className="m-wrap header-inner">
          <Link href="/" className="brand" aria-label="FibraTrace home">
            <img className="brand-mark" src="/brand-mark.svg" alt="" width="34" height="34" />
            <span className="brand-name">FibraTrace</span>
          </Link>

          <nav className="ml-auto max-[1100px]:hidden" aria-label="Main navigation">
            <ul className="nav-list">
              {menus.map(menu => <NavMenu key={menu.label} label={menu.label} links={menu.links} pathname={pathname} className={navItem} />)}
              {pageLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={navItem} aria-current={current(link.href)} data-active={isActive(pathname, link.href)}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link className="header-cta max-[1100px]:hidden" href="/contact">Book a demo</Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="ml-auto hidden size-11 cursor-pointer place-items-center rounded-[4px] border border-white/40 bg-transparent text-white max-[1100px]:grid" aria-label="Open navigation menu">
              <Menu size={22} />
            </SheetTrigger>
            <SheetContent title="Menu">
              {[...menus, { label: 'Company', links: [...pageLinks, ...utilityLinks] }].map(group => (
                <div key={group.label} className="grid">
                  <b className="px-3 pt-3 pb-1 text-xs tracking-widest text-muted-foreground uppercase">{group.label}</b>
                  {group.links.map(link => (
                    <SheetClose asChild key={link.href}>
                      <Link href={link.href} aria-current={current(link.href)} className="flex min-h-11 items-center rounded-[4px] px-3 text-[15px] hover:bg-secondary aria-[current=page]:bg-secondary aria-[current=page]:font-bold">{link.label}</Link>
                    </SheetClose>
                  ))}
                </div>
              ))}
              <SheetClose asChild><Link href="/contact" className="m-btn mt-4">Book a demo</Link></SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}

const footerColumns = [
  { title: 'Platform', links: [['Overview', '/platform'], ['Digital Product Passport', '/dpp'], ['How it works', '/how-it-works'], ['Live product demo', '/customer-demo'], ['Trust Center', '/trust']] },
  { title: 'Solutions', links: [['Manufacturers', '/solutions/manufacturers'], ['Brands & sourcing', '/solutions/brands'], ['Suppliers', '/solutions/suppliers'], ['Services', '/services'], ['Industries', '/industries']] },
  { title: 'Resources', links: [['Guides', '/resources'], ['Readiness checklist', '/dpp-readiness-checklist'], ['Vs spreadsheets', '/compare/spreadsheets'], ['Textile DPP timeline', '/regulatory-timeline'], ['Pricing', '/pricing']] },
  { title: 'Company', links: [['About', '/about'], ['Contact', '/contact'], ['Privacy policy', '/privacy'], ['Terms', '/terms'], ['Cookie policy', '/cookies']] },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="m-wrap">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Link href="/" className="brand" aria-label="FibraTrace home">
              <img className="brand-mark" src="/brand-mark.svg" alt="" width="34" height="34" />
              <span className="brand-name">FibraTrace</span>
            </Link>
            <p>Connected product, supplier and evidence data for manufacturing supply chains.</p>
          </div>
          <div className="footer-links">
            {footerColumns.map(column => (
              <div key={column.title}>
                <b>{column.title}</b>
                {column.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FibraTrace</span>
          <span>Role-based access · Tenant data isolation · Activity history</span>
        </div>
      </div>
    </footer>
  );
}
