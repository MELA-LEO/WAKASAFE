'use client';

import { useLanguage } from '@/lib/context';
import { EnhancedHeroSection } from '@/components/enhanced-hero-section';
import { LiveFeed } from '@/components/live-feed';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import {
  Map,
  AlertTriangle,
  Navigation,
  Phone,
  Building2,
  Crown,
} from 'lucide-react';

export default function Home() {
  const { t, user } = useLanguage();

  const features = [
    {
      icon: Map,
      title: t('home.features.map'),
      description: t('home.features.mapDesc'),
      href: '/map',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: AlertTriangle,
      title: t('home.features.report'),
      description: t('home.features.reportDesc'),
      href: '/report',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Navigation,
      title: t('home.features.advice'),
      description: t('home.features.adviceDesc'),
      href: '/route-advice',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Phone,
      title: t('home.features.sos'),
      description: t('home.features.sosDesc'),
      href: '/sos',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Building2,
      title: t('home.features.logistics'),
      description: 'Register fleet for group safety',
      href: '/logistics',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Crown,
      title: 'Premium Features',
      description: 'Unlock advanced safety tools',
      href: '/premium',
      color: 'bg-yellow-100 text-yellow-600',
    },
  ];

  return (
    <main className="w-full">
      {/* Enhanced Hero Section with animations */}
      <EnhancedHeroSection />

      {/* Dashboard Greeting - Only for logged in users */}
      {user.isLoggedIn && (user.nickname || user.fullName) && (
        <section className="py-8 bg-white border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {`Hello ${user.nickname || user.fullName}!`}
                </h2>
                <p className="text-slate-600 mt-1">
                  Welcome back to WAKASAFE. Check the latest road safety updates below.
                </p>
              </div>
              <Link href="/profile">
                <Button size="sm" variant="outline" className="rounded-lg">
                  View Profile
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Live Feed & Info Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 via-slate-50 to-green-50 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Live Feed - Main Content */}
            <div className="lg:col-span-2">
              <LiveFeed />
            </div>

            {/* Safety Tip Card */}
            <div className="lg:col-span-1">
              <Card className="p-6 bg-white border-slate-200 h-full flex flex-col justify-center">
                <h3 className="font-semibold mb-3">
                  {t('home.safety') || 'Safety Tip'}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Always check the live incident feed before traveling. Report emergencies immediately via SOS.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  {t('home.learnMore') || 'Learn More'}
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Complete Safety Solution
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access all the tools you need to stay safe and help others on SE
              Nigerian roads
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.href} href={feature.href}>
                  <Card className="h-full p-6 hover:shadow-lg transition-shadow cursor-pointer border border-border hover:border-primary/50">
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { label: '7 Cities', value: 'Covered' },
              { label: '1000+', value: 'Reports Submitted' },
              { label: '24/7', value: 'Monitoring' },
              { label: 'Free', value: 'To Join' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-slate-600">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Stay Safe?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start monitoring road safety in your area right now
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/map">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                View Live Map
              </Button>
            </Link>
            <Link href="/report">
              <Button size="lg" variant="outline">
                Report an Incident
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 mb-8">
            <div>
              <h4 className="font-semibold mb-4">WAKASAFE</h4>
              <p className="text-sm text-muted-foreground">
                Know Before You Waka
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/map" className="hover:text-foreground">
                    Live Map
                  </Link>
                </li>
                <li>
                  <Link href="/report" className="hover:text-foreground">
                    Report
                  </Link>
                </li>
                <li>
                  <Link href="/route-advice" className="hover:text-foreground">
                    Route Advice
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>
              © 2026 WAKASAFE. Know Before You Waka. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
