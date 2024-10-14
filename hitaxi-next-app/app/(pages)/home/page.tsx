// Home.tsx

'use client';

import FloatingHeader from '@/app/components/overlays/FloatingHeader';
import LocationFab from '@/app/components/overlays/LocationFab';
import SlidingFab from '@/app/components/overlays/SlidingFab';
import SideNav from '@/app/components/navbars/SideNav';

export default function Home() {
  return (
    <>
      <div
        style={{ backgroundImage: 'url("/img/bck_home.png")' }}
        className="h-screen flex flex-col items-center bg-center bg-cover bg-no-repeat"
      >
        {/* Main content */}
        <div className="flex flex-col items-center space-y-4 w-screen h-full"></div>

        {/* Overlay components */}
        <FloatingHeader />

        {/* Combined container for LocationFab and SlidingFab */}
        <div className="fixed bottom-36 flex-col flex justify-between w-full max-w-screen-sm px-4">
          {' '}
          {/* Added padding for spacing */}
          <div className="self-end">
            <LocationFab />
          </div>
          <div className="self-start">
            <SlidingFab />
          </div>
        </div>
      </div>
      <SideNav showLocationInput={true} showToggle={true} />
    </>
  );
}
