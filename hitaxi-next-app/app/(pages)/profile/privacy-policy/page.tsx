import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/privacy/container';

export default function page() {
  return (
    <div className="px-4">
      <Navbar title="Privacy Policy" titleClassName="mt-1" hasChildNode />
      <Container />
    </div>
  );
}
