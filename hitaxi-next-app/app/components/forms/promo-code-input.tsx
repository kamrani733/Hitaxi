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
      {!!title && <p className="my-4">{title}</p>}
      <input
        className="text-dark4 bg-transparent focus:outline-none text-sm" // Reduced padding and font size
        value={value}
        placeholder={placeholder}
        onChange={(e) => handleInputChange(e.target.value)}
      />
    </div>
  );
}
