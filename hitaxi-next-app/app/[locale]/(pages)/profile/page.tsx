import TranslationsProvider from '@/app/components/common/providers/TranslationsProvider';
import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import ItemsWrapper from '@/app/components/profile/items-wrapper';
import initTranslations from '@/app/i18n';

type Locale = string;
type PageProps = {
  params: {
    locale: Locale;
  };
};

const i18nNameSpaces = ['profile', 'common'];

export default async function Page({ params: { locale } }: PageProps) {
  const { t, resources } = await initTranslations(locale, i18nNameSpaces);

  return (
    <TranslationsProvider
      resources={resources}
      locale={locale}
      namespaces={i18nNameSpaces}
    >
      <div className="mb-[90px]">
        <Navbar
          title={t('common:Profile')}
          hasChildNode={false}
          moreOptionEnable
        />

        <ItemsWrapper />

        <div className="flex justify-center">
          <SideNav />
        </div>
      </div>
    </TranslationsProvider>
  );
}
