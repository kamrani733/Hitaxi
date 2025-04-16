'use client';

import HorizontalBar from '@/app/components/layout/horizontal-bar';
import SideNav from '@/app/components/navbars/side-nav';
import ItemsContainer from './item-container';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import LoadingHistory from '../../common/loading/loading-history';
import { useTranslation } from 'react-i18next';

export default function Container({ type }: { type: 'general' | 'support' }): JSX.Element {
  const { t } = useTranslation('inbox');
  const { User, isLoading: isUserLoading } = useGetUser();

  return (
    <div className="max-h-full max-w-screen-sm mb-20 overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-400 scrollbar-hide">
      <HorizontalBar initialRoute={type} />

      {isUserLoading ? <LoadingHistory title={t('Loading Chat History')} /> : <ItemsContainer type={type} id={User.id} />}

      {/* <AddButton className="duration-500 ease-in-out cursor-pointer absolute bottom-20 right-10" /> */}

      <div className="fixed bottom-0">
        <SideNav />
      </div>
    </div>
  );
}
