'use client';

// icons
import SupportIcon from '@/public/svg/help/support.svg';
import WhatsAppIcon from '@/public/svg/help/whats-app.svg';
import InternetIcon from '@/public/svg/help/internet.svg';
import FaceBookIcon from '@/public/svg/help/facebook.svg';
import TwitterIcon from '@/public/svg/help/twitter.svg';
import InstagramIcon from '@/public/svg/help/instagram.svg';
import { ContactItem } from './contact-item';
import { useTranslation } from 'react-i18next';

export default function ContactUsSection() {
  const { t } = useTranslation('profile');
  
  return (
    <div className="flex gap-[24px] flex-col mt-[24px]">
      <ContactItem
        link="/profile/customer-service"
        title={t('Customer Service')}
        icon={<SupportIcon />}
      />
      <ContactItem link="/" title="WhatsApp" icon={<WhatsAppIcon />} />
      <ContactItem link="/" title={t('Website')} icon={<InternetIcon />} />
      <ContactItem link="/" title="Facebook" icon={<FaceBookIcon />} />
      <ContactItem link="/" title="Twitter" icon={<TwitterIcon />} />
      <ContactItem link="/" title="Instagram" icon={<InstagramIcon />} />
    </div>
  );
}
