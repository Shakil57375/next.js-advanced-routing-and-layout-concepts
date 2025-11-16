'use client';

import Link from 'next/link';
import { useLanguage } from '@/hooks/use-language';
import { LANGUAGES } from '@/lib/i18n/config';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Navbar() {
  const { language, mounted, switchLanguage } = useLanguage();

  if (!mounted) return null;

  const navItems = [
    { label: 'Learn', href: '/learn', icon: '📚' },
    { label: 'Docs', href: '/docs', icon: '📖' },
    { label: 'Dashboard', href: '/dashboard', icon: '📊' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg group"
          >
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-lg text-sm group-hover:shadow-lg transition">
              Next.js
            </span>
            <span className="hidden sm:inline bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent font-bold">
              Academy
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button variant="ghost" size="sm" className="gap-2">
                  {item.icon} {item.label}
                </Button>
              </Link>
            ))}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                🌍 {LANGUAGES[language].name}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {Object.entries(LANGUAGES).map(([code, lang]) => (
                <DropdownMenuItem
                  key={code}
                  className="cursor-pointer"
                  onClick={() => switchLanguage(code as any)}
                >
                  {lang.code} {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
