// LocationErrorBanner.tsx
import React from 'react';
import NotificationBanner from '@/app/components/modals/notification-banner';

interface LocationErrorBannerProps {
  isBannerVisible: boolean;
  setBannerVisible: (isVisible: boolean) => void;
}

const LocationErrorBanner: React.FC<LocationErrorBannerProps> = ({
  isBannerVisible,
  setBannerVisible,
}) => {
  return (
    isBannerVisible && (
      <NotificationBanner
        message="Location access is blocked. Please enable location access in your browser settings."
        onClose={() => setBannerVisible(false)} // Close banner when user dismisses it
      />
    )
  );
};

export default LocationErrorBanner;
