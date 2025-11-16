'use client';

import { useLanguage } from '@/hooks/use-language';
import Link from 'next/link';

export default function LearnHub() {
  const { t, mounted } = useLanguage();

  if (!mounted) return null;

  const levels = [
    {
      level: 'beginner',
      color: 'from-green-500 to-emerald-500',
      href: '/learn/beginner',
      topicsKeys: ['staticRoutes', 'fileBasedRouting', 'pages'],
    },
    {
      level: 'intermediate',
      color: 'from-blue-500 to-indigo-500',
      href: '/learn/intermediate',
      topicsKeys: ['dynamicRoutes', 'catchAllRoutes', 'optionalCatchAll'],
    },
    {
      level: 'advanced',
      color: 'from-purple-500 to-pink-500',
      href: '/learn/advanced',
      topicsKeys: ['serverComponents', 'useClient', 'middleware'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-balance">{t('learn.hub')}</h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            {t('learn.subtitle')}
          </p>
        </div>

        {/* Learning Paths */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {levels.map((level) => (
            <Link key={level.level} href={level.href}>
              <div
                className={`bg-gradient-to-br ${level.color} text-white rounded-xl p-8 h-full hover:shadow-xl transition cursor-pointer`}
              >
                <div className="text-5xl mb-4">{t(`${level.level}.emoji`)}</div>
                <h2 className="text-2xl font-bold mb-2">
                  {t(`${level.level}.title`)}
                </h2>
                <p className="mb-6 opacity-90">
                  {t(`${level.level}.learnDesc`)}
                </p>
                <div className="space-y-2">
                  {level.topicsKeys.map((topicKey) => (
                    <div key={topicKey} className="text-sm opacity-80">
                      ✓ {t(`${level.level}.${topicKey}`)}
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Features */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-12 space-y-8">
          <h2 className="text-3xl font-bold text-center">{t('learn.what')}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: '🌍',
                titleKey: 'multilingual',
                descKey: 'multilingualDesc',
              },
              {
                icon: '🎮',
                titleKey: 'interactive',
                descKey: 'interactiveDesc',
              },
              {
                icon: '👶',
                titleKey: 'hands',
                descKey: 'handsDesc',
              },
              {
                icon: '📚',
                titleKey: 'progressive',
                descKey: 'progressiveDesc',
              },
            ].map((feature) => (
              <div key={feature.titleKey} className="flex gap-4">
                <div className="text-3xl flex-shrink-0">{feature.icon}</div>
                <div>
                  <h3 className="font-bold mb-1">
                    {t(`features.${feature.titleKey}`)}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {t(`features.${feature.descKey}`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { emoji: '📖', titleKey: 'docs', href: '/docs' },
            { emoji: '🎯', titleKey: 'dashboard', href: '/dashboard' },
            { emoji: '📚', titleKey: 'learn', href: '/learn' },
          ].map((link) => (
            <a
              key={link.titleKey}
              href={link.href}
              className="flex items-center gap-4 p-6 border border-border rounded-lg hover:border-foreground/50 transition text-center"
            >
              <div className="text-3xl">{link.emoji}</div>
              <span className="font-bold flex-1">
                {t(`nav.${link.titleKey}`)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
