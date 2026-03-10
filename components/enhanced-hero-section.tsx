'use client';

import { useLanguage } from '@/lib/context';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, AlertCircle, Car, Truck, Bike } from 'lucide-react';
import '@/lib/animations.css';

export function EnhancedHeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 md:py-32">
      {/* Decorative animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient blobs */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-green-500 opacity-10 blur-3xl animate-bounce-soft"></div>
        <div className="absolute -bottom-32 -left-40 h-80 w-80 rounded-full bg-blue-500 opacity-10 blur-3xl animate-bounce-soft" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 h-96 w-96 rounded-full bg-red-500 opacity-5 blur-3xl"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-500/20 px-4 py-2 border border-green-500/30">
                <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-300">
                  Real-time road safety updates
                </span>
              </div>

              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl text-balance">
                {t('hero.title') || 'WAKASAFE – Know Before You Waka'}
              </h1>

              <p className="text-base text-slate-300 sm:text-lg md:text-xl text-pretty leading-relaxed">
                {t('hero.subtitle') ||
                  'Stay safe on Southeast Nigerian roads with real-time incident reports, route advice, and emergency assistance'}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
              <Link href="/map" className="flex-1">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl hover:shadow-green-500/50 transition-all duration-300"
                >
                  {t('hero.cta') || 'Check Road Safety'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/report" className="flex-1">
                <Button
                  size="lg"
                  className="w-full bg-amber-400 hover:bg-amber-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {t('hero.secondaryCta') || 'Report Incident'}
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="space-y-3 pt-4">
              <p className="text-sm font-medium text-slate-400">
                Trusted by travelers across SE Nigeria
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-green-400 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white shadow-lg"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-slate-400">
                  1000+ reports submitted
                </span>
              </div>
            </div>
          </div>

          {/* Right visual - Animated road illustration */}
          <div className="relative h-96 md:h-full min-h-96 animate-fade-up">
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
              {/* Road background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-emerald-500 to-green-600">
                {/* Road lines animation */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-20"
                  viewBox="0 0 400 300"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Main highways */}
                  <path
                    d="M 0 150 Q 100 100, 200 120 T 400 150"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="25"
                    fill="none"
                  />
                  <path
                    d="M 0 80 L 400 220"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="18"
                    fill="none"
                  />
                  <path
                    d="M 50 0 Q 150 150, 350 300"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="15"
                    fill="none"
                  />

                  {/* Road markings */}
                  <line
                    x1="200"
                    y1="100"
                    x2="200"
                    y2="200"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    strokeDasharray="10,5"
                  />
                </svg>

                {/* Animated incident markers */}
                <div className="absolute inset-0">
                  {/* Safe zone */}
                  <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>

                  {/* Caution zone */}
                  <div
                    className="absolute top-1/3 right-1/4 w-2.5 h-2.5 bg-yellow-300 rounded-full animate-pulse"
                    style={{ animationDelay: '0.5s' }}
                  ></div>

                  {/* Danger zone */}
                  <div
                    className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-red-400 rounded-full animate-pulse"
                    style={{ animationDelay: '1s' }}
                  ></div>
                </div>

                {/* Animated vehicles */}
                <div className="absolute inset-0 overflow-hidden">
                  {/* Vehicle 1 - Car */}
                  <div className="absolute top-12 left-0 animate-vehicle-1">
                    <div className="text-4xl">🚗</div>
                  </div>

                  {/* Vehicle 2 - Bus */}
                  <div className="absolute top-1/2 right-0 animate-vehicle-2">
                    <div className="text-4xl">🚌</div>
                  </div>

                  {/* Vehicle 3 - Motorcycle */}
                  <div className="absolute bottom-12 left-0 animate-vehicle-3">
                    <div className="text-4xl">🏍</div>
                  </div>
                </div>

                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                {/* Center text overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                    SE Nigeria
                  </div>
                  <div className="text-xs md:text-sm opacity-90 text-white drop-shadow-lg">
                    Real-time Safety Map
                  </div>
                  <div className="flex gap-3 mt-3">
                    <div className="flex items-center gap-1 text-white text-xs drop-shadow-lg">
                      <div className="w-2 h-2 rounded-full bg-green-300"></div>
                      Safe
                    </div>
                    <div className="flex items-center gap-1 text-white text-xs drop-shadow-lg">
                      <div className="w-2 h-2 rounded-full bg-yellow-300"></div>
                      Caution
                    </div>
                    <div className="flex items-center gap-1 text-white text-xs drop-shadow-lg">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      Danger
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="absolute -bottom-8 -left-4 rounded-lg bg-white p-4 shadow-2xl border border-slate-200">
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

            <div className="absolute -top-4 -right-4 rounded-lg bg-white p-4 shadow-2xl border border-slate-200">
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
