import Navbar from '@/app/components/layout/navbar';
import Container from '@/app/components/quests/Container';

export default function page() {
  return (
    <div className="pt-2 px-5">
      <Navbar title="Available Quests" hasChildNode={false} moreOptionEnable />
      {/* <div className="bg-primary h-1 rounded-full mt-0"></div> */}
      <Container />
    </div>
  );
}
