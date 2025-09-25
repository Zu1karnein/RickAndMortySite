"use client";

import { CharacterCardFeature } from "@/features/cards/character-card.feature";
import Image from "next/image";
import { useEffect, useState } from "react";
import Filters from "@/features/filter/filter-characters.feature";
import LoadButtonFeature from "@/features/buttons/load-button.feature";
import { TCharacter } from "@/features/types";

export default function Home() {
  const [characters, setCharacters] = useState<TCharacter[]>([]);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    name: "",
    species: "",
    gender: "",
    status: "",
  });

  const getCharacters = async (reset = false) => {
    const query = new URLSearchParams({
      ...filters,
      page: String(reset ? 1 : page),
    });

    const res = await fetch(
      `https://rickandmortyapi.com/api/character/?${query}`
    );
    const data = await res.json();

    if (reset) {
      setCharacters(data.results || []);
      setPage(2); // после сброса следующая страница будет 2
    } else {
      setCharacters((prev) => [...prev, ...(data.results || [])]);
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    getCharacters(true);
    console.log("test");
  }, [filters]);

  return (
    <div className="flex flex-col justify-center items-center gap-12">
      <Image
        className="object-cover"
        src={"/chararctersPic.png"}
        alt=""
        width={600}
        height={200}
      />
      {/* Фильтры */}
      <div className="w-full flex justify-center">
        <Filters onFilter={setFilters} />
      </div>

      {/* Карточки */}
      <div className="mx-auto w-[1200px] grid grid-cols-4 gap-6">
        {characters.map((item, index) => (
          <CharacterCardFeature
            id={item.id}
            key={item.id}
            imageUrl={item.image}
            characterName={item.name}
            characterSpecie={item.species}
          />
        ))}
      </div>

      {/* Кнопка загрузки */}
      <LoadButtonFeature onClick={() => getCharacters()} />
    </div>
  );
}
