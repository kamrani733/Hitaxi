'use client';

import { usePathname } from 'next/navigation';
import { EmailVerificationBanner } from '../modals/email-verification-banner';

const HIDDEN_KEYWORDS = ['login', 'signup', 'splash', 'welcome', 'carousel', 'swagger'];

export default function EmailBannerWrapper() {
  const pathname = usePathname();

  const shouldHideBanner = HIDDEN_KEYWORDS.some((keyword) => pathname?.includes(keyword));

  if (shouldHideBanner) return null;

  return <EmailVerificationBanner />;
}
