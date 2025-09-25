"use client";

import CharacterButton from "@/features/character-button/character-button.feature";
import GoBackButtonFeature from "@/features/buttons/go-back-button.feature";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { TCharacter, TEpisode } from "@/features/types";

export default function CharacterPage() {
  const [character, setCharacter] = useState<TCharacter | null>(null);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    async function fetchCharacter() {
      const { id } = await params;
      const res = await fetch(
        `https://rickandmortyapi.com/api/character/${id}`
      );
      const data = await res.json();

      const episodePromises = data.episode.map((url: string) =>
        fetch(url).then((res) => res.json())
      );
      const episodes = await Promise.all(episodePromises);

      setCharacter({ ...data, episodes });
    }

    fetchCharacter();
  }, [params]);

  return (
    <div className=" h-full w-full flex flex-col justify-center items-center gap-[42px] p-4">
      <GoBackButtonFeature />

      {character && (
        <>
          <div className="flex flex-col justify-center items-center gap-4">
            <div>
              <Image
                src={character.image}
                alt="avatar"
                width={300}
                height={300}
                className="rounded-full border-[5px] border-[#F2F2F7]"
              />
            </div>
            <div className="text-[48px] text-[#081F32]">{character.name}</div>
          </div>
          <div className="flex flex-row justify-center gap-5">
            <div className="flex flex-col gap-5">
              <div className="mb-9 text-[20px] text-[#8E8E93]">
                Informations
              </div>
              <CharacterButton
                id={character.name}
                title="Gender"
                description={character.gender}
              />
              <CharacterButton
                id={character.name}
                title="Status"
                description={character.status}
              />
              <CharacterButton
                id={character.name}
                title="Species"
                description={character.species}
              />
              <CharacterButton
                id={character.name}
                title="Origin"
                description={character.origin.name}
              />
              <CharacterButton
                id={character.name}
                title="Type"
                description={character.type || "Unknown"}
              />
              <CharacterButton
                id={character.name}
                title="Location"
                description={character.location.name}
                onClick={() => {
                  router.push(
                    `/locations/${character.location.url.split("/").pop()}`
                  );
                }}
              />
            </div>
            <div>
              <div className="mb-9 text-[20px] text-[#8E8E93]">Episodes</div>

              {character.episodes.map((ep: TEpisode) => (
                <CharacterButton
                  key={ep.id}
                  id={String(ep.id)}
                  title={ep.episode}
                  date={ep.air_date}
                  nameEp={ep.name}
                  onClick={() => {
                    router.push(`/episodes/${ep.id}`);
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
