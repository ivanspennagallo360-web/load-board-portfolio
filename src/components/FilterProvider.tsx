"use client";

import {
  createContext,
  use,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { noFilters, type Filters } from "@/src/lib/filters";

const FilterContext = createContext<{
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
} | null>(null);

/** Holds the board's filters above the page sections, so any section can filter the board. */
export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState(noFilters);

  return (
    <FilterContext value={{ filters, setFilters }}>{children}</FilterContext>
  );
}

export function useFilters() {
  const context = use(FilterContext);
  if (!context) throw new Error("useFilters needs a FilterProvider above it");
  return context;
}
