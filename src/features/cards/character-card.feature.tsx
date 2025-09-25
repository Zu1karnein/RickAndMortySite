import Image from "next/image";
import Link from "next/link";

export function CharacterCardFeature({
  id,
  imageUrl,
  characterName,
  characterSpecie,
}: {
  id?: number;
  imageUrl: string;
  characterName: string;
  characterSpecie: string;
}) {
  return (
    <Link href={`/characters/${id}`}>
      <div className="py-2 shadow-md shadow-[#0000001A] h-[244px]">
        {imageUrl && (
          <div className="flex-1 relative w-full h-[168px]">
            <Image className="object-cover" src={imageUrl} alt="" fill />
          </div>
        )}
        <div className="px-4 py-3">
          <div className="font-medium text-[20px] text-black line-clamp-1">
            {characterName}
          </div>
          <div className="font-normal text-[14px] text-[#00000099]">
            {characterSpecie}
          </div>
        </div>
      </div>
    </Link>
  );
}
