import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/profile/address/new-address/container';

export default function Page(): JSX.Element {
  return (
    <>
      <Navbar
        title="Add New Address"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
        rootRouter="/profile/address"
      />
      <Container />
    </>
  );
}
