import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faCommentDots } from '@fortawesome/free-solid-svg-icons';
import { TaxiIcon } from '../svgs';

export default function HeaderNav({ title }: { title: string }) {
  return (
    <div className="fixed top-0  max-w-screen-sm  w-full flex items-center justify-between z-20 p-2 ">
      {/* Adjusted z-index */}
      <div className="font-bold mx-4 flex items-center">
        <span className="mr-1 ">
          <TaxiIcon className="text-xs" />
        </span>

        {title}
      </div>
      <div className="flex font-bold mx-4">
        <button className=" rounded-full shadow-lg w-8 h-8 flex items-center justify-center">
          <FontAwesomeIcon icon={faSearch} className="text-light1" />
        </button>
        <button className=" rounded-full shadow-lg w-8 h-8 flex items-center justify-center">
          <FontAwesomeIcon icon={faCommentDots} className="text-light1" />
        </button>
      </div>
    </div>
  );
}
