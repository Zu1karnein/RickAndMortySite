"use client";

import { useEffect, useState } from "react";
import { TLocationResult } from "../types";

type FiltersProps = {
  onFilter: (filters: {
    name: string;
    type: string;
    dimension: string;
  }) => void;
};

export default function Filters({ onFilter }: FiltersProps) {
  const [filters, setFilters] = useState({
    name: "",
    type: "",
    dimension: "",
  });

  const [typeOptions, setTypeOptions] = useState<string[]>([]);
  const [dimensionOptions, setDimensionOptions] = useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  useEffect(() => {
    const fetchOptions = async () => {
      let allLocations: TLocationResult[] = [];
      let page = 1;
      let hasNext = true;

      while (hasNext) {
        const res = await fetch(
          `https://rickandmortyapi.com/api/location/?page=${page}`
        );
        const data = await res.json();
        allLocations = [...allLocations, ...data.results];
        hasNext = data.info?.next !== null;
        page++;
      }

      const uniaqeType = Array.from(
        new Set(allLocations.map((c) => c.type).filter(Boolean))
      );
      const uniaqeDimension = Array.from(
        new Set(allLocations.map((c) => c.dimension).filter(Boolean))
      );

      setTypeOptions(uniaqeType);
      setDimensionOptions(uniaqeDimension);
    };

    fetchOptions();
  }, []);

  return (
    <div className="text-[#00000080] flex flex-wrap gap-5 mb-4">
      <input
        type="text"
        name="name"
        placeholder="Filter by name..."
        value={filters.name}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      />

      <select
        name="type"
        value={filters.type}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      >
        <option value="">Type</option>
        {typeOptions.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        name="dimension"
        value={filters.dimension}
        onChange={handleChange}
        className="border p-2 rounded w-[240px] h-[56px]"
      >
        <option value="">Dimension</option>
        {dimensionOptions.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}
