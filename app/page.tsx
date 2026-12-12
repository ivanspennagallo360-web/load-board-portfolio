// Temporary page for checking the fonts and colours. Phases 3 to 5 replace it.
const swatches = [
  { name: "white", className: "bg-white text-navy" },
  { name: "page", className: "bg-page text-navy" },
  { name: "line", className: "bg-line text-navy" },
  { name: "blue", className: "bg-blue text-navy" },
  { name: "dark-blue", className: "bg-dark-blue text-white" },
  { name: "navy", className: "bg-navy text-white" },
  { name: "charcoal", className: "bg-charcoal text-white" },
  { name: "green", className: "bg-green text-navy" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16">
      <div className="rounded-lg border border-line bg-white p-6">
        <h1 className="text-3xl font-bold">Ivan Spennagallo</h1>
        <p className="mt-2">Manrope: Dobar Komšija, čćžšđ</p>
        <p className="mt-1 font-mono text-sm">
          Geist Mono: DK-001 DELIVERED, čćžšđ
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 font-mono text-sm sm:grid-cols-4">
          {swatches.map(({ name, className }) => (
            <li
              key={name}
              className={`rounded border border-line px-3 py-6 ${className}`}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
