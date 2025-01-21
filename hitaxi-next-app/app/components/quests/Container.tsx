'use client';
import ActiveContainer from './active/active-container';
import QuestItem from './quest-item';
import SearchButton from './active/search-button';
import { Tab, Tabs } from '@nextui-org/tabs';

const ItemObj = {
  id: '1',
  image: null,
  ClientName: 'Daniel Austin',
  distance: 4.5,
  time: '4 mins',
  cost: '7.00',
  date: 'Dec 20, 2024 | 10:00 AM',
  ClientId: 'dddd',
};

export default function Container() {
  return (
    <Tabs
      aria-label="Options"
      color="primary"
      variant="underlined"
      className="mt-[20px] w-full"
      classNames={{
        tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-divider',
        cursor: 'w-full bg-primary h-1 rounded-full',
        tab: 'px-0 h-12',
        tabContent: 'group-data-[selected=true]:text-primary text-[18px]',
      }}
    >
      <Tab
        key="ActiveNow"
        title={
          <div className="flex items-center space-x-2">
            <span>Active Now</span>
          </div>
        }
      >
        <ActiveContainer />
      </Tab>
      <Tab
        key="Completed"
        title={
          <div className="flex items-center space-x-2">
            <span>Completed</span>
          </div>
        }
      >
        <QuestItem ItemObj={ItemObj} type="completed" />
        <QuestItem ItemObj={ItemObj} type="completed" />
      </Tab>
      <Tab
        key="Cancelled"
        title={
          <div className="flex items-center space-x-2">
            <span>Cancelled</span>
          </div>
        }
      >
        <QuestItem ItemObj={ItemObj} type="cancelled" />
        <QuestItem ItemObj={ItemObj} type="cancelled" />
      </Tab>
    </Tabs>
  );
}
