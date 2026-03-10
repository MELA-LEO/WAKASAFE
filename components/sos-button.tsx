'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/context';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Phone } from 'lucide-react';

type EmergencyReason =
  | 'accident'
  | 'robbery'
  | 'kidnapping'
  | 'health'
  | 'fire'
  | 'other';

export function SOSButton() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState<EmergencyReason | ''>('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  useEffect(() => {
    // Get user location when dialog opens
    if (isOpen && 'geolocation' in navigator && !userLocation) {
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
  }, [isOpen, userLocation]);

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
    setIsOpen(false);
    setReason('');
  };

  return (
    <>
      {/* Floating SOS Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-2xl z-30 bg-red-600 hover:bg-red-700 animate-pulse-sos"
        size="icon"
      >
        <span className="text-2xl font-bold">{t('sos.button')}</span>
      </Button>

      {/* SOS Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          {!isSent ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-red-600">
                  <Phone className="h-5 w-5" />
                  {t('sos.title')}
                </DialogTitle>
                <DialogDescription>{t('sos.subtitle')}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Location Display */}
                {userLocation ? (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm font-semibold text-blue-900 mb-1">
                      {t('sos.yourLocation')}
                    </div>
                    <div className="text-xs text-blue-700">
                      Lat: {userLocation.lat.toFixed(4)}, Lng:{' '}
                      {userLocation.lng.toFixed(4)}
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-50 p-4 rounded-lg">
                    <div className="text-sm font-semibold text-amber-900">
                      {t('common.loading')}
                    </div>
                  </div>
                )}

                {/* Reason Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    {t('sos.reason')}
                  </label>
                  <Select
                    value={reason}
                    onValueChange={(value) =>
                      setReason(value as EmergencyReason)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={t('common.loading')}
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

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="flex-1"
                  >
                    {t('common.cancel')}
                  </Button>
                  <Button
                    onClick={handleSendSOS}
                    disabled={!reason || isSending}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    {isSending ? t('sos.sending') : t('sos.confirm')}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* SOS Sent Confirmation */}
              <DialogHeader>
                <DialogTitle className="text-green-600 text-center">
                  ✓ {t('sos.sent')}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 text-center">
                <div className="bg-green-50 p-6 rounded-lg">
                  <div className="text-2xl mb-2">✓</div>
                  <div className="text-sm font-semibold text-green-900">
                    {t('sos.emergencyServices')}
                  </div>
                </div>

                {userLocation && (
                  <div className="bg-blue-50 p-4 rounded-lg text-left">
                    <div className="text-xs font-semibold text-blue-900 mb-2">
                      {t('sos.yourLocation')}
                    </div>
                    <div className="text-xs text-blue-700 font-mono">
                      {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
                    </div>
                  </div>
                )}

                <div className="text-sm text-slate-600">
                  {t('sos.countdown')}: <span className="font-bold text-red-600">{countdown}s</span>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={handleCancelSOS}
                    className="flex-1"
                  >
                    {t('sos.cancel')}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
