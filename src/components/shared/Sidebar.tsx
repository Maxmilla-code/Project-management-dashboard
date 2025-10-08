"use client"
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'Tasks', href: '/tasks' },
  { name: 'Analytics', href: '/analytics' },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-surface text-text-primary p-4 flex flex-col">
      <div className="text-2xl font-bold mb-8">TaskBoard Pro</div>
      <nav>
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="mb-2">
              <Link href={item.href} legacyBehavior>
                <a
                  className={`flex items-center p-2 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-primary text-white'
                      : 'hover:bg-surface-light'
                  }`}
                >
                  {item.name}
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;