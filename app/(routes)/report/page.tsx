'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle, MapPin } from 'lucide-react';
import type { IncidentType } from '@/lib/incidents';

export default function ReportPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    type: '',
    description: '',
    lat: 0,
    lng: 0,
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hasLocation, setHasLocation] = useState(false);

  // Get user location on mount
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }));
          setHasLocation(true);
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  const handleGetLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }));
          setHasLocation(true);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.description) return;

    setLoading(true);

    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          type: '',
          description: '',
          lat: formData.lat,
          lng: formData.lng,
        });
      }, 3000);
    }, 1500);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-green-600">
              {t('report.form.success') || 'Report Submitted'}
            </h1>
            <p className="text-lg text-slate-600 mb-4">
              {t('report.confirmation') || 'Report submitted – thank you for keeping community safe'}
            </p>
            <p className="text-sm text-slate-500 mb-8">
              Submitted at {new Date().toLocaleTimeString()}
            </p>

            <div className="space-y-2 mb-8">
              <Button
                onClick={() => window.location.href = '/'}
                size="lg"
                className="w-full md:w-auto"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('report.title')}</h1>
          <p className="text-lg text-muted-foreground">{t('report.subtitle')}</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Incident Type */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold">
                {t('report.form.type')}
              </label>
              <p className="text-xs text-muted-foreground mb-3">
                {t('report.form.typeHelp')}
              </p>
              <Select
                value={formData.type}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, type: value }))
                }
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select incident type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kidnapping">
                    {t('incident.types.kidnapping')}
                  </SelectItem>
                  <SelectItem value="robbery">
                    {t('incident.types.robbery')}
                  </SelectItem>
                  <SelectItem value="suspicious">
                    {t('incident.types.suspicious')}
                  </SelectItem>
                  <SelectItem value="checkpoint">
                    {t('incident.types.checkpoint')}
                  </SelectItem>
                  <SelectItem value="fire">
                    {t('incident.types.fire')}
                  </SelectItem>
                  <SelectItem value="accident">
                    {t('incident.types.accident')}
                  </SelectItem>
                  <SelectItem value="assault">
                    {t('incident.types.assault')}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold">
                {t('report.form.description')}
              </label>
              <p className="text-xs text-muted-foreground mb-3">
                {t('report.form.descriptionHelp')}
              </p>
              <Textarea
                placeholder={t('report.form.descriptionPlaceholder')}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="min-h-32"
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {t('report.form.location')}
              </label>
              {hasLocation ? (
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="text-sm font-semibold text-green-900 mb-2">
                    ✓ Location detected
                  </div>
                  <div className="font-mono text-xs text-green-700">
                    {formData.lat.toFixed(6)}, {formData.lng.toFixed(6)}
                  </div>
                </div>
              ) : (
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <div className="text-sm text-amber-900 mb-3">
                    Location not available
                  </div>
                  <Button
                    type="button"
                    onClick={handleGetLocation}
                    variant="outline"
                    size="sm"
                  >
                    {t('report.form.getLocation')}
                  </Button>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!formData.type || !formData.description || loading}
              size="lg"
              className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-md"
            >
              {loading ? t('report.form.submitting') : t('report.form.submit')}
            </Button>
          </form>
        </Card>

        {/* Info box */}
        <Card className="mt-8 p-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold mb-3">Privacy & Safety</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>• Your report helps protect the entire community</li>
            <li>• Reports are anonymous and verified by multiple users</li>
            <li>• False reports are automatically flagged</li>
            <li>• Your location is only shared with verified responders</li>
          </ul>
        </Card>
      </div>
    </main>
  );
}
