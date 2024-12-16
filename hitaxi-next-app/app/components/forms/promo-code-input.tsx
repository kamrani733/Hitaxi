type Props = {
    className?: string;
    title?: string;
    value?: string;
    placeholder?: string;
    handleInputChange?: (value: string) => void;
  };
  
  export default function PromoCodeInput({
    className = '',
    title,
    value = '',
    placeholder = 'Enter Promo Code',
    handleInputChange = () => {},
  }: Props): JSX.Element {
    return (
      <div className={className}>
        {!!title && (<p className="my-4">{title}</p>)}
        <div className="flex bg-dark2 p-3 rounded">
          <input
            className="flex-grow text-dark5 bg-transparent rounded-l-md focus:outline-none"
            value={value}
            placeholder={placeholder}
            onChange={(e) => handleInputChange(e.target.value)}
          />
        </div>
      </div>
    );
  }
  