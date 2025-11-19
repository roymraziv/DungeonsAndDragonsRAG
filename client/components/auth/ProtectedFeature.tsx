'use client';

import { ReactNode } from 'react';

interface ProtectedFeatureProps {
  children: ReactNode;
  enabled?: boolean;
  fallback?: ReactNode;
}

// TODO: Backend integration - Enable auth-gated features
// Current: <ProtectedFeature enabled={false}>
// Future: <ProtectedFeature enabled={true}> with role checks

export function ProtectedFeature({ children, enabled = false, fallback = null }: ProtectedFeatureProps) {
  if (!enabled) {
    // Currently all features are accessible without login
    return <>{children}</>;
  }

  // Future: Check authentication and render accordingly
  return <>{children}</>;
}
