import Link from "next/link";

export function LocationCardFeature({
  id,
  locationName,
  locationDimension,
  locationType,
}: {
  id?: number;
  locationName: string;
  locationDimension: string;
  locationType: string;
}) {
  return (
    <Link href={`/locations/${id}`}>
      <div className="bg-[#FAFAFA] py-2 px-3 shadow-md shadow-[#0000001A] h-[128px] justify-center items-center flex flex-col">
        <div className="font-medium text-[20px] text-black">
          {`${locationName} (${locationDimension})`}
        </div>
        <div className="font-normal text-[14px] text-[#00000099]">
          {locationType}
        </div>
      </div>
    </Link>
  );
}
