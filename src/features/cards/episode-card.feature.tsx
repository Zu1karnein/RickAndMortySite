import Link from "next/link";

export function EpisodeCardFeature({
  id,
  episodeName,
  episodeAirDate,
  episodeEpisode,
}: {
  id: number;
  episodeName: string;
  episodeAirDate: string;
  episodeEpisode: string;
}) {
  return (
    <Link href={`/episodes/${id}`}>
      <div className="bg-[#FAFAFA] py-2 shadow-md shadow-[#00000024] h-[128px] w-[240px]">
        <div className="px-4 py-[25px]">
          <div className="justify-center items-center flex flex-col">
            <div className="font-medium text-[20px] text-black line-clamp-1">
              {episodeName}
            </div>
            <div className="font-normal text-[14px] text-[#00000099]">
              {episodeAirDate}
            </div>
          </div>
          <div className="font-bold text-[14px] text-[#00000099] justify-center items-center flex flex-col">
            {episodeEpisode}
          </div>
        </div>
      </div>
    </Link>
  );
}
