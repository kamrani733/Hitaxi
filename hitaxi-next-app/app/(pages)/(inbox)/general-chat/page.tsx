import Container from '@/app/components/inbox/chat/container';
import Navbar from '@/app/components/layout/navbar';

export default function Chat(): JSX.Element {
  return (
    <>
      <div className="p-3">
        <Navbar title="Inbox" hasChildNode={false} searchEnable={true} moreOptionEnable={true} />
      </div>
      <Container type="general" />
    </>
  );
}
