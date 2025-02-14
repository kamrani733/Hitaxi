import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/vehicle/container';

export default function page() {
  return (
    <div>
      <Navbar title="Vehicles" hasChildNode />
      <Container />
    </div>
  );
}
