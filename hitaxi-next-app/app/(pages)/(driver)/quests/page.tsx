import Navbar from '@/app/components/layout/navbar';
import SideNav from '@/app/components/navbars/side-nav';
import Container from '@/app/components/driver/quests/Container';

export default function page() {
  return (
    <>
      <div className="pt-2 px-5 mb-20">
        <Navbar title="Available Quests" hasChildNode={false} moreOptionEnable />
        <Container />
      </div>
      <SideNav />
    </>
  );
}
