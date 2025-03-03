import { Spinner } from '@nextui-org/react';
import CustomBT from '@/app/components/common/Button/Custom-BT';

export default function SearchButton({
  loading,
  lat,
  handleCancelSearch,
  handleSearchQuest,
}: {
  loading: boolean;
  lat: number | undefined;
  handleCancelSearch: () => void;
  handleSearchQuest: () => void;
}) {
  return (
    <>
      {loading ? (
        <div className="flex justify-center flex-col items-center mt-10 gap-4">
          <span className="text-primary">Making you Online</span>
          <Spinner />
        </div>
      ) : lat ? (
        // <QuestItem ItemObj={ItemObj} type="active" />
        <div className="flex items-center gap-5 justify-center mt-3 text-[18px]">
          <div className="flex gap-2 items-center">
            You Are Online <div className="bg-green-500 text-white rounded-full w-3 h-3 animate-blink"></div>
          </div>

          <button className="text-[12px] bg-red-500 px-3 py-1 rounded-[6px]" onClick={handleCancelSearch}>
            Be Offline
          </button>
        </div>
      ) : (
        <CustomBT title="Search For Quests" style={{ marginTop: '10px' }} onclick={handleSearchQuest} />
      )}
    </>
  );
}
