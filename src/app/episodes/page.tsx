"use client";

import { EpisodeCardFeature } from "@/features/cards/episode-card.feature";
import LoadButtonFeature from "@/features/buttons/load-button.feature";
import Image from "next/image";
import Filters from "@/features/filter/filter-episodes.feature";
import { useEffect, useState } from "react";
import { TEpisode } from "@/features/types";

export default function Episodes() {
  const [episods, setEpisodes] = useState<TEpisode[]>([]);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    name: "",
    episode: "",
  });

  const getEpisodes = async (reset = false) => {
    const query = new URLSearchParams({
      ...filters,
      page: String(reset ? 1 : page),
    }).toString();

    const res = await fetch(
      `https://rickandmortyapi.com/api/episode/?${query}`
    );
    const data = await res.json();

    if (reset) {
      setEpisodes(data.results || []);
      setPage(2); // после сброса следующая страница будет 2
    } else {
      setEpisodes((prev) => [...prev, ...(data.results || [])]);
      setPage((prev) => prev + 1);
    }
  };

  // При изменении фильтров
  useEffect(() => {
    getEpisodes(true);
  }, [filters]);

  return (
    <div className="flex flex-col justify-center items-center gap-15">
      <Image
        className="object-cover"
        src={"/episodesPic.png"}
        alt=""
        width={269.55}
        height={210}
      />
      <div className="w-full flex justify-center">
        <Filters onFilter={setFilters} />
      </div>
      <div className=" mx-auto w-[1200px] grid grid-cols-4 gap-[20px]">
        {episods.map((item, index) => {
          return (
            <EpisodeCardFeature
              id={item.id}
              key={item.id}
              episodeName={item.name}
              episodeAirDate={item.air_date}
              episodeEpisode={item.episode}
            />
          );
        })}
      </div>
      <LoadButtonFeature onClick={() => getEpisodes()} />
    </div>
  );
}
