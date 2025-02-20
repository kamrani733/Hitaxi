import Container from '@/app/components/auth/reset-pass/container';
import Navbar from '@/app/components/layout/navbar';

export default function page() {
  return (
    <>
      <Navbar hasChildNode title="Reset Passwrod" />
      <Container />
    </>
  );
}
