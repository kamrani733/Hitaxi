// Home.tsx

'use client';
import { SearchNotFound } from '../svgs';

export default function NoSearchMatch(): JSX.Element {
  return (
    <div
      className="flex text-white text-center flex-col items-center justify-center"
      // Add your image path here
    >
      <SearchNotFound />
      <p className="p-3 text-sm font-bold">Not Found</p>
      <p className="text-xs p-3">
        Sorry. the keyword you entered cannot be
        <br /> found. please check again or serach with another keyword
      </p>
    </div>
  );
}
