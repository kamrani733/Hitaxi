import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/security/container';
export default function page() {
  return (
    <>
      <Navbar title="Security" titleClassName="mt-1" hasChildNode />
      <Container />
    </>
  );
}
