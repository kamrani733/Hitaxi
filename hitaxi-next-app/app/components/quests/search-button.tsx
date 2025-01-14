import { Spinner } from '@nextui-org/react';
import { useEffect, useState } from 'react';
import CustomBT from '../common/Button/Custom-BT';
import toast from 'react-hot-toast';
import QuestItem from './quest-item';

const ItemObj = {
  id: '1',
  image: null,
  ClientName: 'Daniel Austin',
  distance: 4.5,
  time: '4 mins',
  cost: '7.00',
  date: 'Dec 20, 2024 | 10:00 AM',
};

export default function SearchButton() {
  const [lat, setLat] = useState<number>();
  const [lng, setLng] = useState<number>();
  const [loading, setLoading] = useState(false);

  const handleSearchQuest = () => {
    setLoading(true);
    lat == null && toast('Please Access the Location');
    navigator.geolocation.getCurrentPosition((position) => {
      setLat(position.coords.latitude);
      setLng(position.coords.longitude);
    });
  };

  useEffect(() => {
    setLoading(false);
  }, [lat]);

  return (
    <>
      {loading ? (
        <div className="flex justify-center flex-col items-center mt-10 gap-4">
          <span className="text-primary">Making you Online</span>
          <Spinner />
        </div>
      ) : lat ? (
        <QuestItem ItemObj={ItemObj} type="active" />
      ) : (
        <CustomBT title="Search For Quest" style={{ marginTop: '10px' }} onclick={handleSearchQuest} />
      )}

      <p>lng : {lng}</p>
      <p>lat : {lat}</p>
    </>
  );
}
