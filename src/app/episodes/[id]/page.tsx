"use client";

import GoBackButtonFeature from "@/features/buttons/go-back-button.feature";
import { CharacterCardFeature } from "@/features/cards/character-card.feature";
import { useEffect, useState } from "react";
import { TEpisode } from "@/features/types";

interface EpisodeCardProps {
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

export default function EpisodePage({ params }: EpisodeCardProps) {
  const [episode, setEpisode] = useState<TEpisode | null>(null);
  const [characters, setResidents] = useState<Character[]>([]);

  useEffect(() => {
    async function fetchEpisode() {
      const { id } = await params;
      console.log("Params:", params);
      console.log("Fetching episode id:", id);

      // загрузка самой локации
      const res = await fetch(`https://rickandmortyapi.com/api/episode/${id}`);
      const data = await res.json();
      console.log("Episode data:", data);

      setEpisode(data);

      // если есть жители - грузим
      if (data.characters?.length > 0) {
        const ids = data.characters.map((url: string) => url.split("/").pop()); // достаем id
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

    fetchEpisode();
  }, [params]);

  return (
    <div className=" h-full w-full flex flex-col justify-center items-center gap-[42px] p-4">
      <GoBackButtonFeature />

      {episode && (
        <>
          {/* episode info */}
          <div className="flex flex-col justify-center gap-6">
            <div className="text-4xl text-[#081F32]">{episode.name}</div>
            <div className="flex flex-row justify-between">
              <div className="flex flex-col">
                <div className="text-[#081F32] text-[16px] font-bold">
                  Episode
                </div>
                <div className="text-[#6E798C] text-[14px]">
                  {episode.episode}
                </div>
              </div>
              <div>
                <div className="text-[#081F32] text-[16px] font-bold">Data</div>
                <div className="text-[#6E798C] text-[14px]">
                  {episode.air_date}
                </div>
              </div>
            </div>
          </div>

          {/* cast */}
          <div className="flex flex-col">
            <div className="mt-[64px] text-[20px] mb-6 text-[#8E8E93]">
              Cast
            </div>
            {characters.length > 0 ? (
              <div className="mx-auto w-[1200px] grid grid-cols-4 gap-6">
                {characters.map((char: Character) => (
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
