import { FromIcon, LocationGray, LocationPointerGray, LocationYellow } from '../svgs';
import { Dispatch, SetStateAction, useEffect, useRef } from 'react';

type Props = {
  inputValueFrom: string;
  inputValueTo: string;
  handleInputChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    setInputValue: Dispatch<SetStateAction<string>>,
    type: 'from' | 'to'
  ) => void;
  onLocationIconClick: (type: 'from' | 'to') => void;
  setInputValueFrom: Dispatch<SetStateAction<string>>;
  setInputValueTo: Dispatch<SetStateAction<string>>;
};

export default function AddreessSelectInput({
  inputValueFrom,
  handleInputChange,
  setInputValueTo,
  inputValueTo,
  setInputValueFrom,
  onLocationIconClick,
}: Props): JSX.Element {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus the input element when the component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  return (
    <div className="flex self-start justify-start items-start w-full pb-2">
      <div className="flex flex-col items-center gap-2 mt-1">
        <FromIcon />
        <span>
          <div className="text-[0.15rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
            |
          </div>
          <div className="text-[0.25rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
            |
          </div>
          <div className="text-[0.15rem] text-dark7" style={{ lineHeight: '0.4rem', margin: '0' }}>
            |
          </div>
        </span>
        <LocationYellow />
      </div>

      <div className="flex flex-col gap-y-4 w-full ml-4">
        <div className="flex dark:bg-dark3 bg-light5 items-center p-3 rounded-md w-full">
          <input
            type="text"
            id="From"
            className="dark:text-light1 bg-transparent rounded-l-md w-full text-special focus:outline-none"
            placeholder="From"
            value={inputValueFrom}
            onChange={(e) => handleInputChange(e, setInputValueFrom, 'from')}
          />
          <div className="flex items-center gap-2 px-4">
            <button onClick={() => onLocationIconClick('from')}>
              <LocationPointerGray />
            </button>
          </div>
        </div>

        {/* Location input with gray icon and button */}
        <div className="flex dark:bg-dark3 bg-light5 items-center p-3 rounded-md w-full">
          <input
            id="To"
            type="text"
            className="dark:text-light1 text-dark bg-transparent rounded-l-md w-full text-special focus:outline-none"
            placeholder="To"
            ref={inputRef}
            value={inputValueTo}
            onChange={(e) => {
              handleInputChange(e, setInputValueTo, 'to') /* console.log(setInputValueTo) */;
            }}
          />
          <div className="flex items-center gap-2 px-4">
            {/* Separate button for location selection */}
            <button onClick={() => onLocationIconClick('to')}>
              <LocationGray />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
