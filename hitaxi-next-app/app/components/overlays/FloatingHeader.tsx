// FloatingHeader.tsx

'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSearch,
  faBell,
  faPercentage,
} from '@fortawesome/free-solid-svg-icons';

export default function FloatingHeader() {
  return (
    <div className="z-15 mr-8 self-end flex space-x-4 max-w-screen-sm fixed top-4">
      {' '}
      {/* Adjusted z-index */}
      <button className="bg-primary rounded-full shadow-lg w-8 h-8 flex items-center justify-center">
        <FontAwesomeIcon icon={faSearch} className="text-dark9" />
      </button>
      <button className="bg-primary rounded-full shadow-lg w-8 h-8 flex items-center justify-center">
        <FontAwesomeIcon icon={faBell} className="text-dark9" />
      </button>
      <button className="bg-primary rounded-full shadow-lg w-8 h-8 flex items-center justify-center">
        <FontAwesomeIcon icon={faPercentage} className="text-dark9" />
      </button>
    </div>
  );
}
