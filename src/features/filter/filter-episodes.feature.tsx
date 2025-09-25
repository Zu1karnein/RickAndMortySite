"use client";

import { useState } from "react";

type FiltersProps = {
  onFilter: (filters: { name: string; episode: string }) => void;
};

export default function Filters({ onFilter }: FiltersProps) {
  const [filters, setFilters] = useState({
    name: "",
    episode: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  return (
    <div className="text-[#00000099] flex flex-wrap gap-5 mb-4">
      <input
        type="text"
        name="name"
        placeholder="Filter by name or episode (ex. S01 or S01E02)"
        value={filters.name || filters.episode}
        onChange={handleChange}
        className="border p-2 rounded w-[500px] h-[56px]"
      />
    </div>
  );
}
