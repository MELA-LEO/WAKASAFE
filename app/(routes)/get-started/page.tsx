'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function GetStartedPage() {
  const { t, setUser } = useLanguage();
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    nickname: '',
    email: '',
    phoneNumber: '',
    password: '',
    preferredLanguage: 'en',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLanguageChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredLanguage: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phoneNumber ||
      !formData.password
    ) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Store user data in context
      setUser({
        fullName: formData.fullName,
        nickname: formData.nickname,
        email: formData.email,
        phone: formData.phoneNumber,
        isLoggedIn: true,
      });

      setLoading(false);
      setSubmitted(true);

      // Redirect to home after 2 seconds
      setTimeout(() => {
        router.push('/');
      }, 2000);
    }, 1500);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2 text-green-600">
                {`Hello ${formData.nickname || formData.fullName}!`}
              </h1>
              <p className="text-lg text-slate-600 mb-8">
                {t('registration.confirmation') || 'Thank you! You\'re registered – proceed to map'}
              </p>
            </div>

            <div className="text-sm text-slate-600 mb-6">
              <p>Redirecting to home in a moment...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-background py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">{t('registration.title')}</h1>
          <p className="text-lg text-muted-foreground">{t('registration.subtitle')}</p>
        </div>

        <Card className="p-8 border-blue-200 bg-white shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                {t('registration.fullName')} <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="h-12 border-slate-300"
                required
              />
            </div>

            {/* Nickname (Optional) */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Nickname <span className="text-slate-400">(Optional)</span>
              </label>
              <Input
                type="text"
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
                placeholder="e.g., Mela, Chidi, Joy"
                className="h-12 border-slate-300"
              />
              <p className="text-xs text-slate-500">Used for personalized greetings</p>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Email <span className="text-red-500">*</span>
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="h-12 border-slate-300"
                required
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                {t('registration.phoneNumber')} <span className="text-red-500">*</span>
              </label>
              <Input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="+234 700 000 0000"
                className="h-12 border-slate-300"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Password <span className="text-red-500">*</span>
              </label>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className="h-12 border-slate-300"
                required
              />
              <p className="text-xs text-slate-500">Minimum 8 characters recommended</p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              size="lg"
              className="w-full h-12 text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md"
            >
              {loading ? t('common.loading') : t('registration.submit')}
            </Button>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-slate-700">
              <span className="font-semibold">Why register?</span> Get personalized safety alerts, emergency assistance, and access to all WAKASAFE premium features.
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
