// DistanceCalculator.tsx
import React, { useState, useEffect } from 'react';
import GoogleMapsService from '@/app/services/GoogleMapsService';

type DistanceCalculatorProps = {
  origin: { lat: string; lng: string };
  destination: { lat: string; lng: string };
};

export default function DistanceCalculator({
  origin,
  destination,
}: DistanceCalculatorProps) {
  const [distance, setDistance] = useState<string | null>(null);

  useEffect(() => {
    const calculateDistance = async () => {
      const distanceResult =
        await GoogleMapsService.getInstance().calculateDistance(
          origin,
          destination
        );
      setDistance(distanceResult?.distance.text ?? 'N/A');
    };
    if (origin && destination) {
      calculateDistance();
    }
  }, [origin, destination]);

  return <p>Distance: {distance}</p>;
}
