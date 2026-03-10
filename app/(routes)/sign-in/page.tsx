'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, Mail, Lock } from 'lucide-react';

export default function SignInPage() {
  const { t, setUser } = useLanguage();
  const router = useRouter();
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate inputs
    if (!formData.emailOrPhone || !formData.password) {
      setError(t('auth.requiredFields') || 'All fields are required');
      setLoading(false);
      return;
    }

    // Simulate login
    try {
      // For MVP, we'll just accept any credentials
      const isPhone = /^\d{10,}$/.test(formData.emailOrPhone);
      const extractedNickname = formData.emailOrPhone.split('@')[0].split(' ')[0] || 'User';

      // Store user data
      setUser({
        fullName: extractedNickname.charAt(0).toUpperCase() + extractedNickname.slice(1) + ' User',
        nickname: extractedNickname,
        phone: isPhone ? formData.emailOrPhone : 'N/A',
        email: !isPhone ? formData.emailOrPhone : 'N/A',
        isLoggedIn: true,
      });

      // Show confirmation and redirect
      setTimeout(() => {
        router.push('/');
      }, 500);
    } catch (err) {
      setError(t('auth.loginFailed') || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
      <div className="mx-auto max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
            <LogIn className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('auth.signIn') || 'Sign In'}
          </h1>
          <p className="text-slate-600">
            {t('auth.signInDesc') || 'Access your WAKASAFE account'}
          </p>
        </div>

        {/* Sign In Form */}
        <Card className="p-6 bg-white border-blue-200 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email or Phone */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                {t('auth.emailOrPhone') || 'Email or Phone Number'}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  name="emailOrPhone"
                  value={formData.emailOrPhone}
                  onChange={handleChange}
                  placeholder={t('auth.emailOrPhonePlaceholder') || 'example@email.com or 08012345678'}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                {t('auth.password') || 'Password'}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t('auth.passwordPlaceholder') || 'Enter your password'}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-600 hover:text-slate-800"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Forgot Password Link */}
            <div className="text-right">
              <Link
                href="#"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                {t('auth.forgotPassword') || 'Forgot password?'}
              </Link>
            </div>

            {/* Sign In Button */}
            <Button
              type="submit"
              disabled={loading}
              size="lg"
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md"
            >
              {loading ? (t('auth.signingIn') || 'Signing in...') : (t('auth.signInButton') || 'Sign In')}
            </Button>

            {/* Sign Up Link */}
            <div className="text-center text-sm text-slate-600">
              {t('auth.noAccount') || "Don't have an account?"}{' '}
              <Link
                href="/get-started"
                className="text-blue-600 hover:text-blue-700 font-bold"
              >
                {t('auth.signUp') || 'Sign Up'}
              </Link>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <Card className="mt-6 p-4 bg-blue-50 border-blue-200">
          <p className="text-xs text-blue-800">
            <strong>Demo Note:</strong> For MVP, any email/phone with password will work. Enter a nickname-like email (e.g., mela@gmail.com) for personalized greeting.
          </p>
        </Card>
      </div>
    </main>
  );
}
