'use client';

import { signIn } from 'next-auth/react';

export function SignInButton() {
  return (
    <button
      onClick={() => signIn('azure-ad')}
      className="w-full px-4 py-2 bg-primary hover:bg-primary/80 text-primary-foreground transition-colors text-sm"
    >
      Sign in with Microsoft
    </button>
  );
}
