import Navbar from '@/app/components/layout/navbar';

export default function Container({ onClose }: { onClose: () => void }): JSX.Element {
  return (
    <div className="flex items-center justify-between bg-dark1 p-4">
      <Navbar
        title="Online Chat"
        hasChildNode={false}
        searchEnable={false}
        moreOptionEnable={false}
        callEnable={false}
      />
      <button onClick={onClose} className="p-2 rounded-xl text-dark1 font-bold bg-primary">
        Close Chat
      </button>
    </div>
  );
}
