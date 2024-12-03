import FriendItem from '@/app/components/items/friend-item';
import Navbar from '@/app/components/layout/navbar';

//data:
import Friends from '@/app/config/mock/friends.json';

export default function page() {
  return (
    <div className="mb-[50px]">
      <Navbar title="Invite Friends" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-[24px] mt-[24px]">
        {Friends.map((item) => (
          <FriendItem
            name={item.name}
            phoneNumber={item.phoneNumber}
            id={item.id}
            img={item.img}
            isInvited={item.isInvited}
            key={item.id}
          />
        ))}
      </div>
    </div>
  );
}
