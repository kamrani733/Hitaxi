import Container from '@/app/components/taxi-booking/cancel-trip/container';
import Navbar from '@/app/components/layout/navbar';

export default function CancelBooking() {
  return (
    <div className="px-3">
      <Navbar title="Cancel trip" hasChildNode />
      <Container />
    </div>
  );
}
