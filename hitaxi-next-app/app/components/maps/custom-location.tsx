import React, { useEffect, useRef, useState } from 'react';
import { useMap } from '@/app/components/providers/MapProvider.client';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';

type AddressProp = {
  name: string;
  description: string;
  lat: string;
  lng: string;
  id: string;
};

type Props = {
  address: AddressProp;
  onComplete: (newAddress: AddressProp) => void; // Callback to pass updated address
};

export default function CustomLocation({ address, onComplete }: Props) {
  const { googleMapsService, AddCustomLocationMarker, mapInstance, clearMarkers } = useMap();
  const currentMarkerRef = useRef<google.maps.Marker | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const { User, isLoading } = useGetUser();
  const isNewAddressInPath = window.location.pathname.includes('profile');
  const [selectedAddress, setSelectedAddress] = useState<AddressProp | null>(null);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false); // For disabling the button
  const userMarkerRendered = useRef(false);

  const fetchPlaceDetails = async (lat: number, lng: number) => {
    if (!googleMapsService) return null;

    try {
      const placeDetails = await googleMapsService.getPlaceDetailsByLatLng(lat, lng);
      if (placeDetails?.length > 0) {
        const { formatted_address, place_id } = placeDetails[0];
        return {
          id: place_id,
          name: formatted_address.split(',')[0],
          description: formatted_address,
          lat: lat.toString(),
          lng: lng.toString(),
        } as AddressProp;
      }
    } catch (error) {
      console.error('Failed to fetch place details:', error);
    }
    return null;
  };

  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapContainerRef.current || !address) return;

      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      const latitude = parseFloat(address.lat);
      const longitude = parseFloat(address.lng);
      if (isNaN(latitude) || isNaN(longitude)) {
        console.error('Invalid coordinates: lat or lng is not a number');
        return;
      }

      const mapOptions = {
        zoom: 16,
        disableDefaultUI: true,
        center: { lat: latitude, lng: longitude },
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: false,
        fullscreenControl: false,
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };
      const map = new google.maps.Map(mapContainerRef.current, mapOptions);
      mapInstance.current = map;
      if (isNewAddressInPath) AddCustomLocationMarker(address);

      map.addListener('click', async (event: google.maps.MapMouseEvent) => {
        if (event.latLng) {
          clearMarkers();
          const clickedLatLng = event.latLng;
          const lat = clickedLatLng.lat();
          const lng = clickedLatLng.lng();

          if (currentMarkerRef.current) {
            currentMarkerRef.current.setMap(null);
          }

          if (!isNewAddressInPath) {
            const marker = new google.maps.Marker({
              position: clickedLatLng,
              map: map,
              title: 'Selected Location',
            });
            currentMarkerRef.current = marker;
          } else {
            const { AdvancedMarkerElement }: any = await google.maps.importLibrary('marker');
            const markerContent = document.createElement('div');

            markerContent.classList.add(
              'flex',
              'justify-center',
              'items-center',
              'border-opacity-25',
              'border-[12px]',
              'border-yellow-200',
              'rounded-full'
            );

            const innerContent = document.createElement('span');
            innerContent.classList.add(
              'flex',
              'justify-center',
              'items-center',
              'p-[5px]',
              'bg-primary',
              'rounded-full'
            );

            const image = document.createElement('img');
            image.src = User.profileImageUrl || '/svg/user-location-icon.svg';
            image.alt = 'User Location';
            image.classList.add('w-[40px]', 'h-[40px]', 'object-cover', 'rounded-full');

            // Append image to inner content, and inner content to the outer container
            innerContent.appendChild(image);
            markerContent.appendChild(innerContent);

            const marker = new AdvancedMarkerElement({
              map: mapInstance.current,
              position: { lat, lng },
              title: 'You are here!',
              content: markerContent,
            });

            currentMarkerRef.current = marker;
          }

          const newAddress = await fetchPlaceDetails(lat, lng);
          if (newAddress) {
            setSelectedAddress(newAddress);
          }
        }
      });
    };

    initializeMap();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleMapsService, address]);

  const handleNextClick = async () => {
    if (selectedAddress) {
      setIsButtonDisabled(true); // Disable button
      onComplete(selectedAddress);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full z-[100] bg-white dark:bg-dark2">
      <div ref={mapContainerRef} className="w-full h-screen" />

      {/* Move the button outside of the mapContainerRef div */}
      {selectedAddress && (
        <button
          onClick={handleNextClick}
          disabled={isButtonDisabled}
          className={`absolute bottom-20 left-1/2 transform -translate-x-1/2 w-[50%] rounded-full p-4 max-w-screen-sm ${
            isButtonDisabled ? 'bg-gray-400' : 'bg-primary text-white'
          }`}
          style={{ zIndex: 2 }} // Ensure button is above the map
        >
          {isNewAddressInPath ? 'Add' : 'Finish'}
        </button>
      )}
    </div>
  );
}
