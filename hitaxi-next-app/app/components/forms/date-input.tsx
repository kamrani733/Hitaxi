import DateIcon from '@/public/svg/date-icon.svg';
import { DatePicker } from '@nextui-org/date-picker';
import { CalendarDate, parseDate } from '@internationalized/date';

type Props = {
  className?: string;
  label?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  placeholderValue?: any;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  errors?: string;
};

export default function DateIn({
  label,
  className,
  name,
  value,
  placeholder,
  placeholderValue,
  onChange,
  onBlur,
  errors,
}: Props): JSX.Element {
  return (
    <div className="flex flex-col items-center w-full">
      <div
        className={`flex flex-wrap text-sm md:flex-nowrap justify-center py-1 pl-2 md:mb-0 dark:bg-dark2 rounded-xl w-full text-gray-500 dark:text-white ${errors ? 'border-red-500 border-[1px]' : ''}`}
      >
        <div className="flex w-full text-gray-400 flex-wrap pl-2 pt-2 justify-center md:flex-nowrap mb-6 md:mb-0 ">
          <DatePicker
            label={'Date of birth'}
            className=""
            labelPlacement="outside-left"
          />
        </div>
      </div>
    </div>
  );
}
