'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, LogIn, Info, Home } from 'lucide-react';

export function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-sidebar border-b border-sidebar-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo/Title */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold text-foreground font-heading group-hover:text-accent transition-colors">
            Roy's AD&D RAG AI
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className={`flex items-center gap-2 text-sm transition-colors ${
              isActive('/')
                ? 'text-accent font-medium'
                : 'text-sidebar-foreground hover:text-accent'
            }`}
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>

          <Link
            href="/about"
            className={`flex items-center gap-2 text-sm transition-colors ${
              isActive('/about')
                ? 'text-accent font-medium'
                : 'text-sidebar-foreground hover:text-accent'
            }`}
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">About</span>
          </Link>

          <Link
            href="/login"
            className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
              isActive('/login')
                ? 'bg-primary text-primary-foreground'
                : 'bg-primary/80 hover:bg-primary text-primary-foreground'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
