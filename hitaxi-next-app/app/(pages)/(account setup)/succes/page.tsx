import Container from '@/app/components/success/container';
import Navbar from '@/app/components/layout/navbar';

export default function SuccesSetup(): JSX.Element {
  return (
    <>
      <Navbar  hasChildNode={true}/>
      <Container />
    </>
  );
}
