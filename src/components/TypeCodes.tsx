import { tagLabels, type LoadTag } from "@/src/data/loads";

/** The short type codes, such as "PY AUTO". `relative z-10` keeps the tooltips above the row link. */
export function TypeCodes({ tags }: { tags: LoadTag[] }) {
  return tags.map((tag) => (
    <abbr
      key={tag}
      title={tagLabels[tag].name}
      className="relative z-10 cursor-help no-underline"
    >
      {tagLabels[tag].code}{" "}
    </abbr>
  ));
}
