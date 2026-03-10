'use client';

import React from 'react';
import { Header } from './header';
import { SOSButton } from './sos-button';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <SOSButton />
      {children}
    </>
  );
}
