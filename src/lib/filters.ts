import {
  loads,
  statusLabels,
  tagLabels,
  type Load,
  type LoadStatus,
  type LoadTag,
} from "@/src/data/loads";

/** The ticked options per group. An empty group doesn't filter. */
export type Filters = {
  status: LoadStatus[];
  type: LoadTag[];
  equipment: string[];
  year: string[]; // the year a load started
};

export const noFilters: Filters = {
  status: [],
  type: [],
  equipment: [],
  year: [],
};

const startYear = (load: Load) => load.pickupDate?.slice(0, 4);

/** A load has to match every group that has ticks, with at least one tick per group. */
export function filterLoads(items: Load[], filters: Filters): Load[] {
  const matches = <T>(ticked: T[], values: (T | undefined)[]) =>
    ticked.length === 0 || ticked.some((value) => values.includes(value));

  return items.filter(
    (load) =>
      matches(filters.status, [load.status]) &&
      matches(filters.type, load.tags) &&
      matches(filters.equipment, load.equipment) &&
      matches(filters.year, [startYear(load)]),
  );
}

export function countFilters(filters: Filters): number {
  return Object.values(filters).flat().length;
}

export const statusOptions = Object.keys(statusLabels) as LoadStatus[];
export const typeOptions = Object.keys(tagLabels) as LoadTag[];

export const yearOptions = [
  ...new Set(loads.map(startYear).filter((year) => year !== undefined)),
].sort();

/** Every tool on the board, in the order the loads list them. */
export const equipmentOptions = [
  ...new Set(loads.flatMap((load) => load.equipment)),
];

/** Tools used by two or more loads: the short list in the Refine filters. */
export const sharedEquipment = equipmentOptions.filter(
  (tool) => loads.filter((load) => load.equipment.includes(tool)).length > 1,
);
