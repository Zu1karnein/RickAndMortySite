"use client";

import { useEffect, useState } from "react";
import { TCharacter } from "../types";

type FiltersProps = {
  onFilter: (filters: {
    name: string;
    species: string;
    gender: string;
    status: string;
  }) => void;
};

export default function Filters({ onFilter }: FiltersProps) {
  const [filters, setFilters] = useState({
    name: "",
    species: "",
    gender: "",
    status: "",
  });

  const [speciesOptions, setSpeciesOptions] = useState<string[]>([]);
  const [genderOptions, setGenderOptions] = useState<string[]>([]);
  const [statusOptions, setStatusOptions] = useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  useEffect(() => {
    const fetchOptions = async () => {
      let allCharacters: TCharacter[] = [];
      let page = 1;
      let hasNext = true;

      while (hasNext) {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character/?page=${page}`
        );
        const data = await res.json();
        allCharacters = [...allCharacters, ...data.results];
        hasNext = data.info?.next !== null;
        page++;
      }

      const uniqueSpecies = Array.from(
        new Set(allCharacters.map((c) => c.species).filter(Boolean))
      );
      const uniqueGenders = Array.from(
        new Set(allCharacters.map((c) => c.gender).filter(Boolean))
      );
      const uniqueStatus = Array.from(
        new Set(allCharacters.map((c) => c.status).filter(Boolean))
      );

      setSpeciesOptions(uniqueSpecies);
      setGenderOptions(uniqueGenders);
      setStatusOptions(uniqueStatus);
    };

    fetchOptions();
  }, []);

  return (
    <div className="text-[#00000099] flex flex-wrap gap-5 mb-4">
      <input
        type="text"
        name="name"
        placeholder="Filter by name..."
        value={filters.name}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      />

      <select
        name="species"
        value={filters.species}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      >
        <option value="">Species</option>
        {speciesOptions.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        name="gender"
        value={filters.gender}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      >
        <option value="">Gender</option>
        {genderOptions.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <select
        name="status"
        value={filters.status}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      >
        <option value="">Status</option>
        {statusOptions.map((st) => (
          <option key={st} value={st}>
            {st}
          </option>
        ))}
      </select>
    </div>
  );
}
