import { NotificationSettingOptionType } from '@/app/core/types/notification-setting-options.type';
import NotificationToggle from './notification-toggle';

const Item = ({
  initialState,
  title,
  ChangableData,
  setChangableData,
}: {
  initialState: boolean | undefined;
  title: string;
  ChangableData: NotificationSettingOptionType[];
  setChangableData: (data: NotificationSettingOptionType[]) => void;
}) => {
  return (
    <div className="h-[25px] w-full flex items-center justify-between">
      <h1 className="text-[18px]">{title}</h1>
      <NotificationToggle
        index={ChangableData.findIndex((item) => item.title === title)}
        initialState={initialState}
        ChangableData={ChangableData}
        setChangableData={setChangableData}
      />
    </div>
  );
};

export default Item;
