'use client';

type Props = {
  status: string;
};

export default function TopStatusBar({ status }: Props): JSX.Element {
  return (
    <span className="dark:bg-gray-800 bg-statusBox rounded-xl p-3 my-8 w-auto text-sm/[9px] dark:text-gray-400 text-gray-600">
      {status}
    </span>
  );
}
