import Container from '@/app/components/auth/login/forgotpwd/createpwd/container.tsx';
import Navbar from '@/app/components/layout/navbar';

export default function CreatePassword(): JSX.Element {
  return (
    <>
      <Navbar title="Create New Password" hasChildNode />
      <Container />
    </>
  );
}
