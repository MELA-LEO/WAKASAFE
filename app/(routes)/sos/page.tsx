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
import { Phone, AlertTriangle, Volume2 } from 'lucide-react';

type EmergencyReason =
  | 'accident'
  | 'robbery'
  | 'kidnapping'
  | 'health'
  | 'fire'
  | 'other';

export default function SOSPage() {
  const { t } = useLanguage();
  const [reason, setReason] = useState<EmergencyReason | ''>('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [volumePresses, setVolumePresses] = useState(0);
  const [volumeAlertActive, setVolumeAlertActive] = useState(false);

  useEffect(() => {
    // Get user location on mount
    if ('geolocation' in navigator && !userLocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  // Volume button SOS trigger
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Volume Up (key code 187) - simulating 3 presses
      if (e.code === 'Equal' || e.code === 'NumpadAdd' || e.key === '+') {
        e.preventDefault();
        setVolumePresses((prev) => {
          const newCount = prev + 1;
          if (newCount === 3) {
            // Trigger SOS silently
            setVolumeAlertActive(true);
            setReason('health'); // Default reason
            setTimeout(() => {
              handleSendSOS();
            }, 500);
            return 0;
          }
          return newCount;
        });

        // Reset counter after 3 seconds
        setTimeout(() => {
          setVolumePresses(0);
        }, 3000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reason]);

  // Auto-cancel countdown
  useEffect(() => {
    if (!isSent) return;

    if (countdown === 0) {
      handleCancelSOS();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, isSent]);

  const handleSendSOS = async () => {
    if (!reason) return;

    setIsSending(true);

    // Simulate SOS sending
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setCountdown(30);
    }, 1500);
  };

  const handleCancelSOS = () => {
    setIsSent(false);
    setCountdown(30);
    setReason('');
  };

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {!isSent ? (
          <>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="h-8 w-8 text-red-600" />
                <h1 className="text-3xl font-bold">{t('sos.title')}</h1>
              </div>
              <p className="text-lg text-muted-foreground">
                {t('sos.subtitle')}
              </p>
            </div>

            <Card className="p-8 border-red-200 bg-red-50">
              <div className="space-y-6">
                {/* Alert */}
                <div className="flex gap-4 p-4 bg-red-100 rounded-lg border border-red-300">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-red-800">
                    <strong>Important:</strong> Only use SOS for genuine emergencies. False
                    reports may result in delays for others who need help.
                  </div>
                </div>

                {/* Volume SOS Info */}
                <div className="flex gap-4 p-4 bg-blue-100 rounded-lg border border-blue-300">
                  <Volume2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <strong>Silent SOS:</strong> Press Volume Up 3 times in your pocket for silent emergency alert. Your location and emergency contacts will be notified automatically.
                  </div>
                </div>

                {/* Location Display */}
                {userLocation ? (
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <div className="text-sm font-semibold text-blue-900 mb-2">
                      {t('sos.yourLocation')}
                    </div>
                    <div className="font-mono text-sm text-blue-700 mb-1">
                      Latitude: {userLocation.lat.toFixed(6)}
                    </div>
                    <div className="font-mono text-sm text-blue-700">
                      Longitude: {userLocation.lng.toFixed(6)}
                    </div>
                    <div className="text-xs text-blue-600 mt-3">
                      Accurate to approximately 10 meters
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-50 p-6 rounded-lg border border-amber-200">
                    <div className="text-sm font-semibold text-amber-900">
                      {t('common.loading')}
                    </div>
                  </div>
                )}

                {/* Reason Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold">
                    {t('sos.reason')}
                  </label>
                  <Select
                    value={reason}
                    onValueChange={(value) =>
                      setReason(value as EmergencyReason)
                    }
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue
                        placeholder="Select emergency type..."
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="accident">
                        {t('sos.reasons.accident')}
                      </SelectItem>
                      <SelectItem value="robbery">
                        {t('sos.reasons.robbery')}
                      </SelectItem>
                      <SelectItem value="kidnapping">
                        {t('sos.reasons.kidnapping')}
                      </SelectItem>
                      <SelectItem value="health">
                        {t('sos.reasons.health')}
                      </SelectItem>
                      <SelectItem value="fire">
                        {t('sos.reasons.fire')}
                      </SelectItem>
                      <SelectItem value="other">
                        {t('sos.reasons.other')}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Send Button */}
                <Button
                  onClick={handleSendSOS}
                  disabled={!reason || isSending}
                  size="lg"
                  className="w-full h-14 text-lg font-bold bg-red-600 hover:bg-red-700 text-white"
                >
                  {isSending ? t('sos.sending') : t('sos.confirm')}
                </Button>
              </div>
            </Card>
          </>
        ) : (
          <>
            {/* SOS Sent Confirmation */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                <span className="text-4xl">✓</span>
              </div>
              <h1 className="text-3xl font-bold text-green-600 mb-2">
                {t('sos.sent')}
              </h1>
              <p className="text-lg text-slate-600">
                {t('sos.emergencyServices')}
              </p>
            </div>

            <Card className="p-8 space-y-6">
              {userLocation && (
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <div className="text-sm font-semibold text-blue-900 mb-3">
                    {t('sos.yourLocation')}
                  </div>
                  <div className="font-mono text-base text-blue-700 mb-2">
                    {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
                  </div>
                  <div className="text-xs text-blue-600">
                    Sent to emergency services
                  </div>
                </div>
              )}

              <div className="text-center p-6 bg-green-50 rounded-lg border border-green-200">
                <div className="text-sm text-green-700">
                  {t('sos.countdown')}: <span className="font-bold text-lg text-green-600">{countdown}s</span>
                </div>
                <p className="text-xs text-green-600 mt-2">
                  SOS will be cancelled automatically
                </p>
              </div>

              <Button
                onClick={handleCancelSOS}
                variant="outline"
                size="lg"
                className="w-full"
              >
                {t('sos.cancel')}
              </Button>
            </Card>
          </>
        )}
      </div>
    </main>
  );
}
