'use client';

import BottomButtonBar from '@/app/components/layout/bottom-button-bar';
import BackNav from '@/app/components/navbars/back-nav';
import { useMap } from '@/app/components/providers/MapProvider.client';
import React, { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function Container() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { mapInstance, googleMapsService, updateAddresses, fromAddress, selectedLocation } = useMap();

  const [location, setLocation] = useState<{
    lat: number;
    lng: number;
    name: string;
    id: string;
    description: string;
    distance: number;
  } | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null);
  const destinationMarkerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null);

  useEffect(() => {
    if (!selectedLocation) {
      alert('Cannot access your address. Please reload the page again.');
      return;
    }
  }, [selectedLocation]);

  useEffect(() => {
    if (!googleMapsService || !mapContainerRef.current) return;

    const initializeMap = async () => {
      const google = await googleMapsService.loadGoogleMaps();
      if (!google) return;
      if (location?.lat && location?.lng) {
        const mapOptions = {
          zoom: 16,
          disableDefaultUI: true,
          center: location,
          mapTypeId: 'roadmap',
          streetViewControl: false,
          mapTypeControl: false,
          zoomControl: false,
          fullscreenControl: false,
          mapId: process.env.NEXT_PUBLIC_MAPS_API_ID,
        };

        const map = new google.maps.Map(mapContainerRef.current, mapOptions);
        mapInstance.current = map;
        const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');
        const destinationLocationIcon = document.createElement('img');
        destinationLocationIcon.src = '/svg/trip/destination-icon.svg';

        // Add the destination marker
        const destinationMarker = new AdvancedMarkerElement({
          map: mapInstance.current,
          position: { lat: location.lat, lng: location.lng },
          title: 'Destination',
          content: destinationLocationIcon,
        });

        const labelMarkerIcon = document.createElement('div');
        labelMarkerIcon.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="200" height="50">
            <rect x="67" y="20" rx="5" ry="5" width="70" height="20" fill="#FEBB1B" stroke="gray" strokeWidth="1"/>
            <text x="73" y="35" font-size="13" fill="black">${location.name.split(' ')[0]}</text>
          </svg>`;
        labelMarkerIcon.style.transform = 'translateY(-70%)';

        // Add the label marker
        const labelMarker = new AdvancedMarkerElement({
          position: { lat: location.lat, lng: location.lng },
          map: mapInstance.current,
          title: location.name,
          content: labelMarkerIcon,
        });

        // Store references to both markers
        markerRef.current = labelMarker;
        destinationMarkerRef.current = destinationMarker;

        // Listen for map clicks to update marker positions
        map.addListener('click', (event: google.maps.MapMouseEvent) => {
          if (event.latLng) {
            const newLocation = event.latLng.toJSON();
            setLocation((prev) => ({
              lat: newLocation.lat,
              lng: newLocation.lng,
              name: 'Selected Location',
              id: prev?.id || '',
              description: prev?.description || '',
              distance: prev?.distance || 0,
            }));

            // Update both markers' positions
            labelMarker.position = newLocation;
            destinationMarker.position = newLocation;
          }
        });
      }
    };
    if (!mapInstance.current) {
      initializeMap();
    }
  }, [googleMapsService, location, mapInstance, selectedLocation]);

  useEffect(() => {
    const fetchPlaceDetails = async () => {
      if (!googleMapsService) return;

      try {
        const placeDetails = await googleMapsService.getPlaceDetails(params.id);
        const lat = placeDetails?.geometry?.location?.lat() ?? 0;
        const lng = placeDetails?.geometry?.location?.lng() ?? 0;
        const name = placeDetails?.name ?? '';
        const id = placeDetails?.place_id ?? '';
        const description = placeDetails?.formatted_address ?? '';
        const distanceInM = await googleMapsService.calculateDistance(
          {
            lat: parseFloat(selectedLocation.lat),
            lng: parseFloat(selectedLocation.lng),
          },
          {
            lat: lat,
            lng: lng,
          }
        );

        if (distanceInM) {
          const distance = parseFloat((distanceInM.distance / 1000).toFixed(2));
          setLocation({ lat, lng, name, id, description, distance });
        } else {
          console.error('Distance calculation failed');
        }
      } catch (error) {
        console.error('Error fetching place details:', error);
      }
    };

    if (params.id && googleMapsService && selectedLocation) {
      fetchPlaceDetails();
    }
  }, [params.id, googleMapsService, selectedLocation]);

  const handleBack = () => {
    router.push('/home');
  };

  const getDirection = () => {
    if (location) {
      const queryParams = new URLSearchParams({
        lat: location.lat.toString(),
        lng: location.lng.toString(),
        name: location.name,
        id: location.id,
        description: location.description,
        distance: location.distance.toString(),
      }).toString();

      router.push(`/home?${queryParams}`);
      if (fromAddress) {
        updateAddresses(fromAddress, {
          lat: location.lat.toString(),
          lng: location.lng.toString(),
          name: location.name,
          id: location.id,
          description: location.description,
          distance: location.distance,
        });
      } else {
        updateAddresses(
          {
            id: 'default-id',
            name: 'Current Location',
            description: 'This is your current location',
            lat: selectedLocation.lat,
            lng: selectedLocation.lng,
            distance: 0,
          },
          {
            lat: location.lat.toString(),
            lng: location.lng.toString(),
            name: location.name,
            id: location.id,
            description: location.description,
            distance: location.distance,
          }
        );
      }
    }
  };
  return (
    <div className="max-w-screen-sm w-full flex h-screen flex-col">
      <BackNav headerName="Location Details" onClick={handleBack} />
      <div ref={mapContainerRef} className="max-w-screen-sm w-full h-screen" />
      <BottomButtonBar
        disabled={!location || location.distance === null}
        onClick={getDirection}
        buttonText="Get Direction"
      />
    </div>
  );
}
