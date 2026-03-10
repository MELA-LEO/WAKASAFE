'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle } from 'lucide-react';

export default function LogisticsPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    companyName: '',
    fleetSize: '',
    driverContact: '',
    emergencyManager: '',
    emergencyPhone: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.fleetSize) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          companyName: '',
          fleetSize: '',
          driverContact: '',
          emergencyManager: '',
          emergencyPhone: '',
        });
      }, 3000);
    }, 1500);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-green-600">
              {t('logistics.form.success')}
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Thanks! Logistics partner registered. Verified badge will appear after approval
            </p>

            <Button
              onClick={() => window.location.href = '/'}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('logistics.title')}</h1>
          <p className="text-lg text-muted-foreground">{t('logistics.subtitle')}</p>
        </div>

        <Card className="p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {t('logistics.form.companyName')}
              </label>
              <Input
                placeholder="Enter company name..."
                value={formData.companyName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    companyName: e.target.value,
                  }))
                }
                className="h-12"
              />
            </div>

            {/* Fleet Size */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {t('logistics.form.fleetSize')}
              </label>
              <Input
                type="number"
                placeholder="Number of vehicles..."
                value={formData.fleetSize}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    fleetSize: e.target.value,
                  }))
                }
                className="h-12"
              />
            </div>

            {/* Driver Contact */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {t('logistics.form.driverContact')}
              </label>
              <Input
                placeholder="Driver phone number..."
                value={formData.driverContact}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    driverContact: e.target.value,
                  }))
                }
                className="h-12"
              />
            </div>

            {/* Emergency Manager */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {t('logistics.form.emergencyManager')}
              </label>
              <Input
                placeholder="Manager name..."
                value={formData.emergencyManager}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    emergencyManager: e.target.value,
                  }))
                }
                className="h-12"
              />
            </div>

            {/* Emergency Phone */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {t('logistics.form.emergencyPhone')}
              </label>
              <Input
                placeholder="Emergency phone..."
                value={formData.emergencyPhone}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    emergencyPhone: e.target.value,
                  }))
                }
                className="h-12"
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={!formData.companyName || !formData.fleetSize || loading}
              size="lg"
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md"
            >
              {loading ? t('logistics.form.submitting') : t('logistics.form.submit')}
            </Button>
          </form>
        </Card>

        {/* Benefits Card */}
        <Card className="p-8 bg-blue-50 border-blue-200">
          <h3 className="font-semibold mb-4 text-lg">Why Register Your Fleet?</h3>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Real-time safety alerts for all drivers</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Route recommendations based on incidents</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Accident and incident reporting</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Emergency SOS integration</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Fleet location tracking & analytics</span>
            </li>
          </ul>
        </Card>
      </div>
    </main>
  );
}
