'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/context';
import { LanguageSwitcher } from './language-switcher';
import { Button } from '@/components/ui/button';
import { Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const { t, user, logout } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: t('header.nav.home') },
    { href: '/get-started', label: 'Get Started' },
    ...(user.isLoggedIn ? [{ href: '/profile', label: 'Profile' }] : []),
    { href: '/map', label: 'Road Map' },
    { href: '/route-advice', label: t('header.nav.advice') },
    { href: '/report', label: t('header.nav.report') },
    { href: '/logistics', label: t('header.nav.logistics') },
    { href: '/premium', label: t('header.nav.premium') },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#28A745] to-[#007BFF] flex items-center justify-center">
                <span className="text-white font-bold text-sm">W</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-xs font-bold text-foreground">
                  {t('header.title')}
                </span>
                <span className="text-xs text-muted-foreground leading-none">
                  {t('header.tagline')}
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button variant="ghost" size="sm" className="text-sm">
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Personalized Greeting */}
            {user.isLoggedIn && (user.nickname || user.fullName) && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 border border-blue-200">
                <span className="text-sm font-semibold text-blue-900">
                  {`Hello ${user.nickname || user.fullName}!`}
                </span>
              </div>
            )}

            <LanguageSwitcher />

            {/* Logout Button */}
            {user.isLoggedIn && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  logout();
                  // Optional: redirect to home
                }}
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            )}

            {/* Sign In Button */}
            {!user.isLoggedIn && (
              <Link href="/sign-in">
                <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-border py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sm"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
