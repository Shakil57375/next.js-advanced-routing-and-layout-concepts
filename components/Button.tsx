'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

const Button = ({ text, className }: { text: string; className?: string }) => {
  const router = useRouter();

  const handleClick = () => {
    // Handle button click event
    router.push('/');
  };

  return (
    <div>
      <button onClick={handleClick} className={className}>
        {text}
      </button>
    </div>
  );
};

export default Button;
