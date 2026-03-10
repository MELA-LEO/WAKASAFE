'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cities } from '@/lib/cities';
import { ArrowRight, AlertTriangle, CheckCircle, Clock, Zap, MapPin, Shield } from 'lucide-react';

interface Route {
  name: string;
  distance: string;
  duration: string;
  safeSegments: number;
  dangerSegments: number;
  warnings: string[];
  recommended: boolean;
  safetyScore: number;
}

interface SafetyScorePanel {
  score: number;
  level: string;
  message: string;
}

export default function RouteAdvicePage() {
  const { t } = useLanguage();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [routes, setRoutes] = useState<Route[] | null>(null);

  const handleGetAdvice = () => {
    if (!origin || !destination) return;

    // Simulate generating routes
    const mockRoutes: Route[] = [
      {
        name: 'Recommended (Safest)',
        distance: '45 km',
        duration: '1h 15m',
        safeSegments: 8,
        dangerSegments: 1,
        safetyScore: 85,
        warnings: ['Minor checkpoint at km 20'],
        recommended: true,
      },
      {
        name: 'Fastest Route',
        distance: '38 km',
        duration: '55m',
        safeSegments: 5,
        dangerSegments: 3,
        safetyScore: 58,
        warnings: [
          'Multiple checkpoints reported',
          'Recent robbery activity - km 15-25',
        ],
        recommended: false,
      },
      {
        name: 'Scenic Route',
        distance: '52 km',
        duration: '1h 30m',
        safeSegments: 10,
        dangerSegments: 0,
        safetyScore: 95,
        warnings: [],
        recommended: false,
      },
    ];

    setRoutes(mockRoutes);
  };

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('route.title')}</h1>
          <p className="text-lg text-muted-foreground">{t('route.subtitle')}</p>
        </div>

        {/* Route Selection Form */}
        <Card className="p-8 mb-8">
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {/* Origin */}
              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  {t('route.form.origin')}
                </label>
                <Select value={origin} onValueChange={setOrigin}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city.name} value={city.name}>
                        {city.name} ({city.state})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Arrow */}
              <div className="flex items-end justify-center pb-2">
                <ArrowRight className="w-5 h-5 text-slate-400" />
              </div>

              {/* Destination */}
              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  {t('route.form.destination')}
                </label>
                <Select
                  value={destination}
                  onValueChange={setDestination}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city.name} value={city.name}>
                        {city.name} ({city.state})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              onClick={handleGetAdvice}
              disabled={!origin || !destination}
              size="lg"
              className="w-full h-12"
            >
              {t('route.form.submit')}
            </Button>
          </div>
        </Card>

        {/* Route Results */}
        {routes && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t('route.results.title')}</h2>
              
              {/* Safety Score Panel */}
              <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="text-xs text-slate-600 font-semibold">Safety Score</div>
                    <div className="text-2xl font-bold text-green-700">{routes[0].safetyScore}%</div>
                    <div className="text-xs text-green-600">Suggested safer route available</div>
                  </div>
                </div>
              </Card>
            </div>

            {routes.map((route, index) => (
              <Card
                key={index}
                className={`p-6 border-l-4 transition-all ${
                  route.recommended
                    ? 'border-l-green-500 bg-green-50 border border-green-200'
                    : 'border-l-slate-300 border border-border'
                }`}
              >
                <div className="space-y-4">
                  {/* Route Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        {route.recommended ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-green-700">{route.name}</span>
                          </>
                        ) : (
                          route.name
                        )}
                      </h3>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="text-sm font-semibold text-slate-700">Safety Score:</div>
                        <div className={`text-lg font-bold ${route.safetyScore >= 80 ? 'text-green-600' : route.safetyScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {route.safetyScore}%
                        </div>
                        {route.safetyScore >= 80 && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">Safe</span>
                        )}
                        {route.safetyScore < 80 && route.safetyScore >= 60 && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded">Moderate</span>
                        )}
                        {route.safetyScore < 60 && (
                          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">Risky</span>
                        )}
                      </div>
                    </div>
                    {route.recommended && (
                      <div className="px-3 py-1 bg-green-200 text-green-900 text-xs font-semibold rounded-full">
                        Recommended
                      </div>
                    )}
                  </div>

                  {/* Route Map Visualization */}
                  <div className="bg-white rounded p-4 border border-slate-200">
                    <div className="text-xs text-slate-600 font-semibold mb-3">Route Corridor</div>
                    <div className="space-y-3">
                      {/* Visual route bar */}
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full flex">
                            {[...Array(route.safeSegments + route.dangerSegments)].map((_, i) => (
                              <div
                                key={i}
                                className={`flex-1 ${i < route.safeSegments ? 'bg-green-500' : 'bg-red-500'}`}
                                style={{ flexGrow: 1 }}
                              ></div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full"></span>Safe Zones ({route.safeSegments})</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded-full"></span>Danger Zones ({route.dangerSegments})</span>
                      </div>
                    </div>
                  </div>

                  {/* Route Stats */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3 bg-white rounded p-3">
                      <div className="text-2xl">📏</div>
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {t('route.results.distance')}
                        </div>
                        <div className="font-semibold">{route.distance}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white rounded p-3">
                      <Clock className="w-6 h-6 text-blue-500" />
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {t('route.results.duration')}
                        </div>
                        <div className="font-semibold">{route.duration}</div>
                      </div>
                    </div>
                  </div>



                  {/* Warnings */}
                  {route.warnings.length > 0 && (
                    <div className="bg-amber-50 border border-amber-200 rounded p-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-amber-900 mb-2">
                            {t('route.results.warnings')}
                          </div>
                          <ul className="space-y-1 text-sm text-amber-800">
                            {route.warnings.map((warning, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-amber-600 mt-1">•</span>
                                <span>{warning}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {route.warnings.length === 0 && (
                    <div className="bg-green-50 border border-green-200 rounded p-4 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-green-700 font-medium">
                        No active warnings on this route
                      </span>
                    </div>
                  )}

                  {/* Action Button */}
                  <Button
                    variant={route.recommended ? 'default' : 'outline'}
                    className="w-full"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    {route.recommended ? 'Start Journey' : 'Select Route'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Info Box */}
        {!routes && (
          <Card className="p-8 bg-blue-50 border-blue-200">
            <h3 className="font-semibold mb-3">How Route Advice Works</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">1</span>
                <span>Select your starting point and destination</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">2</span>
                <span>Get multiple route options based on real-time data</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">3</span>
                <span>View safety analysis and active warnings</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-bold">4</span>
                <span>Choose the safest route for your journey</span>
              </li>
            </ul>
          </Card>
        )}
      </div>
    </main>
  );
}
