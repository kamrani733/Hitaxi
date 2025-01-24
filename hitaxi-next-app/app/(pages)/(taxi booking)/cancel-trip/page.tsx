import Container from '@/app/components/cancel-trip/container';
import Navbar from '@/app/components/layout/navbar';

export default function CancelBooking() {
  return (
    <>
      <Navbar title="Cancel trip" hasChildNode />
      <Container />
    </>
  );
}
