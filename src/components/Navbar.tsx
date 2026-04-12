'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Droplets,
  LayoutDashboard,
  FlaskConical,
  Waves,
  History,
  Menu,
  X,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/alkalinity', label: 'Alkalinity', icon: FlaskConical },
  { href: '/salinity', label: 'Salinity', icon: Waves },
  { href: '/history', label: 'History', icon: History },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="sidebar-overlay visible"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Droplets size={22} />
          </div>
          <span className="sidebar-logo-text">AquaCalc AI</span>
        </div>

        <span className="sidebar-label">Menu</span>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon className="nav-icon" size={20} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="footer">
          <p>© 2026 AquaCalc AI — Created by Yashuu</p>
        </div>
      </aside>
    </>
  );
}
