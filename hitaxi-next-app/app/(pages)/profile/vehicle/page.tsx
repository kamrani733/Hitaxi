import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/vehicle/container';

export default function page() {
  return (
    <>
      <Navbar title="Vehicles" hasChildNode rootRouter="/profile" />
      <Container />
    </>
  );
}
