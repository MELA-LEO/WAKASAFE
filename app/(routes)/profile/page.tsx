'use client';

import { useLanguage } from '@/lib/context';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Mail, Phone, LogOut, Edit2 } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, logout, t } = useLanguage();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (!user.isLoggedIn) {
    return (
      <main className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold">Not Signed In</h1>
            <p className="text-lg text-muted-foreground">
              Please sign in or create an account to view your profile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/sign-in">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md">
                  Sign In
                </Button>
              </Link>
              <Link href="/get-started">
                <Button size="lg" variant="outline" className="rounded-lg">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-background py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Profile</h1>
          <p className="text-lg text-muted-foreground">
            Manage your WAKASAFE account information
          </p>
        </div>

        {/* Profile Card */}
        <Card className="p-8 border-blue-200 bg-white shadow-lg mb-6">
          <div className="space-y-6">
            {/* Profile Picture Section */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <User className="w-12 h-12 text-white" />
                </div>

                {/* User Info */}
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {user.nickname || user.fullName}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {user.fullName}
                  </p>
                  {user.nickname && (
                    <p className="text-xs text-slate-500">
                      Nickname: {user.nickname}
                    </p>
                  )}
                </div>
              </div>

              {/* Edit Button */}
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                disabled
              >
                <Edit2 className="w-4 h-4" />
                Edit (Coming Soon)
              </Button>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-200"></div>

            {/* User Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Account Information</h3>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-slate-600">Email</p>
                  <p className="text-base font-medium text-slate-900">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-slate-600">Phone Number</p>
                  <p className="text-base font-medium text-slate-900">
                    {user.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-200"></div>

            {/* Actions */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">Actions</h3>

              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                disabled
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile (Coming Soon)
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                disabled
              >
                <User className="w-4 h-4" />
                Change Password (Coming Soon)
              </Button>

              <Button
                onClick={handleLogout}
                size="sm"
                className="w-full justify-start gap-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-md"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </Card>

        {/* Account Status Card */}
        <Card className="p-6 border-green-200 bg-green-50">
          <h3 className="font-semibold text-slate-900 mb-2">Account Status</h3>
          <p className="text-sm text-slate-700">
            Your account is active and verified. You have full access to all WAKASAFE features.
          </p>
        </Card>
      </div>
    </main>
  );
}
