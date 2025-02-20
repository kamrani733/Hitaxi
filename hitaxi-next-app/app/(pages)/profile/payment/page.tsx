// import Container from '@/app/components/profile/payment/container';
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/payment/container';
export default function Page(): JSX.Element {
  return (
    <>
      <Navbar hasChildNode title="Subscription Plans" />
      <Container />
    </>
  );
}
