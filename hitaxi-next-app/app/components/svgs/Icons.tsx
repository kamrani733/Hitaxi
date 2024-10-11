// IconWithBorder.tsx
type IconWithBorderProps = {
  icon: React.ReactNode;
};

export function IconWithBorder({ icon }: IconWithBorderProps) {
  return (
    <div className="flex justify-center items-center border-opacity-25 border-[4px] border-yellow-200 rounded-full">
      <span className="flex justify-center items-center p-[5px] bg-primary rounded-full">
        {icon}
      </span>
    </div>
  );
}
