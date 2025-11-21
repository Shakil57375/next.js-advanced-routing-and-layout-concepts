'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const CustomLink = ({ path, children }) => {
  const pathName = usePathname();
  const active = pathName === path;
  return (
    <div>
      <Link
        href={path}
        className={`px-4 py-3 text-sm font-medium hover:text-primary transition-colors ${
          active
            ? 'text-primary px-4 py-3 text-sm font-medium border-b-2 border-purple-500 '
            : 'text-foreground/70'
        }`}
      >
        {children}
      </Link>
    </div>
  );
};

export default CustomLink;
