import HomeRedirect from '@/app/components/common/home-redirect';
import Container from '@/app/components/home/container';

export default function Page() {
  return (
    <HomeRedirect>
      <Container />
    </HomeRedirect>
  );
}
