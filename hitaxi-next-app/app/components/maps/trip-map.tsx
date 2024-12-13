import React, { useEffect, useRef, useState } from 'react';
import { useMap } from '@/app/hooks/MapProvider.client';
import TripToDestinationModal from '../modals/trip-to-destination-modal';
import mockLocations from '@/public/mock_data/trip.json';
import mockDriver from '@/public/mock_data/driver.json';
import { BackTripIcon } from '../svgs';
import YourMoodModal from '../modals/your-mood-modal';
import RateDriverModal from '../modals/rate-driver-modal';
import TipForDriverModal from '../modals/tip-for-driver-modal';
import ArrivedTripModal from '../modals/arrived-modal';
import DriverIsArrivingModal from '../modals/driver-is-arriving-modal';

type Location = {
  lat: number;
  lng: number;
  id: string;
  name: string;
  description: string;
};

export default function TripMap() {
  const { googleMapsService, setRouteMarker, clearMarkers, mapInstance } =
    useMap(); // Access the GoogleMapsService from context

  const locations: Location[] = mockLocations;
  const driver = mockDriver;

  useEffect(() => {
    const initializeMap = async () => {
      if (!googleMapsService || !mapInstance.current) return;

      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;

      const mapOptions = {
        zoom: 16,
        disableDefaultUI: true,
        center: locations[0],
        mapTypeId: 'roadmap',
        streetViewControl: false,
        mapTypeControl: false,
        zoomControl: true,
        fullscreenControl: false,
        mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
      };
      console.log(mapOptions);

      const map = new google.maps.Map(mapInstance.current, mapOptions);
      mapInstance.current = map;
    };

    initializeMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [googleMapsService]);

  const goBackHandler = () => {
    console.log('Has not connected yet');
  };

  useEffect(() => {
    const setRoute = async () => {
      if (!googleMapsService || !setRouteMarker) return;
      clearMarkers();
      await setRouteMarker(
        { lat: locations[0].lat, lng: locations[0].lng },
        { lat: locations[1].lat, lng: locations[1].lng },
        true
      ); // Set the route between two locations
    };
    setRoute();
  }, [clearMarkers, googleMapsService, locations, setRouteMarker]);
  const [currentModal, setCurrentModal] = useState<
    'trip' | 'arrived' | 'mood' | 'rate' | 'tip' | null
  >('trip');

  // Handle modal transitions
  const closeModal = () => {
    if (currentModal === 'arrived') setCurrentModal('mood');
    else if (currentModal === 'mood') setCurrentModal('rate');
    else if (currentModal === 'rate') setCurrentModal('tip');
    else if (currentModal === 'tip') setCurrentModal(null);
  };

  useEffect(() => {
    if (currentModal === 'trip') {
      const timer = setTimeout(() => {
        setCurrentModal('arrived');
      }, 10000); // Show "Arrived" modal after 10 seconds
      return () => clearTimeout(timer);
    }
  }, [currentModal]);

  return (
    <div className="h-screen max-w-screen-sm w-full">
      <div ref={mapInstance} className="w-full h-full" />
      <BackTripIcon className="top-[3rem] cursor-pointer ml-4 z-100 fixed">
        <button className="w-full h-full" onClick={goBackHandler}></button>
      </BackTripIcon>
      {currentModal === 'trip' && (
        <TripToDestinationModal
          Driver={driver}
          FromAddress={locations[0]}
          ToAddress={locations[1]}
          DistanceInKm={4.5}
        />
      )}
      {currentModal === 'arrived' && (
        // <ArrivedTripModal isOpen={true} onCloseModal={closeModal} />
        <DriverIsArrivingModal Driver={driver} remainingTime={2.5} />
      )}
      {currentModal === 'mood' && (
        <YourMoodModal Driver={driver} onSubmit={closeModal} />
      )}
      {currentModal === 'rate' && (
        <RateDriverModal Driver={driver} onSubmit={closeModal} />
      )}
      {currentModal === 'tip' && (
        <TipForDriverModal
          Driver={driver}
          startNumber={3}
          onSubmit={closeModal}
        />
      )}
    </div>
  );
}
