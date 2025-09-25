type LoadButtonFeatureProps = {
  onClick: () => void;
};

export default function LoadButtonFeature({ onClick }: LoadButtonFeatureProps) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer my-10 py-2 px-4 bg-[#F2F9FE] text-[#2196F3]"
    >
      load more
    </div>
  );
}
