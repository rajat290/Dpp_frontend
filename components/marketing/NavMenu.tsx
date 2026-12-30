'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from '@/components/ui/icons';

type NavLink = { label: string; href: string; description: string };

/** Header dropdown. Opens on hover, click or keyboard; links stay in the server HTML. */
export function NavMenu({ label, links, pathname, className }: { label: string; links: NavLink[]; pathname: string; className: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const active = links.some(link => pathname === link.href || pathname.startsWith(link.href + '/'));
  const id = `menu-${label.toLowerCase()}`;

  const show = () => { clearTimeout(timer.current); setOpen(true); };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };
  useEffect(() => { hide(); return () => clearTimeout(timer.current); }, [pathname]);

  return (
    <li
      className="nav-menu"
      onPointerEnter={event => { if (event.pointerType === 'mouse') show(); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') timer.current = setTimeout(() => setOpen(false), 160); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) hide(); }}
      onKeyDown={event => { if (event.key === 'Escape') { hide(); event.currentTarget.querySelector('button')?.focus(); } }}
    >
      {/* A mouse has already opened the menu by hovering, so its click must not close it again. */}
      <button type="button" className={className} data-active={active} aria-expanded={open} aria-controls={id}
        onClick={event => (open && (event.nativeEvent as PointerEvent).pointerType !== 'mouse' ? hide() : show())}>
        {label} <ChevronDown size={14} />
      </button>
      <div id={id} className="nav-panel" data-open={open}>
        <ul>
          {links.map(link => (
            <li key={link.href}>
              <Link href={link.href} onClick={hide} aria-current={pathname === link.href ? 'page' : undefined}>
                <b>{link.label}</b>
                <span>{link.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
