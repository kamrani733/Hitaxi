'use client';

type Props = {
  searchedItem?: string;
  lenghtFounded?: number;
  finishedSearch?: boolean;
  clearSearchHistory: () => void; // Accept clearSearchHistory function
};

export default function SearchResultBar({
  searchedItem,
  lenghtFounded,
  finishedSearch,
  clearSearchHistory,
}: Props): JSX.Element {
  return (
    <div className="flex w-full dark:text-light1 top-0 max-w-screen-sm justify-between py-5 ">
      <div>{finishedSearch ? <span className="text-primary"> Results for {searchedItem}</span> : 'Recent'}</div>
      <div className="text-primary">
        {finishedSearch ? (
          <span>
            {lenghtFounded}
            {lenghtFounded == 1 ? ' found' : ' founds'}
          </span>
        ) : (
          <button onClick={clearSearchHistory}>clear All</button>
        )}{' '}
      </div>
    </div>
  );
}
