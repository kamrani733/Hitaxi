import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/notification-setting/container';

export default function page() {
  return (
    <>
      <Navbar title="Notification" titleClassName="mt-1" hasChildNode />
      <Container />
    </>
  );
}
