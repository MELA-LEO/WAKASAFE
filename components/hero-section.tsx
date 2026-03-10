'use client';

import { useLanguage } from '@/lib/context';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, AlertCircle } from 'lucide-react';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 py-20 md:py-32">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-green-200 opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-32 -left-40 h-80 w-80 rounded-full bg-blue-200 opacity-20 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:gap-8 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2">
                <AlertCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">
                  Real-time road safety updates
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
                {t('hero.title')}
              </h1>

              <p className="text-lg text-slate-600 md:text-xl">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
              <Link href="/map" className="flex-1">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl"
                >
                  {t('hero.cta')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/report" className="flex-1">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-slate-300 text-slate-900 hover:bg-slate-50"
                >
                  {t('hero.secondaryCta')}
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="space-y-3 pt-4">
              <p className="text-sm font-medium text-slate-600">
                Trusted by travelers across SE Nigeria
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-green-400 border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-slate-600">
                  1000+ reports submitted
                </span>
              </div>
            </div>
          </div>

          {/* Right visual - Animated map/illustration */}
          <div className="relative h-96 md:h-full min-h-96 animate-fade-up">
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
              {/* Simulated map visualization */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-emerald-300 to-green-500">
                {/* Grid pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

                {/* Animated elements on map */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-200 rounded-full animate-pulse"></div>
                <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-red-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>

                {/* Road lines */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 400 300"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 0 150 Q 100 100, 200 120 T 400 150"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="20"
                    fill="none"
                  />
                  <path
                    d="M 0 80 L 400 220"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="15"
                    fill="none"
                  />
                </svg>

                {/* Text overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold mb-2">SE Nigeria</div>
                    <div className="text-sm opacity-75">Real-time Safety Map</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="absolute -bottom-8 -left-4 rounded-lg bg-white p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">7 Cities</div>
                  <div className="text-xs text-slate-500">Covered</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 rounded-lg bg-white p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="text-lg">⚠</span>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">24/7</div>
                  <div className="text-xs text-slate-500">Monitoring</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
