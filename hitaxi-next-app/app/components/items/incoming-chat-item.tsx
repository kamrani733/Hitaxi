type Props = {
  message: string;
  created_at?: string;
};

export default function IncomingChatItem({
  message,
  created_at,
}: Props): JSX.Element {
  return (
    <div className="flex flex-row justify-end rounded-r-2xl rounded-bl-2xl p-5 dark:bg-gray-700 bg-gray-100 w-3/4 mb-3 shadow-sm">
      <div className="flex basis-3/4">{message}</div>
      <div className="flex basis-1/4 items-end justify-end dark:text-white">
        {created_at}
      </div>
    </div>
  );
}
