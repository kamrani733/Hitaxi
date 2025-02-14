'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocation } from '@fortawesome/free-solid-svg-icons';

interface LocationFabProps {
  onLocationClick: () => void;
}

export default function LocationFab({ onLocationClick }: LocationFabProps) {
  return (
    <div className="px-9">
      <button className="bg-primary rounded-full shadow-lg px-2 py-1" onClick={onLocationClick}>
        <FontAwesomeIcon icon={faLocation} className="text-dark9" />
      </button>
    </div>
  );
}
