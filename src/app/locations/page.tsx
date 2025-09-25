"use client";

import { LocationCardFeature } from "@/features/cards/location-card.feature";
import Image from "next/image";
import { useEffect, useState } from "react";
import Filters from "@/features/filter/filter-locations.feature";
import LoadButtonFeature from "@/features/buttons/load-button.feature";
import { TLocationResult } from "@/features/types";

export default function Locations() {
  const [locations, setLocations] = useState<TLocationResult[]>([]);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    name: "",
  });

  const getLocations = async (reset = false) => {
    const query = new URLSearchParams({
      ...filters,
      page: String(reset ? 1 : page),
    }).toString();

    const res = await fetch(
      `https://rickandmortyapi.com/api/location/?${query}`
    );
    const data = await res.json();

    if (reset) {
      setLocations(data.results || []);
      setPage(2);
    } else {
      setLocations((prev) => [...prev, ...(data.results || [])]);
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    getLocations(true);
  }, [filters]);

  return (
    <div className="flex flex-col justify-center items-center gap-15">
      <Image
        className="object-cover"
        src={"/locationsPic.png"}
        alt=""
        width={326}
        height={202}
      />

      {/* фильтр */}
      <div className="w-full flex justify-center">
        <Filters onFilter={setFilters} />
      </div>

      {/* карточки */}
      <div className="py-12 mx-auto w-[1200px] grid grid-cols-4 gap-6">
        {locations.map((item, index) => (
          <LocationCardFeature
            id={item.id}
            key={item.id}
            locationName={item.name}
            locationDimension={item.dimension}
            locationType={item.type}
          />
        ))}
      </div>
      <LoadButtonFeature onClick={() => getLocations()} />
    </div>
  );
}
