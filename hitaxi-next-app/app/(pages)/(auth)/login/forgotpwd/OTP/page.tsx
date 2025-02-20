import Container from '@/app/components/auth/login/forgotpwd/OTP/container';
import Navbar from '@/app/components/layout/navbar';

export default function SinginWithPwd(): JSX.Element {
  return (
    <>
      <Navbar title="Verification" hasChildNode />
      <Container />
    </>
  );
}
