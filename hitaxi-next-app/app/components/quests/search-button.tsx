import { Spinner } from '@nextui-org/react';
import { useEffect, useState } from 'react';
import CustomBT from '../common/Button/Custom-BT';
import toast from 'react-hot-toast';
import { useSendLocation } from '@/app/hooks/useSendLocation';
import { useGetQuests } from '@/app/hooks/useGetQuests';
import { useQueryClient } from '@tanstack/react-query';

export default function SearchButton() {
  const queryClient = useQueryClient();
  const [lat, setLat] = useState<number | undefined>();
  const [lng, setLng] = useState<number | undefined>();
  const [loading, setLoading] = useState(false);
  const [isRefetchEnabled, setIsRefetchEnabled] = useState(false);
  const { mutate: SendLocation, data, isPending } = useSendLocation();
  const { Quests } = useGetQuests();

  const handleSearchQuest = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition((position) => {
      setLat(position.coords.latitude);
      setLng(position.coords.longitude);
    });
    setTimeout(() => {
      setLoading(false);
      /* setTimeout(() => {
        window.location.reload();
      }, 2000); */
    }, 10000);
  };

  const handleCancelSearch = () => {
    setLat(undefined);
    setLng(undefined);
    setIsRefetchEnabled(false);
    toast("Now you're Offline", { duration: 1500 });
  };

  useEffect(() => {
    if (lat) {
      toast.success("Now you're Online", { duration: 1500 });
      setLoading(false);
      setIsRefetchEnabled(true);
    }
  }, [lat]);

  useEffect(() => {
    let intervalId: number | undefined;

    if (isRefetchEnabled) {
      intervalId = window.setInterval(async () => {
        SendLocation({ Lat: lat?.toString(), Lng: lng?.toString() });
        queryClient.invalidateQueries({ queryKey: ['Quests'] });
      }, 5000);
    }

    return () => clearInterval(intervalId);
  }, [isRefetchEnabled, lat, lng, SendLocation]);

  useEffect(() => {
    console.log('SendLocation Data:', data);
  }, [data]);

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

      {/* <p>lng : {lng}</p>
      <p>lat : {lat}</p> */}
    </>
  );
}
