'use client';

import { useSession, signOut } from 'next-auth/react';
import { SignInButton } from './SignInButton';

export function UserProfile() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm bg-muted animate-pulse" />
          <div className="flex-1">
            <div className="h-4 bg-muted rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="p-4 border-t border-sidebar-border">
        <SignInButton />
      </div>
    );
  }

  const userInitial = session.user.name?.charAt(0).toUpperCase() || session.user.email?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="p-4 border-t border-sidebar-border">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
          {userInitial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-sidebar-foreground truncate">
            {session.user.name || session.user.email}
          </div>
          <button
            onClick={() => signOut()}
            className="text-xs text-muted-foreground hover:text-sidebar-foreground"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
