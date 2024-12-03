'use client';

// icons
import SupportIcon from '@/public/svg/help/support.svg';
import WhatsAppIcon from '@/public/svg/help/whats-app.svg';
import InternetIcon from '@/public/svg/help/internet.svg';
import FaceBookIcon from '@/public/svg/help/facebook.svg';
import TwitterIcon from '@/public/svg/help/twitter.svg';
import InstagramIcon from '@/public/svg/help/instagram.svg';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const ContactItem = ({
  title,
  icon,
  link,
}: {
  title: string;
  icon: JSX.Element;
  link: string;
}) => {
  return (
    <div
      className={`w-full relative rounded-[20px] px-[24px] overflow-hidden shadow-customLight dark:shadow-none dark:bg-dark2 bg-[#FFFFFF] flex justify-start items-center gap-[16px] transition-all py-[24px] cursor-pointer`}
    >
      {icon}
      <h3 className="text-[18px]">{title}</h3>
      <Link className="absolute top-0 w-full h-full" href={link}></Link>
    </div>
  );
};

export default function ContactUsSection() {
  const { t } = useTranslation();

  return (
    <div className="flex gap-[24px] flex-col mt-[24px]">
      <ContactItem
        link="/"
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
