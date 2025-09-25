"use client";

import GoBackButtonFeature from "@/features/buttons/go-back-button.feature";
import { CharacterCardFeature } from "@/features/cards/character-card.feature";
import { useEffect, useState } from "react";
import { TLocationResult } from "@/features/types";

interface LocationCardProps {
  params: { id: string };
}

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  image: string;
}

export default function LocationPage({ params }: LocationCardProps) {
  const [location, setLocation] = useState<TLocationResult | null>(null);
  const [residents, setResidents] = useState<Character[]>([]);

  useEffect(() => {
    async function fetchLocation() {
      const { id } = await params;
      console.log("Fetching location id:", id);

      // загрузка самой локации
      const res = await fetch(`https://rickandmortyapi.com/api/location/${id}`);
      const data = await res.json();
      console.log("Location data:", data);

      setLocation(data);

      // если есть жители - грузим
      if (data.residents.length > 0) {
        const ids = data.residents.map((url: string) => url.split("/").pop()); // достаем id
        console.log("Resident IDs:", ids);

        const charactersRes = await fetch(
          `https://rickandmortyapi.com/api/character/${ids.join(",")}`
        );
        console.log("Characters response status:", charactersRes.status);
        const charactersData = await charactersRes.json();
        console.log("Characters data:", charactersData);

        // апи адет объект если 1 персонаж, и массив, если много
        setResidents(
          Array.isArray(charactersData) ? charactersData : [charactersData]
        );
      }
    }

    fetchLocation();
  }, [params]);

  return (
    <div className=" h-full w-full flex flex-col justify-center items-center gap-[42px] p-4">
      <GoBackButtonFeature />

      {location && (
        <>
          {/* location info */}
          <div className="flex flex-col justify-center gap-6">
            <div className="text-4xl text-[#081F32]">{location.name}</div>
            <div className="flex flex-row justify-between">
              <div className="flex flex-col">
                <div className="text-[#081F32] text-[16px] font-bold">Type</div>
                <div className="text-[#6E798C] text-[14px]">
                  {location.type}
                </div>
              </div>
              <div>
                <div className="text-[#081F32] text-[16px] font-bold">
                  Dimension
                </div>
                <div className="text-[#6E798C] text-[14px]">
                  {location.dimension}
                </div>
              </div>
            </div>
          </div>

          {/* residents */}
          <div className="flex flex-col">
            <div className="mt-[64px] text-[20px] mb-6 text-[#8E8E93]">
              Residents
            </div>
            {residents.length > 0 ? (
              <div className="mx-auto w-[1200px] grid grid-cols-4 gap-6">
                {residents.map((char: Character) => (
                  <CharacterCardFeature
                    key={char.id}
                    id={char.id}
                    imageUrl={char.image}
                    characterName={char.name}
                    characterSpecie={char.species}
                  />
                ))}
              </div>
            ) : (
              <div>No residents here</div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
