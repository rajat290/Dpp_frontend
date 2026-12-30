'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { BarChart3, Boxes, Cable, Building2, ClipboardList, FileCheck2, GitBranch, LayoutDashboard, Menu, Package, QrCode, Settings2, ShieldCheck, Users, X } from '@/components/ui/icons';
import { SignOutButton } from '@/components/auth/SignOutButton';

type NavigationItem = { href: string; label: string; icon: string };
type Props = { children: React.ReactNode; navigation: NavigationItem[]; workspaceName: string; workspaceRole: string; userName: string; userEmail: string };

const icons = { overview: LayoutDashboard, products: Package, suppliers: Users, materials: Boxes, documents: FileCheck2, requests: ClipboardList, traceability: GitBranch, passports: QrCode, reports: BarChart3, integrations: Cable, settings: Settings2, security: ShieldCheck } as const;
const groups = [
  { label: 'WORKSPACE', items: ['overview', 'products', 'materials', 'suppliers'] },
  { label: 'OPERATIONS', items: ['requests', 'documents', 'traceability', 'passports', 'reports'] },
  { label: 'CONNECTIVITY', items: ['integrations'] },
  { label: 'ADMINISTRATION', items: ['settings', 'security', 'design-system'] },
];

export function WorkspaceShell({ children, navigation, workspaceName, workspaceRole, userName, userEmail }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => { setMobileOpen(false); }, [pathname]);
  const navByHref = useMemo(() => new Map(navigation.map((item) => [item.href, item])), [navigation]);
  const initials = (userName || userEmail).split(/[\s@._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');

  function renderItem(item: NavigationItem) {
    const Icon = icons[item.href as keyof typeof icons] ?? Building2;
    const active = pathname === '/workspace/' + item.href || (item.href !== 'overview' && pathname.startsWith('/workspace/' + item.href + '/'));
    return <Link key={item.href} href={'/workspace/' + item.href} className={'ft-nav-link' + (active ? ' is-active' : '')} aria-current={active ? 'page' : undefined} title={item.label}>
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" /><span>{item.label}</span>
    </Link>;
  }

  return <div className={'ft-app-shell' + (collapsed ? ' is-collapsed' : '')}>
    <button className={'ft-mobile-scrim' + (mobileOpen ? ' is-visible' : '')} type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation" tabIndex={mobileOpen ? 0 : -1} />
    <aside className={'ft-sidebar' + (mobileOpen ? ' is-mobile-open' : '')} aria-label="Application sidebar">
      <Link className="ft-brand" href="/workspace/overview" aria-label="FibraTrace home">
        <img src="/brand-mark.svg" alt="" width="36" height="36" />
        <span className="ft-brand-copy"><strong>FibraTrace</strong><small>PRODUCT DATA WORKSPACE</small></span>
      </Link>
      <div className="ft-workspace-context">
        <span className="ft-overline">CURRENT WORKSPACE</span>
        <strong title={workspaceName}>{workspaceName}</strong>
        <span className="ft-role-label">{workspaceRole.replaceAll('_', ' ')}</span>
      </div>
      <nav className="ft-primary-nav" aria-label="Primary navigation">
        {groups.map((group) => {
          const items = group.items.map((key) => navByHref.get(key)).filter((item): item is NavigationItem => Boolean(item));
          if (!items.length) return null;
          return <div className="ft-nav-group" key={group.label}><span className="ft-nav-group-label">{group.label}</span>{items.map(renderItem)}</div>;
        })}
      </nav>
      <div className="ft-sidebar-footer">
        <div className="ft-sidebar-user"><span className="ft-avatar" aria-hidden="true">{initials || 'U'}</span><span className="ft-user-copy"><strong>{userName || 'Workspace user'}</strong><small>{userEmail}</small></span></div>
        <SignOutButton />
      </div>
    </aside>
    <div className="ft-main-column">
      <header className="ft-topbar">
        <div className="ft-topbar-left">
          <button className="ft-icon-button ft-mobile-menu" type="button" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
          <button className="ft-icon-button ft-collapse-button" type="button" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}><Menu size={18} /></button>
          <div className="ft-topbar-workspace"><span>Workspace</span><strong>{workspaceName}</strong></div>
        </div>
        <div className="ft-topbar-right"><span className="ft-environment"><span /> Secure workspace</span><span className="ft-topbar-divider" /><span className="ft-topbar-identity"><span className="ft-avatar ft-avatar-small" aria-hidden="true">{initials || 'U'}</span><span>{userName || userEmail}</span></span></div>
      </header>
      <main className="ft-page-content">{children}</main>
      <footer className="ft-app-footer"><span>FibraTrace</span><span>Product data and supply-chain workspace</span></footer>
    </div>
  </div>;
}
