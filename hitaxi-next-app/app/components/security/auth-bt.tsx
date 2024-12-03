export const AuthBT = ({
  title,
  onclick,
}: {
  title: string;
  onclick?: () => void;
}) => {
  return (
    <button
      onClick={onclick}
      className="h-[58px] w-full dark:bg-dark3 bg-light10 dark:text-white text-dark3 rounded-[100px] hover:scale-[1.01] transition-all"
    >
      {title}
    </button>
  );
};
