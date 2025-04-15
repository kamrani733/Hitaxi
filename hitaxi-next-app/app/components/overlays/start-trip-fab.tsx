'use client';
interface StartTripFabProps {
  onTripClick: () => void;
  fabText: string;
}

export default function TripFab({ onTripClick, fabText }: StartTripFabProps) {
  return (
    <button className="bg-primary  rounded-full shadow-lg px-6 py-4 text-dark1 font-bold " onClick={onTripClick}>
      {fabText}
    </button>
  );
}
