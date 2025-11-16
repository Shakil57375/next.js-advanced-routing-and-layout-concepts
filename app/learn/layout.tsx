'use client';

import { LanguageSelector } from '@/components/language-selector';
import { useLanguage } from '@/hooks/use-language';
import Link from 'next/link';

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t, mounted } = useLanguage();

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b border-border/40 sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/learn" className="font-bold text-lg">
              📚 {t('learn.learnHub')}
            </Link>
            <div className="hidden md:flex gap-6 text-sm">
              <Link href="/learn/beginner" className="hover:text-foreground/70">
                🟢 {t('nav.beginner')}
              </Link>
              <Link
                href="/learn/intermediate"
                className="hover:text-foreground/70"
              >
                🔵 {t('nav.intermediate')}
              </Link>
              <Link href="/learn/advanced" className="hover:text-foreground/70">
                🟣 {t('nav.advanced')}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* <LanguageSelector /> */}
            <a
              href="/"
              className="text-sm px-3 py-1 border border-border rounded hover:bg-muted"
            >
              {t('nav.home')}
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-12 py-8 px-4 text-center text-sm text-foreground/50">
        <p>{t('footer.text')}</p>
      </footer>
    </div>
  );
}
