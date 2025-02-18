
import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/driver-setup/container';

export default function DriverSetup(): JSX.Element {
  return (
    <>
      <Navbar title={'Upload Documents'} hasChildNode={false} />
      <Container />
    </>
  );
}
