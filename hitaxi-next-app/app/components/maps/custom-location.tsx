import React, { useEffect, useRef, useState } from 'react';
import { useMap } from '@/app/components/providers/MapProvider.client';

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
  const {
    googleMapsService,
    AddCustomLocationMarker,
    mapInstance,
    clearMarkers,
  } = useMap();
  const currentMarkerRef = useRef<google.maps.Marker | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const isNewAddressInPath = window.location.pathname.includes('profile');
  const [selectedAddress, setSelectedAddress] = useState<AddressProp | null>(
    null
  );
  const [isButtonDisabled, setIsButtonDisabled] = useState(false); // For disabling the button

  const fetchPlaceDetails = async (lat: number, lng: number) => {
    if (!googleMapsService) return null;

    try {
      const placeDetails = await googleMapsService.getPlaceDetailsByLatLng(
        lat,
        lng
      );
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
      console.log(latitude, longitude);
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
      console.log('sdjojj');
      const map = new google.maps.Map(mapContainerRef.current, mapOptions);
      mapInstance.current = map;
      if (isNewAddressInPath) AddCustomLocationMarker(address);
      console.log('sdjojjjjjjjj');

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
            const { AdvancedMarkerElement }: any =
              await google.maps.importLibrary('marker');
            const UserLocationIcon = document.createElement('img');
            UserLocationIcon.src = '/svg/address/add-address-icon.svg';

            const marker = new AdvancedMarkerElement({
              map: mapInstance.current,
              position: { lat, lng },
              title: 'You are here!',
              content: UserLocationIcon,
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
    <div className="w-full h-screen z-200 items-center flex flex-col max-w-screen-sm">
      <div ref={mapContainerRef} className="w-full h-screen" />
      {selectedAddress && (
        <button
          onClick={handleNextClick}
          disabled={isButtonDisabled} // Disable button if clicked
          className={`absolute bottom-4 w-[50%] rounded-full p-4  max-w-screen-sm ${
            isButtonDisabled ? 'bg-gray-400' : 'bg-primary text-white'
          }`}
        >
          {isNewAddressInPath ? 'Add' : 'Finish'}
        </button>
      )}
    </div>
  );
}
