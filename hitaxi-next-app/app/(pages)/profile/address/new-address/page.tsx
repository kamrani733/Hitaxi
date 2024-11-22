import Navbar from '@/app/components/layout/navbar';

export default function page() {
  return (
    <div>
      <Navbar
        title="Add New Address"
        titleClassName="mt-1"
        hasChildNode
        moreOptionEnable
      />
      this is new address page
    </div>
  );
}
