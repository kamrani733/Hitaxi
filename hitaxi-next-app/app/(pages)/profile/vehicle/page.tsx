import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/vehicle/Container';

export default function page() {
  return (
    <div>
      <Navbar title="Vehicles" hasChildNode />
      <Container />
    </div>
  );
}
