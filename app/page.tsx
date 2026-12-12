import { cacheLife } from "next/cache";
import { FilterProvider } from "@/src/components/FilterProvider";
import { LoadBoard } from "@/src/components/LoadBoard";

/** Cached, so the page stays static. Ages on the board can be up to a day behind. */
async function getToday() {
  "use cache";
  cacheLife("hours");
  return new Date().toISOString().slice(0, 10);
}

// The heading is temporary: Phase 5 adds the header, the hero and the other sections.
export default async function Home() {
  return (
    <FilterProvider>
      <main className="mx-auto w-full max-w-360 px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold">Ivan Spennagallo</h1>
        <LoadBoard today={await getToday()} />
      </main>
    </FilterProvider>
  );
}
