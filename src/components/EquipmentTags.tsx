export function EquipmentTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((item) => (
        <li
          key={item}
          className="rounded border border-line bg-white px-1.5 font-mono text-xs/5 whitespace-nowrap"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
