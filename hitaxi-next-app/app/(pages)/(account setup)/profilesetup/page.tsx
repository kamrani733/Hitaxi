
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile-setup/container';

export default function ProfileSetup(): JSX.Element {
  return (
    <>
      <Navbar title={'Fill Your Profile'} hasChildNode={false} />
      <Container />
    </>
  );
}
